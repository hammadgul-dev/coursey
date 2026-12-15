import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import bcrypt from "bcryptjs"
import {prisma} from "@/lib/prisma"
import {isLimited, hitRate, resetRate} from "@/lib/ratelimit"

export let authOptions: any = {
  session: {strategy: "jwt", maxAge: 60 * 60 * 24 * 7},
  pages: {signIn: "/login"},
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: {label: "Email", type: "email"},
        password: {label: "Password", type: "password"},
      },
      async authorize(credentials: any, req: any) {
        let email = (credentials?.email || "").toLowerCase().trim()
        let password = credentials?.password || ""
        if (!email || !password) return null

        let ip =
          String(req?.headers?.["x-forwarded-for"] || "")
            .split(",")[0]
            .trim() || "unknown"
        let emailKey = "rl:login:email:" + email
        let ipKey = "rl:login:ip:" + ip

        let blocked = ""
        try {
          let byEmail = await isLimited(emailKey, 5)
          if (!byEmail.allowed) blocked = byEmail.message
          if (!blocked) {
            let byIp = await isLimited(ipKey, 20)
            if (!byIp.allowed) blocked = byIp.message
          }
        } catch (e) {
          blocked = ""
        }
        if (blocked) throw new Error(blocked)

        let fail = async () => {
          try {
            await hitRate(emailKey, 900)
            await hitRate(ipKey, 900)
          } catch (e) {}
          return null
        }

        let user: any = await prisma.user.findUnique({where: {email}})
        if (!user) return await fail()
        if (user.banned) throw new Error("Your Account Has Been Suspended")

        if (!user.passwordHash) return await fail()
        let valid = await bcrypt.compare(password, user.passwordHash || "")
        if (!valid) return await fail()
        if (!user.emailVerified)
          throw new Error("Please Verify Your Email First")

        try {
          await resetRate(emailKey)
        } catch (e) {}

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          tokenVersion: user.tokenVersion || 0,
          roleChosen: user.roleChosen !== false,
        } as any
      },
    }),
  ],
  callbacks: {
    async signIn({account, profile}: any) {
      if (account?.provider !== "google") return true

      let email = String(profile?.email || "")
        .toLowerCase()
        .trim()
      let sub = String(account?.providerAccountId || "")
      if (!email || !sub || profile?.email_verified !== true) {
        return "/login?error=GoogleDenied"
      }

      try {
        let existing: any = await prisma.user.findUnique({
          where: {googleId: sub},
        })

        if (!existing) {
          existing = await prisma.user.findUnique({where: {email}})

          if (existing) {
            if (existing.googleId && existing.googleId !== sub) {
              return "/login?error=GoogleDenied"
            }
            if (existing.role === "ADMIN") return "/login?error=GoogleDenied"
            if (existing.banned) return "/login?error=Suspended"

            await prisma.user.update({
              where: {id: existing.id},
              data: {
                googleId: sub,
                emailVerified: existing.emailVerified || new Date(),
                tokenVersion: {increment: 1},
              },
            })
            return true
          }

          await prisma.user.create({
            data: {
              name: String(profile?.name || email.split("@")[0]).slice(0, 60),
              email,
              googleId: sub,
              role: "STUDENT",
              roleChosen: false,
              emailVerified: new Date(),
              passwordHash: null,
            },
          })
          return true
        }

        if (existing.role === "ADMIN") return "/login?error=GoogleDenied"
        if (existing.banned) return "/login?error=Suspended"
        return true
      } catch (e) {
        return "/login?error=GoogleDenied"
      }
    },
    async jwt({token, user, account}: any) {
      if (account?.provider === "google") {
        let db: any = await prisma.user.findUnique({
          where: {googleId: String(account?.providerAccountId || "")},
        })
        if (db) {
          token.id = db.id
          token.role = db.role
          token.tokenVersion = db.tokenVersion || 0
          token.roleChosen = db.roleChosen !== false
        }
        return token
      }

      if (user) {
        token.id = user.id
        token.role = user.role
        token.tokenVersion = user.tokenVersion || 0
        token.roleChosen = user.roleChosen !== false
      }

      if (token?.id && token?.roleChosen === false) {
        let db: any = await prisma.user.findUnique({
          where: {id: String(token.id)},
          select: {role: true, roleChosen: true},
        })
        if (db) {
          token.role = db.role
          token.roleChosen = db.roleChosen !== false
        }
      }

      return token
    },
    async session({session, token}: any) {
      if (session?.user) {
        session.user.id = token?.id || ""
        session.user.role = token?.role || "STUDENT"
        session.user.tokenVersion = token?.tokenVersion || 0
        session.user.roleChosen = token?.roleChosen !== false
      }
      return session
    },
  },
}

import {prisma} from "@/lib/prisma"
import {fail, ok, serverError} from "@/lib/api"
import {requireRole} from "@/lib/session"
import {checkRate} from "@/lib/ratelimit"
import {chooseRoleSchema} from "@/validations/auth"

export async function POST(req: Request) {
  try {
    let {error, user} = await requireRole(["STUDENT"])
    if (error) return error

    let limit = await checkRate(
      "rl:chooserole:user:" + (user?.id || ""),
      10,
      3600,
    )
    if (!limit.allowed) return fail(limit.message, 429)

    let body: any = await req.json().catch(() => null)
    if (!body) return fail("Invalid Request", 400)

    let parsed = chooseRoleSchema.safeParse(body)
    if (!parsed.success) {
      return fail(parsed.error.issues?.[0]?.message || "Invalid Request", 400)
    }

    let result = await prisma.user.updateMany({
      where: {id: user?.id, roleChosen: false, role: "STUDENT"},
      data: {role: parsed.data.role, roleChosen: true},
    })
    if (result.count === 0) return fail("Role Already Chosen", 409)

    return ok({role: parsed.data.role})
  } catch (e) {
    return serverError()
  }
}

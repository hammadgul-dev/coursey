import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import {getNavUser} from "@/lib/nav"

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  let navUser = await getNavUser()

  return (
    <div className="flex min-h-screen flex-col">
      <div className="w-full">
        <Navbar user={navUser} />
      </div>
      <div className="flex flex-1 flex-col">{children}</div>
      <Footer />
    </div>
  )
}

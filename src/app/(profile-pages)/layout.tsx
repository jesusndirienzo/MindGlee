import { NavBar } from "@/components/layout/navbar"

export default function ProfilePagesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <NavBar />
      <main>{children}</main>
    </>
  )
}
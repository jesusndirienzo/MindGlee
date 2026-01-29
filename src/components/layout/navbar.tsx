import Link from "next/link"

export function NavBar() {
  return (
    <nav className="border-b">
      <div className="container mx-auto px-4 py-3">
        <Link href="/">Home</Link>
        <Link href="/profile">Profile</Link>
                <Link href="/journey">Journey</Link>
                                <Link href="/settings">Settings</Link>



        {/* navigation items */}
      </div>
    </nav>
  )
}
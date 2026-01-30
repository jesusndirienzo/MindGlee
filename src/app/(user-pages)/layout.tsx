import { NavBar } from "@/components/layout/navbar";

export default function ProfilePagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1 container mx-auto px-4 pt-16 pb-8 max-w-4xl">
        {children}
      </main>
      <footer className="border-t py-6 mt-auto hidden md:block">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 MindGlee. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

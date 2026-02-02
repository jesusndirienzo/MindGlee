import { ChangeAccountInfo } from "@/components/ChangeAccountInfo"

export default function Account() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Your account</h1>
      <ChangeAccountInfo />
    </div>
  )
}
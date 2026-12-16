import { Button } from '@/components/button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-semibold">Next.js + Tailwind</h1>
      <Button>Bouton d&apos;exemple</Button>
    </main>
  )
}

import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <h1 className="text-4xl font-semibold">Vite + React + Tailwind</h1>
      <button
        type="button"
        className="rounded-lg bg-sky-600 px-4 py-2 font-medium text-white hover:bg-sky-500"
        onClick={() => setCount((value) => value + 1)}
      >
        count is {count}
      </button>
      <p className="text-sm opacity-70">
        Edit <code>src/App.jsx</code> and save to test HMR
      </p>
    </main>
  )
}

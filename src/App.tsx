import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950 p-8 text-slate-100">
      <h1 className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-5xl font-bold tracking-tight text-transparent">
        my-website
      </h1>
      <p className="text-slate-400">
        React + Vite + TypeScript + Tailwind CSS v4
      </p>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-lg bg-cyan-500 px-5 py-2.5 font-medium text-slate-950 transition hover:bg-cyan-400 active:scale-95"
      >
        Count is {count}
      </button>
    </main>
  )
}

export default App

import React, { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export const ThemeToggle: React.FC = () => {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = stored ? stored === 'dark' : prefers
    setDark(initial)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <button
      aria-label="Tema değiştir"
      onClick={() => setDark(d => !d)}
      className="inline-flex items-center justify-center rounded-md border border-gray-200 dark:border-gray-700 h-9 w-9 hover:bg-gray-50 dark:hover:bg-gray-800"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}

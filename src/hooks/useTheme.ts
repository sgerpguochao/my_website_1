import { useEffect, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

/** localStorage 不可用时的内存降级存储（仅当前会话有效） */
let memoryTheme: Theme | null = null

/** 订阅者集合：toggle 后通知所有使用 useTheme 的组件重新读取快照 */
const listeners = new Set<() => void>()

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark'
}

function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return isTheme(value) ? value : memoryTheme
  } catch {
    return memoryTheme
  }
}

function writeStoredTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
    memoryTheme = null
  } catch {
    // localStorage 不可用（隐私模式或被禁用）：降级为内存状态
    memoryTheme = theme
  }
}

function getSystemTheme(): Theme {
  try {
    if (typeof window.matchMedia === 'function') {
      return window.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light'
    }
  } catch {
    // 无法获取系统偏好
  }
  return 'light'
}

function getSnapshot(): Theme {
  return readStoredTheme() ?? getSystemTheme()
}

function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

function subscribe(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange)

  const notify = () => {
    applyTheme(getSnapshot())
    onStoreChange()
  }

  const mediaQuery =
    typeof window.matchMedia === 'function' ? window.matchMedia(DARK_MEDIA_QUERY) : null
  const handleMediaChange = () => notify()
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) notify()
  }

  mediaQuery?.addEventListener('change', handleMediaChange)
  window.addEventListener('storage', handleStorage)

  return () => {
    listeners.delete(onStoreChange)
    mediaQuery?.removeEventListener('change', handleMediaChange)
    window.removeEventListener('storage', handleStorage)
  }
}

/** 切换主题：写入与当前相反的显式主题并立即应用到 <html> */
export function toggleTheme(): void {
  const next: Theme = getSnapshot() === 'dark' ? 'light' : 'dark'
  writeStoredTheme(next)
  applyTheme(next)
  for (const listener of listeners) listener()
}

export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => 'light' as Theme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  return { theme, toggleTheme }
}

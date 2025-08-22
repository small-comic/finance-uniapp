import { getApiBaseUrl } from '@/utils/env'

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const base = getApiBaseUrl()
  const url = base ? base + path : path
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  } as RequestInit)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (await res.json()) as T
}



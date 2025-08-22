export type AppEnv = 'dev' | 'sit' | 'uat' | 'prod'

export const getAppEnv = (): AppEnv => {
  const mode = (import.meta as any).env?.VITE_APP_ENV || (import.meta as any).env?.MODE || 'dev'
  if (['dev', 'sit', 'uat', 'prod'].includes(mode)) return mode as AppEnv
  return 'dev'
}

export const getApiBaseUrl = (): string => {
  return (import.meta as any).env?.VITE_API_BASE_URL || ''
}



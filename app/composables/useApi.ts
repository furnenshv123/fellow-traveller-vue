import type { UseFetchOptions } from 'nuxt/app'


export const useApi = () => {
  const config = useRuntimeConfig()
  const token = useCookie('auth_token')

  const baseURL = (config.public.apiBase as string) || 'http://localhost:8000/'


  const apiCall = async <T>(
    endpoint: string,
    options: any = {}
  ): Promise<{ data: T | null; error: any }> => {
    try {
      const data = await $fetch<T>(endpoint, {
        baseURL,
        headers: {
          'Content-Type': 'application/json',
          ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
          ...options.headers,
        },
        ...options,
      })

      return { data, error: null }
    } catch (error: any) {
      console.error('API Call Error:', error)
      return { data: null, error }
    }
  }

  const get = <T>(endpoint: string, params?: Record<string, any>) => {
    return apiCall<T>(endpoint, { method: 'GET', params })
  }

  const post = <T>(endpoint: string, body?: any) => {
    return apiCall<T>(endpoint, { method: 'POST', body })
  }

  const put = <T>(endpoint: string, body?: any) => {
    return apiCall<T>(endpoint, { method: 'PUT', body })
  }

  const del = <T>(endpoint: string) => {
    return apiCall<T>(endpoint, { method: 'DELETE' })
  }

  const patch = <T>(endpoint: string, body?: any) => {
    return apiCall<T>(endpoint, { method: 'PATCH', body })
  }

  return {
    apiCall,
    get,
    post,
    put,
    delete: del,
    patch,
  }
}


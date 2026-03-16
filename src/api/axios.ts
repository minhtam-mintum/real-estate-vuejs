import axios, { AxiosError, type AxiosRequestConfig } from 'axios'
import configApi from './configApi.json'
import { useMutation } from '@tanstack/vue-query'
export const api = axios.create({
  baseURL: configApi.host,
  timeout: 10000,
})
export const request = async (config: AxiosRequestConfig) => {
  return await api.request(config)
}
export const axiosRequestConfig = (configAxios: AxiosRequestConfig, token?: string) => {
  const newConfig: AxiosRequestConfig = {
    ...configAxios,
    headers: { ...configAxios.headers, token },
    params: configAxios.method?.toUpperCase() === 'GET' ? configAxios.data : undefined,
    data: configAxios.method?.toUpperCase() !== 'GET' ? configAxios.data : undefined,
  }
  return newConfig
}
export interface IResponseData<T = never> {
  code: string
  data: T
  messages?: string
}
export function useRequest(
  configApi: AxiosRequestConfig,
  resFunc: Record<string, (res: never, cachePayload?: unknown) => void>,
  keys?: string[],
) {
  return useMutation({
    mutationKey: [configApi.url ?? '', ...(keys ?? [])],
    mutationFn: async (data: unknown) => {
      const response = await request(
        axiosRequestConfig({
          ...configApi,
          data,
        }),
      )

      return response.data
    },
    onSuccess: (response: IResponseData, v) => {
      const resolve = resFunc[response.code]
      try {
        if (resolve) {
          resolve(response.data, v)
        } else {
          throw 'request error'
        }
      } catch (error) {
        console.error(error)
      }
    },
    onError: (er: AxiosError) => {
      console.error('check api err', er)
    },
  })
}

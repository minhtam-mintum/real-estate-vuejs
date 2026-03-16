import { useRequest, type IResponseData } from '@/api/axios'
import configApi from '@/api/configApi.json'
import { onMounted, ref, watch, type Ref } from 'vue'
export interface PropertyType {
  title: string
  price: number
  area: number
  address: string
  legalStatus: string
  createdAt: string
  updatedAt: string
  propertyId: string
}
export interface ResponsePropertyType {
  list: PropertyType[]
  total: number
}
export interface UseListPropertiesType {
  loadMore: (page: number) => void
  isLoading: Ref<false, false> | Ref<true, true>
  payload: { page: string; take: string }
  data?:
    | Ref<undefined, undefined>
    | Ref<IResponseData<ResponsePropertyType>, IResponseData<ResponsePropertyType>>
}
const useListProperties: () => UseListPropertiesType = () => {
  const payload = ref({ page: '1', take: '10' })
  const { mutate, isPending, data } = useRequest(
    { url: configApi.properties._, method: 'GET' },
    {
      200: () => {},
    },
    [payload.value.page, payload.value.take],
  )
  watch(payload, () => {
    mutate(payload.value)
  })
  mutate(payload.value)

  const loadMore = (page: number) => {
    payload.value.page = page.toString()
  }

  return { loadMore, isLoading: isPending, payload: payload.value, data: data }
}
export default useListProperties

import { VueElement } from 'vue'

export interface TabItem {
  id: string
  label: VueElement
  content: VueElement
}
export interface Tabs {
  listTab: Array<TabItem>
}

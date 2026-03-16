import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './main.css'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60, // 1 phút
      gcTime: 1000 * 60 * 5, // cache 5 phút
      refetchOnWindowFocus: false,
    },
  },
})

const app = createApp(App)

app.use(VueQueryPlugin, { queryClient })
app.use(router)

app.mount('#app')

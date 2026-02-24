import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ClientsView from '@/views/ClientsView.vue'
import ClientFormView from '@/views/ClientFormView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/clients',
    name: 'clients',
    component: ClientsView
  },
  {
    path: '/clients/ajouter',
    name: 'client-add',
    component: ClientFormView
  },
  {
    path: '/clients/modifier/:id',
    name: 'client-edit',
    component: ClientFormView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
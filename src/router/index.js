import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import Catalog from '../pages/Catalog.vue'
import QuoteRequest from '../pages/QuoteRequest.vue'
import AdminDashboard from '../pages/AdminDashboard.vue'


const routes = [
{ path: '/', component: Home, name: 'Home' },
{ path: '/login', component: Login, name: 'Login' },
{ path: '/register', component: Register, name: 'Register' },
{ path: '/catalog', component: Catalog, name: 'Catalog' },
{ path: '/request', component: QuoteRequest, name: 'QuoteRequest' },
{ path: '/admin', component: AdminDashboard, name: 'AdminDashboard' }
]


const router = createRouter({
history: createWebHistory(),
routes
})


export default router
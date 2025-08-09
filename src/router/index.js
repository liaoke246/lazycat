import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Register from '../views/register.vue'
import Login from '../views/Login.vue'
import Comment from '../views/Comment.vue'

const routes = [{

        path: '/comment',
        name: 'Comment',
        component: Comment


    },



    {
        path: '/login',
        name: 'Login',
        component: Login


    },

    {
        path: '/register',
        name: 'Register',
        component: Register

    },

    {
        path: '/',
        name: 'Home',
        component: Home
    },

]

const router = createRouter({
        history: createWebHashHistory(process.env.BASE_URL),
        routes
    })
    // const router = new Router({
    //     routes
    // })

export default router
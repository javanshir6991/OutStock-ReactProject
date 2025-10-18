import { createBrowserRouter } from 'react-router-dom'
import React from 'react'
import HomePage from './components/pages/home'
import BlogPage from './components/pages/blog'
import Layout from './components/layout/Layout'

export const router = createBrowserRouter([
    {
        id: 'home',
        path: '/',
        element: <Layout></Layout>,
        children: [
            {
                id: 'home-page',
                path: '/',
                element: <HomePage />
            },
            {
                id: 'blog-page',
                path: '/blog',
                element: <BlogPage />
            },
        ]
    },
    {
        id: 'error-page',
        path: '*',
        element: <div>404 Not Found</div>
    }
])
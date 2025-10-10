import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Component/Root/Root.jsx'
import Home from './Component/Home/Home.jsx'
import Apps from './Component/Apps/Apps.jsx'
import Installation from './Component/Installation/Installation.jsx'
import ErrorPage from './Component/Errorpage/ErrorPage.jsx'
import TrendingAppDetails from './Component/Home/TrendingAppDetails.jsx'
import AppDetails from './Component/Apps/AppDetails.jsx'
import LoadingSpinner from './Component/LoadingSpinner/LoadingSpinner.jsx'




const router = createBrowserRouter([
  {
    path:'/',
    Component: Root,
    errorElement:<ErrorPage/>,
    hydrateFallbackElement: <LoadingSpinner></LoadingSpinner>,
    
    children: [
      {
        index: true,
        path:'/',
        loader: () => fetch('/trendingApp.json'),
        Component: Home
      },
      {
        path:'/apps',
        loader: () => fetch('/app.json'),
        Component: Apps
      },
      {
        path:'installation',
         Component: Installation
      },
      {
         path: '/trending/:appsId',
        loader: ({ params }) =>
          fetch('/trendingApp.json')
            .then(res => res.json())
            .then(data => data.find(app => String(app.id) === params.appsId)),
         Component: TrendingAppDetails,
      },
      {
        path: '/apps/:appsId',
        loader: ({ params }) =>
          fetch('/app.json')
            .then(res => res.json())
            .then(data => data.find(app => String(app.id) === params.appsId)),
        Component: AppDetails,
      }
    ]
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)

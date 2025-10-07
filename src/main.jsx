import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './Component/Root/Root.jsx'
import Home from './Component/Home/Home.jsx'
import Apps from './Component/Apps/Apps.jsx'
import Installation from './Component/Installation/Installation.jsx'




const router = createBrowserRouter([
  {
    path:'/',
    Component: Root,
    children: [
      {index: true, Component: Home},
      {path:'apps', Component: Apps},
      {path:'installation', Component: Installation}
    ]
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)

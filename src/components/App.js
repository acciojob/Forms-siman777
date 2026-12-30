import React from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import Form from './Form'
import FormRef from './FormRef'
import FormState from './FormState'

const router=createBrowserRouter([
  {
    path:"/",
    element:<Form/>
  },
  {
    path:"/form-ref",
    element:<FormRef/>
  },
  {
    path:"/form-state",
    element:<FormState/>
  }
])

const App = () => {
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App

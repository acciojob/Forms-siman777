import React, { useRef } from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import Form from './Form'
import FormRef from './FormRef'
import FormState from './FormState'


function handleRef(data) {
  console.log(data);
}
function handleState(data) {
  console.log(data);
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Form />
  },
  {
    path: "/form-ref",
    element: <FormRef handleRef={handleRef} />
  },
  {
    path: "/form-state",
    element: <FormState handleState={handleState} />
  }
])



const App = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App

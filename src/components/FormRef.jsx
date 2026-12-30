import React from 'react'

const FormRef = () => {
  return (
    <div id="form-ref-link">
      <label forHTML="full_name">Full Name</label>
      <input type="text" id="full_name" />
      <label forHTML="email">Email</label>
      <input type='email' id="email" />
      <label forHTML="password">Password</label>
      <input type="password" id="password" />
      <label forHTML="password_confirmation">Confirm Password</label>
      <input type="password" id="password_confirmation" />
    </div>
  )
}

export default FormRef

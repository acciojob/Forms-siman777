import React from 'react'
import { useRef } from 'react';

const FormRef = (props) => {
  const name = useRef();
  const email = useRef();
  const pass = useRef();
  const confPass=useRef();

  function handleSubmit(e) {
    e.preventDefault();
    let data = {
      "name": name.current.value,
      "email":email.current.value,
      "password":pass.current.value,
      "confirmPass":confPass.current.value
    }

    props.handleRef(data);
  }

  return (
    <div id="form-ref-link">
      <form onSubmit={handleSubmit} id="info-form">
        <label htmlFor="full_name">Full Name</label>
        <input type="text" id="full_name" ref={name} />
        <label htmlFor="email">Email</label>
        <input type='email' id="email" ref={email} />
        <label htmlFor="password">Password</label>
        <input type="password" id="password" ref={pass}/>
        <label htmlFor="password_confirmation">Confirm Password</label>
        <input type="password" id="password_confirmation" ref={confPass}/>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default FormRef

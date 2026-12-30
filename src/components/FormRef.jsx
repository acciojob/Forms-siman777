import React from 'react'
import { useRef } from 'react';

const FormRef = (props) => {
  const name = useRef();
  const email = useRef();
  const pass = useRef();

  function handleSubmit(e) {
    e.preventDefault();
    let data = {
      "name": name.current.value,
      "email":email.current.value,
      "password":pass.current.value
    }

    props.handleRef(data);
  }

  return (
    <div id="form-ref-link">
      <form onSubmit={handleSubmit}>
        <label forHTML="full_name">Full Name</label>
        <input type="text" id="full_name" ref={name} />
        <label forHTML="email">Email</label>
        <input type='email' id="email" ref={email} />
        <label forHTML="password">Password</label>
        <input type="password" id="password" ref={pass}/>
        <label forHTML="password_confirmation">Confirm Password</label>
        <input type="password" id="password_confirmation" />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default FormRef

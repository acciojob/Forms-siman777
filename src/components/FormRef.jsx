import React from 'react'

const FormRef = () => {
  const name = useRef();
  const email = useRef();
  const pass = useRef();

  function handleSubmit(e){
    e.preventDefault();
    let data={
      "name":{name},
      "email":{email},
      "password":{pass}
    }

    props.handleRef(data);
  }

  return (
    <div id="form-ref-link">
      <form onSubmit={handleSubmit}>
        <label forHTML="full_name">Full Name</label>
        <input type="text" id="full_name" />
        <label forHTML="email">Email</label>
        <input type='email' id="email" />
        <label forHTML="password">Password</label>
        <input type="password" id="password" />
        <label forHTML="password_confirmation">Confirm Password</label>
        <input type="password" id="password_confirmation" />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default FormRef

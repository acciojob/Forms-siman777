import React, { useState } from 'react'

const FormState = (props) => {
  const [data,setData]=useState({
    "name":"",
    "email":"",
    "password":"",
    "confPass":""
  })

  function change(ele,e){
    setData(prev=>({
      ...prev,
      [ele]:e.target.value
    }))
  }
  function handleSubmit(e){
    e.preventDefault();
    props.handleState(data);
  }
  return (
    <div id="form-state-link">
      <form onSubmit={handleSubmit} id="info-form">
        <label htmlFor="full_name">Full Name</label>
        <input type="text" id="full_name"  onChange={(e)=>change("name",e)}/>
        <label htmlFor="email">Email</label>
        <input type='email' id="email" onChange={(e)=>change("email",e)}/>
        <label htmlFor="password">Password</label>
        <input type="password" id="password" onChange={(e)=>change("password",e)}/>
        <label htmlFor="password_confirmation">Confirm Password</label>
        <input type="password" id="password_confirmation" onChange={(e)=>change("confPass",e)}/>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default FormState

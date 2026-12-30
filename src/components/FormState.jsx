import React, { useState } from 'react'

const FormState = (props) => {
  const [data,setData]=useState({
    "name":"",
    "email":"",
    "password":""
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
      <form action="#" onSubmit={handleSubmit}>
        <label forHTML="full_name">Full Name</label>
        <input type="text" id="full_name" onChange={()=>change("name",e)}/>
        <label forHTML="email">Email</label>
        <input type='email' id="email" onChange={()=>()=>change("email",e)}/>
        <label forHTML="password">Password</label>
        <input type="password" id="password" onChange={()=>()=>change("password",e)}/>
        <label forHTML="password_confirmation">Confirm Password</label>
        <input type="password" id="password_confirmation" />
      </form>
    </div>
  )
}

export default FormState

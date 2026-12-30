import React from 'react'

const FormState = (props) => {
  const data={
    "name":"",
    "email":"",
    "password":""
  }
  function handleSubmit(e){
    e.preventDefault();
    props.handleState(data);
  }
  return (
    <div id="form-state-link">
      <form action="#" onSubmit={handleSubmit}>
        <label forHTML="full_name">Full Name</label>
        <input type="text" id="full_name" onChange={()=>data["name"]=e.target.value}/>
        <label forHTML="email">Email</label>
        <input type='email' id="email" onChange={()=>data["email"]=e.target.value}/>
        <label forHTML="password">Password</label>
        <input type="password" id="password" onChange={()=>data["password"]=e.target.value}/>
        <label forHTML="password_confirmation">Confirm Password</label>
        <input type="password" id="password_confirmation" />
      </form>
    </div>
  )
}

export default FormState

import { useState } from "react"

export function ControlledForm(){
  const [firstName,setFirstname]=useState('Ahmed')
  const handleChange=(e)=>{
    setFirstname(e.target.value)
  }
  return <form>
  <input type='text' name='firstame' value={firstName}
  onChange={handleChange} />
  </form>
}
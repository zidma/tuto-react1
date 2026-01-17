import { useState } from "react"

export function UseState(){
  const [count,setCount]=useState(0)
  const increment=()=>{
    setCount(count+1)
  }
   const [person,setPerson]=useState({
    firstName:'ahmed',
    lastName:'diallo',
    age:18
   })
   const vieillir=()=>{
    setPerson({
      ...person, age:person.age+1
    })
   }
  return <>
   <p> compteur:{count}
   <button onClick={increment}>Incrementer</button></p>
   <p> Age:{person.age}
   <button onClick={vieillir}>Vieillir</button></p>
  </>
}

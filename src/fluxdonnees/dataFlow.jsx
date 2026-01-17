import { useState } from "react"

export function DataFlow(){
  const [isTermAccepted,setIsTermAccepted]=useState(false)
 return <form>
  <DataFlow2 check={isTermAccepted} onCheck={setIsTermAccepted}/>
  <button type='submit'>Envoyer</button>
 </form>
}
function DataFlow2({check, onCheck} ){
  return <div>
    <label>
      <input 
      type='checkbox'
       checked={check}
        onChange={(e)=>onCheck(e.target.checked)}
      />
      Accepter les conditions d'utilisateur
    </label>
  </div>
}



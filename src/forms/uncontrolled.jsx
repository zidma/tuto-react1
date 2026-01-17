export function UnControlledForm(){
  const handleSubmit=(e)=>{
      e.preventDefault()
      console.log(new FormData(e.target.value))
  }
  return <form onSubmit={handleSubmit}>
      <input type='text' name="firstname" defaultValue="allo"/>
      <button type='submit'>Envoyer</button>
  </form>

}
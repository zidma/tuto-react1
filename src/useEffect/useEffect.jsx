import { useEffect, useState } from "react";

export function TutoEffect(){
    const [title,setTitle]=useState('')
    const [firstName,setFirstname]=useState('')
    const [y,setY]=useState()
    //est execute chaque fois que le parametre (ici title)change
    useEffect(()=>{
        document.title=title
    },[title])
    //sans parametre, le useEffect s'execute lorsque le component est monte pour la prmeiere fois
    useEffect(()=>{
      const handler= (e)=>{
            setY(window.scrollY)
              console.log(y)
        };
        window.addEventListener('scroll',handler)
        return ()=>{
            window.removeEventListener("scroll",handler)
        }
    })
    const handleTitle=(e)=>{
        setTitle(e.target.value)
    }
    const handleName=(e)=>{
        setFirstname(e.target.value)
    }
return <div style={{height:"300vh", marginTop:"200px"}}>
    <input type="text"
     value={title} 
     placeholder="title"
    onChange={handleTitle} style={{width:"80%",height:"50px"}}
    /><br/>
     <input type="text"
     value={firstName} 
    onChange={handleName}
    placeholder="Name"
     style={{width:"80%",marginTop:"20px",height:"50px"}}
    /><br/>
      Y:{y}
</div>
}
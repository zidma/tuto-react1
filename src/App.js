import { useEffect, useState } from 'react';
import './App.css';
import { ProductTable } from './tp1/productTable';
import { SeachBar } from './tp1/seachBar';
import { TutoEffect } from './useEffect/useEffect';
function App() {
   /*const products=[
    {category:"Fruits",price:"$1", stocked:true, name:"Apple"},
    {category:"Fruits",price:"$2", stocked:true, name:"DragonFruit"},
    {category:"Fruits",price:"$3", stocked:false, name:"PassionFruit"},
    {category:"Vegetables",price:"$4", stocked:true, name:"Spinach"},
    {category:"Vegetables",price:"$1", stocked:false, name:"PumpKin"},
    {category:"Vegetables",price:"$1", stocked:true, name:"Peas"}
  ]
    const [showStockedOnly,setShowStockOnly]=useState(false)
    const [seach,setSeach]=useState('')
    const visibleProducts=products.filter(p=>{
      if(showStockedOnly && !p.stocked){
        return false
      } if(seach && !p.name.includes(seach)){
        return false
      }
      return true
    })
 return <>
<SeachBar
seach={seach}
onSeachChange={setSeach}
showStockedOnly={showStockedOnly}
onStockedOnlyChange={setShowStockOnly}
/>
<ProductTable products={visibleProducts} />
 </>*/
 const [checked,setChecked]=useState(false)
 // eslint-disable-next-line no-undef
 const handleChecked=()=>{
  setChecked(!checked)
 }
 return <>
 <input
 type='checkbox'
 value={checked}
 id='hide'
 onChange={handleChecked}
  />
  <label htmlFor="hide">masquer les champs</label>
 { !checked && < TutoEffect/>}
 </>

}




export default App;

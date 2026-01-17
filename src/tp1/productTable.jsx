import { ProductCategoryRow } from "./productCategoryRow";
import { ProductRow } from "./productRow";

export function ProductTable({products}){
    const rows=[]
     let  lastCategory=null;
  for(let p of products){
 if(p.category!==lastCategory){
   rows.push(<ProductCategoryRow key={p.category} name={p.category} />)
 }
 lastCategory=p.category
  rows.push(<ProductRow product={p} key={p.name}/>)
 
  }
  return <table>
       <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
       </thead>
       <tbody>
         {rows}
       </tbody>
  </table>
}
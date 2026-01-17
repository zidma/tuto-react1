import { CheckBox } from "./checkBox";
import { Input } from "./input";

export function SeachBar({showStockedOnly,onStockedOnlyChange,seach,onSeachChange}){
  return <div>
     <Input placeholder="Rechercher" value={seach} onChange={onSeachChange} />
    <CheckBox id="stocked" checked={showStockedOnly}  onChange={onStockedOnlyChange} label="N'afficher que les produits en stock"/>
  </div>
}
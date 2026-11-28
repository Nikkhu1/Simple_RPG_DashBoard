export function Stats({valueName , Value , setvalue, Limit , exception_value , gameEnd , Inventory , setInventory , itemID}) {
  const Item = Inventory.find(item => item.id === itemID);
  
  function InventoryValue() {

    if( Value < Limit && Item && Item.amount > 0){
      const temp = Value + exception_value;

      setvalue(temp > Limit ? Limit : temp);

      const updatedInventory = Inventory.map(item => {
        if(item.id === itemID){
         return {...item , amount : item.amount - 1}
        }
        else {
          return item
        }
      })

      setInventory(updatedInventory)
    }
  }
  return (
    <div className="stat-row">
      <div className="stat-head">
        <span className="stat-name">{valueName}</span>
        <span className="stat-value">{Value} / {Limit}</span>
      </div>
      <div className="bar">
        <div
          className={'bar-fill ' + valueName.toLowerCase()}
          style={{ width: Math.max(0, Math.min(100, (Value / Limit) * 100)) + '%' }}
        />
      </div>
      {!gameEnd && <button className="btn-item" onClick={InventoryValue}>{Item.item} : {Item.amount}</button>} 
    </div>
  )
}

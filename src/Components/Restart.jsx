
export function RestartBattle(props){
  function Restart() {
    props.setHvalue(100)
    props.setAvalue(100)
    props.setEvalue(200)
    props.setturnCount(1)
    props.setattackLog([])
    props.Getenemy()

    const updatedInventory = props.Inventory.map(item => {return {...item , amount : 5}})

    props.setInventory(updatedInventory)
  }
  return <button className="btn-restart" onClick={Restart}>Restart battle</button>
}

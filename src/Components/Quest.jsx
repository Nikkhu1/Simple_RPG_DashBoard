import { useState , useEffect } from "react";

export function QuestLog() {
  const [questDesc , setquestDesc] = useState("")
  const [questItems , setquestItems] = useState(() => {
    const saved = localStorage.getItem("quest");
    return saved !== null ? JSON.parse(saved) : []
  })
  const [filter , setfilter] = useState("all")

  const filteredItems = questItems.filter(item => (
    filter === "all" ? true :
    filter === "complete" ? item.completed === true :
    item.completed === false
  ))
  
  const [editingKey , seteditingKey] = useState(null)
  const [editDesc , seteditDesc] = useState('')

  useEffect(() => {
    localStorage.setItem( "quest" , JSON.stringify(questItems))
  },[questItems])

  function AddQuest() {
    if(questDesc.trim()){
      setquestItems(prevItems => [...prevItems , {key : crypto.randomUUID() , desc : questDesc , completed : false}])
      setquestDesc("")
    }
  }

  function RemoveQuest(key) {
    const tempQuest = questItems.filter(item => item.key !== key)
    setquestItems(tempQuest)
  }

  function StartEdit(key , desc) {
    seteditingKey(key)
    seteditDesc(desc)

  }

  function SaveEdit() {
    if (!editDesc.trim()) return;

    const updatedList = questItems.map(item => (
      editingKey === item.key ?
       {...item , desc : editDesc}
       :
       item
    ))
    setquestItems(updatedList)
    seteditingKey(null)
    seteditDesc('')
    
  }

  function CancelEdit() {
    seteditingKey(null)
    seteditDesc('')
  }

function Completequest(Itemkey) {
  const updateList = questItems.map(item =>
    Itemkey === item.key
      ? { ...item, completed: !item.completed }
      : item
  )

  setquestItems(updateList)
  }

  return (
    <div className="card">
      <h3>Quests</h3>
      <div className="quests-add">
        <input 
          type="text"
          value={questDesc}
          placeholder="New quest..."
          onChange={(e) => setquestDesc(e.target.value)}
          />
        <button onClick={AddQuest}>ADD</button>
      </div>
      <div>
        <button onClick={() => setfilter("all")}>All</button>
        <button onClick={() => setfilter("pending")}>Pending</button>
        <button onClick={() => setfilter("complete")}>Completed</button>
      </div>
      <ul className="quest-list">
        {filteredItems.map(item => (
          <li key={item.key}>
            {editingKey === item.key ?
              <>
                <input type="text" 
                  value={editDesc}
                  onChange={(e) => seteditDesc(e.target.value)}
                  />
                <button onClick={SaveEdit}>Save</button>
                <button onClick={CancelEdit}>Cancel</button>
              </> 
                :
              <>
                <span className={item.completed ? "quest-completed" : "quest-desc"}>{item.desc}</span>
                <button onClick={() => Completequest(item.key)}>{item.completed ? "Undo" : "Complete"}</button>
                <button onClick={() => StartEdit(item.key , item.desc)}>Edit</button>
                <button onClick={() => RemoveQuest(item.key)}>Remove</button>
              </>
            }
          </li>))}
      </ul>
    </div>
  )
}

import { useState , useEffect } from "react"
import "./Report.css"

import { DisplayLog } from "./Components/DisplayLog"
import { QuestLog } from "./Components/Quest"
import { RestartBattle } from "./Components/Restart"
import { Stats } from "./Components/Stats"
import { Enemy } from "./Components/Enemy"

export default function Report() {

    const [Hvalue, setHvalue] = useState(100)
    const [Avalue, setAvalue] = useState(100)
    const [Evalue, setEvalue] = useState(200)
    const [enemyhealth, setenemyhealth] = useState(0)
    const [attackLog , setattackLog] = useState([])
    const [turnCount , setturnCount] = useState(1)
    const [Inventory , setInventory] = useState([
    {
      id : 1 ,
      item : 'Health Potion',
      amount : 5
    },
    {
      id : 2 ,
      item : 'Armor Plate',
      amount : 5
    },
    {
      id : 3 ,
      item : 'Energy Potion',
      amount : 5
    }
  ])
  

  const [enemy , setenemy] = useState(null)
  const [Loading , setLoading] = useState(true)
  const [error , seterror] = useState(null)
  const [enemyDamage , setenemyDamage] = useState(null)

  async function Getenemy() {
      const RandomID = Math.floor(Math.random() * (1025)) + 1

        setLoading(true)
        seterror(null)
        
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${RandomID}`)
        if (!response.ok) {
          throw new Error("Failed to fetch enemy")
        }
        const data = await response.json()
        const theoryHP = data.stats.find(item => item.stat.name === 'hp').base_stat
        const BaseHP = Math.floor(((theoryHP - 1) / 254) * 30) + 120

        const theoryDamage = data.stats.find(item => item.stat.name === 'attack').base_stat
        const BaseDamage = Math.floor(((theoryDamage - 5) / 185) * 19) + 8

        setenemyDamage(BaseDamage)
        setenemyhealth(BaseHP)
        setenemy(data)
      } catch(e) {
        seterror(e.message)
      } finally {
        setLoading(false)
      }
    }

  useEffect( () => {
    Getenemy()
  } , [])

  
    const Gameover = Hvalue <= 0;
    const victory = enemyhealth <= 0;

    const gameEnd = Gameover || victory;

  return (
    <div className="game">
    <QuestLog />

    <div className="card stats">
      <Stats
        valueName = {'Health'}
        Value = {Hvalue}
        setvalue = {setHvalue}
        Limit = {100}
        exception_value = {10}
        gameEnd = {gameEnd}
        Inventory = {Inventory}
        setInventory = {setInventory}
        itemID = {1}
      />

      <Stats
        valueName = {'Armor'}
        Value = {Avalue}
        setvalue = {setAvalue}
        Limit = {100}
        exception_value = {10}
        gameEnd = {gameEnd}
        Inventory = {Inventory}
        setInventory = {setInventory}
        itemID = {2}
      />

      <Stats
        valueName = {'Energy'}
        Value = {Evalue}
        setvalue = {setEvalue}
        Limit = {200}
        exception_value = {10}
        gameEnd = {gameEnd}
        Inventory = {Inventory}
        setInventory = {setInventory}
        itemID = {3}
      />
    </div>

    <Enemy
      Hvalue = {Hvalue}
      setHvalue = {setHvalue}
      enemyhealth = {enemyhealth}
      setenemyhealth = {setenemyhealth}
      Avalue = {Avalue}
      setAvalue = {setAvalue}
      Gameover = {Gameover}
      victory = {victory}
      setattackLog = {setattackLog}
      setturnCount = {setturnCount}
      enemy = {enemy}
      Loading = {Loading}
      error = {error}
      enemyDamage = {enemyDamage}
    />

    {(Gameover || victory) && <RestartBattle
      setHvalue = {setHvalue}
      setAvalue = {setAvalue}
      setEvalue = {setEvalue}
      Avalue = {Avalue}
      setturnCount = {setturnCount}
      setattackLog = {setattackLog}
      Inventory = {Inventory}
      setInventory = {setInventory}
      Getenemy = {Getenemy}
    />
    }

    <div className="card">
      <div className="turn-bar">
        <h4>Turn : {turnCount}</h4>
        <button onClick={() => {setattackLog([])}}>ClearLog</button>
      </div>
      <DisplayLog 
        attackLog = {attackLog}
      />
    </div>
    </div>
  )
}



export function Enemy({Hvalue , setHvalue , enemyhealth , setenemyhealth , Avalue , setAvalue , Gameover , victory , setattackLog , setturnCount , enemy , Loading , error , enemyDamage}) {

  function Attack() {
    if(enemyhealth > 0){
      setturnCount(prevcount => prevcount + 1);
      const damageHit = (Math.floor(Math.random() * (20 - 8 + 1)) + 8);
      const temphealth = enemyhealth - damageHit;
      let enemyLog = {key : crypto.randomUUID() , desc : 'Player Deals ' + damageHit + ' damage to the enemy'};

      setenemyhealth(temphealth < 0 ? 0 : temphealth);
      {temphealth <= 0 && setattackLog(prevLog => [...prevLog , enemyLog])}
      if(temphealth > 0){
        const damageTook = enemyDamage

        const absorbed = Math.min(Avalue, damageTook);
        const overflow = damageTook - absorbed;

        setAvalue(Avalue - absorbed);
        setHvalue(Math.max(0, Hvalue - overflow));
        let playerLog = {key : crypto.randomUUID() ,desc : 'Player receives ' + overflow + ' damage from enemy ( absorbed ' + absorbed + ' damage by armor)'};
        setattackLog(prevLog => [...prevLog, enemyLog, playerLog])
      }
    }
  }

  return(
  <div className="card enemy">
  <h3>
    {Loading ? "Loading..." : error ? error : enemy?.name}
  </h3>
    {!Loading && !error && enemy !== null && (
      <img
        src={enemy.sprites.front_default}
        alt={enemy.name}
      />
      )
    }
    <p className="enemy-health">Enemy Health : {enemyhealth}</p>
    {!Loading && !error && enemy !== null && (
      <div>
        <p>Height : {enemy.height / 10} m</p>
        <p>Weight : {enemy.weight / 10} Kg</p>
        <p>Type : {enemy.types.map(enemy => enemy.type.name).join(", ")}</p>
      </div>
    )}
    {Gameover ? 
        <p className="result lost">You Lost</p> :
      victory ?
        <p className="result won">Enemy defeated</p> :
        (!Loading && !error && (
          <button className="btn-attack" onClick={Attack}>Attack</button>
        ))
    }
  </div>
  )
}
export function DisplayLog({attackLog}) {
  return (
    <ul className="log">
      {attackLog.map(log => (<li key={log.key}>{log.desc}</li>))}
    </ul>
  )
}

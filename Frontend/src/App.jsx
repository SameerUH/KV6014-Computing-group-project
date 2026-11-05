import { useEffect, useState } from 'react'

export default function App() {
  const [opps, setOpps] = useState([])

  useEffect(() => {
    fetch('/API_backend/opportunities.php')
      .then(r => r.json())
      .then(setOpps)
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Opportunities</h1>
      {opps.map(o => <p key={o.id}>{o.title}</p>)}
    </div>
  )
}
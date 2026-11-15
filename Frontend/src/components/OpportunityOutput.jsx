function OpportunityOutput({opps}) {
  return (
    <div className='w-1/2 mx-auto bg-gray-300 border-black border-2 rounded-sm h-40 mb-5'>
      {opps.map(o => <div key={o.id}>
        <h2 className='font-md'>{o.title}</h2>
        <p>{o.description}</p>
        <p>{o.organisation}</p>
      </div>)}
    </div>
  )
}

export default OpportunityOutput;
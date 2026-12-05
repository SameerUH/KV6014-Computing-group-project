import { Link } from "react-router-dom";

function OpportunityOutput({opps}) {
  return (
    <div className='w-3/4 mx-auto bg-gray-300 border-black border-2 rounded-sm h-80 mb-5 p-3 mt-2'>
      {opps.map(o => <div key={o.id}>
        <div className="w-full bg-black rounded-sm h-30 mb-5 text-blue-500 text-3xl font-bold">Picture potentially?</div>
        <h1 className='text-3xl'>{o.title}</h1>
        <p className="italic">{o.description}</p>
        <p>{o.organisation} · {o.location} · {o.start_date?.split("-").reverse().join("/")}</p>
        <Link to={`/opportunities/${o.id}`} className="flex items-center justify-center border-2 border-gray-700 rounded-md cursor-pointer w-full h-12 my-5 font-bold text-2xl">
          View Opportunity
        </Link>
      </div>)}
    </div>
  )
}

export default OpportunityOutput;
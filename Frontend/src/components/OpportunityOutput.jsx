import { Link } from "react-router-dom";
import foodbankimage from "../assets/foodbankimage.jpg";
import parkcleanupimage from "../assets/parkcleanup.jpg";
import readingbuddyimage from "../assets/readingbuddy.jpg";

const imageByTitle = {
  'Food Bank Helper': foodbankimage,
  'Park Clean-up': parkcleanupimage,
  'Reading Buddy': readingbuddyimage
};

function OpportunityOutput({opps}) {
  return (
    <div className='w-3/4 max-md:w-11/12 mx-auto bg-gray-300 border-black border-2 rounded-sm h-80 max-lg:h-auto max-lg:min-h-80 mb-5 p-3 mt-2'>
      {opps.map(o => <div key={o.id}>
        <img className="w-full rounded-sm h-30 mb-5 object-cover border-black border-2" src={imageByTitle[o.title]} alt={o.title}></img>
        <h1 className='text-3xl max-sm:text-2xl'>{o.title}</h1>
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
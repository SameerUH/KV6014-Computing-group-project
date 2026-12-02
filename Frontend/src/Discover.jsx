import { useState, useEffect } from "react";
import OpportunityOutput from "./components/OpportunityOutput";
import Navbar from "./components/Navbar";

function Discover () {
    const [opps, setOpps] = useState([])
        useEffect(() => {
            fetch('../API_backend/opportunities.php')
            .then(r => r.json())
            .then(setOpps)
        }, [])

    return (
        <>
        <div className="w-full flex flex-col">
            <h1 className="w-3/4 flex text-3xl font-bold self-center mb-2">Discover</h1>
            <input name="search" className="w-3/4 h-10 border-2 border-black rounded-sm bg-gray-300 self-center mb-5" placeholder="Search by cause"/>

            <div className="w-3/4 flex justify-between self-center">
                <h2 className="w-3/4 flext text-xl self-center font-bold">Refine search</h2>
                <h2 className="w-3/4 flext text-xl self-center font-bold">Sort by</h2>
            </div>

            <div className="flex py-5 justify-evenly mb-5">
                <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">All</div>
                <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Interested♡</div>
                <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Trials</div>
            </div>

             <div className='max-h-screen overflow-y-auto pr-2 border-2 border-black justify-center w-1/2 mx-auto my-0 mb-10'>
                {opps.map(o => ( 
                    <OpportunityOutput key={o.id} opps={[o]} />
                ))}
            </div>
        </div>
        <Navbar />
        </>
    );
}

export default Discover;
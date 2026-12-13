import { useState, useEffect } from "react";
import OpportunityOutput from "./components/OpportunityOutput";
import Navbar from "./components/Navbar";

function Discover () {
    const [opps, setOpps] = useState([])
    const [search, setSearch] = useState('')

    useEffect(() => {
        fetch('/API_backend/opportunities.php', { credentials: 'same-origin' })
        .then(r => (r.ok ? r.json() : []))
        .then(data => setOpps(Array.isArray(data) ? data : []))
        .catch(() => setOpps([]))
    }, [])

    // Filter on every render, so the list updates as the user types
    const query = search.trim().toLowerCase()
    const isFiltered = query !== ''
    const visibleOpps = isFiltered
        ? opps.filter(o => (o.title || '').toLowerCase().includes(query))
        : opps

    const showAll = () => setSearch('')

    return (
        <>
        <div className="w-full flex flex-col">
            <h1 className="w-3/4 max-md:w-11/12 flex text-3xl font-bold self-center mb-2">Discover</h1>
            <input name="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} className="w-3/4 max-md:w-11/12 h-10 border-2 border-black rounded-sm bg-gray-300 self-center mb-5 px-2" placeholder="Search by cause"/>

            <div className="w-3/4 max-md:w-11/12 flex justify-between self-center">
                <h2 className="w-3/4 flext text-xl self-center font-bold">Refine search</h2>
                <h2 className="w-3/4 flext text-xl self-center font-bold">Sort by</h2>
            </div>

            <div className="flex py-5 justify-evenly mb-5 max-sm:flex-wrap max-sm:gap-2 max-sm:px-2">
                <button type="button" onClick={showAll} aria-pressed={!isFiltered} className={`flex px-5 max-sm:px-3 h-10 rounded-md border-2 border-black text-xl max-sm:text-lg font-bold justify-center items-center cursor-pointer ${!isFiltered ? 'bg-black text-white' : 'bg-gray-300'}`} >All</button>
                <div className="flex px-5 max-sm:px-3 h-10 rounded-md border-2 border-black bg-gray-300 text-xl max-sm:text-lg font-bold justify-center items-center">Interested♡</div>
                <div className="flex px-5 max-sm:px-3 h-10 rounded-md border-2 border-black bg-gray-300 text-xl max-sm:text-lg font-bold justify-center items-center">Trials</div>
            </div>

            <div className='max-h-screen overflow-y-auto pr-2 border-2 border-black justify-center w-1/2 max-md:w-11/12 mx-auto my-0 mb-10'>
                {visibleOpps.length > 0 ? (
                    visibleOpps.map(o => (
                        <OpportunityOutput key={o.id} opps={[o]} />
                    ))
                ) : (
                    <p className="p-5 text-center text-lg">
                        {isFiltered ? `No opportunities match "${search.trim()}"` : 'No opportunities yet'}
                    </p>
                )}
            </div>
        </div>
        <Navbar />
        </>
    );
}

export default Discover;
import { useEffect, useState } from "react";
import OpportunityOutput from "./components/OpportunityOutput";
import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useAuth } from "./AuthContext.jsx";

function Dashboard () {
    const { user } = useAuth();
    const [opps, setOpps] = useState([])

    useEffect(() => {
        fetch('/API_backend/opportunities.php', { credentials: 'same-origin' })
        .then(r => (r.ok ? r.json() : []))
        .then(data => setOpps(Array.isArray(data) ? data : []))
        .catch(() => setOpps([]))
    }, [])

    return (
        <>
        <div className="flex mx-0 my-auto justify-center mt-5">
            <Link className="font-bold text-7xl rounded-full border-2 border-black bg-gray-300 flex items-center justify-center font-mono h-30 w-30" to="/profile">{user.full_name.trim().charAt(0).toUpperCase()}</Link>
        </div>

        <div>
            <h1 className='flex text-4xl justify-center mt-10 font-bold'>VolunteerMatch</h1>
            <h2 className='flex text-2xl justify-center mt-2 mb-5'>Cause you can...</h2>
        </div>

        <div className="w-full flex flex-col">
            <h1 className="w-1/2 max-md:w-11/12 text-2xl font-bold mb-2 self-center">Welcome, {user.full_name}</h1>
            <div className="flex py-5 justify-evenly">
                <div className="flex w-15 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">£</div>
                <div className="flex w-15 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">🕓︎</div>
                <div className="flex w-15 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">📺︎</div>
            </div>

            <h1 className="w-1/2 max-md:w-11/12 text-2xl font-bold mb-2 self-center">Matches for you</h1>
            <div className='max-h-[40vh] overflow-y-auto pr-2 border-2 border-black justify-center w-1/2 max-md:w-11/12 mx-auto my-0 mb-10'>
                {opps.map(o => ( 
                    <OpportunityOutput key={o.id} opps={[o]} />
                ))}
            </div>
        </div>

        <Navbar />
        </>
    );
}

export default Dashboard;
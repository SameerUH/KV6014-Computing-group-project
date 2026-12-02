import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div className='flex w-full h-20 border-black border-2 rounded-xs justify-evenly items-center bg-gray-300'>
            <Link to='/dashboard' className='text-m font-semibold'><div className='flex justify-center text-3xl'>⌂</div><p>Home</p></Link>
            <Link to='/discover' className='text-m font-semibold'><div className='flex justify-center text-3xl'>⌕</div><p>Discover</p></Link>
            <Link to='/calendar' className='text-m font-semibold'><div className='flex justify-center text-3xl'>🗓</div><p>Calendar</p></Link>
            <div><div className='flex justify-center text-3xl'>…</div><p className='text-m font-semibold'>More</p></div>
        </div>
    );
}

export default Navbar;
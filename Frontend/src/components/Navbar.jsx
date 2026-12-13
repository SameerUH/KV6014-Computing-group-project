import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton";

function Navbar() {
    return (
        <div className='flex w-full h-20 max-sm:h-16 border-black border-2 rounded-xs justify-evenly items-center bg-gray-300'>
            <Link to='/dashboard' className='text-m max-sm:text-sm font-semibold'><div className='flex justify-center text-3xl max-sm:text-2xl'>⌂</div><p>Home</p></Link>
            <Link to='/discover' className='text-m max-sm:text-sm font-semibold'><div className='flex justify-center text-3xl max-sm:text-2xl'>⌕</div><p>Discover</p></Link>
            <Link to='/calendar' className='text-m max-sm:text-sm font-semibold'><div className='flex justify-center text-3xl max-sm:text-2xl'>🗓</div><p>Calendar</p></Link>
            <LogoutButton />
        </div>
    );
}

export default Navbar;
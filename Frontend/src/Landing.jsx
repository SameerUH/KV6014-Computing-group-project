import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import OpportunityOutput from './components/OpportunityOutput';
import Navbar from './components/Navbar';

function Landing() {
  const [opps, setOpps] = useState([])

  useEffect(() => {
    fetch('/API_backend/opportunities.php')
      .then(r => r.json())
      .then(setOpps)
  }, [])

  return (
    <>
    <div className='flex w-full bg-gray-50 h-20 mx-auto my-0 justify-between items-center border-black border-2'>
        <div className='w-10 h-10 bg-black ml-10 max-sm:ml-4'></div>
        <Link to='/login' className='text-black mr-10 max-sm:mr-4 text-lg'>Volunteer Login</Link>
    </div>

    <h1 className='flex text-4xl justify-center mt-10 font-bold'>VolunteerMatch</h1>
    <h2 className='flex text-2xl justify-center mt-2 mb-5'>Cause you can...</h2>

    <div className='justify-center w-1/2 max-md:w-11/12 mx-auto my-0'>
      <div className='h-32 border-gray-600 rounded-sm mb-5 bg-gray-300 border-2'><p className='flex justify-center'>About Us</p></div>
      <div className='h-20 border-black rounded-sm mb-5 bg-gray-300 border-2'></div>
      <div className='h-20 border-black rounded-sm mb-5 bg-gray-300 border-2'></div>
    </div>

    <div className="p-6 max-sm:p-3 mx-auto my-0">
      <h1 className="text-3xl font-bold flex justify-center mb-1">Find a role</h1>
      <div className='max-h-[40vh] overflow-y-auto pr-2 border-2 border-black justify-center w-1/2 max-md:w-full mx-auto my-0'>
        {opps.map(o => (
          <OpportunityOutput key={o.id} opps={[o]} />
        ))}
      </div>
    </div>
    </>
  );
}

export default Landing;
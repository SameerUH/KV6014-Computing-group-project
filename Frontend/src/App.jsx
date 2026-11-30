import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SignUp from './SignUp';
import OpportunityOutput from './components/OpportunityOutput';
import Login from './Login';
import ForgotPassword from './ForgotPassword';
import Dashboard from './Dashboard';
import Discover from './Discover';
import Profile from './Profile';
import Calendar from './Calendar';

export default function App() {
  const [opps, setOpps] = useState([])

  useEffect(() => {
    fetch('/API_backend/opportunities.php')
      .then(r => r.json())
      .then(setOpps)
  }, [])

  return (
    <BrowserRouter>
      <div className='flex w-full bg-gray-50 h-20 mx-auto my-0 justify-between items-center border-black border-2'>
        <div className='w-10 h-10 bg-black ml-10'></div>
        <Link to='/login' className='text-black mr-10 text-lg'>Volunteer Login</Link>
      </div>

      <Routes>
        <Route
          path='/'
          element={
            <>
              <h1 className='flex text-4xl justify-center mt-10 font-bold'>VolunteerMatch</h1>
              <h2 className='flex text-2xl justify-center mt-2 mb-5'>Cause you can...</h2>

              <div className='justify-center w-1/2 mx-auto my-0'>
                <div className='h-32 border-gray-600 rounded-sm mb-5 bg-gray-300 border-2'><p className='flex justify-center'>About Us</p></div>
                <div className='h-20 border-black rounded-sm mb-5 bg-gray-300 border-2'></div>
                <div className='h-20 border-black rounded-sm mb-5 bg-gray-300 border-2'></div>
              </div>

              <div className="p-6 mx-auto my-0">
                <h1 className="text-3xl font-bold flex justify-center mb-1">Find a role</h1>
                <div className='max-h-[40vh] overflow-y-auto pr-2 border-2 border-black justify-center w-1/2 mx-auto my-0'>
                  {opps.map(o => (
                    <OpportunityOutput key={o.id} opps={[o]} />
                  ))}
                </div>
              </div>

              <div className='justify-center w-1/2 mx-auto my-0'>
                <div className='h-10 border-gray-600 rounded-sm mb-5 bg-gray-300 border-2'><p className='flex justify-center'>Mission</p></div>
                <div className='h-10 border-black rounded-sm mb-5 bg-gray-300 border-2'><p className='flex justify-center'>Vision</p></div>
                <div className='h-10 border-black rounded-sm mb-5 bg-gray-300 border-2'><p className='flex justify-center'>Stories</p></div>
              </div>
            </>
          }
        />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/login' element={<Login />} />
        <Route path='/forgotpassword' element={<ForgotPassword />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/discover' element={<Discover />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/calendar' element={<Calendar />} />
      </Routes>

      <div className='flex w-full h-20 border-black border-2 rounded-xs justify-evenly items-center bg-gray-300'>
        <Link to='/dashboard' className='text-m font-semibold'><div className='flex justify-center text-3xl'>⌂</div><p>Home</p></Link>
        <Link to='/discover' className='text-m font-semibold'><div className='flex justify-center text-3xl'>⌕</div><p>Discover</p></Link>
        <Link to='/calendar' className='text-m font-semibold'><div className='flex justify-center text-3xl'>🗓</div><p>Calendar</p></Link>
        <div><div className='flex justify-center text-3xl'>…</div><p className='text-m font-semibold'>More</p></div>
      </div>
    </BrowserRouter>
  )
}
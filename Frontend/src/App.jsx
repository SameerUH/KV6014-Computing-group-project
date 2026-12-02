import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Landing from "./Landing.jsx";
import SignUp from "./SignUp.jsx";
import Login from "./Login.jsx";
import ForgotPassword from "./ForgotPassword.jsx";
import Dashboard from "./Dashboard.jsx";
import Discover from "./Discover.jsx";
import Profile from "./Profile.jsx";
import Calendar from "./Calendar.jsx";

function App() {
    return (
        <>
            <Routes>
                <Route path='/' element={<Landing />} />
                <Route path='/signup' element={<SignUp />} />
                <Route path='/login' element={<Login />} />
                <Route path='/forgotpassword' element={<ForgotPassword />} />
                <Route path='/dashboard' element={<Dashboard />} />
                <Route path='/discover' element={<Discover />} />
                <Route path='/profile' element={<Profile />} />
                <Route path='/calendar' element={<Calendar />} />
            </Routes>
        </>
    );
}

export default App;
import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./AuthContext.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Landing from "./Landing.jsx";
import SignUp from "./SignUp.jsx";
import Login from "./Login.jsx";
import ForgotPassword from "./ForgotPassword.jsx";
import Dashboard from "./Dashboard.jsx";
import Discover from "./Discover.jsx";
import Profile from "./Profile.jsx";
import Calendar from "./Calendar.jsx";
import OpportunityDetails from "./OpportunityDetails.jsx";

function App() {
    return (
        <AuthProvider>
            <Routes>
                {/* Public pages */}
                <Route path='/' element={<Landing />} />
                <Route path='/signup' element={<SignUp />} />
                <Route path='/login' element={<Login />} />
                <Route path='/forgotpassword' element={<ForgotPassword />} />

                {/* Logged-in pages only */}
                <Route element={<ProtectedRoute />}>
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='/discover' element={<Discover />} />
                    <Route path='/profile' element={<Profile />} />
                    <Route path='/calendar' element={<Calendar />} />
                    <Route path='/opportunities/:id' element={<OpportunityDetails />} />
                </Route>
            </Routes>
        </AuthProvider>
    );
}

export default App;
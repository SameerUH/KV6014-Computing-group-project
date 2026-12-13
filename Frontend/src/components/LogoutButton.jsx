import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

function LogoutButton() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <button type="button" onClick={handleLogout} className='text-m max-sm:text-sm font-semibold cursor-pointer'>
            <div className='flex justify-center text-3xl max-sm:text-2xl'>🚪</div><p>Log out</p>
        </button>
    );
}

export default LogoutButton;
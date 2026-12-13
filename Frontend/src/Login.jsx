import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const login_backend = '/API_backend/login.php';
const after_login_route = '/dashboard';
function Login() {
    const navigate = useNavigate();
    const { refresh } = useAuth();

    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch(login_backend, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin', // sends/stores the PHP session cookie
                body: JSON.stringify({
                    email: form.email.trim(),
                    password: form.password
                }),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Something went wrong');
                return;
            }

            await refresh(); // tell AuthContext about the new session first
            navigate(after_login_route);
        } catch {
            setError('Could not reach the server...');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
        <div>
            <h1 className='flex text-4xl justify-center mt-10 font-bold'>VolunteerMatch</h1>
            <h2 className='flex text-2xl justify-center mt-2 mb-5'>Cause you can...</h2>
        </div>

        <div>
            <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
                <p className="w-3/4 max-sm:w-11/12 text-2xl font-bold mb-5">Welcome</p>

                <input name="email" value={form.email} onChange={handleChange} className="w-3/4 max-sm:w-11/12 h-10 border-2 rounded-md border-black px-2 mb-5" placeholder="Email" type="email" required />
                <input name="password" value={form.password} onChange={handleChange} className="w-3/4 max-sm:w-11/12 h-10 border-2 rounded-md border-black px-2" placeholder="Password" type="password" required />

                {error && <p className="w-3/4 max-sm:w-11/12 text-red-600 mt-4">{error}</p>}

                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="submit" value={loading ? 'Signing in...' : 'Sign In'} disabled={loading} />

                <p className="w-3/4 max-sm:w-11/12 text-xl text-gray-700">Forgot password?</p>
                <Link to="/forgotpassword" className="flex items-center justify-center border-2 border-gray-700 rounded-md w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl bg-gray-200 align-middle">Click here to reset</Link>

                <div className="w-3/4 max-sm:w-11/12 flex py-5 items-center">
                    <div className="grow border-t border-black border-2"></div>
                    <span className="shrink mx-2 text-xl">or</span>
                    <div className="grow border-t border-black border-2"></div>
                </div>
                <Link to="/signup" className="flex items-center justify-center border-2 border-gray-700 rounded-md w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl bg-gray-200 align-middle">Join VolunteerMatch</Link>

                <p className="w-3/4 max-sm:w-11/12">
                    By tapping continue with Google or Apple, you agree to VolunteerMatch's Terms of Use and Privacy Policy
                </p>

                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="button" value="Continue with Google" />
                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="button" value="Continue with Apple" />
            </form>
        </div>
        </>
    )
}

export default Login;
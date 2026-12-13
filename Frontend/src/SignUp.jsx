import { useState } from "react";
import { Link } from "react-router-dom";

const register_backend = '/API_backend/register.php';

const inputClass = 'w-3/4 max-sm:w-11/12 h-10 mb-10 border-2 rounded-md border-black px-2';

function SignUp() {
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(register_backend, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    full_name: `${form.firstName} ${form.lastName}`.trim(),
                    email: form.email,
                    phone: form.phone || null,
                    password: form.password
                }),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Something went wrong');
                return;
            }

            setSuccess('Account created, you can now log in.');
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
                <input name="firstName" value={form.firstName} onChange={handleChange} className={inputClass} placeholder="First Name" type="text" required />
                <input name="lastName" value={form.lastName} onChange={handleChange} className={inputClass} placeholder="Last Name" type="text" required />
                <input name="email" value={form.email} onChange={handleChange} className={inputClass} placeholder="Email" type="email" required />
                <input name="phone" value={form.phone} onChange={handleChange} className={inputClass} placeholder="Phone Number" type="text" onKeyPress={(event => {if (!/[0-9]/.test(event.key) && event.key !== 'Enter') { event.preventDefault();}})} />
                <input name="password" value={form.password} onChange={handleChange} className={inputClass} placeholder="Password" type="password" required />
                <input name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className={inputClass} placeholder="Confirm Password" type="password" required />

                {error && <p className="w-3/4 max-sm:w-11/12 text-red-600 mb-4">{error}</p>}
                {success && <p className="w-3/4 max-sm:w-11/12 text-green-700 mb-4">{success}</p>}

                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="submit" value={loading ? 'Signing up...' : 'Sign Up'} disabled={loading} />

                <p className="w-3/4 max-sm:w-11/12 text-xl font-bold">Already have an account?</p>
                <Link to="/login" className="flex items-center justify-center border-2 border-gray-700 rounded-md w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl bg-gray-200 align-middle">Login</Link>

                <div className="w-3/4 max-sm:w-11/12 flex py-5 items-center">
                    <div className="grow border-t border-black border-2"></div>
                    <span className="shrink mx-2 text-xl">or</span>
                    <div className="grow border-t border-black border-2"></div>
                </div>
                <p className="w-3/4 max-sm:w-11/12 text-sm text-center text-gray-600">By tapping continue with Google or Apple, you agree to VolunteerMatch Terms of Use and Privacy Policy.</p>

                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="button" value="Continue with Google"/>
                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="button" value="Continue with Apple"/>
            </form>
        </div>
        </>
    )
}

export default SignUp;
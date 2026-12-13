import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { format, isValid, parseISO } from "date-fns";
import Navbar from "./components/Navbar";
import foodbankimage from "./assets/foodbankimage.jpg";
import parkcleanupimage from "./assets/parkcleanup.jpg";
import readingbuddyimage from "./assets/readingbuddy.jpg";


const opportunity_backend = '/API_backend/opportunities.php';
const signup_backend = '/API_backend/opportunitiySignups.php'; // spelled to match the file name

// Wireframe style: "15, December 2026". Falls back to the raw text if it isn't a clean date.
function formatDate(value) {
    if (!value) return 'To be confirmed';
    const d = parseISO(value);
    return isValid(d) ? format(d, "d, MMMM yyyy") : value;
}

// "14:00" -> "2pm", "09:30" -> "9:30am"
function formatTime(value) {
    const match = /^(\d{1,2}):(\d{2})/.exec(value || '');
    if (!match) return null;
    const h = parseInt(match[1], 10);
    const suffix = h >= 12 ? 'pm' : 'am';
    const h12 = h % 12 || 12;
    return match[2] === '00' ? `${h12}${suffix}` : `${h12}:${match[2]}${suffix}`;
}

// "10am - 2pm (4 hours)"
function formatTimeRange(start, end) {
    const s = formatTime(start);
    const e = formatTime(end);
    if (!s || !e) return null;

    const toMinutes = (t) => {
        const [h, m] = t.split(':').map(Number);
        return h * 60 + m;
    };
    const hours = (toMinutes(end) - toMinutes(start)) / 60;
    if (hours <= 0) return `${s} - ${e}`;

    const rounded = Math.round(hours * 10) / 10;
    return `${s} - ${e} (${rounded} ${rounded === 1 ? 'hour' : 'hours'})`;
}

function InfoRow({ icon, children }) {
    return (
        <li className="flex items-center gap-4 max-sm:gap-3 text-lg max-sm:text-base">
            <span className="w-8 text-center text-2xl">{icon}</span>
            <span>{children}</span>
        </li>
    );
}

const imageByTitle = {
  'Food Bank Helper': foodbankimage,
  'Park Clean-up': parkcleanupimage,
  'Reading Buddy': readingbuddyimage
};

function OpportunityDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [opp, setOpp] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [signedUp, setSignedUp] = useState(false);
    const [signingUp, setSigningUp] = useState(false);
    const [signupError, setSignupError] = useState('');

    useEffect(() => {
        let cancelled = false;

        const load = async () => {
            setLoading(true);
            setError('');
            setOpp(null);

            try {
                const res = await fetch(`${opportunity_backend}?id=${encodeURIComponent(id)}`, {
                    credentials: 'same-origin'
                });
                const data = await res.json().catch(() => ({}));

                if (cancelled) return;

                if (!res.ok) {
                    setError(
                        data.error === 'Opportunity not found'
                            ? 'This opportunity could not be found.'
                            : data.error || `Could not load this opportunity (error ${res.status}).`
                    );
                    return;
                }

                setOpp(data);
            } catch {
                if (!cancelled) setError('Could not reach the server...');
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        load();
        return () => { cancelled = true; };
    }, [id]);

    // Has this user already signed up to this opportunity?
    useEffect(() => {
        let cancelled = false;
        setSignedUp(false);
        setSignupError('');

        const loadSignups = async () => {
            try {
                const res = await fetch(signup_backend, { credentials: 'same-origin' });
                if (!res.ok) return;
                const data = await res.json();
                if (!cancelled) setSignedUp((data.signups || []).includes(Number(id)));
            } catch {
                // leave as "not signed up"; the button still works
            }
        };

        loadSignups();
        return () => { cancelled = true; };
    }, [id]);

    // Apply (POST) or withdraw (DELETE) depending on the current state
    const toggleSignup = async () => {
        const applying = !signedUp;
        setSignupError('');
        setSigningUp(true);

        try {
            const res = await fetch(signup_backend, {
                method: applying ? 'POST' : 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ opportunity_id: Number(id) }),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setSignupError(data.error || 'Could not update your sign-up');
                return;
            }

            setSignedUp(applying);
        } catch {
            setSignupError('Could not reach the server...');
        } finally {
            setSigningUp(false);
        }
    };

    const goBack = () => {
        if (location.key === 'default') navigate('/dashboard');
        else navigate(-1);
    };

    const timeRange = opp ? formatTimeRange(opp.start_time, opp.end_time) : null;

    return (
        <>
        <div className="w-full max-w-xl mx-auto px-6 max-sm:px-4 pb-10">
            <div>
                <h1 className='flex text-4xl justify-center mt-10 font-bold'>VolunteerMatch</h1>
                <h2 className='flex text-2xl justify-center mt-2 mb-5'>Cause you can...</h2>
            </div>

            <button type="button" onClick={goBack} className="text-2xl font-bold mb-5 cursor-pointer bg-gray-200 border-2 border-gray-700 rounded-md px-4 py-3">
                &lt; Back
            </button>

            {loading && <p className="text-lg">Loading opportunity...</p>}

            {error && (
                <>
                    <p className="text-red-600 text-lg mb-4">{error}</p>
                    <Link to="/dashboard" className="underline">Back to dashboard</Link>
                </>
            )}

            {opp && (
                <>
                    <img className="w-full rounded-sm h-30 mb-5 object-cover border-black border-2" src={imageByTitle[opp.title]} alt={opp.title}></img>

                    <h1 className="text-3xl max-sm:text-2xl font-bold">{opp.title}</h1>
                    <p className="text-gray-700 mb-5">{opp.organisation}</p>

                    <h2 className="text-2xl font-bold mb-1">Overview</h2>
                    <p className="mb-5 whitespace-pre-line">
                        {opp.description || 'No description has been added yet.'}
                    </p>

                    <h2 className="text-2xl font-bold mb-2">Key information</h2>
                    <ul className="flex flex-col gap-3 mb-5">
                        <InfoRow icon="📍">{opp.location || 'Location to be confirmed'}</InfoRow>
                        <InfoRow icon="🗓">{formatDate(opp.start_date)}</InfoRow>
                        {timeRange && <InfoRow icon="🕓">{timeRange}</InfoRow>}
                        {opp.mode && <InfoRow icon="👤">{opp.mode}</InfoRow>}
                    </ul>

                    {opp.skills && (
                        <>
                            <h2 className="text-2xl font-bold mb-1">Skills required</h2>
                            <p className="mb-5">{opp.skills}</p>
                        </>
                    )}

                    {opp.benefits && (
                        <>
                            <h2 className="text-2xl font-bold mb-1">What you'll gain</h2>
                            <p className="mb-5 whitespace-pre-line">{opp.benefits}</p>
                        </>
                    )}


                    {opp.details && (
                        <>
                            <h2 className="text-2xl font-bold mb-1">What you'll do</h2>
                            <p className="mb-5 whitespace-pre-line">{opp.details}</p>
                        </>
                    )}

                <div className="flex flex-col gap-6 mt-8">
                    <button type="button" className="w-full h-12 border-2 border-gray-700 rounded-md bg-gray-200 font-bold text-2xl cursor-pointer">
                        Save Opportunity
                    </button>

                    {signedUp && (
                        <p className="text-center text-lg font-bold">✓ You're signed up for this opportunity</p>
                    )}
                    {signupError && <p className="text-center text-red-600">{signupError}</p>}

                    <button
                        type="button"
                        onClick={toggleSignup}
                        disabled={signingUp}
                        className={`w-full h-12 border-2 border-gray-700 rounded-md font-bold text-2xl cursor-pointer mb-2 disabled:opacity-50 ${signedUp ? 'bg-white' : 'bg-gray-200'}`}
                    >
                        {signingUp ? 'Saving...' : signedUp ? 'Withdraw' : 'Apply now'}
                    </button>
                </div>
                </>
            )}
        </div>
        <Navbar />
        </>
    );
}

export default OpportunityDetails;
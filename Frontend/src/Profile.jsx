import { useState } from "react";
import Navbar from "./components/Navbar";
import { useAuth } from "./AuthContext.jsx";

const profile_backend = '/API_backend/profile.php';

function getInitials(name = '', count = 2) {
    return name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, count)
        .map(part => part[0].toUpperCase())
        .join('');
}

// What the saved user looks like as editable text
const fromUser = (user) => ({
    bio: user.bio || '',
    phone: user.phone || '',
    skills: user.skills || '',
    interests: user.interests || ''
});

const fieldClass = 'w-full border-2 border-black rounded-md bg-gray-300 px-3 py-2';

function Profile () {
    const { user, refresh } = useAuth();

    const [draft, setDraft] = useState(() => fromUser(user));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const saved = fromUser(user);
    const dirty = Object.keys(saved).some(k => draft[k].trim() !== saved[k].trim());

    const handleChange = (e) => {
        let { name, value } = e.target;
        if (name === 'phone') value = value.replace(/[^0-9+ ]/g, ''); // digits, + and spaces only
        setDraft({ ...draft, [name]: value });
    };

    const discard = () => {
        setDraft(fromUser(user));
        setError('');
    };

    const save = async () => {
        setError('');
        setSaving(true);

        // Empty fields are stored as null
        const clean = (v) => v.trim() || null;

        try {
            const res = await fetch(profile_backend, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({
                    // PUT replaces every field, so name and email go back unchanged
                    full_name: user.full_name,
                    email: user.email,
                    phone: clean(draft.phone),
                    bio: clean(draft.bio),
                    skills: clean(draft.skills),
                    interests: clean(draft.interests)
                }),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.error || 'Could not save your profile');
                return;
            }

            await refresh(); // reload the user so the changes show everywhere
        } catch {
            setError('Could not reach the server...');
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
        <div className="w-full h-30 my-10 flex justify-center items-center bg-gray-300 font-bold text-7xl">{getInitials(user.full_name)}</div>

        <div className="flex w-full justify-between mb-5">
            <div className="font-bold text-7xl rounded-full border-2 border-black bg-gray-300 flex items-center justify-center font-mono h-30 w-30 ml-10">{getInitials(user.full_name, 1)}</div>

            <div className="w-1/2 flex flex-col mr-10">
                <textarea
                    name="bio"
                    value={draft.bio}
                    onChange={handleChange}
                    maxLength={500}
                    placeholder="Add a bio..."
                    aria-label="Bio"
                    className={`${fieldClass} h-30 resize-none text-center`}
                />
                <p className="text-sm text-gray-600 text-right">{draft.bio.length}/500</p>

                <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    value={draft.phone}
                    onChange={handleChange}
                    maxLength={20}
                    placeholder="📞 Add a phone number"
                    aria-label="Phone number"
                    className={`${fieldClass} mt-2`}
                />
            </div>
        </div>

        {(dirty || error) && (
            <div className="w-3/4 mx-auto mb-5 flex flex-col gap-2">
                {error && <p className="text-red-600">{error}</p>}
                <div className="flex gap-2">
                    <button type="button" onClick={save} disabled={saving || !dirty} className="border-2 border-gray-700 rounded-md px-4 py-1 font-bold bg-gray-200 cursor-pointer disabled:opacity-50">
                        {saving ? 'Saving...' : 'Save changes'}
                    </button>
                    <button type="button" onClick={discard} disabled={saving} className="border-2 border-gray-700 rounded-md px-4 py-1 font-bold bg-white cursor-pointer">
                        Discard
                    </button>
                </div>
            </div>
        )}

        <div className="flex py-5 justify-evenly">
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Open to</div>
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Availability</div>
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">...</div>
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Preferences</div>
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Skills</div>
        </div>

        <div className="w-3/4 mb-10">
            <h1 className="mx-10 text-3xl font-bold mb-2">About {user.full_name}</h1>

            <h2 className="mx-10 text-2xl font-bold mb-2">Top Skills</h2>
            <div className="mx-10 mb-10">
                <input
                    name="skills"
                    type="text"
                    value={draft.skills}
                    onChange={handleChange}
                    placeholder="e.g. First aid, Teaching, Event planning"
                    aria-label="Skills"
                    className={fieldClass}
                />
            </div>

            <h2 className="mx-10 text-2xl font-bold mb-2">Experience</h2>
            <p className="mx-10 mb-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam beatae facere impedit in iste quas aut mollitia atque repellendus hic rem illum aperiam odio velit eveniet, molestias nihil doloribus neque?</p>

            <h2 className="mx-10 text-2xl font-bold mb-2">Interest</h2>
            <div className="mx-10">
                <textarea
                    name="interests"
                    value={draft.interests}
                    onChange={handleChange}
                    placeholder="e.g. Environment, Youth work, Animal welfare"
                    aria-label="Interests"
                    className={`${fieldClass} h-24 resize-none`}
                />
            </div>
        </div>
        <Navbar />
        </>
    );
}

export default Profile;
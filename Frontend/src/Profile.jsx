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

function Profile () {
    const { user, refresh } = useAuth();

    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState('');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const startEditing = () => {
        setDraft(user.bio || '');
        setError('');
        setEditing(true);
    };

    const cancelEditing = () => {
        setEditing(false);
        setError('');
    };

    const saveBio = async () => {
        setError('');
        setSaving(true);

        try {
            const res = await fetch(profile_backend, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({
                    // PUT replaces every field, so send the current values back unchanged
                    full_name: user.full_name,
                    email: user.email,
                    phone: user.phone ?? null,
                    bio: draft.trim()
                }),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.error || 'Could not save your bio');
                return;
            }

            await refresh(); // reload the user so the new bio shows everywhere
            setEditing(false);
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

            <div className="w-1/2 flex flex-col">
                {editing ? (
                    <>
                        <textarea value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={500} placeholder="Write something about yourself..." className="bg-gray-300 h-30 w-full p-3 border-2 border-black rounded-md resize-none" autoFocus/>
                        <p className="text-sm text-gray-600 text-right">{draft.length}/500</p>

                        {error && <p className="text-red-600">{error}</p>}

                        <div className="flex gap-2 mt-2">
                            <button type="button" onClick={saveBio} disabled={saving} className="border-2 border-gray-700 rounded-md px-4 py-1 font-bold bg-gray-200 cursor-pointer">
                                {saving ? 'Saving...' : 'Save'}
                            </button>
                            <button type="button" onClick={cancelEditing} disabled={saving} className="border-2 border-gray-700 rounded-md px-4 py-1 font-bold bg-white cursor-pointer">
                                Cancel
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="bg-gray-300 flex items-center justify-center h-30 w-full p-3 overflow-y-auto text-center whitespace-pre-line">
                            {user.bio || 'No bio yet'}
                        </div>
                        <button type="button" onClick={startEditing} className="mt-2 self-start border-2 border-gray-700 rounded-md px-4 py-1 font-bold bg-gray-200 cursor-pointer">
                            Edit bio
                        </button>
                    </>
                )}
            </div>
        </div>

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
            <ul className="list-disc mx-10 mb-10">
                <li></li>
                <li></li>
                <li></li>
            </ul>

            <h2 className="mx-10 text-2xl font-bold mb-2">Experience</h2>
            <p className="mx-10 mb-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam beatae facere impedit in iste quas aut mollitia atque repellendus hic rem illum aperiam odio velit eveniet, molestias nihil doloribus neque?</p>

            <h2 className="mx-10 text-2xl font-bold mb-2">Interest</h2>
            <p className="mx-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate maiores voluptatibus, doloribus facilis quis facere unde nesciunt!</p>
        </div>
        <Navbar />
        </>
    );
}

export default Profile;
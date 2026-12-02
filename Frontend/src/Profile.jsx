import Navbar from "./components/Navbar";

function Profile () {
    return (
        <>
        <div className="w-full h-30 my-10 flex justify-center items-center bg-gray-300 font-bold text-7xl">JD</div>

        <div className="flex w-full justify-between mb-5">
            <div className="font-bold text-7xl rounded-full border-2 border-black bg-gray-300 flex items-center justify-center font-mono h-30 w-30 ml-10">J</div>
            <div className="font-bold text-7xl bg-gray-300 flex items-center justify-center font-mono h-30 w-1/2">Bio</div>
        </div>

        <div className="flex py-5 justify-evenly">
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Open to</div>
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Availability</div>
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">...</div>
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Preferences</div>
            <div className="flex px-5 h-10 rounded-md border-2 border-black bg-gray-300 text-xl font-bold justify-center items-center">Skills</div>
        </div>

        <div className="w-3/4 mb-10">
            <h1 className="mx-10 text-3xl font-bold mb-2">About JD</h1>
            <h2 className="mx-10 text-2xl font-bold mb-2">Top Skills</h2>
            <ul className="list-disc mx-10 mb-10">
                <li></li>
                <li></li>
                <li></li>
            </ul>

            <h2 className="mx-10 text-2xl font-bold mb-2">Experience</h2>
            <p className="mx-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam beatae facere impedit in iste quas aut mollitia atque repellendus hic rem illum aperiam odio velit eveniet, molestias nihil doloribus neque?Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae assumenda, exercitationem possimus itaque vel reprehenderit impedit dolorem ad doloremque delectus labore, in voluptates eaque saepe minima neque aliquam nobis veniam.</p>
            <h2 className="mx-10 text-2xl font-bold mb-2">Interest</h2>
            <p className="mx-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate maiores voluptatibus, doloribus facilis quis facere unde nesciunt! Quidem iure ab nemo, quae harum incidunt enim expedita. Aperiam officia recusandae nisi! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi nisi expedita accusamus culpa aliquam repudiandae placeat odit error corporis soluta, a minus non omnis debitis nihil quia fugiat modi voluptatem.</p>
        </div>
        <Navbar />
        </>
    );
}

export default Profile;

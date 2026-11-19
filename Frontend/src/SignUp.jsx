function SignUp() {
    return (
        <>
        <div>
            <h1 className='flex text-4xl justify-center mt-10 font-bold'>VolunteerMatch</h1>
            <h2 className='flex text-2xl justify-center mt-2 mb-5'>Cause you can...</h2>
        </div>

        <div>
            <form className="w-full flex flex-col items-center">
                <input className="w-3/4 h-10 mb-10 border-2 rounded-md border-black" placeholder="First Name" type="text"></input>
                <input className="w-3/4 h-10 mb-10 border-2 rounded-md border-black" placeholder="Last Name" type="text"></input>
                <input className="w-3/4 h-10 mb-10 border-2 rounded-md border-black" placeholder="Email" type="text"></input>
                <input className="w-3/4 h-10 mb-10 border-2 rounded-md border-black" placeholder="Phone Number" type="text" onKeyPress={(event => {if (!/[0-9]/.test(event.key)) { event.preventDefault();}})}></input>
                <input className="w-3/4 h-10 mb-10 border-2 rounded-md border-black" placeholder="Password" type="text"></input>
                <input className="w-3/4 h-10 mb-10 border-2 rounded-md border-black" placeholder="Confirm Password" type="text"></input>
                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="button" value="Sign Up"/>
                <label className="w-3/4 text-xl font-bold">Already have an account?</label>
                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="button" value="Login"/>
                <label className="w-3/4 text-xl font-bold flex justify-center mb-5">Or</label>
                <label className="w-1/4 text-xl font-bold flex text-center align-middle">By tapping continue with Google or Apple, you agree to VolunteerMatch Terms of Use and Privacy Policy.</label>
                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="button" value="Continue with Google"/>
                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="button" value="Continue with Apple"/>
            </form>
        </div>
        </>
    )
}

export default SignUp;
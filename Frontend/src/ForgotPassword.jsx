import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword () {
    return (
        <>
        <div>
            <h1 className='flex text-4xl justify-center mt-10 font-bold'>VolunteerMatch</h1>
            <h2 className='flex text-2xl justify-center mt-2 mb-5'>Cause you can...</h2>
        </div>

        <div>
            <form className="w-full flex flex-col items-center">
                <p className="w-3/4 max-sm:w-11/12 text-2xl font-bold mb-5">Forgot Password?</p>
                <input name="userlogin" className="w-3/4 max-sm:w-11/12 h-10 border-2 border-black rounded-md px-2 mb-5" placeholder="Email or Phone" type="text" required />
                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="submit" value="Click here to reset" />

                <div className="w-3/4 max-sm:w-11/12 flex py-5 items-center">
                    <div className="grow border-t border-black border-2"></div>
                    <span className="shrink mx-2 text-xl">or</span>
                    <div className="grow border-t border-black border-2"></div>
                </div>

                <Link to="/login" className="flex items-center justify-center border-2 border-gray-700 rounded-md w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl bg-gray-200 align-middle">Sign In</Link>
                <Link to="/signup" className="flex items-center justify-center border-2 border-gray-700 rounded-md w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl bg-gray-200 align-middle">Join VolunteerMatch</Link>

                <p className="w-3/4 max-sm:w-11/12">
                    By tapping continue with Google or Apple, you agree to VolunteerMatch's Terms of Use and Privacy Policy
                </p>

                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="submit" value="Continue with Google"/>
                <input className="border-2 border-gray-700 rounded-md cursor-pointer w-3/4 max-sm:w-11/12 h-15 my-5 font-bold text-2xl align-center bg-gray-200" type="submit" value="Continue with Apple"/>
            </form>
        </div>
        </>
    );
}

export default ForgotPassword;
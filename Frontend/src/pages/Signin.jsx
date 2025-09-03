import axios from "axios";
import React, { useContext, useRef } from "react";
import { UserContext } from "../context/UserContext";

export default function Signin() {
  const { userLogin } = useContext(UserContext);

  const emailref = useRef();
  const paswordref = useRef();

  const handlesubmit = async (e) => {
    e.preventDefault();
    let user = {
      email: emailref.current.value,
      password: paswordref.current.value,
    };
    try {
      let response = await axios.post(
        "http://localhost:3000/api/user/login",
        user
      );
      console.log(response.data);
      userLogin(response.data.user);
      alert(response.data.message);
    } catch (error) {
      alert(error);
    }
  };

  return (
    <div>
      <section className="bg-[#FAF3E0]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Login Form */}
          <div className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8 sm:py-16 lg:py-24 bg-[#FAF3E0]">
            <div className="xl:w-full xl:max-w-sm 2xl:max-w-md xl:mx-auto">
              <h2 className="text-3xl font-bold leading-tight text-[#5C4033] sm:text-4xl">
                Sign in to Your Hotel Portal
              </h2>
              <p className="mt-2 text-base text-[#8B735B]">
                Don’t have an account?{" "}
                <a
                  href="Signup"
                  className="font-medium text-[#492b04] hover:underline"
                >
                  Create a free account
                </a>
              </p>

              <form onSubmit={handlesubmit} className="mt-8">
                <div className="space-y-5">
                  <div>
                    <label className="text-base font-medium text-[#5C4033]">
                      Email address
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="email"
                        ref={emailref}
                        placeholder="Enter email"
                        className="block w-full p-4 text-[#5C4033] placeholder-[#8B735B] border border-[#D2B48C] rounded-md bg-[#FFF9F3] focus:outline-none focus:border-[#C3A580] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-base font-medium text-[#5C4033]">
                        Password
                      </label>
                      <a
                        href="#"
                        className="text-sm font-medium text-[#492b04] hover:underline"
                      >
                        Forgot password?
                      </a>
                    </div>
                    <div className="mt-2.5">
                      <input
                        type="password"
                        ref={paswordref}
                        placeholder="Enter your password"
                        className="block w-full p-4 text-[#5C4033] placeholder-[#8B735B] border border-[#D2B48C] rounded-md bg-[#FFF9F3] focus:outline-none focus:border-[#C3A580] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center w-full px-4 py-4 text-base font-semibold text-white bg-[#5C4033] rounded-md hover:bg-[#4B352A] transition-all"
                    >
                      Log in
                    </button>
                  </div>
                </div>
              </form>

              <div className="mt-3 space-y-3">
                <button
                  type="button"
                  className="relative inline-flex items-center justify-center w-full px-4 py-4 text-base font-semibold text-[#5C4033] bg-white border-2 border-[#D2B48C] rounded-md hover:bg-[#FFF9F3] focus:outline-none"
                >
                  <div className="absolute inset-y-0 left-0 p-4">
                    <svg
                      className="w-6 h-6 text-red-500"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z" />
                    </svg>
                  </div>
                  Sign in with Google
                </button>

                <button
                  type="button"
                  className="relative inline-flex items-center justify-center w-full px-4 py-4 text-base font-semibold text-[#5C4033] bg-white border-2 border-[#D2B48C] rounded-md hover:bg-[#FFF9F3] focus:outline-none"
                >
                  <div className="absolute inset-y-0 left-0 p-4">
                    <svg
                      className="w-6 h-6 text-[#1877F2]"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202h3.312z" />
                    </svg>
                  </div>
                  Sign in with Facebook
                </button>
              </div>
            </div>
          </div>

          {/* Right Side Illustration */}
          <div className="flex items-center justify-center px-4 py-10 bg-[#F0E8D9] sm:px-6 lg:px-8 sm:py-16 lg:py-24">
            <div>
              <img
                className="w-full mx-auto rounded-lg shadow-md"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnoT2Tq8Ouzh7kf2_bX09PtIcjdMs-FnXv0g&s"
                alt="Luxury Hotel Lobby"
              />

              <div className="w-full max-w-md mx-auto xl:max-w-xl mt-6">
                <h3 className="text-2xl font-bold text-center text-[#5C4033]">
                  Manage your Hotel Seamlessly
                </h3>
                <p className="leading-relaxed text-center text-[#8B735B] mt-2.5">
                  Simplify staff tasks, bookings, check-ins, and customer
                  experiences — all in one place.
                </p>

                <div className="flex items-center justify-center mt-10 space-x-3">
                  <div className="bg-[#5C4033] rounded-full w-20 h-1.5"></div>
                  <div className="bg-[#D2B48C] rounded-full w-12 h-1.5"></div>
                  <div className="bg-[#EAD9C3] rounded-full w-12 h-1.5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

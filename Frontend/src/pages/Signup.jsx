import axios from "axios";
import React, { useRef } from "react";

export default function Signup() {
  const nameref = useRef();
  const emailref = useRef();
  const Passwordref = useRef();

  const handlesubmit = async (e) => {
    e.preventDefault();
    let user = {
      name: nameref.current.value,
      email: emailref.current.value,
      password: Passwordref.current.value,
    };

    try {
      let response = await axios.post(
        "http://localhost:3000/api/user/register",
        user
      );
      console.log(response.data);
      alert(response.data.message);
    } catch (error) {
      alert(error);
    }
  };

  return (
    <div>
      <section className="bg-[#FAF3E07]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Signup Form */}
          <div className="flex items-center justify-center px-4 py-10 bg-[#FAF3E0] sm:px-6 lg:px-8 sm:py-16 lg:py-24">
            <div className="xl:w-full xl:max-w-sm 2xl:max-w-md xl:mx-auto">
              <h2 className="text-3xl font-bold leading-tight text-[#4B3832] sm:text-4xl">
                Sign up to Hotel Portal
              </h2>
              <p className="mt-2 text-base text-[#7B5E57]">
                Already have an account?{" "}
                <a
                  href="signin"
                  className="font-medium text-[#492B04] hover:underline"
                >
                  Login
                </a>
              </p>

              <form className="mt-8" onSubmit={handlesubmit}>
                <div className="space-y-5">
                  <div>
                    <label className="text-base font-medium text-[#4B3832]">
                      Full Name
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="text"
                        ref={nameref}
                        placeholder="Enter your full name"
                        className="block w-full p-4 text-[#4B3832] placeholder-[#8B735B] border border-[#D6C1B1] rounded-md bg-[#FDF8F5] focus:outline-none focus:border-[#C8B6A6] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-base font-medium text-[#4B3832]">
                      Email address
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="email"
                        ref={emailref}
                        placeholder="Enter your email"
                        className="block w-full p-4 text-[#4B3832] placeholder-[#8B735B] border border-[#D6C1B1] rounded-md bg-[#FDF8F5] focus:outline-none focus:border-[#C8B6A6] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-base font-medium text-[#4B3832]">
                      Password
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="password"
                        ref={Passwordref}
                        placeholder="Enter your password"
                        className="block w-full p-4 text-[#4B3832] placeholder-[#8B735B] border border-[#D6C1B1] rounded-md bg-[#FDF8F5] focus:outline-none focus:border-[#C8B6A6] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="agree"
                      className="w-5 h-5 text-[#4B3832] bg-white border-[#D6C1B1] rounded"
                    />
                    <label
                      htmlFor="agree"
                      className="ml-3 text-sm text-[#7B5E57]"
                    >
                      I agree to the{" "}
                      <a href="#" className="text-[#492B04] hover:underline">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="#" className="text-[#492B04] hover:underline">
                        Privacy Policy
                      </a>
                    </label>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center w-full px-4 py-4 text-base font-semibold text-white bg-[#4B3832] rounded-md hover:bg-[#3B2C28] transition-all"
                    >
                      Create free account
                    </button>
                  </div>
                </div>
              </form>

              <div className="mt-3 space-y-3">
                <button
                  type="button"
                  className="relative inline-flex items-center justify-center w-full px-4 py-4 text-base font-semibold text-[#4B3832] bg-white border-2 border-[#D6C1B1] rounded-md hover:bg-[#FDF8F5] focus:outline-none"
                >
                  <div className="absolute inset-y-0 left-0 p-4">
                    <svg
                      className="w-6 h-6 text-red-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z" />
                    </svg>
                  </div>
                  Sign up with Google
                </button>

                <button
                  type="button"
                  className="relative inline-flex items-center justify-center w-full px-4 py-4 text-base font-semibold text-[#4B3832] bg-white border-2 border-[#D6C1B1] rounded-md hover:bg-[#FDF8F5] focus:outline-none"
                >
                  <div className="absolute inset-y-0 left-0 p-4">
                    <svg
                      className="w-6 h-6 text-[#1877F2]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202h3.312z" />
                    </svg>
                  </div>
                  Sign up with Facebook
                </button>
              </div>
            </div>
          </div>

          {/* Right Side Illustration */}
          <div className="flex items-center justify-center px-4 py-10 bg-[#F0E8D9] sm:py-16 lg:py-24 sm:px-6 lg:px-8">
            <div>
              <img
                className="w-full mx-auto rounded-lg shadow-md"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnoT2Tq8Ouzh7kf2_bX09PtIcjdMs-FnXv0g&s"
                alt="Luxury Hotel Room"
              />

              <div className="w-full max-w-md mx-auto xl:max-w-xl mt-6">
                <h3 className="text-2xl font-bold text-center text-[#4B3832]">
                  Elevate Your Hotel Management
                </h3>
                <p className="leading-relaxed text-center text-[#7B5E57] mt-2.5">
                  Streamline reservations, staff coordination, and guest
                  experiences with an all-in-one portal.
                </p>

                <div className="flex items-center justify-center mt-10 space-x-3">
                  <div className="bg-[#4B3832] rounded-full w-20 h-1.5"></div>
                  <div className="bg-[#D6C1B1] rounded-full w-12 h-1.5"></div>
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

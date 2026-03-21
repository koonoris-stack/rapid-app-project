"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: handle sign up
  };

  return (
    <div className="max-w-[430px] mx-auto min-h-dvh bg-white">
      <div className="px-[30px] flex flex-col min-h-dvh">
        {/* Title */}
        <div className="pt-[54px]">
          <h1 className="font-normal text-[20px] text-black">
            Create an account
          </h1>
          <p className="font-normal text-[11px] text-[#121212] max-w-[195px]">
            Let&apos;s help you set up your account, it won&apos;t take long.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1">
          {/* Name */}
          <div className="mt-[20px]">
            <label className="block font-normal text-[14px] text-[#121212] mb-[5px]">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-[55px] border border-[#D9D9D9] rounded-[10px] px-4 text-[11px] placeholder:text-[#D9D9D9] outline-none focus:border-[#129575]"
            />
          </div>

          {/* Email */}
          <div className="mt-[20px]">
            <label className="block font-normal text-[14px] text-[#121212] mb-[5px]">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-[55px] border border-[#D9D9D9] rounded-[10px] px-4 text-[11px] placeholder:text-[#D9D9D9] outline-none focus:border-[#129575]"
            />
          </div>

          {/* Password */}
          <div className="mt-[20px]">
            <label className="block font-normal text-[14px] text-[#121212] mb-[5px]">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter Passwrod"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-[55px] border border-[#D9D9D9] rounded-[10px] px-4 text-[11px] placeholder:text-[#D9D9D9] outline-none focus:border-[#129575]"
            />
          </div>

          {/* Confirm Password */}
          <div className="mt-[20px]">
            <label className="block font-normal text-[14px] text-[#121212] mb-[5px]">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Retype Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full h-[55px] border border-[#D9D9D9] rounded-[10px] px-4 text-[11px] placeholder:text-[#D9D9D9] outline-none focus:border-[#129575]"
            />
          </div>

          {/* Accept Terms */}
          <div className="mt-[20px] flex items-center gap-[8px]">
            <button
              type="button"
              onClick={() => setAcceptTerms(!acceptTerms)}
              className={`w-[17px] h-[17px] rounded-[5px] border-2 border-[#FF9C00] flex items-center justify-center shrink-0 ${
                acceptTerms ? "bg-[#FF9C00]" : "bg-white"
              }`}
            >
              {acceptTerms && (
                <svg
                  width="10"
                  height="8"
                  viewBox="0 0 10 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <span className="text-[11px] text-[#FF9C00]">
              Accept terms &amp; Condition
            </span>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="mt-[23px] w-full h-[60px] bg-[#129575] rounded-[10px] flex items-center justify-center gap-2 text-white font-semibold text-[16px]"
          >
            <span>Sign Up</span>
            <Image
              src="/images/arrow-right.svg"
              alt="Arrow right"
              width={20}
              height={20}
            />
          </button>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Or Sign in With divider */}
          <div className="flex items-center gap-2 mb-[20px]">
            <div className="flex-1 h-px bg-[#D9D9D9]" />
            <span className="text-[11px] text-[#D9D9D9] whitespace-nowrap">
              Or Sign in With
            </span>
            <div className="flex-1 h-px bg-[#D9D9D9]" />
          </div>

          {/* Social Buttons */}
          <div className="flex items-center justify-center gap-[25px] mt-[17px]">
            <button
              type="button"
              className="w-[44px] h-[44px] bg-white rounded-[10px] shadow-md flex items-center justify-center"
            >
              <Image
                src="/icons/google.svg"
                alt="Google"
                width={24}
                height={24}
              />
            </button>
            <button
              type="button"
              className="w-[44px] h-[44px] bg-white rounded-[10px] shadow-md flex items-center justify-center"
            >
              <Image
                src="/icons/facebook.svg"
                alt="Facebook"
                width={24}
                height={24}
              />
            </button>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-[11px] text-[#121212] mt-[20px] pb-[40px]">
            Already a member?{" "}
            <Link href="/sign-in" className="text-[#FF9C00]">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: handle sign in
  };

  return (
    <div className="max-w-[430px] mx-auto min-h-dvh bg-white">
      <div className="px-[30px] flex flex-col min-h-dvh">
        {/* Title */}
        <div className="pt-[94px]">
          <h1 className="font-semibold text-[30px] leading-tight text-black">
            Hello,
          </h1>
          <p className="font-normal text-[20px] text-[#121212]">
            Welcome Back!
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1">
          {/* Email */}
          <div className="mt-[57px]">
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
          <div className="mt-[30px]">
            <label className="block font-normal text-[14px] text-[#121212] mb-[5px]">
              Enter Password
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-[55px] border border-[#D9D9D9] rounded-[10px] px-4 text-[11px] placeholder:text-[#D9D9D9] outline-none focus:border-[#129575]"
            />
          </div>

          {/* Forgot Password */}
          <div className="mt-[20px] px-[10px]">
            <button type="button" className="text-[11px] text-[#FF9C00]">
              Forgot Password?
            </button>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="mt-[22px] w-full h-[60px] bg-[#129575] rounded-[10px] flex items-center justify-center gap-2 text-white font-semibold text-[16px]"
          >
            <span>Sign In</span>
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

          {/* Sign Up Link */}
          <p className="text-center text-[11px] text-[#121212] mt-[20px] pb-[40px]">
            Don&apos;t have an account?{" "}
            <Link href="/sign-up" className="text-[#FF9C00]">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

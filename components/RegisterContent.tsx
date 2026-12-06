"use client";
import Image from "next/image";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function RegisterContent() {
  /* For input user email and password */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  /* State for show password */
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  /* State for error */
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  /* for checking password */
  const isMisMatch = confirmPassword.length > 0 && password !== confirmPassword;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password || !confirmPassword) {
      setError("Semua kolom wajib diisi!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password dan Confirm Password tidak sama!");
      return;
    }

    if (password.length < 8) {
      setError("Password harus minimal 8 karakter!");
      return;
    }

    setIsSubmitting(true);
    /* Register to AUTH SUPABASE !!!! */
    try {
      const supabase = createClient();
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      setSuccess("Pendaftaran berhasil. Cek email untuk konfirmasi.");
    } catch {
      setError("Gagal terhubung ke Supabase. Coba lagi.");
    } finally {
      setIsSubmitting(false);
    }

    setError("");
    setIsSubmitting(false);
  };
  return (
    <div className="flex flex-col items-center md:flex-row gap-2 justify-center">
      <div className="flex flex-col md:gap-4 rounded-[5px] bg-[#FDEDED] w-full p-10 ">
        <div className="flex flex-col ">
          {/* Icon Nokamemo */}
          <div className="flex items-center cursor-pointer pl-10 md:pl-8 pt-2">
            <div className="relative inline-block ">
              <Image
                src="/images/madoka-icon.gif"
                width={64}
                height={64}
                unoptimized
                className=" md:flex absolute -left-11 -top-4 size-14 md:size-16 object-contain object-center"
                alt="Madoka Icon"
              />
              <h1 className="font-bold text-[26px] md:text-[36px] text-[#FFA6B5]">
                NokaMemo
                <Image
                  src="/images/flower.png"
                  width={64}
                  height={64}
                  className="size-5 object-contain object-center absolute top-2 -right-3"
                  alt="Flower"
                />
              </h1>
            </div>
          </div>
          {/* Judul */}
          <div>
            <h1 className=" text-[32px] md:text-[64px] text-[#FFA6B5] font-bold">
              Register
            </h1>
          </div>
          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            {/* email */}
            <div className="flex flex-col">
              <label className="text-[#FFA6B5] text-base text-[21px]">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white text-[#FFA6B5] placeholder-[#FFA6B5]/50 w-full font-bold text-base md:text-[18px] px-3 py-2 rounded-[5px] border-2 border-[#FFA6B5] focus:outline-none focus:ring-2 focus:ring-[#FFA6B5]/40"
                placeholder="Email"
              />
            </div>
            {/* Password */}
            <div className="flex flex-col">
              <label className="text-[#FFA6B5] text-base text-[21px]">
                Password
              </label>
              <div className="relative w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`bg-white text-[#FFA6B5] placeholder-[#FFA6B5]/50 w-full font-bold text-base md:text-[18px] px-3 py-2 rounded-[5px] border-2 focus:outline-none focus:ring-2 ${isMisMatch ? "border-red-500 focus:ring-red-300" : "border-[#FFA6B5] focus:ring-[#FFA6B5]/40"}`}
                  placeholder="Password"
                />

                {/* Tombol Mata */}
                <button
                  type="button" // Wajib 'button' agar tidak ikut men-submit form saat diklik
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FFA6B5] hover:text-[#ff8fa3] cursor-pointer"
                >
                  {showPassword ? (
                    /* Ikon Mata Dicoret (Hide) */
                    <svg
                      xmlns="http://w3.org"
                      width="22"
                      height="22"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z" />
                      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829" />
                      <path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z" />
                    </svg>
                  ) : (
                    /* Ikon Mata Terbuka (Show) */
                    <svg
                      xmlns="http://w3.org"
                      width="22"
                      height="22"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
                      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            {/* Confirm Password */}
            <div className="flex flex-col">
              <label className="text-[#FFA6B5] text-base text-[21px]">
                Confirm Password
              </label>
              <div className="relative w-full">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`bg-white text-[#FFA6B5] placeholder-[#FFA6B5]/50 w-full font-bold text-base md:text-[18px] px-3 py-2 rounded-[5px] border-2 ${isMisMatch ? "border-red-500 focus:ring-red-300" : "border-[#FFA6B5] focus:ring-[#FFA6B5]/40"}  focus:outline-none focus:ring-2`}
                  placeholder="Password"
                />

                {/* Tombol Mata */}
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FFA6B5] hover:text-[#ff8fa3] cursor-pointer"
                >
                  {showConfirmPassword ? (
                    /* Ikon Mata Dicoret (Hide) */
                    <svg
                      xmlns="http://w3.org"
                      width="22"
                      height="22"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z" />
                      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829" />
                      <path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z" />
                    </svg>
                  ) : (
                    /* Ikon Mata Terbuka (Show) */
                    <svg
                      xmlns="http://w3.org"
                      width="22"
                      height="22"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
                      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm font-bold text-center">
                {error}
              </p>
            )}
            {success && (
              <p className="text-green-500 text-sm font-bold text-center">
                {success}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="text-[#ffff] text-[20px] font-bold  px-6 py-2 cursor-pointer bg-[#FFA6B5] rounded-[5px] border-4 border-[#ffff]"
            >
              Register
            </button>
          </form>
        </div>
        {/* Button */}
        <div className="flex flex-col md:gap-5">
          {/* Register */}
          <div className="self-end">
            <span className="text-[#FFA6B5]">
              Already have an account?{" "}
              <a href="/login" className="font-bold">
                Log in
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

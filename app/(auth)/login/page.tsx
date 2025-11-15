"use client";

import { useState } from "react";
import Image from "next/image";
import students from "@/public/images/studentss.svg";
import logo from "@/public/images/logo.png";
import bg from "@/public/images/bg.jpg";
import { useDispatch } from "react-redux";
import { setUserData } from "@/redux/slices/userSlice";
import india from "@/public/images/india.svg";

const BASE_URL = "https://nexlearn.noviindusdemosites.in";

export default function Page() {
  const [countryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();

  const fullMobile = countryCode + mobile;

  const handleSendOtp = async () => {
    if (mobile.length !== 10) {
      setMessage("Enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const form = new FormData();
      form.append("mobile", fullMobile);

      const res = await fetch(`${BASE_URL}/auth/send-otp`, {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      if (data.success) {
        setOtpSent(true);
        setMessage("OTP sent successfully!");
      } else {
        setMessage(data.message || "Failed to send OTP");
      }
    } catch (err) {
      setMessage("Network error while sending OTP");
    }

    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setMessage("Enter valid 6-digit OTP");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const form = new FormData();
      form.append("mobile", fullMobile);
      form.append("otp", otp);

      const res = await fetch(`${BASE_URL}/auth/verify-otp`, {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      if (!data.success) {
        setMessage(data.message);
        setLoading(false);
        return;
      }

      dispatch(
        setUserData({
          mobile: fullMobile,
          token: data.access_token || "",
          refreshToken: data.refresh_token || "",
          userExist: data.login,
        })
      );

      if (data.login) {
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);
        window.location.href = "/";
        return;
      }

      window.location.href = `/register?mobile=${fullMobile}`;
    } catch (err) {
      setMessage("Network error while verifying OTP");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-black/55">

      <div className="absolute inset-0 -z-10">
        <Image src={bg} alt="bg" fill className="object-cover" priority />
      </div>

      {/* MAIN CONTAINER */}
      <div className="
        bg-[#1d3343] 
        w-full sm:w-[880px]  
        p-3  
        flex flex-col sm:flex-row  
        justify-between 
        items-center 
        rounded-2xl 
        gap-6
      ">

        {/* LEFT SIDE */}
        <div className="
          flex flex-col justify-between items-center 
          w-full 
          sm:h-[450px]
        ">
          <div className="flex items-center gap-4 mb-6">
            <Image src={logo} alt="logo" width={88} height={83} />
            <div>
              <h1 className="text-3xl sm:text-4xl font-poppins font-semibold text-white">
                NexLearn
              </h1>
              <p className="text-gray-300 text-sm -mt-1 font-semibold">
                futuristic learning
              </p>
            </div>
          </div>

          <Image
            src={students}
            width={300}
            className="object-contain sm:w-[350px]"
            alt="students"
            priority
          />
        </div>

        {/* RIGHT SIDE */}
        <div
          className="
            bg-white 
            p-6 
            flex flex-col justify-between 
            rounded-md  
            w-full sm:w-[794px] 
            h-auto sm:h-[490px]
          "
        >
          <div className="space-y-3 max-w-sm w-full mx-auto">

            {!otpSent ? (
              <>
                <h2 className="text-2xl font-inter font-semibold text-[#1d3343]">
                  Enter your phone number
                </h2>
                <p className="text-gray-600">
                  We use your mobile number to identify your account
                </p>

                <div className="border rounded-lg px-4 py-3 flex items-center gap-3 w-full">
                  <span className="text-sm flex gap-2">
                    <Image src={india} width={20} height={20} alt="india" />
                    +91
                  </span>

                  <input
                    type="number"
                    placeholder="Enter mobile number"
                    className="w-full outline-none text-gray-700"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </div>

                <p className="text-[13px] text-gray-400">
                  By tapping Get started, you agree to the Terms & Conditions
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-inter font-semibold text-[#1d3343]">
                  Enter OTP
                </h2>
                <p className="text-gray-600">OTP sent to {fullMobile}</p>

                <input
                  type="number"
                  placeholder="Enter 6-digit OTP"
                  className="border rounded-lg px-4 py-3 w-full outline-none"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />

                <p
                  onClick={handleSendOtp}
                  className="text-sm text-[#1d3343] font-semibold mt-2 cursor-pointer hover:underline"
                >
                  Resend OTP
                </p>
              </>
            )}

            {message && (
              <p className="text-sm text-red-600 font-medium">{message}</p>
            )}
          </div>

          <button
            className="
              w-full 
              h-12 
              bg-[#1d3343] 
              text-white 
              font-semibold 
              rounded-lg 
              hover:bg-black/80 
              transition
            "
            onClick={!otpSent ? handleSendOtp : handleVerifyOtp}
            disabled={loading}
          >
            {loading ? "Please wait..." : !otpSent ? "Get OTP" : "Verify OTP"}
          </button>
        </div>
      </div>
    </div>
  );
}

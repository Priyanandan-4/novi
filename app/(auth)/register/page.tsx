// @ts-nocheck
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import students from "@/public/images/studentss.svg";
import logo from "@/public/images/logo.png";
import bg from "@/public/images/bg.jpg";
import { ImagePlus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUserData } from "@/redux/slices/userSlice";

const BASE_URL = "https://nexlearn.noviindusdemosites.in";

const Page = () => {
  const searchParams = useSearchParams();
  const dispatch = useDispatch();

  // Get mobile from URL
  const mobileFromOtp = searchParams.get("mobile") || "";
  const cleanMobile = mobileFromOtp.replace(/[^\d]/g, "");

  const finalMobile =
    cleanMobile.length === 12 && cleanMobile.startsWith("91")
      ? "+" + cleanMobile
      : cleanMobile.length === 10
      ? "+91" + cleanMobile
      : "";

  // States
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [qualification, setQualification] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!finalMobile) setMessage("Mobile number is required.");
  }, [finalMobile]);

  // Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  // Submit Profile
  const handleSubmit = async () => {
    setMessage("");

    if (!finalMobile) return setMessage("Invalid mobile number.");
    if (!profileImage) return setMessage("Please upload a profile picture.");
    if (!name || !email || !qualification)
      return setMessage("Please fill all fields.");

    setLoading(true);

    try {
      const form = new FormData();
      form.append("mobile", finalMobile);
      form.append("name", name);
      form.append("email", email);
      form.append("qualification", qualification);
      form.append("profile_image", profileImage);

      const res = await fetch(`${BASE_URL}/auth/create-profile`, {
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
          mobile: finalMobile,
          token: data.access_token,
          refreshToken: data.refresh_token,
          userExist: true,
        })
      );

      localStorage.setItem("token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);

      window.location.href = "/";
    } catch (error) {
      setMessage("Failed to create profile.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-black/55">
      
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image src={bg} alt="background" fill className="object-cover" priority />
      </div>

      {/* MAIN CARD */}
      <div
        className="
          bg-[#1d3343] 
          w-full sm:w-[880px] 
          p-3 
          flex flex-col sm:flex-row 
          justify-between 
          items-center 
          rounded-2xl 
          gap-6
        "
      >
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-between items-center w-full sm:h-[450px]">
          <div className="flex items-center gap-4 mb-4">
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
            h-[490px]     /* Same height as login */
          "
        >
          {/* SCROLLABLE INPUT CONTENT */}
          <div
            className="
              space-y-4 
              max-w-sm 
              w-full 
              mx-auto 
              overflow-y-auto 
              pr-2 
              scrollbar-hide
              [&::-webkit-scrollbar]:hidden 
              [-ms-overflow-style:none] 
              [scrollbar-width:none]
            "
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <h2 className="text-2xl font-inter font-semibold text-[#1d3343]">
              Add your details
            </h2>

            {/* PROFILE IMAGE */}
            <label className="block">
              <p className="font-medium text-gray-700 mb-1">Profile Picture</p>
              <div className="relative w-40 h-40 mx-auto border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gray-500 overflow-hidden">
                {previewImage ? (
                  <img src={previewImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <ImagePlus className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-400">Add Profile Picture</span>
                  </>
                )}

                <input
                  type="file"
                  className="absolute inset-0 opacity-0"
                  onChange={handleImageUpload}
                />
              </div>
            </label>

            {/* FULL NAME */}
            <label className="block">
              <p className="font-medium text-gray-700 mb-1">Full Name</p>
              <input
                type="text"
                placeholder="Enter your full name"
                className="border rounded-lg px-4 py-3 w-full outline-none text-gray-700"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            {/* EMAIL */}
            <label className="block">
              <p className="font-medium text-gray-700 mb-1">Email Address</p>
              <input
                type="email"
                placeholder="Enter your email"
                className="border rounded-lg px-4 py-3 w-full outline-none text-gray-700"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            {/* QUALIFICATION */}
            <label className="block">
              <p className="font-medium text-gray-700 mb-1">Qualification</p>
              <input
                type="text"
                placeholder="Enter your qualification"
                className="border rounded-lg px-4 py-3 w-full outline-none text-gray-700"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
              />
            </label>

            {/* MOBILE DISPLAY - HIDDEN FROM UI OUTPUT */}
            <p className="hidden">
              Mobile Number: <span>{finalMobile}</span>
            </p>

            {message && <p className="text-red-600 text-sm">{message}</p>}
          </div>

          {/* SUBMIT BUTTON */}
          <button
            onClick={handleSubmit}
            className="w-full h-12 bg-[#1d3343] text-white font-semibold rounded-lg hover:bg-black/80 transition"
            disabled={loading}
          >
            {loading ? "Please wait..." : "Create Profile"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;
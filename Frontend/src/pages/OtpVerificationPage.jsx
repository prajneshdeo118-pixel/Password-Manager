import React, { useState, useRef } from 'react';
import { KeyRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/Logo.png';
import encryption from '../assets/Encryption-removebg-preview.png';
import cloud from '../assets/Cloud-removebg-preview.png';
import laptop from '../assets/Laptop-removebg-preview.png';
import security from '../assets/Security-removebg-preview.png';
import LookGood from "../assets/LockGood.png";
import axios from 'axios';
const FeatureItem = ({ icon, title, desc, className = "" }) => (
  <div className={`flex gap-4 items-center ${className}`}>
    <div className="flex-shrink-0">
      <div className="w-16 h-16 flex items-center justify-center">
        {icon}
      </div>
    </div>
    <div className="flex-1">
      <h4 className="text-sm font-bold text-gray-900">{title}</h4>
      <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const OtpVerificationPage = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // Move to previous input on backspace
    if (e.key === 'Backspace' && !otp[index] && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1].focus();
    }
  };
  const submitHandler = async (e) => {
    try {
      e.preventDefault();
      await axios.post("http://localhost:3000/auth/verification", {
        otp: otp.join("")
      }, {
        withCredentials: true
      })
      navigate("/dashboard");
    } catch (error) {
      if (error.response?.status === 409) {
        console.log("error 1 from otp");
      } else {
        console.log("error 2 from otp");
      }
    }
  }
  return (
    <div className="min-h-screen bg-[#f8faf9] flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="bg-white rounded-[2rem] shadow-2xl shadow-emerald-900/5 overflow-hidden flex flex-col lg:flex-row w-full max-w-[1100px] min-h-[750px]">

        {/* Left Column (Brand & Features) */}
        <div className="lg:w-5/12 bg-[#f4fbf7] p-8 lg:p-12 flex flex-col relative overflow-hidden">
          {/* Background decorative circles */}
          <div className="absolute top-20 right-10 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl"></div>

          {/* Logo Section */}
          <div className="flex items-center gap-3 mb-10 relative z-10">
            <div className="w-12 h-12 flex items-center justify-center">
              <img src={logo} alt="logo" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                Gardian <span className="text-emerald-500 font-medium">Vault</span>
              </h1>
              <p className="text-[10px] text-gray-500 font-medium tracking-wide uppercase mt-0.5">
                Secure. Store. Access. Anywhere.
              </p>
            </div>
          </div>

          {/* Hero Text */}
          <div className="mb-8 relative z-10">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-4 tracking-tight">
              Secure Your Passwords<br />
              <span className="text-emerald-500">With Confidence</span>
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
              Gardian Vault is your secure password manager that stores website names, usernames, and passwords – all encrypted and easily accessible only to you.
            </p>
          </div>
          <div>
            <img src={LookGood} alt="image" />
          </div>
          {/* Features List */}
          <div className="space-y-5 relative z-10 flex-1 mt-5">
            <FeatureItem
              icon={<img src={encryption} alt="image" className="w-full h-full object-contain" />}
              title="256-bit AES Encryption"
              desc="Your data is encrypted using bank-level 256-bit AES encryption."
            />
            <FeatureItem
              icon={<img src={cloud} alt="image" className="w-full h-full object-contain" />}
              title="Secure Cloud Sync"
              desc="Access your passwords from any device, anytime, securely."
            />
            <FeatureItem
              icon={<img src={laptop} alt="image" className="w-full h-full object-contain" />}
              title="Store Website Details"
              desc="Safely store website names, usernames, and passwords in one place."
            />
            <FeatureItem
              icon={<img src={security} alt="image" className="w-full h-full object-contain" />}
              title="Privacy First"
              desc="Your data is private and never shared. Only you have access."
            />
          </div>
        </div>

        {/* Right Column (Form) */}
        <div className="lg:w-7/12 p-8 lg:p-16 flex flex-col mt-20 relative">
          <div className="max-w-[400px] w-full mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-emerald-400 mb-3 tracking-tight">
                Verify OTP
              </h2>
              <p className="text-gray-500 text-sm font-medium">
                Enter the 6-digit code sent to your email
              </p>
            </div>

            <form className="space-y-8" onSubmit={submitHandler}>
              {/* OTP Inputs */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-4 text-center">Security Code</label>
                <div className="flex justify-center gap-2 sm:gap-4">
                  {otp.map((data, index) => (
                    <input
                      key={index}
                      type="text"
                      name="otp"
                      maxLength="1"
                      className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm text-gray-900"
                      value={data}
                      onChange={(e) => handleChange(e.target, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      onFocus={(e) => e.target.select()}
                      ref={(el) => (inputRefs.current[index] = el)}
                      required
                    />
                  ))}
                </div>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-xl transition-all shadow-lg shadow-emerald-500/25 active:scale-[0.98] mt-6 flex justify-center items-center gap-2"
              >
                <KeyRound className="w-5 h-5" />
                Verify Code
              </button>
            </form>

            {/* Bottom Link */}
            <div className="mt-12 text-center">
              <p className="text-sm text-gray-500">
                Didn't receive the code?{' '}
                <button className="text-emerald-500 font-medium hover:text-emerald-600 transition-colors">
                  Resend OTP
                </button>
              </p>
              <p className="text-sm text-gray-500 mt-2">
                <Link to="/login" className="text-emerald-500 font-medium hover:text-emerald-600 transition-colors">
                  Back to Login
                </Link>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OtpVerificationPage;

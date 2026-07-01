import React, { useState, useEffect } from 'react';
import { EyeOff, Eye, User, Lock, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/Logo.png'
import encryption from '../assets/Encryption-removebg-preview.png'
import cloud from '../assets/Cloud-removebg-preview.png'
import laptop from '../assets/Laptop-removebg-preview.png'
import people from '../assets/People-removebg-preview.png'
import security from '../assets/Security-removebg-preview.png'
import LookGood from "../assets/LockGood.png"
import axios from "axios"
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
const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:3000/verify", {
      withCredentials: true
    }).then(() => {
      navigate("/dashboard");
    }).catch(() => {
      setIsChecking(false);
    });
  }, [navigate]);
  const [formData, setformData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  }
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      await axios.post("http://localhost:3000/auth/register", {
        username: formData.username,
        email: formData.email,
        password: formData.password
      }, {
        withCredentials: true
      });
      navigate("/verify")
    } catch (error) {
      if (error.response?.status === 409) {
        console.log("error 1");
      } else {
        console.log("error 2");
      }
    }
  }
  if (isChecking) {
    return (
      <div className="min-h-screen bg-[#f8faf9] flex items-center justify-center font-sans">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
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
        <div className="lg:w-7/12 p-8 lg:p-16 flex flex-col justify-center relative">
          <div className="max-w-[400px] w-full mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-emerald-400 mb-3 tracking-tight">
                Create an Account
              </h2>
              <p className="text-gray-500 text-sm font-medium">
                Sign up to get started with Gardian Vault
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Username</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    onChange={handleChange}
                    value={formData.username}
                    type="text"
                    name='username'
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm shadow-sm"
                    placeholder="Choose a username"
                    required
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    onChange={handleChange}
                    name='email'
                    type="email"
                    value={formData.email}
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm shadow-sm"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    onChange={handleChange}
                    name='password'
                    value={formData.password}
                    type={showPassword ? "text" : "password"}
                    className="block w-full pl-11 pr-11 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm shadow-sm"
                    placeholder="Create a strong password"
                    required
                  />
                  <div
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center cursor-pointer text-gray-400 hover:text-gray-600 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </div>
                </div>
              </div>

              {/* Sign Up Button */}
              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-xl transition-all shadow-lg shadow-emerald-500/25 active:scale-[0.98] mt-6"
              >
                Create Account
              </button>
            </form>

            {/* Bottom Link */}
            <div className="mt-12 text-center">
              <p className="text-sm text-gray-500">
                Already have an account?{' '}
                <Link to="/login" className="text-emerald-500 font-medium hover:text-emerald-600 transition-colors">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SignupPage;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, LogOut, Search, Plus, MoreVertical, Eye, EyeOff, Copy, ShieldCheck, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/Logo.png';
const DashboardPage = () => {
  const navigate = useNavigate();
  const [isVerified, setIsVerified] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [credentials, setcredentials] = useState([]);
  const [newCredential, setNewCredential] = useState({ website: '', email: '', password: '' });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCredential(prev => ({ ...prev, [name]: value }));
  };
  const handleLogout = async (e) => {
    e.preventDefault();
    await axios.get("http://localhost:3000/logout", {
      withCredentials: true
    }).then(() => {
      navigate("/")
    }).catch(() => {
      navigate("/login")
    })
  }
  useEffect(() => {
    axios.get("http://localhost:3000/verify", {
      withCredentials: true
    }).then(() => {
      setIsVerified(true);
    }).catch(() => {
      navigate("/login");
    });
  }, [navigate]);
  useEffect(() => {
    if (!isVerified) return;
    const getCredentials = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/user/dashboard",
          {
            withCredentials: true
          }
        );
        setcredentials(response.data);
      } catch (error) {
        console.error("Error fetching credentials", error);
      }
    };

    getCredentials();

  }, [isVerified]);
  const handleAddCredential = async () => {

    try {

      const response = await axios.post(
        "http://localhost:3000/user/new",
        {
          websitename: newCredential.website,
          username: newCredential.email,
          password: newCredential.password
        },
        {
          withCredentials: true
        }
      );

      console.log(response.data);

      setIsModalOpen(false);

      setNewCredential({
        website: '',
        email: '',
        password: ''
      });

    } catch (error) {

      console.log(error.response?.data);

      console.log(error.message);
    }
  };
  const togglePassword = (id) => {
    setVisiblePasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const copyToClipboard = (password) => {
    navigator.clipboard.writeText(password);
  };

  if (!isVerified) {
    return (
      <div className="min-h-screen bg-[#fafbfc] flex items-center justify-center font-sans">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafbfc] flex font-sans">
      {/* Sidebar */}
      <aside className="w-[280px] bg-white border-r border-gray-100 flex flex-col px-6 py-8">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 flex items-center justify-center">
            <img src={logo} alt="logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              Guardian<span className="text-emerald-500 font-medium">Vault</span>
            </h1>
            <p className="text-[10px] text-gray-400 font-medium tracking-wide">
              Precision Security
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl font-medium transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </a>
          <a href="#" onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <LogOut className="w-5 h-5" />
            Logout
          </a>
        </nav>

        {/* Security Badge */}
        <div className="bg-gray-50/50 border border-gray-100 rounded-2xl p-5 text-center mt-auto">
          <div className="w-10 h-10 bg-white shadow-sm border border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
          </div>
          <h4 className="text-sm font-bold text-gray-900 mb-1">Your data is safe</h4>
          <p className="text-[10px] text-gray-500 leading-relaxed">
            All credentials are encrypted and stored securely.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-12 py-10 overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">My Vault</h2>
            <p className="text-sm text-gray-500 font-medium">Securely manage and access your credentials.</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search vault..."
                className="w-[320px] pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
              />
            </div>

            {/* Add New Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-full font-medium text-sm transition-all shadow-sm shadow-emerald-500/20 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              Add New
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred) => (
            <div key={cred.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-bold text-gray-900">{cred.websitename}</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div className="inline-block bg-emerald-50 text-emerald-600 text-xs font-medium px-3 py-1 rounded-full mb-6">
                {cred.username}
              </div>

              <div className="flex items-center justify-between border-b border-gray-100 pb-5 mb-4">
                <div className="flex items-center font-mono text-sm tracking-widest text-gray-800 pt-1">
                  {visiblePasswords[cred.id] ? cred.password : '••••••••'}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => togglePassword(cred.id)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {visiblePasswords[cred.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => copyToClipboard(cred.password)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    title="Copy password"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Add New Credential Card */}
          <div
            onClick={() => setIsModalOpen(true)}
            className="border-2 border-dashed border-emerald-200/60 bg-[#f4fbf7]/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#f4fbf7] transition-colors min-h-[220px]"
          >
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-emerald-100">
              <Plus className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Add New Credential</h3>
            <p className="text-xs text-gray-500 max-w-[160px] leading-relaxed">
              Store another password securely in your vault.
            </p>
          </div>
        </div>
      </main>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6 cursor-pointer" />
            </button>

            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Add New Credential</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website Name</label>
                <input
                  type="text"
                  name="website"
                  value={newCredential.website}
                  onChange={handleInputChange}
                  placeholder="e.g. Google Workspace"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={newCredential.email}
                  onChange={handleInputChange}
                  placeholder="alex@example.com"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={newCredential.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                onClick={handleAddCredential}
                className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer text-white px-10 py-3 rounded-full font-medium transition-all shadow-md shadow-emerald-500/20 active:scale-95"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;


import React, { useEffect, useState } from 'react';
import Header2 from '../components/layout/Header2';
import Footer from '../components/layout/Footer';
import { jwtDecode } from 'jwt-decode';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';


const Profile = () => {
  const [user, setUser] = useState(null);
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setUser(null);
        setUserDetails(null);
        setLoading(false);
        return;
      }
      let userId = null;
      try {
        const payload = jwtDecode(token);
        userId = payload.userId || payload.id || payload._id;
      } catch (e) {
        setUser(null);
        setUserDetails(null);
        setLoading(false);
        return;
      }
      try {
        const res = await api.get('/user/id', { id: userId });
        if (res.data && res.data.data) {
          setUser(res.data.data);
        } else {
          setUser(null);
        }
      } catch (e) {
        setUser(null);
      }
      try {
        const detailRes = await api.get('/userDetail/id', { id: userId });
        if (detailRes.data && detailRes.data.data) {
          setUserDetails(detailRes.data.data);
        } else {
          setUserDetails(null);
        }
      } catch (e) {
        setUserDetails(null);
      }
      setLoading(false);
    };
    fetchUser();
  }, []);


  if (loading) {
    return (
      <>
        <Header2 />
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#e6f6f6] to-[#003D3F] text-white">
          <div className="bg-[#003D3F] rounded-xl shadow-lg p-10 text-center">
            <h2 className="text-2xl font-bold mb-4">Profile</h2>
            <p className="text-lg">Loading...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }
  if (!user) {
    return (
      <>
        <Header2 />
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#e6f6f6] to-[#003D3F] text-white">
          <div className="bg-[#003D3F] rounded-xl shadow-lg p-10 text-center">
            <h2 className="text-2xl font-bold mb-4">Profile</h2>
            <p className="text-lg">No user information found. Please log in.</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header2 />
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#e6f6f6] to-[#003D3F] text-white py-10">
  <div className="bg-white/90 rounded-2xl shadow-2xl max-w-lg w-full p-8 flex flex-col items-center border border-[#3CFFE2] relative">
          {/* Logout Button */}
          <button
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('userId');
              window.location.href = '/login';
            }}
            className="absolute top-4 left-4 bg-[#ff4d4f] hover:bg-[#d9363e] text-white rounded-full p-2 shadow transition flex items-center justify-center"
            title="Logout"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m-6-3h12m0 0l-3-3m3 3l-3 3" />
            </svg>
          </button>
          <div className="w-32 h-32 rounded-full bg-[#289489] flex items-center justify-center text-5xl font-bold text-white mb-4 shadow-lg">
            {user.userName?.charAt(0) || user.email?.charAt(0) || '?'}
          </div>
          {/* Edit Button */}
          <button
            onClick={() => navigate('/profile-setup')}
            className="absolute top-4 right-4 bg-[#3CFFE2] hover:bg-[#289489] text-white rounded-full p-2 shadow transition flex items-center justify-center"
            title="Edit Profile"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487a2.1 2.1 0 1 1 2.97 2.97L8.978 18.312a4.2 4.2 0 0 1-1.768 1.06l-3.13.94.94-3.13a4.2 4.2 0 0 1 1.06-1.768L16.862 4.487ZM19.5 8.25l-3-3" />
            </svg>
          </button>
          <h2 className="text-3xl font-extrabold text-[#289489] mb-2 text-center font-serif drop-shadow-lg">{user.userName || user.email}</h2>
          <p className="text-lg text-gray-700 mb-4 text-center">{user.email}</p>
          <div className="w-full flex flex-col gap-2 text-gray-800">
            {user.role && (
              <div className="flex justify-between"><span className="font-semibold">Role:</span> <span>{user.role}</span></div>
            )}
            {/* User Details */}
            {userDetails && (
              <>
                {userDetails.dateOfBirth && (
                  <div className="flex justify-between"><span className="font-semibold">Date of Birth:</span> <span>{new Date(userDetails.dateOfBirth).toLocaleDateString()}</span></div>
                )}
                {userDetails.gender && (
                  <div className="flex justify-between"><span className="font-semibold">Gender:</span> <span>{userDetails.gender}</span></div>
                )}
                {userDetails.maritalStatus && (
                  <div className="flex justify-between"><span className="font-semibold">Marital Status:</span> <span>{userDetails.maritalStatus}</span></div>
                )}
                {userDetails.state && (
                  <div className="flex justify-between"><span className="font-semibold">State:</span> <span>{userDetails.state}</span></div>
                )}
                {userDetails.areaType && (
                  <div className="flex justify-between"><span className="font-semibold">Area Type:</span> <span>{userDetails.areaType}</span></div>
                )}
                {userDetails.caste && (
                  <div className="flex justify-between"><span className="font-semibold">Caste:</span> <span>{userDetails.caste}</span></div>
                )}
                {userDetails.religion && (
                  <div className="flex justify-between"><span className="font-semibold">Religion:</span> <span>{userDetails.religion}</span></div>
                )}
                {userDetails.educationalQualification && (
                  <div className="flex justify-between"><span className="font-semibold">Education:</span> <span>{userDetails.educationalQualification}</span></div>
                )}
                {userDetails.annualIncome && (
                  <div className="flex justify-between"><span className="font-semibold">Annual Income:</span> <span>{userDetails.annualIncome}</span></div>
                )}
                {/* Boolean fields */}
                {userDetails.student && (
                  <div className="flex justify-between"><span className="font-semibold">Student:</span> <span>Yes</span></div>
                )}
                {userDetails.farmer && (
                  <div className="flex justify-between"><span className="font-semibold">Farmer:</span> <span>Yes</span></div>
                )}
                {userDetails.startUp && (
                  <div className="flex justify-between"><span className="font-semibold">Start Up:</span> <span>Yes</span></div>
                )}
                {userDetails.disability && (
                  <div className="flex justify-between"><span className="font-semibold">Disability:</span> <span>Yes</span></div>
                )}
                {userDetails.exServiceMan && (
                  <div className="flex justify-between"><span className="font-semibold">Ex-Service Man:</span> <span>Yes</span></div>
                )}
                {userDetails.sportsMan && (
                  <div className="flex justify-between"><span className="font-semibold">Sports Person:</span> <span>Yes</span></div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Profile;

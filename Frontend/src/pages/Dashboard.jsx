// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import SchemeCard from '../components/schemes/SchemeCard';
import SectorCard from '../components/schemes/SectorCard';
import Header1 from '../components/layout/Header1';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';

const Dashboard = () => {
  const { user } = useAuth();
  const [userDetails, setUserDetails] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [filteredSchemes, setFilteredSchemes] = useState([]);
  const [sectors, setSectors] = useState([]);

  useEffect(() => {
    // Fetch User Details
    const token = localStorage.getItem('token');
    console.log('Token:', token);
    console.log('User from useAuth:', user);
    if (user && token) {
      api.get(`/userDetail/id?userId=${user._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => {
          console.log('User Details:', res.data);
          setUserDetails(res.data);
        })
        .catch((err) => console.error('Error fetching user details:', err));

      // Fetch All Schemes
      api.get('http://localhost:5000/api/scheme/', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => {
          console.log('Schemes:', res.data);
          setSchemes(res.data.data);
        })
        .catch((err) => console.error('Error fetching schemes:', err));

      // Fetch Sectors
      api.get('http://localhost:5000/api/sector/', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => {
          console.log('Sectors:', res.data);
          setSectors(res.data.data);
        })
        .catch((err) => console.error('Error fetching sectors:', err));
    }
  }, [user]);

  // Filter schemes based on user details

  useEffect(() => {
    if(userDetails.data === undefined) {
      return;
      
    }
   
    console.log(schemes); 
    // console.log(userDetails);
    const trueKeys = Object.keys(userDetails.data).filter(key => userDetails.data[key] === true);

const filteredSchemes = schemes.filter(scheme =>
    scheme.keywords.some(keyword =>
        trueKeys.some(key =>
            keyword.toLowerCase() === key.toLowerCase() || keyword.toLowerCase() === key.toLowerCase() + "s"
        )
    )
);
  console.log(filteredSchemes)
    setFilteredSchemes(filteredSchemes);

  }, [userDetails, schemes]);

  return (
    <>
      <Header1 />
      <main className="px-4 sm:px-12 md:px-32 lg:px-56 py-6 bg-[#003D3F] text-white min-h-screen w-full flex flex-col ">
        {/* Schemes for You */}
        <h2 className="text-2xl font-bold mb-6 w-full text-left">Schemes for you...</h2>
        {filteredSchemes.length === 0 && (
          <div className="mb-6">No schemes found.</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSchemes.map(scheme => (
            <SchemeCard key={scheme._id} scheme={scheme} />
          ))}
        </div>

        {/* Sectors Available */}
        <h2 className="text-2xl font-bold mt-12 mb-6 w-full text-left">Sectors of Schemes Available</h2>
        {sectors.length === 0 && (
          <div className="mb-6">No sectors found.</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sectors.map(sector => {
            // console.log('Dashboard Link sectorName:', sector.sectorName);
            return (
              <Link
                key={sector._id}
                to={`/sector/${sector._id}`}
                state={{ sectorName: sector.sectorName }}
              >
                <SectorCard sector={sector} />
              </Link>
            );
          })}
        </div>

      </main>
      <Footer />
    </>
  );
};

export default Dashboard;
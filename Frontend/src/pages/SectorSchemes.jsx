// src/pages/SectorSchemes.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import api from '../services/api';
import SchemeCard from '../components/schemes/SchemeCard';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import Header2 from '../components/layout/Header2';

const SectorSchemes = () => {
  const { sectorId } = useParams();
  const location = useLocation();
  console.log('location.state:', location.state);
  const [schemes, setSchemes] = useState([]);
  const [sectorName, setSectorName] = useState(location.state?.sectorName || '');
  console.log('sectorName:', sectorName);

  useEffect(() => {
    api.get(`/scheme/?sectorId=${sectorId}`)
      .then((res) => setSchemes(res.data.data))
      .catch((err) => console.error('Error fetching schemes:', err));

    
  }, [sectorId]);

  return (
    <>
      <Header2 />
      <main className="min-h-screen w-full flex flex-col items-center justify-start bg-gradient-to-b from-[#0a7c7c] to-[#003D3F] py-10 px-2">
        <h2 className="text-3xl font-bold text-white mb-12 text-center tracking-wide drop-shadow-lg">Schemes for {(sectorName ? sectorName.split(' ')[0] : 'Sector')}</h2>
        <div className="w-full max-w-5xl flex flex-col gap-8">
          {schemes.map(scheme => (
            <Link
              key={scheme._id}
              to={`/scheme/${scheme._id}`}
              state={{ scheme }}
              className="hover:scale-[1.02] transition-transform"
            >
              <div className="bg-white rounded-xl shadow-md flex flex-col md:flex-row p-6 md:p-8 gap-4 md:gap-8 items-start cursor-pointer">
                <div className="md:w-1/2 w-full">
                  <h3 className="font-serif text-lg md:text-xl font-semibold text-[#289489] mb-2">{scheme.schemeName}</h3>
                </div>
                <div className="md:w-1/2 w-full">
                  <p className="text-gray-700 font-sans text-base leading-relaxed">{scheme.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SectorSchemes;
// src/pages/SchemeDetails.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import api from '../services/api';
import Header2 from '../components/layout/Header2'; 
import Footer from '../components/layout/Footer';



const SchemeDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const [scheme, setScheme] = useState(location.state?.scheme || null);

  useEffect(() => {
    if (location.state?.scheme) return;

    const schemeName = location.state?.schemeName || location.state?.scheme?.schemeName || null;
    const sectorId = location.state?.sectorId || location.state?.scheme?.sectorId || null;

    if (schemeName && sectorId) {
      api.get(`/scheme/?sectorId=${sectorId}`)
        .then((res) => {
          if (Array.isArray(res.data?.data)) {
            const found = res.data.data.find(s => s.schemeName === schemeName);
            setScheme(found || null);
          } else {
            setScheme(null);
          }
        })
        .catch(() => setScheme(null));
    } else {
      api.get(`/scheme/?Id=${id}`)
        .then((res) => {
          if (Array.isArray(res.data?.data) && res.data.data.length > 0) {
            setScheme(res.data.data[0]);
          } else {
            setScheme(null);
          }
        })
        .catch(() => setScheme(null));
    }
  }, [id, location.state]);

  if (!scheme) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0a7c7c] to-[#003D3F] text-white">Loading...</div>;

  return (
    <>
      <Header2 />
      <main className="min-h-screen w-full flex flex-col items-center justify-start bg-gradient-to-b from-[#0a7c7c] to-[#003D3F] py-8 px-2">
        <h2 className="text-2xl md:text-3xl font-bold text-[#289489] mb-6 text-center bg-[#e6f6f6] rounded-lg py-3 px-4 shadow-lg font-serif">{scheme.schemeName}</h2>
        <div className="w-full max-w-4xl">
          <div className="flex flex-col gap-6">
            {/* Description */}
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 items-start">
              <span className="bg-[#289489] text-white rounded-md px-4 py-2 font-semibold flex items-center mb-2 md:mb-0 w-48 justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 17l4 4 4-4m0-5V3m-8 9v6a2 2 0 002 2h4a2 2 0 002-2v-6" /></svg>
                Description
              </span>
              <div className="bg-[#e6f6f6]/60 rounded-lg p-4 flex-1 text-gray-800 shadow-md backdrop-blur-md border border-white/30">
                {scheme.description}
              </div>
            </div>
            {/* Eligibility */}
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 items-start">
              <span className="bg-[#289489] text-white rounded-md px-4 py-2 font-semibold flex items-center mb-2 md:mb-0 w-48 justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                Eligibility
              </span>
              <ul className="bg-[#e6f6f6]/60 rounded-lg p-4 flex-1 text-gray-800 shadow-md list-disc list-inside backdrop-blur-md border border-white/30">
                {(scheme.eligibility || '').split('\n').map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            {/* Documents Required */}
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 items-start">
              <span className="bg-[#289489] text-white rounded-md px-4 py-2 font-semibold flex items-center mb-2 md:mb-0 w-48 justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2a2 2 0 012-2h2a2 2 0 012 2v2m-6 4h6a2 2 0 002-2v-5a2 2 0 00-2-2H7a2 2 0 00-2 2v5a2 2 0 002 2z" /></svg>
                Documents Required
              </span>
              <ul className="bg-[#e6f6f6]/60 rounded-lg p-4 flex-1 text-gray-800 shadow-md list-disc list-inside backdrop-blur-md border border-white/30">
                {(scheme.document || '').split('\n').map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            {/* How to Apply */}
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 items-start">
              <span className="bg-[#289489] text-white rounded-md px-4 py-2 font-semibold flex items-center mb-2 md:mb-0 w-48 justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 21h4a2 2 0 002-2v-5a2 2 0 00-2-2H8a2 2 0 00-2 2v5a2 2 0 002 2z" /></svg>
                How to Apply ?
              </span>
              <div className="bg-[#e6f6f6]/60 rounded-lg p-4 flex-1 text-gray-800 shadow-md whitespace-pre-line backdrop-blur-md border border-white/30">
                {scheme.steps}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SchemeDetails;
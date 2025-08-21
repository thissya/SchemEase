// src/components/schemes/SectorCard.jsx
import React from 'react';

const SectorCard = ({ sector }) => {
  return (
    <div className="bg-white rounded-lg shadow-md min-h-[180px] flex flex-col items-center justify-center p-6 text-center">
      <h3 className="text-2xl font-bold text-[#289489] mb-2">{sector.sectorName}</h3>
      <p className="text-gray-800">{sector.description}</p>
    </div>
  );
};

export default SectorCard;
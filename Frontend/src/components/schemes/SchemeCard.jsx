// src/components/schemes/SchemeCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';


const SchemeCard = ({ scheme }) => {
  return (
  <div className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between h-56 max-h-56 min-h-56 overflow-hidden">
      <Link
        key={scheme._id}
        to={`/scheme/${scheme._id}`}
        state={{ scheme, schemeName: scheme.schemeName, sectorId: scheme.sectorId }}
        className="mb-2"
      >
        <h3 className="text-xl font-bold text-[#289489] line-clamp-2 min-h-[2.5rem]">{scheme.schemeName}</h3>
      </Link>
      <p className="text-gray-700 text-sm line-clamp-4 flex-1">{scheme.description}</p>
    </div>
  );
};

export default SchemeCard;
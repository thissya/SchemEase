import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import SchemeCard from '../schemes/SchemeCard';
import api from '../../services/api';

const Header1 = () => {
  const { user } = useAuth();
  const [userName, setUserName] = useState('');
  useEffect(() => {
    const fetchUserName = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userId = payload.userId || payload.id || payload._id;
        if (!userId) return;
        const res = await api.get('/user/id', { id: userId });
        if (res.data && res.data.data && res.data.data.userName) {
          setUserName(res.data.data.userName);
        }
      } catch (err) {
        setUserName('');
      }
    };
    fetchUserName();
  }, []);

  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Debounce search API call
  React.useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchQuery.trim() === '') {
        setSearchResults([]);
        return;
      }
      const token = localStorage.getItem('token');
      console.log("token", token);
      axios.get(
        'http://localhost:5000/api/scheme/name',
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { schemeName: searchQuery }
        }
      )
        .then(res => {
          console.log('Searched Schemes:', res.data);
          setSearchResults(res.data.data);
        })
        .catch(err => {
          console.error('Error searching schemes:', err);
          setSearchResults([]);
        });
    }, 400); // 400ms debounce
    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  return (
    <header className="bg-[#003D3F] border-b border-[#3CFFE2] sticky top-0 z-50 text-[#3CFFE2]">
      <div className="container mx-auto p-6 flex justify-between items-center">
        {/* Logo */}
        <div>
          <h1
            className="text-3xl font-extrabold bg-gradient-to-r from-[#3CFFE2] via-[#289489] to-[#003D3F] text-transparent bg-clip-text drop-shadow-lg font-[Kurale] tracking-wide"
            style={{ fontFamily: 'Kurale, serif' }}
          >
            SchemEase
          </h1>
          <p className="text-lg">Simplifying Schemes. Empowering Lives.</p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search by Schemes"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring focus:border-blue-500"
          />
          <button className="bg-[#3CFFE2] hover:bg-[#289489] text-white px-4 py-2 rounded-md">
            Search
          </button>
        </div>

        {/* User Info */}
              {userName && (
                <Link to="/profile" className="flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border-2 border-[#3CFFE2] shadow ml-2 bg-white flex items-center justify-center text-[#289489] font-bold text-lg uppercase cursor-pointer hover:bg-[#e6f6f6] transition">
                    {userName.charAt(0)}
                  </div>
                </Link>
              )}
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 px-4 sm:px-12 md:px-32 lg:px-56 py-6">
          {searchResults.map(scheme => (
            <Link
              key={scheme._id}
              to={`/scheme/${scheme._id}`}
              state={{ scheme, schemeName: scheme.schemeName, sectorId: scheme.sectorId }}
              className="block"
            >
              <SchemeCard scheme={scheme} />
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header1;
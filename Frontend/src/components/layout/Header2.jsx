import React from 'react';

const Header2 = () => {
  return (
    <header className="bg-[#003D3F] border-b border-[#3CFFE2] sticky top-0 z-50 text-[#3CFFE2]">
      <div className="container mx-auto p-6 flex flex-col items-center justify-center">
        <h1
          className="text-5xl font-extrabold text-center text-[#3CFFE2] drop-shadow font-[Kurale] tracking"
          style={{ fontFamily: 'Kurale, serif' }}
        >
          SchemEase
        </h1>
        <p className="text-xl text-center mt-3 text-[#3CFFE2] font-bold tracking-wide drop-shadow">
          Simplifying Schemes. Empowering Lives.
        </p>
      </div>
    </header>
  );
};

export default Header2;

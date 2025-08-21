// src/components/layout/Header.jsx
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-[#003D3F] border-b border-[#3CFFE2] sticky top-0 z-50">
      <div className="container mx-auto p-6 flex justify-between items-center">
        {/* Logo */}
        <div>
          <h1 className="text-4xl font-extrabold text-[#3CFFE2] tracking-wide font-[Kurale]" style={{ fontFamily: 'Kurale, serif' }}>SchemEase</h1>
          <p className="text-lg text-[#3CFFE2] mt-1">Simplifying Schemes. Empowering Lives.</p>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="flex space-x-6 text-lg font-medium text-[#3CFFE2]">
            <li><Link to="/" className="hover:text-[#289489] transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-[#289489] transition-colors">About Us</Link></li>
            <li><Link to="/how-it-works" className="hover:text-[#289489] transition-colors">How it works</Link></li>
            <li><Link to="/login" className="hover:text-[#289489] transition-colors">Login</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
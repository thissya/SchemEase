import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-gradient-to-b from-white via-[#008083] to-[#003D3F] text-white min-h-screen">
      {/* Header */}
      <header className="container mx-auto p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <div className="text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#003D3F] font-inter">SchemEase</h1>
          <p className="text-lg sm:text-xl text-[#003D3F] font-inter">Simplifying Schemes. Empowering Lives.</p>
        </div>

        <nav>
          <ul className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm sm:text-lg font-medium text-[#003D3F]">
            <li>
              <Link to="/" className="hover:text-[#008080] transition">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#008080] transition">About Us</Link>
            </li>
            <li>
              <Link to="/how-it-works" className="hover:text-[#008080] transition">How it works</Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-[#008080] transition">Login</Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto py-10 sm:py-16 lg:py-20 px-4">
        <div className="bg-[#008083] rounded-lg shadow-lg p-6 sm:p-10 lg:p-16 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Left Column */}
            <div className="md:w-1/2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#003D3F] font-kurale leading-tight">
                Unlock Your benefits with SchemEase!!
              </h2>
            </div>

            {/* Right Column */}
            <div className="md:w-1/2">
              <p className="text-base sm:text-lg text-white leading-relaxed font-kurale">
                SchemEase is a smart, easy-to-use portal that helps you find, apply for, and track government welfare schemes — all in one place. Whether you're a student, farmer, entrepreneur, senior citizen, or anyone in need, we make sure you don't miss out.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
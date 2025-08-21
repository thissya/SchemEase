import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const Howitworks = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-[#e6f6f6] to-[#003D3F] flex flex-col items-center justify-center py-12 px-4">
        <section className="bg-white/90 rounded-2xl shadow-2xl max-w-3xl w-full p-8 flex flex-col items-center border border-[#3CFFE2]">
          <h1 className="text-4xl font-extrabold text-[#289489] mb-4 text-center font-serif drop-shadow-lg">About SchemEase</h1>
          <p className="text-lg text-gray-700 mb-6 text-center max-w-2xl">
            <span className="font-bold text-[#003D3F]">SchemEase</span> is your one-stop platform to discover, understand, and apply for government schemes in India. We simplify the process of finding the right schemes for you and your family, making government benefits accessible to everyone.
          </p>
          <div className="w-full flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-[#289489] mb-2">How It Works</h2>
                <ul className="list-disc list-inside text-gray-800 text-base pl-4">
                  <li><span className="font-semibold">Personalized Dashboard:</span> After a quick profile setup, SchemEase recommends schemes tailored to your background, needs, and eligibility.</li>
                  <li><span className="font-semibold">Smart Search:</span> Instantly search for schemes by name, sector, or keywords using our intelligent search bar.</li>
                  <li><span className="font-semibold">Sector-wise Browsing:</span> Explore schemes grouped by sectors like Education, Health, Agriculture, Women, and more.</li>
                  <li><span className="font-semibold">Detailed Scheme Info:</span> View all details—eligibility, documents, steps, and application links—on a single, easy-to-read page.</li>
                  <li><span className="font-semibold">Seamless Navigation:</span> Effortlessly move between dashboard, sector lists, and scheme details with a modern, mobile-friendly design.</li>
                </ul>
              </div>
            </div>
            <div className="bg-[#e6f6f6] rounded-xl p-6 mt-4 shadow flex flex-col items-center">
              <h3 className="text-xl font-bold text-[#289489] mb-2">Why SchemEase?</h3>
              <ul className="list-disc list-inside text-gray-800 text-base pl-4">
                <li>Eliminates confusion and saves time by showing only relevant schemes.</li>
                <li>Simple, step-by-step instructions for every scheme.</li>
                <li>Direct links to official application portals.</li>
                <li>Accessible on any device—desktop, tablet, or mobile.</li>
              </ul>
            </div>
            <div className="mt-6 text-center text-gray-600 text-base">
              <span className="font-semibold text-[#289489]">SchemEase</span> is designed for every citizen—students, farmers, women, entrepreneurs, and more. Our mission is to empower you to make the most of government opportunities, with zero hassle.
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Howitworks;

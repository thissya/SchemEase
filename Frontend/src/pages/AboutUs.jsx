import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const AboutUs = () => {
	return (
		<>
			<Header />
			<main className="min-h-screen bg-gradient-to-b from-[#e6f6f6] to-[#003D3F] flex flex-col items-center justify-center py-12 px-4">
				<section className="bg-white/90 rounded-2xl shadow-2xl max-w-2xl w-full p-8 flex flex-col items-center border border-[#3CFFE2]">
					<h1 className="text-4xl font-extrabold text-[#289489] mb-6 text-center font-serif drop-shadow-lg">About Us</h1>
					<div className="w-full flex flex-col gap-6">
						<div className="bg-[#e6f6f6] rounded-xl p-6 shadow flex flex-col items-center">
							<h2 className="text-2xl font-bold text-[#289489] mb-4">Our Team</h2>
							<ul className="w-full max-w-md mx-auto flex flex-col gap-4">
								<li className="flex flex-col md:flex-row md:justify-between md:items-center bg-white rounded-lg shadow p-4 border border-[#289489]/30">
									<span className="font-semibold text-[#003D3F]">Thissyakkanna S M</span>
									<span className="text-gray-700 text-sm mt-1 md:mt-0">thissyakkannasm.22aid@kongu.edu</span>
								</li>
								<li className="flex flex-col md:flex-row md:justify-between md:items-center bg-white rounded-lg shadow p-4 border border-[#289489]/30">
									<span className="font-semibold text-[#003D3F]">Monika R J</span>
									<span className="text-gray-700 text-sm mt-1 md:mt-0">monikarj.22aid@kongu.edu</span>
								</li>
								<li className="flex flex-col md:flex-row md:justify-between md:items-center bg-white rounded-lg shadow p-4 border border-[#289489]/30">
									<span className="font-semibold text-[#003D3F]">Varshini S H</span>
									<span className="text-gray-700 text-sm mt-1 md:mt-0">varshinish.22aid@kongu.edu</span>
								</li>
								<li className="flex flex-col md:flex-row md:justify-between md:items-center bg-white rounded-lg shadow p-4 border border-[#289489]/30">
									<span className="font-semibold text-[#003D3F]">Nirenjanram</span>
									<span className="text-gray-700 text-sm mt-1 md:mt-0">nirenjanram.22aid@kongu.edu</span>
								</li>
							</ul>
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
};

export default AboutUs;

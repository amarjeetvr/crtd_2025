import React from 'react';

const WhyChooseUs = () => {
    return (
        <section className="bg-blue-900 text-white py-12 pb-20 text-center px-4">
            <h2 className="text-[24px] md:text-4xl font-normal md:font-bold mb-6">Why Choose CRTD?</h2>
            <p className="mb-10 text-[16px] md:font-normal md:text-[24px] max-w-5xl align-center mx-auto">
               We know how difficult it can be to land your first job. That’s why our platform is built specifically for freshers to help them overcome the unique challenges of starting their careers.
            </p>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-15  md:gap-12 justify-items-center max-w-6xl mx-auto'>
                <div className="bg-white text-black rounded-2xl shadow-lg w-full hover:shadow-2xl hover:scale-[105%] hover:transition-all hover:duration-500">
                    <div className='h-48 overflow-hidden rounded-t-2xl'>
                        <img src='girlPosing.jpg' alt='fresher' className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                        <h3 className="font-bold text-lg">EXCLUSIVELY FOR FRESHERS</h3>
                        <p className='text-[16px]'>No prior experience needed</p>
                    </div>
                </div>
                
                <div className="bg-white text-black rounded-2xl shadow-lg w-full hover:shadow-2xl hover:scale-[105%] hover:transition-all hover:duration-500">
                    <div className='h-48 overflow-hidden rounded-t-2xl'>
                        <img src='consult.jpg' alt='CONSULTATION' className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                        <h3 className="font-bold text-lg">FREE CAREER CONSULTATION</h3>
                        <p className='text-[16px]'>Resume, Interview & Career Help</p>
                    </div>
                </div>
                
                <div className="bg-white text-black rounded-2xl shadow-lg w-full hover:shadow-2xl hover:scale-[105%] hover:transition-all hover:duration-500">
                    <div className='h-48 overflow-hidden rounded-t-2xl'>
                        <img src='interview.jpg' alt='INTERVIEW' className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                        <h3 className="font-bold text-lg">DIRECT COMPANY INTERVIEW</h3>
                        <p className='text-[16px]'>No third-party delays</p>
                    </div>
                </div>
                
                {/* Second row with 2 centered cards */}
                {/* Spacer to center the last 2 cards on desktop */}
                <div className="   hidden md:block" />
                <div className="mr-0 md:mr-90  bg-white text-black rounded-2xl shadow-lg w-full hover:shadow-2xl hover:scale-[105%] hover:transition-all hover:duration-500">
                    <div className='h-48 overflow-hidden rounded-t-2xl'>
                        <img src='network.jpg' alt='NETWORK' className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                        <h3 className="font-bold text-lg">GLOBAL COMPANY NETWORK</h3>
                        <p className='text-[16px]'>Openings from MNCs & Startups</p>
                    </div>
                </div>
                
<div className="mr-0 md:mr-80 bg-white text-black rounded-2xl shadow-lg w-full hover:shadow-2xl hover:scale-[105%] hover:transition-all hover:duration-500">
                    <div className='h-48 overflow-hidden rounded-t-2xl'>
                        <img src='manHolding.jpg' alt='VALIDITY' className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                        <h3 className="font-bold text-lg">1-YEAR VALIDITY</h3>
                        <p className='text-[16px]'>Stay updated and apply anytime</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default WhyChooseUs;
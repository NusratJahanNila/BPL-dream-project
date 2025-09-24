import React from 'react';
import bannerImg from '../../assets/banner-main.png'
const Banner = () => {
    return (
        <div className='text-center bg-gradient-to-bl  from-[#dbc3a7] via-black to-[#0b5e59] md:max-w-[1200px] mx-auto rounded-xl px-[175px] py-[64px] my-10'>
            <img className='mx-auto' src={bannerImg} alt="" />
            <h2 className='text-white md:text-2xl font-bold my-4'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
            <p className='text-gray-300 font-semibold'>Beyond Boundaries Beyond Limits</p>
            <div className='mx-auto border-2 border-[#E7FE29] w-[167px] rounded-lg mt-4'>
                <button className='btn border-none bg-[#E7FE29] font-bold p-3 m-2'>Claim Free Credit</button>
            </div>
        </div>
    );
};

export default Banner;
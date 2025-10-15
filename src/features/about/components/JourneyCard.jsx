import React from 'react';

const JourneyCard = ({ year, description }) => {
  return (
    <div className='w-[350px] rounded-2xl shadow-2xl p-4'>
      <h1 className="text-[40px] font-bold bg-gradient-to-b from-[#E45E14] to-[#CA2323] bg-clip-text text-transparent">
        {year}
      </h1>
      <p className='text-black/60 text-[16px] mt-4'>
        {description}
      </p>
    </div>
  );
};

export default JourneyCard;

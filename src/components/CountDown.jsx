import React, { useEffect, useState } from 'react';

const CounDown = () => {
  const conduct_date = "2026-12-31 11:59:59";
  const [count, setCount] = useState({});

  const countDownDateAndTime = (conduct_date) => {
    const now = new Date().getTime();
    const target = new Date(conduct_date).getTime();
    const distance = target - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const countDown = countDownDateAndTime(conduct_date);
      setCount(countDown);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const { days, hours, minutes, seconds } = count;

  return (
    <div className="flex gap-7.5 mx-auto w-fit">
      <div className="backdrop-blur-lg bg-[#ffffff0d] w-31.25 h-30 flex gap-1 flex-col rounded-[20px] justify-center items-center">
        <h1 className="text-[40px] font-bold text-center leading-11 text-white">{days}</h1>
        <p className="leading-4.25 text-white">Days</p>
      </div>
      <div className="backdrop-blur-lg bg-[#ffffff0d] w-31.25 h-30 flex gap-1 flex-col rounded-[20px] justify-center items-center">
        <h1 className="text-[40px] font-bold text-center leading-11 text-white">{hours}</h1>
        <p className="leading-4.25 text-white">Hours</p>
      </div>
      <div className="backdrop-blur-lg bg-[#ffffff0d] w-31.25 h-30 flex gap-1 flex-col rounded-[20px] justify-center items-center">
        <h1 className="text-[40px] font-bold text-center leading-11 text-white">{minutes}</h1>
        <p className="leading-4.25 text-white">Minutes</p>
      </div>
      <div className="backdrop-blur-lg bg-[#ffffff0d] w-31.25 h-30 flex gap-1 flex-col rounded-[20px] justify-center items-center">
        <h1 className="text-[40px] font-bold text-center leading-11 text-white">{seconds}</h1>
        <p className="leading-4.25 text-white">Seconds</p>
      </div>
    </div>
  );
};

export default CounDown;

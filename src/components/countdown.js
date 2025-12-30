"use client";
import { useState, useEffect } from "react";

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();

    if (difference <= 0) {
      return { meses: 0, dias: 0, horas: 0, minutos: 0, segundos: 0 };
    }

    const totalSeconds = Math.floor(difference / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const months = Math.floor(totalDays / 30);
    const days = totalDays % 30;
    const hours = totalHours % 24;
    const minutes = totalMinutes % 60;
    const seconds = totalSeconds % 60;

    return {
      meses: months,
      dias: days,
      horas: hours,
      minutos: minutes,
      segundos: seconds,
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const formatNumber = (num) => {
    return num.toString().padStart(2, "0");
  };

  const timeUnits = [
    { value: timeLeft.meses, label: "months" },
    { value: timeLeft.dias, label: "days" },
    { value: timeLeft.horas, label: "hours" },
    { value: timeLeft.minutos, label: "minutes" },
    { value: timeLeft.segundos, label: "seconds" },
  ];

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 animate-fade animate-once animate-duration-[1500ms] animate-delay-500 animate-ease-in">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="flex items-center uppercase">
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-widest">
              {formatNumber(unit.value)}
            </span>
            <span className="text-[8px] sm:text-[10px] md:text-xs mt-2 sm:mt-3 font-extrabold tracking-[.40em]">
              {unit.label}
            </span>
          </div>
          {index < timeUnits.length - 1 && (
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mx-1 sm:mx-2 md:mx-3 self-start mt-1">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default Countdown;

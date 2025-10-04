// src/components/Certificate.jsx
import React from "react";

const Certificate = ({ name, event, date }) => {
  return (
    <div
      id="certificate"
      className="w-full max-w-3xl h-[500px] p-8 border-4 border-blue-500 flex flex-col justify-center items-center bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-200 rounded-xl shadow-2xl mx-auto my-8 transform hover:scale-105 transition duration-500"
    >
      <h1 className="text-5xl font-bold text-center animate-bounce">Certificate of Participation</h1>
      <p className="mt-6 text-2xl">This is awarded to</p>
      <h2 className="text-4xl mt-4 font-semibold">{name}</h2>
      <p className="mt-4 text-xl">For participating in</p>
      <h3 className="text-3xl font-medium">{event}</h3>
      <p className="mt-6 text-lg">Date: {date}</p>
    </div>
  );
};

export default Certificate;

// src/App.js
import React, { useState } from "react";

import Navbar from "./navbar";
import Generator from "./generator";
import Dashboard from "./dashboard";
import Certificate from "./certificate";

const App = () => {
  const [participants, setParticipants] = useState([]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow p-4 md:p-8 lg:p-16 space-y-16">
        {/* Certificate Generator Section */}
        <section id="generator">
          <Generator addParticipant={(p) => setParticipants([...participants, p])} />
        </section>

        {/* Display latest generated certificate */}
        {participants.length > 0 && (
          <Certificate
            name={participants[participants.length - 1].name}
            event={participants[participants.length - 1].event}
            date={participants[participants.length - 1].date}
          />
        )}

        {/* Dashboard Section */}
        <section id="dashboard">
          <Dashboard participants={participants} />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-white py-8 mt-10 shadow-inner">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="font-semibold text-sm md:text-base animate-pulse">
            &copy; 2025 EventEye. All rights reserved.
          </p>

          <div className="flex space-x-6">
            <button
              className="hover:text-yellow-300 transition transform hover:-translate-y-1 hover:scale-110"
              onClick={() => window.open("https://facebook.com", "_blank")}
            >
              Facebook
            </button>
            <button
              className="hover:text-yellow-300 transition transform hover:-translate-y-1 hover:scale-110"
              onClick={() => window.open("https://twitter.com", "_blank")}
            >
              Twitter
            </button>
            <button
              className="hover:text-yellow-300 transition transform hover:-translate-y-1 hover:scale-110"
              onClick={() => window.open("https://linkedin.com", "_blank")}
            >
              LinkedIn
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
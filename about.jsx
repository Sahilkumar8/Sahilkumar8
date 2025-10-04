// src/About.jsx
import React from "react";

const About = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg mt-16">
      <h2 className="text-3xl font-bold text-purple-600 mb-4">About EventEye</h2>
      <p className="text-gray-700 text-lg">
        EventEye is a platform for hosting free and paid events. Its Certificate Automation System helps organizers:
      </p>
      <ul className="list-disc list-inside mt-4 text-gray-700 text-lg space-y-2">
        <li>Generate personalized certificates automatically.</li>
        <li>Send certificates in bulk via email or WhatsApp.</li>
        <li>Track certificate delivery status (delivered, bounced, pending).</li>
        <li>Add verifiable QR codes for authenticity.</li>
      </ul>
    </div>
  );
};

export default About;

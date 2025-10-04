import React, { useState } from "react";

const sampleData = [
  { name: "Sahil Kumar", event: "React Bootcamp", status: "Delivered" },
  { name: "Riya Singh", event: "Tailwind Workshop", status: "Pending" },
  { name: "Aman Verma", event: "Hackathon", status: "Bounced" },
];

const Dashboard = () => {
  const [data, setData] = useState(sampleData);

  const sendCertificate = (index) => {
    const updated = [...data];
    updated[index].status = "Delivered";
    setData(updated);
    alert(`Certificate sent to ${updated[index].name}`);
  };

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-6 animate-fadeIn">
      <h2 className="text-xl font-bold text-purple-600 mb-4">Delivery Dashboard</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-purple-200 text-purple-800">
            <th className="p-2 border">Participant</th>
            <th className="p-2 border">Event</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr
              key={idx}
              className={`text-center border ${
                item.status === "Delivered"
                  ? "bg-green-100"
                  : item.status === "Pending"
                  ? "bg-yellow-100"
                  : "bg-red-100"
              }`}
            >
              <td className="p-2">{item.name}</td>
              <td className="p-2">{item.event}</td>
              <td className="p-2 font-semibold">{item.status}</td>
              <td className="p-2">
                {item.status !== "Delivered" && (
                  <button
                    onClick={() => sendCertificate(idx)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-400 transition"
                  >
                    Send
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;

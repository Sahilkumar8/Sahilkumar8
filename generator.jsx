import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { QRCodeSVG } from "qrcode.react";

const Generator = () => {
  const [form, setForm] = useState({ name: "", event: "", date: "" });
  const [preview, setPreview] = useState(null);
  const [certificateId, setCertificateId] = useState(null);
  const certificateRef = useRef();

  // Handle input changes
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Auto-generate new certificate and remove previous one
  useEffect(() => {
    if (form.name && form.event && form.date) {
      // Remove previous certificate
      setPreview(null);
      setCertificateId(null);

      // Generate new certificate
      const id = "EVT-" + Math.floor(100000 + Math.random() * 900000); // 6-digit ID
      setCertificateId(id);
      setPreview({ ...form });
    } else {
      setPreview(null);
      setCertificateId(null);
    }
  }, [form]);

  // Download PDF
  const downloadPDF = () => {
    if (!certificateRef.current) return alert("Certificate not found!");
    html2canvas(certificateRef.current, { scale: 2 })
      .then((canvas) => {
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("landscape", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${form.name}-certificate.pdf`);
      })
      .catch((err) => console.error("PDF generation error:", err));
  };

  // Simulate sending certificate
  const sendBulk = () => {
    if (!certificateId) return alert("Generate certificate first!");
    alert(`Simulated sending certificate ${certificateId} to ${form.name} via Email/WhatsApp!`);
  };

  // Copy certificate link
  const copyLink = () => {
    if (!certificateId) return alert("Generate certificate first!");
    const url = `${window.location.origin}/certificate/${certificateId}`;
    navigator.clipboard.writeText(url);
    alert("Certificate link copied!");
  };

  // Remove / clear certificate manually
  const removeCertificate = () => {
    if (window.confirm("Are you sure you want to remove this certificate?")) {
      setPreview(null);
      setCertificateId(null);
      setForm({ name: "", event: "", date: "" });
    }
  };

  // Conditional styling for paid events
  const certificateStyle = form.event.toLowerCase().includes("paid")
    ? "border-yellow-400 bg-gradient-to-r from-yellow-100 via-orange-100 to-yellow-200"
    : "border-purple-200 bg-gradient-to-r from-purple-100 via-pink-100 to-indigo-100";

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-xl p-6 mt-6">
      <h2 className="text-lg font-bold text-purple-600 mb-4">Certificate Generator</h2>

      {/* Form */}
      <div className="flex flex-col space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Participant Name"
          value={form.name}
          onChange={handleChange}
          className="border px-3 py-2 rounded focus:ring-2 focus:ring-purple-300"
        />
        <input
          type="text"
          name="event"
          placeholder="Event Name"
          value={form.event}
          onChange={handleChange}
          className="border px-3 py-2 rounded focus:ring-2 focus:ring-purple-300"
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border px-3 py-2 rounded focus:ring-2 focus:ring-purple-300"
        />
      </div>

      {/* Action buttons */}
      {preview && (
        <div className="flex space-x-3 mt-3 flex-wrap">
          <button
            onClick={downloadPDF}
            className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-400 transition"
          >
            Download PDF
          </button>
          <button
            onClick={sendBulk}
            className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-400 transition"
          >
            Send
          </button>
          <button
            onClick={copyLink}
            className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-400 transition"
          >
            Copy Link
          </button>
          <button
            onClick={removeCertificate}
            className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-400 transition"
          >
            Remove Certificate
          </button>
        </div>
      )}

      {/* Certificate Preview */}
      {preview && (
        <div
          ref={certificateRef}
          className={`mt-6 p-8 border-4 rounded-2xl shadow-xl text-center transform transition-transform duration-500 hover:scale-105 relative ${certificateStyle}`}
        >
          {/* Decorative Ribbon/Header */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-t-2xl"></div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-purple-700 mt-4">Certificate of Participation</h1>
          <p className="mt-2 text-gray-700">This is proudly awarded to</p>
          <p className="text-2xl md:text-3xl font-bold text-purple-800 mt-2">{preview.name}</p>
          <p className="mt-2 text-gray-700">for attending</p>
          <p className="text-xl font-semibold text-purple-700 mt-1">{preview.event}</p>
          <p className="mt-2 text-gray-600">{preview.date}</p>
          {certificateId && <p className="mt-1 text-sm">Certificate ID: {certificateId}</p>}

          <div className="mt-6 flex justify-center">
            <QRCodeSVG value={`Certificate:${certificateId}:${preview.name}:${preview.event}`} size={80} />
          </div>

          {/* Footer signature / organizer */}
          <div className="mt-8 flex justify-between items-center px-8">
            <div className="border-t-2 border-gray-400 w-32"></div>
            <p className="text-sm text-gray-600">Organizer</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Generator;

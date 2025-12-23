import React from "react";

export default function ServicesPage() {
  const services = [
    {
      icon: "🚢",
      title: "Import & Export Handling",
      desc: "End-to-end handling of global shipments with safe, fast and reliable processing for all types of cargo.",
    },
    {
      icon: "🧾",
      title: "Custom Clearance",
      desc: "Smooth and compliant documentation, customs filing, and clearance support for hassle-free shipments.",
    },
    {
      icon: "📦",
      title: "Freight Forwarding",
      desc: "Professional coordination of sea and air freight with global carrier networks for timely delivery.",
    },
    {
      icon: "🚚",
      title: "Logistics & Transportation",
      desc: "Nationwide and international logistics solutions with secure and fast movement of goods.",
    },
    {
      icon: "⚓",
      title: "NVOCC (Non‑Vessel Operating Common Carrier)",
      desc: "Container booking, slot management, and reliable freight handling without owning vessels.",
    },
    {
      icon: "📄",
      title: "Documentation Support",
      desc: "Complete assistance with Bill of Lading, Invoice, Packing List, and all shipping documents.",
    },
  ];

  const team = [
    {
      name: "Rahul Sharma",
      role: "Operations Manager",
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Priya Khandelwal",
      role: "Customs & Compliance Head",
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Amit Verma",
      role: "Senior Logistics Coordinator",
      img: "https://via.placeholder.com/150",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#F5F6FA] text-gray-800 font-inter">
      {/* HEADER */}
      <div className="text-center py-16">
        <h1 className="text-4xl font-poppins font-bold text-[#0A1A3A]">Our Services</h1>
        <p className="text-gray-600 mt-2 text-lg">Premium logistics & global shipping solutions</p>
      </div>

      {/* SERVICES GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white py-10 px-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
          >
            <div className="text-5xl mb-4">{s.icon}</div>
            <h3 className="text-xl font-poppins font-semibold text-[#0A1A3A] mb-2">{s.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* TEAM SECTION */}
      <div className="text-center mt-20 mb-10">
        <h2 className="text-3xl font-poppins font-bold text-[#0A1A3A]">Our Expert Team</h2>
        <p className="text-gray-600 mt-1 text-md">Professional and Experienced Logistics Crew</p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 mb-20">
        {team.map((t, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 text-center"
          >
            <img
              src={t.img}
              alt={t.name}
              className="w-28 h-28 rounded-full mx-auto mb-4"
            />
            <h4 className="text-xl font-poppins font-semibold text-[#0A1A3A]">{t.name}</h4>
            <p className="text-gray-600 text-sm mt-1">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

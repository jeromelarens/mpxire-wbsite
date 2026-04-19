import { useState } from 'react';

export default function Services() {
  const [ setHoveredCard] = useState(null);

  const services = [
    {
      id: 1,
      title: "Social Media Marketing",
      color: "yellow",
      items: ["Instagram Account Handling", "Content Planning & Posting", "Engagement Strategy"]
    },
    {
      id: 2,
      title: "Creative & Branding",
      color: "orange",
      items: ["Logo Design (One Time)", "Poster & Creative Design", "Brand Identity Setup"]
    },
    {
      id: 3,
      title: "Video & Content",
      color: "indigo",
      items: ["Reel Editing & Vlog", "Content Writing (Caption & Script)"]
    },
    {
      id: 4,
      title: "Web Development & App Development",
      color: "green",
      items: [
        "Custom website design and development based on business needs",
        "Design and develop a high-performance mobile application that is secure, scalable, and user-friendly, aligned with the client's business objectives."
      ]
    }
  ];

  const charges = [
    { service: "Single Reel Editing", price: "₹500" },
    { service: "Single Reel Editing + Shoot", price: "₹800" },
    { service: "YouTube Video Editing", price: "₹1300" },
    { service: "Single Poster Design", price: "₹150" },
    { service: "Single Carousel Design", price: "₹200 – ₹250", note: "Based on work complexity and number of pages" },
    { service: "Single Content Script (Short Video)", price: "₹200" },
    { service: "Single Content Script (Long Video)", price: "₹250" },
    { service: "Single Logo Design", price: "₹300 – ₹500", note: "Based on logo type and requirements" }
  ];

  const packages = [
    {
      title: "15 Videos + 15 Posters Package",
      price: "₹13,000",
      features: ["15 Professional Videos", "15 Custom Posters", "Quick Turnaround"],
      popular: false
    },
    {
      title: "15 Videos + 15 Posters + Account Handling",
      price: "₹15,000",
      features: ["15 Professional Videos", "15 Custom Posters", "Full Account Management", "Analytics & Reporting"],
      popular: true
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      yellow: "border-yellow-400 hover:border-yellow-500 bg-gradient-to-br from-yellow-50 to-white",
      orange: "border-orange-400 hover:border-orange-500 bg-gradient-to-br from-orange-50 to-white",
      indigo: "border-indigo-400 hover:border-indigo-500 bg-gradient-to-br from-indigo-50 to-white",
      green: "border-green-400 hover:border-green-500 bg-gradient-to-br from-green-50 to-white"
    };
    return colors[color] || colors.yellow;
  };

  const getTitleColor = (color) => {
    const colors = {
      yellow: "text-yellow-600",
      orange: "text-orange-600",
      indigo: "text-indigo-600",
      green: "text-green-600"
    };
    return colors[color] || colors.yellow;
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 text-gray-900 px-6 py-16 overflow-hidden">

      {/* Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      {/* ===== OUR SERVICES ===== */}
      <section className="relative max-w-6xl mx-auto mb-24">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4 tracking-wide uppercase">
            What We Offer
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Services</span>
          </h1>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 border-l-8 transition-all duration-500 transform hover:-translate-y-2 ${getColorClasses(service.color)}`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-100 to-transparent rounded-bl-full opacity-50"></div>
              
              <div className="relative">
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-${service.color}-100 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                    <span className={`text-2xl font-bold ${getTitleColor(service.color)}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className={`text-2xl font-bold ${getTitleColor(service.color)}`}>
                    {service.title}
                  </h2>
                </div>
                
                <ul className="space-y-3">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-gray-700 group-hover:text-gray-900 transition-colors">
                      <svg className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${getTitleColor(service.color)}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SERVICE CHARGES ===== */}
      <section className="relative max-w-5xl mx-auto mb-24">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4 tracking-wide uppercase">
            Transparent Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Service <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">Charges</span>
          </h2>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-green-600 to-teal-600 mx-auto rounded-full"></div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-8 py-6">
            <div className="flex justify-between items-center text-white">
              <span className="text-lg font-semibold">Service</span>
              <span className="text-lg font-semibold">Price</span>
            </div>
          </div>
          
          <div className="divide-y divide-gray-100">
            {charges.map((item, index) => (
              <div key={index} className="group px-8 py-5 hover:bg-gray-50 transition-colors duration-300">
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <span className="text-gray-800 font-medium text-lg group-hover:text-gray-900 transition-colors">
                      {item.service}
                    </span>
                    {item.note && (
                      <p className="text-sm text-gray-500 mt-1 italic">{item.note}</p>
                    )}
                  </div>
                  <span className="text-2xl font-bold text-gray-900 ml-4 group-hover:scale-110 transition-transform duration-300">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MONTHLY PACKAGE ===== */}
      <section className="relative max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-4 tracking-wide uppercase">
            Best Value
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Monthly <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Packages</span>
          </h2>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 text-center transition-all duration-500 transform hover:-translate-y-2 ${
                pkg.popular 
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-2xl scale-105' 
                  : 'bg-white shadow-xl hover:shadow-2xl border border-gray-100'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center ${
                pkg.popular ? 'bg-white/20' : 'bg-purple-100'
              }`}>
                <svg className={`w-8 h-8 ${pkg.popular ? 'text-white' : 'text-purple-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>

              <h3 className={`text-xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-gray-800'}`}>
                {pkg.title}
              </h3>
              
              <div className="my-6">
                <span className={`text-5xl font-black ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>
                  {pkg.price}
                </span>
                <span className={`text-sm ${pkg.popular ? 'text-purple-200' : 'text-gray-500'}`}>/month</span>
              </div>

              <ul className="space-y-3 mb-8 text-left max-w-xs mx-auto">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className={`flex items-center ${pkg.popular ? 'text-purple-100' : 'text-gray-600'}`}>
                    <svg className={`w-5 h-5 mr-3 ${pkg.popular ? 'text-yellow-400' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${
                pkg.popular 
                  ? 'bg-white text-purple-600 hover:bg-gray-100 shadow-lg' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 bg-red-50 border border-red-200 rounded-full px-6 py-3">
            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="text-red-700 font-bold">
              The amount is non-negotiable
            </span>
          </div>
        </div>
      </section>

    </main>
  );
}
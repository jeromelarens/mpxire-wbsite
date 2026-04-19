import { useState } from "react";
import { Phone, Mail, MapPin, Send, Clock, CheckCircle, ArrowRight } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    alert("Message sent! We'll respond within 24 hours.");
  };

  const benefits = [
    { icon: <Clock className="w-5 h-5" />, text: "Response within 24 hours" },
    { icon: <CheckCircle className="w-5 h-5" />, text: "Free initial consultation" },
    { icon: <CheckCircle className="w-5 h-5" />, text: "No obligation proposals" }
  ];

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-900 via-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent"></div>
      </div>

      <section className="relative max-w-7xl mx-auto px-6 py-24">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1 bg-yellow-400/20 text-yellow-400 rounded-full text-sm font-bold tracking-wider uppercase mb-6">
            Start Your Transformation
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            Let's Build Your <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-orange-500">
              Digital Empire
            </span>
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Stop dreaming about growth. Start engineering it. Join 150+ businesses that transformed their digital presence with MPXIRE.
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* LEFT — CONTACT INFO */}
          <div className="lg:col-span-2 space-y-10">
            <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
              <h2 className="text-3xl font-bold tracking-wide mb-4">
                Ready to Dominate?
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                We don't do mediocre. We build high-performance systems that crush competition and deliver measurable ROI. If you're serious about growth, we're your team.
              </p>

              {/* Benefits */}
              <div className="mt-8 space-y-4">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-gray-300">
                    <div className="text-yellow-400">{benefit.icon}</div>
                    <span>{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              <a href="tel:+919361224959" className="group flex items-center gap-5 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:scale-[1.02]">
                <div className="w-14 h-14 rounded-full bg-linear-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg group-hover:shadow-yellow-400/50 transition-shadow">
                  <Phone className="w-6 h-6 text-gray-900" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Call Directly</p>
                  <p className="text-2xl font-bold text-white">+91 93612 24959</p>
                </div>
                <ArrowRight className="w-6 h-6 text-gray-500 ml-auto opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
              </a>

              <a href="mailto:mpxire7@gmail.com" className="group flex items-center gap-5 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 transition-all duration-300 hover:scale-[1.02]">
                <div className="w-14 h-14 rounded-full bg-linear-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg group-hover:shadow-blue-400/50 transition-shadow">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Email Us</p>
                  <p className="text-xl font-bold text-white">mpxire7@gmail.com</p>
                </div>
                <ArrowRight className="w-6 h-6 text-gray-500 ml-auto opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
              </a>

              <div className="flex items-center gap-5 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="w-14 h-14 rounded-full bg-linear-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Location</p>
                  <p className="text-xl font-bold text-white">India (Global Remote)</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="tel:+919361224959"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-linear-to-r from-yellow-400 to-amber-500 text-gray-900 font-bold shadow-lg hover:shadow-yellow-400/25 hover:scale-105 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>

              <a
                href="https://wa.me/919361224959"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-linear-to-r from-green-500 to-emerald-600 text-white font-bold shadow-lg hover:shadow-green-500/25 hover:scale-105 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT — FORM */}
          <div className="lg:col-span-3 relative">
            <div className="absolute -inset-1 bg-linear-to-r from-yellow-400 via-orange-500 to-yellow-400 rounded-3xl blur opacity-20 animate-pulse"></div>
            <div className="relative bg-white text-gray-900 rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center">
                  <Send className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Start Your Project
                  </h3>
                  <p className="text-gray-500">Tell us what you're building</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className={`absolute left-4 transition-all duration-300 ${focusedField === 'name' || formData.name ? 'top-1 text-xs text-gray-500' : 'top-4 text-gray-400'}`}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 pt-6 pb-2 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-400 focus:bg-white transition-all duration-300"
                    />
                  </div>

                  <div className="relative">
                    <label className={`absolute left-4 transition-all duration-300 ${focusedField === 'email' || formData.email ? 'top-1 text-xs text-gray-500' : 'top-4 text-gray-400'}`}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 pt-6 pb-2 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-400 focus:bg-white transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className={`absolute left-4 transition-all duration-300 ${focusedField === 'message' || formData.message ? 'top-1 text-xs text-gray-500' : 'top-4 text-gray-400'}`}>
                    Project Details *
                  </label>
                  <textarea
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 pt-6 pb-2 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-400 focus:bg-white transition-all duration-300 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 rounded-xl bg-gray-900 text-white font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-gray-500 mt-4">
                  🔒 Your information is secure. We never share your data.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "24h", label: "Avg. Response Time" },
              { value: "150+", label: "Projects Delivered" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "0", label: "Hidden Fees" }
            ].map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-orange-500">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
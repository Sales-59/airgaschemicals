import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, FlaskConical, Factory, Phone, Mail, MapPin, Leaf, PackageCheck } from "lucide-react";

export default function AirgasChemicalsWebsite() {
  const [formState, setFormState] = useState({ submitting: false, success: false, error: false });

  async function handleSubmit(e) {
    e.preventDefault();
    setFormState({ submitting: true, success: false, error: false });
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(e.target)).toString(),
      });
      if (response.ok) {
        setFormState({ submitting: false, success: true, error: false });
        e.target.reset();
      } else {
        setFormState({ submitting: false, success: false, error: true });
      }
    } catch {
      setFormState({ submitting: false, success: false, error: true });
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold tracking-tight text-sky-950">Airgas Chemicals</div>
            <div className="text-xs text-slate-500">A subsidiary of Airgas Technology Sdn. Bhd.</div>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-700">
            <a href="#about" className="hover:text-cyan-700">About</a>
            <a href="#solutions" className="hover:text-cyan-700">Solutions</a>
            <a href="#industries" className="hover:text-cyan-700">Industries</a>
            <a href="#contact" className="hover:text-cyan-700">Contact</a>
          </nav>
          <a href="#contact" className="rounded-full bg-cyan-700 text-white px-5 py-2 text-sm font-semibold shadow hover:bg-cyan-800">
            Enquire Now
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-sky-50 to-cyan-100">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-cyan-800 shadow-sm mb-6">
              Industrial Gases &amp; Chemical Supply Solutions
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-sky-950 mb-6">
              Reliable Gas &amp; Chemical Supply for Industrial Operations
            </h1>
            <p className="text-lg text-slate-700 leading-relaxed mb-8 max-w-xl">
              Airgas Chemicals Sdn. Bhd. supports manufacturers, industrial users, and chemical processing operations with dependable supply coordination, packaging solutions, logistics support, and technical service.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#solutions" className="rounded-full bg-sky-950 text-white px-7 py-3 font-semibold shadow hover:bg-sky-900">
                View Solutions
              </a>
              <a href="#contact" className="rounded-full border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-800 hover:border-cyan-700">
                Contact Us
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-white border border-white">
              <img
                src="/assets/hero-banner.png"
                alt="Industrial gas and chemical storage tanks"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="bg-sky-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-4 gap-6">
          <Feature icon={<ShieldCheck />} title="Safety First" text="Responsible handling and supply coordination." />
          <Feature icon={<Truck />} title="Reliable Supply" text="Scheduled delivery and transporter coordination." />
          <Feature icon={<Factory />} title="Industrial Expertise" text="Support for factories and processing operations." />
          <Feature icon={<Leaf />} title="Sustainable Direction" text="Future-ready chemical and energy solutions." />
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-sky-950 mb-6">About Airgas Chemicals</h2>
            <p className="text-slate-700 leading-relaxed mb-5">
              Airgas Chemicals Sdn. Bhd. is focused on the distribution and supply of industrial gases and chemicals for Malaysia&apos;s growing industrial sectors. We support customers through sourcing, packaging coordination, delivery planning, technical support, and long-term supply continuity.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Our aim is to become a trusted partner for customers who require safe, responsive, and practical supply solutions across gases, bulk chemicals, packaged chemicals, and related industrial products.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <InfoCard title="Company" text="Airgas Chemicals Sdn. Bhd." />
            <InfoCard title="Registration No." text="202201044177 (1489874-U)" />
            <InfoCard title="Focus" text="Industrial gases, chemicals, packaging and supply coordination." />
            <InfoCard title="Coverage" text="Malaysia first, with regional growth potential." />
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <h2 className="text-4xl font-bold text-sky-950 mb-5">Our Solutions</h2>
            <p className="text-slate-700 leading-relaxed">
              We provide flexible supply support for industrial gases and chemicals, from cylinder and drum supply to bulk tanker coordination and repacking arrangements.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <SolutionCard icon={<FlaskConical />} title="Industrial Chemicals" text="Supply support for acids, ammonia solution, urea, rock phosphate, sulphur-related products and other industrial chemicals." />
            <SolutionCard icon={<Factory />} title="Industrial Gases" text="Cylinder and bulk gas coordination including common industrial gases and specialty gas requirements." />
            <SolutionCard icon={<PackageCheck />} title="Packaging &amp; Repacking" text="IBC, HDPE jar, drum, cylinder, and bulk tanker arrangements based on customer needs." />
            <SolutionCard icon={<Truck />} title="Logistics Coordination" text="Transporter sourcing, scheduled delivery planning, backup transporter support, and operational coordination." />
            <SolutionCard icon={<ShieldCheck />} title="Technical Support" text="Practical product handling guidance and coordination with customers, suppliers, and transport partners." />
            <SolutionCard icon={<Leaf />} title="Green Chemical Direction" text="Future-focused supply opportunities in green ammonia, hydrogen-related applications, and chemicals supporting clean energy industries." />
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-sky-950 mb-10">Industries We Serve</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              "Manufacturing & Production",
              "Chemical Processing",
              "Oil & Gas Support Sectors",
              "Water Treatment",
              "Food & Beverage Applications",
              "Healthcare & Medical Gas Users",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm hover:shadow-md transition">
                <div className="font-semibold text-lg text-sky-950">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-sky-950 to-cyan-800 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-5">Looking for a reliable industrial gas or chemical supply partner?</h2>
          <p className="text-cyan-50 text-lg mb-8">
            Speak to us about your supply requirements, packaging needs, delivery schedule, or technical coordination.
          </p>
          <a href="#contact" className="inline-block rounded-full bg-white text-sky-950 px-8 py-3 font-bold shadow hover:bg-slate-100">
            Get in Touch
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold text-sky-950 mb-6">Contact Us</h2>
            <p className="text-slate-700 mb-8 leading-relaxed">
              For enquiries, supply discussions, or business collaboration, contact Airgas Chemicals Sdn. Bhd.
            </p>
            <div className="space-y-5 text-slate-700">
              <ContactLine icon={<Phone />} text="+6019 223 1212" />
              <ContactLine icon={<Mail />} text="sales@airgaschemicals.com" />
              <ContactLine icon={<MapPin />} text="Lot 59, Jalan SIP 2/2, Springhill Industrial Park 2, 71010 Port Dickson, Negeri Sembilan, Malaysia." />
            </div>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-lg border border-slate-200">
            <h3 className="text-2xl font-bold text-sky-950 mb-5">Send an Enquiry</h3>
            {formState.success ? (
              <div className="text-center py-10">
                <div className="text-green-500 text-5xl mb-4">✓</div>
                <p className="text-xl font-bold text-sky-950 mb-2">Enquiry Sent!</p>
                <p className="text-slate-600">Thank you for reaching out. We will get back to you shortly.</p>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden"><label>Don&apos;t fill this out: <input name="bot-field" /></label></p>
                <input
                  name="name"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="Your Name"
                />
                <input
                  name="company"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="Company Name"
                />
                <input
                  name="contact"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="Email / Phone"
                />
                <textarea
                  name="message"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  placeholder="Tell us what you need"
                />
                {formState.error && (
                  <p className="text-red-600 text-sm">Something went wrong. Please try again or contact us directly.</p>
                )}
                <button
                  type="submit"
                  disabled={formState.submitting}
                  className="w-full rounded-xl bg-cyan-700 text-white py-3 font-bold hover:bg-cyan-800 disabled:opacity-60 transition"
                >
                  {formState.submitting ? "Sending…" : "Submit Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sky-950 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-4 text-sm">
          <div>
            <div className="font-bold text-lg">Airgas Chemicals Sdn. Bhd.</div>
            <div className="text-cyan-100">202201044177 (1489874-U)</div>
          </div>
          <div className="text-cyan-100">© 2026 Airgas Chemicals Sdn. Bhd. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="text-cyan-300 w-8 h-8 shrink-0">{React.cloneElement(icon, { size: 32 })}</div>
      <div>
        <div className="font-bold">{title}</div>
        <div className="text-sm text-cyan-100">{text}</div>
      </div>
    </div>
  );
}

function InfoCard({ title, text }) {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 shadow-sm">
      <div className="text-sm font-semibold text-cyan-700 mb-2">{title}</div>
      <div className="font-semibold text-sky-950">{text}</div>
    </div>
  );
}

function SolutionCard({ icon, title, text }) {
  return (
    <div className="rounded-3xl bg-white p-7 border border-slate-200 shadow-sm hover:shadow-lg transition">
      <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center mb-5">
        {React.cloneElement(icon, { size: 26 })}
      </div>
      <h3 className="text-xl font-bold text-sky-950 mb-3">{title}</h3>
      <p className="text-slate-700 leading-relaxed">{text}</p>
    </div>
  );
}

function ContactLine({ icon, text }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="text-cyan-700 mt-1">{React.cloneElement(icon, { size: 22 })}</div>
      <div>{text}</div>
    </div>
  );
}

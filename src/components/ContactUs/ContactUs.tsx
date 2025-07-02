"use client";

import { useState } from "react";
import { Menu as MenuIcon } from "react-feather";
import {
  User,
  Mail,
  MessageCircle,
  MapPin,
  Phone,
  FileText,
} from "react-feather";

const ContactUs = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Contact form submitted!");
    setFormSubmitted(true);
    e.currentTarget.reset();
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800 font-sans relative">
      {/* Hero Section */}
      <section className="gradient-bg-hero text-white py-20 md:py-24 text-center rounded-b-3xl shadow-xl">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {" "}
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            Have a question, a project idea, or just want to say hello? We'd
            love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <main className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="w-full max-w-2xl mx-auto lg:col-span-3 bg-white p-16 rounded-2xl shadow-2xl border border-gray-200 transition hover:shadow-2xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div className="relative">
                  <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div className="relative">
                  <MessageCircle className="absolute left-4 top-4 text-gray-500" />
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Your Message..."
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition shadow-lg transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
              {formSubmitted && (
                <div className="mt-6 p-4 bg-green-100 text-green-800 border border-green-200 rounded-lg text-center">
                  Thank you! Your message has been sent.
                </div>
              )}
            </div>

            {/* Contact Info */}
            <div className="w-full max-w-2xl mx-auto lg:col-span-2 space-y-8">
              <div className="flex items-center gap-4 p-6 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-md transition">
                <Phone className="w-8 h-8 text-blue-500" />
                <div>
                  <h3 className="text-xl font-bold">Call Us</h3>
                  <a
                    href="tel:+1234567890"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    +88 09609003306
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-md transition">
                <Mail className="w-8 h-8 text-blue-500" />
                <div>
                  <h3 className="text-xl font-bold">Email Us</h3>
                  <a
                    href="mailto:support@replymasterai.com"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    support@replymasterai.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-md transition">
                <MapPin className="w-8 h-8 text-blue-500" />
                <div>
                  <h3 className="text-xl font-bold">Our Office</h3>
                  <span>
                    Floor - 7A, House 3/1, Block F,
                    <br />
                    Lalmatia, Mohammadpur,
                    <br />
                    Dhaka 1207
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactUs;

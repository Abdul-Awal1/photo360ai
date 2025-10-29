"use client";

import { useEffect, useState } from "react";
import { Menu as MenuIcon } from "react-feather";
import {
  User,
  Mail,
  MessageCircle,
  MapPin,
  Phone,
  FileText,
} from "react-feather";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import FloatingChatbot from "../LandingPageVersiontwo/FloatingChatbot";
const ContactUs = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // console.log("Contact form submitted!");
    setFormSubmitted(true);
    e.currentTarget.reset();
    setTimeout(() => setFormSubmitted(false), 5000);
  };
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [modalError, setModalError] = useState("");

  const postContactUs = async (e) => {
    e.preventDefault();

    if (!name) {
      setModalError("Name is a required field.");
      return;
    } else if (!email) {
      setModalError("Email is a required field.");
      return;
    } else if (!subject) {
      setModalError("Subject is a required field.");
      return;
    } else if (!message) {
      setModalError("Message is a required field.");
      return;
    }

    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_SERVER}/api/v1/contact-us/add-contact-us-message
`,
      {
        method: "POST",
        //credentials: "include", // correct placement
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          name: name,
          subject: subject,
          message: message,
        }), // body must be a JSON string
      }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (data.status === 200) {
          toast.success(`Your message has been sent successfully!`);
          setEmail("");
          setName("");
          setSubject("");
          setMessage("");
          setModalError("");
        } else {
          toast.error("Failed to sent message");
        }
        // console.log("reload", data);
      })
      .catch((error) => {
        toast.error("Failed to sent message");
        // console.error("Error:", error);
      });
  };
  useEffect(() => {
    if (modalError) {
      const timer = setTimeout(() => setModalError(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [modalError]);
  return (
    <>
      <nav className="gradient-bg-hero shadow-md py-4 z-50 sticky top-0">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg lg:text-xl xl:text-2xl font-bold text-white transform hover:scale-105 transition duration-300"
          >
            {/* Reply Master AI
             */}
            <img
              src="/Logo.svg"
              alt="Reply Master AI Logo"
              className="w-58 h-8"
            />
          </Link>
          <Link href="/" className="text-sm  text-white hover:underline">
            Back to Home
          </Link>
        </div>
      </nav>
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
                {modalError && (
                  <div
                    className="bg-red-100 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-md relative mb-6"
                    role="alert"
                  >
                    {modalError}
                  </div>
                )}
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  Send Us a Message
                </h2>
                <form onSubmit={postContactUs} className="space-y-6">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                    <input
                      value={name}
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      // required
                      className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                    <input
                      value={email}
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      // required
                      className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                    <input
                      value={subject}
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      // required
                      className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <MessageCircle className="absolute left-4 top-4 text-gray-500" />
                    <textarea
                      value={message}
                      name="message"
                      rows={5}
                      placeholder="Your Message..."
                      // required
                      className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y"
                      onChange={(e) => setMessage(e.target.value)}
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
                {/* <div className="flex items-center gap-4 p-6 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-md transition">
                  <Phone className="w-8 h-8 text-blue-500" />
                  <div>
                    <h3 className="text-xl font-bold">Call Us</h3>
                    <a className="text-blue-600 ">+8801707081370</a>
                  </div>
                </div> */}
                <div className="flex items-center gap-4 p-6 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-md transition">
                  <Mail className="w-8 h-8 text-blue-500" />
                  <div>
                    <h3 className="text-xl font-bold">Email Us</h3>
                    <a
                      href="mailto:support@replymaster.ai"
                      className="text-blue-600"
                    >
                      support@replymaster.ai
                    </a>
                  </div>
                </div>
                {/* <div className="flex items-center gap-4 p-6 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-md transition">
                  <MapPin className="w-8 h-8 text-blue-500" />
                  <div>
                    <h3 className="text-xl font-bold">Our Office</h3>
                    <span>
                      Lalmatia, Mohammadpur,
                      <br />
                      Dhaka 1207
                    </span>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </main>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
      <FloatingChatbot />
    </>
  );
};

export default ContactUs;

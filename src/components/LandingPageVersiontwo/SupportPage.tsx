"use client";
import React, { useState, useEffect } from "react";
const SupportPage = () => (
  <main>
    <section className="py-20 pt-32 hero-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            How can we <span className="gradient-text">help?</span>
          </h1>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            We're here to help you get the most out of Reply Master AI. Find
            answers to common questions or get in touch with our team.
          </p>
        </div>
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-lg border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <details className="faq-item bg-gray-50 p-6 rounded-lg border">
              <summary className="font-semibold text-lg cursor-pointer flex justify-between items-center text-gray-900">
                How do I connect my social media accounts?
                <i className="fas fa-chevron-down transition-transform duration-300"></i>
              </summary>
              <p className="text-gray-600 mt-4">
                From your dashboard, navigate to the "Connected Accounts"
                section. Click "Connect New Account" and follow the on-screen
                instructions to securely authorize your Facebook, Instagram, or
                WhatsApp profile.
              </p>
            </details>
            <details className="faq-item bg-gray-50 p-6 rounded-lg border">
              <summary className="font-semibold text-lg cursor-pointer flex justify-between items-center text-gray-900">
                How do I customize the AI's reply tone?
                <i className="fas fa-chevron-down transition-transform duration-300"></i>
              </summary>
              <p className="text-gray-600 mt-4">
                Go to the "AI Settings" page. Here you can choose a default tone
                (like Friendly, Professional, etc.) and provide custom
                instructions to match your specific brand voice.
              </p>
            </details>
            <details className="faq-item bg-gray-50 p-6 rounded-lg border">
              <summary className="font-semibold text-lg cursor-pointer flex justify-between items-center text-gray-900">
                What happens if the AI can't answer a question?
                <i className="fas fa-chevron-down transition-transform duration-300"></i>
              </summary>
              <p className="text-gray-600 mt-4">
                You can configure "Human Escalation" rules in your settings. If
                the AI is unsure, it can automatically flag the conversation for
                a human team member to review and can send a message to the user
                letting them know someone will get back to them shortly.
              </p>
            </details>
          </div>
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Still need help?
            </h3>
            <p className="text-gray-600 mb-6">
              Our support team is happy to assist you.
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setCurrentPage("contact");
              }}
              className="cta-button font-bold py-3 px-8 rounded-lg text-lg"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
);
export default SupportPage;

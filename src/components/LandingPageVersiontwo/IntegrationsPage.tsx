"use client";
import React, { useState, useEffect } from "react";
const IntegrationsPage = () => (
  <main>
    <section className="pt-32 pb-20 text-center hero-bg">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          Connect All Your Platforms{" "}
          <span className="gradient-text">Seamlessly</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Reply Master AI integrates with the social media, e-commerce, and
          business platforms you already use.
        </p>
      </div>
    </section>
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-facebook text-6xl text-blue-600 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">Facebook</h3>
            <p className="text-gray-600 mt-2">
              Manage comments on posts and ads, and automate Messenger replies.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-instagram text-6xl text-pink-500 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">Instagram</h3>
            <p className="text-gray-600 mt-2">
              Automate replies to comments, mentions, and direct messages.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-twitter text-6xl text-black mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">Twitter / X</h3>
            <p className="text-gray-600 mt-2">
              Engage with replies and mentions, and manage your DMs
              effortlessly.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-linkedin text-6xl text-blue-700 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">LinkedIn</h3>
            <p className="text-gray-600 mt-2">
              Respond to comments on company posts and manage your inbox.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-youtube text-6xl text-red-600 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">YouTube</h3>
            <p className="text-gray-600 mt-2">
              Moderate your video comments and engage with your community.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-reddit-alien text-6xl text-orange-500 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">Reddit</h3>
            <p className="text-gray-600 mt-2">
              Manage comments on your subreddit posts and keywords mentions.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-telegram text-6xl text-blue-400 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">Telegram</h3>
            <p className="text-gray-600 mt-2">
              Automate responses in your groups and channels.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-discord text-6xl text-indigo-500 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">Discord</h3>
            <p className="text-gray-600 mt-2">
              Manage your server with automated replies and moderation.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-google text-6xl text-red-500 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">
              Google My Business
            </h3>
            <p className="text-gray-600 mt-2">
              Automatically respond to customer reviews and questions.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-shopify text-6xl text-green-500 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">Shopify</h3>
            <p className="text-gray-600 mt-2">
              Automate replies to product reviews and customer inquiries.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center">
            <i className="fab fa-whatsapp text-6xl text-green-400 mb-4"></i>
            <h3 className="text-xl font-bold text-gray-900">WhatsApp</h3>
            <p className="text-gray-600 mt-2">
              Engage customers with automated greetings and quick replies.
            </p>
          </div>
          <div className="integration-card p-6 rounded-lg text-center border-dashed border-2">
            <div className="text-6xl text-gray-400 mb-4">+</div>
            <h3 className="text-xl font-bold text-gray-900">
              More Coming Soon
            </h3>
            <p className="text-gray-600 mt-2">
              We are always working on adding new platforms to our roster.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
);
export default IntegrationsPage;

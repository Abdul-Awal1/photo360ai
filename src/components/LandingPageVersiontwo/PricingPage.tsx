import React, { useState } from "react";

interface PricingPageProps {
  setCurrentPage: (page: string) => void;
}
const PricingPage: React.FC<PricingPageProps> = ({ setCurrentPage }) => {
  const [planType, setPlanType] = useState("monthly");
  const [payg, setPayg] = useState({ fb: 1, wa: 1, ig: 1, replies: 1000 });

  const calculatePaygPrice = () => {
    const pagePrice = (payg.fb + payg.wa + payg.ig) * 2;
    const replyPrice = (payg.replies / 1000) * 5;
    return pagePrice + replyPrice;
  };

  return (
    <main>
      <section id="pricing" className="py-20 pt-32 hero-bg">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Find the <span className="gradient-text">Perfect Plan</span>
            </h1>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
              Start for free, upgrade as you grow. Choose the plan that's right
              for you.
            </p>
            <div className="mt-8 inline-flex bg-gray-200 rounded-lg p-1">
              <button
                onClick={() => setPlanType("monthly")}
                className={`px-6 py-2 rounded-md font-semibold transition ${
                  planType === "monthly" ? "bg-white shadow" : "text-gray-600"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setPlanType("yearly")}
                className={`px-6 py-2 rounded-md font-semibold transition relative ${
                  planType === "yearly" ? "bg-white shadow" : "text-gray-600"
                }`}
              >
                Yearly{" "}
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  Save 10%
                </span>
              </button>
              <button
                onClick={() => setPlanType("payg")}
                className={`px-6 py-2 rounded-md font-semibold transition ${
                  planType === "payg" ? "bg-white shadow" : "text-gray-600"
                }`}
              >
                Pay As You Go
              </button>
            </div>
          </div>

          {planType === "monthly" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="light-card p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900">Free Trial</h3>
                <p className="text-gray-500 mt-2 mb-6">
                  For individuals to test the waters.
                </p>
                <p className="text-5xl font-extrabold text-gray-900 mb-2">
                  Free
                  <span className="text-lg font-medium text-gray-500">
                    /14 days
                  </span>
                </p>
                <ul className="space-y-4 my-8 text-gray-600">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    200 comments
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    1 FB Page, 1 WA Account, 1 IG Page
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentPage("purchase")}
                  className="w-full block text-center cta-button font-semibold py-3 rounded-lg transition"
                >
                  Start Free Trial
                </button>
              </div>
              <div className="light-card p-8 rounded-xl border-2 border-violet-500 relative">
                <div className="absolute top-0 right-8 -mt-4 bg-violet-500 text-white text-sm font-bold px-4 py-1 rounded-full">
                  RECOMMENDED
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Pro</h3>
                <p className="text-gray-500 mt-2 mb-6">
                  For growing businesses and professionals.
                </p>
                <p className="text-5xl font-extrabold text-gray-900 mb-2">
                  $13
                  <span className="text-lg font-medium text-gray-500">/mo</span>
                </p>
                <ul className="space-y-4 my-8 text-gray-600">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    5,000 comments
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    Up to 5 pages/accounts per platform
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentPage("purchase")}
                  className="w-full block text-center cta-button font-semibold py-3 rounded-lg"
                >
                  Purchase
                </button>
              </div>
              <div className="light-card p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900">Business</h3>
                <p className="text-gray-500 mt-2 mb-6">
                  For large teams and agencies at scale.
                </p>
                <p className="text-5xl font-extrabold text-gray-900 mb-2">
                  $45
                  <span className="text-lg font-medium text-gray-500">/mo</span>
                </p>
                <ul className="space-y-4 my-8 text-gray-600">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    20,000 comments
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    Unlimited page connections
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentPage("purchase")}
                  className="w-full block text-center cta-button font-semibold py-3 rounded-lg transition"
                >
                  Purchase
                </button>
              </div>
            </div>
          )}

          {planType === "yearly" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="light-card p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900">Free Trial</h3>
                <p className="text-gray-500 mt-2 mb-6">
                  For individuals to test the waters.
                </p>
                <p className="text-5xl font-extrabold text-gray-900 mb-2">
                  Free
                  <span className="text-lg font-medium text-gray-500">
                    /14 days
                  </span>
                </p>
                <ul className="space-y-4 my-8 text-gray-600">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    200 comments
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    1 FB Page, 1 WA Account, 1 IG Page
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentPage("purchase")}
                  className="w-full block text-center cta-button font-semibold py-3 rounded-lg transition"
                >
                  Start Free Trial
                </button>
              </div>
              <div className="light-card p-8 rounded-xl border-2 border-violet-500 relative">
                <div className="absolute top-0 right-8 -mt-4 bg-violet-500 text-white text-sm font-bold px-4 py-1 rounded-full">
                  RECOMMENDED
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Pro Yearly</h3>
                <p className="text-gray-500 mt-2 mb-6">
                  For growing businesses and professionals.
                </p>
                <p className="text-5xl font-extrabold text-gray-900 mb-2">
                  $140.4
                  <span className="text-lg font-medium text-gray-500">/yr</span>
                </p>
                <ul className="space-y-4 my-8 text-gray-600">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    60,000 comments
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    Up to 5 pages/accounts per platform
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentPage("purchase")}
                  className="w-full block text-center cta-button font-semibold py-3 rounded-lg"
                >
                  Purchase
                </button>
              </div>
              <div className="light-card p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900">
                  Business Yearly
                </h3>
                <p className="text-gray-500 mt-2 mb-6">
                  For large teams and agencies at scale.
                </p>
                <p className="text-5xl font-extrabold text-gray-900 mb-2">
                  $486
                  <span className="text-lg font-medium text-gray-500">/yr</span>
                </p>
                <ul className="space-y-4 my-8 text-gray-600">
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    240,000 comments
                  </li>
                  <li className="flex items-center">
                    <i className="fas fa-check-circle text-violet-500 mr-3"></i>{" "}
                    Unlimited page connections
                  </li>
                </ul>
                <button
                  onClick={() => setCurrentPage("purchase")}
                  className="w-full block text-center cta-button font-semibold py-3 rounded-lg transition"
                >
                  Purchase
                </button>
              </div>
            </div>
          )}

          {planType === "payg" && (
            <div className="max-w-2xl mx-auto light-card p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 text-center">
                Pay As You Go
              </h3>
              <p className="text-gray-500 mt-2 mb-6 text-center">
                Customize your plan based on your exact needs.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="font-medium">Facebook Pages</label>
                  <select
                    value={payg.fb}
                    onChange={(e) =>
                      setPayg({ ...payg, fb: parseInt(e.target.value) })
                    }
                    className="w-full p-2 border border-gray-300 rounded-lg mt-1"
                  >
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium">WhatsApp Accounts</label>
                  <select
                    value={payg.wa}
                    onChange={(e) =>
                      setPayg({ ...payg, wa: parseInt(e.target.value) })
                    }
                    className="w-full p-2 border border-gray-300 rounded-lg mt-1"
                  >
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium">Instagram Pages</label>
                  <select
                    value={payg.ig}
                    onChange={(e) =>
                      setPayg({ ...payg, ig: parseInt(e.target.value) })
                    }
                    className="w-full p-2 border border-gray-300 rounded-lg mt-1"
                  >
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium">Number of Replies</label>
                  <select
                    value={payg.replies}
                    onChange={(e) =>
                      setPayg({ ...payg, replies: parseInt(e.target.value) })
                    }
                    className="w-full p-2 border border-gray-300 rounded-lg mt-1"
                  >
                    <option>1000</option>
                    <option>5000</option>
                    <option>10000</option>
                    <option>20000</option>
                  </select>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t">
                <p className="text-center text-gray-600">Total Price:</p>
                <p className="text-center text-4xl font-extrabold text-gray-900">
                  ${calculatePaygPrice().toFixed(2)}
                  <span className="text-lg font-medium text-gray-500">/mo</span>
                </p>
                <button
                  onClick={() => setCurrentPage("purchase")}
                  className="w-full mt-6 block text-center cta-button font-semibold py-3 rounded-lg"
                >
                  Purchase
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
export default PricingPage;

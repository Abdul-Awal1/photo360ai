<div className="container mx-auto px-4 text-center">
  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
    Simple, Transparent Pricing
  </h2>
  <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
    Choose the plan that's right for your business and start automating your
    Facebook engagement today.
  </p>

  {/* Toggle Buttons */}
  <div className="flex justify-center mb-10">
    <div className="bg-white rounded-full p-1 flex space-x-1 shadow-md border border-gray-200">
      <button
        onClick={() => setBillingCycle("monthly")}
        className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base ${
          billingCycle === "monthly"
            ? "bg-blue-600 text-white shadow"
            : "text-gray-700 hover:bg-gray-100"
        }`}
      >
        Monthly
      </button>
      <button
        onClick={() => setBillingCycle("yearly")}
        className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base flex items-center ${
          billingCycle === "yearly"
            ? "bg-blue-600 text-white shadow"
            : "text-gray-700 hover:bg-gray-100"
        }`}
      >
        Yearly
        <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
          Save 20%
        </span>
      </button>
    </div>
  </div>

  {/* Pricing Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
    {plansData.map((plan, index) => (
      <div
        key={index}
        className={`relative flex flex-col rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border
                ${plan.bgColor} ${plan.textColor} ${plan.borderColor}
                ${
                  !plan.comingSoon
                    ? "transform scale-105 ring-4 ring-yellow-400 z-10"
                    : "hover:-translate-y-2"
                }
                animate-on-scroll-child
              `}
        style={{ transitionDelay: `${index * 100}ms` }}
      >
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-800 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center">
          <Star size={14} className="mr-1 text-yellow-600" />
          {!plan.comingSoon ? "Free" : "Coming Soon"}
        </div>

        <div className="p-6 lg:p-8 flex flex-col flex-grow">
          <h3 className="text-2xl font-bold mb-3">{plan.name}</h3>
          <p className="mb-6 h-16 text-sm">{plan.description}</p>

          <div className="mb-6">
            {plan.isFree ? (
              <span className="text-2xl font-bold">{plan.priceLabel}</span>
            ) : (
              <span className="text-5xl font-extrabold">
                ${getPrice(plan.priceValue)}
              </span>
            )}
          </div>

          <ul className="text-left space-y-3 mb-8 flex-grow text-sm">
            {plan.features.map((feature, fIndex) => (
              <li key={fIndex} className="flex items-start">
                <CheckCircle
                  size={18}
                  className={`mr-2 mt-0.5 flex-shrink-0 ${
                    plan.comingSoon ? "text-gray-300" : "text-green-500"
                  }`}
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {plan.comingSoon ? (
            <button
              disabled
              className={`w-full text-center py-3 px-6 rounded-lg font-semibold text-base ${plan.buttonClass}`}
            >
              {plan.buttonText}
            </button>
          ) : (
            <Link
              href="/auth/signin"
              // onClick={handlePixelEvent}
              className={`w-full text-center py-3 px-6 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 shadow-md hover:shadow-lg text-base ${plan.buttonClass}`}
            >
              {plan.buttonText}
            </Link>
          )}
        </div>
      </div>
    ))}
  </div>
</div>;

import FadeInSection from "./FadeInSection";

interface AffiliatePageProps {
  setCurrentPage: (page: string) => void;
}

const AffiliatePage: React.FC<AffiliatePageProps> = ({ setCurrentPage }) => {
  // This is a simplified version of the affiliate page content based on the provided link
  return (
    <main>
      <section className="pt-32 pb-20 text-center hero-bg">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Join the <span className="gradient-text">Reply Master AI</span>{" "}
            Affiliate Program
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Earn a 30% recurring commission for every customer you refer. Help
            businesses grow with AI and grow your income.
          </p>
          <button
            onClick={() => setCurrentPage("auth")}
            className="cta-button font-bold py-3 px-8 rounded-lg text-lg"
          >
            Become a Partner
          </button>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <FadeInSection>
              <h3 className="text-4xl font-bold gradient-text">30%</h3>
              <p className="font-semibold text-lg mt-2">Recurring Commission</p>
              <p className="text-gray-600">
                Earn commission for the lifetime of the customer.
              </p>
            </FadeInSection>
            <FadeInSection>
              <h3 className="text-4xl font-bold gradient-text">60-Day</h3>
              <p className="font-semibold text-lg mt-2">Cookie Window</p>
              <p className="text-gray-600">
                Get credit for any customer who signs up within 60 days of
                clicking your link.
              </p>
            </FadeInSection>
            <FadeInSection>
              <h3 className="text-4xl font-bold gradient-text">$50</h3>
              <p className="font-semibold text-lg mt-2">Minimum Payout</p>
              <p className="text-gray-600">
                Withdraw your earnings quickly and easily.
              </p>
            </FadeInSection>
          </div>
        </div>
      </section>
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Who is this for?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="light-card p-6 rounded-lg">
              <h4 className="font-bold text-xl mb-2">Content Creators</h4>
              <p>
                Monetize your blog, YouTube channel, or social media following.
              </p>
            </div>
            <div className="light-card p-6 rounded-lg">
              <h4 className="font-bold text-xl mb-2">Marketing Agencies</h4>
              <p>
                Add a new revenue stream by recommending a tool your clients
                will love.
              </p>
            </div>
            <div className="light-card p-6 rounded-lg">
              <h4 className="font-bold text-xl mb-2">Business Consultants</h4>
              <p>
                Help your clients improve their customer engagement and
                efficiency with AI.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
export default AffiliatePage;

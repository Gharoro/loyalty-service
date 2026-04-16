import { Award, Zap, Gift } from "lucide-react";
import { Layout } from "../components/Layout";

export const LandingPage = () => {
  return (
    <Layout>
      <div className="hero-gradient py-20 px-4 text-center rounded-b-[4rem] mb-12">
        <div className="fade-in">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <Award size={16} /> New Loyalty Program
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-4xl mx-auto leading-tight">
            Reward your customers, <br /> grow your business.
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Build lasting relationships with a powerful, dynamic loyalty and
            rewards system designed for modern commerce.
          </p>
        </div>
      </div>

      <div className="p-4 md:p-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Why choose BumpaLoyalty?</h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            Everything you need to create an engaging reward experience for your
            most valuable customers.
          </p>
        </div>

        <div
          className="grid"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          }}
        >
          <div
            className="card text-center fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="w-16 h-16 bg-primary-light text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Gift size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Custom Rewards</h3>
            <p className="text-muted">
              Set up points, badges, and milestones that fit your brand's unique
              identity.
            </p>
          </div>

          <div
            className="card text-center fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div
              className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "#dbeafe", color: "#2563eb" }}
            >
              <Zap size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Instant Cashback</h3>
            <p className="text-muted">
              Automatically credit customers with cashback to encourage repeat
              purchases.
            </p>
          </div>

          <div
            className="card text-center fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div
              className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "#ffedd5", color: "#ea580c" }}
            >
              <Award size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Exclusive Badges</h3>
            <p className="text-muted">
              Gamify the shopping experience with bronze, silver, and gold
              status levels.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

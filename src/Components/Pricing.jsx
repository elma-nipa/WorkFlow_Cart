import { FaCheck } from "react-icons/fa6";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      tagline: "Perfect for getting started",
      price: "$0",
      cta: "Get Started Free",
      featured: false,
      features: [
        "Access to 10 free tools",
        "Basic templates",
        "Community support",
        "1 project per month",
      ],
    },
    {
      name: "Pro",
      tagline: "Best for professionals",
      price: "$29",
      cta: "Start Pro Trial",
      featured: true,
      features: [
        "Access to all premium tools",
        "Unlimited templates",
        "Priority support",
        "Unlimited projects",
        "Cloud sync",
        "Advanced analytics",
      ],
    },
    {
      name: "Enterprise",
      tagline: "For teams and businesses",
      price: "$99",
      cta: "Contact Sales",
      featured: false,
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Custom integrations",
        "Dedicated support",
        "SLA guarantee",
        "Custom branding",
      ],
    },
  ];

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold md:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-3">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 ">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card relative p-6 rounded-2xl ${
                plan.featured
                  ? "bg-purple-700 text-white"
                  : "border border-base-200 bg-gray-50"
              }`}
            >
              {plan.featured && (
                <span className="badge badge-warning badge-sm mb-2">
                  Most Popular
                </span>
              )}
              
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-sm opacity-70">{plan.tagline}</p>

              <p className="mt-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-sm opacity-70">/Month</span>
              </p>

              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <FaCheck className="text-xs" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`btn btn-block mt-8 rounded-full border-0 ${
                  plan.featured
                    ? "bg-white text-purple-700"
                    : "bg-violet-600 text-white"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

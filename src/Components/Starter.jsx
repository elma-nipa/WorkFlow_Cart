import { FaRegUser, FaCube, FaRocket } from "react-icons/fa6";

const Starter = () => {
  const steps = [
    {
      number: "01",
      icon: <FaRegUser />,
      title: "Create Account",
      text: "Sign up for free in seconds. No credit card required to get started.",
    },
    {
      number: "02",
      icon: <FaCube />,
      title: "Choose Products",
      text: "Browse our catalog and select the tools that fit your needs.",
    },
    {
      number: "03",
      icon: <FaRocket />,
      title: "Start Creating",
      text: "Download and start using your premium tools immediately.",
    },
  ];

  return (
    <section className="bg-[#f9fafcFF] px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold md:text-5xl">
            Get Started In 3 Steps
          </h2>
          <p className="mt-3 text-shadow-gray-400">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="card items-center border border-base-200 bg-white p-4 pb-10 text-center"
            >
              <span className="flex h-7 w-7 items-center justify-center self-end rounded-full bg-violet-600 text-xs font-bold text-white">
                {step.number}
              </span>

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-2xl text-violet-600">
                {step.icon}
              </div>

              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-shadow-gray-200">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Starter;

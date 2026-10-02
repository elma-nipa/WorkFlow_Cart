import { CiPlay1 } from "react-icons/ci";
import img from "../assets/banner.png";
const Hero = () => {
  return (
   <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-row-reverse gap-12">
    <img alt="" src={img} className="w-[500px] h-[590px] rounded-lg shadow-2xl object-cover" />

    <div className="w-[640px]">
      <div className="badge badge-soft badge-primary mb-4">
        New: AI-Powered Tools Available
      </div>

      <h1 className="text-6xl font-bold text-black">
        Supercharge Your
        <br />
        Digital Workflow
      </h1>

      <p className="mt-4 max-w-[440px] text-gray-500">
        Access premium AI tools, design assets, templates, and productivity
        software—all in one place. Start creating faster today.
        <br />
        Explore Products
      </p>

      <div className="mt-6 flex items-center gap-3">
        <button className="btn rounded-full border-0 bg-violet-600 px-5 text-sm font-medium text-white">
          Explore Products
        </button>

        <button className="btn rounded-full border border-violet-500 bg-white px-5 text-sm font-medium text-violet-600">
            <CiPlay1></CiPlay1>
          Watch Demo
        </button>
      </div>
    </div>
  </div>
</div>
  );
};

export default Hero;

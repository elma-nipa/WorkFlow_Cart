import { CiShoppingCart } from "react-icons/ci";

const Navber = () => {
  return (
    <div className="w-full border-b border-violet-600 bg-white">
      <div className="navbar mx-auto min-h-[92px] max-w-[1200px] px-5 lg:px-8">
        <div className="navbar-start">
          <a href="#" className="text-2xl font-bold text-violet-600">
            DigiTools
          </a>
        </div>

        <div className="navbar-center flex">
          <ul className="menu menu-horizontal items-center gap-1 px-1 text-sm font-medium text-black">
            <li>
              <a href="#products">Products</a>
            </li>
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#testimonials">Testimonials</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
          </ul>
        </div>

        <div className="navbar-end gap-3">
          <CiShoppingCart />

          <a href="#" className=" text-black ">
            Login
          </a>

          <a
            href="#"
            className="btn btn-primary btn-sm rounded-full border-0 bg-violet-600 px-5 text-white "
          >
            Get Started
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navber;

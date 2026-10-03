import products from "../products.json";
import Cards from "./Card";
import { useState } from "react";
import { toast } from "react-toastify";

const Section = () => {
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);

  const handleBuy = (product) => {
    toast("The Item is added");
    setCart([...cart, product]);
  };

  const handleRemove = (id) => {
    toast("The item is removed");
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    setCart([]);
    toast.success("Order placed successfully!");
  };

  let total = 0;
  for (const item of cart) {
    total = total + item.price;
  }

  return (
    <div className="bg-white px-50 py-16">
      <div className="flex flex-col items-center">
        <h2 className="text-6xl font-bold text-gray-900">
          Premium Digital Tools
        </h2>

        <p className="mt-2 max-w-md text-center text-gray-500">
          Choose from our curated collection of premium digital products
          designed to boost your productivity and creativity.
        </p>

        <div className="mt-5 flex rounded-full bg-gray-100 p-1">
          <button
            onClick={() => setShowCart(false)}
            className={`rounded-full px-5 py-2 ${
              !showCart ? "bg-violet-600 text-white shadow" : "text-gray-600"
            }`}
          >
            Products
          </button>

          <button
            onClick={() => setShowCart(true)}
            className={`rounded-full px-5 py-2 ${
              showCart ? "bg-violet-600 text-white shadow" : "text-gray-600"
            }`}
          >
            Cart ({cart.length})
          </button>
        </div>

        {showCart ? (
          <div className="mt-8 w-full rounded-2xl border border-gray-200 p-8">
            <h3 className="mb-5 text-2xl font-semibold">Your Cart</h3>

            {cart.length === 0 && (
              <p className="text-gray-500 text-center">Your cart is empty</p>
            )}

            {cart.map((item) => (
              <div
                key={item.id}
                className="mb-3 flex items-center justify-between rounded-xl bg-gray-50 p-4"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">${item.price}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-sm text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="my-5 flex justify-between">
              <span className="text-sm text-gray-500">Total:</span>
              <span className="text-2xl font-semibold">${total}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full rounded-full bg-violet-600 py-3 text-white hover:bg-violet-700"
            >
              Proceed To Checkout
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-3 gap-5">
            {products.map((product) => (
              <Cards key={product.id} product={product} onBuy={handleBuy} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Section;

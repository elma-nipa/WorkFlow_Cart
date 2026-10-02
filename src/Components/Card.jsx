const Cards = ({ product, onBuy }) => {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 p-5">
      {product.tag && (
        <span
          className={`mb-3 w-fit rounded-full px-3 py-1 text-xs ${
            product.tag === "Best Seller"
              ? "bg-amber-100 text-amber-700"
              : product.tag === "New"
                ? "bg-green-100 text-green-600"
                : "bg-violet-100 text-violet-600"
          }`}
        >
          {product.tag}
        </span>
      )}

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-2xl">
        {product.icon}
      </div>

      <h3 className="mb-2 text-xl font-semibold text-gray-900">
        {product.name}
      </h3>

      <p className="mb-4 text-sm text-gray-500">{product.description}</p>

      <div className="mb-4">
        <span className="text-2xl font-semibold">${product.price}</span>

        <span className="ml-1 text-sm text-gray-500">
          {product.period === "monthly"
            ? "/Mo"
            : product.period === "yearly"
              ? "/Year"
              : "/One-Time"}
        </span>
      </div>

      <ul className="mb-5 flex-1 space-y-2">
        {product.features?.map((feature, index) => (
          <li key={index} className="text-sm text-gray-500">
            <span className="mr-2 text-green-500">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <button
        onClick={() => onBuy(product)}
        className="w-full rounded-full bg-violet-600 py-3 text-white hover:bg-violet-700"
      >
        Buy Now
      </button>
    </div>
  );
};

export default Cards;

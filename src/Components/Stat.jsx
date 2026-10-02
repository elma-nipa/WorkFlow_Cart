const Stat = () => {
  return (
    <div className="stats shadow w-full rounded-none bg-linear-to-r from-violet-600 to-purple-600 text-white">
      <div className="stat place-items-center">
        <div className="stat-value text-4xl font-bold">50K+</div>
        <div className="stat-desc text-white/80 text-sm">Active Users</div>
      </div>

      <div className="stat place-items-center border-x border-white/30">
        <div className="stat-value text-4xl font-bold">200+</div>
        <div className="stat-desc text-white/80 text-sm">Premium Tools</div>
      </div>

      <div className="stat place-items-center">
        <div className="stat-value text-4xl font-bold">4.9</div>
        <div className="stat-desc text-white/80 text-sm">Rating</div>
      </div>
    </div>
  );
};

export default Stat;

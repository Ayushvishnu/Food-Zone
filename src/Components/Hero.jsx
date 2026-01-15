export default function Hero() {
  return (
    <section id="home"
      className="relative h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
          Delicious Food <br />
          Delivered <span className="text-red-500">Fresh</span>
        </h1>

        <p className="mt-4 text-gray-200 max-w-xl text-lg">
          Experience the best taste of fresh ingredients and authentic recipes,
          crafted with love just for you.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:justify-start justify-center">
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full text-lg transition">
            Order Now
          </button>

          <button className="border border-white text-white hover:bg-white hover:text-black px-8 py-3 rounded-full text-lg transition">
            View Menu
          </button>
        </div>
      </div>
    </section>
  );
}

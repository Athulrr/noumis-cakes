import React from "react";

const Hero = () => {
  return (
    <section className="bg-[#9CAF88] text-white min-h-screen flex flex-col items-center justify-center px-6">
      {/* Logo / Main Title */}
      <h1 className="text-5xl md:text-6xl font-bold mb-4 text-center">
        Welcome to <span className="text-yellow-100">Noumiis Cakés</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg md:text-xl max-w-2xl text-center mb-6">
        Handcrafted cakes, puddings & desserts baked with love for every
        occasion. Taste the sweetness of happiness!
      </p>

      {/* CTA Buttons */}
      <div className="flex gap-4 transition">
        <a
          href="#menu"
          className="bg-white text-[#9CAF88] px-6 py-3 rounded-2xl font-semibold shadow-md hover:bg-gray-100 transition"
        >
          View Menu
        </a>
        <a
  href="https://wa.me/918129546141?text=Hi%20I%20would%20like%20to%20order%20a%20cake%20"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-yellow-200 text-[#444444] px-6 py-3 rounded-2xl font-semibold shadow-md hover:bg-yellow-300 transition"
>
  Order Now
</a>

      </div>
    </section>
  );
};

export default Hero;

import React from "react";

const Owner = () => {
  return (
    <section className="bg-[#F9F6F2] text-gray-800 py-16 px-6 md:px-20">
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-[#9CAF88] mb-6 font-serif">
          A Word from the Baker
        </h2>

        {/* Short intro line */}
        <p className="text-lg text-gray-600 italic mb-10">
          “Every cake has a story, and every story deserves a cake.”
        </p>

        {/* Main message */}
        <div className="bg-white rounded-2xl shadow-md p-8 text-left leading-relaxed">
          <p className="mb-4">
            Hello dear friends,  
            I’m <span className="font-semibold text-[#9CAF88]">the baker and owner</span> behind this little corner of sweetness.  
            Baking has been my passion since childhood, and I believe that a good cake isn’t just about sugar and flour—it’s about love, warmth, and the joy of sharing.
          </p>

          <p className="mb-4">
            Every recipe on our menu is crafted with care, using quality ingredients and a touch of creativity. Whether it’s a simple sponge cake or a rich creamy dessert, my goal is to make something that brings a smile to your face.
          </p>

          <p className="mb-4">
            Thank you for supporting this journey and for letting me be a part of your celebrations. Your trust inspires me to keep baking with heart.  
          </p>

          {/* Signature */}
          <div className="mt-8 text-right">
            <p className="font-bold text-lg text-[#9CAF88]">— The Baker</p>
            <p className="text-sm text-gray-500">Owner & Creator</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Owner;

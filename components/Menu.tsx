'use client';
import React, { useState } from "react";
import menuData from "@/data/menu";
import Image from "next/image";
import MenuCategory from "./MenuCategory";

const Menu = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Flattened search across categories
  const allItems = Object.entries(menuData).flatMap(([category, items]) =>
    items.map((item) => ({ ...item, category }))
  );

  const filteredItems = searchQuery
    ? allItems.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <section id="menu" className="bg-[#F9F6F2] text-gray-800 py-16 px-6 md:px-20">
      
<h2 className="text-4xl font-extrabold text-center mb-16 text-[#9CAF88] font-serif flex flex-col items-center">
  <Image
    src="/icon.png"   // make sure menu.png is inside /public
    alt="Menu Icon"
    width={80}
    height={80}
    className="mb-4"
  />
  Our Menu
</h2>


      {/* Search Bar */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Search for a cake"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-1/2 p-3 rounded-xl border border-[#9CAF88]/40 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#9CAF88]"
        />
      </div>

      {/* If searching, show results */}
      {searchQuery ? (
        filteredItems.length > 0 ? (
          <div>
            <h3 className="text-xl font-semibold text-[#9CAF88] mb-6">
              Search Results
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item, i) => (
                <li
                  key={i}
                  className="flex justify-between items-center bg-white shadow-sm rounded-lg p-3 hover:shadow-md transition"
                >
                  <span>
                    {item.name}{" "}
                    <span className="text-sm text-gray-500">({item.category})</span>
                  </span>
                  <span className="font-semibold text-[#9CAF88]">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-center text-gray-500">No items found.</p>
        )
      ) : (
        // Otherwise, show full categories
        <>
          <MenuCategory title="1. Sponge Cakes" items={menuData.spongeCakes} />
          <MenuCategory title="2. Premium Cream Cakes" items={menuData.premiumCreamCakes} />
          <MenuCategory title="3. Cream Cakes" items={menuData.creamCakes} />
          <MenuCategory title="4. Puddings" items={menuData.puddings} />
          <MenuCategory title="5. Desserts" items={menuData.desserts} />
          <MenuCategory title="6. Tin Cakes" items={menuData.tinCakes} />
        </>
      )}
    </section>
  );
};

export default Menu;

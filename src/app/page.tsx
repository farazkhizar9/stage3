"use client";
import React from "react";

const tshirts = [
  { id: 1, name: "Classic White T-Shirt", price: "$25", img: "/r.jpeg" },
  { id: 2, name: "Black Polo T-Shirt", price: "$30", img: "/t.jpeg" },
  { id: 3, name: "Blue Graphic Tee", price: "$28", img: "/y.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-red-200 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-red-700 mb-8">
        Welcome to T-Shirt Store
      </h1>

      {/* T-Shirt Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {tshirts.map((shirt) => (
          <div
            key={shirt.id}
            className="bg-red-200 rounded-xl shadow-md p-4 text-center"
          >
            <img
              src={shirt.img}
              alt={shirt.name}
              className="w-40 h-40 mx-auto mb-4 rounded"
            />
            <h2 className="text-lg font-semibold">{shirt.name}</h2>
            <p className="text-red-600">{shirt.price}</p>
            <button className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;

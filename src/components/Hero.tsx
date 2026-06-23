import React from "react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-blue-600 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          High-Quality Auto Parts for Every Ride
        </h1>
        <p className="text-xl sm:text-2xl mb-10 max-w-3xl mx-auto text-blue-100">
          Find the perfect components to keep your vehicle running smoothly. 
          Reliable, durable, and delivered fast to your door.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/parts"
            className="bg-white text-blue-600 px-8 py-3 rounded-md font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Shop Parts
          </Link>
          <Link
            href="/about"
            className="bg-blue-700 text-white px-8 py-3 rounded-md font-semibold text-lg hover:bg-blue-800 transition-colors border border-blue-500"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

import React from "react";

function Newsletter() {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-pink-500 py-16 text-center">
      <h2 className="text-2xl font-bold mb-4">Get Latest Updates Subscribe To Our Newsletter</h2>
      <div className="flex justify-center mt-6">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-2 rounded-l-lg w-72 text-black"
        />
        <button className="bg-black px-4 py-2 rounded-r-lg text-white">Subscribe</button>
      </div>
    </section>
  );
}

export default Newsletter;

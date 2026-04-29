"use client";

import React, { useState, useEffect } from "react";

const responseData = {
  page: 1,
  results: [
    {
      userId: 1,
      id: 1,
      title: "Worlds Colliding",
      body: "Project Sekai's 3rd World Link features Ichika, Haruka, Emu, and Kanade work together as it seems their SEKAI's have connected.",
      image: "/haruka.png",
    },
    {
      userId: 1,
      id: 2,
      title: "The Best Deck Continues",
      body: "With the Prague Regionals concluding, one deck stands above the rest even against the so-called 'Counter', the unstoppable Dragapult ex.",
      image: "/pult.jpg",
    },
    {
      userId: 1,
      id: 3,
      title: "Local Chef Stirs Up",
      body: "The newest character in Guilty Gear Strive's 5th season, Jam Kuradoberi, has the community excited for a fan favourite back in the select screen.",
      image: "/jam.jpg",
    },
  ],
};

export default function Home() {
  const [count, setCount] = useState(0);
  const [homeClicked, setHomeClicked] = useState(false);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`Nilai saat ini adalah ${count}, habis dibagi oleh 10!`);
    }
  }, [count]);

  useEffect(() => {
    if (homeClicked) {
      alert("This is Home bruh");
      setHomeClicked(false);
    }
  }, [homeClicked]);

  return (
    <div className="min-h-screen bg-gray-50 pb-10 text-black">
      <nav className="flex justify-between items-center bg-gray-900 text-white px-8 py-4 shadow-lg sticky top-0 z-50">
        <h1 className="text-xl font-bold tracking-wider">Malik Counter</h1>
        <ul className="flex space-x-6 font-medium">
          <li 
            onClick={() => setHomeClicked(true)} 
            className="hover:text-blue-400 cursor-pointer transition"
          >
            Home
          </li>
          <li>
            <a 
              href="https://www.instagram.com/malikprasetyo_/" 
              target="_blank" 
              className="hover:text-blue-400 cursor-pointer transition"
            >
              Profile
            </a>
          </li>
          <li>
            <a 
              href="https://www.instagram.com/malikprasetyo_/" 
              target="_blank" 
              className="hover:text-blue-400 cursor-pointer transition"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>

      <main className="max-w-6xl mx-auto mt-10 px-4 space-y-12">
        <section className="bg-white p-8 rounded-xl shadow-md border text-center max-w-sm mx-auto">
          <h2 className="text-2xl font-extrabold mb-6">Counter Demo</h2>
          <div className="text-5xl font-bold mb-8 text-gray-800">{count}</div>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setCount(count - 1)}
              className="bg-blue-300 hover:bg-blue-400 text-blue-900 font-bold w-12 h-12 rounded-lg flex items-center justify-center text-xl transition"
            >
              -
            </button>
            <button
              onClick={() => setCount(0)}
              className="bg-blue-300 hover:bg-blue-400 text-blue-900 font-bold px-6 h-12 rounded-lg transition"
            >
              Reset
            </button>
            <button
              onClick={() => setCount(count + 1)}
              className="bg-blue-300 hover:bg-blue-400 text-blue-900 font-bold w-12 h-12 rounded-lg flex items-center justify-center text-xl transition"
            >
              +
            </button>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">Daftar Artikel</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {responseData.results.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition overflow-hidden flex flex-col"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 capitalize line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm flex-grow line-clamp-4">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
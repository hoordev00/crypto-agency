import React, { useState } from "react";

const tabs = [
  "Cryptocurrencies",
  "Favorites",
  "Trending",
  "Top Gainers",
  "Top Losers",
];

const CryptoTabs = () => {
  const [activeTab, setActiveTab] = useState("Cryptocurrencies");

  return (
    <section className="bg-black text-white py-10 px-4 md:px-16">
      {/* Tab Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full font-medium border transition ${
              activeTab === tab
                ? "bg-yellow-400 text-black"
                : "border-gray-600 text-gray-300  hover:text-black"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
    </section>
  );
};

export default CryptoTabs;

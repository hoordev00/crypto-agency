import React from "react";
import { useSelector } from "react-redux";

const CryptoStatsSection = () => {
  const theme = useSelector((store) => store.theme);

  return (
    <section
      className={`section bg-black text-white py-10 px-4 md:px-16 text-center ${
        theme === "light" ? "bg-white text-black" : "bg-black text-white "
      }`}
    >
      <h2 className="text-2xl md:text-3xl font-bold mb-4">
        Today's Crypto Prices by Market Cap
      </h2>
      <p className="text-gray-300 max-w-3xl mx-auto mb-8">
        The worldwide cryptocurrency market capitalization today stands at an
        estimated <span className="">$4.1T</span>, seeing a{" "}
        <span className="text-green-400 font-semibold">1.51%</span> movement
        over the last 24 hours. The total cryptocurrency trading volume in the
        past day is roughly{" "}
        <span className="text-white font-semibold">$155B</span>. Bitcoin's
        market dominance is at about{" "}
        <span className="text-white font-semibold">57.8%</span>.
      </p>

      <div className=" flex flex-col md:flex-row justify-center gap-6 text-sm md:text-base">
        <div className=" hoor bg-[#1a1a1a] p-5 rounded-lg shadow-sm w-full md:w-64">
          <p className="text-gray-400">Market Cap</p>
          <p className="font-semibold text-white">$4,097,758,384,752</p>
          <p className="text-green-400 text-xs mt-1">+1.51%</p>
        </div>

        <div className="hoor bg-[#1a1a1a] p-5 rounded-lg shadow-sm w-full md:w-64">
          <p className="text-gray-400">Volume (24h)</p>
          <p className="font-semibold text-white">$154,724,618,652</p>
          <p className="text-blue-400 text-xs mt-1">47.1%</p>
        </div>

        <div className="hoor bg-[#1a1a1a] p-5 rounded-lg shadow-sm w-full md:w-64">
          <p className="text-gray-400">BTC Dominance</p>
          <p className="font-semibold text-white">57.8%</p>
        </div>
      </div>
    </section>
  );
};

export default CryptoStatsSection;

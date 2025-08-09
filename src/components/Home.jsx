import React from "react";
import { useSelector } from "react-redux";
import CoinCard from "./CoinCard";
import CoinList from "./CoinList";
import Fetching from "./Fetching";

const Home = ({ search, setSearch }) => {
  const coins = useSelector((store) => store.coins);
  const theme = useSelector((store) => store.theme);
  const isSearched = search.trim().length > 0;

  return (
    <div className="min-h-screen py-10 px-4 flex justify-center transition duration-300">
      <div
        className={`rounded-xl w-full max-w-6xl px-6 py-6 transition duration-300 ${
          theme === "dark"
            ? "bg-[#1e1e1e] text-red-50"
            : "bg-white text-black shadow-md"
        }`}
      >
        <div
          className={`grid grid-cols-6 text-sm font-semibold pb-3 ${
            theme === "dark"
              ? "text-gray-400 border-b border-gray-700"
              : "text-gray-600 border-b border-gray-300"
          }`}
        >
          <div className="text-left">Rank</div>
          <div className="col-span-2">Name</div>
          <div className="text-right">Price</div>
          <div className="text-right">24h Change</div>
          <div className="text-right">Market Cap</div>
        </div>

        {isSearched ? (
          <CoinList search={search} setSearch={setSearch} />
        ) : (
          coins.map((coin) => <CoinCard key={coin.id} coin={coin} />)
        )}
      </div>

      <Fetching />
    </div>
  );
};

export default Home;

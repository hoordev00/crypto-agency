import React from "react";
import { useSelector } from "react-redux";

const CoinCard = ({ coin }) => {
  const isPositive = coin.price_change_percentage_24h >= 0;
  const theme = useSelector((store) => store.theme);

  return (
    <div
      className={`grid grid-cols-6 items-center py-4 border-b rounded-md transition duration-200
        ${
          theme === "dark"
            ? "text-white border-gray-800 hover:bg-[#2b2b2b]"
            : "text-black border-gray-200 hover:bg-gray-100"
        }`}
    >
      <div className="text-sm font-semibold">#{coin.market_cap_rank}</div>

      <div className="col-span-2 flex items-center gap-3">
        <img
          src={coin.image}
          alt={coin.name}
          className="w-8 h-8 rounded-full"
        />
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium">{coin.name}</p>
          <span className="text-xs text-gray-400 uppercase">
            ({coin.symbol})
          </span>
        </div>
      </div>

      <div className="text-right text-sm font-medium">
        ${coin.current_price.toLocaleString()}
      </div>

      <div
        className={`text-right text-sm font-medium 
          ${isPositive ? "text-green-500" : "text-red-500"}`}
      >
        {coin.price_change_percentage_24h.toFixed(2)}%
      </div>

      <div className="text-right text-sm text-gray-500">
        ${coin.market_cap.toLocaleString()}
      </div>
    </div>
  );
};

export default CoinCard;

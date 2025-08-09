import React from "react";
import { useSelector } from "react-redux";
import CoinCard from "./CoinCard";

const CoinList = ({ search, setSearch }) => {
  const coins = useSelector((store) => store.coins) || [];
  const theme = useSelector((store) => store.theme);

  const filterCoins = coins.filter((coin) => {
    const searchLower = search.toLowerCase();
    return (
      coin.name.toLowerCase().includes(searchLower) ||
      coin.market_cap.toString().includes(searchLower)
    );
  });

  return (
    <div>
      {filterCoins.map((coin) => (
        <CoinCard key={coin.id} coin={coin} />
      ))}
    </div>
  );
};

export default CoinList;

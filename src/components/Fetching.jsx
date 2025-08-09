import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { coinsActions } from "../store/coinsSlice";

const Fetching = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1"
    )
      .then((res) => res.json())
      .then((items) => {
        dispatch(coinsActions.InitialCoins(items));
      });
  }, []);

  return <></>;
};

export default Fetching;

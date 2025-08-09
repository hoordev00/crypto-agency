import React, { useState } from "react";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import { useSelector } from "react-redux";
import { FaCog } from "react-icons/fa"; // Settings icon
import { SiElasticstack } from "react-icons/si";
import { IoOptionsOutline } from "react-icons/io5";

const Header = ({ search, setSearch }) => {
  const theme = useSelector((store) => store.theme);
  const [openSettings, setOpenSettings] = useState(false);

  const toggleSettings = () => setOpenSettings((prev) => !prev);

  return (
    <header
      className={`px-6 py-4 flex items-center justify-between sticky top-0 z-50 transition duration-300 ${
        theme === "dark"
          ? "bg-black text-white border-b border-gray-800"
          : "bg-white text-black border-b border-gray-200"
      }`}
    >
      <div className="flex items-center gap-2">
        <a href="/" aria-label="CoinStats Logo" className="flex items-center">
          <img
            src="/logo_website.svg"
            alt="CoinStats"
            width="28"
            height="28"
            className="h-7 w-auto"
          />
        </a>
      </div>

      <nav className="hidden md:flex gap-6 font-medium items-center">
        <a href="#portfolio" className="hover:text-yellow-400 transition">
          Portfolio
        </a>
        <a href="#tracker" className="hover:text-yellow-400 transition">
          Tracker
        </a>
        <a href="#swap" className="hover:text-yellow-400 transition">
          Swap
        </a>
        <a href="#crypto" className="hover:text-yellow-400 transition">
          Crypto Currencies
        </a>
      </nav>

      <div className="flex items-center gap-4 relative">
        <SearchBar search={search} setSearch={setSearch} />

        {/* Settings Button */}
        <button
          onClick={toggleSettings}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        >
          <FaCog size={18} />
        </button>

        {/* Settings Dropdown */}
        {openSettings && (
          <div
            className={`absolute right-0 top-12 w-48 rounded-md shadow-md p-4 z-50 transition duration-300 ${
              theme === "dark"
                ? "bg-[#1e1e1e] text-white"
                : "bg-white text-black"
            }`}
          >
            <div className="mb-3">
              <span className="block text-sm font-semibold mb-1"></span>
              <ThemeToggle />
            </div>
            <div>
              <span className=" text-sm font-semibold mb-1">Language</span>
              <select className="w-full text-sm px-2 py-1 rounded bg-gray-100 dark:bg-gray-800">
                <option>English</option>
                <option value="ur">اردو</option>
                <option value="fr">Françaissss</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

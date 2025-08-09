// import React, { useEffect, useState } from "react";
// import Header from "./components/Header";
// import Home from "./components/Home";
// import CryptoStatsSection from "./components/small/CryptoStatsSection";
// import CryptoTabs from "./components/small/CryptoTabs";
// import { useSelector } from "react-redux";
// // import CustomThemeToggle from "./components/CustomThemeToggle ";

// const App = () => {
//   const [search, setSearch] = useState("");
//   const theme = useSelector((state) => state.theme);

//   return (
//     <div
//       className={
//         theme === "dark" ? "bg-black text-red-400" : "bg-white text-black"
//       }
//     >
//       {/* <CustomThemeToggle /> */}
//       <Header search={search} setSearch={setSearch} />
//       <CryptoStatsSection />
//       <CryptoTabs />
//       <Home search={search} setSearch={setSearch} />
//     </div>
//   );
// };

// export default App;

// App.jsx
import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import CryptoStatsSection from "./components/small/CryptoStatsSection";
import CryptoTabs from "./components/small/CryptoTabs";

const App = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Header search={search} setSearch={setSearch} />
      <CryptoStatsSection />
      <CryptoTabs />
      <Home search={search} setSearch={setSearch} />
    </div>
  );
};

export default App;

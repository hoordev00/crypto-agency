// components/ThemeToggle.jsx
import { useDispatch, useSelector } from "react-redux";
import { FaMoon, FaSun } from "react-icons/fa";
import { themeActions } from "../store/themeSlice";

const ThemeToggle = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme);

  const hanldeClick = () => {
    dispatch(themeActions.setTheme());
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-gray-300 font-medium">Theme</span>
      <div
        onClick={hanldeClick}
        className={`w-[60px] h-[30px] flex items-center px-[2px] rounded-full cursor-pointer transition-colors duration-300
          ${theme === "dark" ? "bg-[#2a2a2a]" : "bg-gray-300"}`}
      >
        <div
          className={`w-[26px] h-[26px] rounded-full flex items-center justify-center shadow-md transform transition-all duration-300
            ${
              theme === "dark"
                ? "translate-x-[30px] bg-orange-400"
                : "translate-x-0 bg-yellow-400"
            }`}
        >
          {theme === "dark" ? (
            <FaMoon size={14} className="text-black" />
          ) : (
            <FaSun size={14} className="text-black" />
          )}
        </div>
      </div>
    </div>
  );
};
export default ThemeToggle;

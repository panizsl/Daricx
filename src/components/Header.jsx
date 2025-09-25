import React, { useState, useEffect, useRef } from "react";

// آیکون‌ها به صورت کامپوننت‌های داخلی برای استفاده آسان
const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-500"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const StarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-600"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const PortfolioIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-600"
  >
    <path d="M20 7h-9a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Z"></path>
    <path d="M11.5 5.5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h5"></path>
  </svg>
);

const ProfileIcon = () => (
  <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-600 dark:text-gray-400"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  </div>
);

// آیکون‌های جدید برای منوی پروفایل
const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);
const HeartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-blue-500"
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);
const DiamondIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-cyan-500"
  >
    <path d="M2.7 10.3a2.41 2.41 0 0 0-1.1 3.4 2.41 2.41 0 0 0 3.4 1.1L12 9.5l7 5.3a2.41 2.41 0 0 0 3.4-1.1 2.41 2.41 0 0 0-1.1-3.4L13.1 3.5a2.41 2.41 0 0 0-2.2 0L2.7 10.3z"></path>
  </svg>
);

const Header = () => {
  const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "System");
  const profileMenuRef = useRef(null);

  // اعمال تم در زمان بارگذاری و تغییر
  useEffect(() => {
    localStorage.setItem("theme", theme);
    if (
      theme === "Dark" ||
      (theme === "System" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // بستن منو با کلیک در خارج از آن
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileMenuRef]);

  return (
    <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center px-4 py-3">
        {/* بخش چپ: لوگو و منو */}
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center">
            <span className="text-2xl font-bold text-gray-800 dark:text-white">
              Darix
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#"
              className="text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500"
            >
              Cryptocurrencies
            </a>
            <a
              href="#"
              className="text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500"
            >
              Exchanges
            </a>
            <a
              href="#"
              className="text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500"
            >
              Community
            </a>
            <a
              href="#"
              className="text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500"
            >
              Products
            </a>
            <a
              href="#"
              className="text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500"
            >
              Learn
            </a>
          </nav>
        </div>

        {/* بخش راست: آیکون‌ها، جستجو و دکمه‌ها */}
        <div className="flex items-center gap-5">
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="#"
              className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500"
            >
              <PortfolioIcon />
              <span>Portfolio</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500"
            >
              <StarIcon />
              <span>Watchlist</span>
            </a>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon />
            </div>
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm border border-transparent focus:bg-white dark:focus:bg-black focus:border-gray-300 dark:focus:border-gray-600 focus:outline-none text-gray-900 dark:text-gray-200"
            />
          </div>
          <div
            className="flex items-center gap-3 relative"
            ref={profileMenuRef}
          >
            <button className="px-5 py-2 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
              Log In
            </button>
            <div onClick={() => setProfileMenuOpen((prev) => !prev)}>
              <ProfileIcon />
            </div>

            {/* منوی پروفایل */}
            {isProfileMenuOpen && (
              <div className="absolute top-full right-0 mt-3 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-2 z-20 text-sm">
                <div className="p-2">
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button className="w-full px-4 py-2 font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                      Log In
                    </button>
                    <button className="w-full px-4 py-2 font-semibold rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                      Sign Up
                    </button>
                  </div>
                  <a
                    href="#"
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-blue-600 dark:text-blue-400"
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <HeartIcon />
                      <span>Help us improve by taking our survey</span>
                    </div>
                    <ChevronRightIcon />
                  </a>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
                <div className="p-2 space-y-1">
                  <a
                    href="#"
                    className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white"
                  >
                    <span className="font-medium">Language</span>{" "}
                    <span className="text-gray-500 dark:text-gray-400">
                      English <ChevronRightIcon className="inline" />
                    </span>
                  </a>
                  <a
                    href="#"
                    className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white"
                  >
                    <span className="font-medium">Currency</span>{" "}
                    <span className="text-gray-500 dark:text-gray-400">
                      $ USD <ChevronRightIcon className="inline" />
                    </span>
                  </a>
                  <div className="flex justify-between items-center p-2 text-gray-800 dark:text-white">
                    <span className="font-medium">Theme</span>
                    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
                      <button
                        onClick={() => setTheme("Light")}
                        className={`px-2 py-1 rounded-md ${
                          theme === "Light" ? "bg-white dark:bg-gray-600" : ""
                        }`}
                      >
                        Light
                      </button>
                      <button
                        onClick={() => setTheme("Dark")}
                        className={`px-2 py-1 rounded-md ${
                          theme === "Dark" ? "bg-white dark:bg-gray-600" : ""
                        }`}
                      >
                        Dark
                      </button>
                      <button
                        onClick={() => setTheme("System")}
                        className={`px-2 py-1 rounded-md ${
                          theme === "System" ? "bg-white dark:bg-gray-600" : ""
                        }`}
                      >
                        System
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

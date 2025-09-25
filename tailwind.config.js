/** @type {import('tailwindcss').Config} */
module.exports = {
  // این خط حالت تاریک را بر اساس وجود کلاس 'dark' در تگ <html> فعال می‌کند
  darkMode: "class",

  // مطمئن شوید که این مسیرها فایل‌های پروژه شما را پوشش می‌دهند
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

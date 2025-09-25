import React, { useEffect, useState } from "react";

// کامپوننت نمودار جرقه‌ای از فایل CoinList برای یکپارچگی
const SimplifiedSparkline = ({ data, color, width, height }) => {
  if (!data || data.length < 2) return null;
  const maxVal = Math.max(...data);
  const minVal = Math.min(...data);
  const range = maxVal === minVal ? 1 : maxVal - minVal;

  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((d - minVal) / range) * height;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="mt-2"
    >
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
};

// کامپوننت گیج برای Fear & Greed
const FearGreedGauge = ({ value = 50 }) => {
  const getRotation = (v) => -90 + (v / 100) * 180;
  const rotation = getRotation(value);

  return (
    <div className="relative w-32 h-16 mx-auto mt-2 mb-1">
      <div className="absolute inset-0 overflow-hidden rounded-t-full">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-400 to-green-500"></div>
      </div>
      <div className="absolute inset-0 flex justify-center items-end">
        <div
          className="w-1 h-12 bg-gray-800 dark:bg-gray-200 rounded-t-full origin-bottom"
          style={{ transform: `rotate(${rotation}deg)` }}
        ></div>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white dark:bg-gray-800 rounded-full border-2 border-gray-800 dark:border-gray-200"></div>
    </div>
  );
};

const TopStats = () => {
  const [marketCap, setMarketCap] = useState(null);
  const [marketCapChart, setMarketCapChart] = useState([]);
  // ... سایر state ها و fetch ها مثل قبل باقی می‌مانند
  // ... (کدهای fetch دیتا بدون تغییر باقی می‌مانند)
  useEffect(() => {
    fetch("https://api.coingecko.com/api/v3/global")
      .then((res) => res.json())
      .then((json) => {
        setMarketCap(json.data.total_market_cap.usd);
      });

    fetch(
      "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7"
    )
      .then((res) => res.json())
      .then((json) => {
        setMarketCapChart(json.market_caps.map((d) => d[1]));
      });
  }, []);

  const formatNumber = (num) => {
    if (!num) return "-";
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    return `$${(num / 1e6).toFixed(2)}M`;
  };

  const ArrowIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 px-4 text-gray-900 dark:text-gray-100">
      {/* Market Cap */}
      <div className="bg-white  cursor-pointer hover:border-blue-600  dark:bg-gray-800/50 shadow-sm rounded-2xl p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-400 gap-1">
          Market Cap <ArrowIcon />
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <p className="text-lg font-bold">{formatNumber(marketCap)}</p>
          <p className="text-xs text-green-500 font-bold">- 2.46%</p>
        </div>
        <SimplifiedSparkline
          data={marketCapChart}
          color="#16c784"
          width={150}
          height={40}
        />
      </div>

      {/* CMC20 */}
      <div className="bg-white dark:bg-gray-800/50 shadow-sm rounded-2xl p-4 border cursor-pointer hover:border-blue-600 border-gray-200 dark:border-gray-700">
        <div className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-400 gap-1">
          CMC20 <ArrowIcon />
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <p className="text-lg font-bold">$258.25B</p>
          <p className="text-xs text-green-500 font-bold">- 2.57%</p>
        </div>
        <SimplifiedSparkline
          data={marketCapChart.slice().reverse()}
          color="#16c784"
          width={150}
          height={40}
        />
      </div>

      {/* Fear & Greed */}
      <div className=" cursor-pointer hover:border-blue-600 bg-white dark:bg-gray-800/50 shadow-sm rounded-2xl p-4 border border-gray-200 dark:border-gray-700 text-center">
        <div className="flex items-center justify-center text-xs font-semibold text-gray-500 dark:text-gray-400 gap-1">
          Fear & Greed <ArrowIcon />
        </div>
        <FearGreedGauge value={50} />
        <p className="text-lg font-bold">50</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">Neutral</p>
      </div>

      {/* Altcoin Season */}
      <div className="bg-white dark:bg-gray-800/50 shadow-sm  cursor-pointer hover:border-blue-600 rounded-2xl p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-400 gap-1">
          Altcoin Season <ArrowIcon />
        </div>
        <p className="text-lg font-bold mt-1">
          69 <span className="text-gray-400">/ 100</span>
        </p>
        <div className="flex justify-between text-xs mt-3">
          <span className="font-semibold">Bitcoin</span>
          <span className="font-semibold">Altcoin</span>
        </div>
        <div className="w-full h-2 bg-gradient-to-r from-orange-400 to-blue-400 rounded-full mt-1 relative">
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white dark:bg-gray-700 rounded-full border-2 border-gray-800 dark:border-gray-200"
            style={{ left: "69%" }}
          ></div>
        </div>
      </div>

      {/* Average Crypto RSI */}
      <div className="bg-white dark:bg-gray-800/50  cursor-pointer hover:border-blue-600 shadow-sm rounded-2xl p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-400 gap-1">
          Average Crypto RSI <ArrowIcon />
        </div>
        <p className="text-lg font-bold mt-1">
          61.41{" "}
          <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded font-semibold">
            Overbought
          </span>
        </p>
        <div className="flex justify-between text-xs mt-3">
          <span className="font-semibold">Oversold</span>
          <span className="font-semibold">Overbought</span>
        </div>
        <div className="w-full h-2 bg-gradient-to-r from-green-400 to-red-400 rounded-full mt-1 relative">
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white dark:bg-gray-700 rounded-full border-2 border-gray-800 dark:border-gray-200"
            style={{ left: "61.41%" }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TopStats;

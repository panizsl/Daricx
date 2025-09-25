import React from "react";

// آیکون‌ها به صورت کامپوننت‌های داخلی SVG برای رفع خطای import
const FaRegStar = () => (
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
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const HiMiniHashtag = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" y1="9" x2="20" y2="9"></line>
    <line x1="4" y1="15" x2="20" y2="15"></line>
    <line x1="10" y1="3" x2="8" y2="21"></line>
    <line x1="16" y1="3" x2="14" y2="21"></line>
  </svg>
);

// یک کامپوننت ساده Sparkline برای جایگزینی کتابخانه خارجی
const SimplifiedSparkline = ({ data, color, width, height }) => {
  if (!data || data.length < 2) return null;

  const maxVal = Math.max(...data);
  const minVal = Math.min(...data);
  const range = maxVal - minVal;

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
    >
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
};

const PriceChange = ({ value }) => {
  if (value === null || value === undefined)
    return <span className="text-xs text-gray-400">N/A</span>;
  const isPositive = value >= 0;
  return (
    <span
      className={`text-xs font-bold ${
        isPositive ? "text-green-500" : "text-red-500"
      }`}
    >
      {isPositive ? "▲" : "▼"} {Math.abs(value).toFixed(2)}%
    </span>
  );
};

const CoinList = ({ coins }) => (
  <div className="w-full px-2">
    <div className="border-t border-gray-200 dark:border-gray-700 mb-8" />

    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="border-b border-gray-200 dark:border-gray-700">
          <th className="w-10"></th>
          <th className="w-10 text-center">
            <div className="ml-1 text-gray-500 dark:text-gray-400">
              <HiMiniHashtag />
            </div>
          </th>
          <th className="w-52 text-xs font-bold text-gray-900 dark:text-gray-200">
            Name
          </th>
          <th className="w-24"></th>
          <th className="w-28 text-right text-xs font-bold text-gray-900 dark:text-gray-200">
            Price
          </th>
          <th className="w-24 text-right text-xs font-bold text-gray-900 dark:text-gray-200">
            1h %
          </th>
          <th className="w-24 text-right text-xs font-bold text-gray-900 dark:text-gray-200">
            24h %
          </th>
          <th className="w-24 text-right text-xs font-bold text-gray-900 dark:text-gray-200">
            7d %
          </th>
          <th className="w-36 text-right text-xs font-bold text-gray-900 dark:text-gray-200">
            Market Cap
          </th>
          <th className="w-36 text-right text-xs font-bold text-gray-900 dark:text-gray-200">
            Volume (24h)
          </th>
          <th className="w-40 text-right text-xs font-bold text-gray-900 dark:text-gray-200">
            Circulating Supply
          </th>
          <th className="w-40 text-center text-xs font-bold text-gray-900 dark:text-gray-200">
            Last 7 Days
          </th>
        </tr>
      </thead>

      <tbody>
        {coins.map((coin) => (
          <tr
            key={coin.id}
            className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer h-14"
          >
            <td className="pl-1">
              <button className="text-xs p-1 text-gray-400 hover:text-gray-800 dark:hover:text-white">
                <FaRegStar />
              </button>
            </td>
            <td className="text-sm font-medium text-gray-500 dark:text-gray-400 pl-2 pr-1">
              {coin.market_cap_rank}
            </td>
            <td>
              <div className="flex items-center space-x-1">
                <img
                  src={coin.image}
                  alt={coin.name}
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                  {coin.name}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-bold">
                  {coin.symbol?.toUpperCase()}
                </span>
              </div>
            </td>
            <td>
              <button className="ml-10 px-2 py-1 rounded-xl border border-blue-600 text-blue-600 dark:border-blue-500 dark:text-blue-500 text-xs font-bold hover:bg-blue-50 dark:hover:bg-blue-500/10">
                Buy
              </button>
            </td>
            <td className="text-right text-sm font-bold text-gray-900 dark:text-gray-100">
              ${coin.current_price?.toLocaleString()}
            </td>
            <td className="text-right">
              <PriceChange
                value={coin.price_change_percentage_1h_in_currency}
              />
            </td>
            <td className="text-right">
              <PriceChange
                value={coin.price_change_percentage_24h_in_currency}
              />
            </td>
            <td className="text-right">
              <PriceChange
                value={coin.price_change_percentage_7d_in_currency}
              />
            </td>
            <td className="text-right text-sm font-bold text-gray-900 dark:text-gray-100">
              ${coin.market_cap?.toLocaleString()}
            </td>
            <td className="text-right text-sm font-bold text-gray-900 dark:text-gray-100">
              ${coin.total_volume?.toLocaleString()}
            </td>
            <td className="text-right text-sm font-bold text-gray-900 dark:text-gray-100">
              {coin.circulating_supply?.toLocaleString()}{" "}
              {coin.symbol?.toUpperCase()}
            </td>
            <td className="text-right pr-4">
              {coin.sparkline_in_7d?.price?.length > 0 ? (
                <SimplifiedSparkline
                  data={coin.sparkline_in_7d.price}
                  width={100}
                  height={30}
                  color={
                    coin.price_change_percentage_7d_in_currency >= 0
                      ? "#16c784"
                      : "#ea3943"
                  }
                />
              ) : (
                <span className="text-xs text-gray-400">N/A</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default CoinList;

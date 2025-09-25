const API_BASE_URL = "https://api.coingecko.com/api/v3";

const apiFetch = async (endpoint) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`);
    if (!response.ok) throw new Error("Network response was not ok");
    return await response.json();
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};

// دریافت Top Coins با sparkline فعال
export const getTopCoins = async (page = 1, perPage = 100) => {
  const priceChangePercentage = "1h,24h,7d";
  const data = await apiFetch(
    `coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=${priceChangePercentage}`
  );

  return data.map((coin) => ({
    ...coin,
    sparkline_in_7d: coin.sparkline_in_7d || { price: [] },
    price_change_percentage_7d_in_currency:
      coin.price_change_percentage_7d_in_currency ?? 0,
  }));
};

export const getTrendingCoins = async () => {
  const response = await apiFetch("search/trending");
  return response.coins.map((item) => item.item);
};

// توابع دیگر می‌توانی مشابه بالا اضافه کنی
export const getMostVisitedCoins = async () => [];
export const getNewCoins = async () => [];
export const getGainersCoins = async () => [];
export const getRealWorldAssets = async () => [];

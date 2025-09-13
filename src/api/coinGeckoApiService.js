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

// **تغییر مهم**: این تابع اکنون شماره صفحه را به عنوان ورودی می‌پذیرد
export const getTopCoins = (page = 1, perPage = 100) => {
  const priceChangePercentage = "1h,24h,7d";
  return apiFetch(
    `coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=false&price_change_percentage=${priceChangePercentage}`
  );
};

// ... بقیه توابع بدون تغییر باقی می‌مانند
export const getTrendingCoins = async () => {
  const response = await apiFetch("search/trending");
  return response.coins.map((item) => item.item);
};

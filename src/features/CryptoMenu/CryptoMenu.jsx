import React, { useState, useEffect } from "react";
import CoinList from "./CoinList";
import Pagination from "./Pagination";
import * as api from "../../api/coinGeckoApiService";

import {
  Box,
  Tabs,
  Tab,
  Button,
  Typography,
  CircularProgress,
  Alert,
  Stack,
} from "@mui/material";
import TopStats from "../CryptoTable/TopState";

const TABS = {
  TOP: "Top",
  TRENDING: "Trending",
  MOST_VISITED: "Most Visited",
  NEW: "New",
  GAINERS: "Gainers",
  RWA: "Real-World Assets",
  MORE: "More",
};

const NETWORKS = ["BSC", "Solana", "Base", "Ethereum", "More"];

const CryptoMenu = () => {
  const [activeTab, setActiveTab] = useState(TABS.TOP);
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 20; // نمونه

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      window.scrollTo(0, 0);

      try {
        let data = [];

        switch (activeTab) {
          case TABS.TOP:
            data = await api.getTopCoins(currentPage, 100);
            break;
          case TABS.TRENDING:
            data = await api.getTrendingCoins();
            break;
          case TABS.MOST_VISITED:
            data = await api.getMostVisitedCoins();
            break;
          case TABS.NEW:
            data = await api.getNewCoins();
            break;
          case TABS.GAINERS:
            data = await api.getGainersCoins();
            break;
          case TABS.RWA:
            data = await api.getRealWorldAssets();
            break;
          default:
            data = [];
        }

        setCoins(data);
      } catch (err) {
        setError("Failed to fetch data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab, currentPage]);

  return (
    <Box maxWidth="1xl" mx="auto" my={6} fontFamily="sans-serif">
      <TopStats />

      {/* تب‌ها */}
      <Tabs
        value={activeTab}
        onChange={(e, val) => setActiveTab(val)}
        textColor="primary"
        indicatorColor="primary"
        sx={{ mb: 2 }}
      >
        {Object.values(TABS).map((tab) => (
          <Tab
            key={tab}
            value={tab}
            label={tab}
            sx={{ textTransform: "none", fontWeight: 600, fontSize: "1rem" }}
          />
        ))}
      </Tabs>

      {/* شبکه‌ها */}
      <Stack direction="row" spacing={2} mb={4}>
        {NETWORKS.map((network) => (
          <Button
            key={network}
            size="small"
            variant="text"
            sx={{
              fontWeight: 600,
              fontSize: "0.8rem",
              color: "text.secondary",
              "&:hover": { color: "primary.main" },
            }}
          >
            {network}
          </Button>
        ))}
      </Stack>

      {/* نمایش دیتا */}
      <Box>
        {loading && (
          <Box textAlign="center" py={10}>
            <CircularProgress />
            <Typography color="text.secondary" mt={2}>
              Loading...
            </Typography>
          </Box>
        )}

        {error && (
          <Box textAlign="center" py={10}>
            <Alert severity="error">{error}</Alert>
          </Box>
        )}

        {!loading && !error && (
          <>
            <CoinList coins={coins} />
            <Box mt={4} display="flex" justifyContent="center">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default CryptoMenu;

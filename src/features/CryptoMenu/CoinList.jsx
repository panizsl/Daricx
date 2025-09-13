import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  IconButton,
  Button,
  Divider,
  Paper,
} from "@mui/material";
import { FaRegStar } from "react-icons/fa";
import { HiMiniHashtag } from "react-icons/hi2";

const PriceChange = ({ value }) => {
  if (value === null || value === undefined) {
    return (
      <Typography variant="caption" color="text.secondary">
        N/A
      </Typography>
    );
  }
  const isPositive = value >= 0;
  return (
    <Typography
      variant="caption"
      fontWeight="bold"
      color={isPositive ? "success.main" : "error.main"}
    >
      {isPositive ? "▲" : "▼"} {Math.abs(value).toFixed(2)}%
    </Typography>
  );
};

const CoinList = ({ coins }) => {
  return (
    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 0,
        boxShadow: "none",
        width: "100%",
        px: 2, // فاصله از چپ و راست
      }}
    >
      {/* خط بالای منو */}
      <Divider />

      <Table sx={{ minWidth: "100%" }}>
        <TableHead>
          <TableRow sx={{ borderBottom: "1px solid #E5E7EB" }}>
            <TableCell padding="checkbox" width={40}></TableCell>
            <TableCell padding="checkbox" width={40}>
              <HiMiniHashtag size={14} />
            </TableCell>
            <TableCell width={200}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                Name
              </Typography>
            </TableCell>
            <TableCell width={90}></TableCell>
            <TableCell align="right" width={110}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                Price
              </Typography>
            </TableCell>
            <TableCell align="right" width={90}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                1h %
              </Typography>
            </TableCell>
            <TableCell align="right" width={90}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                24h %
              </Typography>
            </TableCell>
            <TableCell align="right" width={90}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                7d %
              </Typography>
            </TableCell>
            <TableCell align="right" width={140}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                Market Cap
              </Typography>
            </TableCell>
            <TableCell align="right" width={140}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                Volume (24h)
              </Typography>
            </TableCell>
            <TableCell align="right" width={160}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                Circulating Supply
              </Typography>
            </TableCell>
            {/* ستون جدید نمودار */}
            <TableCell align="center" width={160}>
              <Typography
                variant="caption"
                fontWeight="bold"
                color="text.primary"
              >
                Last 7 Days
              </Typography>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {coins.map((coin) => (
            <TableRow
              key={coin.id}
              hover
              sx={{
                cursor: "pointer",
                "&:hover": { backgroundColor: "#F9FAFB" },
                borderBottom: "1px solid #E5E7EB",
                height: 10, // ارتفاع کمتر
              }}
            >
              <TableCell padding="checkbox" sx={{ pl: 1 }}>
                <IconButton size="small" sx={{ fontSize: "0.7rem" }}>
                  <FaRegStar />
                </IconButton>
              </TableCell>
              <TableCell padding="checkbox">
                <Typography
                  sx={{
                    fontFamily:
                      'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
                    fontStyle: "normal",
                    fontWeight: 500,
                    fontSize: "14px",
                    lineHeight: "21px",
                    color: "rgb(88, 102, 126)",
                    ml: 2,
                    pr: 1, // یه کوچولو فاصله از سمت راست
                  }}
                >
                  {coin.market_cap_rank}
                </Typography>
              </TableCell>
              <TableCell>
                <Box display="flex" alignItems="center">
                  <img
                    src={coin.image}
                    alt={coin.name}
                    style={{
                      width: 25,
                      height: 25,
                      borderRadius: "50%",
                      marginRight: 5,
                    }}
                  />
                  <Typography
                    variant="body2"
                    fontWeight="bold"
                    color="text.primary"
                  >
                    {coin.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    fontWeight="bold"
                    sx={{ ml: 0.5 }}
                  >
                    {coin.symbol?.toUpperCase()}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Button
                  size="small"
                  variant="contained"
                  sx={{
                    textTransform: "none",
                    fontSize: "0.7rem",
                    fontWeight: "bold",
                    borderRadius: 4,
                    px: 0.5,
                  }}
                >
                  Buy
                </Button>
              </TableCell>
              <TableCell align="right">
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  color="text.primary"
                >
                  ${coin.current_price?.toLocaleString()}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <PriceChange
                  value={coin.price_change_percentage_1h_in_currency}
                />
              </TableCell>
              <TableCell align="right">
                <PriceChange
                  value={coin.price_change_percentage_24h_in_currency}
                />
              </TableCell>
              <TableCell align="right">
                <PriceChange
                  value={coin.price_change_percentage_7d_in_currency}
                />
              </TableCell>
              <TableCell align="right">
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  color="text.primary"
                >
                  ${coin.market_cap?.toLocaleString()}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  color="text.primary"
                >
                  ${coin.total_volume?.toLocaleString()}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  color="text.primary"
                >
                  {coin.circulating_supply?.toLocaleString()}{" "}
                  {coin.symbol?.toUpperCase()}
                </Typography>
              </TableCell>
              {/* ستون نمودار (فعلاً جای خالی یا تصویر تستی) */}
              <TableCell align="center">
                <img
                  src="https://www.coingecko.com/coins/1/sparkline" // فقط نمونه تست
                  alt="chart"
                  style={{ width: 100, height: 30 }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CoinList;

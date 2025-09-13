import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  LinearProgress,
} from "@mui/material";

// داده تستی برای نمودارهای خطی
const sampleData = [90, 80, 85, 70, 75, 60, 65, 72, 68, 75];

// 🎯 رسم نمودار خطی کوچک (sparkline)
const Sparkline = ({ data, stroke }) => {
  const width = 150;
  const height = 40;
  const max = Math.max(...data);
  const min = Math.min(...data);

  const points = data
    .map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((val - min) / (max - min)) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height}>
      <polyline fill="none" stroke={stroke} strokeWidth="2" points={points} />
    </svg>
  );
};

// 🎯 رسم Gauge ساده با SVG
const Gauge = ({ value }) => {
  const angle = (value / 100) * 180; // تبدیل درصد به زاویه
  const radius = 40;
  const centerX = 50;
  const centerY = 50;
  const pointerX =
    centerX + radius * Math.cos(Math.PI - (angle * Math.PI) / 180);
  const pointerY =
    centerY - radius * Math.sin(Math.PI - (angle * Math.PI) / 180);

  return (
    <svg width="120" height="70">
      {/* رنگ‌ها */}
      <path
        d="M10,50 A40,40 0 0,1 90,50"
        stroke="green"
        strokeWidth="8"
        fill="none"
      />
      <path
        d="M10,50 A40,40 0 0,1 50,10"
        stroke="orange"
        strokeWidth="8"
        fill="none"
      />
      <path
        d="M50,10 A40,40 0 0,1 90,50"
        stroke="red"
        strokeWidth="8"
        fill="none"
      />
      {/* pointer */}
      <line
        x1={centerX}
        y1={centerY}
        x2={pointerX}
        y2={pointerY}
        stroke="black"
        strokeWidth="3"
      />
    </svg>
  );
};

const TopStats = () => {
  return (
    <Box sx={{ flexGrow: 1, mb: 4, px: 2 }}>
      <Grid container spacing={2}>
        {/* Market Cap */}
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ p: 1, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="caption" color="text.secondary">
                Market Cap
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                $3.86T
              </Typography>
              <Typography variant="body2" sx={{ color: "red" }}>
                -0.29%
              </Typography>
              <Sparkline data={sampleData} stroke="red" />
            </CardContent>
          </Card>
        </Grid>

        {/* CMC20 */}
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ p: 1, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="caption" color="text.secondary">
                CMC20
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                $245.33
              </Typography>
              <Typography variant="body2" sx={{ color: "red" }}>
                -0.18%
              </Typography>
              <Sparkline data={sampleData} stroke="red" />
            </CardContent>
          </Card>
        </Grid>

        {/* Fear & Greed */}
        <Grid item xs={12} sm={6} md={2.4}>
          <Card
            sx={{ p: 1, borderRadius: 3, boxShadow: 3, textAlign: "center" }}
          >
            <CardContent>
              <Typography variant="caption" color="text.secondary">
                Fear & Greed
              </Typography>
              <Gauge value={44} />
              <Typography variant="h6" fontWeight="bold">
                44
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Neutral
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Altcoin Season */}
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ p: 1, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="caption" color="text.secondary">
                Altcoin Season
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                52 / 100
              </Typography>
              <Box display="flex" justifyContent="space-between">
                <Typography variant="caption">Bitcoin</Typography>
                <Typography variant="caption">Altcoin</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={52}
                sx={{
                  height: 8,
                  borderRadius: 5,
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: "#3b82f6",
                  },
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Average Crypto RSI */}
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ p: 1, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="caption" color="text.secondary">
                Average Crypto RSI
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                52.67
              </Typography>
              <Box display="flex" justifyContent="space-between">
                <Typography variant="caption">Oversold</Typography>
                <Typography variant="caption">Overbought</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={52.67}
                sx={{
                  height: 8,
                  borderRadius: 5,
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: "black",
                  },
                }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TopStats;

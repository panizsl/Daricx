import React from "react";
import Header from "./components/Header"; // <-- کامپوننت جدید رو وارد میکنیم
import CryptoMenu from "./features/CryptoMenu/CryptoMenu";
import { CssBaseline, Box } from '@mui/material'; // <-- برای استایل بهتر
import "./App.css";

function App() {
  return (
    <Box sx={{ backgroundColor: '#fbfbfd' }}> {/* رنگ پس زمینه کل سایت */}
      <CssBaseline />
      <Header />
      <main>
        {/* کامپوننت CryptoMenu که جدول و بقیه چیزها رو نمایش میده */}
        <CryptoMenu />
      </main>
    </Box>
  );
}

export default App;
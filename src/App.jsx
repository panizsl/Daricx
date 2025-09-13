import React from "react";
import CryptoMenu from "./features/CryptoMenu/CryptoMenu";
import "./App.css"; // فایل استایل اصلی

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Daricx</h1>
      </header>
      <main>
        <CryptoMenu />
      </main>
    </div>
  );
}

export default App;

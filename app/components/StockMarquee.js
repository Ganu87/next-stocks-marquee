"use client";

import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

const StockMarquee = () => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    let socket;

    // ✅ 1. Initial API Call
    const fetchInitialData = async () => {
      const res = await fetch("/api/stocks");
      const data = await res.json();
      setStocks(data);
    };

    // ✅ 2. WebSocket (Partial Updates)
    const connectWebSocket = () => {
      socket = new WebSocket("ws://localhost:8080");

      socket.onmessage = (event) => {
        const updates = JSON.parse(event.data);

        // 🔥 MERGE LOGIC (IMPORTANT)
        setStocks((prevStocks) =>
          prevStocks.map((stock) => {
            const updated = updates.find(
              (u) => u.symbol === stock.symbol
            );

            return updated
              ? { ...stock, ...updated }
              : stock;
          })
        );
      };

      socket.onerror = (err) => {
        console.error("WebSocket error:", err);
      };

      socket.onclose = () => {
        console.log("Reconnecting...");
        setTimeout(connectWebSocket, 3000);
      };
    };

    fetchInitialData();
    connectWebSocket();

    return () => {
      if (socket) socket.close();
    };
  }, []);

  return (
    <div style={{ background: "#111", color: "#fff", padding: "10px 0" }}>
      <Marquee speed={60} gradient={false}>
        {stocks.map((stock, index) => (
          <div
            key={stock.symbol}
            style={{
              marginRight: "50px",
              display: "flex",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <span style={{ fontWeight: "bold" }}>{stock.symbol}</span>

            <span>₹{stock.price}</span>

            <span
              style={{
                color: stock.change >= 0 ? "lime" : "red",
                fontWeight: "bold",
              }}
            >
              {stock.change >= 0 ? "+" : ""}
              {stock.change}
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default StockMarquee;
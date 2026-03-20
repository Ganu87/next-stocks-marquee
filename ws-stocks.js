const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

let stocks = [
  { symbol: "RELIANCE", price: 2850 },
  { symbol: "TCS", price: 3900 },
  { symbol: "INFY", price: 1450 },
  { symbol: "HDFCBANK", price: 1600 },
  { symbol: "ICICIBANK", price: 950 },
];

// 🔥 update only few random stocks
const getPartialUpdates = () => {
  const updates = [];

  // randomly pick 2 stocks to update
  for (let i = 0; i < 2; i++) {
    const index = Math.floor(Math.random() * stocks.length);
    const stock = stocks[index];

    const change = (Math.random() * 20 - 10).toFixed(2);
    const newPrice = (stock.price + parseFloat(change)).toFixed(2);

    // update in memory
    stock.price = parseFloat(newPrice);

    updates.push({
      symbol: stock.symbol,
      price: stock.price,
      change: parseFloat(change),
    });
  }

  return updates; // ⚡ only partial data
};

wss.on("connection", (ws) => {
  console.log("Client connected");

  const interval = setInterval(() => {
    const partialData = getPartialUpdates();
    ws.send(JSON.stringify(partialData));
  }, 2000);

  ws.on("close", () => {
    clearInterval(interval);
    console.log("Client disconnected");
  });
});

console.log("WebSocket running on ws://localhost:8080");
export async function GET() {
  const stocks = [
    { symbol: "RELIANCE", price: 2850, change: 0 },
    { symbol: "TCS", price: 3900, change: 0 },
    { symbol: "INFY", price: 1450, change: 0 },
    { symbol: "HDFCBANK", price: 1600, change: 0 },
    { symbol: "ICICIBANK", price: 950, change: 0 },
  ];

  return Response.json(stocks);
}
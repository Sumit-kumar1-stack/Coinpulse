import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function PortfolioChart({ holdings = [] }) {

  // Convert data for charts
  const lineData = holdings.map((item, index) => ({
    name: item.symbol,
    value: item.value,
    index
  }));

  const pieData = holdings.map((item) => ({
    name: item.symbol,
    value: item.value
  }));

  const COLORS = ["#22c55e", "#3b82f6", "#f97316", "#ef4444", "#a855f7"];

  if (!holdings.length) {
    return (
      <div style={{ padding: "20px", color: "#888" }}>
        No portfolio data to display charts
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        width: "100%",
        height: "350px",
        marginTop: "20px"
      }}
    >

      {/* 📈 LINE CHART (Portfolio Value Trend) */}
      <div style={{ width: "100%", height: "100%" }}>
        <h3 style={{ textAlign: "center" }}>Portfolio Value</h3>

        <ResponsiveContainer width="100%" height="90%">
          <LineChart data={lineData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#22c55e"
              strokeWidth={2}
            />

          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🥧 PIE CHART (Distribution) */}
      <div style={{ width: "100%", height: "100%" }}>
        <h3 style={{ textAlign: "center" }}>Asset Distribution</h3>

        <ResponsiveContainer width="100%" height="90%">
          <PieChart>

            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {pieData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />

          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default PortfolioChart;
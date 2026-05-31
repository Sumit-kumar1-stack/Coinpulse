import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import { useEffect, useState } from "react";
import { fetchHistorical } from "../services/cryptoApi";

function TrendPredictor({ coinId = "bitcoin" }) {

  const [data, setData] = useState([]);

  useEffect(() => {

    const load = async () => {

      const prices = await fetchHistorical(coinId, 90);

      const formatted = prices.map((p, i) => ({
        day: i,
        price: p[1]
      }));

      setData(formatted);
    };

    load();

  }, [coinId]);

  return (
    <div style={{ width: "100%", height: 350 }}>

      <h2>📊 Trend Forecast (90 Days)</h2>

      <ResponsiveContainer width="100%" height="100%">

        <AreaChart data={data}>

          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />

          <Area
            type="monotone"
            dataKey="price"
            stroke="#22c55e"
            fill="#22c55e33"
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}

export default TrendPredictor;
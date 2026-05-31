import {
  Line
} from "react-chartjs-2";

import {
  Chart as ChartJS,

  CategoryScale,

  LinearScale,

  PointElement,

  LineElement,

  Title,

  Tooltip,

  Legend

} from "chart.js";

ChartJS.register(

  CategoryScale,

  LinearScale,

  PointElement,

  LineElement,

  Title,

  Tooltip,

  Legend
);

function PriceChart({
  history
}) {

  const chartData = {

    labels:
      history.prices.map(
        (price) => {

          const date =
            new Date(price[0]);

          return (
            date.getMonth() + 1
          ) +
          "/" +
          date.getDate();
        }
      ),

    datasets: [

      {
        label:
          "Price (USD)",

        data:
          history.prices.map(
            (price) => price[1]
          ),

        borderColor:
          "#22c55e",

        backgroundColor:
          "#22c55e",
      },
    ],
  };

  return (
    <div
      style={{
        background: "white",

        padding: "20px",

        borderRadius: "10px",

        marginTop: "20px",
      }}
    >

      <Line data={chartData} />

    </div>
  );
}

export default PriceChart;
import { ResponsiveBar } from "@nivo/bar";

const data = [
  {
    month: "Jan",
    sales: 120,
  },
  {
    month: "Feb",
    sales: 180,
  },
  {
    month: "Mar",
    sales: 200,
  },
  {
    month: "Apr",
    sales: 220,
  },
  {
    month: "May",
    sales: 190,
  },
];

function SalesChart() {
  return (
    <div style={{ height: 400 }}>
      <ResponsiveBar
        data={data}
        keys={["sales"]}
        indexBy="month"
        margin={{
          top: 30,
          right: 30,
          bottom: 50,
          left: 60,
        }}
        padding={0.3}
        valueScale={{ type: "linear" }}
        indexScale={{
          type: "band",
          round: true,
        }}
        colors={["#1976d2"]}
        borderRadius={4}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: "Month",
          legendPosition: "middle",
          legendOffset: 35,
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: "Sales",
          legendPosition: "middle",
          legendOffset: -45,
        }}
        enableLabel={true}
      />
    </div>
  );
}

function App() {
  return (
    <div>
      <SalesChart />
    </div>
  );
}

export default App;

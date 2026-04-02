import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const colores = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#00c49f"];

function ChartView({ data }) {
  if (!data || data.length === 0) {
    return <p>No hay datos para mostrar en la grafica</p>;
  }

  return (
    <div style={{ width: "100%", height: 300, marginTop: "20px" }}>
      <h2>Cantidad por producto</h2>

      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="producto" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="cantidad">
            {data.map((entry, index) => (
              <Cell key={index} fill={colores[index % colores.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartView;
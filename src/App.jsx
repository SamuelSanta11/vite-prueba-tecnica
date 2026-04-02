import { useState, useEffect } from "react";
import FileUploader from "./components/FileUploader";
import ChartView from "./components/ChartView";
import Filters from "./components/Filters";
import DataTable from "./components/DataTable";

function App() {
  const [dataCSV, setDataCSV] = useState([]);
  const [dataFiltrada, setDataFiltrada] = useState([]);

  const [filtros, setFiltros] = useState({
    producto: "",
    categoria: "",
    cantidad: "",
    precioMin: "",
    precioMax: "",
  });

  // useEffect(() => {
  //   setDataFiltrada([
  //     { producto: "Laptop", cantidad: 10, precio: 1000, categoria: "Tech" },
  //     { producto: "Mouse", cantidad: 20, precio: 50, categoria: "Tech" },
  //   ]);
  // }, []);

  const handleDataCargada = (data) => {
    setDataCSV(data);
    setDataFiltrada(data);
  };

  const aplicarFiltros = () => {
    let resultado = [...dataCSV];

    resultado = resultado.filter((item) => {
      const productoMatch = filtros.producto
        ? item.producto?.toLowerCase().includes(filtros.producto.toLowerCase())
        : true;

      const categoriaMatch = filtros.categoria
        ? item.categoria?.toLowerCase().includes(filtros.categoria.toLowerCase())
        : true;

      const cantidadMatch = filtros.cantidad
        ? Number(item.cantidad) === Number(filtros.cantidad)
        : true;

      const precioMinMatch = filtros.precioMin
        ? Number(item.precio) >= Number(filtros.precioMin)
        : true;

      const precioMaxMatch = filtros.precioMax
        ? Number(item.precio) <= Number(filtros.precioMax)
        : true;

      return (
        productoMatch &&
        categoriaMatch &&
        cantidadMatch &&
        precioMinMatch &&
        precioMaxMatch
      );
    });

    setDataFiltrada(resultado);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Visualizador CSV</h1>

      <FileUploader onDataCargada={handleDataCargada} />

      <Filters
        filtros={filtros}
        setFiltros={setFiltros}
        aplicarFiltros={aplicarFiltros}
      />

      <ChartView data={dataFiltrada} />

      <DataTable data={dataFiltrada} />
    </div>
  );
}

export default App;
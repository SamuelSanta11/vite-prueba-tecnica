import Papa from "papaparse";

function FileUploader({ onDataCargada }) {
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            encoding: "UTF-8",
            complete: (results) => {
                const data = results.data;

                const dataLimpia = data.map((item) => ({
                    producto: item.Producto || item.producto,
                    categoria: item.Categoria || item.categoria,
                    cantidad: Number(item.Cantidad || item.cantidad),
                    precio: Number(item.Precio || item.precio),
                }));

                onDataCargada(dataLimpia);
            },
            error: () => {
                alert("Error al procesar el archivo");
            },
        });
    };

    return (
        <div>
            <input type="file" accept=".csv" onChange={handleFileChange} />
        </div>
    );
}

export default FileUploader;
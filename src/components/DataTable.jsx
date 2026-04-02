function DataTable ({ data}) {
    if ( !data || data.length === 0) {
        return <p>No hay datos para mostar en la tabla</p>;
    }

    return ( 
        <div style={{ marginTop: "20px"}}>
            <h2>Tabla de datos</h2>

            <table border="1" cellPadding="5" style={{ width: "100%"}}>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Categoria</th>
                        <th>Cantidad</th>
                        <th>Precio</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            <td>{item.producto}</td>
                            <td>{item.categoria}</td>
                            <td>{item.cantidad}</td>
                            <td>{item.precio}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        
    )
}
 

export default DataTable;
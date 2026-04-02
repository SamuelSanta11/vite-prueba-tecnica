function Filters( { filtros, setFiltroso, aplicarFiltros }) {
    const handledChange = (e) => {
        const { name, value } = e.target;
        setFiltroso((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return (
        <div style={{ marginTop: "20px"}}>
            <h2>Filtrar</h2>

            <input
                type = "text"
                name = "producto"
                placeholder = "Buscar producto"
                value = {filtros.producto}
                onChange = {handledChange}
            />

            <input
                type = "text"
                name = "categoria"
                placeholder = "categoria"
                value = {filtros.categoria}
                onChange = {handledChange}
            />

            <input 
                type="number"
                name="cantidad"
                placeholder="cantidad"
                value={filtros.cantidad}
                onChange={handledChange}
            />

            <input
                type="number"
                name="precioMin"
                placeholder="precio minimo"
                value={filtros.precioMin}
                onChange={handledChange}
            />

            <input
                type="number"
                name="precioMax"
                placeholder="precio maximo"
                value={filtros.precioMin}
                onChange={handledChange}
            />

            <button onClick = {aplicarFiltros}>Aplicar Filtros</button>

        </div>
    );
}

export default Filters;
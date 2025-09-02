


const Map = () => {

    const productos = [
        {id:1, nombre: "Pc Gamer", precio: 1000000},
        {id:2, nombre: "Teclado Gamer", precio: 150000},
        {id:3, nombre: "Mouse Gamer", precio: 80000},
        {id:4, nombre: "Silla Gamer", precio: 350000},
    ]


  return (
    <div>
        <h2>Productos Gamer:</h2>
        <ul>
            {productos.map((producto)=>(
                <li key={producto.id}>
                    <h3>{producto.nombre}</h3>
                    <p>{producto.precio}</p>
                </li>
            ))}
        </ul>

    </div>
  )
}

export default Map
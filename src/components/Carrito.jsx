


function Carrito({carrito, vaciarCarrito, eliminarDelCarrito}){  


    return(

        <div>
            <h2>PRODUCTOS EN EL CARRITO</h2>
            {
                carrito.map((producto, indice)=>
                    <ul>
                        <li key={producto.id}>

                            <p>{producto.title}</p>
                            <p>{producto.price}</p>
                            <img src={producto.image} style={{width:"50px", height:"50px"}}/>
                            <button onClick={()=>eliminarDelCarrito(indice)}>Eliminar</button>                    
                        </li> 

                    </ul>
                                       
                )
            }
            <button onClick={vaciarCarrito}>VACIAR CARRITO</button>
        </div>

    )
}


export default Carrito
import { useState, useEffect } from "react"
import {Link} from 'react-router-dom'

function Productos({agregarCarrito}){

    const [productos, setProductos]= useState([])
    const [cargando, setCargando]= useState(true)
    const [error, setError]= useState(false)

    const URL = 'https://fakestoreapi.com/products';


     useEffect(() => {
        fetch(URL)
          .then((respuesta) => respuesta.json())
          .then((datos) => {
            setProductos(datos);
            setCargando(false);
          })
          .catch(()=>{
            setCargando(false);
            setError(true);                    
     });
      },[]);

    if(cargando){
        return <h2>CARGANDO...</h2>
    }
    if(error){
        return <h2>ERROR</h2>
    }
   
    

    return(
        <div>
            <h2>PRODUCTOS DISPONIBLES</h2>
            <ul>
                {
                productos.map(producto=>
            
                    <li key={producto.id}>

                        <p>{producto.title}</p>
                        <p>{producto.price}</p>
                        <img src={producto.image} style={{width:"50px", height:"50px"}}/>
                        <button onClick={()=>agregarCarrito(producto)}>Agregar</button>
                        <Link to={"/detalle/"+producto.id}>Detalle</Link>                    
                    </li>                    
                                       
                )
                }
            </ul>
                
            
        </div>

   


    )
}

export default Productos
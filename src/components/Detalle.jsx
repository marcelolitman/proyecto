//si llego: probar usar una variable comun en vez de variable de estado de usestate

import { useParams} from "react-router-dom"
import { useState, useEffect } from "react";

function Detalle(){

    const [producto, setProducto]= useState([]);
    const [cargando, setCargando]= useState(true);
    const [error, setError]= useState(false);

    const {id}=useParams();

    const URL = `https://fakestoreapi.com/products/${id}`;

    

    
   
    useEffect(() => {
    fetch(URL)
        .then((respuesta) => respuesta.json())
        .then((dato) => {
        setProducto(dato);
        setCargando(false);
        
        })
        .catch(()=>{
            setCargando(false);
            setError(true);
        }     

            );
    },[id]);

    if(cargando){
        return <h2>CARGANDO</h2>
    }
    if(error){
        return <h2>HUBO UN ERROR</h2>
    }
    
    return(
        <>
            
            <p>Nombre:{producto.title}</p>
            <p>Precio:{producto.price}</p>
            <img src={producto.image} style={{width:"50px", height:"50px"}}/>
            <p>Descripcion:  <br/>  {producto.description}</p>
            
        </>
        


    )
}

export default Detalle
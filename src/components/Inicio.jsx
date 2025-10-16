import Productos from './Productos'
import Carrito from './Carrito'
import { useState } from 'react'

function Inicio(){

    const [carrito, setCarrito]= useState([])

    function agregarCarrito(producto){
        setCarrito([...carrito, producto])
    }

    function vaciarCarrito(){
        setCarrito([])
    }
    function eliminarDelCarrito(indice){
        const arrayPivot=carrito.filter((x,y)=>y!=indice);
        setCarrito(arrayPivot);
    }

    return(
        <>
            <Productos agregarCarrito={agregarCarrito}/>
            <Carrito carrito={carrito} vaciarCarrito={vaciarCarrito} eliminarDelCarrito={eliminarDelCarrito} />
        </>
        
    )
}


export default Inicio
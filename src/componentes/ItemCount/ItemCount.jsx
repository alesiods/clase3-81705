
import { useState, useEffect } from 'react'

const ItemCount = ({stock}) => {

    const [contador, setContador] = useState(1)
    

    const incrementar = () =>{
        if(contador < stock){
            setContador(contador + 1)
        }
    }

    const decrementar = () => {
        if(contador > 5) {
            setContador(contador - 1)
        }
    }

    


 useEffect(()=>{
/* Aca adentro de la funcion colo lo que quiero que se ejecute comoo efecto secundario */
    document.title=`Contador: ${contador}`
    console.log("el componente se actualizó " + contador)
 },[contador])


  return (
    <div>
        <button onClick={incrementar}> + </button>
        <p> {contador} </p>
        <button onClick={decrementar}> - </button>

    </div>
  )
}

export default ItemCount
import React from 'react'

const Promesas = () => {

    /* //programacion sincronica
    console.log("Tarea 1")
    console.log("Tarea 2")

    //programacion asincronica

    setTimeout(()=>{
        console.log("Tarea A")
    }, 3000)

    setTimeout(()=>{
        console.log("Tarea B")
    }, 1500)
 */

    //Promesas

    const falsasPromesas = (estado) => {
        return new Promise((resolve, reject)=>{
            if(estado){
                resolve("Promesa Cumplida, me llegó la play")
            } else{
                reject("Promesa rechazada, me llegó carbón")
            }
        })
    }

    console.log(falsasPromesas(true))

    falsasPromesas(true)
        .then((respuesta)=> {
            console.log("SISI SE CUMPLIÓ " + respuesta)
        })
        .catch((error)=>{
            console.log(error)
        })
        .finally(()=>console.log("PROCESO TERMINADO"))


  return (
    <div>Promesas</div>
  )
}

export default Promesas
import { useFetch } from "../hooks/useFetch"
import { useEffect } from "react"

export const FetchApp = () => {
    const url = 'https://jsonplaceholder.typicode.com/users'

    const {data, isLoading, error, fetchData} = useFetch(url)


    //LO DECLARAMOS AL BODY PARA ENVIAR CON EL METODO POST - AL CREAR USUARIO
    const body = {
    title: 'foo',
    body: 'bar',
    userId: 1,
  }


  
    //METODO POST - CREAR USUARIO
    // useEffect(() => {
    //     fetchData(url, 'POST', body)
    // },[])

    //METODO DELETE - AGREGAR AL FINAL DE URL DESPUES DE USERS /1 PARA ELIMINAR EL USUARIO CON ID 1
    //BORRAR
    //   useEffect(() => {
    //     fetchData(url, 'DELETE')
    // },[])

    //METODO PUT - AGREGAR AL FINAL DE URL DESPUES DE USERS /1 PARA ACTUALIZAR EL USUARIO CON ID 1
    //ACTUALIZAR
    //  useEffect(() => {
    //     fetchData(url, 'PUT', body)
    // },[])



    //METODO GET
    useEffect(() => {
      fetchData(url, 'GET')
    }, [])
    

  return (
    <>
        <h2>Lista de Usuarios:</h2>
        {isLoading 
            ? <h4>Cargando...</h4>
            : error
                ? <h4>Ha ocurrido un error: {error}</h4>
                : 
                <table className="table">
        
                    <thead>
                        <tr>
                        <th scope="col">#</th>
                        <th scope="col">Name</th>
                        <th scope="col">Email</th>
                        <th scope="col">Website</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map(user => {
                                return (
                            <tr key={user.id}>
                            <th scope="row">{user.id}</th>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.website}</td>
                            </tr>
                                )
          
                            })
                        }
                    </tbody>
                </table>
        }
    </>
  )
}

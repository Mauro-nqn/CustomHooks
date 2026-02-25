import { useState, useEffect } from "react";


export const useFetch = (url) => {
    const [state, setState] = useState({
        data: null,
        isLoading: true,
        errors: null
    })

   const {data, isLoading, errors} = state;
 

    const fetchData = async (url, method, bodyData = null) => {
        if(!url) return;
        try{
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json; charset=UTF-8',
            },
            body: method== 'GET' || method =='DELETE' ? null : JSON.stringify(bodyData)
        }

        const res = await fetch(url, options);
        const data = await res.json();
        console.log(data)
        setState ({
        data,
        isLoading: false,
        errors: null
    })

        } catch (error) {
            setState({
                data: null,
                isLoading: false,
                errors: 'No se pudo cargar la información'
            })
      
    }
  
  }

//   useEffect(() => {
//     fetchData()
//   }, [url])
  
  return {
    data,
    isLoading,
    errors, 
    fetchData
  }
}

import axios from "axios";
import { useEffect, useState } from "react"
import type { Becario } from "../types/becario";

interface useBecariosReturn {
    becarios: Becario[] | []
    error: boolean
}

const useBecarios = (url: string): useBecariosReturn  => {
    const [becarios, setBecarios] = useState<Becario[] | []>([]);
    const [error, setError] = useState<boolean>(false);

    const getBecarios = async (api: string) => {
        try {
            const res = await axios.get(api, {
                method: "GET"
            })
            const isArray = Array.isArray(res.data.results);
            console.log(res.data.results);
            
            if(res && res.data && isArray) {
                setBecarios(res.data.results)
                setError(false)
            } else {
                throw Error;
            }
            
        } catch (error) {
            console.log(`Error: ${error}`);
            setBecarios([]);
            setError(true);
        }
    }

    useEffect(() => {
        getBecarios(url);
    },[url])

  return (
    {becarios, error}
  )
}

export default useBecarios
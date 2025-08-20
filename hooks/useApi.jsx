import React,{useState,useEffect} from "react";
import axios from "axios";
const useApi = (url) => {
    const [data, setData] = useState([]);
    const [error,setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            try{
                const res = await axios.get(url);
                const response = await res.json();
                setData(response);
            }catch (error) {
                console.log(error.message);
                setError(error.message);
            }finally {
                setLoading(false);
            }
        }
        getData();
        }, [url]);
        return {data,error,loading}
};
export default useApi;
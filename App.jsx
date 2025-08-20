import React,{useState } from "react"
import useApi from "./hooks/useApi";
import {toast} from "react-toastify";

const App = () =>{
  const { data, error, loading } = useApi('https://dummyjson.com/users/1');
  console.log(data, error, loading,'------------------data--------------');
  const [userId, setUserId] = useState(1);
  const handleNextUser = () => {
    setUserId(prevId => prevId + 1);
    toast.success("next button clicked");
    position: 'bottom-center'
    autoClose: '3000'

  };
  return (
    <h1 className="text-3xl font-bold underline">
      Hello world!
      <button onClick={handleNextUser}>Next User </button>
    </h1>
  )
}

export default App;
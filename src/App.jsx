import axios from "axios";
import React, { useState } from "react";

const App = () => {
  const [dataa,setDataa]=useState([])
  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list')
   setDataa(response.data)
   console.log(response.data)
  };
  return (
    <div>
      <button onClick={getData}>Get data</button>
      {dataa.map((e,idx)=>{
        return <h1 key={idx} >Hello {e.author}</h1>
      })}
    </div>
  );
};

export default App;

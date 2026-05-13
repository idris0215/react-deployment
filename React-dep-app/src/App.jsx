import React,{useEffect,useState} from 'react';
import axios from 'axios';

export default function App() {
  let [mydata,setMydata] = useState([]);
  
  useEffect(()=>{ 
    axios.get('http://localhost:4002/products')
    .then((response)=>{
      setMydata(response.data);
    })
    .catch((error)=>{
      console.log(error);
    })
  },[]) 
  return (
    <div>
      <h1>Let's learn about deployment</h1>
      {mydata.map((cv)=>{
        return(
          <div key={cv.id}>
            <h2>{cv.title}</h2>
            <p>{cv.body}</p>
          </div>
        )
      })}
    </div>
  )}


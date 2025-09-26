import { data, Route, Routes, useNavigate } from "react-router-dom"
import axios from "axios";
import { useState , useEffect} from "react";
import React from "react";



function LoginPage()
{ const navigate=useNavigate();

      const handlelogin=()=>{
        navigate("/home")
      }


    return<>
        <nav id="navbar" class="navbar"> Random Stores 
          <a href="./home">home </a>
        </nav>
     <div id="login">
      <h1>login page</h1>
      <label htmlFor="">username:  <input id="username " type="text" placeholder="username"/></label>
      <br />
      <label htmlFor="">password:  <input id="password" type="password" placeholder="password"/></label>
      <br/>
      <button onClick={handlelogin}>login</button>
    </div>
    </>
}



function Homepage(){

  const [products,setProducts]=React.useState([])

 useEffect(()=>{
  axios.get("http://127.0.0.1:8000/api/products/").then((response)=>setProducts(response.data)).catch((error)=>console.error(error));
 },[])
  return <div id="homepage">
    <h1>admin dashboard</h1>
    <h3>welcom to the admin dashboard !!</h3>
    <h2>add product</h2>
    <table>
      <thead>     
        <tr>
        <th>product name </th>
        <th>description</th>
        <th>price</th>
      </tr>
      </thead> 

      <tbody>
        
        {products.map(data=>(
          <tr key={data.id}>
            <td>{data.name}</td>
            <td>{data.description}</td>
            <td>{data.price}</td>
          </tr>
        ))}
      </tbody>  
    </table>
  </div>
}

function App_Nav(){
  return <Routes>
    <Route path="/" element={<LoginPage/>}></Route>
    <Route path="/home" element={<Homepage/>}></Route>
  </Routes>
}


function Ecom(){
  return App_Nav()
}
export {Ecom}
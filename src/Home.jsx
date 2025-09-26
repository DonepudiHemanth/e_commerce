import {useContext} from "react";
import { AuthContext } from "./services/context/AuthContext";


export function Home(){
    const {user,loggedIn,setUser, setLoggedIn}=useContext(AuthContext);
    return <>
    <h1>home page</h1>
    <h1>{user}</h1>
    <h1>{loggedIn}</h1>
    <button onClick={()=>{
        setUser("balu");
        setLoggedIn(true);
    }}>Login</button>
    <button onClick={()=>
        {setUser(null);
        setLoggedIn(false);}
    }>loggout</button>
    </>
}
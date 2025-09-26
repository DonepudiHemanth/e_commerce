import {createContext, useState} from "react"


export const AuthContext=createContext(null);

export function Authcontextprovider({children}){
    const [user,setUser]=useState(null);
    const [loggedIn,setLoggedIn]=useState(false);

    return <AuthContext.Provider value={{user,loggedIn,setUser}}>
        {children}
    </AuthContext.Provider>
}

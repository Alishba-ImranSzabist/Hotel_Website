import { createContext, useState } from "react";

export const UserContext = createContext()



export default function UserProvider({children}) {
    const [user,setUser] = useState(JSON.parse(localStorage.getItem('user')))


    const userLogin = (data)=>{
        localStorage.setItem('user',JSON.stringify(data))
        setUser(data)
    }

    const userLogout =()=>{
        localStorage.removeItem('user')
        setUser('')
    }
  return (
    <div>
        <UserContext.Provider value={{user,userLogin,userLogout}}>
            {children}
        </UserContext.Provider>
      
    </div>
  )
}

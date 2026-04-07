
"use client"
import { useEffect, useState } from "react";


type SFuser = {
Id: string
Name: string
Phone:string
 
}



export default function ListOfAccounts(){

    const [user, setUser] = useState<SFuser[]>([]);

    useEffect(() => {

        async function fetchSF(){

            const res = await fetch("./api/salesforce/users")
            const userData = await res.json();
            setUser(userData);
            console.log("USER DATA:", userData);
        }
         
        fetchSF();

       
     

    },[])


 return(
        <div>
        <ul>
       {user.map((u)=> (<li key={u.Id}>{u.Name}, {u.Phone}</li>))}

        </ul>

        </div>

        )
}
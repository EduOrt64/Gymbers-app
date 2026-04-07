import Navbar from "../components/navbar";
import LoginForm from "./components/loginform";



export default function LoginPage(){

  return (<>
 <Navbar isAuthenticated={false}/>

<LoginForm/>

</>)

}
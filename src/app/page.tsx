import Image from "next/image";
import { HomeHero } from "./components/homeHero";
import { ClassesBanner } from "./components/classesbanner";
import Navbar from "./components/navbar";

export default function Home() {
  return (<>
 <Navbar isAuthenticated={false}/>
  <HomeHero/>

<ClassesBanner></ClassesBanner>
</>)
}

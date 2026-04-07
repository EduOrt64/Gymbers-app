  
  import { Geist, Geist_Mono } from "next/font/google";

  import Navbar from "../../components/navbar";
  import { DashsideBar } from "./components/dashboardsidebar";

  type isAuthorized = {
  role: string;
};

  const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
  });

  const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
  });

  

  export default function DashboardLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="en" data-theme="business">    
      <head>
        <title>gymBers</title>
      </head>
      <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >   
        <header><Navbar isAuthenticated={true}/></header> 

        <div className="w-full h-screen flex flex-row">  
          <DashsideBar/>
          <div className="flex mt-5 mr-auto ml-auto">
          {children}
          </div>
          </div>  

        </body>
      </html>
    );
  }
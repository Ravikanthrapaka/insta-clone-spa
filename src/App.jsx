

//there are 3 components on react router dom
//routes,route.browser route

//routes --means path what should visible\
//route--which content is visible in route like url/abc

//browser router--what browser router will do it checks the router accordingly xhange the conetent here



import {Route,Routes} from "react-router-dom"
import Home from "./pages/Home";
import About from "./pages/About";
import Navbar from "./components/navbar";
import Error from "./pages/Error";
import Requests from "./pages/Requests";
import UserDetails from "./components/UserDetails";

import Post from "./pages/Post";


function App(){

  return(

    <>


    {/* <h1>{users[1].name}</h1> */}

    {/* <h1 className="text-4xl mt-24 text-center font-black text-green-600">Welcome to react</h1> */}
    
    <Navbar/>

    <Routes>

      <Route path="/" element={<Requests/>}  />
      <Route path="/About" element={<About/>}  />
      <Route path="/Requests" element={<Requests/>}  />
      <Route path="/:username" element={<UserDetails/>}  />
      <Route path="/post/:id" element={<Post/>}  />

      <Route path="*" element={<Error/>}  />


      

    </Routes>

    
    </>
  )
}




export default App;







import { Link } from "react-router-dom";



function Navbar(){

    return(

        <>
        
        {/* <h1 className="text-4xl text-center mt-24 font-black">This is Navbar!</h1> */}

        <div className=" border-b p-3 border-neutral-200">

            <div className="w-[900px] mx-auto flex items-center justify-between">
                {/* <a className="text-2xl font-black" href="/">React SPA.</a> */}

                <Link to={"/"} className="text-2xl font-bold">Instagram</Link>

                <div className="flex gap-3">
                {/* <a href="/about">About us</a>

                <a href=".contact/">Contact us</a> */}
                

                <Link  to={"/requests"}>Requests</Link>

                <Link  to={"/about"}>About</Link>
                {/* <Link to={"/Error"}>Random link</Link> */}
                
                </div>

            </div>

        </div>



        </>
    )
}


export default Navbar;
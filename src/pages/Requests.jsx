







import users from "../Users";
import UserCard from "../components/UserCard";




function Requests(){

    return(

        <>
        

        <div className="mx-auto w-[400px] mt-24">

        <h1 className="text-2xl   font-bold">Your Follow requests!</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum, sed.</p>
        
        {

            users.map(user=><UserCard img={user.image} name={user.username} prof={user.profession} username={user.username}/>)
        }
        
        </div>

        </>
    )
}


export default Requests;
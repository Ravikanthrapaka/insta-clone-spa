

import users from "../Users";


import Feed from "./Feed";
import { useParams } from "react-router-dom";



function UserDetails(){

    let {username}=useParams();
    let user=users.find(user=>user.username==username)


    return(

        <>
        {/* <h1 className="text-4xl text-center mt-24 font-black">This is User Detials Page!!</h1> */}


        <div className="mx-auto w-[600px] mt-24 mb-24 flex gap-5 items-center">
        <div className="w-1/4"><img className="h-[140px] w-[140px] rounded-full object-cover" src={user.image} alt="" /></div>        
            <div className="w-3/4">

                <h1 className="text-2xl font-bold">{user.name}</h1>
                <h1>{user.profession}</h1>
                <p>{user.desc}</p>

                <div className="flex gap-3 mt-2">
                    <div className="bg-neutral-200 px-3 py-1 rounded-md">{user.followers} Followers</div>
                    <div className="bg-neutral-200 px-3 py-1 rounded-md">{user.following} Following</div>

                </div>
            </div>
        
        </div>


        <div className="w-[800px] mx-auto ">
            <div className="flex gap-2 flex-wrap">

                {

                   user.posts.map(post=><Feed img={post.image} id={post.id}/>)
               }
            </div>
        

        </div>
        
        </>
    )
}


export default UserDetails;
import { Link } from "react-router-dom";


function Feed({img,id}){
    


    return(


        <>

        <Link to={`/Post/${id}`}>
            <img src={img} className="w-[260px] h-[260px] flex-grow object-cover" alt="" />

        </Link>
        </>
    )
}


export default Feed;
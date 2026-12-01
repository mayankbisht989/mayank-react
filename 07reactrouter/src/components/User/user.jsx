import React from "react";
import { useParams } from "react-router-dom";

function User(){
    const {userid}=useParams()
    return(
        <div className="text-center bg-pink-500 text-2xl m-1 p-2">User: {userid}</div>

    )
}
export default User
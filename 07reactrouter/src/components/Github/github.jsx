import React, { useEffect, useState } from "react";

function GitHub(){
    const [data,setdata]=useState([])

    useEffect(()=>{
        fetch('https://api.github.com/users/mayankbisht989')
        .then(Response=> Response.json())
        .then(data=>{
            console.log(data);
            setdata(data)
        })
    },[])
    return(
        <div className="text-center m-4 bg-purple-600 text-white p-4 text-3xl">Github followers: {data.followers}
        
        <img src={data.avatar_url} alt="git picture" width={300}/>
        </div>
    )
}
export default GitHub
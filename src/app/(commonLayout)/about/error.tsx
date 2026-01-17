"use client"

import { useEffect } from "react";

function AboutError({error, reset}:{
    error: Error &{digest?:string};
    reset:()=>void
}) {

    useEffect(()=>{
        // we can pass this error to a logger
        console.log(error)
    },[])
    return (
        <div>
            <h1>Something went Wrong:</h1>
            <button onClick={()=>reset}>Reset</button>
        </div>
    );
}

export default AboutError
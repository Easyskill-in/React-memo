import React, { memo } from 'react'
import { AiFillChrome } from "react-icons/ai";
const Greet = ({ username }) => {
    console.log("Greet....")
    return (
        <div>
            <h1>Hello from Greet {username} <AiFillChrome className='H' /></h1>
        </div>
    )
}

export default memo(Greet)

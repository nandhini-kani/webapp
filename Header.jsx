import React, { Fragment } from 'react'
import {Link} from "react-router-dom"
const Header=()=> {
  return (
    <Fragment>
        {/* logo */}
    <div className='flex justify-around items-center w-[100%] h-[90px] shadow-md'>
    <div>
       <div>logo</div>
    </div >
    {/* titel */}
    <div className='flex justify-center gap-4 items-center '>
       
       <link  to='./Home.jxs' className='flex justify-between'/>Home
        <link to='./Shop.jsx'  className='flex justify-between items-center'/>Shop
        <link to='./Contact.jsx'  className='flex justify-between items-center'/>Contact
       <link   to='./Card.jsx'className='flex justify-between'/>Card
         
    </div>
    {/* button */}
    <div className='flex justify-center items-center'>
           <button className='p-2 bg-red-400 rounded-md'>Sign up</button>
    </div>
       </div>
    </Fragment>
  )
}

export default Header
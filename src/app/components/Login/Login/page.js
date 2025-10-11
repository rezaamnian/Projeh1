'use client'

import React from 'react'
import './style.css';
import { useRouter } from 'next/navigation';

export default function login() {

const router=useRouter();

const handeltohome=()=>{
router.push('/')

}


  return (
    <div className='ln'>
      <div className='login1'>
        <div className='heeadersignup'>
             <h1 className='h1'>ورود</h1>
        </div>
        <form >
         <div className='loginbox'> 
          <label  className='labellogin'>شماره تلفن:</label>
          <input type="tel" className='inputlogin' />
         </div>
         
         <div className='loginbox'>
          <label className='labellogin'>رمز عبور:</label>
          <input type="text" className='inputlogin' />
         </div>
         
          
         <div className='bottonbox'>
          <button className='bottonlogin' onClick={handeltohome}>ورود</button>
         </div>
           
           <div className='forgetpasword'>
            <i className='forget'>رمز عبور را فراموش کرده اید؟</i>
         </div>
        </form>
      </div>
    </div>
  )
}

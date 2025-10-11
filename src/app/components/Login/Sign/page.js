'use client'
import React from 'react'
import './sign.css';
import { useRouter } from 'next/navigation';
export default function Sign() {

const router=useRouter();

const HendeltoHome=()=>{
router.push('/')

}

  return (
    <div className='sn'>
      <div className='signup1'>
        <div className='heeadersignup'>
             <h1 className='h1'>فرم ثبت نام</h1>
        </div>
        <form >
         <div className='signbox'> 
          <label  className='labelsign'>شماره تلفن:</label>
          <input type="tel" className='inputsign' />
         </div>
         
         <div className='signbox'>
          <label className='labelsign'>رمز عبور:</label>
          <input type="text" className='inputsign' />
         </div>
         
          <div className='checkbox'>
          
          <input type="checkbox" className='checkbox1' />
          <label className='labelcheckbox'>تایید اطلاعات</label>
         </div>
          
         <div className='bottonbox'>
          <button className='bottonsign' onClick={HendeltoHome}>ثبت نام </button>
         </div>

        </form>
      </div>
    </div>
  )
}

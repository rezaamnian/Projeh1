


import React from 'react'
import './style.css'
export default function Signup() {
  return (
    <div className='signup'>
    <form >
     <div className='inputbox'>
        <label htmlFor="name" className='labellogin'>نام</label>
        <input type="text" className='inputlogin'/>
     </div>
     
     <div className='inputbox'>
        <label htmlFor="name" className='labellogin'>نام خانوادگی</label>
        <input type="text" className='inputlogin'/>
     </div>

      <div className='inputbox'>
        <label htmlFor="name" className='labellogin'>شماره تلفن</label>
        <input type='tel' className='inputlogin'/>
     </div>

     <div className='inputbox'>
        <label htmlFor="name" className='labellogin'>رمز عبور</label>
        <input type='text' className='inputlogin'/>
     </div>
     
    < div className='inputbox'>
        <input type='checkbox' className='checkbox' />
        <label htmlFor="name" className='labelcheckbox'>تایید اطلاعات </label>
     </div>

      
    < div className='inputbox'>
        <button className='buttonsignup'>ثبت نام</button>
     </div>
    </form>


    </div>
  )
}

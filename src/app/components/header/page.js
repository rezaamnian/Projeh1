'use client'

import React, { useContext, useEffect, useState } from 'react'
import './style.css'
import {FaUser} from "react-icons/fa";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createdcontext } from '../context/page';
export default function Header({setitemsearch,itemsearch,setforgrop}) {
 const [displayvalue,setdisplayvalue]=useState('none');
const Router=useRouter();

const HandelToSignup=()=>{
  Router.push('/components/Login/Sign')
}



const HandelToLogin=()=>{
   Router.push('/components/Login/Login')
}

const HandelToHome =()=>{
Router.push('/')
}


const Gotoshopingcart=()=>{
Router.push('/components/ShopingCart')
}



   const [prodoct,setprodoct]=useState( 
        [
           {name:'ghablame1.png',title:'وسایل آشپزخانه',id:1},
            {name:'chob4.jpg',title:'ظروف چوبی',id:2},
            {name:'saat.jpg',title:'ساعت',id:3},
            {name:'barghy2.jpg',title:'وسایل برقی',id:4},
            {name: 'mojasame.jpg',title:'تندیس و مجسمه',id:5},
            {name:'loster1.jpg',title:'وسایل روشنایی',id:6},
            {name:'abzarchoby.jpg',title:'ابزار چوبی',id:7},
            {name:'piknik.jpg',title:'وسایل مسافرتی',id:8},
            {name:'parch.webp',title:'ظروف شیشه ای',id:9},
            {name:'goldan1.jpg',title:'سفال و گلدان',id:10}
          
        ]

)

const [right1,setright]=useState(-210);


const showmonolist=()=>{
 setright(0);

}

const haidemonolist=()=>{
 setright(-210);


}


const {cart,deleteitem,setcart,addtcart}=useContext(createdcontext);



  return (
        <div className='headermain'>
            <div className='container'>
                <div className='accontbox'>
                     <div className='account'>
                            <div className='log-in-up'>
                            <button className='sign-up' onClick={HandelToSignup}>ثبت نام </button>  
                            <button className='login'  onClick={HandelToLogin}>ورود</button>
                            </div>
                      <div className='profile'>
                       <i className="far  fa-user  profile-icon "  ></i>
                       <span className='labelprofile'>پروفایل</span>
                        
                        
                      </div>
                       
                     </div>
                  

                     <div className='shoping-cart' >
                            <div  className={cart.length> 100 ?'number-shopin-cart2' : 'number-shopin-cart1' }>
                             <span className='spane-number'>{cart.length}</span>
                                
                            </div>
                             <svg onClick={Gotoshopingcart} className='shoping-cart-icon' xmlns="http://www.w3.org/2000/svg" viewBox="0 -960  
                             960 960"  fill="#00f"><path d="M286.79-81Q257-81
                              236-102.21t-21-51Q215-183 
                             236.21-204t51-21Q317-225 338-203.79t21
                              51Q359-123 337.79-102t-51 21Zm400 0Q657-81 
                              636-102.21t-21-51Q615-183 636.21-204t51-21Q717-225
                               738-203.79t21 51Q759-123 737.79-102t-51 21ZM235-741l110 
                               228h288l125-228H235Zm-30-60h589.07q22.97 0 34.95 21 11.98 
                               21-.02 42L694-495q-11 19-28.56 30.5T627-453H324l-56
                             104h491v60H277q-42 0-60.5-28t.5-63l64-118-152-322H51v-60h117l37 
                             79Zm140 288h288-288Z"/></svg> 

                     </div>
                </div>
                
                <div className='logobox'>
                       <Link href='/'> <img src="/img/logo6.png" alt="not"  className='logo' onClick={HandelToHome}/></Link>  
                </div>


                <div className='searchbox'>
                        <form className='searchbar'>
                          <label htmlFor="searchbar" className='labelsearch'>جستجو</label>

                          <input type="text" id='searchbar' className='inputsearch' name='searchbar'
                            placeholder='محصول مورد نظر...'    
                            onChange={(j)=>{setitemsearch(j.target.value) 
                            }}
                            />
                           
                            <i className=' 	fa fa-search search-icon' ></i>
                        </form>
                        

                     
                </div>

                <div className='meno'>
                   <h2 className='icon-meno' onClick={showmonolist}>&#9776;</h2>
                </div>
            </div>


        <div className='monolost-pc'>
           <ul  className='ul-monolist'>
               
              <li className='item-ul'> 
                <Link href={'/'} className='link-item'>
                   <div >
                       <i className='fas fa-home home-icon'> </i>
                      <span >خانه</span> 
                  </div>
                </Link>
                 

              </li>

               <li className='item-ul'> 
                <Link href={''} className='link-item' >دسته بندی ها</Link>
                 <div className='ditailebox'>
                    {prodoct.map((j,i)=>(
                      <Link href={'/'} className='list-grop' key={i}  onClick={()=>{setforgrop(j.title)}}>{j.title}</Link>
                    ))

                    }
                  
                 </div>

              </li>

               <li className='item-ul'> 
                <Link href={''} className='link-item'>تخفیف ها</Link>
                 <div className='ditailebox'>
                   <Link href={''} className='list-grop' >تخفیف های این هفته</Link>
                   <Link href={''} className='list-grop' >حراجی</Link>
                 </div>

              </li>

               <li className='item-ul'> 
                <Link href={''} className='link-item'>درباره ما</Link>
                 <div className='ditailebox'>
                      <Link href={'/components/AboutArtyshop'} className='list-grop' >مشاهده توضیحات</Link>
                 </div>

              </li>

               <li className='item-ul'> 
                <Link href={''} className='link-item'>ارتباط با ما</Link>
                 <div className='ditailebox'>
                   <Link  href={'/'} className='list-grop'>تلگرام</Link>
                   <Link href={'/'}  className='list-grop'>واتساپ</Link>
                   <Link href={'/'} className='list-grop'>شماره تلفن :09187283259</Link>
                 </div>

              </li>
           </ul>


            
        </div>
         
          <div className='monolist-mobile' style={{right:`${right1}px`}}>
            <button onClick={haidemonolist}  className='buttotn-monolist-mobile'><i className=' 	fas fa-angle-right'></i></button>
                <ul className=' monolist-mobile-ul'>
                   <li className='item-ul'  onClick={HandelToHome}>
                            <span >خانه</span> 
                            <i className='fas fa-home home-icon1'> </i>
                   </li>

                   <li className='item-ul' ><span>دسته بندی ها </span> 
                    <ul className='grop-prodocts'>
                       {prodoct.map((item,i)=>(
                        <li  key={i}   onClick={()=>{setforgrop(item.title)}} >{item.title}</li>
                       )
                       )

                       }
                    </ul>
                   </li>
                   <li className='item-ul-1' > <span>تخفیف ها </span> 
                   <ul className='grop-prodocts1'>
                        <li >تخفیف های این هفته </li>
                         <li  >حراجی</li>

                       
                    </ul>
                   </li>
                    <li className='item-ul' ><Link href={'/components/AboutArtyshop'} className='ul-Links'>درباره ی ما</Link> </li>
                     <li className='item-ul-3' > <span>ارتباط با </span>
                        <ul className='grop-prodocts3'>
                        <li  >  <Link href={`https://t.me/Reza_98700`} 
                        target='_blank'  rel='nooperner noreferrer' className='ul-Links' >تلگرام</Link></li>
                         <li  ><Link href='https://wa.me/989187283259' 
                         target='_blank' rel='nooperner noreferrer'  className='ul-Links'>واتساپ</Link> </li>
                          <li>تماس :09187283259</li>

                       
                        </ul>
                     </li>
                     <li className='item-ul' >حساب کاربری من</li>
                       <li className='item-ul' >قوانین ومقررات</li>
                         <li className='item-ul' >حریم خصوصی کاربران</li>
                           <li className='item-ul' >اخبار</li>
                </ul>

                

          </div>

         
         <div>
          <form  className='searchbar-mobile'>
              <label htmlFor="search"> جستجو</label>
              <input type="text" id='search'  placeholder='محصول مورد نظر...'  className='inputsearch-mobile'
              
              />
                <i className=' 	fa fa-search search-icon-mobile' ></i>
          </form>
          
         </div>

        </div>

  )

}



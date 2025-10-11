"use client"

import React, { useEffect, useState } from 'react'
import './style.css'
export default function Categorization({setsearchgrop,searchgrop}) {

 

   const [prodoct,setprodoct]=useState( 
        [
           {name:'ghablame1.png',title:'وسایل آشپزخانه',id:1},
            {name:'chob4.jpg',title:'ظروف چوبی',id:2},
            {name:'saat.jpg',title:'ساعت',id:3},
            {name:'barghy2.jpg',title:'وسایل برقی',id:4},
            {name: 'mojasame.jpg',title:'وسایل دکوری',id:5},
            {name:'loster1.jpg',title:'وسایل روشنایی',id:6},
            {name:'abzarchoby.jpg',title:'ابزار چوبی',id:7},
            {name:'piknik.jpg',title:'وسایل مسافرتی',id:8},
            {name:'parch.webp',title:'ظروف شیشه ای',id:9},
            {name:'goldan1.jpg',title:'سفال و گلدان',id:10}
          
        ]

)




  return (
    <div className='div'>
      <h1 className='heder'>دسته بندی محصولات</h1>
       
       <div className='categorizitions'>
       
       {prodoct.map((part)=>(
        <div className='grop' key={part.id} onClick={()=>{setsearchgrop(part.title);
         
        }}>
          <img src={`/imggrop/${part.name}`} alt="not found"  className='imggrop'/><br />
           <span className='labelgrop'>{part.title}</span>
        </div>
       ))

       }

       


    </div>
    </div>
   
  )
}

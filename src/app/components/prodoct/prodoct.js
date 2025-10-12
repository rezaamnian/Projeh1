
'use client'

import React, { useActionState, useContext, useEffect, useState } from 'react'
import './style.css'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createdcontext } from '../context/page';
export default function Prodoct({itemsearch,setitemsearch,searchgrop,setsearchgrop}) {

    const [prodoct,setprodoct]=useState( 
             [
                {name:'baghche.jpg',title:'پایه گلدان چوبی چند طبقه' , availible:3,type:'چوب بلوط',
                 id:1,price:'670000',numberstar:5,ditailes:['وزن : 17 کیلوگرم','ارتفاع 1/5 متر' ,
                   'عرض : 105  سانتیمتر'],
                 grop:'ابزار چوبی',color:['تک رنگ'],
                },
                 {name:'cheragh10.jpg',title:'شمعدان سه تیکه',id:145692,price:'420000',
                   color:['کرمی','سفید','مشکی'],type:'سنگ مرمر',
                   numberstar:4,grop:'وسایل روشنایی', availible:15,
                   ditailes:['وزن : 4 کیلوگرم','ارتفاع 43 سانتیمتر',
                     'عرضه به صورت سه تیکه دو تیکه رومیزی و یک تکه آویز','']},
                 {name:'goldan.jpg',title:'گلدان چینی',id:3,price:'280000',color:['مشکی','سفید'], availible:14,type:'چینی',
                   numberstar:4,ditailes:['وزن : 1.3 کیلوگرم','ارتفاع 30سانتیمتر ','دارای زیره سنگی','قطر دهانه داخلی 10 سانیمتر',
                   'مناسب گل های زینتی و طبیعی'],
                   grop:'سفال و گلدان'},
                 {name:'koze.jpg',title:'آجیل خوری چینی',id:4,price:'540000', availible:8,type:'چینی',
                   numberstar:5,ditailes:['وزن : 1/1 کیلوگرم','دو تیکه پایه بلند و کوتاه همراه هم','مناسب آجیل خوری و شکلات خوری'
                     ,'ساخته شده از متریال درجه یک کارخانه با کیفیت عالی',
                   ],
                   
                   grop:'ظروف شیشه ای',color:['نقره ای','طلایی','مشکی']
                 },
                 {name: 'mojasame.jpg',title:'مجسمه فلزی مرغابی',id:5,price:'380000',type:'مس',
                   grop:'وسایل دکوری',color:['تک رنگ'], availible:4,
                   numberstar:5,ditailes:['وزن : 12 کیلوگرم']},
                 {name:'ayne.webp',title:'آینه دیواری طرح دار',id:6,price:'330000', grop:'وسایل دکوری', availible:23,type:'قاب پلاستیکی',
                   color:['سیاه ','قهوه ای'],
                   numberstar:4,ditailes:['وزن : 12 کیلوگرم']},
                 {name:'ghablame2.jpg',title:'سرویس سه تیکه قابلمه',id:7,price:'590000',type:'استیل',
                    grop:'وسایل آشپزخانه',color:['نقره ای'], availible:4,
                   numberstar:3,ditailes:['عرضه به صورت سه تیکه با هم']},
                 {name:'ghablame3.jpg',title:'سرویس شش تیکه قابلمه استیل',id:8,price:'1450000',type:'استیل',
                   grop:'وسایل آشپزخانه',color:['نقره ای'], availible:11,
                   numberstar:5,ditailes:['عرضه به صورت شش تیکه با هم ']},
                 {name:'tablo.jpg',title:'تابلو فرش ',id:98785,price:'2300000', availible:1,type:'ابریشم',
                   grop:'وسایل دکوری',color:['تک رنگ'],
                   numberstar:5,ditailes:['وزن : 12 کیلوگرم']},
                 {name:'mag1.webp',title:'ماگ سرامیگی در دار',id:10,price:'200000',type:'سرامیک',
                   grop:'ظروف شیشه ای',color:['سفید','نارنجی','سبز','قرمز','صورتی','زرد','کرمی'], availible:42,
                   numberstar:4,ditailes:['وزن : 12 کیلوگرم']},
                 {name:'piknik.jpg',title:'کپسول پیک نیک مناسب طبیعت گردی',id:11,price:'250000',type:'آهن',
                     grop:'وسایل مسافرتی',color:['تک رنگ'],color:['زرد','قرمز','آبی'], availible:34,
                   numberstar:3,ditailes:['وزن : 12 کیلوگرم']},
                 {name:'flask.webp',title:'فلاسک چای خوری پلاستیکی',id:1892, availible:64,type:'پلاستیک',
                   grop:'وسایل مسافرتی',color:['سیاه ','سفید','قهوه ای','آبی'],
                   price:'300000',numberstar:4,ditailes:['وزن : 12 کیلوگرم']},
     
                  {name:'zodpaz.jpg',title:'زود پز برقی  با قابلیت تنظیم زمان' , availible:9,type:'چدن',
                   grop:'وسایل برقی',color:['سفید ','سیاه'],
                   id:13,price:'870000',numberstar:5,ditailes:['وزن : 12 کیلوگرم']},
                 {name:'taghche.jpg',title:'تاقچه چوبی چند طبقه',id:14,price:'170000',numberstar:4,type:'چوب درخت بلوط',
                   grop:'ابزار چوبی',color:['کرمی','قهوه ای'], availible:14,
                   ditailes:['وزن : 12 کیلوگرم']},
       
                  {name:'shokolatkory.jpg',title:'شکلات خوری چینی' , availible:4,type:'چینی'
                   ,id:15,price:'370000',numberstar:3,grop:'ظروف شیشه ای',color:['تک رنگ'],
                   ditailes:['وزن : 12 کیلوگرم']},
                 {name:'saat10.jpg',title:'ساعت دیواری',id:1002,price:'520000',numberstar:5,type:'مس',
                   grop:'ساعت',color:['طلایی','سفید','سیاه'], availible:3,
                   ditailes:['وزن : 12 کیلوگرم']},
                 {name:'golann.jpg',title:'گلدان سفالی سنتی',id:35,price:'280000',numberstar:4,type:'خاک',
                   grop:'سفال و گلدان',color:['(خاکی)تک رنگ'], availible:45,
                   ditailes:['وزن : 12 کیلوگرم']},
                 {name:'piale.jpg',title:'استکان نلبکی شیشه ای',id:554,price:'440000',type:'شیشه',
                   grop:'ظروف شیشه ای',   availible:21,
                   numberstar:5,ditailes:['عرضه به صورت بسته 6 تایی  استکان و نعلبکی با هم'],
                   color:['تک رنگ']},
                 {name: 'hamzan.jpg',title:'همزن برقی',id:5685,price:'880000',numberstar:4, availible:17,type:'بدنه پلاستیکی',
                   grop:'وسایل برقی',color:['مشکی','سفید'],
                   ditailes:['وزن : 12 کیلوگرم']},
                 {name:'samavar.jpg',title:'سماور مسی  گازسوز',id:6879,price:'430000',numberstar:5, availible:4,type:'مس',
                   grop:'وسایل آشپزخانه',color:['طلایی','نقره ای'],
                   ditailes:['وزن : 12 کیلوگرم']},
                 {name:'saltanaty.jpg',title:'شراب خوری سلطنتی',id:117,price:'1290000',numberstar:3, availible:5,type:'مس',
                   grop:'وسایل دکوری',color:['(طلایی)تک رنگ'],
                   ditailes:['وزن : 12 کیلوگرم']},
                 {name:'shamdan.jpg',title:'شمعدان با پایه ی چینی',id:887,price:'450000',numberstar:4, availible:24,type:'پایه چینی',
                   ditailes:['وزن : 12 کیلوگرم'],grop:'وسایل دکوری',color:['طلایی','نقره ای','سفید']},
                 {name:'divarkob.webp',title:'دیوارکوب طرح گل',id:9,price:'300000',numberstar:4,type:'پلاستیک',
                   color:['(کرمی)تک رنگ'], availible:14,
                   ditailes:['وزن : 12 کیلوگرم'],grop:'وسایل دکوری'},
                 {name:'fenjan2.webp',title:'چای خوری سلطنتی طرح لیلی و مجنون',id:100,price:'2800000',numberstar:5,type:'چینی اصل',
                    availible:4,
                   ditailes:['سرویس کامل  قوری , قندان , اسکان نعلبکی همراه هم','دارای تنوع رنگ سفید و طلایی'],
                   grop:'ظروف شیشه ای' ,color:['طلایی','نقره ای']},
                 {name:'mag.jpg',title:'ماگ سرامیکی',id:1100,price:'150000',numberstar:4, availible:55,type:'سرامیکی',
                   ditailes:['وزن : 12 کیلوگرم'],grop:'ظروف شیشه ای',color:['سفید','نارنجی','سبز','قرمز','صورتی','زرد','کرمی']},
                 {name:'ghashogh1.webp',title:'سرویس 24 تیکه کارت قاشق و چنگال', 
                   ditailes:['پک کامل قاشق چنگال و کارت ','دارای هشت عدد کارد میوه خوری اره ای با دسته ی پلاستیکی',
                   'دارای شش عدد قاشق غذا خوری و دو عدد قاشق مربا خوری ','دارای رویه ی آبکاری شده'
                 ],color:['تک رنگ (نقره ای)'],availible:4,type:'استیل آبکاری شده',grop:'وسایل آشپزخانه',
                   id:15472,price:'1300000',numberstar:3},
     
                  {name:'chiny10.jpg',title:'شکلات خوری چینی زرنگار' ,id:189,price:'670000',numberstar:4,
                   ditailes:['وزن : 2.300 کیلوگرم','ارتفاع : 33  سانتیمتر',
                     ' دارای رویه و پایه ی زرنگار به صورت پرسی','مناسب آجیل خوری و شکلات خوری'],
                   color:['سفید'],type:'چینی',grop:'ظروف شیشه ای',
                   availible:17},
                 {name:'ghory.jpg',title:'قوری طرح مینیمال ',id:4442,price:'220000',numberstar:5,
                   ditailes:['وزن : 750 گرم','برای دم کردن انواع دمنوش ','نکته:  استفاده دور از حرارت آتش'],
                   color:['سفید','آبی','سبز','کرمی'],type:'پلاستیک فشرده',grop:'وسایل آشپزخانه',
                   availible:7
                 },
                
                
               
             ]
     
     )


const roter=useRouter();




const [page1,setpage1]=useState(1);
const [startnumber,setstartnumber]=useState(0);
const [stopnumber,setstopnumber]=useState(12);
const [rankpage,setrankpage]=useState(Math.ceil(prodoct.length/12))
const [showprodoct,setshowprodoct]=useState(prodoct);
const [showprodoct1,setshowprodoct1]=useState(showprodoct.slice(startnumber,stopnumber));



const movetoright=()=>{
  if(showprodoct.length>stopnumber){
    setstartnumber((j)=>j+12);
      setstopnumber((j)=>j+12);
      setpage1((j)=>j+1)

  }
 
}


const movetoleft=()=>{
   if(startnumber>0){
    setstartnumber((j)=>j-12);
      setstopnumber((j)=>j-12);
       setpage1((j)=>j-1)

  }
}



const Gotoditails=(item)=>{
roter.push(`/components/prodoct/${item}`)
}


const newprodoct=()=>{
  
  const w2=prodoct.length;
   const w1=prodoct.length-10;
    setstartnumber(0);
    setstopnumber(12);
     setpage1(1);
     
   setshowprodoct(prodoct.slice(w1,w2));
   console.log(showprodoct.length )
}

const expensive=()=>{
  setstartnumber(0);
    setstopnumber(12);
     setpage1(1);
      setshowprodoct(prodoct.filter((j)=>parseInt(j.price)>1000000 ));
}

const cheapest =()=>{
setstartnumber(0);
    setstopnumber(12);
     setpage1(1);
      setshowprodoct(prodoct.filter((j)=>parseInt(j.price)<200000 ));
}

useEffect(()=>{
  if(itemsearch){
    setstartnumber(0);
    setstopnumber(12);
    setpage1(1);
    setshowprodoct(prodoct.filter((j)=>j.title.includes(itemsearch)));
    
  }

  else{
    setshowprodoct(prodoct);
    
  }

}

,[itemsearch])

useEffect(()=>{
    
    setshowprodoct1(showprodoct.slice(startnumber,stopnumber));
    setrankpage(Math.ceil(showprodoct.length/12))
    
}

,[showprodoct,startnumber])



useEffect(()=>{
  console.log(searchgrop)
}

,[searchgrop])




useEffect(()=>{
  if(searchgrop){
    setstartnumber(0);
    setstopnumber(12);
    setpage1(1);
    setshowprodoct(prodoct.filter((j)=>j.grop.includes(searchgrop)));
    
  }

  else{
    setshowprodoct(prodoct);
    
  }

}

,[searchgrop])

useEffect(()=>{
    
    setshowprodoct1(showprodoct.slice(startnumber,stopnumber));
    setrankpage(Math.ceil(showprodoct.length/12))
}

,[showprodoct,startnumber])



const {cart,deleteitem,setcart,addtcart}=useContext(createdcontext);


const formatprice=(price)=>{
  return new Intl.NumberFormat('en').format(price);
}


const changeselector=(e)=>{
  if(e.target.value==="p1"){
   setshowprodoct(prodoct) 
  }
  if(e.target.value==="p2"){
    newprodoct()
  }

   if(e.target.value==="p4"){
    expensive()
    cheapest
  }
  
  if(e.target.value==="p5"){
    cheapest()
  }

}

  return (
    <div className='divprodoct' >
      <div className='hederprodoct' id='heder'>
       <h1 className='filterheder'>فیلتر ها</h1>
       <h1 className='prodoctheder'>نمایش محصولات</h1>
      </div>
    
    <div className='prodoctandfilter'>

   
    <div className='prodoct1'>
      <div className='prodoct'>
        
         {showprodoct1.map((item)=>(
           <div key={item.name} className='prodoct-item'  onClick={()=> Gotoditails(item.id)}>
          
        <img src={`/prodoct/${item.name}`} alt="not found" className='imgprodoct'  />
            <span className='titleprodoct'>{item.title}</span>
            
         <span className='priceprodoct'><span className='price'>قیمت:</span>{formatprice(parseInt(item.price))  + ' تومان'} </span>
         <button className='buttonprodoct' onClick={(e)=>{addtcart(item)
          e.stopPropagation()}
         }>خرید</button>
         
        </div>
      )

      )
      
      }

      <button className='button1'onClick={()=>{movetoleft()}} ><i className='fas fa-angle-left'></i></button>
      <button className='button2'  onClick={()=>{movetoright()}}><i className=' 	fas fa-angle-right'></i></button>

    </div>

     

      <div className='foterprodoct'>
        <div className='ft'> 

      <a  href='#heder'><button className='button5'onClick={()=>movetoleft()}  ><i className='fas fa-angle-left'></i></button></a>  
        <span className='span-nextpage'>صفحه{page1}/{rankpage}</span>
       <a  href='#heder' ><button className='button6'  onClick={()=>{movetoright()}}><i className=' 	fas fa-angle-right'></i></button></a> 
    </div> 
        </div>
       


    </div>
    
    
    <div className='filterprodoct'>
       <div className='filterprodoctmobile'>
          
           <label className='filterprodoctmobile1'>فیلترها</label>

          
       <select className='selectprodoct' onChange={(event)=>changeselector(event)}>
        <option value="p1">کلیه ی محصولات</option>
        <option value="p2">جدیدترین ها</option>
        <option value="p3">محبوب ترین ها</option>
        <option value="p4">گران ترین ها</option>
         <option value="p5">ارزان ترین ها</option>
         <option value="p6">تخفیف های این هفته</option>
         <option value="p7">پرفروش ترین ها</option>
        
 
       </select>
       </div>
      


      <ul className='filterlist'>
         <li className='itemlist' onClick={()=>{setshowprodoct(prodoct) 
         }}>کلیه ی محصولات</li>
         <li className='itemlist' onClick={newprodoct}> جدیدترین ها</li>
         <li className='itemlist' >محبوب ترین ها </li>
         <li className='itemlist' onClick={expensive}> گران ترین ها </li>
         <li className='itemlist' onClick={cheapest}> ارزان ترین ها</li>
         <li className='itemlist'> تخفیف های این هفته</li>
         <li className='itemlist'> پرفروش ترن ها</li>
      </ul>
        <br />
      
      
    </div>

    </div>
     </div>
  )
}



    
'use client'

import React, { useContext, useEffect, useState } from 'react'
import Header from '../header/page'
import Fotter from '../fotter/foter'
import './shop.css'
import { createdcontext } from '../context/page'
export default function ShopingCart() {

const {cart,setcart,addtcart,isLoading}=useContext(createdcontext);
const [shopingprodoct,setshopingprodoct]=useState([]);
const [Allprice,setAllprice]=useState([]);
const [Allprice1,setAllprice1]=useState(0);

 useEffect(() => {
        if(isLoading===false){
           setshopingprodoct(cart);
            
        }

    }, [isLoading,cart]);


const DeleteItemShop=(g)=>{
  setcart((p)=>p.filter((j)=>j.id !==g.id))

}



const changequantitiy=(r,t)=>{
setcart((part)=>part.map((g)=> g.id===t.id ? {...g,quantity:r} : g 

)

)
}


useEffect(()=>{
  setAllprice1(0);
  
  cart.map((x)=>{
    setAllprice1((s)=>s+ x.price*x.quantity)
  }
  )


},[cart,isLoading])


const [numberprodoct,setnumberprodoct]=useState(1);


const formatprice=(price)=>{
  return new Intl.NumberFormat('en').format(price);
}


const deletedALL=()=>{
  setcart([]);
}

  return (
    <div className='root-shoping-cart'>
      <Header/>
      <div className='shopingdiv'>
       {isLoading ? (
        <div className='isloding'>
          <h3 className='header-loding'>... درحال بارگذاری</h3>
        </div>
       ) : 
              <div>
                   <div className='shopingBox'>
        <div className='title-shoping-cart'>
           <div  className='header-title1'>
               <h3>محصول</h3>
           </div>
            <div  className='header-title2'>
                <h3>قیمت</h3>
           </div>
            <div  className='header-title2'>
               <h3>تعداد</h3>
           </div>
            <div  className='header-title2' >
                <h3>جمع کل قیمت </h3>
           </div>
        </div>
         {shopingprodoct.length !==0 ? shopingprodoct.map((item,indext)=>(
          <div key={indext} className='item-shop'>
            <div className='item-shop-img'>
                  <img  src={`/prodoct/${item.name}`} alt="img not fuond"  className='img-shoping'/>
            </div>
           
             <div className='item-shop-items'> 
               <div className='part9'>
                   <span className='titles1'>:عنوان</span>
                   <span className='part21'>{item.title}</span>  
               </div>
               <div>
                
               </div>
                <div className='part10'>
                   <span className='titles1'>:قیمت</span>
                   <span className='part20'>{formatprice(parseInt(item.price))}</span>
               </div>
                <div className='part10'>
                    <span className='titles1'>:تعداد</span>
                    <input type="number"  value={item.quantity} min={1} className='input-number-prodoct'  max={item.availible}
                    onChange={(e)=>changequantitiy(e.target.value,item)}/>
               </div>
                <div className='part10'>
                    <span className='titles1'>:جمع کل قیمت</span>
                    <span className='part20'>{formatprice(parseInt(item.price)*item.quantity) }</span>
               </div>
             </div>
             <i className='fas fa-trash-alt deleted-item'  onClick={()=>DeleteItemShop(item)}></i>
          </div>
         ))  : <span className='shoping-empty'>هیچ محصولی در سبد خرید وجود ندارد</span>

         }
      </div>
      <div className='payment'>
       <div className='item-factor'>
           <h3>مجموع کل سبد خرید</h3>
       </div>

        <div className='item-factor'>
          <span className='itemforprodoct'>:تعداد کالا  </span>
          <span className='itemforprodoct1'> {cart.length}</span>
       </div>

       <div className='item-factor'>
          <span className='itemforprodoct'>:هزینه ی ارسال</span>
          <span className='itemforprodoct1'>رایگان</span>
       </div>

       <div className='item-factor'>
          <span className='itemforprodoct'>:(تومان)مجموع قیمت</span>
          <span className='itemforprodoct1'>{formatprice(Allprice1)}</span>
       </div>
       
       <div className='item-factor1'>
          <button  className='buttonpayment'>پرداخت</button>
       </div>


      </div>
              </div>
          
           

       }
         
          <div className='deleted-box1'>

         <button className='deledtedAllprodoct' onClick={()=>{deletedALL()}}>حذف همه</button>
          </div>
          
      </div>

      <Fotter/>
    </div>
  )
}






//  <div className='testing'>
//         { isLoading ? (<div className='kj'><h1>Lodding...</h1>

//                      </div > ):( <div className='kj'>
//                       <h1>سبد خرید پر است</h1>
//                       </div>)

//         }

//         </div>
















































// 'use client'

// import React, { useContext, useState } from 'react'; // useEffect دیگر برای این رفع خطا نیاز نیست
// import Header from '../header/page';
// import Fotter from '../fotter/foter';
// import './shop.css';
// import { createdcontext } from '../context/page'; // فرض بر مسیر صحیح

// export default function ShopingCart() {
    
//     // ۱. دریافت تمام مقادیر از Context، شامل isLoading
//     const { cart, setcart, addtcart, isLoading } = useContext(createdcontext);
    
//     // ۲. تعریف state موضعی (فقط برای مدیریت تعداد محصول در اینجا)
//     const [numberprodoct, setnumberprodoct] = useState(1);

//     // ********************************************************
//     // *** این بلوک مهمترین بخش برای رفع خطای بارگذاری است ***
//     // ********************************************************
//     if (isLoading) {
//         // تا زمانی که داده‌ها در Context لود نشده‌اند، یک عنصر UI معتبر رندر می‌شود.
//         return (
//             <div className="loading-container">
//                 <Header/>
//                 <div className='shopingdiv'>
//                     <div className='shopingBox'>
//                         در حال بارگذاری سبد خرید از LocalStorage...
//                     </div>
//                 </div>
//                 <Fotter/>
//             </div>
//         );
//     }
//     // ********************************************************

//     // ۳. حالا که isLoading false است، cart از Context معتبر است (حتی اگر [] باشد).
//     const shopingprodoct = cart; 
    
//     // ۴. منطق رندر سبد خرید
//     return (
//         <div>
//             <Header/>
//             <div className='shopingdiv'>
//                 <div className='shopingBox'>
//                     <div className='title-shoping-cart'>
//                         <div className='header-title1'><h3>محصول</h3></div>
//                         <div className='header-title2'><h3>قیمت</h3></div>
//                         <div className='header-title2'><h3>تعداد</h3></div>
//                         <div className='header-title2' ><h3>جمع کل قیمت</h3></div>
//                     </div>
                    
//                     {shopingprodoct.length !== 0 ? (
//                         shopingprodoct.map((item, index) => (
//                             <div key={index} className='item-shop'>
//                                 <div className='item-shop-img'>
//                                     <img src={`/prodoct/${item.name}`} alt="img not fuond" className='img-shoping'/>
//                                 </div>
//                                 <div className='item-shop-items'> 
//                                     <div className='part9'><p className='part20'>{item.title}</p></div>
//                                     <div className='part10'><p className='part20'>{item.price}</p></div>
//                                     <div className='part10'>
//                                         <input 
//                                             type="number"  
//                                             className='input-number-prodoct'  
//                                             // توجه: اگر تعداد محصول در این کامپوننت تغییر کند، 
//                                             // شما باید setcart را برای به‌روزرسانی Context صدا بزنید.
//                                             onChange={(event) => {
//                                                 // مثال برای به‌روزرسانی: setnumberprodoct(parseInt(event.target.value));
//                                                 // و سپس فراخوانی setcart برای به‌روزرسانی قیمت کل
//                                             }} 
//                                             defaultValue={numberprodoct} 
//                                         />
//                                     </div>
//                                     <div className='part10'>
//                                         {/* فعلاً محاسبات را بدون تغییر رها می‌کنیم، زیرا تمرکز بر رفع خطای رندر است. */}
//                                         <p className='part20'>محاسبه قیمت (Item Price * Number)</p> 
//                                     </div>
//                                 </div>
//                                 <i className='fas fa-trash-alt deleted-item'></i>
//                             </div>
//                         ))
//                     ) : (
//                         <span>هیچ محصولی در سبد خرید وجود ندارد</span>
//                     )}
//                 </div>
//                 <div className='payment'>{/* ... */}</div>
//             </div>
//             <Fotter/>
//         </div>
//     );
// }

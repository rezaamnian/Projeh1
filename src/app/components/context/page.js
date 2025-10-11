"use client"
import { createContext, useEffect, useState } from "react";


export const createdcontext = createContext();

export function Contexting({ children }) {
    
    const [cart, setcart] = useState([]);
    // ۱. افزودن وضعیت بارگذاری
    const [isLoading, setIsLoading] = useState(true); 

    // ۲. useEffect برای خواندن اطلاعات از localStorage
    useEffect(() => {
        const saved1 = localStorage.getItem("cart");
        if (saved1) {
            try {
                setcart(JSON.parse(saved1));
            } catch (e) {
                console.error("Failed to parse cart data:", e);
                setcart([]);
            }
        }
        // ۳. پس از اتمام بارگذاری داده‌ها (موفق یا ناموفق)، isLoading را false کن
        setIsLoading(false); 
    }, []); // وابستگی خالی

    
    // ۴. useEffect برای ذخیره سازی اطلاعات
    useEffect(() => {
        // این ذخیره سازی را فقط زمانی انجام بده که بارگذاری اولیه تمام شده باشد
        if (!isLoading) { 
            localStorage.setItem("cart", JSON.stringify(cart));
        }
    }, [cart, isLoading]); // isLoading را هم به وابستگی‌ها اضافه می‌کنیم


    function addtcart(c) {
        // ... (منطق addtcart قبلی)
        if (cart.length === 0) {
            c.quantity=1;
            setcart((j) => [...j, c]);

        } else {
            if (cart.every((j) => j.id !== c.id)) {
                  c.quantity=1;
                setcart((j) => [...j, c]);
            }
        }
    }

    // ۵. اگر هنوز در حال بارگذاری هستیم، هیچ چیزی رندر نکن (یا یک Spinner نشان بده)


    return (
        <createdcontext.Provider value={{ cart, addtcart, setcart,isLoading}}>
            {children}
        </createdcontext.Provider>
    )
}
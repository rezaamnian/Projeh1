'use client'

import Image from "next/image";
import Showprodoct from "./components/showprodoct/showprodoct";
import Slider from "./components/slider/Slider";
import Categorization from "./components/categorization/categorization";
import Prodoct from "./components/prodoct/prodoct";
import { useRef, useState } from "react";
import Head from "next/head";
import { FaOtter } from "react-icons/fa";
import Fotter from "./components/fotter/foter";
import Link from "next/link";
import Header from "./components/header/page";
export default function Home() {

  const [searchprodoct,setsearchprodoct]= useState('');
  const [searchgrop,setsearchgrop]=useState('');

  return (
    <div className="rootpage" >
      
   <Header  setitemsearch={setsearchprodoct} itemsearch={searchprodoct}  setforgrop={setsearchgrop}/>  
   <Slider/> 
   <Categorization  setsearchgrop={setsearchgrop}  searchgrop={searchgrop} />
   <Prodoct  itemsearch={searchprodoct} setitemsearch={setsearchprodoct}  searchgrop={searchgrop} setsearchgrop={setsearchgrop} />
   <Fotter/>
    </div>
  )
}

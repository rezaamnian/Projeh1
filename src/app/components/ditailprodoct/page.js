'use client'
import React from 'react';
import { useRouter } from 'next/navigation';

export default function Ditails() {
const router=useRouter();
const {id,name}=router.query;
  return (
    <div>
      <h1>{id}</h1>
    </div>
  )
}

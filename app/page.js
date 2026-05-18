"use client"
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {

 const router = useRouter() 
 const [text, setText] = useState ("")

const createTree = () => {

  router.push(`/generate?handle=${text}`)
}

  return (
   <main>
    <section className="bg-[#d2e823] min-h-[100vh]  grid grid-cols-2">
<div className="flex justify-center flex-col ml-[10vw] gap-2">
<p className="text-[#254f1a] font-bold text-7xl">A link in bio built</p>
  <p className="text-[#254f1a] font-bold text-7xl">for you.</p>
<p className="text-[#254f1a] text-xl my-4">Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>
<div className="input flex gap-2">
  <input value={text} onChange={(e)=> setText(e.target.value)} className="px-2 py-1 bg-white focus:outline-yellow-800 rounded-md" type="text" placeholder="Enter your Handle"/>
  <button onClick={()=> createTree()} className="bg-[#254f1a] rounded-full px-4 py-3 font-semibold">Clain your Bittree</button>
</div>
</div>
<div className="flex items-center justify-center flex-col mr-[10vw]">
  <img className="h-[800px] w-[550px]" src="https://linktr.ee/universal-login/assets/banner-login-desktop-D8selsDi.webp" alt="" />
</div>
    </section>
      <section className= "min-h-[100vh]">
    </section>
   </main>
  );
} 

"use client"
import Link from 'next/link'
import React from 'react'
import { usePathname } from "next/navigation";

const Navbar = () => {
     const pathname = usePathname()
     const showNavbar = ["/", "/generate"].includes(pathname) 

  return ( <>{showNavbar && <nav className='bg-white flex justify-between w-[80vw] top-10 right-[10vw] rounded-full p-5 px-7 fixed'>
     <div className="logo flex gap-20 items-center">
      <Link href={"/"}>
        <img src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg" alt="" width={90} />
   </Link>
        <ul className='flex gap-10'>
            <Link href="/"><li>Products</li></Link>
            <Link href="/"><li>Tempaletes</li></Link>
            <Link href="/"><li>MarketPlace</li></Link>
            <Link href="/"><li>Learn</li></Link>
            <Link href="/"><li>Pricing</li></Link>
        </ul>
     </div>

     <div className=' flex gap-2'>
        <button className="login bg-gray-400 p-2 rounded-full font-bold">Log in</button>
        <button className="Signup  bg-gray-900 text-white p-2 rounded-full font-bold">Sign Free</button>
     </div>
    </nav>}</>
  )
}

export default Navbar

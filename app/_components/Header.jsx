"use client"
import { Button } from '@/components/ui/button';
import { LoginLink, LogoutLink, useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs'
import Image from 'next/image'
import Link from 'next/link';
import React, { useEffect } from 'react'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"

const Header = () => {
    const Menu = [
        { id: 1, name: "Home", path: "/" },
        { id: 2, name: "Explore", path: "/explore" },
        { id: 3, name: "Contact Us", path: "/contact" },

    ];

    const {user} = useKindeBrowserClient();

    const firstName = user?.given_name || user?.name?.split(' ')[0] || user?.name || 'User';

    useEffect(()=>{
        console.log(user);
    },[user])
    return (
        <div className='flex items-center justify-between p-4 shadow-sm'>
            <div className='flex items-center gap-3'>
                <Image src="/logo.svg" alt="Logo" width={56} height={40} />
                <span className='text-2xl font-bold tracking-tight text-blue-600'>UbuzimaCare</span>
            </div>
            <div className='hidden md:flex flex-1 justify-center items-center gap-8'>
                <span className='text-sm text-gray-500'>Welcome, {firstName}</span>
                <ul className='flex gap-8'>
                  {Menu.map((item, index) => (
                    <Link href={item.path} key={index}>
                      <li className='text-slate-700 cursor-pointer transition duration-200 ease-in-out hover:text-blue-600 hover:scale-105 transition-all ease-in-out'>{item.name}</li>
                    </Link>
                  ))}
                </ul>
            </div>
            {user ?
      
       <Popover>
        <PopoverTrigger>
          <span className='inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white'>
            {user?.given_name ? user.given_name.charAt(0).toUpperCase() : 'U'}
          </span>
        </PopoverTrigger>
        <PopoverContent className="w-44">
            <ul className='flex  flex-col gap-2'>
           
            <Link href={'/my-booking'} className='cursor-pointer
             hover:bg-slate-100 p-2 rounded-md'>My Booking</Link>
                <li className='cursor-pointer
             hover:bg-slate-100 p-2 rounded-md'>
                <LogoutLink> Logout </LogoutLink></li>
            </ul>
        </PopoverContent>
        </Popover>

   
       :
        <LoginLink> <Button>Get Started</Button></LoginLink>
        
       }
        </div>
    )
}

export default Header

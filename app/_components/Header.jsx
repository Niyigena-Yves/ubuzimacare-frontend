import { Button } from '@/components/ui/button';
import Image from 'next/image'
import Link from 'next/link';
import React from 'react'

const Header = () => {
    const Menu = [
        { id: 1, name: "Home", path: "/" },
        { id: 2, name: "Explore", path: "/explore" },
        { id: 3, name: "Contact Us", path: "/contact" },

    ];
    return (
        <div className='flex items-center justify-between p-4 shadow-sm'>
            <div className='flex items-center gap-3'>
                <Image src="/logo.svg" alt="Logo" width={56} height={40} />
                <span className='text-2xl font-bold tracking-tight text-blue-600'>UbuzimaCare</span>
            </div>
            <ul className='hidden md:flex flex-1 justify-center items-center gap-8'>
                {Menu.map((item, index) => (
                    <Link href={item.path} key={index}>
                        <li className='text-slate-700 cursor-pointer transition duration-200 ease-in-out hover:text-blue-600 hover:scale-105 transition-all ease-in-out' key={item.id}>{item.name}</li>
                    </Link>
                ))}
            </ul>
            <Button>Get Started</Button>
        </div>
    )
}

export default Header

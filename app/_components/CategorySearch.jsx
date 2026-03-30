"use client"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Search } from 'lucide-react'
import Image from 'next/image'
import GlobalApi from '@/app/_utils/GlobalApi'

function CategorySearch() {
    const [categories, setCategories] = useState([])

    useEffect(() => {
        getCategoryList()
    }, [])

    const getCategoryList = () => {
        GlobalApi.getCategory().then(res => {
            console.log(res.data.data)
            setCategories(res.data.data)
        }).catch(err => {
            console.log(err)
        })
    }

    return (
        <>
            <div className='my-10 items-center justify-center flex flex-col gap-2 px-5'>
                <h2 className='font-bold text-4xl tracking-wide'>Search <span className="text-blue-600">Doctors</span></h2>
                <h2 className='text-gray-500 text-xl'>Search Your Doctor & Book Appointment in one click.</h2>

                <Field orientation="horizontal" className="max-w-md mx-auto mt-3">
                    <Input type="search" placeholder="Search..." className="flex-1" />
                    <Button type="submit">
                        <Search className="size-4" />
                        Search
                    </Button>
                </Field>

                <div className='grid grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-6 mt-5'>
                    {categories.length === 0 ? (
                        <p className='text-sm text-gray-500'>No categories found.</p>
                    ) : (
                        categories.map((item, index) => index < 6 && (
                            <div key={item?.id ?? index} className='flex flex-col text-center items-center p-5 bg-blue-50 m-2 rounded-lg gap-2 hover:scale-105 transition-all ease-in-out cursor-pointer'>
                                {item?.attributes?.Icon?.data?.attributes?.url ? (
                                    <Image
                                        src={item.attributes.Icon.data.attributes.url}
                                        alt={item.attributes?.name ?? 'category'}
                                        width={40}
                                        height={40}
                                        className='rounded-md object-cover'
                                    />
                                ) : null}
                                <label className='text-sm font-medium text-blue-600'>{item?.attributes?.Name ?? 'Unnamed Category'}</label>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    )
}

export default CategorySearch

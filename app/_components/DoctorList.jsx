import React from 'react'
import Image from 'next/image'

function DoctorList({ doctorList }) {
    return (
        <div className='mb-10 px-8'>
            <h2 className='text-2xl font-bold mb-4'>Popular Doctors</h2>
            <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {doctorList && doctorList.map((doctor, index) => (
                    <div key={doctor?.id ?? index} className='border-[1px] rounded-lg p-3 cursor-pointer hover:border-blue-500 hover:shadow-sm transition-all ease-in-out'>
                        <Image
                            src={doctor.attributes?.image?.data?.attributes?.url ?? '/placeholder-doctor.png'}
                            alt={doctor.attributes?.name ?? 'Doctor Image'}
                            width={200}
                            height={200}
                            className='h-[200px] w-full object-cover rounded-lg'
                        />
                        <div className='flex flex-col items-baseline gap-2 mt-2'>
                            <h2 className='text-[12px] font-medium bg-blue-100 text-blue-600 p-1 px-2 rounded-full'>{doctor.attributes?.categories?.data[0]?.attributes?.Name ?? 'Unnamed Doctor'}</h2>
                            <h1 className='text-lg font-semibold'>{doctor.attributes?.Name ?? 'Unnamed Doctor'}</h1>
                            <h2 className='text-sm font-semibold text-blue-600'>{doctor.attributes?.Year_of_Experience ?? 'Experience not available'}</h2>
                            <h2 className='text-sm font-semibold text-gray-500'>{doctor.attributes?.Address ?? 'Address not available'}</h2>
                            <h2 className='p-2 px-3 border-[1px] border-blue-500 rounded-full w-full text-blue-600 text-center text-sm font-semibold mt-2 cursor-pointer hover:bg-blue-600 hover:text-white'>Book Now</h2>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DoctorList 

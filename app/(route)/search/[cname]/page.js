"use client"
import DoctorList from '@/app/_components/DoctorList';
import GlobalApi from '@/app/_utils/GlobalApi'
import React, { useEffect, useState } from 'react'

function Search({params}) {

  const [doctorList,setDoctorList]=useState([]);
  const [cname,setCname]=useState('');

  useEffect(()=>{
    Promise.resolve(params).then(resolved => {
      const categoryName = resolved?.cname || '';
      setCname(categoryName);
      getDoctors(categoryName);
    });
  },[params]);

  const getDoctors=(categoryName)=>{
    if (!categoryName) return;
    GlobalApi.getDoctorByCategory(categoryName).then(resp=>{
      setDoctorList(resp.data.data);
    })
  }
  return (
    <div className='mt-5'>
        <DoctorList heading={cname}
        doctorList={doctorList}
        />
    </div>
  )
}

export default Search
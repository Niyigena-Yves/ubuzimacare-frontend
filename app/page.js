"use client";
import Hero from "./_components/Hero";
import CategorySearch from "./_components/CategorySearch";
import DoctorList from "./_components/DoctorList";
import GlobalApi from '@/app/_utils/GlobalApi'
import { useEffect, useState } from "react";


export default function Home() {

  const [doctorList, setDoctorList] = useState([]);

  useEffect(() => {
    fetchDoctorList()
  }, [])

  const fetchDoctorList = () => {
    GlobalApi.getDoctorList().then(res => {
      console.log(res.data.data)
      setDoctorList(res.data.data)
    }).catch(err => {
      console.log(err)
    })
  }
  return (
    <div> 
      <Hero />
      <CategorySearch />
      <DoctorList doctorList={doctorList} />
    </div>
  );
}

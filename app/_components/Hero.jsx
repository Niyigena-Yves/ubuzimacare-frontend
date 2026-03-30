import React from 'react'
import { Button } from "@/components/ui/button";
import Image from "next/image";

const Hero = () => {
  return (
      <section>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
            <div className="order-2 md:order-1">
              <div className="max-w-prose md:max-w-none">
                <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
                  Find & Book <span className="text-blue-600">Appointments</span>  with your favorite <span className="text-blue-600">Doctors</span>
                </h2>
                <p className="mt-4 text-pretty text-gray-700">
                  Discover a seamless way to connect with top healthcare professionals. Our platform allows you to easily find and book appointments with your favorite doctors, ensuring you receive the care you deserve without any hassle.
                </p>
                <Button className="mt-6">Get started</Button>

              </div>
            </div>
            <div className="order-1 md:order-2">
              <Image src="/doc1.png" alt="appointment" width={500} height={300} className="w-full rounded-lg" loading="eager" priority />
            </div>
          </div>
        </div>
      </section>
  )
}

export default Hero

import React, { useState } from 'react'
import { dummyTrailers } from '../assets/assets'
import ReactPlayer from "react-player"
import Blurcircle from './Blurcircle'
import { PlayCircleIcon } from 'lucide-react'

const TrailersSection = () => {

    const [currentTrailer , setCurrentTrailer] = useState(dummyTrailers[0])


  return (
    <div className='px-6 md:px-16 lg:24 xl:px-44 py-20 overflow-hidden'>
        <p className='text-gray-300 font-medium text-lg max-w-[980px] mx-auto'>Trailers</p>


        <div className="relative mt-6">
            <Blurcircle top='-100px' right='-100px' /> 
            <ReactPlayer url={currentTrailer.videoUrl} controls={false} className='mx-auto max-w-full' width="960px" height="540px" />
        </div>

        <div className="group grid grid-cols-4 mx-auto mt-8 max-w-3xl gap-4 md:gap-8">
            {dummyTrailers.map((trailer) => (
                <div className="relative group-hover:not-hover:opacity-50 max-md:h-60 md:max-h-60 cursor-pointer hover:-translate-y-1 transition duration-300" key={trailer.image} onClick={() => setCurrentTrailer(trailer)}>
                    <img src={trailer.image} alt="" className='h-full w-full rounded-lg object-cover brightness-75'/>
                    <PlayCircleIcon strokeWidth={1.6} className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 md:h-12 md:w-8 transform' />
                </div>
            ))}
        </div>
    </div>
  )
}

export default TrailersSection

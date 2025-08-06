import React from 'react'
import { dummyShowsData } from '../assets/assets'
import MovieCard from '../components/MovieCard'
import Blurcircle from '../components/Blurcircle'

const Favorite = () => {
  return dummyShowsData.length > 0 ? (
    <div className="relative px-6 md:px-16 lg:px-24 xl:px-44 my-40 mb-60 overflow-hidden min-h-[80vh]">
      <Blurcircle top="150px" left="0%" />
      <Blurcircle bottom="50px" right="50px" />
      <h1 className="text-lg font-medium my-4">Your Favorites</h1>
      <div className='flex flex-wrap max-sm:justify-center gap-8'>
      { dummyShowsData.map((show) => (
          <MovieCard movie={show} key={show._id}/>
        ))}
      </div>
    </div>
  ) : (
    <div>No shows available</div>
  )
}

export default Favorite
    

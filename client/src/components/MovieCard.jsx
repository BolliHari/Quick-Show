import { Star, StarIcon } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom';
import timeFormat from '../lib/timeFormat';

const MovieCard = ({movie}) => {

    const navigate = useNavigate()
  return (
    <div className='flex flex-col justify-between p-3 bg-gray-800 w-66 rounded-md hover:-translate-y-1 transition duration-300'>
        
        <img onClick={() => {navigate(`/movies/${movie._id}`); scrollTo(0,0)}} src={movie.backdrop_path} alt="" className='rounded-lg h-52 w-full object-cover  cursor-pointer' /> 

        <p className='font-semibold mt-2 truncate'>{movie.title}</p>
        <p className='text-sm text-gray-300 mt-2'>
            {new Date(movie.release_date).getFullYear()} • {movie.genres.slice(0,2).map(genre => genre.name).join(" | ")}  • {timeFormat(movie.runtime)}
        </p>
        <div className="flex justify-between mt-6">
            <button onClick={() => {navigate(`/movies/${movie._id}`); scrollTo(0,0)}} className='px-4 py-2 font-medium bg-primary hover:bg-primary-dull rounded-full text-sm'>
                Buy Tickets
            </button>
            <p className='flex items-center gap-1'> 
                <StarIcon className='h-4.5 w-4.5 text-primary fill-primary' />
                {movie.vote_average.toFixed(1)}
            </p>
        </div>
    </div>
  )
}

export default MovieCard

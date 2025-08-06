 import React, { useEffect } from 'react'
import { dummyDateTimeData, dummyShowsData } from '../assets/assets';
import { useNavigate, useParams } from 'react-router-dom';
import { Heart, PlayCircleIcon, StarIcon } from 'lucide-react';
import timeFormat from '../lib/timeFormat';
import Blurcircle from '../components/Blurcircle';
import DateSelect from '../components/DateSelect';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
 
 const MovieDetails = () => {

  const navigate = useNavigate();

  const {id} = useParams();

  const [show, setShow] = React.useState(null);

  const getShow = async () => {
    const show = dummyShowsData.find((show) => show._id === id);
    if(show){
      setShow({
        movie: show,
        dateTime: dummyDateTimeData
      });
    }
  }

  useEffect(() => {
    getShow();
  }, [id])


   return show ? (
     <div className="px-6 md:px-16 lg:px-40 pt-30 md:pt-50">
       <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
        <img src={show.movie.poster_path} alt="" className='max-md:mx-auto rounded-2xl h-104 max-w-70 object-cover' />
        <div className="relative flex flex-col gap-3">
          <Blurcircle top='-100px' left='-100px' />
          <p className="text-primary font-medium">ENGLISH</p>
          <h1 className="text-4xl font-semibold max-w-92 text-balance">{show.movie.title}</h1>
          <div className="flex items-center gap-2 text-gray-300">
            <StarIcon className='h-5 w-5 text-primary fill-primary' />
            <span>{show.movie.vote_average.toFixed(1)}</span> User Rating
          </div>
          <p className="text-gray-400 text-sm pt-2 max-w-xl leading-tight">{show.movie.overview}</p>
          
          <div className="">
            {timeFormat(show.movie.runtime)} • {show.movie.genres.map(genre => genre.name).join(', ')} • {show.movie.release_date.split('-')[0]}
          </div>
          <div className="flex items-center gap-4 mt-4">
            <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-sm px-7 py-3 rounded-lg transition cursor-pointer active:scale-95 font-medium">
              <PlayCircleIcon className='w-5 h-5' />
              Watch Trailer</button>
            <a href="#dateSelect" className="bg-primary hover:bg-primary-dull text-sm px-10 py-3 rounded-lg transition cursor-pointer active:scale-95 font-medium">Buy Tickets</a>
            <button className="bg-gray-800 hover:bg-gray-900 p-2.5 rounded-full transition cursor-pointer active:scale-95">
              <Heart className='w-5 h-5' />
            </button>
          </div>
        </div>
       </div>
       <p className='text-lg mt-20 font-medium'>Your Favorite Cast</p>
       <div className="overflow-x-auto no-scrollbar mt-8 pb-4">
        <div className="flex items-center gap-4 w-max px-4">
          {show.movie.casts.map((cast, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <img src={cast.profile_path} alt={cast.name} className="w-24 h-36 rounded-lg object-cover" />
              <p className="text-sm mt-4 text-center max-w-34">{cast.name}</p> 
            </div>
          ))}

        </div>
       </div>
       <DateSelect dateTime={show.dateTime} id={id}  />

       <p className='text-lg font-medium'>You May Also Like</p>
       <div className="flex flex-wrap gap-8 mt-8">
      {dummyShowsData.slice(0,4).map((movie,index) => (
        <MovieCard key={index} movie={movie} />
      ))}
       </div>
       <div className="flex justify-center mt-15">
        <button onClick={() => {navigate('/movies'),scrollTo(0,0)}} className="bg-primary hover:bg-primary-dull text-sm px-10 py-3 rounded-lg transition cursor-pointer active:scale-95 font-medium">Show More</button>
       </div>
     </div>
   ) : <Loading />
 }
 
 export default MovieDetails
 
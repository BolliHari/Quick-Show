import React, { useEffect, useState } from 'react'
import Title from '../../components/admin/Title'
import { dummyShowsData } from '../../assets/assets'
import Loading from '../../components/Loading'
import { CheckIcon, StarIcon } from 'lucide-react'
import { kconveter } from '../../lib/kconveter'

const AddShows = () => {

  const currency = import.meta.env.VITE_CURRENCY
  const [nowPlayingMovies, setNowPlayingMovies] = useState([])
  const [selectedMovie, setSelectedMovies]  = useState({})
  const [dateTimeSelection, setDateTimeSelection] = useState()
  const [dateTimeInput, setDateTimeInput] = useState("")
  const [showPrice, setShowPrice] = useState("")

  const fetchNowPlayingMovies = async () => {
    setNowPlayingMovies(dummyShowsData)
  }

  useEffect(() => {
    fetchNowPlayingMovies()
  },[])


  const handleDateTimeAdd = () => {
    if(!dateTimeInput) return
    const [date, time] = dateTimeInput.split("T")
    if(!date || !time) return

    setDateTimeSelection((prev) => {
      const times = prev[date] || []
      if (!times.includes(time)){
        return {...prev , [date] : [...times,time]}
      }
      return prev
    })
  }


  const handleRemoveTime = (date, time) => {
    setDateTimeSelection((prev) => {
      const filteredItems = prev[date].filter((t) => t !== time)
      if (filteredItems.length == 0){
        const { [date] : _, ...rest} = prev
        return rest
      }
      return {
        ...prev,
        [date] : filteredItems,
      }
    })
  }


  return nowPlayingMovies.length > 0 ? (
    <div>
      <Title text1= "Admin" text2 = "show"/>
      <p className='text-lg font-medium mt-10'>Now Playing Movies</p>
      <div className="overflow-x-auto pb-6">
          <div className="group flex flex-wrap gap-4 mt-4 w-max">
            {nowPlayingMovies.map(movie => (
              <div key={movie.id} className={`relative max-w-40 cursor-pointer group-hover:not-hover:opacity-40 hover:-translate-y-1 transition duration-300`} onClick={() => setSelectedMovies(movie.id)}>
                  <div className="relative rounded-lg overflow-hidden">
                    <img src={movie.poster_path} alt="" className='w-full object-cover brightness-90'/>
                    <div className="text-sm flex items-center justify-between p-2 absolute bottom-0 left-0 w-full bg-black/50">
                      <p className='flex gap-1 items-center text-gray-400'>
                        <StarIcon className='h-5 w-5 text-primary fill-primary' />
                        {movie.vote_average.toFixed(1)}
                      </p>
                      <p className='text-gray-300'>{kconveter(movie.vote_count)} Votes</p>
                    </div>
                  </div>
                  {selectedMovie == movie.id && (
                    <div className="absolute top-2 right-2 flex items-center justify-center bg-primary h-6 w-6 rounded-sm">
                      <CheckIcon className='w-4 h-4 text-white' strokeWidth={2.5} />
                    </div>
                  )}
                  <p className='font-medium truncate'>{movie.title}</p>
                  <p className='text-gray-400 text-sm'>{movie.release_date}</p>
              </div>
            )) }
          </div>
      </div>
      <div className="mt-9">
        <p className='font-medium text-lg mb-2'>Show Price</p>
        <div className="inline-flex items-center gap-2 border border-gray-600 px-3 py-2 rounded-md">
            <p className='text-gray-400 text-sm'>{currency}</p>
            <input type="number" min={0} value={showPrice} onChange={(e) => setShowPrice(e.target.value)} placeholder='Enter show price' className='outline-none' />
        </div>
      </div>
      <div className="mt-6">
        <p className='font-medium text-lg mb-2'>Select Date and Time</p>
        <div className="inline-flex items-center gap-5 border border-gray-600 p-1 pl-3 rounded-md">
            <input type="datetime-local" value={dateTimeInput} onChange={(e) => setDateTimeInput(e.target.value)} className='outline-none' />
            <button onClick={() => handleDateTimeAdd} className='px-3 py-2 bg-primary/80 text-white text-sm cursor-pointer hover:bg-primary'>Add Time</button>
        </div>
      </div>
      <button className='mt-6 px-8 py-2 bg-primary rounded transition-all hover:bg-primary/80 cursor-pointer'>Add Show</button>
    </div>
  ) : <Loading />
}

export default AddShows

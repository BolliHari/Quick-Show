import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import React, { useState } from 'react'
import Blurcircle from './Blurcircle'
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const DateSelect = ({dateTime,id}) => {

    const navigate = useNavigate();
    const [selected,setSelected] = useState(null)

    const handleDateSelect = (date) => {
        if(!selected){
            return toast("Please select a date first")
        }
        navigate(`/movies/${id}/${selected}`)
        scrollTo(0,0)
    }



  return (
    <div id='dateSelect' className="pt-30 pb-20">
      <div className="flex items-center justify-between p-8 relative border border-primary/20 bg-primary/10 rounded-lg">
      <Blurcircle top='-100px' left='-100px' />
      <Blurcircle top='100px' right='0px' />
      <div className="">
        <p className='text-lg font-medium '>Select Date</p>
        <div className="flex items-center gap-6 mt-5 text-sm">
            <ChevronLeftIcon width={28} />
            <span className='grid grid-cols-3 md:flex flex-wrap gap-4 md:max-w-lg'>
                {Object.keys(dateTime).map((date) =>(
                    <button key={date} onClick={() => setSelected(date)} className={`flex flex-col items-center justify-center h-14 w-14 aspect-square rounded cursor-pointer ${selected === date ? 'bg-primary text-white' : 'border-1 border-primary/20'}`}>
                        <span>{new Date(date).getDate()}</span>
                        <span className=''>{new Date(date).toLocaleString("en-US",{month:"short"})}</span>
                    </button>
                ))}
            </span>
            <ChevronRightIcon width={28} />
        </div>

      </div>
      <button className="bg-primary hover:bg-primary-dull text-sm px-10 py-3 rounded-lg transition cursor-pointer active:scale-95 font-medium" onClick={() => handleDateSelect()}>
        Book Now
      </button>

      </div>
    </div>
  )
}

export default DateSelect

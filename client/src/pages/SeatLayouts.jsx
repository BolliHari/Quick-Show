import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Loading from '../components/Loading';
import { ArrowRightIcon, ClockIcon } from 'lucide-react';
import { assets, dummyDateTimeData, dummyShowsData } from '../assets/assets';
import isoTimeFormat from '../lib/isoTimeFormat';
import Blurcircle from '../components/Blurcircle';
import { toast } from 'react-hot-toast';

const SeatLayouts = () => {

  const groupRows = [['A','B'], ['C','D'], ['E','F'], ['G','H'], ['I','J']]
  const navigate = useNavigate();
  const {id,date} = useParams();
  const [selectedSeats, setSelectedSeats] = React.useState([]);
  const [selectedTime, setSelectedTime] = React.useState(null);
  const [show, setShow] = React.useState(null);

  const getShow = async () => {
    const show = dummyShowsData.find(show => show._id === id);
    if(show){
      setShow({
        movie: show,
        dateTime: dummyDateTimeData
      });
    }
  }


  const handleSeatSelect = (seatId) => {
    if(!selectedTime){
      return toast('please select Time Frist')
    }
    if (!selectedSeats.includes(seatId) && selectedSeats.length > 4) {
      return toast('You can only select up to 5 seats');
    }
    setSelectedSeats(prev => prev.includes(seatId) ? prev.filter(seat => seat !== seatId) : [...prev, seatId])
  }


  const renderSeats = (row,count = 9) =>(
    <div key={row} className="flex gap-2 mt-2">
      <div className="flex flex-wrap justify-center items-center gap-2">
        {Array.from({length: count}, (_, i) => {
          const seatId = `${row}${i + 1}`;
          return(
            <button key={seatId} onClick={() => handleSeatSelect(seatId)} className={`h-8 w-8 rounded border border-primary/60 cursor-pointer ${selectedSeats.includes(seatId) && 'bg-primary text-white'}}`}>
              {seatId}
            </button>
          )
        })}
      </div>
    </div>
  )


  React.useEffect(() => {
    getShow();
  }, []);

  
  return show ? (
    <div className="flex flex-col md:flex-row px-6 md:px-16 lg:px-40 py-30 md:pt-50">
      <div className="w-60 bg-primary/10 border border-primary/20 rounded-lg py-10 h-max md:sticky md:top-30">
        <p className='text-lg font-semibold px-6'>Available Timings</p>
        <div className="space-y-1 mt-5">
          {show.dateTime[date].map((items) => (
            <div key={items.time} onClick={() => setSelectedTime(items)} className={`flex items-center gap-2 px-6 py-2 cursor-pointer rounded-r-md w-max ${selectedTime?.time === items.time ? 'bg-primary text-white' : 'hover:bg-primary/20'}`}>
              <ClockIcon className='w-4 h-4'/>
              <p className='text-sm'>{isoTimeFormat(items.time)}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex-1 flex flex-col items-center max-md:mt-16">
          <Blurcircle top='-100px' left='-100px' />
          <Blurcircle bottom='0px' right='0px' />
          <h1 className='text-2xl font-semibold mb-4'>Select Your Seat</h1>
          <img src={assets.screenImage} alt="screen" />
          <p className='text-sm text-gray-400 mb-6'>Screen Side</p>
          <div className="flex flex-col items-center mt-10 text-xs text-gray-300">
            <div className="grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-2 mb-6">
              {groupRows[0].map(row => renderSeats(row))}
            </div>
            <div className="grid grid-cols-2 gap-11">
              {groupRows.slice(1).map((rows, index) => (
                <div key={index} className="">
                  {rows.map(row => renderSeats(row))}
                </div>
              ))}
            </div>
          </div> 
          <button onClick={() => navigate('/my-bookings')} className='flex items-center gap-1 mt-20 px-10 py-3 text-sm bg-primary hover:bg-primary-dull font-medium rounded-full cursor-pointer transition active:scale-95'>
            Proceed to checkout
            <ArrowRightIcon strokeWidth={3} className='h-4 w-4' />
          </button>
      </div>
    </div>
  ) : (
    
      <Loading />
    
  );
}

export default SeatLayouts

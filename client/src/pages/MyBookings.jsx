import React from 'react'
import { dummyBookingData, dummyShowsData } from '../assets/assets';
import Loading from '../components/Loading';
import Blurcircle from '../components/Blurcircle';
import timeFormat from '../lib/timeFormat';
import dateFormat from '../lib/dateFormat';

const MyBookings = () => {

  const currency = import.meta.env.VITE_CURRENCY || '$';

  const [bookings, setBookings] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  const getMyBookings = async () => {
    setBookings(dummyBookingData);
    setLoading(false);
  }

  React.useEffect(() => {
    getMyBookings();
  }, []);

  return !loading ? (
    <div className="relative px-6 md:px-16 lg:px-40 pt-30 md:pt-40 min-h-[80vh]">
      <Blurcircle top='100px' left='100px'/>
      <div className="">
        <Blurcircle bottom='0px' left='600px' />
      </div>
      <h1 className="text-2xl font-semibold mb-6">My Bookings</h1>

      {bookings.map((item,index) => (
        <div key={index} className='flex flex-col md:flex-row justify-between bg-primary/8 border border-primary/20 rounded-lg p-2 max-w-3xl mt-4'>
          <div className="flex flex-col md:flex-row">
            <img src={item.show.movie.poster_path} alt="" className='md:max-w-45 aspect-video object-bottom object-cover h-auto rounded'/>
            <div className="flex flex-col p-4">
              <p className="text-lg font-semibold">{item.show.movie.title}</p>
              <p className="text-sm text-gray-500">{timeFormat(item.show.movie.runtime)}</p>
              <p className="text-sm text-gray-500 mt-auto">{dateFormat(item.show.showDateTime)}</p>
            </div>
          </div>
          <div className="flex flex-col md:items-end md:text-right p-4">
            <div className="flex items-center gap-4">
              <p className="text-2xl font-semibold mb-3">{currency}{item.amount}</p>
              {!item.isPaid && <button className="px-4 py-1.5 bg-primary rounded-full text-sm cursor-pointer hover:bg-primary-dull mb-3 font-medium">Pay Now</button>}
            </div>
            <div className="text-sm">
              <p><span className="text-gray-400">Total Tickets:</span> {item.bookedSeats.length}</p>
              <p><span className="text-gray-400">Seat Number:</span> {item.bookedSeats.join(", ")}</p>
            </div>
          </div>
        </div>
      ))}


    </div>
  ) : <Loading />
}

export default MyBookings

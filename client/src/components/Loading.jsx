import React from 'react'

const Loading = () => {
  return (
    <div className='flex items-center justify-center h-[80vh]'>
      <div className="animate-spin rounded-full h-22 w-22 border-t-2 border-b-2 border-primary"></div>
    </div>
  )
}

export default Loading

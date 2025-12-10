import React from 'react'

const Loading = ({height='100vh'}) => {
  return (
    <div className='flex item-center justify-center h-screen'>
      <div style={{height}} className='w-10 h-10 rounded-full birder-3 border-purple-500 border-t-transparent animate-spin'>
      </div>
    </div>
  )
}

export default Loading

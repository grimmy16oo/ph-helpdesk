import React from 'react'
import Container from './Container'
function Box({datas}) {

  const pendingData = datas.filter(d => d.status == "Pending"); 
  const SubmittedData = datas.filter(d => d.status == "Submitted");
  const ReviewedData = datas.filter(d => d.status == "Reviewed");

  return (
    <>
         <Container>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div className='h-[200px] rounded-xl flex-1 bg-gray-500 py-16'>
                <h1 className='font-bold text-3xl text-center text-black'>Pending</h1>
                <p className='text-2xl text-gray-800 text-center font-semibold'>{pendingData.length}</p>
            </div>
            <div className='h-[200px] rounded-xl flex-1 bg-purple-500 py-16'>
                <h1 className='font-bold text-3xl text-center text-black'>Submitted</h1>
                <p className='text-2xl text-gray-800 text-center font-semibold'>{SubmittedData.length}</p>
            </div>
            <div className='h-[200px] rounded-xl flex-1 bg-yellow-500 py-16'>
                <h1 className='font-bold text-3xl text-center text-black'>Reviewed</h1>
                <p className='text-2xl text-gray-800 text-center font-semibold'>{ReviewedData.length}</p>
            </div>
          </div>
        </Container>
    </>
  )
}

export default Box
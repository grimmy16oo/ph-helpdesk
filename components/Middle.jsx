import React, { use } from 'react'
import Container from './Container';
import { useState } from 'react'
import Card from './Card';
import Box from './Box';

function Middle({fetchPromise}) {

  const[togglestatus,setTogglestatus] = useState('All');
  const btns = ["All", "Pending", "Submitted", "Reviewed"];

  const data = use(fetchPromise);
  const[datas,setDatas] = useState(data);

  
  const filteredData = togglestatus == "All" ? data : data.filter((d) => d.status == togglestatus)
  // console.log(filteredData);

  return (
    <>
        {/* box */}
        <Box datas={datas}></Box>

        {/* buttons */}
        <Container>
            <div className='text-right my-4'>
            
              {btns.map((btn,ind) => {
                // console.log(ind);
                return(
                  <button key={ind} 
                          onClick={() => setTogglestatus(btn)} 
                          className={`${ind == 0 && "rounded-l-md"} toggle-btn ${togglestatus == btn && "bg-purple-500! text-white!"} ${ind == btns.length-1 && "rounded-r-md"}`}
                          >{btn}</button>
                );
              })}
            </div>
        </Container>

        {/* cards */}
        <Container>
          {
            filteredData.length == 0 ? (<h2 className='font-bold text-5xl text-center m-8 text-purple-400'>No Data</h2>) 
            : (
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 my-8'>
            {
              filteredData.map((d) => (
                <Card d={d} datas={datas} setDatas={setDatas}></Card>
              ))
            }
          </div>
          )
          }
        </Container>

    </>
  )
}

export default Middle
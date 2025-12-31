import React from 'react'


function Card({d,datas,setDatas}) {
    // console.log(d);
    const handleStatus = () => {

      const currentData = datas.find((ele) => ele.ticketId == d.ticketId)
      console.log(currentData);

      const restData = datas.filter(ele => ele.ticketId != currentData.ticketId);
      console.log(restData);

      if(currentData.status == 'Pending')
        currentData.status = 'Submitted';
      else if(currentData.status == 'Submitted')
        currentData.status = 'Reviewed';

      setDatas([currentData,...restData]);
    };


  return (
    <div className="card bg-base-200 w-96 shadow-sm"  onClick={handleStatus}>
    <figure>
        <img className='h-[200px] w-[200px] rounded-full p-4'
        src={d.userImg}
        alt="Shoes" />
    </figure>
    <div className="card-body">
        <h2 className="card-title">
        <div className="badge badge-secondary">{d.priority}</div>
        <div className="badge badge-outline">{d.status}</div>
        </h2>
        <h1 className='text-2xl font-bold'>{d.subject}</h1>
        <p>{d.description}</p>
        <div className="card-actions justify-end">
        </div>
    </div>
    </div>
  )
}

export default Card
import React from 'react'
import Container from './Container'

const Navbar = () => {
  return (
    <>
    <Container>
        <div className="navbar bg-base-100 shadow-sm container mx-auto mb-6">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">PH University</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li><a>Home</a></li>
            <li><a>Student</a></li>
            <li><a>contact</a></li>
            <button className='bg-purple-300 p-2 px-4 rounded-2xl text-black'>+ New Assignment</button>
          </ul>
        </div>
      </div>
      </Container>
    </>
  )
}

export default Navbar
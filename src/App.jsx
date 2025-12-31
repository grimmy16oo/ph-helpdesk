import './App.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Container from '../components/Container'
import { Suspense, useState } from 'react'
import Middle from '../components/Middle'

  const fetchData = async() => {
    const result = await fetch('data.json');
    return result.json();
  };

function App() {

  const fetchPromise = fetchData();

  return (
    <>
        <Navbar></Navbar>

        <Suspense fallback={"loading.."}>
          <Middle fetchPromise={fetchPromise}></Middle>
        </Suspense>

        <Footer></Footer>
    </>
  )
}

export default App

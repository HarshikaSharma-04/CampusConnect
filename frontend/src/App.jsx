import { useState } from 'react'
import { Routes, Route } from "react-router-dom"

import LoginPage from './Pages/LoginPage'
import HomePage from './Pages/HomePage'
import Navbar from './Components/Navbar'
import EventPage from './Pages/EventsPage'
import EvenDetail from './Pages/EventDetailPage'
import AdminProfile from './Pages/AdminProfile'


function App() {
  

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/home' element={<HomePage/>}/>
      <Route path='/login' element={<LoginPage/>}/>
      <Route path='/events' element={<EventPage/>}/>
      <Route path='/contact' element={<EventPage/>}/>
      <Route path='/profile' element={<AdminProfile/>}/>
      <Route path='/events/:id' element={<EvenDetail/>}/>
    </Routes>
    </>
  )
}

export default App

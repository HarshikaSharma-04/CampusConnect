import { useState } from 'react'
import { Routes, Route, Navigate } from "react-router-dom"


import LoginPage from './Pages/LoginPage'
import HomePage from './Pages/HomePage'
import Navbar from './Components/Navbar'
import EventPage from './Pages/EventsPage'
import EventDetail from './Pages/EventDetailPage'
import AdminProfile from './Pages/admin/AdminProfile'
import Admin from './Pages/admin/Admin'
import AddEvent from './Pages/admin/AddEvent'
import UpdateEvent from './Pages/admin/UpdateEvent'


function App() {
  

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path='/home' element={<HomePage/>}/>
      <Route path='/login' element={<LoginPage/>}/>
      <Route path='/events' element={<EventPage/>}/>
      <Route path='/contact' element={<EventPage/>}/>
      <Route path="/events/:id" element={<EventDetail/>} />

      <Route path="/admin" element={<Admin />} />
      <Route path="/admin/add-event" element={<AddEvent />} />
     <Route path="/admin/edit/:id" element={<UpdateEvent />} />
     <Route path="/admin/profile" element={<AdminProfile />} />

     <Route path="*" element={<h1 className="p-6">Page Not Found</h1>} />
 
    </Routes>
    </>
  )
}

export default App

import { useState } from 'react'
import Button from '../Components/Button'


function App() {
  

  return (
    <>
      <div className="w-full h-screen flex justify-center items-center">
        <div className='flex justify-center items-center'>
            <div className='flex flex-col items-center justify-center max-w-4xl w-full bg-gradient-to-br from-amber-100 to-yellow-200 rounded-3xl px-20 py-15 shadow-lg sm:px-25 sm:py-20 md:px-30 md:py-20 lg:px-50 lg:py-40'>
                <div className="text-4xl">
                    Connecting Campus.
                </div>
                <div className="text-2xl">
                   Empowering Students.
                </div>
                <div className='p-4'>
                    <Button/>
                </div>
            </div>
            
        </div>
      </div>
    </>
  )
}

export default App

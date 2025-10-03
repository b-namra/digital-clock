import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'



function DigitalWatch() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours()
  const isnight = hours>=19 ||hours<6

  return (
    <body className='bg-gray-900 flex items-center justify-center min-h-screen'>
    <div className='flex flex-col items-center justify-center bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 rounded-3xl shadow-2xl p-10'>
      <h1 className='text-7xl font-mono mb-6 text-white'>{time.toLocaleTimeString()}</h1>
      <p className='text-3xl font-mono mb-6 text-white'>{isnight ? "Good night 🌙" :"Good day☀️"}</p>
      <p className='text-3xl font-mono mb-6 text-white px-[-5px]'>{time.toLocaleDateString()}</p>

    </div></body>

  );

}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DigitalWatch />
  </StrictMode>,
)

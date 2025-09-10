import { useCallback, useState, useEffect, useRef } from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [charAllowed, setCharAllowed] = useState(false)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(()=> {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (charAllowed) str += "!#$%&()<=>{|}"
    if (numberAllowed) str += "0123456789"

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char);

    }
    setPassword(pass)

  }, [length, charAllowed, numberAllowed, setPassword])

  const copyToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{passwordGenerator()}, [numberAllowed,length,charAllowed,passwordGenerator])
  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg p-4 my-8 bg-gray-500 font-bold text-3xl text-white'>
      Password Generator
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" value={password} className="outline-none w-full py-1 px-3 font-semibold text-2xl text-center bg-white text-gray-500" placeholder='Password' readOnly ref={passwordRef} />
        <button className='bg-blue-600 text-white p-2  shrink-0 font-semibold text-xl text-center hover:bg-blue-400' onClick={copyToClipboard}>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range" value={length} className="cursor-pointer outline-none" onChange={(e) => {setLength(e.target.value)}} />
          <label htmlFor="length" className='text-black'>Length:  {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkBox" value={charAllowed} className="cursor-pointer outline-none" onChange={() => {setCharAllowed((prev) => !prev)}} />
          <label htmlFor="charAllowed" className='text-black'>Character</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkBox" value={numberAllowed} className="cursor-pointer outline-none"onChange={() => {setNumberAllowed((prev) => !prev)}} />
          <label htmlFor="numberAllowed" className='text-black'>Numbers</label>
        </div>
      </div>
    </div>
  )
}

export default App

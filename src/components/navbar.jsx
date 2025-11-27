import React from 'react'

const navbar = ({input,setinput,sort,setsort}) => {
  return (
   <div className='navbar'>
    <h2>Wibe'<span>s</span> Movies</h2>
    <div className='controls'>
        <input className='input' type="text" placeholder='Search movies here...' value={input} onChange={(e)=>setinput(e.target.value)}/>
        <select className='select' value={sort} onChange={(e)=>setsort(e.target.value)}>
            <option value="">Sort by Year</option>
            <option value="asen">Sort by Asending</option>
            <option value="desen">Sort by Desending</option>
        </select>
      
    </div>
   </div>
  )
}

export default navbar

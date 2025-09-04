import React, { useEffect, useState } from 'react'

function Effect() {
    //state syntax
    const[name,setName]=useState('');

    useEffect(()=>{
        const saved=localStorage.getItem('name');
        if(saved)setName(saved);
    },[]
);
    const handleChange=(e)=>{
        setName(e.target.value);
        //get name from value from and store in local storage web brower
        localStorage.setItem('name',e.target.value);
    }
  return (
    <div >
      <input type='text' placeholder='Enter your Name' value={name} onChange={handleChange}/>
      <p>Hello {name|| 'Stranger'}</p>
    </div>
  )
}

export default Effect

import React, { useState } from 'react'

function Toggle() {
    const[isDark,setDark]=useState(false);
  return (
    <div style={{
        backgroundColor:isDark?'#06a9f4ff':'#e2a2ccff',
        color:isDark?'#f0cde5ff':'#075113ff',
        height:'100vh',
        textAlign:'center',
        padding:50
    }
    }>
      <h3>{isDark?'Dark theme':'Light theme'}</h3>
      <button onClick={()=>setDark(!isDark)}>Toggle theme</button>
    </div>
  )
}

export default Toggle

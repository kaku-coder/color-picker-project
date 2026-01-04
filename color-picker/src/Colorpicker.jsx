import React, { useState } from 'react'
import './Colorpicker.css'


const Colorpicker = () => {

    const [color, setColor] = useState("#ffffff")
    const[textcolor,setTextcolor] = useState("#000000")


  return (
    <div className='color-picker-contenor' >
      <h1>Color Picker</h1>
      <div className='color-picker-display' style={{backgroundColor:color}}>
        <p style={{color:textcolor}} className='selected-color'>
            selected color : {color}
        </p>
      </div>
      <div>
          <label htmlFor="">Select backgorund  color : </label>
      <input type="color" onChange={(e)=>{
        setColor(e.target.value)
      }}/>
      </div>
      <div className='textcolor'>
      <label htmlFor="">Select font color</label>
      <input onChange={(e)=>{
setTextcolor(e.target.value)
      }} type="color" name="" id="" />
      </div>
    </div >
  )
}

export default Colorpicker

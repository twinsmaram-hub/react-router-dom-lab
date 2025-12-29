import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'

function MailboxForm() {
     const [formData, setFormData] = useState({
        owner:'',
        size:'small',
    })
// 1. Create a form and add handleSubmit to form that prevents default
  // 2. create a state for formData that is an object
//   3. for each input add the value as formData.something
//   4. create handleChange for input values
const navigate= useNavigate()

async function handleSubmit(event){
 event.preventDefault()
    try {
      const createMaibox = await axios.post(`${import.meta.env.VITE_API_URL}/mailboxes`, formData)

    navigate('/mailboxes')

    } catch (error) {
      console.log(error)
    }
    
}

function handleChange(event){
    try {
          setFormData({...formData, [event.target.name] : event.target.value})

    } catch (error) {
      console.log(error)

    }
  }
 useEffect(()=>{console.log(formData)})
  return (

    <div >
    <h1>New Mailbox</h1>  
   <form onSubmit={handleSubmit}>
    <label htmlFor="name">Enter a Boxholder:</label>
    <input onChange={handleChange}  value={formData.owner} type="text"  id="owner" name="owner"/>

    <label htmlFor="size">Select a Box size</label>
     <select  onChange={handleChange} value={formData.size} id="size" name='size'>
     <option value="small">Small</option>
     <option value="medium">Medium</option>
     <option value="large">Large</option>
     </select>

    <button type="submit">Submit</button> 
    </form> 
    </div>
  )
}

export default MailboxForm

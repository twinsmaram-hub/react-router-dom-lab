import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router'

function MailboxList() {
    const [mailbox, setMailbox] = useState([])
  async function getMailbox(){
   const allMailbox = await axios.get(`${import.meta.env.VITE_API_URL}/mailboxes`)
    setMailbox(allMailbox.data)
  }
    useEffect(()=>{
    getMailbox()
  },[])
  return (
    <div >
      <h1>Mailbox List</h1>
       {mailbox.map((oneMailbox)=>
            <div key={mailbox._id}>
                <Link to={`/mailboxes/${oneMailbox._id}`}> {oneMailbox.owner}</Link>
            </div>
          )}
    </div>
  )
}

export default MailboxList

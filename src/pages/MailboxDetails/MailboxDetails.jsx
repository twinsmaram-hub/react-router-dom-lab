import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router'
import { useState, useEffect } from 'react'

function MailboxDetails() {
 const [mailbox, setMailbox]  = useState(null)
 const {mailboxId}= useParams()
  console.log(mailboxId)

  async function getMailbox() {
    const foundMailbox=await axios.get(import.meta.env.VITE_API_URL+'/mailboxes/'+mailboxId)
    setMailbox(foundMailbox.data)
  }
    useEffect(() => { getMailbox() }, [mailboxId])

   

    return (
        <div >
            <h1>Mailbox Details</h1>
            {!mailbox
            ? <h2>Loading...</h2>
            :
            <div>  
            <p><strong>Boxholder:</strong> {mailbox.owner}</p>
            <p><strong>Box size:</strong> {mailbox.size}</p>
            </div>
          
            }
        </div>
    )
}

export default MailboxDetails

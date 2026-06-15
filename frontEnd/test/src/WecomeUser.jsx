import React, { useState } from 'react'

export default function WelcomeUser() {
    const [name, setName] = useState('')
  return (
    <div>
<input type="text" value={name} onChange={e =>setName(e.target.value)} placeholder='EnterName' />
<h2>Welcome , {name}</h2>
    </div>
  )
}

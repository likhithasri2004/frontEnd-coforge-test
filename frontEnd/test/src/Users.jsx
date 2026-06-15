import React, { useEffect, useState } from 'react'
 

export default function () {
    const [users, setUsers] = useState([]);
    const [search, setsearch] = useState('');
    const [loading, setloading] = useState(true);
    const [error, seterror] = useState('')

    useEffect(() => {
        fetch("https://dummyjson.com/users")
            .then(res => res.json())
            .then(data => { setUsers(data.users), console.log(data.users)
            ; setloading(false) })
            .catch(() => { seterror("Failed to Ftch"); setloading(false) })


    }, [])

    let fillData = users.filter(u => u.firstName.toLowerCase().includes(search.toLowerCase()))

    return (
        <>



        <div>

            <input type="text" value={search} onChange={(e => setsearch(e.target.value))} />

            <div>
                {
                    fillData.map(u =>

                        <div>

                            <h4>{u.firstName}</h4>
                            <p>{u.email}</p>
                            <p>{u.phone}</p>
                        </div>
                    )
                }
            </div>
        </div>

        </>
    )
}

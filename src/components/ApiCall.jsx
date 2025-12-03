import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ApiCall = () => {

    const [userData, setUserData] = useState([])

    async function fetchUsers() {
        try {
            const response = await axios.get("https://jsonplaceholder.typicode.com/users")

            // console.log(response)
            setUserData(response.data)
        } catch (error) {
            console.log(error)
        }
    }
    console.log(userData)

    useEffect(() => {
        fetchUsers()
    }, []);


    // fetch - promise
    // axios - direct result
    return (
        <div>
            <h1>Api call</h1>

            {userData.map((user) => {
                return (
                    <div key={user.id}>
                        <span>{user.name} {user.email}</span>
                    </div>
                )
            })}
        </div>
    )
}

export default ApiCall

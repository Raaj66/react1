import React, { useEffect, useState } from 'react'

const Form = () => {
    const [formData, setFormdata] = useState({
        username: "",
        passowrd: "",
        age: "",
        email: ""
    })

    function handleChange(e) {
        setFormdata({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    function handleSubmit() {
        alert("Data submitted successfully")
    }

    function fetchData() {
        console.log("hi")
    }



    useEffect(() => {
        fetchData()


        return (() => console.log("i am exitim"))
    }, [])



    // mounting
    // Updating
    // Unmounting


    // functional componenets
    // class component
    // componentDIdMount(()=> {

    // })
    // componentDIdUpdate(()=> {

    // })
    // componentDIdUnmOunt(()=> {

    // })
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="">Username</label>
                <input type="text" name="username" onChange={handleChange} />

                <label htmlFor="">Password</label>
                <input type="text" name='passowrd' onChange={handleChange} />

                <label htmlFor="">Email</label>
                <input type="text" name='email' onChange={handleChange} />

                <label htmlFor="">Age</label>
                <input type="text" name='age' onChange={handleChange} />

                <button type='submit'>submit</button>
            </form>
        </div>
    )
}

export default Form

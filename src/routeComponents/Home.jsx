import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate()


    function navigation() {
        navigate("/contact")
    }

    return (
        <div>
            <button onClick={() => navigate("/contact")}>
                To contact
            </button>
        </div>
    )
}

export default Home

import React from 'react'

const ChildComponent = ({ count, setCount }) => {
    console.log(count)
    return (
        <div>
            {count}
            <button onClick={() => setCount(count + 5)}>Child Update</button>
            
        </div>
    )
}

export default ChildComponent

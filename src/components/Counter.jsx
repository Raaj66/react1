import React, { useState } from "react"
import "./MyFirstCss.css"
import ChildComponent from "./ChildComponent"

function MyFirstComponent() {

    const [count, setCount] = useState(0)

    console.log(count)

    return (
        <React.Fragment>
            <h1>Hi2</h1>
            <ChildComponent text="Hello" />

            <button onClick={() => setCount(count + 1)}>Increase</button>
            <button onClick={() => setCount(count - 1)}>Decrease</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </React.Fragment>
    )
}


export default MyFirstComponent

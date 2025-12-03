import { useState } from "react"
import "./MyFirstCss.css"

function MyFirstComponent() {

    const [display, setDisplay] = useState(false)

    console.log(display)

    function handleDisplay() {
        setDisplay(!display)
    }
    return (
        <div>
            {display ?
                <div style={{
                    height: 100,
                    width: 100,
                    border: "1px solid",
                    backgroundColor: "orange"
                }}></div>

                :
                <div style={{
                    height: 100,
                    width: 100,
                    border: "1px solid",
                    backgroundColor: "yellow"
                }}></div>

            }

            <button onClick={() => setDisplay(!display)}>Toggle</button>
        </div>
    )
}


export default MyFirstComponent

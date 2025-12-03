import React, { useRef } from 'react'

const RefComponent = () => {
    const inputRef = useRef(null)
    const handleFOcus = () => {
        inputRef.current.focus()
        inputRef.current.style.color = "red"
        inputRef.current.placeholder = "Enter password"
        inputRef.current.value = "5454565"
    }


    const h1Ref = useRef(null);

    const h1Handler = () => {
        h1Ref.current.style.color = "yellow"
        h1Ref.current.style.fontSize = "100px"
        h1Ref.current.style.display = "none"
    }
    return (
        <div>
            <input ref={inputRef} type="text" />
            <button onClick={handleFOcus}>Next</button>


            <br />
            <br />
            <h1 ref={h1Ref}>I am H2</h1>
            <button onClick={h1Handler}>h1 change</button>
        </div>
    )
}

export default RefComponent

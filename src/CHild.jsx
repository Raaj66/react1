import React, { useEffect } from 'react'

export const CHild = React.memo(({ text, onClick }) => {
    console.log("Children render")
    console.log(text)
    return (
        <div>
            <button onClick={onClick}> child button</button>
        </div>
    )
})

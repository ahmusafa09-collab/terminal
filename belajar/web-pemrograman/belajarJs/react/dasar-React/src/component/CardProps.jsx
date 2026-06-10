import React from "react";

const CardProps = ({ name, born}) => {
    return(
        <div style={{
            width : "300px",
            height : "120px",
            border : " 2px solid gray",
            borderRadius : "10px",
            padding : "10px"
        }}>
            <h2>
                {name}
            </h2>
            <p>{born}</p>
        </div>
    )
}

export default CardProps
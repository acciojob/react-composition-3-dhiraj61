import React, { useState } from "react";
const Tooltip = (props) => {
    const [showToolTip,setShowToolTip] = useState(false);

    return (
        <div className="tooltip" onMouseEnter={()=>{setShowToolTip(true)}} onMouseLeave={()=>{setShowToolTip(false)}}>
            {showToolTip && <span className="tooltiptext" style={{backgroundColor:"red",padding:"1rem",borderRadius:"1rem",textAlign:"center", textWrap:"wrap"}}>
                    {props.text}
                </span>}
            {props.children}

        </div>    
    )
}

export default Tooltip;
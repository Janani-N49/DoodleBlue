import React from 'react';
function Button({type='button'}){
    return(
        <>
        <button  className="search-students-button" type='submit'>
            {children}

        </button>
        </>
    )
}
export default Button
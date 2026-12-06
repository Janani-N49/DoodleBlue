import React from "react";
function FormInput({ label,type}){
    return(
        <>
        <div className='input-group'>
            <label>
                {label}
            </label>
            <input type={type} {...register} className='form-input'/>
            {error && <p className="error">{error}</p>}
        </div>
        </>
    )
}
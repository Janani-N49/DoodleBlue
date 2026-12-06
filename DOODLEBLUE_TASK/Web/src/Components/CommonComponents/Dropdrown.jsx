function DropDown({ label, register, error, options}) {
    return (
        <div className="input-group">
            <label>{label}</label>

            <select {...register} className="form-input">
                <option value="">Select City</option>

                {option.map((city) => (
                    <option key={city} value={city}>
                        {city}
                    </option>
                ))}
            </select>
        </div>
    )
}
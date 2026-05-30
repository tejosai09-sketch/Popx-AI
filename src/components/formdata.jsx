const FormInput = ({
    label,
    name,
    type,
    value,
    placeholder,
    onChange
}) => (
    <div className="input-group">
        <label>{label}</label>
        <input type={type} value={value} placeholder={placeholder} onChange={onChange} />
    </div>
)

export default FormInput;
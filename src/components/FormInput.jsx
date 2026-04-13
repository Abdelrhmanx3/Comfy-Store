const FormInput = ({ label, name, type, defaultValue, size,placeholder }) => {
  return (
    <div className='form-control'>
      <div>
      <label htmlFor={name} className='label'>
        <span className='label-text capitalize'>{label}</span>
      </label>
      </div>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        className={`input input-bordered ${size}`}
        placeholder={placeholder}
      />
    </div>
  );
};
export default FormInput;

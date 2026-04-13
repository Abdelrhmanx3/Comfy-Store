const FormCheckbox = ({ label, name, defaultValue, size }) => {
  return (
    <div className="form-control flex flex-col justify-center items-center gap-y-2">
      <div>
      <label htmlFor={name} className="label cursor-pointer">
        <span className="label-text capitalize">{label}</span>
      </label>
      </div>
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultValue}
        className={`checkbox checkbox-primary ${size}`}
      />
    </div>
  );
};
export default FormCheckbox;

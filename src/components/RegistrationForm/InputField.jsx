import React from "react";

const InputField = ({ label, type, register, error }) => {
  return (
    <div className="form-group">
      <label className="form-label">{label}:</label>
      <input type={type} {...register} className="form-input" />
      {error && <p className="error-text">{error.message}</p>}
    </div>
  );
};

export default InputField;

import * as React from "react";
import "./styles.css";

export const RadioGroup = ({ onChange, selected, children }) => {

  const RadioOptions = React.Children.map(children, (child) =>
    React.cloneElement(child, {
      checked: child.props.value === selected, 
      onChange, 
    })
  );

  return <div className="RadioGroup">{RadioOptions}</div>;
};

export const RadioOption = ({ value, checked, onChange, children, name }) => {
  return (
    <div className="RadioOption">
      <input
        id={value}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(e.target.value)} 
      />
      <label htmlFor={value}>{children}</label>
    </div>
  );
};

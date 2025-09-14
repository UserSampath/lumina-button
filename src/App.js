import React from "react";
import "./App.css";

const LuminaButton = ({
  label = "Button",
  onClick,
  type = "button",
  disabled = false,
  className = "",
  variant = "primary",
  size = "medium",
  color,
  backgroundColor,
  rounded = "md",
  leftIcon,
  rightIcon,
  loading = false,
  glow = false,
  gradient = "",
  animation,
  fullWidth = false,
  outline = false,  
   hoverEffect = "",
   shadow = "",
}) => {
  return (
   <button
  type={type}
  onClick={onClick}
  disabled={disabled || loading}
  className={`lumina-btn ${variant} ${size} rounded-${rounded} 
    ${glow ? "glow" : ""} ${gradient ? `gradient-${gradient}` : ""} 
    ${animation ? `anim-${animation}` : ""} 
     ${shadow ? `shadow-${shadow}` : ""} 
    ${hoverEffect ? `hover-${hoverEffect}` : ""} 
    ${fullWidth ? "full" : ""} ${outline ? `outline-${variant}` : variant} ${className}`}
  style={{ color: color, backgroundColor: backgroundColor }}
>
  <span style={{ visibility: loading ? "hidden" : "visible", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
    {leftIcon && <span className="icon-left">{leftIcon}</span>}
    {label}
    {rightIcon && <span className="icon-right">{rightIcon}</span>}
  </span>
  {loading && <span className="loader" style={{ position: "absolute" }}></span>}
</button>

  );
};

export default LuminaButton;

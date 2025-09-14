// src/types/lumina-button.d.ts
import { FC, ReactNode, ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "light"
  | "dark"
  | "link"
  | "ghost";

export type ButtonSize = "small" | "medium" | "large";

export type RoundedSize = "none" | "sm" | "md" | "lg" | "xl" | "full";

export type AnimationType = "pulse" | "wave" | "bounce";

export type HoverEffect = "fill" | "scale" | "shadow" | "glow" | "wave" | "fade" | "";

export type ShadowSize = "sm" | "md" | "lg" | "xl" | "";

export type GradientVariant =
  | ""
  | "indigo"
  | "blue"
  | "green"
  | "orange"
  | "pink"
  | "dark"
  | "aqua"
  | "sunset"
  | "violet"
  | "rose"
  | "neon"
  | "silver"
  | "earth"
  | "rainbow";

export interface LuminaButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: string;
  backgroundColor?: string;
  rounded?: RoundedSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
  glow?: boolean;
  gradient?: GradientVariant;
  animation?: AnimationType;
  fullWidth?: boolean;
  outline?: boolean;
  hoverEffect?: HoverEffect;
  shadow?: ShadowSize;
}

declare const LuminaButton: FC<LuminaButtonProps>;

export default LuminaButton;
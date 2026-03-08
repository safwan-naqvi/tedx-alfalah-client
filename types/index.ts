export interface Position {
  x: number;
  y: number;
}

export interface EyeProps {
  size?: number;
  pupilSize?: number;
  className?: string;
  trackingRadius?: number;
}

export interface FloatingButtonProps {
  label: string;
  href: string;
  position: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
  };
  delay?: number;
  variant?: "outline" | "filled";
}

export interface MousePosition {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
}

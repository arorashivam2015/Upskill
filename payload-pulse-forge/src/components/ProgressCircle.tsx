
import React from "react";
import { cn } from "@/lib/utils";

interface ProgressCircleProps {
  size?: number;
  progress: number;
  strokeWidth?: number;
  className?: string;
  showAnimation?: boolean;
  color?: string;
}

const ProgressCircle: React.FC<ProgressCircleProps> = ({
  size = 120,
  progress = 0,
  strokeWidth = 4,
  className,
  showAnimation = false,
  color = "#10b981",
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={cn(showAnimation && "animate-progress-rotate")}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke="rgba(255, 255, 255, 0.1)"
          fill="transparent"
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={color}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          fill="transparent"
          className="transition-all duration-300 ease-in-out"
        />
      </svg>
      
      {/* Progress percentage text */}
      <div className="absolute flex items-center justify-center text-center">
        <span className="font-mono text-lg font-medium">
          {showAnimation ? Math.round(progress) : progress === 100 ? 100 : 0}%
        </span>
      </div>
      
      {/* Optional pulsing dot at the current progress position */}
      {showAnimation && (
        <span
          className="absolute w-2 h-2 rounded-full animate-pulse-glow"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}, 0 0 5px ${color}`,
            top: size / 2 - radius * Math.sin(2 * Math.PI * progress / 100) - 2,
            left: size / 2 + radius * Math.cos(2 * Math.PI * progress / 100) - 2,
          }}
        />
      )}
    </div>
  );
};

export default ProgressCircle;

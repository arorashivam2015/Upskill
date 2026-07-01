
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import ProgressCircle from "./ProgressCircle";
import SelectionOptions from "./SelectionOptions";

interface SecurityCardProps {
  title: string;
  initialMessage: string;
  inProgressMessage: string;
  completedMessage: string;
  className?: string;
  color?: string;
  selectionOptions?: Array<{ id: string; label: string }>;
}

const SecurityCard: React.FC<SecurityCardProps> = ({
  title,
  initialMessage,
  inProgressMessage,
  completedMessage,
  className,
  color = "#4f46e5",
  selectionOptions = [],
}) => {
  const [status, setStatus] = useState<"idle" | "in-progress" | "completed">("idle");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState(initialMessage);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [showOptions, setShowOptions] = useState(false);

  const handleSelectedOptionsChange = (newSelectedOptions: string[]) => {
    setSelectedOptions(newSelectedOptions);
    console.log("Selected options changed:", newSelectedOptions);
  };

  const handleAction = () => {
    if (status === "in-progress" || selectedOptions.length === 0) return;
    
    setStatus("in-progress");
    setMessage(inProgressMessage);
    setProgress(0);
    setShowOptions(false); // Hide options when starting

    // Animate progress
    const duration = 5000; // 5 seconds
    const interval = 50; // update every 50ms
    const steps = duration / interval;
    const increment = 100 / steps;
    
    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        clearInterval(timer);
        setProgress(100);
        setStatus("completed");
        setMessage(completedMessage);
      } else {
        setProgress(currentProgress);
      }
    }, interval);
  };

  const toggleOptions = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (status !== "in-progress") {
      setShowOptions(!showOptions);
      console.log("Toggling options:", !showOptions);
    }
  };

  // Get selected option labels
  const getSelectedLabels = () => {
    return selectionOptions
      .filter(option => selectedOptions.includes(option.id))
      .map(option => option.label);
  };

  return (
    <div 
      className={cn(
        "security-card relative p-6 rounded-xl cursor-pointer group min-h-[320px] flex flex-col",
        status === "completed" && "border-security-success/30",
        className
      )}
    >
      <div className="flex flex-col items-center justify-between h-full">
        <h3 
          className="text-xl font-semibold text-white text-center mb-4 tracking-wide w-full cursor-pointer hover:text-security-accent/80 transition-colors"
          onClick={toggleOptions}
        >
          {title}
        </h3>
        
        {selectionOptions.length > 0 && showOptions && (
          <div className="w-full mb-4 max-h-28 overflow-y-auto scrollbar-thin scrollbar-thumb-security-accent/20 scrollbar-track-transparent pr-2">
            <SelectionOptions
              options={selectionOptions}
              selectedOptions={selectedOptions}
              onChange={handleSelectedOptionsChange}
            />
          </div>
        )}
        
        <div className="my-2 flex justify-center items-center flex-grow">
          <ProgressCircle 
            size={120} 
            progress={progress} 
            showAnimation={status === "in-progress"}
            color={status === "completed" ? "#10b981" : color}
          />
        </div>
        
        <span 
          className={cn(
            "transition-all duration-300 min-h-6 text-sm font-medium text-center tracking-wider mt-4 uppercase",
            status === "idle" && "text-security-muted",
            status === "in-progress" && "text-security-text animate-pulse",
            status === "completed" && "text-security-success"
          )}
        >
          {message}
        </span>
        
        {/* Selected options display */}
        {selectedOptions.length > 0 && !showOptions && (
          <div className="mt-2 w-full">
            <div className="text-xs text-security-text/70 text-center">
              <p className="mb-1 text-security-accent/80">Selected options:</p>
              <p className="font-mono">{getSelectedLabels().join(", ")}</p>
            </div>
          </div>
        )}
        
        {/* Action button at the bottom */}
        {selectionOptions.length > 0 && (
          <button
            onClick={handleAction}
            disabled={status === "in-progress" || selectedOptions.length === 0}
            className={cn(
              "mt-4 w-full py-2 px-4 rounded text-xs uppercase tracking-wider transition-all",
              selectedOptions.length === 0 
                ? "bg-security-muted/20 text-security-muted cursor-not-allowed"
                : status === "in-progress" 
                  ? "bg-security-accent/50 text-white cursor-not-allowed"
                  : status === "completed"
                    ? "bg-security-success/20 text-security-success hover:bg-security-success/30"
                    : "bg-security-accent/20 text-security-text hover:bg-security-accent/30"
            )}
          >
            {status === "idle" ? "Start" : status === "in-progress" ? "Processing..." : "Complete"}
          </button>
        )}
      </div>

      {/* Glowing overlay on hover and active states */}
      <div 
        className={cn(
          "absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300",
          "group-hover:opacity-20 bg-gradient-to-br",
          status === "completed" ? "from-security-success/50 to-security-success/5" :
          "from-security-accent/50 to-security-accent/5"
        )}
      />
    </div>
  );
};

export default SecurityCard;

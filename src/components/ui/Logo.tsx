import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Logo: React.FC<LogoProps> = ({ className = "" }) => {


  return (
    <div className={`flex items-center gap-2 ${className}`}>
     
      {/* Logo Text */}
      <span className="font-bold text-white text-base sm:text-lg md:text-xl">
        TalentFlow
      </span>
    </div>
  );
};

export default Logo;

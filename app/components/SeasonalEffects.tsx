"use client";
import React, { useEffect, useState } from "react";

import { Snowflake } from "lucide-react";

export default function SeasonalEffects() {
  const [theme, setTheme] = useState<string>("christmas");
  const [elements, setElements] = useState<
    { id: number; left: number; duration: number; delay: number; size: number }[]
  >([]);

  

  useEffect(() => {
    // 2. Generate particles if a theme is active
    if (theme === "none") {
        setElements([]);
        return;
    }

    const count = theme === "christmas" ? 50 : 30; // Fewer particles for other themes
    
    const newElements = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 5,
      size: Math.random() * 6 + 12, // 9-21px size (Random mix of tiny and small)
    }));
    setElements(newElements);
  }, [theme]);

  if (theme === "none") return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden" aria-hidden="true">
      {elements.map((el) => (
        <React.Fragment key={el.id}>
            {/* CHRISTMAS SNOW */}
            {theme === "christmas" && (
                <Snowflake
                className="absolute top-[-20px] text-white opacity-80 animate-snow"
                size={el.size}
                style={{
                    left: `${el.left}%`,
                    animationDuration: `${el.duration}s`,
                    animationDelay: `${el.delay}s`,
                }}
                />
            )}
        </React.Fragment>
      ))}
    </div>
  );
}

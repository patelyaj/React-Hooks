// simple usecase: performing an action on mount and state change
import React, { useState, useEffect } from "react";

export function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    
    // 1. Setup: Add event listener
    window.addEventListener("resize", handleResize);

    // 2. Cleanup: Remove listener when component unmounts
    // This prevents memory leaks!
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Empty array means this runs ONLY on mount and unmount

  return <div>Window width: {width}</div>;
}

// useEffect dependency behavior:
// useEffect(() => {})          -> Runs on every render
// useEffect(() => {}, [])      -> Runs only once (on mount)
// useEffect(() => {}, [val])   -> Runs on mount + whenever 'val' changes
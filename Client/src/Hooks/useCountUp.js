import { useEffect, useState } from "react";

const useCountUp = (target, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const numericTarget = Number(target);
    if (isNaN(numericTarget)) return;

    let startTime = null;
    let animationId = null;  // ← track animation to cancel if needed

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      const eased = 1 - Math.pow(1 - percentage, 3);

      const current = Math.floor(eased * numericTarget);
      // ↑ removed startValue — was never defined, caused the bug!
      // ↑ using numericTarget not target

      setCount(current);

      if (percentage < 1) {
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(numericTarget);  // ← land exactly on target
      }
    };

    animationId = requestAnimationFrame(animate);

    // ✅ cleanup — cancels animation if component unmounts
    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };

  }, [target, duration]);

  return count;
};

export default useCountUp;
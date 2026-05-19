import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect } from 'react';

export default function CursorGlow() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      id="cursor-glow"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      style={{
        background: `radial-gradient(300px circle at ${cursorX}px ${cursorY}px, rgba(0, 210, 255, 0.07), transparent 80%)`,
      }}
    />
  );
}

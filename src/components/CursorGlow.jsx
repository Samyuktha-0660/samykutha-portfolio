
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      className="cursor-glow"
      animate={{
        x: position.x - 150,
        y: position.y - 150,
        opacity: visible ? 1 : 0,
      }}
      transition={{ type: "spring", stiffness: 80, damping: 20 }}
    />
  );
}

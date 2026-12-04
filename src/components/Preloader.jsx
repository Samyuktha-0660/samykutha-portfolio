
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1800;

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const value = Math.min(
        Math.round((elapsed / duration) * 100),
        100
      );

      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 350);
      }
    }, 25);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="preloader-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.div
              className="preloader-logo"
              initial={{ letterSpacing: "15px" }}
              animate={{ letterSpacing: "5px" }}
              transition={{ duration: 1 }}
            >
              SAMYUKTHA <span>VISWANATHAN</span>
            </motion.div>

            <p>CREATIVE DEVELOPER PORTFOLIO</p>

            <div className="loader-track">
              <motion.div
                className="loader-progress"
                animate={{ width: `${progress}%` }}
              />
            </div>

            <div className="loader-bottom">
              <span>INITIALIZING EXPERIENCE</span>
              <span>{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

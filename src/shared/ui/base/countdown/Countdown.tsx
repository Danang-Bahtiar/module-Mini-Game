import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type CountdownProps = {
  initialTime: number;
  onTimeUp: () => void;
};

export const Countdown = ({ initialTime, onTimeUp }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp(); // ⏰ Notify parent
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={timeLeft}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.3 }}
        className="text-2xl font-bold text-center text-red-500"
      >
        {timeLeft}
      </motion.div>
    </AnimatePresence>
  );
};

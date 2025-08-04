import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type QuestionProps = {
  question: string[];
  delay: number;
};

const Question = ({ question, delay }: QuestionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < question.length - 1) {
      const timeout = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, question.length, delay]);

  const displayItem = question[currentIndex];

  return (
    <div className="mg-text-9xl mg-font-bold mg-h-32 mg-flex mg-items-center mg-justify-center mg-mb-8 mg-mt-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {displayItem}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Question;

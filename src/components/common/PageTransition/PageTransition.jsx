import { useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";

// Fades each page in when the visitor moves to another URL.
export default function PageTransition({ children }) {
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

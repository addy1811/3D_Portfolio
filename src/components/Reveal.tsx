import { motion } from "framer-motion";

/** Fades content up as it scrolls into view. */
export default function Reveal({
  reduced,
  className,
  children,
}: {
  reduced: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  // A plain element, so no hidden starting style can be left behind.
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

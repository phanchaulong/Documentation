import { motion } from "framer-motion";
import { Button } from "@wikex/ui";

export default function HomePage() {
  return (
    <main className="p-8">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold">
        WIKEX Web
      </motion.h1>
      <Button>Get Started</Button>
    </main>
  );
}

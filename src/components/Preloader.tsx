import { useState, useEffect, useContext } from "react";
import { Flame } from "lucide-react";
import { fetchApiDetails } from "@/lib/utils";
import { Context } from "../context/context";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const [show, setShow] = useState(true);
  const Datacontext = useContext(Context);
  const { setApiData } = Datacontext!;
  useEffect(() => {
    const fetchdata = async () => {
      try {
        const data = await fetchApiDetails();
        if (data) {
          setApiData(data);
        }
      } catch (error) {
        console.error("Failed to fetch API details", error);
      } finally {
        // Hide preloader and notify parent that loading is complete
        setShow(false);
        onComplete();
      }
    };
    fetchdata();
  }, [onComplete, setApiData]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
        >
          <div className="relative flex items-center justify-center">
            {/* Spinning ring */}
            <div className="absolute h-24 w-24 rounded-full border-2 border-border" />
            <div
              className="absolute h-24 w-24 animate-spin rounded-full border-2 border-transparent border-t-destructive"
              style={{ animationDuration: "1.2s" }}
            />

            {/* Logo in center */}
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive">
              <Flame className="h-7 w-7 text-destructive-foreground" />
            </div>
          </div>

          <p className="absolute bottom-1/3 text-sm font-medium text-muted-foreground">
            Loading SolBurner...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import { CheckCircle2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface BurnSuccessProps {
  count: number;
  totalSol: number;
  onReset: () => void;
}

export const BurnSuccess = ({ count, totalSol,  onReset }: BurnSuccessProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-xl p-8 text-center space-y-4"
    >
      <div className="flex justify-center">
        <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle2 className="h-8 w-8 text-success" />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold">Tokens Burned Successfully!</h3>
        <p className="text-muted-foreground mt-1">
          {count} token account{count !== 1 ? "s" : ""} closed
        </p>
      </div>

      <div className="bg-success/5 border border-success/20 rounded-lg p-4">
        <p className="text-sm text-muted-foreground">SOL Recovered</p>
        <p className="text-3xl font-bold text-success">~{totalSol.toFixed(4)} SOL</p>
      </div>
    </motion.div>
  );
};

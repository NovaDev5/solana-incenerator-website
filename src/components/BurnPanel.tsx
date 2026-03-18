import { Flame, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface BurnPanelProps {
  selectedCount: number;
  totalSol: number;
  onBurn: () => void;
  isBurning: boolean;
}

export const BurnPanel = ({ selectedCount, totalSol, onBurn, isBurning }: BurnPanelProps) => {
  if (selectedCount === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-xl p-4 space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Selected accounts</p>
          <p className="text-2xl font-bold">{selectedCount}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">You'll receive</p>
          <p className="text-2xl font-bold text-success">
            ~{totalSol.toFixed(4)} SOL
          </p>
        </div>
      </div>

      <button
        onClick={onBurn}
        disabled={isBurning}
        className="w-full flex items-center justify-center gap-2 h-12 rounded-lg bg-destructive text-destructive-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {isBurning ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Flame className="h-4 w-4" />
        )}
        {isBurning ? "Burning Tokens..." : `Burn ${selectedCount} Token${selectedCount !== 1 ? "s" : ""}`}
      </button>
    </motion.div>
  );
};

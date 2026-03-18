import { useState } from "react";
import { TokenInfo } from "@/lib/utils";
import { Check, Coins } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TokenListProps {
  tokens: TokenInfo[];
  selected: Set<string>;
  onToggle: (tokenAccount: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
}

export const TokenList = ({ tokens, selected, onToggle, onSelectAll, onDeselectAll }: TokenListProps) => {
  const allSelected = tokens.length > 0 && selected.size === tokens.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {tokens.length} token{tokens.length !== 1 ? "s" : ""} found (≤ $1)
        </p>
        <button
          onClick={allSelected ? onDeselectAll : onSelectAll}
          className="text-sm font-medium text-primary hover:underline transition-colors"
        >
          {allSelected ? "Deselect All" : "Select All"}
        </button>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
        <AnimatePresence>
          {tokens.map((token, i) => {
            const isSelected = selected.has(token.tokenAccount);
            return (
              <motion.button
                key={token.tokenAccount}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => onToggle(token.tokenAccount)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${
                  isSelected
                    ? "border-primary/50 bg-primary/5"
                    : "border-border hover:border-border/80 hover:bg-accent/50"
                }`}
              >
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                    isSelected
                      ? "bg-primary border-primary"
                      : "border-muted-foreground/30"
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
                </div>

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary overflow-hidden">
                  {token.logoURI ? (
                    <img
                      src={token.logoURI}
                      alt={token.symbol}
                      className="h-8 w-8 rounded-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                        (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
                      }}
                    />
                  ) : null}
                  <Coins className={`h-4 w-4 text-muted-foreground ${token.logoURI ? "hidden" : ""}`} />
                </div>

                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium truncate">{token.symbol}</p>
                  <p className="text-xs text-muted-foreground truncate">{token.name}</p>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-sm font-medium">
                    {token.balance > 0 ? token.balance.toLocaleString(undefined, { maximumFractionDigits: 4 }) : "0"}
                  </p>
                </div>

                {isSelected && (
                  <div className="text-xs font-medium text-success shrink-0">
                    +0.002 SOL
                  </div>
                )}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

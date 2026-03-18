import { Flame } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { WalletButton } from "./WalletButton";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive">
            <Flame className="h-4 w-4 text-destructive-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight">SolBurner</span>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <WalletButton />
        </div>
      </div>
    </header>
  );
};

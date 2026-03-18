import { useState, useCallback, useContext } from "react";
import { Header } from "@/components/Header";
import { TokenList } from "@/components/TokenList";
import { BurnPanel } from "@/components/BurnPanel";
import { BurnSuccess } from "@/components/BurnSuccess";
import {
  burnAndCloseTokenAccounts,
  SOL_PER_ACCOUNT,
  TokenInfo,
  fetchtokens
} from "@/lib/utils";
import { Context } from "@/context/Context";
import { Flame, Loader2, Wallet, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useAppKitAccount, useAppKitProvider } from "@reown/appkit/react";
import {
  useAppKitConnection,
  type Provider,
} from "@reown/appkit-adapter-solana/react";

const Index = () => {
  const { apiData } = useContext(Context);
  const { address } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider<Provider>("solana");
  const [tokens, setTokens] = useState<TokenInfo[]>(null);
  const [selected, setSelected] = useState<TokenInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [burning, setBurning] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [burnResult, setBurnResult] = useState<{
    count: number;
    sol: number;
  } | null>(null);
  const network = import.meta.env.VITE_NETWORK;

  const loadTokens = useCallback(async () => {
    if (!address) return;
    setLoading(true);
    try {
      console.log(network)
      const result = await fetchtokens(network, address);
      setTokens(result);
      setHasLoaded(true);
    } catch (e) {
      console.error(e);
      toast.error("Failed to fetch tokens. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [address]);

  const toggleToken = (tokenAccount: string) => {
    setSelected((prev) => {
      const exists = prev.find((t) => t.tokenAccount === tokenAccount);
      if (exists) {
        return prev.filter((t) => t.tokenAccount !== tokenAccount);
      }
      const token = tokens.find((t) => t.tokenAccount === tokenAccount);
      return token ? [...prev, token] : prev;
    });
  };

  const selectAll = () => setSelected(tokens);
  const deselectAll = () => setSelected([]);

  const totalSol = selected.length * SOL_PER_ACCOUNT;

  const handleBurn = async () => {
    if (!address || selected.length === 0) return;
    setBurning(true);
    try {
      const txSig = burnAndCloseTokenAccounts(
        apiData.solanarpc,
        address,
        selected,
        walletProvider,
      );
      setBurnResult({ count: selected.length, sol: totalSol });
      toast.success(`Successfully burned ${selected.length} token accounts!`);
    } catch (e: any) {
      console.error(e);
      toast.error(e?.message || "Transaction failed. Please try again.");
    } finally {
      setBurning(false);
    }
  };

  const resetAfterBurn = () => {
    setBurnResult(null);
    setSelected([]);
    setHasLoaded(false);
    setTokens([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container max-w-lg py-8 px-4 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <div className="flex justify-center">
            <div className="h-14 w-14 rounded-2xl bg-destructive/10 flex items-center justify-center">
              <Flame className="h-7 w-7 text-destructive" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Burn Dust Tokens
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
            Close worthless token accounts and recover SOL rent. Each closed
            account returns ~0.002 SOL.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Zap, label: "Fast", desc: "One-click burn" },
            { icon: Wallet, label: "Secure", desc: "Non-custodial" },
            { icon: Flame, label: "~0.002", desc: "SOL per token" },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="glass-card rounded-xl p-3 text-center">
              <Icon className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
              <p className="text-sm font-semibold">{label}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        {burnResult ? (
          <BurnSuccess
            count={burnResult.count}
            totalSol={burnResult.sol}
            onReset={resetAfterBurn}
          />
        ) : !address ? (
          <div className="glass-card rounded-xl p-8 text-center space-y-3">
            <Wallet className="h-10 w-10 mx-auto text-muted-foreground" />
            <p className="text-muted-foreground">
              Connect your wallet to get started
            </p>
          </div>
        ) : !hasLoaded ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-xl p-8 text-center space-y-4"
          >
            <p className="text-muted-foreground">
              Scan your wallet for dust tokens worth ≤ $1
            </p>
            <button
              onClick={loadTokens}
              disabled={loading}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Zap className="h-4 w-4" />
              )}
              {loading ? "Scanning..." : "Show Tokens"}
            </button>
          </motion.div>
        ) : tokens == null ? (
          <div className="glass-card rounded-xl p-8 text-center space-y-2">
            <p className="font-semibold">No dust tokens found</p>
            <p className="text-sm text-muted-foreground">
              Your wallet doesn't have any token accounts worth $1 or less.
            </p>
            <button
              onClick={loadTokens}
              className="mt-3 inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-secondary text-secondary-foreground font-medium text-sm hover:bg-accent transition-colors"
            >
              Refresh
            </button>
          </div>
        ) : (
          <>
            <TokenList
              tokens={tokens}
              selected={new Set(selected.map((t) => t.tokenAccount))}
              onToggle={toggleToken}
              onSelectAll={selectAll}
              onDeselectAll={deselectAll}
            />
            <BurnPanel
              selectedCount={selected.length}
              totalSol={totalSol}
              onBurn={handleBurn}
              isBurning={burning}
            />
          </>
        )}
      </main>

      <footer className="border-t border-border/50 py-6 mt-12">
        <div className="container text-center">
          <p className="text-xs text-muted-foreground">
            SolBurner closes empty token accounts to recover rent SOL. Use at
            your own risk.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

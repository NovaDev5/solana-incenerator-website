import { Request, Response } from "express";
import { SolanaWalletApi } from "../services/services";

export interface FetchApiResponse {
  solanarpc: string;
  solananetworl: string;
}

interface PortfolioTokens {
  mint: string;
  name: string;
  symbol: string;
  logoURI: string;
  balance: number;
  tokenAccount: string;
  decimals: number;
}

export class ServerController {
  static async servercheck(req: Request, res: Response) {
    try {
      console.log("server is active and running");
      res.status(200).json({ status: "OK" });
    } catch (error) {
      res.status(500).json({ error: error });
    }
  }

  static async fetchapidetasils(req: Request, res: Response) {
    try {
      const apidetails: FetchApiResponse = {
        solanarpc: process.env.SOLANA_RPC as string,
        solananetworl: process.env.SOLANA_NETWORK as string,
      };
      res.status(200).json({ status: "OK", apidetails });
    } catch (error) {
      res.status(500).json({ error: error });
    }
  }

  static async walletportfolio(req: Request, res: Response) {
    try {
      const { address } = req.query;
      const PortfolioTokenList: PortfolioTokens[] = [];
      const walletInfo = await SolanaWalletApi.getWalletPortfolio(
        address as string,
      );
      const walletTokens = walletInfo.tokens;
      for (const tokendata of walletTokens) {
        const token = tokendata.token;
        const tokenInfo: PortfolioTokens = {
          mint: token.mint,
          name: token.name,
          symbol: token.symbol,
          logoURI: token.image,
          balance: tokendata.balance,
          tokenAccount: token.account,
          decimals: token.decimals,
        };
        PortfolioTokenList.push(tokenInfo);
      }
      res.status(200).json({ status: "OK", PortfolioTokenList });
    } catch (error) {
      res.status(500).json({ error: "PnL error" });
    }
  }

  static async walletportfoliodevnet(req: Request, res: Response) {
    try {
      console.log("function started");
      const { address } = req.query;
      const PortfolioTokenList: PortfolioTokens[] = [];
      const walletinfo = await SolanaWalletApi.getwalletTokensTestnet(
        address as string,
      );
      const tokens = walletinfo.result.items;
      for (const token of tokens) {
        const tokeninfo: PortfolioTokens = {
          mint: token.id,
          name: token.content.metadata.name || "Unknown Token",
          symbol: token.content.metadata.symbol || "UNK",
          logoURI: token.content.links.image || "",
          balance: token.token_info.token_accounts[0].balance,
          tokenAccount: token.token_info.token_accounts[0].address,
          decimals: token.token_info.decimals,
        };
        PortfolioTokenList.push(tokeninfo);
      }
      const json_data = JSON.stringify(PortfolioTokenList);
      console.log(json_data);
      res.status(200).json({ status: "OK", PortfolioTokenList });
    } catch (error) {
      res.status(500).json({ error: "PnL error" });
    }
  }
}

import {
  Connection,
  PublicKey,
  Transaction,
  sendAndConfirmTransaction,
  Signer,
} from "@solana/web3.js";

import {
  createBurnInstruction,
  createCloseAccountInstruction,
  TOKEN_PROGRAM_ID,
} from "@solana/spl-token";

export const SOLANA_RPC = "https://api.mainnet-beta.solana.com";
export const SOL_PER_ACCOUNT = 0.002; // Rent returned per closed account

export interface FetchApiResponse {
  solanarpc: string;
  solananetworl: string;
}

export interface TokenInfo {
  mint: string;
  symbol: string;
  name: string;
  logoURI: string;
  balance: number;
  tokenAccount: string;
  decimals: number;
}

const SOLANA_API_URL = "http://localhost:5000";

export const fetchApiDetails = async (): Promise<FetchApiResponse> => {
  try {
    const response = await fetch(`${SOLANA_API_URL}/api/apidetails`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: FetchApiResponse = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const fetchWalletTokens = async (
  walletaddress: string,
): Promise<TokenInfo[]> => {
  try {
    const response = await fetch(
      `${SOLANA_API_URL}/api/wallettokens?address=${walletaddress}`,
    );
    if (!response.ok) {
      throw new Error(`error status: ${response.status}`);
    }
    const data: TokenInfo[] = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const fetchWalletTokensDevnet = async (
  walletaddress: string,
): Promise<TokenInfo[]> => {
  try {
    const response = await fetch(
      `${SOLANA_API_URL}/api/wallettokensdevnet?address=${walletaddress}`,
    );
    if (!response.ok) {
      throw new Error(`error status: ${response.status}`);
    }
    const data: TokenInfo[] = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const fetchtokens = async (network: string, walletaddress: string): Promise<TokenInfo[]> => {
    try {
      let data: TokenInfo[];
      if (network == "devnet") {
        data = await fetchWalletTokensDevnet(walletaddress);
      } else {
        data = await fetchWalletTokens(walletaddress);
      }
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

export async function burnAndCloseTokenAccounts(
  solanarpcurl: string,
  owneraddress: string,
  tokenAccounts: TokenInfo[],
  walletProvider: any,
): Promise<string> {
  const connection = new Connection(solanarpcurl, "confirmed");
  const ownerPublickey = new PublicKey(owneraddress);
  const transaction = new Transaction();
  for (const tokenaccount of tokenAccounts) {
    const tokenaccountpubkey = new PublicKey(tokenaccount.tokenAccount);
    const burnIx = createBurnInstruction(
      tokenaccountpubkey,
      new PublicKey(tokenaccount.mint),
      ownerPublickey,
      tokenaccount.balance,
      [],
      TOKEN_PROGRAM_ID,
    );

    const closeIx = createCloseAccountInstruction(
      tokenaccountpubkey,
      ownerPublickey,
      ownerPublickey,
      [],
      TOKEN_PROGRAM_ID,
    );
    transaction.add(burnIx, closeIx);
  }
  const signedTransaction =
    await walletProvider.signAndSendTransaction(transaction);
  const signature = await connection.sendRawTransaction(
    signedTransaction.serialize(),
  );
  return signature;
}

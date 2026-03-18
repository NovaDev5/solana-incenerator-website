const SOLANA_BASE_URL = "https://data.solanatracker.io";

export class SolanaWalletApi {
  private static async request(endpoint: string): Promise<any> {
    const res = await fetch(`${SOLANA_BASE_URL}${endpoint}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": process.env.SOLANA_TRACKER_APIKEY || "",
      },
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Moralis API Error: ${text}`);
    }
    const data = await res.json();
    return data;
  }

  static async getwalletTokensTestnet(address: string): Promise<any> {
    try {
      const heliusAPIKey = process.env.HELIUS_API_KEY;
      const response = await fetch(
        `https://devnet.helius-rpc.com/?api-key=${heliusAPIKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: "1",
            method: "searchAssets",
            params: {
              ownerAddress: address,
              tokenType: "fungible",
              options: {
                showUnverifiedCollections: true,
                showCollectionMetadata: true,
                showGrandTotal: true,
                showNativeBalance: true,
                showInscription: false,
                showZeroBalance: true,
              },
            },
          }),
        },
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(error);
    }
  }

  static async getWalletPortfolio(address: string): Promise<any> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const data = await this.request(`/wallet/${address}`);
      return data;
    } catch (error) {
      console.error(error);
    }
  }
}

// The only module that talks to the Stellar network. Testnet only, so the
// passphrase is fixed; only the RPC endpoint is configurable.

export interface NetworkConfig {
  name: "testnet";
  passphrase: string;
  rpcUrl: string;
}

const DEFAULT_RPC_URL = "https://soroban-testnet.stellar.org";

export function networkConfig(
  rpcUrl: string | undefined = process.env.NEXT_PUBLIC_STELLAR_RPC_URL,
): NetworkConfig {
  const url = new URL(rpcUrl || DEFAULT_RPC_URL);
  if (url.protocol !== "https:") {
    throw new Error("NEXT_PUBLIC_STELLAR_RPC_URL must be an https URL");
  }
  return { name: "testnet", passphrase: "Test SDF Network ; September 2015", rpcUrl: url.href };
}

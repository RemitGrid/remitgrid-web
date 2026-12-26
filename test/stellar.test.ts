import { describe, expect, it } from "vitest";
import { networkConfig } from "@/lib/stellar";

describe("networkConfig", () => {
  it("defaults to the public testnet RPC", () => {
    expect(networkConfig("")).toEqual({
      name: "testnet",
      passphrase: "Test SDF Network ; September 2015",
      rpcUrl: "https://soroban-testnet.stellar.org/",
    });
  });

  it("uses a configured endpoint", () => {
    expect(networkConfig("https://rpc.example.org").rpcUrl).toBe("https://rpc.example.org/");
  });

  it("rejects plain http and text that is not a URL", () => {
    expect(() => networkConfig("http://rpc.example.org")).toThrow(/https/);
    expect(() => networkConfig("not a url")).toThrow();
  });
});

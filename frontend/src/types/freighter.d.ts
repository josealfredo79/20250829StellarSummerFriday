declare global {
  interface Window {
    freighterApi?: {
      isConnected(): Promise<boolean>;
      getPublicKey(): Promise<string>;
      signTransaction(xdr: string, network?: string): Promise<string>;
      getNetwork(): Promise<string>;
      requestAccess(): Promise<void>;
      isAllowed(): Promise<boolean>;
    };
    freighter?: {
      isConnected(): Promise<boolean>;
      getPublicKey(): Promise<string>;
      signTransaction(xdr: string, network?: string): Promise<string>;
    };
    FreighterApi?: typeof import('@stellar/freighter-api');
  }
}

export {};

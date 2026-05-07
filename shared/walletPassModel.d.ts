export const DEFAULT_WALLET_ROOT_URL: string;
export const WALLET_CARD_BADGE_TEXT: string;
export const WALLET_CARD_TITLE: string;
export const WALLET_CARD_ORGANIZATION_NAME: string;
export const WALLET_CARD_ORGANIZATION_FALLBACK: string;
export const WALLET_CARD_STATUS: string;

export interface WalletPassInput {
  name?: string | null;
  email?: string | null;
  organisation?: string | null;
  slug?: string | null;
  userId?: string | null;
  investmentAmount?: number | null;
}

export interface WalletPayloadField {
  key?: string;
  label?: string;
  value?: string;
  textAlignment?: string;
}

export interface WalletPassPayload {
  type?: string;
  passType?: string;
  description?: string;
  organizationName?: string;
  logoText?: string;
  backgroundColor?: string;
  foregroundColor?: string;
  labelColor?: string;
  headerFields?: WalletPayloadField[];
  primaryFields?: WalletPayloadField[];
  secondaryFields?: WalletPayloadField[];
  auxiliaryFields?: WalletPayloadField[];
  barcode?: {
    message?: string;
    format?: string;
    altText?: string;
  };
  webServiceURL?: string;
}

export interface WalletCardContent {
  badgeText: string;
  title: string;
  status: string;
  holderName: string;
  organizationName: string;
  investmentClass: string;
  investmentLabel: string;
  membershipId: string;
  email: string;
  profileUrl: string | null;
  passUrl: string;
}

export function getWalletPayloadFieldValue(
  fields: WalletPayloadField[] | undefined,
  key: string,
  fallback?: string
): string;

export function getWalletInvestmentClass(amount: number | null | undefined): string;

export function buildWalletCardContent(input?: WalletPassInput): WalletCardContent;

export function buildGoldPassPayload(input?: WalletPassInput): WalletPassPayload;

export function buildWalletCardContentFromPayload(
  payload?: WalletPassPayload
): WalletCardContent;

import { IdType } from "../types/types";

export enum STATUS_CODE {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  TOKEN_EXPIRED = 498,
  INTERNAL_SERVER_ERROR = 500,
}

// Removed Stackby support

export const IS_CACHE_ENABLED = process.env.CACHE_ENABLED === "TRUE";
export const DEFAULT_CACHE_TTL = 60 * 60 * 8;
export const CACHE_TTL = process.env.CACHE_TTL ? parseInt(process.env.CACHE_TTL, 10) : DEFAULT_CACHE_TTL;

export const makeRedisKey = (prefix: string, key: string, filterKey?: string): string =>
  `${prefix}:${key}${filterKey ? `:${filterKey}` : ""}`;

// Removed Stackby-related redis keys
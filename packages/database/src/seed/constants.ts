// packages/database/src/seed/constants.ts
// Architecture Baseline v1.9.1 — Phase B3.4.5 Exact Database Network Trust Boundary

export const SYSTEM_AUTHOR_ID = '00000000-0000-4000-a000-000000000001';
export const SYSTEM_AUTHOR_EMAIL = 'system-migration@dentalvis.internal';
export const SYSTEM_AUTHOR_NAME = 'DentalVis System Migration Service';

/**
 * Clearly invalid, non-hash sentinel string.
 * This cannot be parsed or matched by bcrypt, argon2, or any standard password library.
 *
 * Mandatory Phase 5 requirement:
 * The future authentication module MUST explicitly reject inactive accounts (isActive === false)
 * and safely reject invalid password-hash formats without panicking.
 */
export const SYSTEM_AUTHOR_PASSWORD_SENTINEL =
  'DISABLED_SYSTEM_ACCOUNT_NOT_AUTHENTICABLE_PHASE5_INACTIVE';

/**
 * Authorized Local Development Database Identity Whitelist.
 * Strictly derived from root .env / docker-compose.yml configuration:
 * - Database name: dentalvis_dev (or dentalvis)
 * - Database user: dentalvis_user (dedicated non-superuser role)
 * - Database port: 5432
 * - Verified loopback endpoints: 127.0.0.1, ::1, localhost
 *
 * NOTE: null server addresses (e.g. unknown or unparseable socket addresses)
 * are NOT automatically trusted and are strictly rejected.
 */
export const ALLOWED_DEVELOPMENT_DATABASES = ['dentalvis_dev', 'dentalvis'];
export const ALLOWED_DEVELOPMENT_USERS = ['dentalvis_user'];
export const ALLOWED_DEVELOPMENT_PORTS = [5432];
export const ALLOWED_DEVELOPMENT_LOOPBACK_HOSTS = ['127.0.0.1', '::1', 'localhost'];

/**
 * Environment variable name for explicitly configuring the expected DentalVis Docker network subnet CIDR.
 * Example: DENTALVIS_DOCKER_SUBNET="172.20.0.0/16"
 * If absent when connecting over a Docker bridge address, the trust validator FAILS CLOSED.
 */
export const DENTALVIS_DOCKER_SUBNET_ENV = 'DENTALVIS_DOCKER_SUBNET';

/**
 * Permitted CIDR prefix range for DentalVis Docker subnets (Phase B3.4.7 Security Policy):
 * - Minimum prefix: /16 (prevents overly broad ranges like /0 through /15 such as 0.0.0.0/0 or 10.0.0.0/8).
 * - Maximum prefix: /30 (rejects /31 and /32 which do not provide normal subnet broadcast/network allocation).
 */
export const DOCKER_SUBNET_MIN_PREFIX = 16;
export const DOCKER_SUBNET_MAX_PREFIX = 30;

/**
 * Permitted RFC1918 Private IPv4 CIDR Blocks for DentalVis Docker subnets (Phase B3.4.8 Security Policy):
 * - 10.0.0.0/8     (10.0.0.0 - 10.255.255.255)
 * - 172.16.0.0/12  (172.16.0.0 - 172.31.255.255)
 * - 192.168.0.0/16 (192.168.0.0 - 192.168.255.255)
 * Any configured DENTALVIS_DOCKER_SUBNET must be strictly contained within one of these private spaces.
 */
export const RFC1918_PRIVATE_NETWORKS: readonly { readonly network: string; readonly prefix: number }[] = [
  { network: '10.0.0.0', prefix: 8 },
  { network: '172.16.0.0', prefix: 12 },
  { network: '192.168.0.0', prefix: 16 },
];

/**
 * PostgreSQL 64-bit Advisory Lock ID for DentalVis Seed Serialization.
 * BigInt representation of deterministic 64-bit signed integer derived from 'DENTALVIS_SEED_SERIALIZATION_LOCK'.
 * Prevents race conditions during concurrent seed invocations.
 */
export const DENTALVIS_SEED_ADVISORY_LOCK_BIGINT = 739201948572019481n;

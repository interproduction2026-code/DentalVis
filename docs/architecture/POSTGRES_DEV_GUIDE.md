# DentalVis — Local PostgreSQL Development Guide

> **Phase:** Milestone M5 / Phase A2.5 Prisma Environment Alignment  
> **Architecture Baseline:** v1.9.1 (Frozen)  
> **Status:** Infrastructure Provisioned & Environment Single Source of Truth Configured

---

## 1. Prerequisites

Before running the local PostgreSQL service, ensure the following are available on your workstation:

1. **Docker Engine & Docker Compose:**
   - Docker Desktop (Windows / macOS) or Docker Engine with Docker Compose Plugin (Linux).
   - Verify installation in your terminal:
     ```bash
     docker --version
     docker compose version
     ```
2. **Node.js & Package Manager:**
   - Node.js 20+ LTS or 22+ LTS
   - `pnpm` 11.x (managed via Corepack or standalone)

> [!NOTE]
> If Docker is not yet installed on your host system, Docker Compose commands will not execute until Docker Desktop is installed and running. Alternatively, a local or cloud-hosted PostgreSQL 16 instance matching the connection template in `.env.example` may be used.

---

## 2. Environment Architecture & Single Source of Truth

DentalVis strictly enforces **Option A (Root Environment as Single Source of Truth)** for local database configuration:

- **Root `.env` is Authoritative:** The root `.env` file drives Docker Compose, local developer CLI commands, and Next.js runtime processes.
- **Root `.env.example` is a Sanitized Template:** It contains placeholder connection parameters (`your_secure_dev_password_here`) and configuration defaults. Never place real secrets in `.env.example`.
- **Subpackage `.env` Boundary:** Legacy or package-local environment files (such as `packages/database/.env`) must **never** be relied upon for development commands, as they risk credential drift.
- **Prisma CLI vs. Prisma Client Environment Loading:**
  - **Prisma CLI (`prisma`):** Built-in dotenv resolution searches for `.env` starting from the execution directory. When run from the root, it automatically loads the root `.env`.
  - **Prisma Client (`@prisma/client`):** Does **not** include built-in dotenv loading at runtime; it relies strictly on `process.env.DATABASE_URL` being populated by the host runtime (e.g. Next.js, test runner, or Node.js process).

### Step-by-Step Environment Initialization:
1. Copy the root `.env.example` template to create your root `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open and review the local development values in your root `.env`:
   - `POSTGRES_USER`: Database username (default: `dentalvis_user`)
   - `POSTGRES_PASSWORD`: Choose a secure local password (e.g. replacing placeholder `your_secure_dev_password_here`)
   - `POSTGRES_DB`: Development database name (default: `dentalvis_dev`)
   - `POSTGRES_PORT`: Host port mapping on `127.0.0.1` (default: `5432`)
   - `DATABASE_URL`: Ensure credentials in the connection string match the above variables.
3. **Security Invariant:**
   - Never commit `.env` or any secret-bearing file to Git.
   - The repository `.gitignore` strictly ignores `.env`, `.env*.local`, and related secret files. Ensure credentials are never exposed in public repositories, pull requests, or issue logs.

---

## 3. Approved Root Prisma Helper Scripts

To avoid credential drift and ensure seamless execution across Windows and Linux, run all Prisma commands directly from the repository root using the approved pnpm scripts:

```bash
# Validate Prisma schema against root environment
pnpm db:validate

# Generate Prisma Client types and engine artifacts
pnpm db:generate
```

These scripts execute the project-pinned Prisma CLI from `packages/database/node_modules/prisma` while keeping the current working directory at the repository root, ensuring the root `.env` is natively discovered and loaded.

---

## 4. Container Lifecycle Commands

All commands should be executed from the repository root:

### A. Start PostgreSQL Service
Run the container in detached mode:
```bash
docker compose up -d
```
This pulls the official `postgres:16-alpine` image, provisions the `dentalvis-postgres-dev` container, creates the persistent data volume, and starts PostgreSQL. Docker Compose natively loads the root `.env`.

### B. Verify Container Health
Check the container status and automated health check:
```bash
docker compose ps
```
A healthy instance will report:
```
NAME                     IMAGE                STATUS                    PORTS
dentalvis-postgres-dev   postgres:16-alpine   Up (healthy)              127.0.0.1:5432->5432/tcp
```

To view live database engine logs:
```bash
docker compose logs -f postgres
```

### C. Stop PostgreSQL Service
Stop the container without losing data:
```bash
docker compose down
```

---

## 5. Persistent Volume Management

The database data files are persisted in a dedicated Docker named volume:
- **Volume Name:** `dentalvis_postgres_dev_data` (mapped in Docker Compose as `dentalvis_postgres_data`).
- **Container Path:** `/var/lib/postgresql/data`.
- **Durability:** Running `docker compose down` preserves all database tables and records.
- **Complete Reset (Destructive):** To destroy and reset the database volume completely:
  ```bash
  docker compose down -v
  ```

---

## 6. Scope Boundary Notice

> [!IMPORTANT]
> **Current Phase Scope Boundary:**
> - Phase A2.5 establishes the single-source environment architecture, approved root Prisma scripts, and documentation only.
> - **Prisma schema migrations (`prisma migrate dev/deploy`)**, schema pushes (`prisma db push`), and seed execution (`prisma db seed`) remain unauthorized until Phase A2.6.
> - Application runtime integration (connecting `apps/web` or `apps/admin` to PostgreSQL) remains frozen until Phase B.

---

## 7. Troubleshooting

- **Port Conflict (5432 already in use):**
  If another local PostgreSQL instance is running on port 5432, change the host port in `.env`:
  ```bash
  POSTGRES_PORT=5433
  ```
  Then update `DATABASE_URL` accordingly:
  ```bash
  DATABASE_URL="postgresql://dentalvis_user:your_password@localhost:5433/dentalvis_dev?schema=public"
  ```
- **Prisma Authentication Errors:**
  If Prisma reports authentication failure, verify that you are running `pnpm db:validate` from the repository root so that root `.env` is loaded, rather than invoking subpackage scripts directly.
- **Permission Issues on Windows/WSL2:**
  Ensure Docker Desktop has permission to access the workspace drive and that WSL2 backend integration is enabled.

---

## 8. Docker Network Trust Boundary Security Policy (Phase B3.4.8)

When connecting from the host machine (standard development mode):
- All database connections connect via loopback (`127.0.0.1:5432` or `localhost:5432`).
- The `DENTALVIS_DOCKER_SUBNET` variable is **not required** and no arbitrary default subnet is assumed.

When running in container-to-container or bridge network topologies:
- An explicit Docker Compose IPAM subnet must be configured in `docker-compose.yml`.
- The `DENTALVIS_DOCKER_SUBNET` variable in root `.env` must exactly match that Compose IPAM subnet.
- **RFC1918 Private IPv4 Invariant:** The configured subnet must be entirely contained within standard RFC1918 private space (`10.0.0.0/8`, `172.16.0.0/12`, or `192.168.0.0/16`).
- **Prefix Invariant:** The prefix length must be strictly between `/16` and `/30` inclusive. Overly broad ranges (`/0` through `/15`) and non-subnet masks (`/31`, `/32`) are rejected.
- Connections from addresses outside the verified private subnet fail closed.

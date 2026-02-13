**Local Database Setup & Synchronization**

- This project uses # Supabase Local (Docker in my case, but it will work with the local PostgreSQL previously installed for previous projects), Prisma 7, and Sanity CMS. To ensure a consistent development environment without affecting the production/staging databases, follow these steps.

---

**Prerequisites**

- Docker must be installed and running. (In my case, but it will work with the local PostgreSQL previously installed for previous projects)
- Environment variables must be set in `.env.local`.

---

**🛠 Database Workflow**

1.  Start the Local Database
    · To spin up the local Supabase environment (database, auth, and studio), run
    # yarn supabase start
    What it does:
    · It pulls and starts Docker containers for all Supabase services. It also applies any local migrations found in the supabase/migrations folder.

---

2. Check Service Status
   · If you experience connection issues, check the status of the services:
   # yarn supabase status
   What it does:
   · Displays the URLs and ports for the local API, Studio, and Database. Ensure the DB URL port matches your DATABASE_URL in .env.local (usually 54322).

---

3. Sync Schema (Prisma DB Push)
   · Once the database is running, sync your local PostgreSQL schema with your schema.prisma file:
   # yarn prisma db push
   What it does:
   · It updates the local database structure to match your Prisma schema without creating migration files. This is the preferred method for local development before a PR is approved.

---

4. Populate Data (Prisma DB Seed)
   · To fetch the latest content (Dimensions, Situation Topics) from Sanity and populate your local database, run:
   # yarn prisma db seed
   What it does:
   · It uses the @prisma/adapter-pg to establish a secure connection to the local DB.
   · It fetches real-time data from Sanity CMS.
   · It performs an upsert operation to ensure your local environment has the necessary records to work with.

---

### ⚠️ Important Note on Prisma 7

### We are using Driver Adapters for Prisma 7. If you modify the seed.ts, ensure you use the Pool from pg and the PrismaPg adapter, as direct URL connection in the constructor is deprecated in this version.

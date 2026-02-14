# syntax = docker/dockerfile:1

# Adjust NODE_VERSION as desired
ARG NODE_VERSION=22.22.0
FROM node:${NODE_VERSION}-slim AS base

LABEL fly_launch_runtime="Next.js/Prisma"

# Next.js/Prisma app lives here
WORKDIR /app

# Set production environment
ENV NODE_ENV="production"
ARG YARN_VERSION=1.22.22
RUN npm install -g yarn@$YARN_VERSION --force


# Throw-away build stage to reduce size of final image
FROM base AS build

ARG NEXT_PUBLIC_SUPABASE_URL="https://tjwbfrfcuqyjtfgheqle.supabase.co"
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY="sb_publishable_U_TDV009QiivibYq68xqDQ_--yBpSmd"

ARG NEXT_PUBLIC_SANITY_PROJECT_ID="ubge056k"
ARG NEXT_PUBLIC_SANITY_DATASET="production"

ARG NEXT_PUBLIC_SENTRY_DSN="https://3098be59d039673588a70b91866c94b8@o4510845193682944.ingest.de.sentry.io/4510845203644496"
ARG NEXT_PUBLIC_POSTHOG_KEY="phc_ObxUnCGBnRi1QTQbZX0hGwiGrj6PGdu7q83f3j2MfoN"
ARG NEXT_PUBLIC_POSTHOG_HOST="https://us.i.posthog.com"

# Install packages needed to build node modules
RUN apt-get update -qq && \
    apt-get install --no-install-recommends -y build-essential node-gyp openssl pkg-config python-is-python3

# Install node modules
COPY .yarnrc.yml package.json yarn.lock ./
COPY prisma .
RUN yarn install --frozen-lockfile --production=false

# Generate Prisma Client
RUN npx prisma generate

# Copy application code
COPY . .

# Build application
RUN npx next build --experimental-build-mode compile

# Remove development dependencies
RUN yarn install --production=true


# Final stage for app image
FROM base

# Install packages needed for deployment
RUN apt-get update -qq && \
    apt-get install --no-install-recommends -y openssl && \
    rm -rf /var/lib/apt/lists /var/cache/apt/archives

# Copy built application
COPY --from=build /app /app

# Entrypoint prepares the database.
ENTRYPOINT [ "/app/docker-entrypoint.js" ]

# Start the server by default, this can be overwritten at runtime
EXPOSE 3000
CMD [ "yarn", "run", "start" ]

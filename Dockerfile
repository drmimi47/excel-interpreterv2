# excel-interpreterv2 runs its Vite dev server in the container: the /api/interpret
# Anthropic proxy lives in a dev-only Vite plugin (configureServer), so a production
# `vite build` would drop it. Same interim runtime as echo.
# No package-lock is committed (it's gitignored), so use `npm install`, not `npm ci`.
FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
EXPOSE 5182
# --host 0.0.0.0 so nginx can reach it; port overrides the package.json "host" script's 5173.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5182"]

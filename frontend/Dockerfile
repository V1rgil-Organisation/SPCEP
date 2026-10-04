# Node.js needed to run Vite.
FROM node:22-alpine

# Working directory inside the container.
WORKDIR /app

# Copy dependency descriptor files.
COPY package.json package-lock.json ./

# Download all dependencies.
RUN npm ci

# Port used by Vite.
EXPOSE 5173

# Run the Vite development server with host to enable access from the host machine.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
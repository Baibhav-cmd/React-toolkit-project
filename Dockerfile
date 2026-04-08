# Use specific Node version (recommended)
FROM node:20

# Set working directory
WORKDIR /myapp

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of project
COPY . .

# Expose Vite default port
EXPOSE 5173

# Run app (important: --host for Docker)
CMD ["npm", "run", "dev", "--", "--host"]
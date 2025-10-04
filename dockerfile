# Use Node.js LTS (or specific version you need)
FROM node:20-alpine

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your application code
COPY . .

# Expose the port Fastify will run on (default: 3000)
EXPOSE 3000

# Start the Fastify app
CMD ["npm", "start"]

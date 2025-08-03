FROM node:20
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Expose the correct port
EXPOSE 8080

# Start the server (adjust if needed)
CMD ["npm", "start"]

# Use Node.js 22 Alpine as the base image
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy the Package files first
COPY package*.json ./

# Install the project dependencies
# npm ci stands for Node Package Manager Clean Install
# Strictly adheres to package-lock.json: It refuses to install packages if your package.json and package-lock.json are out of sync
RUN npm ci

# Copy the rest of the application
# first '.' means copy all the application folders from the directory we are in
# second '.' deliver it into the /app folder in our Docker
COPY . .

# Expose API Port
EXPOSE 3000

# Start the development Server
CMD [ "sh", "-c", "npx prisma generate && npm run dev" ]

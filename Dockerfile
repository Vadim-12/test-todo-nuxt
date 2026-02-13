FROM oven/bun:1.2.13

WORKDIR /app

COPY package.json bun.lockb* ./
RUN bun install

COPY . .

EXPOSE 3000
CMD ["bun", "dev", "--host", "0.0.0.0", "--port", "3000"]
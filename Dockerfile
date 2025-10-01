# Use Node.js 18 Alpine como base
FROM node:18-alpine

# Instalar dependências do sistema
RUN apk add --no-cache openssl

# Criar diretório da aplicação
WORKDIR /app

# Copiar package.json e package-lock.json
COPY package*.json ./

# Instalar dependências (sem dev dependencies)
RUN npm ci --omit=dev

# Copiar código fonte
COPY . .

# Gerar Prisma Client (agora que o schema está disponível)
RUN npx prisma generate

# Expor porta
EXPOSE 3001

# Comando para iniciar a aplicação (garante que migrações estão aplicadas)
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]

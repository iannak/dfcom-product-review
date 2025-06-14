# Dockerfile

# Etapa base
FROM node:18

# Diretório de trabalho dentro do container
WORKDIR /app

# Copia os arquivos de dependência
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia o restante do projeto
COPY . .

# Compila o NestJS para dist/
RUN npm run build

# Expõe a porta da aplicação
EXPOSE 3000

# Comando de inicialização
CMD ["npm", "run", "start:dev"]

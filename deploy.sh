#!/bin/bash

# Script de deploy para produção
echo "🚀 Iniciando deploy para produção..."

# 1. Instalar dependências
echo "📦 Instalando dependências..."
npm ci --only=production

# 2. Fazer build do projeto
echo "🔨 Fazendo build do projeto..."
npm run build:prod

# 3. Verificar se o build foi bem-sucedido
if [ -f "dist/server.js" ]; then
    echo "✅ Build concluído com sucesso!"
    echo "📁 Arquivos gerados em: ./dist/"
    echo ""
    echo "Para iniciar em produção, execute:"
    echo "  npm run start:prod"
    echo ""
    echo "Ou com PM2:"
    echo "  pm2 start dist/server.js --name 'fastify-api'"
else
    echo "❌ Erro no build! Verifique os logs acima."
    exit 1
fi
# Rodando o app (sem Supabase)
1. Instale as dependências: `npm install` (ou `pnpm install`).
2. Inicie em dev: `npm run dev`.
3. Abra o **Expo Go** no Android e escaneie o QR Code. Já funciona com **dados mock**.

# Conectando ao Supabase (opcional agora)
1. Renomeie `.env.example` → `.env.local` e preencha `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
2. Reinicie o dev server.

# Próximos passos
- Criar tabelas no Supabase conforme o documento "Mapa VS Code".
- Implementar RLS.
- Substituir mock por consultas reais gradualmente.

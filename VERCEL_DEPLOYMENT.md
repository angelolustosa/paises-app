# Deploy no Vercel via Terminal

Este arquivo mostra os passos básicos para subir o projeto `paises-app` no Vercel usando o terminal.

## 1. Instalar o Vercel CLI

Se ainda não tiver o Vercel CLI instalado globalmente, execute:

```bash
npm install -g vercel
```

> Se preferir não instalar globalmente, ou se houver erro ao usar `vercel`, use `npx vercel`.

## 2. Logar no Vercel

```bash
vercel login
```

Siga as instruções no terminal para se autenticar.

## 3. Fazer deploy pela primeira vez

No diretório do projeto:

```bash
cd c:/GIT/paises-app
vercel
```

O comando irá:
- detectar o diretório atual
- perguntar se você quer vincular a um projeto existente
- sugerir configurações de deploy

## 4. Fazer deploy em produção

Após a configuração inicial, use:

```bash
vercel --prod
```

Isso publica a versão estável diretamente na produção.

## 5. Tipos de comando úteis

- Fazer deploy de preview:
  ```bash
  vercel
  ```
- Fazer deploy em produção:
  ```bash
  vercel --prod
  ```
- Exibir informações do projeto:
  ```bash
  vercel status
  ```

## Observações

- O Vercel detecta automaticamente um projeto em React + Vite.
- Certifique-se de que o `package.json` está configurado corretamente com `build` em scripts.
- Caso use `npm`, o comando de build padrão deve ser `npm run build`.

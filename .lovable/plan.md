

## Corrigir Decap CMS - erro "appendChild of null"

### Problema
O erro `Cannot read properties of null (reading 'appendChild')` acontece porque os scripts do Decap CMS estao no `<head>` e executam antes do `<body>` estar disponivel no DOM. O CMS tenta montar a interface num elemento que ainda nao existe.

### Solucao
Reescrever o `public/admin/index.html` seguindo o formato minimo oficial do Decap CMS:

1. Mover os scripts (Identity Widget e Decap CMS) para o final do `<body>`
2. Manter o CSS customizado no `<head>` (estilos nao causam problema)
3. Garantir que o `<body>` ja existe quando os scripts executam

### Estrutura corrigida

```text
<head>
  meta tags
  <style> (tema visual customizado - mantido)
</head>
<body>
  <script> netlify-identity-widget </script>
  <script> decap-cms.js </script>
</body>
```

### O que NAO muda
- O `config.yml` permanece identico
- O tema visual customizado (cores sage, petrol, sand) continua aplicado
- Nenhum outro arquivo e alterado


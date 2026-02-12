

## Integração do Decap CMS com Import Estático dos JSONs

### O que muda
Atualmente o `src/pages/Index.tsx` tem todos os textos e caminhos de imagem hardcoded. Vamos substituir por imports dos arquivos JSON do `content/`, para que qualquer edição feita no Decap CMS (que commita no Git) reflita automaticamente após o rebuild.

### Fluxo de edição
```text
Edita no CMS (/admin)
       |
       v
Decap commita no Git (content/*.json)
       |
       v
Netlify detecta push e faz rebuild
       |
       v
Site atualizado com os novos textos/fotos
```

### Etapas técnicas

**1. Configurar Vite para resolver imports JSON do diretório `content/`**
- Adicionar alias `@content` no `vite.config.ts` apontando para `./content`
- Confirmar que `resolveJsonModule: true` existe no `tsconfig.app.json` (provavelmente já está)

**2. Refatorar `src/pages/Index.tsx`**
- Adicionar imports estáticos no topo do arquivo:
  ```
  import heroData from '../../content/hero.json'
  import resumoData from '../../content/resumo.json'
  import diferenciaisData from '../../content/diferenciais.json'
  import servicosData from '../../content/servicos.json'
  import processoData from '../../content/processo.json'
  import publicoData from '../../content/publico.json'
  import credenciaisData from '../../content/credenciais.json'
  import depoimentosData from '../../content/depoimentos.json'
  import faqData from '../../content/faq.json'
  import localData from '../../content/local.json'
  import ctaData from '../../content/cta.json'
  ```
- Substituir cada texto hardcoded pela referencia ao JSON correspondente (ex: `heroData.title`, `faqData.items.map(...)`)
- Substituir caminhos de imagem hardcoded pelos valores do JSON (ex: `heroData.image`)
- Manter todo o layout, animacoes, SVGs e estrutura visual inalterados

**3. O que NAO muda**
- Layout, design, cores, animacoes, divisores SVG -- tudo permanece identico
- Links do WhatsApp e URLs continuam fixos (nao editaveis pelo CMS, conforme solicitado)
- Estrutura do CMS (`config.yml`) e os JSONs ja estao prontos

### Resultado
Apos essa integracao, qualquer alteracao de texto ou foto feita no painel `/admin` sera commitada no Git e refletida no site apos o rebuild automatico da Netlify.

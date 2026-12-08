# JB Serviços — Site institucional

Site público da JB Serviços (terceirização para condomínios) e da plataforma
JB Gestão Condominial. Next.js 14 (App Router) + TypeScript + Tailwind, 100%
estático (sem banco, login ou variáveis de ambiente).

- Produção: https://www.jbservicosrn.com.br (Vercel, domínio no Registro.br)
- **A Vercel publica a partir da branch `claude/great-shannon-5jvovl`** (é a
  branch padrão do repositório). Push nela = site no ar em 1–2 min. Não existe
  `main`; o dono preferiu não criar.
- Sistema (painel): https://jb-gestao-cond.jbservicosrn.com.br — outro
  repositório, `jbservicosrn/jb-gestao-painel-web`.

## Quem trabalha neste projeto

O dono (JB Serviços) está começando com Git/GitHub e desenvolvimento. Explique
em linguagem simples, em português, e mande passo a passo quando ele precisar
mexer em Vercel, Registro.br ou Supabase. Ele costuma mandar prints; responda
em cima deles.

## Onde fica cada coisa

| O quê | Arquivo |
|---|---|
| Dados da empresa, e-mail, links | `src/lib/empresa.ts` |
| Página inicial | `src/app/page.tsx` |
| Página "Como funciona o JB Gestão" | `src/app/jb-gestao/page.tsx` |
| Ilustrações (celulares, cartão, painel) | `src/components/ilustracoes.tsx` |
| Ícones (SVG de traço) | `src/components/icones.tsx` |
| Menu / rodapé | `src/components/cabecalho.tsx`, `src/components/rodape.tsx` |
| Política de privacidade | `src/app/privacidade/page.tsx` |

## Identidade visual

Mesmos tokens do painel (`tailwind.config.ts` copiado de lá): `jb-navy`
#0f2a4a, `jb-orange` #f5821f, Manrope nos títulos, IBM Plex Sans no texto, logo
`public/logo-jb-servicos.jpg`. Se mudar no painel, mude aqui também.

## Decisões do dono (não reverter sem ele pedir)

- **Sem WhatsApp no site** por enquanto: propostas por e-mail; demonstrações
  pelo formulário (abaixo) ou por e-mail. O número (84) 99638-5174 está
  anotado em `empresa.ts`, fora do site, até existir atendimento automatizado.
- **Formulário "Agendar demonstração" (18/10/2026, Fase 1 do marketing
  digital):** seção `#demonstracao` no fim de `/jb-gestao`
  (`src/components/formulario-demonstracao.tsx`). O site continua sem
  servidor: o navegador envia direto ao webhook do n8n
  (`PEDIDO_DEMONSTRACAO_URL` em `empresa.ts`, workflow "JB Serviços — Site —
  Pedidos de demonstração", id `3C1KbyJpPbml8l1Y`), como formulário simples
  (sem consulta prévia de CORS; origens aceitas na opção `allowedOrigins` do
  webhook: www, raiz e `localhost:3000`). O n8n guarda na tabela "Site —
  Pedidos de demonstração" (data table `mEXTy4Ww7fVqRiHa`) e avisa no Gmail
  da JB (responder o e-mail responde à pessoa). Contra spam: campo-isca
  `site`, envio em menos de 3 s ignorado e filtro `onlyRunIf` no webhook (não
  gasta execução do n8n; quem é barrado recebe 403 "Authorization data is wrong!", e isso é normal). Guarda a página e os `utm_source/medium/campaign`
  do link, para medir os anúncios. LGPD: aceite obrigatório; todo dia 1º o
  n8n apaga pedidos com mais de 12 meses, menos os com `situacao = cliente`
  (e-mails do Gmail: apagar à mão); a Política de Privacidade descreve isso.
  Mudou um campo: mudar o componente, o nó "Conferir e organizar pedido",
  as colunas da tabela e a política.
- **Modelo gratuito "Relatório de gestão para a assembleia" (18/10/2026):**
  seção `#modelo-relatorio` de `/jb-gestao` (antes das perguntas
  frequentes), `src/components/formulario-material.tsx`: nome, função,
  condomínio, e-mail e autorização ("para liberar o modelo e entrar em contato
  sobre o JB Gestão"); depois do envio aparece o botão de download de
  `public/modelo-relatorio-assembleia.pdf`. Vai ao mesmo webhook com
  `tipo=material` (coluna `tipo` da tabela; e-mail "Baixou o modelo de
  relatório — …"). Envio, isca e aceite são comuns aos dois formulários
  (`src/components/envio-pedido.tsx`). Fonte editável do PDF: Drive ›
  Comercial › "Modelo de relatório para assembleia — arquivos de edição"
  (HTML → PDF pelo Edge headless); mudou o PDF, copiar de novo para
  `public/` com o mesmo nome. O botão do PDF leva a `/jb-gestao` com
  `utm_source=pdf&utm_campaign=modelo-relatorio`.
- **Como é a demonstração (decisão do dono, 18/10/2026):** apresentação
  online de ~20 min (Condomínio Demonstração) e, no fim dela, **7 dias de
  teste com o próprio condomínio**, prorrogáveis conforme a necessidade e o
  porte. No painel: o ADM JB cria o condomínio em `/admin` com licença tipo
  "demonstração" e fim = início + 7 dias (vencida, fica só leitura; prorrogar
  = mudar a data de fim). O teste é **grátis** e **o próprio condomínio
  cadastra as unidades** (pelo painel ou importando planilha; a JB não faz a
  implantação no teste). Ao criar o condomínio de teste, pôr o pacote mensal
  de WhatsApp (`whatsapp_limite_mensal`) em **100 mensagens**.
- **O endereço de e-mail não aparece escrito na página** (cartão "Solicite sua
  proposta" e rodapé): os botões dizem "Enviar e-mail" e abrem o programa de
  e-mail com assunto e um roteiro para o cliente completar (`linkEmail` em
  `empresa.ts`: um roteiro para proposta, outro para demonstração). Exceção:
  a Política de Privacidade mantém o e-mail escrito (a LGPD pede um canal de
  contato claro).
- **Sem razão social** em nenhum lugar (vai mudar). Rodapé mostra só nome e CNPJ.
- **Nenhum cliente citado** pelo nome (nem o Montreal).
- Endereço: só "Natal/RN". Serviços presenciais: Natal e região metropolitana.
  Soluções de tecnologia: todo o Brasil.
- **Só o JB Gestão Operacional vem incluído para condomínios com portaria JB**
  (decisão de 11/10/2026); o JB Gestão Completo (plano Gestão) é sob consulta
  para todos, e os demais condomínios contratam qualquer plano à parte (sob
  consulta). Nunca escrever "grátis para clientes JB" de forma genérica.
- Selo "Já em uso em um condomínio em Parnamirim/RN" **desligado**
  (`MOSTRAR_SELO_EM_USO` em `src/app/jb-gestao/page.tsx`) até o WhatsApp
  oficial ser liberado pela Meta (previsão: 2ª semana de out/2026). Religar só
  quando o dono pedir.
- Ilustrações e vídeos usam **somente dados fictícios**, nunca prints com dados
  reais de moradores.
- **Obras** só aparece como modalidade específica para **condomínios
  horizontais novos, que ainda têm lotes a construir** (card "Obras
  (condomínios horizontais novos)" em `/jb-gestao`). Pode ser citado nas
  listas de módulos, sempre com essa ressalva (04/10/2026).
- **A página `/jb-gestao` acompanha as versões do painel** (atualizada até a
  0.37 em 11/10/2026). Ao sair uma versão nova, conferir o que mudou e
  manter coerentes: módulos (hoje 12: Ocorrências, Encomendas, Itens de uso,
  Patrimônio e material de consumo, Agenda e reuniões, Comunicados,
  Orçamentos e fornecedores, Compras e ordem de compra, Obras, Unidades e
  moradores, Relatórios e Relatório de Gestão, Assistente JB), perfis,
  segurança, Nível 01, FAQ, a linha de recursos da página inicial e o texto
  acima do vídeo. Mudança de texto do site pode ir ao ar direto; vídeo novo
  só depois de aprovado. Módulo novo do painel entra também na tabela de
  planos (seção de preços abaixo), num plano definido.
- **Seção "Planos" de `/jb-gestao` (11/10/2026): dois cartões, ambos
  "Disponível"** — 01 "JB Gestão Operacional" (plano Operacional; incluído
  para portaria JB, demais sob consulta) e 02 "JB Gestão Completo" (plano
  Gestão; sob consulta). Os antigos níveis "Condomínio Conectado" e
  "Inteligente Avançado" ficam **fora do site** até o dono pedir; o
  atendimento ao morador pelo WhatsApp é o módulo futuro "Atendimento ao
  morador" da seção de preços.
- **Serviços presenciais (04/10/2026): Porteiros 24h, Apoio à portaria em
  áreas extensas, Limpeza e conservação, Jardinagem.** Nunca usar "vigia
  noturno", "monitoramento"/"videomonitoramento" nem "ronda patrimonial":
  vigilância e monitoramento passaram a ser segurança privada regulamentada
  (Estatuto da Segurança Privada, exige autorização estatal). O "apoio à
  portaria" é o Monitor (registrado como Monitor na CLT) que percorre de moto
  as áreas de lazer e comuns distantes, zelando pelo regimento e acionando a
  portaria — descrever assim, sem "segurança", "vigilância" ou "patrulha".
  Porteiros: "bem treinados e adaptados à tecnologia que a JB integra aos
  serviços". O Instagram segue o mesmo texto.
- Como o site descreve a operação (04/10/2026):
  - Encomenda: a IA lê a **foto da etiqueta**; encomenda repetida é barrada;
    na retirada o morador **assina com o dedo no celular da portaria ou no
    protocolo de papel**.
  - Itens de uso: assinatura de quem retira **com o dedo, no celular**.
  - **Assinatura na tela é sempre no celular**, nunca "no computador".
  - Portaria: **por padrão vê só Ocorrências, Encomendas e Itens de uso**
    (dito em "Portaria e equipe" e em "Perfis de acesso configuráveis").
  - Orçamentos: o PDF de cada empresa é lido pela IA, que destaca o mais
    barato e o melhor custo-benefício e analisa as propostas; o síndico(a)
    aprova pelo painel.
  - WhatsApp da portaria: **só texto e foto** (04/10/2026). Nunca citar
    áudio/mensagem de voz: o dono não testou a transcrição e prefere não usar
    (dicção varia e a transcrição pode sair errada).

## Antes de dar uma mudança por pronta

1. `npm run lint` e `npm run build` sem erros.
2. Mudança visual: conferir em 1280px e 390px (sem rolagem horizontal).
3. Commit em português e push na branch de produção acima.

## Vídeo e demonstração

- Vídeo "Veja o JB Gestão em 3 minutos" (`public/jb-gestao-em-3-minutos.mp4` +
  `-capa.jpg`, 2min58s, H.264, **narrado**; a versão sem som ficou em
  `public/jb-gestao-em-3-minutos-sem-som.mp4`, sem link na página), gravado em 04/10/2026 (painel 0.25)
  no painel real com o **Condomínio Demonstração** (dados fictícios,
  `condominios.id = 5` no Supabase) e o login `demonstracao` (perfil Síndico,
  só nesse condomínio; a senha fica com o dono, nunca no repositório). Os dois
  ficam guardados para acessos demonstrativos de futuros clientes. Substituiu
  o vídeo de 2 minutos (27/09). Pedido original: `docs/pedido-video-demonstracao.md`.
- Fica numa seção logo abaixo do topo de `/jb-gestao` (`id="video"`); o botão
  "Veja como funciona" e a seta "Role para conhecer o sistema" levam até ele.
  Carrega só ao dar play (`preload="none"`).
- Decisões do dono sobre o vídeo:
  - **Mandar para aprovação antes de publicar** qualquer versão nova.
  - **Ritmo:** o de "0,75×" (pausas longas para dar tempo de ler legendas e
    telas); digitação e cursor em ritmo natural.
  - Legendas curtas em cada cena + **narração** (06/10/2026, pedido de um
    administrador de condomínio). Voz gerada pelo dono no ElevenLabs (voz
    "Mário", português do Brasil) a partir de um roteiro de 9 trechos, um
    arquivo por cena; os áudios ficam com o dono. No roteiro, "JB" vai
    escrito "Jota Bê" para a voz não ler errado. **Sem música** (fundo
    musical testado em 04/10 e recusado). Vozes robóticas (geradas aqui no
    ambiente) não servem; a rede da sessão bloqueia os serviços de voz, então
    o áudio sempre vem do dono.
  - Montagem da narração: cada trecho começa no início da sua cena; a tela
    vazia do WhatsApp fica parada 3,5 s no começo para a foto aparecer junto
    com "o porteiro manda a foto"; a fala dos itens de uso é dividida em três
    partes (formulário / prazo e assinatura / "se atrasar") e o desenho da
    assinatura passa em 2×; a tela final é esticada para caber a última fala.
    Se o vídeo for regravado, o áudio precisa ser reencaixado (ou o roteiro
    regerado com os novos tempos).
  - Roteiro (04/10/2026), contado como "portaria → síndico":
    1. Animação do WhatsApp da portaria (selo "WhatsApp oficial em
       implantação"): ocorrência com foto → encomenda pela **foto da
       etiqueta** (o bot lê e pede "1 Sim · 2 Corrigir · 0 Cancelar") → aviso
       no WhatsApp da moradora.
    2. **Celular da portaria** (painel em tela de celular, com legenda ao
       lado): retirada da mesma encomenda (mesmo código da animação) com a
       moradora **assinando com o dedo** → comprovante.
    3. Celular: empréstimo de item de uso com assinatura com o dedo → atrasados.
    4. Computador (administração): Início → a mesma ocorrência com foto, prazo
       e Sugestão da IA → agenda (recorrência, custo previsto × realizado,
       calendário) → **orçamentos lidos pela IA** (Reforma do playground: 3
       propostas, "Mais barato", "★ Melhor custo-benefício", análise da IA;
       **nunca clicar "Aprovar este"**) → Assistente IA → tela final.
    Relatórios ficaram fora (custo de tempo).
  - **Assinatura na tela é sempre no celular**, com o dedo (encomendas, quando
    a portaria usa esse recurso, e itens de uso) — nunca mostrar assinando com
    mouse no computador.
  - **Porteiro vê por padrão só Ocorrências, Encomendas e Itens de uso.** Nas
    cenas de celular aparecem só essas abas e o usuário "Paulo Portaria
    (fictício)". O condomínio 5 não tem login de porteiro fictício (o "Teste
    Porteiro" é de outra pessoa): a gravação usou o login do síndico e
    escondeu as outras abas/trocou o nome só na tela.
  - Na gravação também ficam escondidos o aviso "Obra embargada" e o alerta
    de obras (o módulo de obras não entra no vídeo) e os avisos de WhatsApp
    "não entregue" (a moradora fictícia Sofia Martins não tem telefone, de
    propósito: **nenhum WhatsApp real é enviado**; nunca usar números reais).
  - Tela final (refeita em 11/10/2026, `?v=3`, aprovada pelo dono): "Plano
    Operacional incluso para condomínios com portaria da JB Serviços" + "✓ JB
    Gestão Completo e contratação por qualquer condomínio: sob consulta" +
    "Solicite uma demonstração · jbservicosrn.com.br/jb-gestao". Fala nova
    (ElevenLabs, voz "Mário"): "Para os condomínios com portaria da Jota Bê
    Serviços, o plano Operacional já vem incluso. O Jota Bê Gestão Completo, e
    a contratação por qualquer condomínio, estão disponíveis sob consulta.
    Solicite uma demonstração." A tela começa em 163,52 s e dura 14,2 s (fala
    0,28 s após o corte). Refeita sem regravar: quadros originais (logo,
    título, botão) com a faixa das duas linhas (y 380–476) trocada por texto em
    IBM Plex Sans (cópia que o Office baixou em
    `%LOCALAPPDATA%/Microsoft/FontCache/4/CloudFonts`), mesma animação; o
    resto do vídeo foi recomprimido (crf 22, qualidade praticamente igual).
    ffmpeg instalado nesta máquina pelo winget (`Gyan.FFmpeg`).
  - Fotos e etiquetas do vídeo são ilustrações geradas, nunca fotos reais.
- Ao trocar o arquivo do vídeo mantendo o nome, acrescente/suba um `?v=N` no
  endereço dele em `jb-gestao/page.tsx`, senão o navegador de quem já visitou
  mostra a versão antiga.
- Os scripts de gravação (Playwright + ffmpeg) ficaram fora do repositório.
  Numa regravação: cada tentativa registra mais uma encomenda fictícia da
  Sofia (gerar etiqueta com rastreio novo, senão é barrada como repetida; ao
  final marcar as sobras como retiradas) e um empréstimo da Camila Rezende
  (marcar como devolvido, senão as raquetes ficam indisponíveis); conferir
  quadro a quadro que só aparecem dados fictícios. O Chromium desta sessão não
  toca H.264 — confirmar o play num navegador de verdade.
- Bugs do painel notados na gravação (tratar no repositório do painel): em
  Relatórios, "Atualizar análise" sobre uma análise existente quebra a tela
  ("Application error"); o código da encomenda usa a data em UTC (EN-20261004…
  registrada em 03/10 às 21h de Brasília). Em 04/10 o dono recebeu um pedido pronto
  para colar numa sessão do painel corrigindo os dois (e os códigos `OC-` e
  `EM-`, que seguem o mesmo padrão); conferir lá se já foi feito.
- **Ilustrações da página iguais ao vídeo:** o passo 3 do "Como funciona"
  (`ConversaEncomenda` e `AvisoMorador` em `ilustracoes.tsx`) mostra a mesma
  encomenda do vídeo: foto da etiqueta fictícia
  (`public/etiqueta-encomenda-exemplo.jpg`), Sofia Martins, Quadra B - Casa 5,
  Livraria Página Nova, rastreio QH548322698BR, código EN-20261004-0075. Se o
  vídeo mudar, atualizar as ilustrações junto (o dono notou a diferença).
- Ferramentas de voz: o NotebookLM **não serve** para narrar o vídeo (gera
  conversa estilo podcast, sem texto nem tempo controlados); serviria só para
  um áudio à parte sobre o JB Gestão. Para narração, usar ElevenLabs (o que o
  dono usou), CapCut ou TTSMaker, um arquivo por trecho do roteiro.
- `/jb-gestao` tem prévia própria ao compartilhar o link (WhatsApp/redes):
  título "JB Gestão Condominial", descrição da página e imagem
  `public/og-jb-gestao.jpg` (1200×630). O link raiz continua com a prévia
  "JB Serviços". O `openGraph` de uma página substitui o do layout inteiro, por
  isso repete `siteName`, `locale` e `type`.
- Dados do Condomínio Demonstração usados no vídeo (manter assim, os clientes
  acessam pelo login de demonstração): a moradora fictícia **Sofia Martins
  (Quadra B - Casa 5) não tem telefone**, de propósito, para nenhum aviso de
  WhatsApp sair de verdade; o item "Reforma do playground" da agenda fica com
  os 3 orçamentos **aguardando aprovação** (não aprovar). Há moradores no
  condomínio 5 com telefone real cadastrado: **nunca usar números reais** em
  gravações ou testes.
- **Vídeo "Demonstração completa" (06/10/2026)**, para apresentação
  presencial à síndica de um cliente e a condomínios do mesmo porte — **não
  vai para o site**. Arquivo `jb-gestao-demonstracao-completa-v3.mp4`
  (6min19s, narrado, mesma voz "Mário"), fora do repositório; o dono guarda
  na pasta "Apresentação" de "JB Gestão Condominal" no Google Drive (o upload
  é manual: o conector do Drive não aceita arquivo desse tamanho).
  - Todas as funcionalidades, **exceto as exclusivas da JB** (recursos
    internos): WhatsApp → retirada e itens de uso no celular → Início →
    ocorrências → encomendas (filtro, exportar) → agenda → orçamentos →
    fornecedores → **obras (cena longa, 2min08s)** → unidades → usuários e
    perfis → relatórios e Relatório de Gestão → Assistente → tela final.
    Abertura "Demonstração completa do sistema · dados fictícios".
  - Roteiro em 15 trechos + 7 de obras (o trecho 12 antigo saiu; v3 com
    "Obras 1b" e um "Obras 4" novo). Em
    unidades, a fala diz que os dados dos moradores podem vir **do sistema
    que a administração já usa** (na prática, por planilha: não existe
    integração automática; não prometer mais que isso).
  - **Obras detalhado a pedido do dono** (o setor de arquitetura do cliente
    assiste): lista com contadores e filtro de alerta → cadastro (CREA/CAU,
    alvará e validade, ART/RRT, aprovação do projeto, lote vira "Em obra" e
    "Casa" sozinho) → documentos (planta, alvará, RRT) → **aba "Agenda de
    vistorias"** → agendar vistoria (data, horário, quem vistoria) → registrar
    a partir do agendamento → vistoria "Com pendências" com foto → notificação ligada à vistoria, com artigo, prazo e
    ciência → obra embargada (motivo, orientação à portaria, multa,
    histórico) → aviso de embargo em outra tela. Na narração, ART/RRT vão
    escritas "A-erre-tê / erre-erre-tê".
  - **Vistorias de obra não vão para a Agenda administrativa** (o arquiteto,
    por padrão, não a vê): desde o painel 0.27.0 (06/10/2026) ficam na aba
    "📅 Agenda de vistorias" de Obras, com aviso no sino para quem vê Obras.
    A v2 do vídeo mostrava "a próxima entra na agenda" no fluxo antigo; o
    dono pediu a correção e a v3 regravou só a cena de obras.
  - As gravações deixaram no Condomínio Demonstração, obra do Quadra D -
    Lote 3: planta, alvará e RRT fictícios anexados, uma vistoria "Com
    pendências" (06/10), vistorias agendadas para 09/10 9h ("Arquiteta do
    condomínio", conferir a notificação) e 21/10, e a notificação "art. 38"
    em aberto. Apagar pelo `execute_sql` do Supabase não funcionou (expira).
    Ficam como dados do login de demonstração. Numa regravação dessa cena,
    apagar esses registros antes (tabelas `obra_arquivos`, `obra_vistorias`,
    `obra_notificacoes`, `obra_vistorias_agendadas`, `obra_historico`) ou ajustar o roteiro.
  - Nesse vídeo o aviso "Obra embargada" e o módulo de obras **aparecem**
    (no vídeo do site continuam escondidos).
- O dono **passou a senha do login de demonstração a clientes** (29/09/2026) e
  quer acompanhar os acessos. Todos usam o mesmo login, então só dá para
  distinguir pelas sessões (`auth.sessions` do usuário "Síndico(a)
  Demonstração": data, aparelho/navegador pelo user_agent, IP). Sessões com
  user_agent "node" ou "Vercel Edge Functions" são scripts/automação, não
  clientes. O acesso Android de 28/09 14:20 foi de cliente.

## Google (SEO) — base técnica (18/10/2026)

- Endereço principal com www: `SITE_URL` = `https://www.jbservicosrn.com.br`
  (a raiz redireciona para o www). Toda página tem `alternates.canonical`.
- `/sitemap.xml` (`src/app/sitemap.ts`) e `/robots.txt` (`src/app/robots.ts`).
  **Página nova = linha nova no sitemap.**
- Títulos para busca: `/` "Terceirização de portaria, limpeza e jardinagem
  para condomínios em Natal/RN | JB Serviços"; `/jb-gestao` "Sistema de
  gestão para condomínios em Natal/RN | JB Gestão Condominial". A prévia de
  compartilhamento (openGraph) continua "JB Serviços" / "JB Gestão
  Condominial".
- Dados estruturados (JSON-LD, `src/components/dados-estruturados.tsx`):
  Organization na página inicial e SoftwareApplication em `/jb-gestao`. Sem
  telefone, e-mail ou avaliações.
- Google Search Console: propriedade `https://www.jbservicosrn.com.br` (conta
  Google da JB), verificada pela tag em `layout.tsx` (`verification.google`,
  19/10/2026; não apagar). Enviar o sitemap por lá.

## Visitas do site (Vercel Web Analytics)

- Ativado em 29/09/2026: componente `<Analytics />` em `src/app/layout.tsx`
  (pacote `@vercel/analytics`) + aba Analytics ligada no projeto da Vercel.
  Contagem anônima, sem cookies; a política de privacidade já avisa.
- Não há dados de visitas antes dessa data (o site não contava nada antes).
- Para consultar: Vercel → projeto `jb-servicos-site` → Analytics → quadro
  "Pages" (ex.: `/jb-gestao`) e "Referrers" (de onde vieram). Não há acesso a
  esses números por aqui: peça um print ao dono.

## Domínio e DNS (Registro.br, modo avançado)

Zona `jbservicosrn.com.br` usa o DNS do Registro.br. Entradas:
- `TXT` na raiz: verificação da empresa na Meta (`facebook-domain-verification`).
  **Nunca apagar** — o WhatsApp oficial do JB Gestão depende dela.
- `A` na raiz e `CNAME www` → Vercel (projeto do site). A raiz redireciona (308)
  para `www`.
- `CNAME jb-gestao-cond` → Vercel (projeto do painel).
Novos subdomínios: adicionar o domínio no projeto certo da Vercel (Settings →
Domains) e copiar o valor que ela mostrar para uma entrada nova no Registro.br.

## Portal do cliente (SisTER) em /sister (08/12/2026)

- `www.jbservicosrn.com.br/sister` é o SisTER (repositório `jbservicosrn/sister`,
  projeto `sister` na Vercel, endereço `sister-s9nu.vercel.app`). Este site só
  repassa: `rewrites` em `next.config.mjs` mandam `/sister` e `/sister/...`
  para lá; o SisTER roda com `basePath: "/sister"`. Não precisa de DNS novo.
- Botão "Portal do cliente" no menu (computador e celular) e link no rodapé
  (`PORTAL_CLIENTE_URL` em `empresa.ts`). `/sister` fica fora da busca
  (`robots.ts`).
- Nunca criar página em `/sister` neste site: o repasse tem prioridade só sobre
  rotas que não existem aqui.

## Painel JB Gestão — o que foi feito a partir daqui (27–29/09/2026)

- Domínio próprio `jb-gestao-cond.jbservicosrn.com.br` ligado ao projeto do
  painel na Vercel; variável `NEXT_PUBLIC_SITE_URL` criada (tipo Config) com
  esse endereço e redeploy feito; Supabase → Authentication → URL
  Configuration com Site URL e Redirect URL do domínio novo (o `.vercel.app`
  continua funcionando). Testado pelo dono: links de senha saem com o domínio novo.
- Banco (Supabase) do painel: projeto `jb-gestao-cond`, id
  `ieccmoscedqdexogytkv`.
- Logins: o sistema só guarda o **último login** de cada usuário
  (`auth.users.last_sign_in_at`) e as sessões abertas (`auth.sessions`); o
  registro de auditoria do Supabase está vazio, então **não existe histórico
  completo de acessos**. Se o dono quiser isso, é funcionalidade nova, a pedir
  no repositório do painel.
- Pendências do painel (tratar lá, não aqui):
  - Desativar os 5 usuários "Teste…" ainda ativos no Montreal antes do piloto.
  - Razão social: ainda aparece nas páginas legais do painel (Política,
    Termos, Exclusão de Dados). Trocar só quando a razão social nova estiver
    registrada, igual ao cadastro da Meta Business.
  - Reorganizar a documentação para gastar menos tokens (dividir o roteiro em
    atual + histórico, regra de não ler os documentos inteiros, CLAUDE.md com
    o domínio novo). O dono recebeu um pedido pronto para colar numa sessão
    do painel.

## Preços e condições do JB Gestão (tabela por faixas, aprovada em 11/10/2026)

Histórico: tabela por porte (28–29/09, R$ 290 a R$ 1.690/mês) → tabela por
unidade (04/10: Operacional R$ 3,50 e Gestão R$ 5,50 por unidade/mês,
mínimos R$ 199 e R$ 349) → **tabela por faixas (11/10/2026, aprovada pelo
dono)**, depois da pesquisa de mercado: o preço por unidade ficava fora do
mercado nos condomínios grandes. As anteriores não valem mais. O site
continua dizendo "sob consulta": só mostrar preço quando o dono pedir.

| Unidades | Operacional (mês) | Gestão — JB Gestão Completo (mês) | Implantação (uma vez) |
|---|---|---|---|
| até 60 | R$ 199 | R$ 349 | R$ 800 |
| 61 a 120 | R$ 349 | R$ 549 | R$ 1.000 |
| 121 a 250 | R$ 549 | R$ 890 | R$ 1.500 |
| 251 a 500 | R$ 790 | R$ 1.290 | R$ 2.200 |
| 501 a 1.000 | R$ 990 | R$ 1.690 | R$ 3.000 |
| acima de 1.000 | sob consulta | sob consulta | sob consulta |

- **Obras** (condomínios horizontais novos): o Gestão inclui até 10 obras
  ativas; acima, R$ 15 por obra ativa/mês (em andamento ou embargada; lote
  vazio e casa pronta não contam).
- **O que cada plano inclui** (11/10/2026): Operacional = WhatsApp da
  portaria, ocorrências, encomendas, itens de uso comum (empréstimos),
  unidades e moradores, relatórios dessas áreas. Gestão = Operacional +
  agenda e reuniões, comunicados, orçamentos e fornecedores, compras e ordem
  de compra (nota fiscal lida pela IA), patrimônio e estoque, obras,
  Assistente de IA, Relatório de Gestão em PDF, integração com o Superlógica.
- Pesquisa e roteiro de apresentação para a equipe: "Pesquisa de mercado e
  preços — JB Gestão Condominial" (Word, Drive › JB Gestão Condominal ›
  Comercial). Valores aplicados também no Plano Comercial, na Página do
  produto e no Programa de parceiros (exemplos recalculados pela faixa de 61
  a 120 unidades, R$ 549).
- Revisar a tabela com o custo real do piloto (tela Métricas do piloto) e
  cotações formais de concorrentes.
- **Implantação** (uma vez, por faixa — tabela acima; 11/10/2026): cadastro
  de unidades e moradores, configuração, perfis e treinamento da portaria.
  Não é devolvida depois de concluída. **Com integração ao Superlógica: o
  mesmo valor da faixa** (o dono tirou o mínimo de R$ 1.500 para não pesar
  nos pequenos). **Pode ser parcelada em até 3 vezes**, junto com as primeiras
  mensalidades. Sem desconto de implantação no plano anual (decisão do dono:
  quem assina anual e acumula dados dificilmente deixa o sistema).
- **Comunicados e convites de reunião** enviados pelo WhatsApp ou e-mail do
  próprio síndico(a)/administração não custam nada à JB: inclusos no Gestão.
- **Envio pelo bot da JB** (convites e comunicados, limite de 10 destinatários
  por envio; aguarda modelos da Meta): a Meta cobra cada mensagem. Incluso no
  Gestão enquanto for limitado a 10 por envio; envio em massa aos moradores
  pelo bot é do módulo "Atendimento ao morador" (abaixo).
- **Pacote de mensagens de WhatsApp** (na proposta comercial desde
  20/10/2026, valores sugeridos em 14/10 sobre o custo de R$ 0,035 por
  mensagem): **3 mensagens por unidade por mês inclusas nos dois planos**;
  pacotes extras mensais de **1.000 por R$ 89, 2.500 por R$ 199 e 5.000 por
  R$ 349**. Contam os avisos de encomenda, comunicados e convites pelo número
  da JB e avisos de ocorrência à gestão; a conversa da portaria com o bot não
  conta. Ao acabar, os avisos seguem no painel e no e-mail. O limite de cada
  condomínio é ajustado pelo ADM JB no painel. Revisar uma vez por ano ou
  quando a Meta mudar o preço.
- **Condomínios com portaria JB** (decisão de 11/10/2026, substitui a de
  04/10): **só o Operacional** vem incluso no contrato da portaria, **sem
  cobrança de implantação**. O Gestão é sob consulta, como para os demais
  condomínios.
- **Montreal Condomínio Clube I: isento nos dois planos** (decisão do dono,
  11/10/2026): já é cliente dos serviços da JB, cedeu o condomínio para o
  piloto e se comprometeu a indicar a JB. Tem 840 lotes e usa muito Obras.
- **Módulo futuro "Atendimento ao morador"** (ainda não desenvolvido): interação
  com os moradores — segunda via de boleto, reserva de áreas comuns e
  atendimento em geral. **Cobrado de todos, inclusive de quem tem portaria JB**
  (mais complexo, eleva custos de WhatsApp e IA). Preço a definir. Segunda via
  por integração com o sistema financeiro do condomínio, sem a JB emitir
  boletos. Não anunciar no site antes de existir.
- As condições abaixo (lançamento, pagamento, reajuste, cancelamento, atraso,
  dados) foram definidas junto com a tabela antiga e seguem valendo até o dono
  dizer o contrário; os descontos do plano anual valem sobre a nova tabela.
- **Lançamento**: primeiros 10 condomínios com 20% de desconto por 12 meses,
  não cumulativo com os descontos do plano anual.
- **Pagamento**: boleto ou Pix, vencimento dia 10; nota fiscal a cada
  pagamento; contrato no CNPJ do condomínio (troca de síndico não altera).
- **Reajuste** anual pelo IPCA; plano anual renova sozinho por 12 meses, salvo
  aviso de 30 dias.
- **Cancelamento**: mensal sem multa, com aviso de 30 dias. Anual parcelado:
  devolve o desconto já recebido. Anual à vista: devolvemos os meses não
  usados, descontada a diferença dos meses usados (pelo preço mensal). Sem
  multa se houver falha grave não resolvida em 10 dias após o aviso.
- **Atraso**: multa 2% + juros 1% ao mês; acesso suspenso a partir de 30 dias
  (dados preservados); contrato pode ser encerrado a partir de 60 dias.
- **Dados após cancelar**: 30 dias para exportar, depois apagados (LGPD).
- **Documento para clientes: "Proposta comercial — JB Gestão Condominial"**
  (PDF de 6 páginas, 11/10/2026, Drive › Comercial; fonte editável em
  "Proposta comercial — arquivos de edição": HTML + imagens, PDF gerado pelo
  Edge em modo headless). Sem custos, margens, concorrentes, nome de cliente
  nem regras internas; e-mail só no botão (não escrito). Mudou preço, plano
  ou condição → atualizar a proposta também. A planilha interna de custos e margens
  (`precificacao-jb-gestao.xlsx`) fica com o dono, **fora do repositório**:
  nunca publicar custos nem margens.
- Pendências do dono: contrato revisado por advogado; confirmar imposto e nota
  fiscal de software com o contador; trocar as estimativas da planilha pelos
  valores reais das faturas e do 1º mês do piloto.
- Antes de vender para fora (tratar no repositório do painel): Vercel do
  painel sair do Hobby (não permite uso comercial) para o Pro; Supabase Free →
  Pro (fotos de encomendas enchem 1 GB); conferir se o plano do n8n aguenta o
  "03 Processador" rodando a cada minuto (~43 mil execuções/mês).

## Sessões na nuvem (Claude Code)

- A rede do ambiente é limitada. Para uma sessão acessar o painel ou o banco,
  o dono libera em Ambiente → Editar → Acesso à rede → Personalizado os
  domínios `jb-gestao-cond.jbservicosrn.com.br`,
  `ieccmoscedqdexogytkv.supabase.co`, `fonts.googleapis.com` e
  `fonts.gstatic.com`. Mudanças no ambiente só valem para sessões novas.
- Nunca pedir senhas no chat nem em variáveis de ambiente.

## Economia de tokens (combinado com o dono)

- Uma conversa por assunto; `/clear` ao terminar uma tarefa (as decisões ficam
  aqui no CLAUDE.md), `/compact` no meio de tarefas longas, `/resume` só quando
  precisar de uma conversa antiga.
- Ao fim de conversas com decisões importantes, registrar neste arquivo.

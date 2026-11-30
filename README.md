<p align="center">
  <img src="logo-claro.png" alt="Apollus" width="260">
</p>

<h3 align="center">A vitrine dos artistas independentes</h3>
<p align="center">Encontre, negocie, contrate e apoie artistas, com contrato e Pix, num lugar só.</p>

<p align="center">
  <b>Hack Brasil 2026</b> · Trilha <b>Cultura &amp; economia criativa</b> · Time <b>Gabriela, Kaylane e Larissa</b>
</p>

<p align="center">
  🌐 <b>Demo:</b> <a href="#">COLE-AQUI-O-LINK-DA-DEMO</a> &nbsp;·&nbsp;
  🎬 <b>Vídeo:</b> <a href="#">COLE-AQUI-O-LINK-DO-VIDEO</a>
</p>

![Vitrine do Apollus](docs/vitrine.jpg)

---

## 📌 Sumário

- [O problema](#-o-problema)
- [A solução](#-a-solução)
- [Como funciona](#-como-funciona)
- [Exemplos de uso](#-exemplos-de-uso)
- [Teste em 2 minutos](#-teste-em-2-minutos)
- [Como executar](#-como-executar)
- [Arquitetura](#-arquitetura)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Segurança](#-segurança)
- [Próximos passos](#-próximos-passos)
- [Time](#-time)

---

## 🎭 O problema

No Brasil, quem precisa contratar um músico, uma dançarina, um mágico, um fotógrafo ou uma artesã depende de **indicação** ou de **garimpar as redes sociais**. Do outro lado, o artista independente:

| Dor | O que acontece na prática |
|---|---|
| **Não é encontrado** | Não aparece para quem está procurando na cidade dele |
| **Fecha tudo de boca** | Valor, data e local combinados por mensagem, sem contrato e sem prova |
| **Leva calote** | Toca, entrega a obra ou faz o ensaio e não recebe, ou o evento é cancelado em cima da hora |
| **Não tem como ser apoiado** | Quem gosta do trabalho não tem um jeito simples de investir nele |

## 💡 A solução

O **Apollus** organiza a jornada inteira, **do primeiro contato ao pagamento**:

| Etapa | O que o Apollus faz |
|---|---|
| 🔎 **Encontrar** | Vitrine com busca e filtros por categoria e especialidade (ex.: *Dançarinos › Dança do ventre*), estado, cidade e preço, mais um **mapa** com "Perto de mim" |
| 🎨 **Conhecer** | Perfil com **@ único**, capa, fotos em formato retrato (4:5) e **vídeos verticais** (9:16) |
| 💬 **Negociar** | Proposta com data, local e valor, **chat interno** que registra tudo, e contraproposta |
| 📄 **Formalizar** | **Contrato gerado automaticamente** com valor, sinal, cancelamento e direitos de imagem |
| 💸 **Pagar** | **Sinal via Pix** para garantir a data e saldo até o dia do evento. A chave Pix do artista **só aparece depois do aceite** |
| ✦ **Apoiar** | O contratante pode **investir no artista**: apoio mensal, apoio único ou apoio a **projetos com meta e recompensas**. É financiamento coletivo, **sem participação societária nem promessa de retorno** |
| ♥ **Acompanhar** | Área do contratante com artistas salvos, negociações, apoios e histórico |

São **10 categorias**: Músicos, Dançarinos, Bailarinos, Mágicos, Artes cênicas, Cosplay, Sósias, Fotógrafos, Pintores e Artesãos. O artista **escreve com as próprias palavras o que faz**, e isso vira filtro na vitrine automaticamente.

♿ **Acessibilidade:** tema claro, tema escuro e **alto contraste** (letra maior, cores fortes e foco visível para quem navega pelo teclado).

| Perfil do artista | Negociação com chat, contrato e Pix |
|---|---|
| ![Perfil](docs/perfil.jpg) | ![Negociação](docs/negociacao.jpg) |

| Apoio a projetos (tema escuro) |
|---|
| ![Apoio a projetos no tema escuro](docs/apoio-tema-escuro.jpg) |

## ⚙️ Como funciona

```mermaid
flowchart LR
  A[Contratante busca na vitrine] --> B[Abre o perfil do artista]
  B --> C[Envia proposta: data, local, valor]
  C --> D{Artista responde no chat}
  D -- aceita --> F[Contrato gerado automaticamente]
  D -- contraproposta --> E[Contratante aceita ou recusa]
  E -- aceita --> F
  D -- recusa --> X[Encerrada]
  F --> G[Sinal via Pix: data garantida]
  G --> H[Saldo até o dia do evento: concluída]
```

Cada mudança de etapa (proposta, contraproposta, aceite, pagamento) fica **registrada automaticamente no chat**, que vira a prova do que foi combinado.

## 🧭 Exemplos de uso

**1. Uma noiva procura música para a cerimônia**
Ela filtra por *Músicos › Cordas* em *Ribeirão Preto/SP*, abre o perfil do **Quarteto Allegro**, assiste aos vídeos e envia uma proposta de **R$ 1.500** para 20/12, às 17h. O quarteto responde no chat com uma contraproposta de **R$ 1.700**, ela aceita, o contrato é gerado e ela paga o **sinal de R$ 850** por Pix. A data está garantida.

**2. Uma escola quer uma contação de histórias**
A escola filtra por *Artes cênicas › Contação de histórias* no estado do *RJ*, salva duas artistas (♥) para comparar e contrata a que cabe no orçamento.

**3. Um fã quer ajudar uma banda a gravar o EP**
Ele abre o projeto *"Gravar o nosso primeiro EP"* da **Banda Vinil 80**, escolhe a recompensa de **R$ 100** (EP autografado) e paga por Pix. A barra de progresso do projeto sobe na hora.

**4. Uma bailarina cria a vitrine dela**
Ela clica em **"Sou artista"** e escolhe o @ (o site avisa na hora se já existe e sugere outro). Depois envia as fotos e a capa, que são recortadas automaticamente, cola os links dos vídeos e informa a chave Pix e o sinal (30%, 50% ou 100%).

## ⏱️ Teste em 2 minutos

1. Abra a demo e clique em **Dançarinos → Dança do ventre**. Depois escolha **São Paulo → Ribeirão Preto** e clique em **📍 Perto de mim**.
2. Abra um perfil e veja as abas **Fotos** e **Vídeos**.
3. Clique em **Quero contratar** e envie uma proposta.
4. Na negociação:
   - **Modo demonstração:** use **"Ver como: Artista"** para fazer uma contraproposta, volte para **Contratante** e aceite.
   - **Modo conectado:** os perfis de demonstração aceitam a proposta automaticamente.
5. Clique em **Ver contrato** e depois em **Pagar sinal via Pix → Simular pagamento confirmado**.
6. Abra **@bandavinil80**, apoie o projeto do EP e veja a área **Contratante**.
7. Teste os temas **☀ ☾ A+** no topo da página.

> Os pagamentos são **simulados** (ambiente de teste). Nenhum dinheiro é cobrado.

## 🚀 Como executar

O Apollus é um **site estático** (HTML, CSS e JavaScript, sem etapa de build) e funciona de dois jeitos.

### Opção 1: Modo demonstração (sem instalar nada)

```bash
git clone https://github.com/SEU-USUARIO/apollus.git
cd apollus
# abra o index.html no navegador, ou sirva a pasta:
python3 -m http.server 8000   # e acesse http://localhost:8000
```

- Vem com **28 artistas fictícios** em vários estados.
- Os dados ficam salvos **só no seu navegador** (localStorage).
- O selo **"Modo demonstração"** aparece no topo da página.

### Opção 2: Modo conectado (Supabase + Cloudflare Pages)

Tem login, banco de dados real, fotos no Storage, chat em tempo real e Pix de teste.

**1. Banco de dados (Supabase)**
1. Crie um projeto em [supabase.com](https://supabase.com), na região **São Paulo**. Deixe marcadas as opções *Enable Data API*, *Grant API access to new tables automatically* e *Enable RLS*.
2. **SQL Editor → New query:** rode [`supabase/schema.sql`](supabase/schema.sql). Depois, numa nova query, rode [`supabase/seed.sql`](supabase/seed.sql) (perfis de demonstração).
3. **Authentication → Sign In / Providers → Email:** para testar rápido, desligue *Confirm email*.
4. **Authentication → URL Configuration:** em *Site URL* e em *Redirect URLs*, coloque o endereço do site publicado. Isso é necessário para a recuperação de senha funcionar.
5. **Edge Functions → Deploy a new function → Via editor:** crie a função `simular-pix` com o conteúdo de [`supabase/functions/simular-pix/index.ts`](supabase/functions/simular-pix/index.ts).
6. **Edge Functions → Secrets:** crie `PIX_MODO_TESTE` com o valor `true`.
7. **Project Settings → API:** copie a **Project URL** e a chave **anon public**.

**2. Configuração do site:** edite o [`config.js`](config.js):

```js
window.APOLLUS_CONFIG = {
  supabaseUrl: "https://SEU-PROJETO.supabase.co",
  supabaseAnonKey: "sua-chave-anon-public"
};
```

> 🔐 A chave *anon* é pública por natureza: a segurança vem das regras do banco (RLS). **Nunca** coloque a chave `service_role` no site nem no GitHub.

**3. Publicação (Cloudflare Pages)**
1. Em [dash.cloudflare.com](https://dash.cloudflare.com), vá em **Workers & Pages → Create → Pages → Connect to Git** e escolha este repositório.
2. Framework preset: **None** · Build command: *(vazio)* · Build output directory: `/`
3. **Save and Deploy.** O arquivo [`_headers`](_headers) aplica sozinho os cabeçalhos de segurança.

**4. Testar o fluxo entre duas pessoas**
Crie uma conta de artista em **"Sou artista"**. Em outra conta (ou outro navegador), envie uma proposta para esse artista. Os dois conversam pelo chat em tempo real.

## 🏗️ Arquitetura

```mermaid
flowchart TB
  U[Navegador<br/>HTML + CSS + JS] -->|login, dados| SB[(Supabase<br/>PostgreSQL + RLS)]
  U -->|fotos| ST[Supabase Storage]
  U -->|chat ao vivo| RT[Supabase Realtime]
  U -->|confirmar Pix de teste| EF[Edge Function<br/>simular-pix]
  EF -->|chave secreta do servidor| SB
  SB -->|gatilhos| T[Contrato, cobranças<br/>e histórico no chat]
  CF[Cloudflare Pages] -->|hospeda| U
```

| Camada | Tecnologia |
|---|---|
| Front-end | HTML, CSS e JavaScript puro · [Leaflet](https://leafletjs.com) + OpenStreetMap |
| Back-end | [Supabase](https://supabase.com): PostgreSQL, Auth, Storage, Realtime e Edge Functions |
| Hospedagem | [Cloudflare Pages](https://pages.cloudflare.com) |

**Principais tabelas:** `artistas` (@ único), `servicos`, `midias`, `artista_pix` (privada), `negociacoes`, `mensagens`, `pagamentos`, `contratos`, `contratantes`, `favoritos`, `projetos`, `recompensas` e `apoios`.

## 📁 Estrutura do projeto

```
apollus/
├── index.html            página e estrutura
├── styles.css            visual e os 3 temas
├── app.js                vitrine, perfis, negociação, chat, Pix, apoios e cadastro
├── config.js             chaves do Supabase (vazio = modo demonstração)
├── marca-*.png, logo-*.png, icone-*.png   identidade visual (versões clara e escura)
├── _headers              cabeçalhos de segurança (CSP, HSTS, anti-clickjacking)
├── vendor/supabase.js    biblioteca oficial supabase-js 2.120.0 (código aberto, MIT)
├── supabase/
│   ├── schema.sql        tabelas, regras de segurança (RLS), gatilhos e Storage
│   ├── seed.sql          28 perfis de demonstração, serviços, fotos e projetos
│   └── functions/simular-pix/index.ts   confirmação de Pix em ambiente de teste
├── docs/                 capturas de tela
├── SEGURANCA.md          teste de segurança (pentest) e resultados
└── README.md
```

## 🔐 Segurança

As regras do negócio ficam **no banco de dados**, não no navegador:

- ninguém marca uma negociação como paga sem o servidor confirmar;
- ninguém escreve no chat fingindo ser a outra pessoa;
- ninguém altera o valor inicial nem o texto do contrato;
- a chave Pix só aparece para as partes, e só depois do aceite;
- cada pessoa só vê as próprias negociações e só envia arquivos na própria pasta.

Os 17 testes de invasão e os resultados estão em [SEGURANCA.md](SEGURANCA.md).

## 🛣️ Próximos passos

- [ ] Gateway de pagamento real, com webhook assinado, no lugar do Pix de teste
- [ ] Assinatura digital do contrato
- [ ] Avaliações depois de cada evento
- [ ] Agenda do artista e relatório de ganhos
- [ ] Artista criar o próprio projeto de apoio pelo painel

## 👩‍💻 Time

| | |
|---|---|
| **Gabriela** | Desenvolvimento e produto |
| **Kaylane** | Desenvolvimento e produto |
| **Larissa** | Desenvolvimento e produto |

Projeto desenvolvido para o **Hack Brasil 2026**. Os artistas, as fotos e os valores da demonstração são **fictícios**.

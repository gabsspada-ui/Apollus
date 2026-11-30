-- =====================================================================
-- APOLLUS · banco de dados (Supabase / PostgreSQL)
-- Rode no Supabase: SQL Editor → New query → cole tudo → Run
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- CATEGORIAS (dá para criar novas sem mexer no código)
-- ---------------------------------------------------------------------
create table categorias (
  nome        text primary key,
  sugestoes   text[] not null default '{}',   -- especialidades sugeridas no cadastro
  ordem       int not null default 0
);

insert into categorias (nome, sugestoes, ordem) values
 ('Músicos',       '{Banda,Cantor(a),DJ,Instrumentista,Cordas,Saxofonista,Samba,Sertanejo,Rock,Coral}', 1),
 ('Dançarinos',    '{Dança do ventre,Tribal fusion,Dança de salão,Hip hop,Danças urbanas,Acrobacia,Forró,Axé}', 2),
 ('Bailarinos',    '{Ballet clássico,Contemporâneo,Jazz}', 3),
 ('Mágicos',       '{Mágica de palco,Close-up,Infantil,Mentalismo}', 4),
 ('Artes cênicas', '{Teatro,Palhaço,Circo,Acrobacia,Malabares,Perna de pau,Stand-up,Contação de histórias}', 5),
 ('Cosplay',       '{Anime,Super-heróis,Games,Personagens infantis}', 6),
 ('Sósias',        '{Cantores,Atores,Personalidades}', 7),
 ('Fotógrafos',    '{Casamento,Ensaio,Eventos,Produto}', 8),
 ('Pintores',      '{Óleo,Aquarela,Grafite,Retrato,Ilustração}', 9),
 ('Artesãos',      '{Cerâmica,Madeira,Escultura,Crochê,Bijuteria,Macramê,Papelaria}', 10);

-- ---------------------------------------------------------------------
-- ARTISTAS (a vitrine pública)
-- ---------------------------------------------------------------------
create table artistas (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references auth.users(id) on delete cascade,   -- nulo = perfil de demonstração
  demo            boolean not null default false,
  handle          text not null,                         -- o @, único
  nome            text not null,                         -- nome completo ou da empresa
  nome_artistico  text not null,
  categoria       text not null references categorias(nome),
  especialidades  text[] not null default '{}',          -- o que a pessoa escreveu que faz
  uf              char(2) not null check (uf in ('AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO')),
  cidade          text not null,
  bairro          text,
  lat             numeric(9,6),                          -- aproximado (bairro), nunca o endereço exato
  lng             numeric(9,6),
  integrantes     text,
  bio             text check (length(bio) <= 2000),
  informacoes     text,
  foto_url        text,                                  -- 1080x1080
  capa_url        text,                                  -- 1640x624, padrão capa do Facebook
  ativo           boolean not null default true,
  criado_em       timestamptz not null default now(),
  atualizado_em   timestamptz not null default now(),
  constraint handle_formato check (handle ~ '^[a-z0-9._]{3,24}$')
);
-- o @ nunca se repete (nem com maiúscula/minúscula diferente)
create unique index artistas_handle_unico on artistas (lower(handle));
create index artistas_local on artistas (uf, cidade);
create index artistas_categoria on artistas (categoria);
create index artistas_especialidades on artistas using gin (especialidades);

-- checagem do @ em tempo real no cadastro
create or replace function handle_disponivel(p_handle text)
returns boolean language sql stable security definer set search_path = public as $$
  select not exists (select 1 from artistas where lower(handle) = lower(p_handle));
$$;

-- ---------------------------------------------------------------------
-- SERVIÇOS E OBRAS
-- ---------------------------------------------------------------------
create table servicos (
  id          uuid primary key default gen_random_uuid(),
  artista_id  uuid not null references artistas(id) on delete cascade,
  nome        text not null,
  preco       numeric(10,2) not null check (preco >= 0),
  unidade     text not null default 'serviço' check (unidade in ('serviço','obra','por m²')),
  ativo       boolean not null default true,
  criado_em   timestamptz not null default now()
);
create index servicos_artista on servicos (artista_id);

-- ---------------------------------------------------------------------
-- PORTFÓLIO (fotos e vídeos)
-- ---------------------------------------------------------------------
create table midias (
  id          uuid primary key default gen_random_uuid(),
  artista_id  uuid not null references artistas(id) on delete cascade,
  tipo        text not null check (tipo in ('foto','reel')),
  formato     text not null default '4:5' check (formato in ('1:1','4:5','9:16')),  -- padrão Instagram/Facebook
  origem      text not null default 'upload' check (origem in ('upload','instagram','facebook','youtube','tiktok')),
  url         text not null,             -- arquivo no Storage do Supabase ou link do reel
  thumb_url   text,
  legenda     text,
  ordem       int not null default 0,
  criado_em   timestamptz not null default now()
);
create index midias_artista on midias (artista_id, ordem);

-- ---------------------------------------------------------------------
-- DADOS DE RECEBIMENTO (privado: só o artista vê; contratante só depois do aceite)
-- ---------------------------------------------------------------------
create table artista_pix (
  artista_id  uuid primary key references artistas(id) on delete cascade,
  tipo_chave  text not null check (tipo_chave in ('CPF/CNPJ','E-mail','Telefone','Chave aleatória')),
  chave       text not null,
  titular     text not null,
  sinal_pct   int not null default 50 check (sinal_pct in (30,50,100)),
  atualizado_em timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- NEGOCIAÇÕES
-- ---------------------------------------------------------------------
create table negociacoes (
  id                uuid primary key default gen_random_uuid(),
  artista_id        uuid not null references artistas(id),
  contratante_id    uuid not null references auth.users(id),
  servico_id        uuid references servicos(id) on delete set null,
  servico_nome      text not null,                       -- cópia, caso o serviço mude depois
  unidade           text not null default 'serviço',
  contratante_nome  text not null,
  contratante_contato text not null,
  data_evento       date,
  hora_evento       time,
  local_evento      text,
  valor_inicial     numeric(10,2) not null check (valor_inicial between 1 and 1000000),
  valor_atual       numeric(10,2) not null check (valor_atual between 1 and 1000000),
  sinal_pct         int not null default 50,
  status            text not null default 'enviada'
                    check (status in ('enviada','contraproposta','aceita','confirmada','concluida','recusada')),
  criado_em         timestamptz not null default now(),
  atualizado_em     timestamptz not null default now()
);
create index negociacoes_artista on negociacoes (artista_id, status);
create index negociacoes_contratante on negociacoes (contratante_id, status);

-- ---------------------------------------------------------------------
-- CHAT INTERNO
-- ---------------------------------------------------------------------
create table mensagens (
  id              uuid primary key default gen_random_uuid(),
  negociacao_id   uuid not null references negociacoes(id) on delete cascade,
  autor           text not null check (autor in ('artista','contratante','sistema')),
  autor_id        uuid references auth.users(id),
  texto           text not null check (length(texto) between 1 and 4000),
  criado_em       timestamptz not null default now()
);
create index mensagens_negociacao on mensagens (negociacao_id, criado_em);

-- ---------------------------------------------------------------------
-- PAGAMENTOS (sinal e saldo via Pix; atualizados pelo webhook do gateway)
-- ---------------------------------------------------------------------
create table pagamentos (
  id              uuid primary key default gen_random_uuid(),
  negociacao_id   uuid not null references negociacoes(id) on delete cascade,
  parte           text not null check (parte in ('sinal','saldo')),
  valor           numeric(10,2) not null check (valor >= 0),
  status          text not null default 'pendente' check (status in ('pendente','pago','estornado','expirado')),
  gateway         text not null default 'abacatepay',
  gateway_id      text,                                  -- id da cobrança no gateway
  pix_copia_cola  text,
  pago_em         timestamptz,
  criado_em       timestamptz not null default now(),
  unique (negociacao_id, parte)
);

-- ---------------------------------------------------------------------
-- CONTRATOS
-- ---------------------------------------------------------------------
create table contratos (
  id                      uuid primary key default gen_random_uuid(),
  negociacao_id           uuid not null unique references negociacoes(id) on delete cascade,
  texto                   text not null,
  versao                  int not null default 1,
  aceito_artista_em       timestamptz,
  aceito_contratante_em   timestamptz,
  criado_em               timestamptz not null default now()
);


-- ---------------------------------------------------------------------
-- CONTRATANTES (perfil de quem busca e contrata)
-- ---------------------------------------------------------------------
create table contratantes (
  user_id       uuid primary key references auth.users(id) on delete cascade,
  nome          text not null,
  tipo          text not null default 'Pessoa física'
                check (tipo in ('Pessoa física','Empresa','Produtora de eventos','Casa de shows / bar','Escola / ONG','Prefeitura / órgão público')),
  uf            char(2),
  cidade        text,
  interesses    text,
  criado_em     timestamptz not null default now()
);

-- artistas salvos pelo contratante
create table favoritos (
  user_id     uuid not null references auth.users(id) on delete cascade,
  artista_id  uuid not null references artistas(id) on delete cascade,
  criado_em   timestamptz not null default now(),
  primary key (user_id, artista_id)
);

-- ---------------------------------------------------------------------
-- PROJETOS E APOIOS (investir nos artistas: financiamento coletivo e mecenato,
-- sem participação societária nem promessa de retorno financeiro)
-- ---------------------------------------------------------------------
create table projetos (
  id          uuid primary key default gen_random_uuid(),
  artista_id  uuid not null references artistas(id) on delete cascade,
  titulo      text not null,
  descricao   text,
  meta        numeric(10,2) not null check (meta > 0),
  prazo       date,
  arrecadado_inicial  numeric(10,2) not null default 0,   -- valores já arrecadados fora do Apollus
  apoiadores_iniciais int not null default 0,
  status      text not null default 'aberto' check (status in ('aberto','concluido','cancelado')),
  criado_em   timestamptz not null default now()
);
create index projetos_artista on projetos (artista_id, status);

create table recompensas (
  id          uuid primary key default gen_random_uuid(),
  projeto_id  uuid not null references projetos(id) on delete cascade,
  valor       numeric(10,2) not null check (valor > 0),
  descricao   text not null,
  limite      int                                   -- vagas, se houver
);

create table apoios (
  id              uuid primary key default gen_random_uuid(),
  apoiador_id     uuid not null references auth.users(id),
  artista_id      uuid not null references artistas(id),
  projeto_id      uuid references projetos(id),      -- nulo = apoio direto ao artista
  recompensa_id   uuid references recompensas(id),
  tipo            text not null check (tipo in ('projeto','mensal','unico')),
  valor           numeric(10,2) not null check (valor between 5 and 50000),
  status          text not null default 'pendente' check (status in ('pendente','pago','cancelado','estornado')),
  gateway_id      text,
  criado_em       timestamptz not null default now()
);
create index apoios_apoiador on apoios (apoiador_id);
create index apoios_projeto on apoios (projeto_id, status);

-- quanto cada projeto já arrecadou
create view projetos_progresso with (security_invoker = true) as
  select p.*, p.arrecadado_inicial + coalesce(sum(a.valor) filter (where a.status = 'pago'), 0) as arrecadado,
         p.apoiadores_iniciais + count(a.id) filter (where a.status = 'pago') as apoiadores
  from projetos p left join apoios a on a.projeto_id = p.id
  group by p.id;

-- ---------------------------------------------------------------------
-- AUTOMAÇÕES
-- ---------------------------------------------------------------------
-- atualiza "atualizado_em"
create or replace function tg_atualizado_em() returns trigger language plpgsql as $$
begin new.atualizado_em := now(); return new; end $$;
create trigger artistas_atualizado    before update on artistas    for each row execute function tg_atualizado_em();
create trigger negociacoes_atualizado before update on negociacoes for each row execute function tg_atualizado_em();
create trigger pix_atualizado         before update on artista_pix for each row execute function tg_atualizado_em();

-- formata valores em reais: 1234.5 -> R$ 1.234,50
create or replace function brl(v numeric) returns text language sql immutable as $$
  select 'R$ ' || translate(to_char(v,'FM999,999,990.00'), ',.', '.,');
$$;

-- registra no chat cada mudança de status/valor (vira prova do combinado)
create or replace function tg_negociacao_historico() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into mensagens (negociacao_id, autor, texto)
    values (new.id, 'sistema', format('Proposta enviada: %s por %s', new.servico_nome, brl(new.valor_atual)));
    if new.status = 'aceita' then
      insert into mensagens (negociacao_id, autor, texto)
      values (new.id, 'sistema', 'Perfil de demonstração: proposta aceita automaticamente para você testar o fluxo. Contrato gerado.');
    end if;
  elsif new.status is distinct from old.status or new.valor_atual is distinct from old.valor_atual then
    insert into mensagens (negociacao_id, autor, texto)
    values (new.id, 'sistema', case new.status
      when 'contraproposta' then format('Contraproposta do artista: %s', brl(new.valor_atual))
      when 'aceita'     then format('Proposta aceita: %s. Contrato gerado.', brl(new.valor_atual))
      when 'confirmada' then 'Sinal confirmado. Data garantida!'
      when 'concluida'  then 'Saldo confirmado. Negociação concluída.'
      when 'recusada'   then 'Negociação encerrada.'
      else 'Negociação atualizada.' end);
  end if;
  return new;
end $$;
create trigger negociacoes_historico after insert or update on negociacoes
  for each row execute function tg_negociacao_historico();


-- quando a proposta é aceita: gera o contrato e as cobranças (sinal e saldo)
create or replace function tg_negociacao_fechamento() returns trigger
language plpgsql security definer set search_path = public as $$
declare a artistas; sinal numeric(10,2); txt text;
begin
  if new.status <> 'aceita' or (tg_op = 'UPDATE' and old.status = 'aceita') then return new; end if;
  select * into a from artistas where id = new.artista_id;
  sinal := round(new.valor_atual * new.sinal_pct / 100.0, 2);
  txt := format(E'CONTRATO DE PRESTAÇÃO DE SERVIÇO ARTÍSTICO\n\n'
    'CONTRATANTE: %s (%s)\nCONTRATADO(A): %s, nome artístico "%s"\n\n'
    '1. OBJETO. %s "%s", na data %s%s%s.\n\n'
    '2. VALOR. %s, pago da seguinte forma:\n   a) Sinal de %s%% (%s) via Pix, para garantir a data;\n   b) Saldo de %s até o dia do evento, antes do início da apresentação.\n\n'
    '3. CANCELAMENTO. Se o CONTRATANTE cancelar com menos de 15 dias de antecedência, o sinal fica com o(a) CONTRATADO(A) a título de indenização. Se o(a) CONTRATADO(A) cancelar, devolverá o sinal integralmente em até 5 dias.\n\n'
    '4. ESTRUTURA. O CONTRATANTE garante energia elétrica, espaço adequado e acesso ao local, conforme combinado no chat da negociação.\n\n'
    '5. DIREITOS AUTORAIS E IMAGEM. Os direitos sobre a obra e a apresentação pertencem ao(à) artista. O CONTRATANTE pode registrar e divulgar o evento para uso pessoal, sem fins comerciais.\n\n'
    '6. FORO. Fica eleito o foro da comarca de %s/%s.\n\nDocumento gerado pelo Apollus. Modelo de referência; revise antes de assinar.',
    new.contratante_nome, new.contratante_contato, a.nome, a.nome_artistico,
    case when new.unidade = 'obra' then 'Venda da obra' else 'Prestação do serviço' end, new.servico_nome,
    coalesce(to_char(new.data_evento,'DD/MM/YYYY'),'a definir'),
    coalesce(', às ' || to_char(new.hora_evento,'HH24:MI'),''), coalesce(', no local: ' || nullif(new.local_evento,''),''),
    brl(new.valor_atual), new.sinal_pct, brl(sinal), brl(new.valor_atual - sinal), a.cidade, a.uf);
  insert into contratos (negociacao_id, texto) values (new.id, txt) on conflict (negociacao_id) do nothing;
  insert into pagamentos (negociacao_id, parte, valor) values (new.id, 'sinal', sinal) on conflict (negociacao_id, parte) do nothing;
  if new.valor_atual - sinal > 0 then
    insert into pagamentos (negociacao_id, parte, valor) values (new.id, 'saldo', new.valor_atual - sinal) on conflict (negociacao_id, parte) do nothing;
  end if;
  return new;
end $$;
create trigger negociacoes_fechamento after insert or update on negociacoes
  for each row execute function tg_negociacao_fechamento();

-- quando o gateway confirma o pagamento, avança a negociação
create or replace function tg_pagamento_confirmado() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'pago' and old.status is distinct from 'pago' then
    update negociacoes set status = case
        when new.parte = 'saldo' then 'concluida'
        when exists (select 1 from pagamentos where negociacao_id = new.negociacao_id and parte = 'saldo') then 'confirmada'
        else 'concluida' end
    where id = new.negociacao_id;
  end if;
  return new;
end $$;
create trigger pagamentos_confirmado after update on pagamentos
  for each row execute function tg_pagamento_confirmado();

-- ---------------------------------------------------------------------
-- SEGURANÇA (RLS)
-- ---------------------------------------------------------------------
-- é dono do perfil de artista?
create or replace function eh_dono_artista(p_artista uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from artistas where id = p_artista and user_id = auth.uid());
$$;
-- participa da negociação (como artista ou contratante)?
create or replace function eh_parte(p_neg uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from negociacoes n join artistas a on a.id = n.artista_id
    where n.id = p_neg and (n.contratante_id = auth.uid() or a.user_id = auth.uid()));
$$;
create or replace function papel_na_negociacao(p_neg uuid) returns text
language sql stable security definer set search_path = public as $$
  select case
    when n.contratante_id = auth.uid() then 'contratante'
    when a.user_id = auth.uid() then 'artista' end
  from negociacoes n join artistas a on a.id = n.artista_id where n.id = p_neg;
$$;

-- chave Pix do artista: só para as partes e só depois do aceite
create or replace function pix_da_negociacao(p_neg uuid)
returns table (tipo_chave text, chave text, titular text, sinal_pct int)
language sql stable security definer set search_path = public as $$
  select p.tipo_chave, p.chave, p.titular, p.sinal_pct
  from negociacoes n join artista_pix p on p.artista_id = n.artista_id
  where n.id = p_neg and eh_parte(p_neg) and n.status in ('aceita','confirmada','concluida');
$$;

alter table categorias  enable row level security;
alter table artistas    enable row level security;
alter table servicos    enable row level security;
alter table midias      enable row level security;
alter table artista_pix enable row level security;
alter table negociacoes enable row level security;
alter table mensagens   enable row level security;
alter table pagamentos  enable row level security;
alter table contratos   enable row level security;
alter table contratantes enable row level security;
alter table favoritos    enable row level security;
alter table projetos     enable row level security;
alter table recompensas  enable row level security;
alter table apoios       enable row level security;

-- vitrine pública
create policy "categorias: todos leem" on categorias for select using (true);
create policy "artistas: todos leem os ativos" on artistas for select using (ativo or user_id = auth.uid());
create policy "artistas: cria o próprio" on artistas for insert with check (user_id = auth.uid());
create policy "artistas: edita o próprio" on artistas for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "servicos: todos leem" on servicos for select using (true);
create policy "servicos: dono gerencia" on servicos for all using (eh_dono_artista(artista_id)) with check (eh_dono_artista(artista_id));
create policy "midias: todos leem" on midias for select using (true);
create policy "midias: dono gerencia" on midias for all using (eh_dono_artista(artista_id)) with check (eh_dono_artista(artista_id));

-- Pix: só o próprio artista (contratante usa pix_da_negociacao)
create policy "pix: só o dono" on artista_pix for all using (eh_dono_artista(artista_id)) with check (eh_dono_artista(artista_id));

-- negociações: só as partes
create policy "negociacoes: partes leem" on negociacoes for select using (contratante_id = auth.uid() or eh_dono_artista(artista_id));
create policy "negociacoes: contratante cria" on negociacoes for insert with check (contratante_id = auth.uid());
create policy "negociacoes: partes atualizam" on negociacoes for update using (contratante_id = auth.uid() or eh_dono_artista(artista_id));

-- chat: só as partes, e cada um escreve em seu nome
create policy "mensagens: partes leem" on mensagens for select using (eh_parte(negociacao_id));
create policy "mensagens: partes escrevem" on mensagens for insert
  with check (autor_id = auth.uid() and autor = papel_na_negociacao(negociacao_id));

-- pagamentos e contratos: partes leem; quem grava é o servidor (service role / webhook)
create policy "pagamentos: partes leem" on pagamentos for select using (eh_parte(negociacao_id));
create policy "contratos: partes leem" on contratos for select using (eh_parte(negociacao_id));
create policy "contratos: partes aceitam" on contratos for update using (eh_parte(negociacao_id));

-- contratante: perfil e salvos são só dele
create policy "contratantes: o próprio" on contratantes for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "favoritos: os próprios" on favoritos for all using (user_id = auth.uid()) with check (user_id = auth.uid());
-- projetos e recompensas: públicos; o artista gerencia os seus
create policy "projetos: todos leem" on projetos for select using (true);
create policy "projetos: dono gerencia" on projetos for all using (eh_dono_artista(artista_id)) with check (eh_dono_artista(artista_id));
create policy "recompensas: todos leem" on recompensas for select using (true);
create policy "recompensas: dono gerencia" on recompensas for all
  using (exists (select 1 from projetos p where p.id = projeto_id and eh_dono_artista(p.artista_id)))
  with check (exists (select 1 from projetos p where p.id = projeto_id and eh_dono_artista(p.artista_id)));
-- apoios: o apoiador vê os seus, o artista vê os que recebeu; quem confirma o pagamento é o servidor
create policy "apoios: apoiador e artista leem" on apoios for select using (apoiador_id = auth.uid() or eh_dono_artista(artista_id));
create policy "apoios: apoiador cria" on apoios for insert with check (apoiador_id = auth.uid() and status = 'pendente');


-- ---------------------------------------------------------------------
-- REGRAS DE NEGÓCIO PROTEGIDAS NO BANCO (resultado do pentest)
-- Ninguém consegue "pular" etapas pelo navegador: as transições de status
-- são validadas aqui, e "confirmada"/"concluida" só o servidor (webhook do Pix) grava.
-- ---------------------------------------------------------------------
create or replace function tg_negociacao_regras() returns trigger
language plpgsql security definer set search_path = public as $$
declare papel text;
begin
  if coalesce(auth.role(), '') = 'service_role' then return new; end if;

  if tg_op = 'INSERT' then
    if new.status <> 'enviada' then raise exception 'Uma proposta nova começa como "enviada".'; end if;
    new.valor_atual := new.valor_inicial;
    -- perfil de demonstração (sem dono): aceita na hora, para qualquer pessoa testar o fluxo completo
    if exists (select 1 from artistas where id = new.artista_id and user_id is null) then new.status := 'aceita'; end if;
    new.sinal_pct := coalesce((select sinal_pct from artista_pix where artista_id = new.artista_id), 50);
    if exists (select 1 from artistas where id = new.artista_id and user_id = auth.uid()) then
      raise exception 'O artista não pode enviar proposta para si mesmo.'; end if;
    return new;
  end if;

  -- campos que nunca mudam depois de criados
  if new.artista_id <> old.artista_id or new.contratante_id <> old.contratante_id or new.valor_inicial <> old.valor_inicial
     or new.sinal_pct <> old.sinal_pct or new.criado_em <> old.criado_em or new.servico_nome <> old.servico_nome then
    raise exception 'Campo protegido não pode ser alterado.'; end if;

  papel := papel_na_negociacao(old.id);
  if papel is null then raise exception 'Você não participa desta negociação.'; end if;

  -- só detalhes (data, hora, local) enquanto está em negociação
  if new.status = old.status and new.valor_atual = old.valor_atual then
    if old.status in ('enviada','contraproposta') then return new; end if;
    raise exception 'Negociação fechada não pode ser editada.';
  end if;

  if papel = 'artista' and old.status = 'enviada' and new.status = 'aceita' and new.valor_atual = old.valor_atual then return new; end if;
  if papel = 'artista' and old.status in ('enviada','contraproposta') and new.status = 'contraproposta' and new.valor_atual <> old.valor_atual then return new; end if;
  if papel = 'contratante' and old.status = 'contraproposta' and new.status = 'aceita' and new.valor_atual = old.valor_atual then return new; end if;
  if old.status in ('enviada','contraproposta') and new.status = 'recusada' and new.valor_atual = old.valor_atual then return new; end if;

  raise exception 'Transição não permitida: % → % (%).', old.status, new.status, papel;
end $$;
create trigger negociacoes_regras before insert or update on negociacoes
  for each row execute function tg_negociacao_regras();

-- contrato: o texto é gerado pelo servidor; cada parte só registra o próprio aceite
create or replace function tg_contrato_regras() returns trigger
language plpgsql security definer set search_path = public as $$
declare papel text;
begin
  if coalesce(auth.role(), '') = 'service_role' then return new; end if;
  papel := papel_na_negociacao(old.negociacao_id);
  if new.texto <> old.texto or new.versao <> old.versao or new.negociacao_id <> old.negociacao_id then
    raise exception 'O texto do contrato não pode ser alterado pelo navegador.'; end if;
  if papel = 'artista' and new.aceito_contratante_em is distinct from old.aceito_contratante_em then raise exception 'Aceite de outra parte.'; end if;
  if papel = 'contratante' and new.aceito_artista_em is distinct from old.aceito_artista_em then raise exception 'Aceite de outra parte.'; end if;
  if papel = 'artista' then new.aceito_artista_em := now(); end if;
  if papel = 'contratante' then new.aceito_contratante_em := now(); end if;
  return new;
end $$;
create trigger contratos_regras before update on contratos
  for each row execute function tg_contrato_regras();

-- ---------------------------------------------------------------------
-- ARQUIVOS (Supabase Storage): fotos e vídeos ficam em midias/<id do usuário>/...
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('midias', 'midias', true, 10485760, array['image/jpeg','image/png','image/webp','video/mp4'])
on conflict (id) do nothing;

create policy "midias: dono envia" on storage.objects for insert to authenticated
  with check (bucket_id = 'midias' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "midias: dono altera" on storage.objects for update to authenticated
  using (bucket_id = 'midias' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "midias: dono apaga" on storage.objects for delete to authenticated
  using (bucket_id = 'midias' and (storage.foldername(name))[1] = auth.uid()::text);

-- funções internas não ficam expostas para visitantes anônimos
revoke execute on function eh_parte(uuid), papel_na_negociacao(uuid), pix_da_negociacao(uuid) from anon;

-- chat em tempo real
alter publication supabase_realtime add table mensagens;
alter publication supabase_realtime add table negociacoes;

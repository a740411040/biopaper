create extension if not exists "pgcrypto";
create extension if not exists "vector";

do $$
begin
  if exists (select 1 from information_schema.schemata where schema_name = 'storage') then
    execute $storage$
      insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
      values ('biopaper-pdfs', 'biopaper-pdfs', false, 31457280, array['application/pdf'])
      on conflict (id) do update set
        file_size_limit = excluded.file_size_limit,
        allowed_mime_types = excluded.allowed_mime_types
    $storage$;
  end if;
end $$;

do $$
begin
  create type paper_status as enum ('uploaded', 'parsing', 'analyzing', 'completed', 'failed');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter type paper_status add value if not exists 'parsed';
  alter type paper_status add value if not exists 'indexing';
  alter type paper_status add value if not exists 'indexed';
end $$;

do $$
begin
  create type paper_section_type as enum (
    'title',
    'abstract',
    'introduction',
    'methods',
    'results',
    'discussion',
    'conclusion',
    'references',
    'figure',
    'supplementary',
    'other'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type bio_entity_type as enum (
    'gene',
    'protein',
    'metabolite',
    'species',
    'tissue',
    'treatment',
    'pathway',
    'method',
    'phenotype',
    'other'
  );
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type chat_role as enum ('user', 'assistant', 'system');
exception
  when duplicate_object then null;
end $$;

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create table if not exists papers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  authors text[] not null default '{}',
  journal text,
  year integer check (year is null or year between 1800 and 2200),
  doi text,
  abstract text,
  uploaded_at timestamptz not null default now(),
  status paper_status not null default 'uploaded',
  file_name text not null,
  file_url text not null,
  page_count integer not null default 0 check (page_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists paper_sections (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null references papers(id) on delete cascade,
  section_type paper_section_type not null default 'other',
  title text not null,
  content text not null,
  page_start integer not null check (page_start >= 1),
  page_end integer not null check (page_end >= page_start),
  section_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists paper_chunks (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null references papers(id) on delete cascade,
  section_id uuid not null references paper_sections(id) on delete cascade,
  section_title text not null default '',
  chunk_index integer not null,
  content text not null,
  page_number integer not null check (page_number >= 1),
  token_count integer not null default 0 check (token_count >= 0),
  embedding vector(1536),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (paper_id, chunk_index)
);

create table if not exists paper_summaries (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null unique references papers(id) on delete cascade,
  background text not null,
  objective text not null,
  materials text not null,
  methods text not null,
  results text not null,
  conclusion text not null,
  innovation text not null,
  limitations text not null,
  keywords text[] not null default '{}',
  citation_hints jsonb not null default '[]'::jsonb,
  generated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists bio_entities (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null references papers(id) on delete cascade,
  name text not null,
  type bio_entity_type not null default 'other',
  normalized_name text not null,
  description text not null,
  evidence_text text not null,
  section_title text not null default '',
  page_number integer not null check (page_number >= 1),
  confidence numeric(4, 3) not null default 0.5 check (confidence >= 0 and confidence <= 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists figure_insights (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null references papers(id) on delete cascade,
  figure_label text not null,
  caption text not null,
  interpretation text not null,
  related_results text not null,
  page_number integer not null check (page_number >= 1),
  confidence numeric(4, 3) not null default 0.5 check (confidence >= 0 and confidence <= 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null references papers(id) on delete cascade,
  role chat_role not null,
  content text not null,
  citations jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists research_relevance (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null references papers(id) on delete cascade,
  user_research_topic text not null,
  relevance_summary text not null,
  useful_methods text[] not null default '{}',
  useful_genes text[] not null default '{}',
  useful_metabolites text[] not null default '{}',
  possible_hypotheses text[] not null default '{}',
  follow_up_experiments text[] not null default '{}',
  caution_points text[] not null default '{}',
  citations jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_papers_status on papers(status);
create index if not exists idx_papers_uploaded_at on papers(uploaded_at desc);
create index if not exists idx_paper_sections_paper_id on paper_sections(paper_id);
create index if not exists idx_paper_sections_type on paper_sections(section_type);
create index if not exists idx_paper_chunks_paper_id on paper_chunks(paper_id);
create index if not exists idx_paper_chunks_section_id on paper_chunks(section_id);
create index if not exists idx_paper_chunks_page_number on paper_chunks(page_number);
create index if not exists idx_paper_chunks_embedding
  on paper_chunks using ivfflat (embedding vector_cosine_ops)
  with (lists = 100);
create index if not exists idx_bio_entities_paper_id on bio_entities(paper_id);
create index if not exists idx_bio_entities_type on bio_entities(type);
create index if not exists idx_bio_entities_normalized_name on bio_entities(normalized_name);
create index if not exists idx_figure_insights_paper_id on figure_insights(paper_id);
create index if not exists idx_chat_messages_paper_created on chat_messages(paper_id, created_at);
create index if not exists idx_research_relevance_paper_id on research_relevance(paper_id);

drop trigger if exists set_papers_updated_at on papers;
create trigger set_papers_updated_at
before update on papers
for each row execute function set_updated_at();

drop trigger if exists set_paper_sections_updated_at on paper_sections;
create trigger set_paper_sections_updated_at
before update on paper_sections
for each row execute function set_updated_at();

drop trigger if exists set_paper_chunks_updated_at on paper_chunks;
create trigger set_paper_chunks_updated_at
before update on paper_chunks
for each row execute function set_updated_at();

drop trigger if exists set_paper_summaries_updated_at on paper_summaries;
create trigger set_paper_summaries_updated_at
before update on paper_summaries
for each row execute function set_updated_at();

drop trigger if exists set_bio_entities_updated_at on bio_entities;
create trigger set_bio_entities_updated_at
before update on bio_entities
for each row execute function set_updated_at();

drop trigger if exists set_figure_insights_updated_at on figure_insights;
create trigger set_figure_insights_updated_at
before update on figure_insights
for each row execute function set_updated_at();

drop trigger if exists set_chat_messages_updated_at on chat_messages;
create trigger set_chat_messages_updated_at
before update on chat_messages
for each row execute function set_updated_at();

drop trigger if exists set_research_relevance_updated_at on research_relevance;
create trigger set_research_relevance_updated_at
before update on research_relevance
for each row execute function set_updated_at();

alter table papers disable row level security;
alter table paper_sections disable row level security;
alter table paper_chunks disable row level security;
alter table paper_summaries disable row level security;
alter table bio_entities disable row level security;
alter table figure_insights disable row level security;
alter table chat_messages disable row level security;
alter table research_relevance disable row level security;

comment on table papers is 'Development mode: RLS is disabled for the MVP. Enable user-scoped RLS before production.';
comment on column paper_chunks.embedding is '1536-dimensional embedding vector for pgvector cosine similarity search.';
comment on column paper_sections.section_order is 'Maps to PaperSection.order in the TypeScript model.';
comment on column chat_messages.citations is 'JSON array of Citation objects: id, paperId, chunkId, pageNumber, text, sectionTitle.';
comment on column research_relevance.citations is 'JSON array of CitationHint objects: claim, evidenceText, sectionTitle, pageNumber.';

create or replace function match_paper_chunks(
  query_embedding vector(1536),
  target_paper_id uuid,
  match_count integer default 6
)
returns table (
  id uuid,
  paper_id uuid,
  section_id uuid,
  section_title text,
  chunk_index integer,
  content text,
  page_number integer,
  token_count integer,
  similarity double precision
)
language sql
stable
as $$
  select
    paper_chunks.id,
    paper_chunks.paper_id,
    paper_chunks.section_id,
    paper_chunks.section_title,
    paper_chunks.chunk_index,
    paper_chunks.content,
    paper_chunks.page_number,
    paper_chunks.token_count,
    1 - (paper_chunks.embedding <=> query_embedding) as similarity
  from paper_chunks
  where paper_chunks.paper_id = target_paper_id
    and paper_chunks.embedding is not null
  order by paper_chunks.embedding <=> query_embedding
  limit match_count;
$$;

# Configurar a sincronização (Supabase)

Feito uma vez só. Depois, cada pessoa entra no app com o próprio e-mail.

## 1. Criar o projeto
1. Crie uma conta em https://supabase.com (plano grátis, sem cartão).
2. **New project** → nome `saberopolis`, uma senha de banco qualquer (guarde), região **South America (São Paulo)**.

## 2. Criar a tabela
No painel: **SQL Editor** → **New query** → cole e clique **Run**:

```sql
create table public.saves (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  rev bigint not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.saves enable row level security;

-- Libera a tabela para a API só para quem está logado (as regras abaixo limitam a cada um o seu).
grant select, insert, update on public.saves to authenticated;

create policy "cada um só vê o seu" on public.saves
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

## 3. Desligar a confirmação por e-mail
O app usa e-mail + senha e não manda e-mail nenhum.
**Authentication** → **Sign In / Providers** → **Email** → desligue **Confirm email** → **Save**.
(Deixe "Enable Email provider" e "Allow new users to sign up" ligados.)

## 4. Colocar as chaves no app
**Project Settings** → **API** (ou *Data API* / *API Keys*). Copie:
- **Project URL**
- a chave **anon** / **publishable** (NUNCA a `service_role` / `secret`)

Na pasta do projeto, copie `.env.example` para `.env` (ou `.env.local`) e preencha:

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...  (ou sb_publishable_...)
```

Reinicie o `npm run tauri dev` (o Vite só lê o arquivo ao iniciar). Em **Configurações → Conta**, clique em **Criar conta** (e-mail + senha). Nos outros aparelhos, use **Entrar** com a mesma conta.

## Bom saber
- A chave anon vai dentro do app e é pública por design; quem protege os dados é a regra da tabela (passo 2).
- Esqueceu a senha: no painel, **Authentication → Users** → o usuário → **⋯** → redefinir/excluir. O progresso continua salvo no aparelho e volta a sincronizar ao entrar.
- O e-mail não é verificado: qualquer endereço serve. Bom para amigos; não use para algo público.
- Projeto grátis pausa após 7 dias sem nenhum acesso; reative no painel (os dados ficam).
- Sincroniza: lições feitas, XP, ofensiva, nível do teste, cidade, moedas e planos. Fica só no aparelho: tema, curso aberto, modo depuração e **chaves de API**.

## Problemas conhecidos
- **`PGRST002` / "Could not query the database for the schema cache"**: a API de dados não consegue ler o banco (projeto novo, reiniciando ou acordando da pausa). No **SQL Editor** rode `notify pgrst, 'reload schema';`. Se continuar, confira **Project Settings → Data API** (Data API ligada, `public` em *Exposed schemas*) ou **Restart project**.
- **"Conta criada, mas o Supabase pediu confirmação"**: "Confirm email" ainda ligado (passo 3; fica em **Sign In / Providers**, no topo, seção *User Signups*).
- **"permission denied for table saves"**: faltou a linha `grant` do passo 2.

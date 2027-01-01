# Elen Azambuja — Plataforma Clínica SaaS de Nutrição & Saúde da Mulher

Plataforma web completa (site oficial + portal da paciente + painel administrativo da nutricionista) construída sob a identidade visual oficial **Elen Azambuja • Nutricionista | Saúde da Mulher**, integrada ao **Supabase** e hospedada na **Vercel**.

## ✨ Estrutura da Plataforma

### 1. Site Institucional & Portal de Entrada (`/`)
- Apresentação editorial das especialidades (Endometriose, Lipedema, SOP e Ciclo Menstrual), recursos do portal e acesso direto para pacientes e nutricionista.

### 2. Autenticação Editorial (`/login`)
- Login e criação de conta com suporte a **Paciente** e **Nutricionista (Admin)** via Supabase Auth.

### 3. Portal da Paciente (`/app`)
Layout SaaS responsivo completo (sidebar editorial no desktop + barra inferior no celular):
- **Visão Geral:** KPIs diários, Bússola do Ciclo Menstrual (4 fases), meta de hidratação e protocolo de suplementação & chás.
- **Plano Alimentar:** Receituário personalizado por paciente, impressão/PDF, Substituições Inteligentes em 1 toque e Lista de Compras automática.
- **Diário & Evolução:** Gráfico *Evolução Além da Balança* + check-in clínico de 7 sintomas + envio de resumo no WhatsApp.
- **Exames Funcionais:** Comparativo *Referência Comum vs. Faixa Ideal Funcional* + *Olhar Clínico da Elen*.
- **Biblioteca VIP:** Busca, filtros e leitor editorial sincronizados com o Supabase.
- **Consultas & Anamnese:** Próximas consultas, checklist de pré-consulta e questionário de Anamnese em Saúde da Mulher.

### 4. Painel Administrativo da Nutricionista (`/admin`)
- **Visão do Consultório:** KPIs reais (pacientes ativas, exames a otimizar, check-ins, próximas consultas).
- **Pacientes & Prontuário Eletrônico (6 abas):**
  - Resumo clínico, Anamnese da paciente e **Notas Privadas** (sigilo clínico só no Admin).
  - **Construtor de Plano Alimentar** por paciente com substituições.
  - Prescrição de **Suplementos & Chás** com templates em 1 clique.
  - **Exames Laboratoriais Funcionais** com templates de Saúde da Mulher.
  - Histórico de **Evolução & Sintomas**.
  - **Consultas** e **Pré-cadastro/Convite de Novas Pacientes** com link de boas-vindas no WhatsApp.
- **Agenda Global:** Todas as consultas do consultório com controle de status.
- **Biblioteca VIP (CMS):** Criar, editar e excluir receitas e guias publicados para todas as pacientes.

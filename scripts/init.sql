-- ============================================
-- INICIALIZAÇÃO DO BANCO DE DADOS ODONTOZOO
-- ============================================

-- Criar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE user_role AS ENUM ('user', 'admin', 'veterinario', 'atendente');
CREATE TYPE user_status AS ENUM ('ativo', 'inativo', 'suspenso');
CREATE TYPE clinica_plano AS ENUM ('basico', 'profissional', 'enterprise');
CREATE TYPE clinica_status AS ENUM ('ativo', 'inativo', 'trial', 'cancelado');
CREATE TYPE tutor_status AS ENUM ('ativo', 'inativo', 'bloqueado');
CREATE TYPE tutor_tipo AS ENUM ('novo', 'carteira', 'vip');
CREATE TYPE pet_especie AS ENUM ('cao', 'gato', 'ave', 'roedor', 'reptil', 'exotico', 'outro');
CREATE TYPE pet_sexo AS ENUM ('macho', 'femea', 'indefinido');
CREATE TYPE pet_porte AS ENUM ('mini', 'pequeno', 'medio', 'grande', 'gigante');
CREATE TYPE pet_status AS ENUM ('ativo', 'inativo', 'falecido');
CREATE TYPE vet_status AS ENUM ('ativo', 'inativo', 'ferias');
CREATE TYPE agendamento_tipo AS ENUM ('consulta', 'vacina', 'retorno', 'banho_tosa', 'cirurgia', 'emergencia', 'exame', 'internacao');
CREATE TYPE agendamento_status AS ENUM ('agendado', 'confirmado', 'em_atendimento', 'realizado', 'cancelado', 'faltou');
CREATE TYPE chat_remetente AS ENUM ('cliente', 'maya');
CREATE TYPE chat_tom AS ENUM ('preocupado', 'direto', 'conversador', 'irritado', 'neutro');
CREATE TYPE acesso_role AS ENUM ('admin', 'gerente', 'veterinario', 'atendente', 'cliente');
CREATE TYPE lembrete_tipo AS ENUM ('pre_consulta', 'pos_consulta', 'retorno', 'vacinacao', 'banho', 'outro');
CREATE TYPE lembrete_status AS ENUM ('pendente', 'enviado', 'lido', 'falhou');
CREATE TYPE lembrete_canal AS ENUM ('whatsapp', 'sms', 'email', 'push');

-- ============================================
-- TABELA USERS (Core Auth)
-- ============================================

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    openId VARCHAR(64) UNIQUE,
    username VARCHAR(64) UNIQUE NOT NULL,
    passwordHash VARCHAR(255),
    name TEXT,
    email VARCHAR(320),
    loginMethod VARCHAR(64) DEFAULT 'local',
    role user_role DEFAULT 'user' NOT NULL,
    avatarUrl TEXT,
    status user_status DEFAULT 'ativo' NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_status ON users(status);

-- ============================================
-- TABELA CLINICAS
-- ============================================

CREATE TABLE clinicas (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    cnpj VARCHAR(18),
    email VARCHAR(320),
    whatsapp VARCHAR(20),
    endereco TEXT,
    cidade VARCHAR(100),
    estado VARCHAR(2),
    cep VARCHAR(10),
    logoUrl TEXT,
    corPrimaria VARCHAR(7) DEFAULT '#10b981',
    corSecundaria VARCHAR(7) DEFAULT '#059669',
    plano clinica_plano DEFAULT 'basico' NOT NULL,
    status clinica_status DEFAULT 'ativo' NOT NULL,
    dataAssinatura TIMESTAMP,
    dataVencimento TIMESTAMP,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_clinicas_status ON clinicas(status);
CREATE INDEX idx_clinicas_plano ON clinicas(plano);

-- ============================================
-- TABELA USUARIO_CLINICA_ACESSO
-- ============================================

CREATE TABLE usuario_clinica_acesso (
    id SERIAL PRIMARY KEY,
    usuarioId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    clinicaId INTEGER NOT NULL REFERENCES clinicas(id) ON DELETE CASCADE,
    role acesso_role NOT NULL,
    ativo BOOLEAN DEFAULT true,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    UNIQUE(usuarioId, clinicaId)
);

CREATE INDEX idx_usuario_clinica_acesso_usuario ON usuario_clinica_acesso(usuarioId);
CREATE INDEX idx_usuario_clinica_acesso_clinica ON usuario_clinica_acesso(clinicaId);

-- ============================================
-- TABELA TUTORES (Clientes)
-- ============================================

CREATE TABLE odz_tutores (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER REFERENCES clinicas(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(320),
    telefone VARCHAR(20),
    whatsapp VARCHAR(20),
    cpf VARCHAR(14),
    endereco TEXT,
    cidade VARCHAR(100),
    estado VARCHAR(2),
    cep VARCHAR(10),
    foto_url TEXT,
    status tutor_status DEFAULT 'ativo',
    tipo_cliente tutor_tipo DEFAULT 'novo',
    score_engajamento INTEGER DEFAULT 0,
    ultima_consulta TIMESTAMP,
    total_consultas INTEGER DEFAULT 0,
    total_gasto DECIMAL(10, 2) DEFAULT 0,
    observacoes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_tutores_clinica ON odz_tutores(clinica_id);
CREATE INDEX idx_tutores_email ON odz_tutores(email);
CREATE INDEX idx_tutores_whatsapp ON odz_tutores(whatsapp);
CREATE INDEX idx_tutores_status ON odz_tutores(status);

-- ============================================
-- TABELA PETS
-- ============================================

CREATE TABLE odz_pets (
    id SERIAL PRIMARY KEY,
    tutor_id INTEGER NOT NULL REFERENCES odz_tutores(id) ON DELETE CASCADE,
    clinica_id INTEGER REFERENCES clinicas(id) ON DELETE CASCADE,
    nome VARCHAR(255) NOT NULL,
    especie pet_especie NOT NULL,
    raca VARCHAR(100),
    sexo pet_sexo DEFAULT 'indefinido',
    porte pet_porte,
    data_nascimento DATE,
    peso DECIMAL(5, 2),
    cor VARCHAR(100),
    microchip VARCHAR(50),
    foto_url TEXT,
    status pet_status DEFAULT 'ativo',
    observacoes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_pets_tutor ON odz_pets(tutor_id);
CREATE INDEX idx_pets_clinica ON odz_pets(clinica_id);
CREATE INDEX idx_pets_especie ON odz_pets(especie);

-- ============================================
-- TABELA VETERINARIOS
-- ============================================

CREATE TABLE veterinarios (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER NOT NULL REFERENCES clinicas(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(320),
    telefone VARCHAR(20),
    crmv VARCHAR(20),
    especialidades TEXT[],
    foto_url TEXT,
    status vet_status DEFAULT 'ativo',
    horario_inicio TIME,
    horario_fim TIME,
    dias_trabalho INTEGER[] DEFAULT ARRAY[1,2,3,4,5],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_veterinarios_clinica ON veterinarios(clinica_id);
CREATE INDEX idx_veterinarios_status ON veterinarios(status);

-- ============================================
-- TABELA AGENDAMENTOS
-- ============================================

CREATE TABLE odz_agendamentos (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER NOT NULL REFERENCES clinicas(id) ON DELETE CASCADE,
    tutor_id INTEGER NOT NULL REFERENCES odz_tutores(id) ON DELETE CASCADE,
    pet_id INTEGER NOT NULL REFERENCES odz_pets(id) ON DELETE CASCADE,
    veterinario_id INTEGER REFERENCES veterinarios(id) ON DELETE SET NULL,
    tipo agendamento_tipo NOT NULL,
    status agendamento_status DEFAULT 'agendado',
    data_consulta DATE NOT NULL,
    hora_consulta TIME NOT NULL,
    duracao_minutos INTEGER DEFAULT 30,
    valor DECIMAL(10, 2),
    descricao TEXT,
    observacoes TEXT,
    googleEventId VARCHAR(255),
    n8nWorkflowId VARCHAR(255),
    sessionId VARCHAR(255),
    idConversa VARCHAR(255),
    confirmadoEm TIMESTAMP,
    inicioAtendimento TIMESTAMP,
    fimAtendimento TIMESTAMP,
    googleCalendarSyncedAt TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_agendamentos_clinica ON odz_agendamentos(clinica_id);
CREATE INDEX idx_agendamentos_tutor ON odz_agendamentos(tutor_id);
CREATE INDEX idx_agendamentos_pet ON odz_agendamentos(pet_id);
CREATE INDEX idx_agendamentos_veterinario ON odz_agendamentos(veterinario_id);
CREATE INDEX idx_agendamentos_status ON odz_agendamentos(status);
CREATE INDEX idx_agendamentos_data ON odz_agendamentos(data_consulta);
CREATE INDEX idx_agendamentos_google_event ON odz_agendamentos(googleEventId);

-- ============================================
-- TABELA STATUS ATENDIMENTO
-- ============================================

CREATE TABLE odz_status_atendimento (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER NOT NULL REFERENCES clinicas(id) ON DELETE CASCADE,
    agendamento_id INTEGER REFERENCES odz_agendamentos(id) ON DELETE CASCADE,
    session_id VARCHAR(255),
    status VARCHAR(50) NOT NULL,
    etapa VARCHAR(100),
    contexto JSONB,
    ultima_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_status_atendimento_session ON odz_status_atendimento(session_id);
CREATE INDEX idx_status_atendimento_agendamento ON odz_status_atendimento(agendamento_id);

-- ============================================
-- TABELA CHAT HISTORIES
-- ============================================

CREATE TABLE odz_chat_histories (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER NOT NULL REFERENCES clinicas(id) ON DELETE CASCADE,
    agendamento_id INTEGER REFERENCES odz_agendamentos(id) ON DELETE SET NULL,
    session_id VARCHAR(255),
    tutor_id INTEGER REFERENCES odz_tutores(id) ON DELETE SET NULL,
    mensagem TEXT NOT NULL,
    remetente chat_remetente NOT NULL,
    tom chat_tom,
    metadados JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_chat_histories_clinica ON odz_chat_histories(clinica_id);
CREATE INDEX idx_chat_histories_session ON odz_chat_histories(session_id);
CREATE INDEX idx_chat_histories_tutor ON odz_chat_histories(tutor_id);
CREATE INDEX idx_chat_histories_created ON odz_chat_histories(created_at);

-- ============================================
-- TABELA LEMBRETES
-- ============================================

CREATE TABLE lembretes (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER NOT NULL REFERENCES clinicas(id) ON DELETE CASCADE,
    agendamento_id INTEGER NOT NULL REFERENCES odz_agendamentos(id) ON DELETE CASCADE,
    tutor_id INTEGER NOT NULL REFERENCES odz_tutores(id) ON DELETE CASCADE,
    tipo lembrete_tipo NOT NULL,
    canal lembrete_canal NOT NULL,
    status lembrete_status DEFAULT 'pendente',
    titulo VARCHAR(255) NOT NULL,
    mensagem TEXT NOT NULL,
    dataEnvio TIMESTAMP NOT NULL,
    dataEnviado TIMESTAMP,
    tentativas INTEGER DEFAULT 0,
    maxTentativas INTEGER DEFAULT 3,
    erroUltima TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_lembretes_clinica ON lembretes(clinica_id);
CREATE INDEX idx_lembretes_agendamento ON lembretes(agendamento_id);
CREATE INDEX idx_lembretes_tutor ON lembretes(tutor_id);
CREATE INDEX idx_lembretes_status ON lembretes(status);
CREATE INDEX idx_lembretes_data_envio ON lembretes(dataEnvio);

-- ============================================
-- TABELA RETORNOS
-- ============================================

CREATE TABLE retornos (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER NOT NULL REFERENCES clinicas(id) ON DELETE CASCADE,
    agendamento_anterior_id INTEGER NOT NULL REFERENCES odz_agendamentos(id) ON DELETE CASCADE,
    agendamento_retorno_id INTEGER REFERENCES odz_agendamentos(id) ON DELETE SET NULL,
    tutor_id INTEGER NOT NULL REFERENCES odz_tutores(id) ON DELETE CASCADE,
    pet_id INTEGER NOT NULL REFERENCES odz_pets(id) ON DELETE CASCADE,
    motivo TEXT,
    data_prevista DATE NOT NULL,
    data_realizado DATE,
    status VARCHAR(50) DEFAULT 'pendente',
    observacoes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_retornos_clinica ON retornos(clinica_id);
CREATE INDEX idx_retornos_agendamento_anterior ON retornos(agendamento_anterior_id);
CREATE INDEX idx_retornos_tutor ON retornos(tutor_id);
CREATE INDEX idx_retornos_status ON retornos(status);

-- ============================================
-- TABELA RELATORIOS
-- ============================================

CREATE TABLE relatorios (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER NOT NULL REFERENCES clinicas(id) ON DELETE CASCADE,
    tipo VARCHAR(50) NOT NULL,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    dados JSONB,
    geradoPor INTEGER REFERENCES users(id) ON DELETE SET NULL,
    dataGeracao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_relatorios_clinica ON relatorios(clinica_id);
CREATE INDEX idx_relatorios_tipo ON relatorios(tipo);

-- ============================================
-- TABELA AUDITORIA
-- ============================================

CREATE TABLE auditoria (
    id SERIAL PRIMARY KEY,
    clinica_id INTEGER REFERENCES clinicas(id) ON DELETE CASCADE,
    usuario_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    acao VARCHAR(255) NOT NULL,
    tabela VARCHAR(100),
    registro_id INTEGER,
    dados_antigos JSONB,
    dados_novos JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_auditoria_clinica ON auditoria(clinica_id);
CREATE INDEX idx_auditoria_usuario ON auditoria(usuario_id);
CREATE INDEX idx_auditoria_created ON auditoria(created_at);

-- ============================================
-- INSERIR DADOS INICIAIS
-- ============================================

-- Usuário admin padrão (senha: admin123 - hash bcrypt)
INSERT INTO users (username, passwordHash, name, email, role, status)
VALUES (
    'admin',
    '$2b$10$YourBcryptHashHere', -- Será substituído pelo script de seed
    'Administrador',
    'admin@odontozoo.com.br',
    'admin',
    'ativo'
) ON CONFLICT (username) DO NOTHING;

-- Clínica de demonstração
INSERT INTO clinicas (nome, cnpj, email, whatsapp, cidade, estado, plano, status)
VALUES (
    'OdontoZoo Clínica Veterinária',
    '12.345.678/0001-90',
    'contato@odontozoo.com.br',
    '+5561999999999',
    'Brasília',
    'DF',
    'profissional',
    'ativo'
) ON CONFLICT DO NOTHING;

-- ============================================
-- CRIAR FUNÇÕES
-- ============================================

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Criar triggers para updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clinicas_updated_at BEFORE UPDATE ON clinicas
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_odz_tutores_updated_at BEFORE UPDATE ON odz_tutores
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_odz_pets_updated_at BEFORE UPDATE ON odz_pets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_veterinarios_updated_at BEFORE UPDATE ON veterinarios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_odz_agendamentos_updated_at BEFORE UPDATE ON odz_agendamentos
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_odz_status_atendimento_updated_at BEFORE UPDATE ON odz_status_atendimento
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_lembretes_updated_at BEFORE UPDATE ON lembretes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_retornos_updated_at BEFORE UPDATE ON retornos
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- CRIAR VIEWS ÚTEIS
-- ============================================

-- View: Agendamentos com detalhes completos
CREATE VIEW vw_agendamentos_completos AS
SELECT
    a.id,
    a.clinica_id,
    c.nome as clinica_nome,
    a.tutor_id,
    t.nome as tutor_nome,
    t.whatsapp,
    a.pet_id,
    p.nome as pet_nome,
    p.especie,
    a.veterinario_id,
    v.nome as veterinario_nome,
    a.tipo,
    a.status,
    a.data_consulta,
    a.hora_consulta,
    a.valor,
    a.created_at,
    a.updated_at
FROM odz_agendamentos a
JOIN clinicas c ON a.clinica_id = c.id
JOIN odz_tutores t ON a.tutor_id = t.id
JOIN odz_pets p ON a.pet_id = p.id
LEFT JOIN veterinarios v ON a.veterinario_id = v.id;

-- View: Receita por clínica
CREATE VIEW vw_receita_clinica AS
SELECT
    c.id,
    c.nome,
    COUNT(a.id) as total_agendamentos,
    SUM(a.valor) as receita_total,
    AVG(a.valor) as ticket_medio
FROM clinicas c
LEFT JOIN odz_agendamentos a ON c.id = a.clinica_id AND a.status = 'realizado'
GROUP BY c.id, c.nome;

-- View: Clientes por status
CREATE VIEW vw_clientes_por_status AS
SELECT
    clinica_id,
    status,
    COUNT(*) as total
FROM odz_tutores
GROUP BY clinica_id, status;

-- ============================================
-- PERMISSÕES
-- ============================================

-- Criar role de aplicação
CREATE ROLE odontozoo_app WITH LOGIN PASSWORD 'odontozoo123';
GRANT CONNECT ON DATABASE odontozoo TO odontozoo_app;
GRANT USAGE ON SCHEMA public TO odontozoo_app;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO odontozoo_app;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO odontozoo_app;

-- Permitir criar novos objetos
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO odontozoo_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO odontozoo_app;

-- ============================================
-- FIM DA INICIALIZAÇÃO
-- ============================================

COMMIT;

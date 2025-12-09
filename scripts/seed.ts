import bcrypt from 'bcrypt';
import { db } from '../server/_core/db';
import { users, clinicas, veterinarios, odz_tutores, odz_pets, usuario_clinica_acesso } from '../drizzle/schema';

const SALT_ROUNDS = 10;

async function seed() {
  console.log('🌱 Iniciando seed de dados...');

  try {
    // ============================================
    // CRIAR USUÁRIOS
    // ============================================
    console.log('👥 Criando usuários...');

    const adminPassword = await bcrypt.hash('admin123', SALT_ROUNDS);
    const veterinarioPassword = await bcrypt.hash('vet123', SALT_ROUNDS);
    const atendentePassword = await bcrypt.hash('atendente123', SALT_ROUNDS);
    const clientePassword = await bcrypt.hash('cliente123', SALT_ROUNDS);

    const adminUser = await db.insert(users).values({
      username: 'admin',
      passwordHash: adminPassword,
      name: 'Administrador do Sistema',
      email: 'admin@odontozoo.com.br',
      role: 'admin',
      status: 'ativo',
    }).returning();

    const vetUser = await db.insert(users).values({
      username: 'dr_carlos',
      passwordHash: veterinarioPassword,
      name: 'Dr. Carlos Silva',
      email: 'carlos@odontozoo.com.br',
      role: 'veterinario',
      status: 'ativo',
    }).returning();

    const atendenteUser = await db.insert(users).values({
      username: 'maria_atendente',
      passwordHash: atendentePassword,
      name: 'Maria Santos',
      email: 'maria@odontozoo.com.br',
      role: 'atendente',
      status: 'ativo',
    }).returning();

    const clienteUser = await db.insert(users).values({
      username: 'joao_silva',
      passwordHash: clientePassword,
      name: 'João Silva',
      email: 'joao@email.com',
      role: 'user',
      status: 'ativo',
    }).returning();

    console.log('✅ Usuários criados');

    // ============================================
    // CRIAR CLÍNICAS
    // ============================================
    console.log('🏥 Criando clínicas...');

    const clinica1 = await db.insert(clinicas).values({
      nome: 'OdontoZoo Brasília - Asa Norte',
      cnpj: '12.345.678/0001-90',
      email: 'asanorte@odontozoo.com.br',
      whatsapp: '+5561999999999',
      endereco: 'SQN 308, Bloco A, Brasília',
      cidade: 'Brasília',
      estado: 'DF',
      cep: '70755-100',
      corPrimaria: '#10b981',
      corSecundaria: '#059669',
      plano: 'profissional',
      status: 'ativo',
    }).returning();

    const clinica2 = await db.insert(clinicas).values({
      nome: 'OdontoZoo Brasília - Asa Sul',
      cnpj: '12.345.678/0001-91',
      email: 'asasul@odontozoo.com.br',
      whatsapp: '+5561988888888',
      endereco: 'SQS 308, Bloco A, Brasília',
      cidade: 'Brasília',
      estado: 'DF',
      cep: '70235-100',
      corPrimaria: '#3b82f6',
      corSecundaria: '#1e40af',
      plano: 'basico',
      status: 'ativo',
    }).returning();

    console.log('✅ Clínicas criadas');

    // ============================================
    // ASSOCIAR USUÁRIOS ÀS CLÍNICAS
    // ============================================
    console.log('🔗 Associando usuários às clínicas...');

    await db.insert(usuario_clinica_acesso).values([
      {
        usuarioId: adminUser[0].id,
        clinicaId: clinica1[0].id,
        role: 'admin',
        ativo: true,
      },
      {
        usuarioId: adminUser[0].id,
        clinicaId: clinica2[0].id,
        role: 'admin',
        ativo: true,
      },
      {
        usuarioId: vetUser[0].id,
        clinicaId: clinica1[0].id,
        role: 'veterinario',
        ativo: true,
      },
      {
        usuarioId: atendenteUser[0].id,
        clinicaId: clinica1[0].id,
        role: 'atendente',
        ativo: true,
      },
      {
        usuarioId: atendenteUser[0].id,
        clinicaId: clinica2[0].id,
        role: 'atendente',
        ativo: true,
      },
      {
        usuarioId: clienteUser[0].id,
        clinicaId: clinica1[0].id,
        role: 'cliente',
        ativo: true,
      },
    ]);

    console.log('✅ Usuários associados às clínicas');

    // ============================================
    // CRIAR VETERINÁRIOS
    // ============================================
    console.log('🐾 Criando veterinários...');

    await db.insert(veterinarios).values([
      {
        clinicaId: clinica1[0].id,
        userId: vetUser[0].id,
        nome: 'Dr. Carlos Silva',
        email: 'carlos@odontozoo.com.br',
        telefone: '+5561999999999',
        crmv: '12345/DF',
        especialidades: ['Clínica Geral', 'Cirurgia', 'Odontologia'],
        status: 'ativo',
        horarioInicio: '08:00',
        horarioFim: '18:00',
        diasTrabalho: [1, 2, 3, 4, 5],
      },
      {
        clinicaId: clinica1[0].id,
        nome: 'Dra. Ana Costa',
        email: 'ana@odontozoo.com.br',
        telefone: '+5561988888888',
        crmv: '12346/DF',
        especialidades: ['Clínica Geral', 'Dermatologia'],
        status: 'ativo',
        horarioInicio: '09:00',
        horarioFim: '17:00',
        diasTrabalho: [1, 2, 4, 5],
      },
      {
        clinicaId: clinica2[0].id,
        nome: 'Dr. Roberto Lima',
        email: 'roberto@odontozoo.com.br',
        telefone: '+5561987777777',
        crmv: '12347/DF',
        especialidades: ['Clínica Geral'],
        status: 'ativo',
        horarioInicio: '08:00',
        horarioFim: '16:00',
        diasTrabalho: [1, 2, 3, 4, 5],
      },
    ]);

    console.log('✅ Veterinários criados');

    // ============================================
    // CRIAR TUTORES (CLIENTES)
    // ============================================
    console.log('👨‍👩‍👧 Criando tutores...');

    const tutores = await db.insert(odz_tutores).values([
      {
        clinicaId: clinica1[0].id,
        userId: clienteUser[0].id,
        nome: 'João Silva',
        email: 'joao@email.com',
        telefone: '+5561999999999',
        whatsapp: '+5561999999999',
        cpf: '123.456.789-00',
        endereco: 'Rua A, 123',
        cidade: 'Brasília',
        estado: 'DF',
        cep: '70000-000',
        status: 'ativo',
        tipoCliente: 'novo',
        totalConsultas: 0,
        totalGasto: 0,
      },
      {
        clinicaId: clinica1[0].id,
        nome: 'Maria Santos',
        email: 'maria@email.com',
        telefone: '+5561988888888',
        whatsapp: '+5561988888888',
        cpf: '987.654.321-00',
        endereco: 'Rua B, 456',
        cidade: 'Brasília',
        estado: 'DF',
        cep: '70000-001',
        status: 'ativo',
        tipoCliente: 'carteira',
        totalConsultas: 5,
        totalGasto: 750,
      },
      {
        clinicaId: clinica1[0].id,
        nome: 'Carlos Costa',
        email: 'carlos@email.com',
        telefone: '+5561987777777',
        whatsapp: '+5561987777777',
        cpf: '456.789.123-00',
        endereco: 'Rua C, 789',
        cidade: 'Brasília',
        estado: 'DF',
        cep: '70000-002',
        status: 'ativo',
        tipoCliente: 'vip',
        totalConsultas: 15,
        totalGasto: 2500,
      },
      {
        clinicaId: clinica2[0].id,
        nome: 'Ana Oliveira',
        email: 'ana@email.com',
        telefone: '+5561986666666',
        whatsapp: '+5561986666666',
        cpf: '789.123.456-00',
        endereco: 'Rua D, 321',
        cidade: 'Brasília',
        estado: 'DF',
        cep: '70000-003',
        status: 'ativo',
        tipoCliente: 'novo',
        totalConsultas: 0,
        totalGasto: 0,
      },
    ]).returning();

    console.log('✅ Tutores criados');

    // ============================================
    // CRIAR PETS
    // ============================================
    console.log('🐕 Criando pets...');

    await db.insert(odz_pets).values([
      {
        tutorId: tutores[0].id,
        clinicaId: clinica1[0].id,
        nome: 'Rex',
        especie: 'cao',
        raca: 'Labrador',
        sexo: 'macho',
        porte: 'grande',
        dataNascimento: '2020-03-15',
        peso: 32.5,
        cor: 'Amarelo',
        status: 'ativo',
      },
      {
        tutorId: tutores[0].id,
        clinicaId: clinica1[0].id,
        nome: 'Bella',
        especie: 'gato',
        raca: 'Persa',
        sexo: 'femea',
        porte: 'pequeno',
        dataNascimento: '2021-06-20',
        peso: 4.2,
        cor: 'Branco',
        status: 'ativo',
      },
      {
        tutorId: tutores[1].id,
        clinicaId: clinica1[0].id,
        nome: 'Max',
        especie: 'cao',
        raca: 'Bulldog',
        sexo: 'macho',
        porte: 'medio',
        dataNascimento: '2019-01-10',
        peso: 25.0,
        cor: 'Marrom',
        status: 'ativo',
      },
      {
        tutorId: tutores[2].id,
        clinicaId: clinica1[0].id,
        nome: 'Mimi',
        especie: 'gato',
        raca: 'Siamês',
        sexo: 'femea',
        porte: 'pequeno',
        dataNascimento: '2022-02-14',
        peso: 3.5,
        cor: 'Creme',
        status: 'ativo',
      },
      {
        tutorId: tutores[3].id,
        clinicaId: clinica2[0].id,
        nome: 'Thor',
        especie: 'cao',
        raca: 'Husky',
        sexo: 'macho',
        porte: 'grande',
        dataNascimento: '2018-08-05',
        peso: 28.0,
        cor: 'Cinza e Branco',
        status: 'ativo',
      },
    ]);

    console.log('✅ Pets criados');

    console.log('\n✨ Seed de dados concluído com sucesso!');
    console.log('\n📋 Dados de acesso:');
    console.log('   Admin: admin / admin123');
    console.log('   Veterinário: dr_carlos / vet123');
    console.log('   Atendente: maria_atendente / atendente123');
    console.log('   Cliente: joao_silva / cliente123');

  } catch (error) {
    console.error('❌ Erro ao fazer seed:', error);
    process.exit(1);
  }
}

seed();

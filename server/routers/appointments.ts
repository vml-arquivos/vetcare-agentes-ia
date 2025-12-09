import { z } from 'zod';
import { router, protectedProcedure } from '../_core/trpc';
import { db } from '../_core/db';
import { appointments, tutors, pets } from '../../drizzle/schema';
import { eq, and, or, like, ilike, desc } from 'drizzle-orm';

/**
 * Validação de schemas para agendamentos
 */
const appointmentSchema = z.object({
  petName: z.string().min(1, 'Nome do pet é obrigatório'),
  tutorName: z.string().min(1, 'Nome do tutor é obrigatório'),
  tutorPhone: z.string().min(10, 'Telefone inválido'),
  tutorEmail: z.string().email('Email inválido').optional(),
  petSpecies: z.string().min(1, 'Espécie é obrigatória'),
  petBreed: z.string().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida'),
  time: z.string().regex(/^\d{2}:\d{2}$/, 'Hora inválida'),
  duration: z.number().min(15, 'Duração mínima é 15 minutos').default(30),
  veterinarian: z.string().min(1, 'Veterinário é obrigatório'),
  type: z.enum(['consulta', 'vacina', 'retorno', 'banho_tosa', 'cirurgia', 'emergencia', 'exame', 'internacao']),
  status: z.enum(['agendado', 'confirmado', 'em_atendimento', 'realizado', 'cancelado', 'faltou']).default('agendado'),
  value: z.number().min(0).optional(),
  notes: z.string().optional(),
});

export const appointmentsRouter = router({
  /**
   * Listar todos os agendamentos da clínica do usuário
   */
  list: protectedProcedure
    .input(
      z.object({
        search: z.string().optional(),
        status: z.string().optional(),
        type: z.string().optional(),
        veterinarian: z.string().optional(),
        date: z.string().optional(),
        limit: z.number().default(50),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input, ctx }) => {
      try {
        let query = db.select().from(appointments);

        // Filtrar por clínica do usuário
        if (ctx.clinic_id) {
          query = query.where(eq(appointments.clinic_id, ctx.clinic_id));
        }

        // Aplicar filtros
        const filters = [];

        if (input.search) {
          filters.push(
            or(
              ilike(appointments.pet_name, `%${input.search}%`),
              ilike(appointments.tutor_name, `%${input.search}%`),
              like(appointments.tutor_phone, `%${input.search}%`)
            )
          );
        }

        if (input.status) {
          filters.push(eq(appointments.status, input.status));
        }

        if (input.type) {
          filters.push(eq(appointments.appointment_type, input.type));
        }

        if (input.veterinarian) {
          filters.push(eq(appointments.veterinarian, input.veterinarian));
        }

        if (input.date) {
          filters.push(eq(appointments.appointment_date, input.date));
        }

        if (filters.length > 0) {
          query = query.where(and(...filters));
        }

        // Ordenar por data e hora
        query = query.orderBy(desc(appointments.appointment_date), desc(appointments.appointment_time));

        // Paginação
        const total = await db
          .select({ count: appointments.id })
          .from(appointments)
          .then((result) => result[0]?.count || 0);

        const data = await query.limit(input.limit).offset(input.offset);

        return {
          data: data.map((apt) => ({
            id: apt.id,
            petName: apt.pet_name,
            tutorName: apt.tutor_name,
            tutorPhone: apt.tutor_phone,
            tutorEmail: apt.tutor_email,
            petSpecies: apt.pet_species,
            petBreed: apt.pet_breed,
            date: apt.appointment_date,
            time: apt.appointment_time,
            duration: apt.duration,
            veterinarian: apt.veterinarian,
            type: apt.appointment_type,
            status: apt.status,
            value: apt.value,
            notes: apt.notes,
            createdAt: apt.created_at.toISOString(),
            updatedAt: apt.updated_at.toISOString(),
          })),
          total,
          limit: input.limit,
          offset: input.offset,
        };
      } catch (error) {
        console.error('Erro ao listar agendamentos:', error);
        throw new Error('Erro ao listar agendamentos');
      }
    }),

  /**
   * Obter um agendamento específico
   */
  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input, ctx }) => {
      try {
        const apt = await db
          .select()
          .from(appointments)
          .where(
            and(
              eq(appointments.id, input.id),
              ctx.clinic_id ? eq(appointments.clinic_id, ctx.clinic_id) : undefined
            )
          )
          .then((result) => result[0]);

        if (!apt) {
          throw new Error('Agendamento não encontrado');
        }

        return {
          id: apt.id,
          petName: apt.pet_name,
          tutorName: apt.tutor_name,
          tutorPhone: apt.tutor_phone,
          tutorEmail: apt.tutor_email,
          petSpecies: apt.pet_species,
          petBreed: apt.pet_breed,
          date: apt.appointment_date,
          time: apt.appointment_time,
          duration: apt.duration,
          veterinarian: apt.veterinarian,
          type: apt.appointment_type,
          status: apt.status,
          value: apt.value,
          notes: apt.notes,
          createdAt: apt.created_at.toISOString(),
          updatedAt: apt.updated_at.toISOString(),
        };
      } catch (error) {
        console.error('Erro ao obter agendamento:', error);
        throw new Error('Erro ao obter agendamento');
      }
    }),

  /**
   * Criar novo agendamento
   */
  create: protectedProcedure
    .input(appointmentSchema)
    .mutation(async ({ input, ctx }) => {
      try {
        const result = await db
          .insert(appointments)
          .values({
            clinic_id: ctx.clinic_id,
            user_id: ctx.user_id,
            pet_name: input.petName,
            tutor_name: input.tutorName,
            tutor_phone: input.tutorPhone,
            tutor_email: input.tutorEmail,
            pet_species: input.petSpecies,
            pet_breed: input.petBreed,
            appointment_date: input.date,
            appointment_time: input.time,
            duration: input.duration,
            veterinarian: input.veterinarian,
            appointment_type: input.type,
            status: input.status,
            value: input.value,
            notes: input.notes,
          })
          .returning();

        const apt = result[0];

        return {
          id: apt.id,
          petName: apt.pet_name,
          tutorName: apt.tutor_name,
          tutorPhone: apt.tutor_phone,
          tutorEmail: apt.tutor_email,
          petSpecies: apt.pet_species,
          petBreed: apt.pet_breed,
          date: apt.appointment_date,
          time: apt.appointment_time,
          duration: apt.duration,
          veterinarian: apt.veterinarian,
          type: apt.appointment_type,
          status: apt.status,
          value: apt.value,
          notes: apt.notes,
          createdAt: apt.created_at.toISOString(),
          updatedAt: apt.updated_at.toISOString(),
        };
      } catch (error) {
        console.error('Erro ao criar agendamento:', error);
        throw new Error('Erro ao criar agendamento');
      }
    }),

  /**
   * Atualizar agendamento
   */
  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        data: appointmentSchema.partial(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const updateData: any = {};

        if (input.data.petName) updateData.pet_name = input.data.petName;
        if (input.data.tutorName) updateData.tutor_name = input.data.tutorName;
        if (input.data.tutorPhone) updateData.tutor_phone = input.data.tutorPhone;
        if (input.data.tutorEmail !== undefined) updateData.tutor_email = input.data.tutorEmail;
        if (input.data.petSpecies) updateData.pet_species = input.data.petSpecies;
        if (input.data.petBreed !== undefined) updateData.pet_breed = input.data.petBreed;
        if (input.data.date) updateData.appointment_date = input.data.date;
        if (input.data.time) updateData.appointment_time = input.data.time;
        if (input.data.duration) updateData.duration = input.data.duration;
        if (input.data.veterinarian) updateData.veterinarian = input.data.veterinarian;
        if (input.data.type) updateData.appointment_type = input.data.type;
        if (input.data.status) updateData.status = input.data.status;
        if (input.data.value !== undefined) updateData.value = input.data.value;
        if (input.data.notes !== undefined) updateData.notes = input.data.notes;

        const result = await db
          .update(appointments)
          .set(updateData)
          .where(
            and(
              eq(appointments.id, input.id),
              ctx.clinic_id ? eq(appointments.clinic_id, ctx.clinic_id) : undefined
            )
          )
          .returning();

        if (result.length === 0) {
          throw new Error('Agendamento não encontrado');
        }

        const apt = result[0];

        return {
          id: apt.id,
          petName: apt.pet_name,
          tutorName: apt.tutor_name,
          tutorPhone: apt.tutor_phone,
          tutorEmail: apt.tutor_email,
          petSpecies: apt.pet_species,
          petBreed: apt.pet_breed,
          date: apt.appointment_date,
          time: apt.appointment_time,
          duration: apt.duration,
          veterinarian: apt.veterinarian,
          type: apt.appointment_type,
          status: apt.status,
          value: apt.value,
          notes: apt.notes,
          createdAt: apt.created_at.toISOString(),
          updatedAt: apt.updated_at.toISOString(),
        };
      } catch (error) {
        console.error('Erro ao atualizar agendamento:', error);
        throw new Error('Erro ao atualizar agendamento');
      }
    }),

  /**
   * Deletar agendamento
   */
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      try {
        const result = await db
          .delete(appointments)
          .where(
            and(
              eq(appointments.id, input.id),
              ctx.clinic_id ? eq(appointments.clinic_id, ctx.clinic_id) : undefined
            )
          )
          .returning();

        if (result.length === 0) {
          throw new Error('Agendamento não encontrado');
        }

        return { success: true, id: input.id };
      } catch (error) {
        console.error('Erro ao deletar agendamento:', error);
        throw new Error('Erro ao deletar agendamento');
      }
    }),

  /**
   * Obter estatísticas de agendamentos
   */
  getStats: protectedProcedure.query(async ({ ctx }) => {
    try {
      const statuses = ['agendado', 'confirmado', 'em_atendimento', 'realizado', 'cancelado', 'faltou'];
      const stats: Record<string, number> = {};

      for (const status of statuses) {
        const result = await db
          .select({ count: appointments.id })
          .from(appointments)
          .where(
            and(
              eq(appointments.status, status),
              ctx.clinic_id ? eq(appointments.clinic_id, ctx.clinic_id) : undefined
            )
          )
          .then((r) => r[0]?.count || 0);

        stats[status] = result;
      }

      const total = Object.values(stats).reduce((a, b) => a + b, 0);

      return {
        total,
        ...stats,
      };
    } catch (error) {
      console.error('Erro ao obter estatísticas:', error);
      throw new Error('Erro ao obter estatísticas');
    }
  }),

  /**
   * Buscar agendamentos por intervalo de datas
   */
  getByDateRange: protectedProcedure
    .input(
      z.object({
        startDate: z.string(),
        endDate: z.string(),
      })
    )
    .query(async ({ input, ctx }) => {
      try {
        const data = await db
          .select()
          .from(appointments)
          .where(
            and(
              ctx.clinic_id ? eq(appointments.clinic_id, ctx.clinic_id) : undefined,
              // Comparação de datas
              // TODO: Implementar comparação de datas corretamente com o banco
            )
          )
          .orderBy(desc(appointments.appointment_date));

        return data.map((apt) => ({
          id: apt.id,
          petName: apt.pet_name,
          tutorName: apt.tutor_name,
          tutorPhone: apt.tutor_phone,
          tutorEmail: apt.tutor_email,
          petSpecies: apt.pet_species,
          petBreed: apt.pet_breed,
          date: apt.appointment_date,
          time: apt.appointment_time,
          duration: apt.duration,
          veterinarian: apt.veterinarian,
          type: apt.appointment_type,
          status: apt.status,
          value: apt.value,
          notes: apt.notes,
          createdAt: apt.created_at.toISOString(),
          updatedAt: apt.updated_at.toISOString(),
        }));
      } catch (error) {
        console.error('Erro ao buscar agendamentos por data:', error);
        throw new Error('Erro ao buscar agendamentos por data');
      }
    }),
});

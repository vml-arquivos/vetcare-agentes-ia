import { router } from './trpc';
import { authRouter } from '../routers/auth';
import { appointmentRouter } from '../routers/appointments';
import { clientRouter } from '../routers/clients';
import { reminderRouter } from '../routers/reminders';
import { returnRouter } from '../routers/returns';
import { reportRouter } from '../routers/reports';
import { n8nIntegrationRouter } from '../routers/n8nIntegration';
import { webhooksRouter } from '../routers/webhooks';
import { clinicRouter } from '../routers/clinics';
import { veterinarianRouter } from '../routers/veterinarians';

/**
 * This is the primary router for your server.
 *
 * All routers added in /routers should be manually added here.
 */
export const appRouter = router({
  auth: authRouter,
  appointments: appointmentRouter,
  clients: clientRouter,
  reminders: reminderRouter,
  returns: returnRouter,
  reports: reportRouter,
  n8nIntegration: n8nIntegrationRouter,
  webhooks: webhooksRouter,
  clinics: clinicRouter,
  veterinarians: veterinarianRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

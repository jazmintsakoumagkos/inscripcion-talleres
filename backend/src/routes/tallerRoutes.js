import { Router } from 'express';
import * as controller from '../controllers/tallerController.js';
import { validateCancellationEmail, validateCreateTaller, validateParticipant, validateWorkshopId } from '../middlewares/validate.js';

const router = Router();

router.post('/', validateCreateTaller, controller.crear);
router.get('/', controller.listar);
router.get('/disponibles', controller.disponibles);
router.post('/:id/inscripciones', validateWorkshopId, validateParticipant, controller.inscribir);
router.delete('/:id/inscripciones/:email', validateWorkshopId, validateCancellationEmail, controller.cancelar);

export default router;

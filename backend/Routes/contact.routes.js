import { Router } from 'express';
import {
  createContact,
  getContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
} from '../Controllers/contact.controller.js';

const router = Router();

// Public: submit the contact form
router.post('/', createContact);

// Admin/list endpoints
router.get('/', getContacts);
router.get('/:id', getContactById);
router.patch('/:id/status', updateContactStatus);
router.delete('/:id', deleteContact);

export default router;
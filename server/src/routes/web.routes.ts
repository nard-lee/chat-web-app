import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { addUser, createGroup, createMessage, getGroupsWithMembers, getLinkPreview, getMessageWithSender, searchUsers } from "../controllers/chat.thread.controller";
import { validate } from "../middleware/validate.middleware";
import { createGroupSchema } from "../validators/chat.thread.schema";
const router = Router();

router.use(authenticate);

router.get('/chat/thread', getGroupsWithMembers);
router.post('/chat/create', validate(createGroupSchema), createGroup);
router.get('/chat/messages/:room_id', getMessageWithSender);
router.get('/chat/link-preview', authenticate, getLinkPreview);
router.post('/chat/send', createMessage);
router.get('/users/search', searchUsers);
router.post('/chat/add-user', addUser);

export default router;

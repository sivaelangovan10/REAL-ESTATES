import {Router} from 'express';import {create,mine} from '../controllers/enquiry.controller.js';import {protect,optionalAuth} from '../middleware/auth.js';
const r=Router();r.post('/',optionalAuth,create);r.get('/me',protect,mine);export default r;

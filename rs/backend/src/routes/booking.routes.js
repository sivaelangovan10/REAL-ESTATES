import {Router} from 'express';import * as c from '../controllers/booking.controller.js';import {protect} from '../middleware/auth.js';
const r=Router();r.post('/',protect,c.create);r.get('/me',protect,c.mine);r.patch('/:id/cancel',protect,c.cancel);export default r;

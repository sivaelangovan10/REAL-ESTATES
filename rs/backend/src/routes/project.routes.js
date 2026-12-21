import {Router} from 'express';import * as c from '../controllers/project.controller.js';import {protect,adminOnly} from '../middleware/auth.js';
const r=Router();r.get('/',c.list);r.get('/:idOrSlug',c.getOne);r.post('/',protect,adminOnly,c.create);r.put('/:id',protect,adminOnly,c.update);r.delete('/:id',protect,adminOnly,c.remove);export default r;

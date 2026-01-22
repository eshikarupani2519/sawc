const express = require('express');
const router = express.Router(); 
const upload = require('../multer');
const auth=require('../middlewares/auth.middleware');
const { createNgo,getNgos,getNgoById,updateNgo,updateNgoStatus,deleteNgo } = require('../controllers/NGOController');
router.post(
  '/ngos',auth,
  upload.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'banner', maxCount: 1 },
    { name: 'images', maxCount: 10 }
  ]),
  createNgo
);

router.get('/ngos',auth, getNgos);
router.get('/ngos/:id',auth, getNgoById);

router.put(
  '/ngos/:id',auth,
  upload.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'banner', maxCount: 1 },
    { name: 'images', maxCount: 10 }
  ]),
  updateNgo
);

router.patch('/ngos/:id/status',auth, updateNgoStatus);
router.delete('/ngos/:id',auth, deleteNgo);
module.exports = router;
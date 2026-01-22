const express = require('express');
const router = express.Router(); 
const upload = require('../multer');
const auth=require('../middlewares/auth.middleware');
const { createVolunteer,getVolunteers,getVolunteerById,updateVolunteerStatus,deleteVolunteer,updateVolunteer } = require('../controllers/VolunteerController');
router.post(
  '/volunteers',auth,
  upload.fields([
    { name: 'avatar', maxCount: 1 },
    { name: 'gallery', maxCount: 10 }
  ]),
  createVolunteer
);

router.get('/volunteers',auth, getVolunteers);
router.get('/volunteers/:id',auth, getVolunteerById);

router.put(
  '/volunteers/:id',auth,
  upload.fields([
    { name: 'avatar', maxCount: 1 },
    { name: 'gallery', maxCount: 10 }
  ]),
  updateVolunteer
);

router.patch('/volunteers/:id/status',auth, updateVolunteerStatus);
router.delete('/volunteers/:id',auth, deleteVolunteer);
module.exports = router;
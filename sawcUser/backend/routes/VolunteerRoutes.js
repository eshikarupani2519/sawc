// const express = require('express');
// const router = express.Router(); 
// const upload = require('../multer');
// const auth=require('../middlewares/auth.middleware');
// const { createVolunteer,getVolunteers,getVolunteerById,updateVolunteerStatus,deleteVolunteer,updateVolunteer } = require('../controllers/VolunteerController');
// router.post(
//   '/volunteers',auth,
//   upload.fields([
//     { name: 'avatar', maxCount: 1 },
//     { name: 'gallery', maxCount: 10 }
//   ]),
//   createVolunteer
// );

// router.get('/volunteers',auth, getVolunteers);
// router.get('/volunteers/:id',auth, getVolunteerById);

// router.put(
//   '/volunteers/:id',auth,
//   upload.fields([
//     { name: 'avatar', maxCount: 1 },
//     { name: 'gallery', maxCount: 10 }
//   ]),
//   updateVolunteer
// );

// router.patch('/volunteers/:id/status',auth, updateVolunteerStatus);
// router.delete('/volunteers/:id',auth, deleteVolunteer);
// export default router;

import express from 'express';
import upload from '../multer.js';
import auth from '../middlewares/auth.middleware.js';

import {
  createVolunteer,
  // getVolunteers,
  getVolunteerById,
  loginVolunteer
  // updateVolunteerStatus,
  // deleteVolunteer,
  // updateVolunteer
} from '../controllers/VolunteerController.js';

const router = express.Router();

/* CREATE VOLUNTEER */
router.post(
  '/volunteers',
  auth,
  upload.fields([
    { name: 'avatar', maxCount: 1 },
    { name: 'gallery', maxCount: 10 }
  ]),
  createVolunteer
);

/* GET ALL VOLUNTEERS */
// router.get('/volunteers', auth, getVolunteers);

/* GET VOLUNTEER BY ID */
router.get('/volunteers/:id', auth, getVolunteerById);
router.post('/login', loginVolunteer);
/* UPDATE VOLUNTEER */
// router.put(
//   '/volunteers/:id',
//   auth,
//   upload.fields([
//     { name: 'avatar', maxCount: 1 },
//     { name: 'gallery', maxCount: 10 }
//   ]),
//   updateVolunteer
// );

/* UPDATE VOLUNTEER STATUS */
// router.patch('/volunteers/:id/status', auth, updateVolunteerStatus);

/* DELETE VOLUNTEER */
// router.delete('/volunteers/:id', auth, deleteVolunteer);

export default router;

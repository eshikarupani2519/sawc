// const express = require('express');
// const router = express.Router(); 
// const upload = require('../multer');
// const auth=require('../middlewares/auth.middleware');
// const { createNgo,getNgos,getNgoById,updateNgo,updateNgoStatus,deleteNgo } = require('../controllers/NGOController');
// router.post(
//   '/ngos',auth,
//   upload.fields([
//     { name: 'logo', maxCount: 1 },
//     { name: 'banner', maxCount: 1 },
//     { name: 'images', maxCount: 10 }
//   ]),
//   createNgo
// );

// router.get('/ngos',auth, getNgos);
// router.get('/ngos/:id',auth, getNgoById);

// router.put(
//   '/ngos/:id',auth,
//   upload.fields([
//     { name: 'logo', maxCount: 1 },
//     { name: 'banner', maxCount: 1 },
//     { name: 'images', maxCount: 10 }
//   ]),
//   updateNgo
// );

// router.patch('/ngos/:id/status',auth, updateNgoStatus);
// router.delete('/ngos/:id',auth, deleteNgo);
// export default router;

import express from 'express';
import upload from '../multer.js';
import auth from '../middlewares/auth.middleware.js';

import {
  createNgo,
  // getNgos,
  getNgoById,
  loginNgo
  // updateNgo,
  // updateNgoStatus,
  // deleteNgo
} from '../controllers/NGOController.js';

const router = express.Router();

/* CREATE NGO */
router.post(
  '/ngos',
  auth,
  upload.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'banner', maxCount: 1 },
    { name: 'images', maxCount: 10 }
  ]),
  createNgo
);

/* GET ALL NGOS */
// router.get('/ngos', auth, getNgos);

/* GET NGO BY ID */
router.get('/ngos/:id', auth, getNgoById);
router.post('/login', loginNgo);

/* UPDATE NGO */
// router.put(
//   '/ngos/:id',
//   auth,
//   upload.fields([
//     { name: 'logo', maxCount: 1 },
//     { name: 'banner', maxCount: 1 },
//     { name: 'images', maxCount: 10 }
//   ]),
//   updateNgo
// );

/* UPDATE NGO STATUS */
// router.patch('/ngos/:id/status', auth, updateNgoStatus);

/* DELETE NGO */
// router.delete('/ngos/:id', auth, deleteNgo);

export default router;

const express = require('express');
const controller = require('../controllers/profileController');

const router = express.Router();

router.get('/', controller.getProfiles);
router.get('/:id', controller.getProfile);
router.post('/', controller.createProfile);
router.put('/:id', controller.updateProfile);
router.delete("/:id", controller.deleteProfile);

module.exports = router;
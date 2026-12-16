const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const ctrl = require('../controllers/hotelController');

router.get('/', ctrl.getHotels);
router.get('/:id', ctrl.getHotelById);
router.post('/', upload.single('image'), ctrl.createHotel);
router.put('/:id', upload.single('image'), ctrl.updateHotel);
router.delete('/:id', ctrl.deleteHotel);

module.exports = router;
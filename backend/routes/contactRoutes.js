const express=require ('express');
const router = express.Router(); 
const contactController=require('../controllers/contactController');
router.get('/getcontact',contactController.getcontact);
router.post('/createcontact',contactController.createcontact);
router.post('/updatecontact',contactController.updatecontact);
router.post('/deletecontact',contactController.deletecontact);
module.exports = router;
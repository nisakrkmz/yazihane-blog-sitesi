const express = require('express')
const router = express.Router()
const userController = require('../controllers/UserController')
const auth = require('../middleware/Auth')

router.post('/register', userController.register)
router.post('/login', userController.login)
router.post('/logout', auth, userController.logout)
router.post('/ping', auth, userController.ping)
router.get('/me', auth, userController.me)

module.exports = router

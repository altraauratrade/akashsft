const express = require("express")

const router = express.Router()

const indexController = require("../Controllers/userController")
const { loginAdmin_post} = require("../Controllers/adminController")

router.get("/", indexController.indexPage)

router.get("/about",indexController.aboutPage)

router.get("/contact", indexController.contactPage)

router.get("/terms", indexController.termsPage)

router.get("/forex-disclaimer", indexController.forex_disclaimerPage)

router.get("/trading-challenges", indexController.trading_challengesPage)

router.get("/income-disclosure", indexController.income_disclosurePage)

router.get("/privacy-policy",indexController.privacyPage)

router.get('/signup', indexController.registerPage);
router.post('/signup', indexController.registerPage_post);
router.get('/checkout', indexController.checkoutPage);
router.post('/complete-purchase', indexController.completePurchase);
router.post('/check-approval', indexController.checkApproval);
router.get('/flash-messages', indexController.getFlashMessages);


router.get("/login", indexController.loginPage)

router.post("/login", indexController.loginPage_post)

router.get("/loginAdminse", indexController.loginAdmin)

router.post('/loginAdminse', loginAdmin_post)

router.get('/logout', indexController.logout_get)




module.exports = router
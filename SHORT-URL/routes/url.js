const express=require("express")
const {GenerateNewShortUrl,RedirectToOriginalUrl,GetAnalytics}=require("../controllers/url")
const router=express.Router()

router.post("/",GenerateNewShortUrl)
router.get("/:shortId",RedirectToOriginalUrl)
router.get("/analytics/:shortId",GetAnalytics)

module.exports=router
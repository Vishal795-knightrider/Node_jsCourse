const Url=require("../models/url")
const { nanoid }=require("nanoid")

async function GenerateNewShortUrl(req,res){
  const { url }=req.body
  if(!url) return res.status(400).json({messgae:"url is required"})
  const shortId=nanoid(8)
  await Url.create({
    shortId:shortId,
    redirectUrl:url,
    visitHistory:[],
    createdBy:req.user._id  //hmne middleware restrirctologgedin me req me user ko dala tha
  })

  return res.render("home",{id:shortId})
  // return res.json({id:shortId})
}

async function RedirectToOriginalUrl(req,res){
  const shortId=req.params.shortId                         //Using findOneAndUpdate() lets you find and update the document in one operation, and it also returns the document that was found.
  const entry=await Url.findOneAndUpdate({ shortId },{ $push:{visitHistory: { timestamp:Date.now()} } })
  res.redirect(entry.redirectUrl)
}

async function GetAnalytics(req,res){
  const shortId=req.params.shortId
  const result=await Url.findOne({shortId})
  return res.json({
    totalClicks:result.visitHistory.length,
    analytics:result.visitHistory
  })
}

module.exports={GenerateNewShortUrl,RedirectToOriginalUrl,GetAnalytics}
const Url = require("../models/Url");
const generateShortCode = require("../utils/generateShortCode");

exports.shortenUrl = async (req,res)=>{
    try{

        const {originalUrl} = req.body;

        const shortCode = generateShortCode();

        const newUrl = new Url({
            originalUrl,
            shortCode
        });

        await newUrl.save();

        res.json({
            shortUrl:`http://localhost:5000/${shortCode}`
        });

    }catch(err){
        res.status(500).json(err);
    }
};

exports.redirectUrl = async (req,res)=>{

    const {shortCode} = req.params;

    const url = await Url.findOne({shortCode});

    if(!url) return res.status(404).json("URL not found");

    url.clicks++;
    await url.save();

    res.redirect(url.originalUrl);
};
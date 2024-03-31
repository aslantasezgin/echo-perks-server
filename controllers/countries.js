const Countries = require("../modules/Countries")



const getAllCountries = async(req,res,next) => {
    try{
        const countries = await Countries.find()
        return res.status(200).json({isSuccess:true, countries})
    }catch(error){
        console.log(error)
        return res.status(500).json({isSuccess:false, error})
    }
}


module.exports = {getAllCountries}
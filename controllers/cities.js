const Cities = require("../modules/Cities")



const getAllCities = async(req,res,next) => {
    try{
        const cities = await Cities.find()
        return res.status(200).json({isSuccess:true, cities})
    }catch(error){
        console.log(error)
        return res.status(500).json({isSuccess:false, error})
    }
}

const getCitiesFromCountry = async(req,res,next)=>{
    const {id} = req.params
    try{
        const cities = await Cities.find({country_id: id})
        return res.status(200).json({isSuccess:true, cities})
    }catch(error){
        console.log(error)
        return res.status(500).json({isSuccess:false, error})
    }
}

module.exports = {getAllCities, getCitiesFromCountry}
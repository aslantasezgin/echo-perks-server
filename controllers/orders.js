const Orders = require("../modules/Orders.js");

const createOrder = async (req, res, next) => {
  const { user, orderDate, orderPrice } = req.body;
  try {
    const order = await Order.create({
      user: user,
      orderDate: orderDate,
      orderPrice: orderPrice,
    });

    return res.status(201).json({
      isSuccess: true,
      message: "Order has been created successfully.",
      order: order,
    });
  } catch (error) {
    return res.status(400).json({
      isSuccess: false,
      message: "An error occurred while creating the order.",
      error: error.message,
    });
  }
};


const getAllOrders = async(req,res,next) => {
    try{
     const orders = await Orders.find()
     return res.status(200).json({isSuccess:true, orders})
    }catch(error){
     return res.status(400).json({isSuccess:false, error: error})
    }
}

module.exports = { createOrder, getAllOrders };

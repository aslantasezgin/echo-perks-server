const Orders = require("../modules/Orders.js");
const { orderAcceptedTemplate, orderRejectedTemplate, sendMail } = require("../utils/mail.js");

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
     return res.status(500).json({isSuccess:false, error: error})
    }
}

const acceptOrder = async(req,res,next)=>{
  const {id} = req.params
  try{
  const updateOrder = await Orders.findByIdAndUpdate(id, {orderStatus:1}, {new:true})
  const order = await Orders.findById(id)
  const mailTemplate = orderAcceptedTemplate(order.user, order.orderDate, order.orderPrice, order.orderProduct);
  await sendMail(order.user[0].email, "Your orders has been confirmed.", mailTemplate);

  return res.status(200).json({isSuccess:true, message:"The order has been confirmed."})
  }catch(error){
    return res.status(500).json({isSuccess:false, error: error})
  }
}

const rejectOrder = async(req,res,next)=>{
  const {id} = req.params
  try{
  const updateOrder = await Orders.findByIdAndUpdate(id, {$set:req.body}, {new:true})
  const order = await Orders.findById(id)
  const mailTemplate = orderRejectedTemplate("Your orders has been rejected");
  await sendMail(order.user[0].email, "Your orders has been rejected.", mailTemplate);
  return res.status(200).json({isSuccess:true, message:"The order has been rejected."})
  }catch(error){
    return res.status(500).json({isSuccess:false, error: error})
  }
}


module.exports = { createOrder, getAllOrders, acceptOrder, rejectOrder };

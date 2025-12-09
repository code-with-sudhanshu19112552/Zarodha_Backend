
const {model}=require('mongoose');   //model ko import kiya

  //Holding Schema ko import kiya 
const { HoldingsSchema } = require("../schemas/HoldingsSchema");


const HoldingsModel= model('holding',HoldingsSchema);


module.exports=HoldingsModel;  // Holding ,models ko export kiya gya hai
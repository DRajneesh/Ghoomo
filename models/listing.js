const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingSchema=new Schema({
title:{
   type: String,
   required:true,
},
description:String,
image:{
filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://pixabay.com/photos/bird-blue-clouds-weather-pen-8788491/"
    }
},
price:Number,
location:String,
country:String,
});

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;
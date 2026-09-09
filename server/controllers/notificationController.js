const Notification = require('../models/Notification');
exports.list = async (req,res)=>{try{res.json(await Notification.find({recipient:req.user._id}).sort({createdAt:-1}).limit(100));}catch(e){res.status(500).json({message:e.message});}};
exports.markRead = async (req,res)=>{try{const n=await Notification.findOneAndUpdate({_id:req.params.id,recipient:req.user._id},{read:true},{new:true});if(!n)return res.status(404).json({message:'Notification not found'});res.json(n);}catch(e){res.status(400).json({message:e.message});}};
exports.markAllRead = async (req,res)=>{try{await Notification.updateMany({recipient:req.user._id,read:false},{read:true});res.json({message:'Notifications marked as read'});}catch(e){res.status(500).json({message:e.message});}};
exports.create = async (req,res)=>{try{res.status(201).json(await Notification.create(req.body));}catch(e){res.status(400).json({message:e.message});}};

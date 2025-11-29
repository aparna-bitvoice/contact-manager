const contact=require('../models/contact');

   exports.getcontact=async(req,res)=>
{
    try{
        const contacts=await contact.find();
        res.json(contacts)

    }
     catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
exports.createcontact=async(req,res)=>
{
try{
  const newcontact= new contact(req.body);
 const saved=await newcontact.save();
  res.json(saved);}
  catch(error){
    res.status(500).json({message:'failed to create contact'});
  }

};
exports.updatecontact=async(req,res)=>
{
  try{
    const { _id, ...updateFields }=req.body;
    if (!_id) {
      return res.status(400).json({ message: 'Contact ID (_id) is required in the body' });
    }
    const updatecontact=await contact.findByIdAndUpdate(_id ,updateFields,{ new: true } );
     if (!updatecontact) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    res.json(updatecontact);
  }
  catch(error){
    res.status(500).json({message:'failed to update contact'});
  }

};
exports.deletecontact=async(req,res)=>{
  try{
    const {_id}=req.body
    if (!_id) {
      return res.status(400).json({ message: 'Contact ID (_id) is required in the body' });
    }
    const deleted=await contact.findByIdAndDelete(_id);
     if (!deleted) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    res.json(deleted);

  }
  
  catch(error){
    res.status(500).json({message:'failed to DELETE contact'});
  }

};




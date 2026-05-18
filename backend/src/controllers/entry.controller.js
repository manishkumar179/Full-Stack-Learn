const EntryModel = require( "../models/entry.model");



 const createEntryController = async (req, res) => {
  try {
    const { topicName, description, studyDuration, difficultyLevel } = req.body;

    if (!topicName || !description || !studyDuration || !difficultyLevel) {
      return res.status(400).json({
        message: "All fields required",
      });
    }

    const entry = await EntryModel.create({
      user: req.user.id,

      topicName,
      description,
      studyDuration,
      difficultyLevel,
    });

    return res.status(201).json({
      message: "Entry created successfully",
      entry,
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

 const getAllEntriesController = async(req,res)=>{
   try {

      const entries = await EntryModel.find({
         user:req.user.id
      }).sort({createdAt:-1})

      return res.status(200).json({
         total:entries.length,
         entries
      })

   } catch (error) {

      return res.status(500).json({
         message:error.message
      })

   }
}


 const getSingleEntryController = async(req,res)=>{
   try {

      const entryId = req.params.id;

      const entry = await EntryModel.findById(entryId);

      if(!entry){
         return res.status(404).json({
            message:"Entry not found"
         })
      }

      return res.status(200).json({
         entry
      })

   } catch (error) {

      return res.status(500).json({
         message:error.message
      })

   }
}


 const updateEntryController = async(req,res)=>{
   try {

      const entryId = req.params.id;

     const updatedEntry =
await EntryModel.findOneAndUpdate(

   {
      _id:entryId,
      user:req.user.id
   },

   req.body,

   {new:true}

)
      if(!updatedEntry){
         return res.status(404).json({
            message:"Entry not found"
         })
      }

      return res.status(200).json({
         message:"Entry updated",
         updatedEntry
      })

   } catch (error) {

      return res.status(500).json({
         message:error.message
      })

   }
}



 const deleteEntryController = async(req,res)=>{
   try {

      const entryId = req.params.id;

      const deletedEntry =
await EntryModel.findOneAndDelete({

   _id:entryId,
   user:req.user.id

})

      if(!deletedEntry){
         return res.status(404).json({
            message:"Entry not found"
         })
      }

      return res.status(200).json({
         message:"Entry deleted successfully"
      })

   } catch (error) {

      return res.status(500).json({
         message:error.message
      })

   }
}





module.exports = {
    createEntryController,
    getAllEntriesController,
    getSingleEntryController,
    updateEntryController,
    deleteEntryController
}
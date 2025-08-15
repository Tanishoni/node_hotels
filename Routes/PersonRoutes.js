const express = require('express');
const router = express.Router();
const Person = require('./../Models/Person');

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new Person(data);

    const response = await newPerson.save();
    console.log('Data Saved');
    res.status(200).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

//GET method to get the person
router.get('/', async (req, res) => {
  try {
    // small typo fix: should be find(), not fin()
    const data = await Person.find();
    console.log('Data fetched');
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/:workType', async (req, res) => {
    try {
    //First we want to fetch data from the URL 
    const workType = req.params.workType;
    //Validation 
    if(workType == 'chef' || workType == 'manager' || workType == 'waiter') {

        //Find data and get response and db se data lene ke liye use await function 
        const response = await Person.find({work: workType});
        console.log('response fetched');
        res.status(200).json(response)

    }else { //If any error is come then send it in this 
        res.status(404).json({error: 'Invalid Work Type'});
    }
}catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
}
})

//Update operation 
router.put('/:id', async (req, res) => {
  try {
    const personId = req.params.id; // Extract ID from URL
    const updatePersonData = req.body; // Data to update

    const response = await Person.findByIdAndUpdate(
      personId, 
      updatePersonData,
      {
        new: true,          // Return updated document
        runValidators: true // Validate before updating
      }
    );

    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }

    console.log('Data Updated');
    res.status(200).json(response);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


//Delete operation
router.delete('/:id', async (req, res) => {
  try{
    const personid = req.params.id;

    const response = await Person.findByIdAndDelete(personid);
    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }
    console.log('Data Deleted');
    res.status(200).json({ message: 'Person deleted successfully', data: response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

//Comment added
module.exports = router;

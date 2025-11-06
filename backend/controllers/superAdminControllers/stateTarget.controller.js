import StateTarget from '../../models/superAdminModels/StateTarget.model.js';

// Create a new state target
export const createStateTarget = async (req, res) => {
  try {
    const { state, target, targetDate, targetUsers, startDate } = req.body;
    
    // Check if a state target already exists for this state
    const existingTarget = await StateTarget.findOne({ state: state });
    if (existingTarget) {
      return res.status(409).json({ 
        message: 'State target already exists for this state', 
        data: existingTarget 
      });
    }
    
    const newStateTarget = new StateTarget({ state, target, targetDate, targetUsers, startDate });
    await newStateTarget.save();
    res.status(201).json({ message: 'State target created successfully', data: newStateTarget });
  } catch (error) {
    res.status(500).json({ message: 'Error creating state target', error: error.message });
  }
};

// Update an existing state target
export const updateStateTarget = async (req, res) => {
  try {
    const { id } = req.params;
    const { target, targetDate, targetUsers, startDate } = req.body;
    const updatedStateTarget = await StateTarget.findByIdAndUpdate(
      id,
      { target, targetDate, targetUsers, startDate },
      { new: true }
    );
    if (!updatedStateTarget) {
      return res.status(404).json({ message: 'State target not found' });
    }
    res.status(200).json({ message: 'State target updated successfully', data: updatedStateTarget });
  } catch (error) {
    res.status(500).json({ message: 'Error updating state target', error: error.message });
  }
};

// Get all state targets
export const getAllStateTargets = async (req, res) => {
  try {
    const stateTargets = await StateTarget.find();
    res.status(200).json({ data: stateTargets });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching state targets', error: error.message });
  }
};

// Get a single state target by ID
export const getStateTargetById = async (req, res) => {
  try {
    const { id } = req.params;
    const stateTarget = await StateTarget.findById(id);
    if (!stateTarget) {
      return res.status(404).json({ message: 'State target not found' });
    }
    res.status(200).json({ data: stateTarget });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching state target', error: error.message });
  }
};

// Get a single state target by state name
export const getStateTargetByState = async (req, res) => {
  try {
    const { state } = req.params; // Changed from req.params to req.query
    const stateTarget = await StateTarget.findOne({ state: state });
    if (!stateTarget) {
      return res.status(404).json({ message: 'State target not found' });
    }
    res.status(200).json({ data: stateTarget });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching state target', error: error.message });
  }
};

// Delete a state target
export const deleteStateTarget = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedStateTarget = await StateTarget.findByIdAndDelete(id);
    if (!deletedStateTarget) {
      return res.status(404).json({ message: 'State target not found' });
    }
    res.status(200).json({ message: 'State target deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting state target', error: error.message });
  }
};

// Bulk update state targets
export const bulkUpdateStateTargets = async (req, res) => {
  try {
    const updates = req.body; // Array of updates

    const bulkOps = updates.map((update) => {
      const { id, target, targetDate, targetUsers, startDate } = update;
      return {
        updateOne: {
          filter: { _id: id },
          update: { target, targetDate, targetUsers, startDate },
        },
      };
    });

    const result = await StateTarget.bulkWrite(bulkOps);

    res.status(200).json({
      message: 'Bulk update successful',
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error in bulk updating state targets',
      error: error.message,
    });
  }
};

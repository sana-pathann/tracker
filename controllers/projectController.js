const Project = require('../models/Project');
const User = require('../models/User');

// Create project
exports.createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name and description are required' 
      });
    }

    const project = await Project.create({
      name,
      description,
      admin: req.userId,
      members: [req.userId]
    });

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      project
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get all projects for user
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [
        { admin: req.userId },
        { members: req.userId }
      ]
    }).populate('admin members', 'name email');

    res.status(200).json({
      success: true,
      projects
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get single project
exports.getProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id).populate('admin members', 'name email');

    if (!project) {
      return res.status(404).json({ 
        success: false, 
        message: 'Project not found' 
      });
    }

    res.status(200).json({
      success: true,
      project
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Update project
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ 
        success: false, 
        message: 'Project not found' 
      });
    }

    if (project.admin.toString() !== req.userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'Only admin can update project' 
      });
    }

    const updatedProject = await Project.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      project: updatedProject
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Delete project
exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ 
        success: false, 
        message: 'Project not found' 
      });
    }

    if (project.admin.toString() !== req.userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'Only admin can delete project' 
      });
    }

    await Project.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Add member to project
exports.addMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { memberId } = req.body;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ 
        success: false, 
        message: 'Project not found' 
      });
    }

    if (project.admin.toString() !== req.userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'Only admin can add members' 
      });
    }

    if (project.members.includes(memberId)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Member already exists' 
      });
    }

    project.members.push(memberId);
    await project.save();

    res.status(200).json({
      success: true,
      message: 'Member added successfully',
      project
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

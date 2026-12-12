const mongoose = require('mongoose');
const Project = require('../models/Project');

// A malformed id can't match any project, so treat it as "not found"
// rather than letting Mongoose throw a CastError (which became a 500).
const notFoundIfBadId = (req, res) => {
  if (mongoose.isValidObjectId(req.params.id)) return false;
  res.status(404).json({ error: 'Project not found' });
  return true;
};

const getAll = async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

const getById = async (req, res) => {
  if (notFoundIfBadId(req, res)) return;
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' });
  }
};

const create = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create project' });
  }
};

const update = async (req, res) => {
  if (notFoundIfBadId(req, res)) return;
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update project' });
  }
};

const remove = async (req, res) => {
  if (notFoundIfBadId(req, res)) return;
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
};

module.exports = { getAll, getById, create, update, remove };
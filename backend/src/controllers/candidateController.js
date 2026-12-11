import mongoose from 'mongoose';
import Candidate, { CANDIDATE_STAGES } from '../models/Candidate.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const fields = ['name', 'email', 'phone', 'role', 'experience', 'source', 'stage', 'notes'];
const pick = body => Object.fromEntries(Object.entries(body).filter(([k]) => fields.includes(k)));
const validId = id => mongoose.isValidObjectId(id);

export const list = asyncHandler(async (req, res) => {

  const filter = { owner: req.user._id };

  if (CANDIDATE_STAGES.includes(req.query.stage)) filter.stage = req.query.stage;
  if (req.query.search?.trim()) {
    const term = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = ['name', 'email', 'role'].map(key => ({ [key]: { $regex: term, $options: 'i' } }));
  }
  res.json({ candidates: await Candidate.find(filter).sort({ createdAt: -1 }) });
});

export const create = asyncHandler(async (req, res) => {
  const candidate = await Candidate.create({ ...pick(req.body), owner: req.user._id });
  res.status(201).json({ candidate });
});

export const getOne = asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) 
    return res.status(400).json({ message: 'Invalid candidate id' });

  const candidate = await Candidate.findOne({ _id: req.params.id, owner: req.user._id });
  if (!candidate)
     return res.status(404).json({ message: 'Candidate not found' });

  res.json({ candidate });
});

export const update = asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) 
    return res.status(400).json({ message: 'Invalid candidate id' });

  const candidate = await Candidate.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, { $set: pick(req.body) }, { new: true, runValidators: true });

  if (!candidate) 
    return res.status(404).json({ message: 'Candidate not found' });

  res.json({ candidate });
});

export const remove = asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) 
    return res.status(400).json({ message: 'Invalid candidate id' });
  const candidate = await Candidate.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!candidate)]
    return res.status(404).json({ message: 'Candidate not found' });
  res.json({ message: 'Candidate deleted' });
});

export const summary = asyncHandler(async (req, res) => {
  const grouped = await Candidate.aggregate([
    { $match: { owner: req.user._id } },
    { $group: { _id: '$stage', count: { $sum: 1 } } }
  ]);
  const stages = Object.fromEntries(CANDIDATE_STAGES.map(s => [s, 0]));
  grouped.forEach(item => { stages[item._id] = item.count; });
  res.json({ stats: { total: Object.values(stages).reduce((a, b) => a + b, 0), stages } });
});

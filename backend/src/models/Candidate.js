import mongoose from 'mongoose';

const stages = ['Applied', 'Screening', 'Interview', 'Offered', 'Hired', 'Rejected'];

const schema = new mongoose.Schema({

  owner: {
     type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true 
    },
  name: {
     type: String, required: true, trim: true, maxlength: 100 
    },
  email: {
     type: String, required: true, trim: true, lowercase: true, maxlength: 150 
    },
  phone: { 
    type: String, trim: true, maxlength: 25, default: '' },
  role: { type: String, required: true, trim: true, maxlength: 100 

  },
  experience: { 
    type: Number, min: 0, max: 60, default: 0 
  },
  source: { 
    type: String, enum: ['LinkedIn', 'Naukri', 'Referral', 'Company Website', 'Other'], default: 'Other' 
  },
  stage: {
     type: String, enum: stages, default: 'Applied' 
    },
  notes: { 
    type: String, trim: true, maxlength: 1200, default: ''
   }

}, { timestamps: true });

schema.index({ owner: 1, stage: 1, createdAt: -1 });
export const CANDIDATE_STAGES = stages;
export default mongoose.model('Candidate', schema);

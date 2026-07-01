const mongoose = require('mongoose');

const sequenceSchema = new mongoose.Schema({
  sequence: { type: String, required: true },
  length: { type: Number, required: true },
  mutations: [{
    position: Number,
    type: { type: String, enum: ['Insertion', 'Deletion', 'Substitution'] }
  }],
  quantumScore: { type: Number, required: true },
  guideRNAs: [{
    sequence: String,
    efficiencyScore: Number
  }],
  offTargetRisks: [{
    score: Number,
    chromosomeLocation: String
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Sequence', sequenceSchema);

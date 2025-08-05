const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
	
	name: {
		type: String,
		required: [true, 'Name is Required']
	},
	duration: {
		type: Number,
		required: [true, 'Duration is required']
	},
	dateAdded: {
		type: Date,
		default: Date.now
	},
	isActive: {
		type: Boolean,
		default: true
	},
	completed: { 
		type: Boolean, 
		default: false 
	},
	user: { 
		type: mongoose.Schema.Types.ObjectId, ref: "User", 
		required: true 
	}  


});


module.exports = mongoose.model('Workout', workoutSchema);
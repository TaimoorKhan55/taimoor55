const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    title: {
        type: String,
        required: [true, 'Please add a text value']
    },
    description: {
        type: String,
        default: ''
    },
    dueDate: {
        type: Date,
        required: [true, 'Please add a due date']
    },
    priority: {
        type: String,
        enum: ['High', 'Medium', 'Low'],
        default: 'Medium'
    },
    status: {
        type: String,
        enum: ['To Do', 'In Progress', 'Done'],
        default: 'To Do'
    }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);

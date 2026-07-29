import mongoose from 'mongoose';
const { Schema } = mongoose;

const tasksSchema = new Schema({
  title: { type: String, required: true }, 
  description: String,
  status: { type: String, default: "pending" },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
    required: true
  },
  date: { type: Date, default: Date.now }
});

const Tasks = mongoose.model('Tasks', tasksSchema);

export default Tasks;
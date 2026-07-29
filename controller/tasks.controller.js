import Tasks from "../schema/tasks.schema.js";

const createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        if (!title) {
            return res.status(400).json({ message: "Task title is required" });
        }

        const task = await Tasks.create({
            title,
            description,
            status: status || "pending",
            user: req.user.id
        });

        return res.status(201).json({ message: "Task created successfully", task });
    } catch (error) {
        return res.status(500).json({ message: "Failed to create task", error: error.message });
    }
};

const getTasks = async (req, res) => {
    try {
        const tasks = await Tasks.find({ user: req.user.id });
        return res.status(200).json({ tasks });
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch tasks", error: error.message });
    }
};

const getTask = async (req, res) => {
    try {
        const task = await Tasks.findOne({ _id: req.params.id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        return res.status(200).json({ task });
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch task", error: error.message });
    }
};

const updateTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const task = await Tasks.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { title, description, status },
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({ message: "Task updated successfully", task });
    } catch (error) {
        return res.status(500).json({ message: "Failed to update task", error: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await Tasks.findOneAndDelete({ _id: req.params.id, user: req.user.id });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        return res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Failed to delete task", error: error.message });
    }
};

const updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({ message: "Status is required" });
        }

        const task = await Tasks.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { status },
            { new: true }
        );

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({ message: "Task status updated successfully", task });
    } catch (error) {
        return res.status(500).json({ message: "Failed to update task status", error: error.message });
    }
};

const tasksController = {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask,
    updateTaskStatus
};

export default tasksController;
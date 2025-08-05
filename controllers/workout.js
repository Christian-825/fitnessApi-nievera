const Workout = require("../models/Workout");

// [ADD WORKOUT]
module.exports.addWorkout = (req, res) => {
  const userId = req.params.id;

  const newWorkout = new Workout({
    name: req.body.name,
    duration: req.body.duration,
    user: req.user.id,
  });

  newWorkout
    .save()
    .then((savedWorkout) => {
      res.status(201).send({
        message: "Workout created successfully",
        workout: savedWorkout,
      });

    })
    .catch((err) => {
      console.error("Error saving workout:", err);
      res.status(500).send({ error: "Failed to save the workout" });
    });
};

// [GET MY WORKOUTS]
module.exports.getMyWorkouts = (req, res) => {
  const userId = req.user.id;
  
  Workout.find({ user: userId })
    .then((workouts) => {
      return res.status(200).send({ workouts });
    })
    .catch((err) => {
      console.error("Error fetching workouts:", err);
      res.status(500).send({ error: "Error finding workouts" });
    });
};

// [UPDATE WORKOUT]
module.exports.updateWorkout = (req, res) => {
  const workoutUpdates = {
    name: req.body.name,
    duration: req.body.duration,
  };

  Workout.findByIdAndUpdate(req.params.id, workoutUpdates, { new: true })
    .then((updatedWorkout) => {
      if (!updatedWorkout) {
        return res.status(404).send({ error: "Workout not found" });
      }
     res.status(200).send({
       message: "Workout updated successfully",
       _id: updatedWorkout._id, 
       name: updatedWorkout.name,
       duration: updatedWorkout.duration
     });

    })
    .catch((err) => {
      console.error("Error updating workout:", err);
      res.status(500).send({ error: "Error updating workout" });
    });
};

// [DELETE WORKOUT]
module.exports.deleteWorkout = (req, res) => {
  Workout.deleteOne({ _id: req.params.id })
    .then((result) => {
      if (result.deletedCount === 0) {
        return res.status(404).send({ error: "Workout not found or already deleted" });
      }
     res.status(200).send({
       message: `Workout with ID ${req.params.id} deleted successfully`,
     	});
 	})
    .catch((err) => {
      console.error("Error deleting workout:", err);
      res.status(500).send({ error: "Error deleting workout" });
    });
};

// [COMPLETE WORKOUT STATUS TOGGLE]
module.exports.toggleCompleteWorkoutStatus = (req, res) => {
  Workout.findById(req.params.id)
    .then((workout) => {
      if (!workout) {
        return res.status(404).send({ error: "Workout not found" });
      }
      workout.completed = !workout.completed;
      return workout.save();
    })
    .then((updatedWorkout) => {
      res.status(200).send({
        message: "Workout status toggled successfully",
        workout: updatedWorkout,
      });
    })
    .catch((err) => {
      console.error("Error toggling status:", err);
      res.status(500).send({ error: "Error updating workout status" });
    });
};

import mongoose from "mongoose";

const notesSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			minLength: 3,
			maxLength: 50,
		},
		description: {
			type: String,
			required: true,
			minLength: 10,
			maxLength: 200,
		},
	},
	{ timestamps: true },
);

export default mongoose.model("Note", notesSchema);

import Note from "../models/notes.models.js";

const LIMIT = 10;
const PAGE_SIZE = 50;

export const getAllNotes = async (req, res) => {
  let { page, pageSize } = req.query;

  page = parseInt(page || 1);
  pageSize = parseInt(pageSize || PAGE_SIZE);

  const notes = await Note.aggregate([
    {
      $sort: { createdAt: -1 } // latest first
    },
    {
      $facet: {
        metadata: [{ $count: "totalCount" }],
        data: [
          { $skip: (page - 1) * pageSize },
          { $limit: pageSize },
        ],
      },
    },
  ]);

  return res.status(200).json({
    success: true,
    metadata: {
      totalCount: notes?.[0].metadata[0]?.totalCount || 0,
      page,
      pageSize,
    },
    data: notes[0].data,
  });
};

export const add = async (req, res) => {
	try {
		const { title, description } = req.body;

		if (!title || !description)
			return res
				.status(400)
				.json({ message: "please fill all details properly" });

		const note = await Note.create({ title, description });

		return res.status(201).json({ message: "note created successfully" });
	} catch (error) {
		console.error("error occured in adding note ", error);
		return res.status(500).json({
			message: "error occured while adding note",
			success: false,
		});
	}
};

export const remove = async (req, res) => {
	try {
		const { id } = req.params;

		if (!id) return res.status(400).json({ message: "invalid id" });

		const result = await Note.deleteOne({ _id: id });

		if (!result)
			return res.status(400).json({ message: "note removal failed" });

		return res.status(200).json({ message: "note removed successfully" });
	} catch (error) {
		console.error("error occured in removing note ", error);
		return res.status(500).json({
			message: "error occured while removing note",
			success: false,
		});
	}
};

export const update = async (req, res) => {
	try {
		const { id } = req.params;
		const { title, description } = req.body;

		if (!id) return res.status(400).json({ message: "invalid id" });

		const result = await Note.findOne({ _id: id });

		if (!result)
			return res.status(404).json({ message: "note not found" });

		if (title && title.trim()) {
			result.title = title;
		}

		if (description && description.trim()) {
			result.description = description;
		}

		const saved = await result.save();

		if (!saved) return res.status(400).json({ message: "note updation failed" });

		return res.status(200).json({ message: "note updated successfully" });
	} catch (error) {
		console.error("error occured in updating note ", error);
		return res.status(500).json({
			message: "error occured while updating note",
			success: false,
		});
	}
};

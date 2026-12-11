import { Author, Book } from "../models/index.js";

const sendDatabaseError = (res, error) => {
  console.error(error);
  return res.status(500).json({ message: "Server or database error" });
};

export const createAuthor = async (req, res) => {
  try {
    const { name, country } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Name is required" });
    }
    const author = await Author.create({ name: name.trim(), country });
    return res.status(201).json(author);
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const getAuthors = async (req, res) => {
  try {
    return res.status(200).json(await Author.findAll());
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const getAuthor = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id, {
      include: { model: Book, as: "books" },
    });
    if (!author) return res.status(404).json({ message: "Author not found" });
    return res.status(200).json(author);
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const replaceAuthor = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) return res.status(404).json({ message: "Author not found" });
    const { name, country } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Name is required" });
    }
    await author.update({ name: name.trim(), country: country ?? null });
    return res.status(200).json(author);
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const updateAuthor = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) return res.status(404).json({ message: "Author not found" });
    const updates = {};
    if (req.body.name !== undefined) {
      if (!req.body.name || !req.body.name.trim()) {
        return res.status(400).json({ message: "Name is required" });
      }
      updates.name = req.body.name.trim();
    }
    if (req.body.country !== undefined) updates.country = req.body.country;
    await author.update(updates);
    return res.status(200).json(author);
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const deleteAuthor = async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) return res.status(404).json({ message: "Author not found" });
    await Book.destroy({ where: { authorId: author.id } });
    await author.destroy();
    return res.status(200).json({ message: "Author and their books deleted" });
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};
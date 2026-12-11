import { Author, Book } from "../models/index.js";

const sendDatabaseError = (res, error) => {
  console.error(error);
  return res.status(500).json({ message: "Server or database error" });
};

const withAuthor = { model: Author, as: "author" };

export const createBook = async (req, res) => {
  try {
    const { title, publishedYear, available, authorId } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }
    if (authorId === undefined || authorId === null || authorId === "") {
      return res.status(400).json({ message: "authorId is required" });
    }
    if (!(await Author.findByPk(authorId))) {
      return res.status(400).json({ message: "Author does not exist" });
    }
    const book = await Book.create({
      title: title.trim(),
      publishedYear,
      available: available ?? true,
      authorId,
    });
    return res.status(201).json(book);
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const getBooks = async (req, res) => {
  try {
    return res.status(200).json(await Book.findAll({ include: withAuthor }));
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const getBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id, { include: withAuthor });
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json(book);
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const replaceBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    const { title, publishedYear, available, authorId } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }
    if (authorId === undefined || authorId === null || authorId === "") {
      return res.status(400).json({ message: "authorId is required" });
    }
    if (!(await Author.findByPk(authorId))) {
      return res.status(400).json({ message: "Author does not exist" });
    }
    await book.update({
      title: title.trim(),
      publishedYear: publishedYear ?? null,
      available: available ?? true,
      authorId,
    });
    return res.status(200).json(book);
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const updates = {};
    if (req.body.title !== undefined) {
      if (!req.body.title || !req.body.title.trim()) {
        return res.status(400).json({ message: "Title is required" });
      }
      updates.title = req.body.title.trim();
    }
    if (req.body.publishedYear !== undefined) {
      updates.publishedYear = req.body.publishedYear;
    }
    if (req.body.available !== undefined) {
      updates.available = req.body.available;
    }
    if (req.body.authorId !== undefined) {
      if (!(await Author.findByPk(req.body.authorId))) {
        return res.status(400).json({ message: "Author does not exist" });
      }
      updates.authorId = req.body.authorId;
    }

    await book.update(updates);
    return res.status(200).json(book);
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};

export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    await book.destroy();
    return res.status(200).json({ message: "Book deleted" });
  } catch (error) {
    return sendDatabaseError(res, error);
  }
};
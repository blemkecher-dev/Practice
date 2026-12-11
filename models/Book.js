import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Book = sequelize.define("Book", {
  title: { type: DataTypes.STRING, allowNull: false },
  publishedYear: { type: DataTypes.INTEGER, allowNull: true },
  available: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  authorId: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: "books" });

export default Book;
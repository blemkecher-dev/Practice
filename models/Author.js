import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Author = sequelize.define("Author", {
  name: { type: DataTypes.STRING, allowNull: false },
  country: { type: DataTypes.STRING, allowNull: true },
}, { tableName: "authors" });

export default Author;
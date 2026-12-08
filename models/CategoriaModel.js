import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const CategoriaModel = sequelize.define("categorias", {
    id: {
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: { notEmpty: { msg: "El nombre es obligatorio" } },
    },
    descripcion: {
        type: DataTypes.STRING(255),
    },
},
{
    timestamps: false
});
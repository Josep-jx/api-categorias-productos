import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const ProductoModel = sequelize.define("productos", {
    id: {
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: { notEmpty: { msg: "El nombre es obligatorio" } },
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: { min: { args: [0], msg: "El precio no puede ser negativo" } },
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        validate: { min: 0 },
    },
    categoriaId: {
        type: DataTypes.INTEGER,
        allowNull: false, // clave foránea
    },
},
{
    timestamps: false
});
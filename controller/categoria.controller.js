import { CategoriaModel, ProductoModel } from "../models/relaciones.js";

const manejarError = (res, error) => {
  if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
    return res.status(400).json({ error: error.errors.map(e => e.message) });
  }
  if (error.name === "SequelizeForeignKeyConstraintError") {
    return res.status(409).json({ error: "No se puede completar: existen registros relacionados" });
  }
  console.error(error);
  res.status(500).json({ error: "Error interno del servidor" });
};

export const crear = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    if (!nombre) return res.status(400).json({ error: "El nombre es obligatorio" });
    const categoria = await CategoriaModel.create({ nombre, descripcion });
    res.status(201).json(categoria);
  } catch (error) {
    manejarError(res, error);
  }
};

export const listar = async (req, res) => {
  try {
    const categorias = await CategoriaModel.findAll({
      include: [{ model: ProductoModel, as: "productos" }],
    });
    res.status(200).json(categorias);
  } catch (error) {
    manejarError(res, error);
  }
};

export const obtener = async (req, res) => {
  try {
    const categoria = await CategoriaModel.findByPk(req.params.id, {
      include: [{ model: ProductoModel, as: "productos" }],
    });
    if (!categoria) return res.status(404).json({ error: "Categoría no encontrada" });
    res.status(200).json(categoria);
  } catch (error) {
    manejarError(res, error);
  }
};

export const actualizar = async (req, res) => {
  try {
    const categoria = await CategoriaModel.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ error: "Categoría no encontrada" });
    await categoria.update(req.body);
    res.status(200).json(categoria);
  } catch (error) {
    manejarError(res, error);
  }
};

export const eliminar = async (req, res) => {
  try {
    const categoria = await CategoriaModel.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ error: "Categoría no encontrada" });
    await categoria.destroy();
    res.status(200).json({ mensaje: "Categoría eliminada correctamente" });
  } catch (error) {
    manejarError(res, error);
  }
};
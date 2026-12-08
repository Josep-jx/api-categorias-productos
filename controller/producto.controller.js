import { CategoriaModel, ProductoModel } from "../models/relaciones.js";

const manejarError = (res, error) => {
  if (error.name === "SequelizeValidationError") {
    return res.status(400).json({ error: error.errors.map(e => e.message) });
  }
  console.error(error);
  res.status(500).json({ error: "Error interno del servidor" });
};

export const crear = async (req, res) => {
  try {
    const { nombre, precio, stock, categoriaId } = req.body;
    if (!nombre || precio === undefined || !categoriaId) {
      return res.status(400).json({ error: "nombre, precio y categoriaId son obligatorios" });
    }
    const categoria = await CategoriaModel.findByPk(categoriaId);
    if (!categoria) return res.status(404).json({ error: "La categoría no existe" });

    const producto = await ProductoModel.create({ nombre, precio, stock, categoriaId });
    res.status(201).json(producto);
  } catch (error) {
    manejarError(res, error);
  }
};

export const listar = async (req, res) => {
  try {
    const productos = await ProductoModel.findAll({
      include: [{ model: CategoriaModel, as: "categoria" }],
    });
    res.status(200).json(productos);
  } catch (error) {
    manejarError(res, error);
  }
};

export const obtener = async (req, res) => {
  try {
    const producto = await ProductoModel.findByPk(req.params.id, {
      include: [{ model: CategoriaModel, as: "categoria" }],
    });
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    res.status(200).json(producto);
  } catch (error) {
    manejarError(res, error);
  }
};

export const actualizar = async (req, res) => {
  try {
    const producto = await ProductoModel.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });

    if (req.body.categoriaId) {
      const categoria = await CategoriaModel.findByPk(req.body.categoriaId);
      if (!categoria) return res.status(404).json({ error: "La categoría no existe" });
    }
    await producto.update(req.body);
    res.status(200).json(producto);
  } catch (error) {
    manejarError(res, error);
  }
};

export const eliminar = async (req, res) => {
  try {
    const producto = await ProductoModel.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    await producto.destroy();
    res.status(200).json({ mensaje: "Producto eliminado correctamente" });
  } catch (error) {
    manejarError(res, error);
  }
};
import { CategoriaModel } from "./CategoriaModel.js";
import { ProductoModel } from "./ProductoModel.js";

CategoriaModel.hasMany(ProductoModel, { foreignKey: "categoriaId", as: "productos" });
ProductoModel.belongsTo(CategoriaModel, { foreignKey: "categoriaId", as: "categoria" });

export { CategoriaModel, ProductoModel };
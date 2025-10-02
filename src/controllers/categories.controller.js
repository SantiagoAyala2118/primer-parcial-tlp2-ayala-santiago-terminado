import { matchedData } from "express-validator";
import { AssetModel } from "../models/mongoose/asset.model.js";
import { CategoryModel } from "../models/mongoose/category.model.js";

export const createCategory = async (req, res) => {
  const { name, description } = req.body;
  try {
    const validatedData = matchedData(req);
    // TODO: crear category (solo admin)
    await CategoryModel.create(validatedData);
    return res.status(201).json({ msg: "Categoría creada correctamente" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const getAllCategories = async (_req, res) => {
  try {
    // TODO: listar categories con sus assets (populate inverso) (solo admin)
    const categories = await CategoryModel.find().populate("assets");
    return res.status(200).json({ data: categories });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  try {
    // TODO: eliminar category (solo admin) y actualizar assets que referencian
    const category = await CategoryModel.findByIdAndDelete(id);

    if (category) {
      await AssetModel.updateMany(
        { categories: id },
        { $pull: { categories: id } },
        { new: true }
      );
    }

    return res.status(204).json({ msg: "Categoría eliminada correctamente" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

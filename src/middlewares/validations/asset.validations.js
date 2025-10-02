import { AssetModel } from "../../models/mongoose/asset.model.js";
import { CategoryModel } from "../../models/mongoose/category.model.js";
import { UserModel } from "../../models/mongoose/user.model.js";
import { body } from "express-validator";

export const createAssetValidation = [
  // TODO: completar las validaciones para crear un recurso
  body('inventoryNumber')
    .trim()
    .notEmpty()
    .withMessage('Inventory_number requerido')
    .custom(async (value) => {
      try {
        const inventoryNumberExisting = await AssetModel.findOne({ inventoryNumber: value });

        if (inventoryNumberExisting) {
          return Promise.reject('Ese inventoryNumber ya está en uso')
        }
      } catch (err) {
        console.error('Error verificando la viabilidad del inventoryNumber', err)
        return Promise.reject('Error verificando la viabilidad del inventoryNumber')
      }
    }),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description requerida')
    .isString()
    .withMessage('Description debe ser un string')
    .isLength({ min: 10, max: 500 })
    .withMessage('Description debe contener entre 10 y 500 caracteres'),
  body('brand')
    .trim()
    .notEmpty()
    .withMessage('Brand requerida')
    .isString()
    .withMessage('Brand debe ser un string')
    .isLength({ min: 2, max: 100 })
    .withMessage('La brand debe tener entre 2 y 100 caracteres'),
  body('model')
    .trim()
    .notEmpty()
    .withMessage('Model requerido')
    .isString()
    .withMessage('Model debe ser un string')
    .isLength({ min: 2, max: 100 })
    .withMessage('El model debe tener entre 2 y 100 caracteres'),
  body('status')
    .trim()
    .notEmpty()
    .withMessage('Status requerido')
    .isString()
    .withMessage('Status debe ser un string')
    .isIn(['good', 'regular', 'bad', 'out_of_service'])
    .withMessage('Status solo acepta valores entre "good", "regular", "bad", "out_of_service"'),
  body('acquisitionDate')
    .trim()
    .notEmpty()
    .withMessage('AcquisitionDate requerida')
    .isDate()
    .withMessage('Formato de Date (fecha) inválido')
    .custom((value) => {
      const fechaIngresada = new Date(value);
      const fechaDeHoy = new Date();

      fechaIngresada.setHours(0, 0, 0, 0);
      fechaDeHoy.setHours(0, 0, 0, 0);

      if (fechaIngresada > fechaDeHoy) {
        throw new Error('La fecha ingresada no puede ser mayor a la actual')
      }
      return true;
    }),
  body('acquisitionValue')
    .trim()
    .notEmpty()
    .withMessage('AcquisitionValue requerido')
    .isInt({ gt: 0 })
    .withMessage('AcquisitionValue debe ser un numero mayor a 0'),
  body('responsible')
    .trim()
    .notEmpty()
    .withMessage('Responsible requerido')
    .custom(async (responsible) => {
      try {
        const responsibleExisting = await UserModel.findOne({ _id: responsible, deletedAt: null });

        if (!responsibleExisting) {
          return Promise.reject('Usuario responsible no encontrado en la base de datos')
        }
      } catch (err) {
        console.error('Error verificando la existencia del responsible', err)
        return Promise.reject('Error verificando la existencia del responsible')
      }
    }),
  body('categories')
    .custom(async (categories) => {
      try {
        const categoriesExisting = await CategoryModel.find({
          _id: { $in: categories },
        });

        if (categoriesExisting.length !== categories.length) {
          return Promise.reject("Algunas categorías no existen");
        }
      } catch (err) {
        console.error("Error verificando la existencia de las categorías", err);
        return Promise.reject("Error verificando la existencia de las categorías");
      }
    }),
];

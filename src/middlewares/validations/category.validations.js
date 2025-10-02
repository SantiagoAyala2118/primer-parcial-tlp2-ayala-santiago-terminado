import { CategoryModel } from '../../models/mongoose/category.model.js'
import { body } from "express-validator";

export const createCategoryValidation = [
  // TODO: completar las validaciones para crear una categoria
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name requerido')
    .isString()
    .withMessage('El name debe ser un string')
    .isLength({ min: 3, max: 100 })
    .withMessage('El name debe tener entre 3 y 100 caracteres')
    .custom(async (name) => {
      try {
        const nameExisting = await CategoryModel.findOne({ name: name });

        if (nameExisting) {
          return Promise.reject('Ese name ya está en uso')
        }
      } catch (err) {
        console.error('Error verificando la viabilidad del name', err)
        return Promise.reject('Error verificando la viabilidad del name')
      }
    }),
  body('description')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Description requerida')
    .isLength({ max: 500 })
    .withMessage('La description debe tener un máximo de 500 caracteres')
];

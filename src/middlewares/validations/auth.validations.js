import { UserModel } from "../../models/mongoose/user.model.js";
import { body } from "express-validator";

export const registerValidation = [
  // TODO: completar las validaciones para el registro
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username requerido")
    .isString()
    .withMessage("Username debe ser un string")
    .isLength({ min: 3, max: 20 })
    .withMessage("Username debe contener entre 3 y 20 caracteres")
    .matches(/^[a-zA-Z0-9]+$/)
    .withMessage(
      "Username solo acepta caracteres alfanuméricos (letras y números)"
    )
    .custom(async (username) => {
      try {
        const usernameExisting = await UserModel.findOne({
          username: username,
        });

        if (usernameExisting) {
          return Promise.reject("Ese username ya está en uso");
        }
      } catch (err) {
        console.error("Error verificando la viabilidad del username", err);
        return Promise.reject("Error verificando la viabilidad del username");
      }
    }),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email requerido")
    .isEmail()
    .withMessage("Formato de email inválido")
    .custom(async (email) => {
      try {
        const emailExisting = await UserModel.findOne({ email: email });

        if (emailExisting) {
          return Promise.reject("Ese email ya está en uso");
        }
      } catch (err) {
        console.error("Error verificando la viabilidad del email", err);
        return Promise.reject("Error verificando la viabilidad del email");
      }
    }),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password requerida")
    .isString()
    .withMessage("Password debe ser un string")
    .isLength({ min: 8 })
    .withMessage("La password debe contener al menos 8 caracteres")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]+$/)
    .withMessage(
      "La password debe llevar al menos una minúscula, mayúscula y un número"
    ),
  body("role")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Role requerido")
    .isString()
    .withMessage("El role debe ser un string")
    .isIn(["secretary", "administrator"])
    .withMessage(
      'El role solo acepta los valores "secretary" o "administrator"'
    ),
  body("profile.employee_number")
    .trim()
    .notEmpty()
    .withMessage("Employee number requerido")
    .custom(async (value) => {
      try {
        const employee_numberExisting = await UserModel.findOne({
          "profile.employe_number": value,
        });

        if (employee_numberExisting) {
          return Promise.reject("Ese employee_number ya está en uso");
        }
      } catch (err) {
        console.error(
          "Error verificando la viabilidad del employee_number",
          err
        );
        return Promise.reject(
          "Error verificando la viabilidad del employee_number"
        );
      }
    }),
  body("profile.first_name")
    .trim()
    .notEmpty()
    .withMessage("First_name requerido")
    .isString()
    .withMessage("First_name debe ser un string")
    .isLength({ min: 2, max: 50 })
    .withMessage("El first_name debe tener entre 2 y 50 caracteres")
    .matches(/^[a-zA-Z]+$/)
    .withMessage("El first_name debe contener solo letras"),
  body("profile.last_name")
    .trim()
    .notEmpty()
    .withMessage("Last_name requerido")
    .isString()
    .withMessage("Last_name debe ser un string")
    .isLength({ min: 2, max: 50 })
    .withMessage("El last_name debe tener entre 2 y 50 caracteres")
    .matches(/^[a-zA-Z]+$/)
    .withMessage("El last_name debe contener solo letras"),
  body("profile.phone")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Phone requerido")
    .isMobilePhone()
    .withMessage("Formato de mobile phone inválido"),
];

export const loginValidation = [
  // TODO: completar las validaciones para el login
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email requerido")
    .isEmail()
    .withMessage("Formato de email inválido"),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password requerida")
    .isString()
    .withMessage("La password debe ser un string")
    .isLength({ min: 8 })
    .withMessage("La passwrod debe contener al menos 8 caracteres"),
];

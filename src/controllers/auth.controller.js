import { comparePassword, hashPassword } from "../helpers/bcrypt.helper.js";
import { signToken } from "../helpers/jwt.helper.js";
import { UserModel } from "../models/mongoose/user.model.js";
import { matchedData } from "express-validator";

export const register = async (req, res) => {
  try {
    const validatedData = matchedData(req);
    // TODO: crear usuario con password hasheada y profile embebido

    const hashedPassword = await hashPassword(validatedData.password);

    const user = await UserModel.create({
      username: validatedData.username,
      email: validatedData.email,
      password: hashedPassword,
      role: validatedData.role,
      profile: validatedData.profile,
    });

    return res.status(201).json({ msg: "Usuario registrado correctamente" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const login = async (req, res) => {
  const { password } = req.body;
  try {
    const validatedData = matchedData(req);
    // TODO: buscar user, validar password, firmar JWT y setear cookie httpOnly
    const user = await UserModel.findOne({ email: validatedData.email });

    if (!user) {
      return res.status(404).json({
        ok: false,
        msg: "Usuario o contraseña incorrecta",
      });
    }

    const validPassword = await comparePassword(password, user.password);

    if (!validPassword) {
      return res.status(404).json({
        ok: false,
        msg: "Usuario o contraseña incorrecta",
      });
    }

    const token = signToken({
      id: user._id,
      username: user.username,
      email: user.email,
      password: user.password,
      role: user.role,
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60,
    });

    return res.status(200).json({ msg: "Usuario logueado correctamente" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const getProfile = async (req, res) => {
  try {
    // TODO: devolver profile del user logueado actualmente
    const userLogged = req.user;

    const profile = await UserModel.findOne({ _id: userLogged.id }).select(
      "profile"
    );
    return res.status(200).json({ data: profile });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const logout = async (_req, res) => {
  res.clearCookie("token");
  return res.status(204).json({ msg: "Sesión cerrada correctamente" });
};

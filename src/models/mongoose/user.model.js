import { model, Schema } from "mongoose";
import { AssetModel } from "./asset.model.js";

// TODO: completar relacion embebida y configurar el virtuals para el populate inverso con assets

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 20,
    },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["secretary", "administrator"],
      default: "secretary",
    },
    deletedAt: { type: Date, default: null },
    profile: {
      employee_number: {
        type: String,
        unique: true,
        required: true,
      },
      first_name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50,
      },
      last_name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50,
      },
      phone: {
        type: String,
        required: false,
      },
    },
  },
  { timestamps: true }
);

UserSchema.post("findByIdAndUpdate", async function (doc) {
  if (!doc) return;

  if (doc.deletedAt !== null) {
    try {
      await AssetModel.deleteMany({ responsible: doc._id });
    } catch (err) {
      console.error("Error eliminando los activos del usuario", err);
    }
  }
});

UserSchema.virtual("assets", {
  ref: "Asset",
  localField: "_id",
  foreignField: "responsible",
  justOne: false,
});

export const UserModel = model("User", UserSchema);

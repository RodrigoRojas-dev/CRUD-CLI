import mongoose, { Schema, Document, model } from "mongoose";

interface IUser {
  _id: string,
  name: string,
  email: string,
  password: string
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}, {
  versionKey: false
})

const User = model<IUser>("User", userSchema)

export { User };
export type { IUser };
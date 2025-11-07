import mongoose, { Schema, model } from "mongoose"

const bookSchema = new Schema({
  title: { type: String, required: true, trim: true },
  pages: { type: Number, default: 0 },
})

export default model('Book', bookSchema)
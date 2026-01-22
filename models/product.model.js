const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please enter product title"]
    },

    price: {
      type: Number,
      required: [true, "Please enter product price"],
      default: 0
    },

    description: {
      type: String,
      required: [true, "Please enter product description"]
    },

    category: {
      type: String,
      required: [true, "Please enter product category"]
    },

    image: {
      type: String,
      required: true
    },

    rating: {
      rate: {
        type: Number,
        default: 4
      },
      count: {
        type: Number,
        default: 50
      }
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;

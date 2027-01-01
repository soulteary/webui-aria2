const path = require("path");
const webpack = require("webpack");

const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");

const BUILD_DIR = path.join(__dirname, "public");
const APP_DIR = path.join(__dirname, "src", "js");

const config = {
  entry: {
    app: APP_DIR + "/app.js"
  },
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"]
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader"]
      },
      {
        test: /\.svg$/,
        type: "asset/resource",
        generator: { filename: "flags/[name][ext]" }
      }
    ]
  },
  output: {
    clean: true,
    path: BUILD_DIR,
    filename: "[name].js"
  },
  plugins: [
    new webpack.ProvidePlugin({
      "window.jQuery": "jquery",
      jQuery: "jquery",
      $: "jquery"
    }),
    new HtmlWebpackPlugin({
      template: "src/index-template.html",
      inject: "head"
    }),
    new MiniCssExtractPlugin({
      filename: "[name].css"
    })
  ],
  optimization: {
    splitChunks: {
      cacheGroups: {
        commons: { test: /[\\/]node_modules[\\/]/, name: "vendor", chunks: "all" }
      }
    }
  },
  resolve: {
    modules: [
      path.resolve("./"),
      path.resolve("./node_modules"),
      path.resolve("./src/js"),
      path.resolve("./src/scss")
    ]
  }
};

module.exports = config;

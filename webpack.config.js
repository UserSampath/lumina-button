const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");
module.exports = {
  entry: "./src/App.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "index.js",
    library: {
      name: "LuminaButton",
      type: "umd", // supports CommonJS, AMD, and ESM
    },
    clean: true, // clears old build files
  },
  externals: {
    react: "react",
    "react-dom": "react-dom",
  },
  module: {
    rules: [
      {
         test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-react"],
          },
        },
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  
   resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx"], // Added TypeScript extensions
  },
  plugins: [
    new CopyWebpackPlugin({
      patterns: [
        { 
          from: "src/types/lumina-button.d.ts", 
          to: "types/lumina-button.d.ts" 
        },
      ],
    }),
  ],
};

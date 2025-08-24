module.exports = {
  root: true,
  extends: ["@react-native-community", "plugin:import/recommended"],
  plugins: ["import"],
  rules: {
    "import/order": [
      "error",
      {
        groups: [["builtin", "external"], ["internal"], ["parent", "sibling", "index"]],
        "newlines-between": "always",
        alphabetize: { order: "asc", caseInsensitive: true }
      }
    ]
  }
};
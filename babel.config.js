module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      "react-native-worklets/plugin", // ✅ novo plugin (não use 'react-native-reanimated/plugin')
      "expo-router/babel"
    ],
  };
};

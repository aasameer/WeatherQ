module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Reanimated 4 moved its babel transform here
    plugins: ['react-native-worklets/plugin'],
  };
};

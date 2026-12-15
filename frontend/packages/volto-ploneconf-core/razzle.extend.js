// Volto 18.36 registers SCSS as an object. Light Theme 7.0.0-beta.2
// only replaces the string 'scss', leaving both loaders active.
const plugins = (plugins) => {
  const themeScss = plugins.find(
    (plugin) => plugin.name === 'scss' && plugin.options,
  );
  return themeScss
    ? plugins.filter((plugin) => plugin.name !== 'scss' || plugin === themeScss)
    : plugins;
};

module.exports = { plugins, modify: (config) => config };

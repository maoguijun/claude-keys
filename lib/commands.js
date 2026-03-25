const { readConfig, writeConfig } = require('./config');
const { setEnv } = require('./env');

function add(options) {
  const config = readConfig();
  config.configs[options.name] = {
    url: options.url,
    key: options.key
  };
  writeConfig(config);
  console.log(`✓ Added config: ${options.name}`);
}

function list() {
  const config = readConfig();
  const names = Object.keys(config.configs);
  if (names.length === 0) {
    console.log('No configs found');
    return;
  }
  names.forEach(name => {
    const active = name === config.active ? ' (active)' : '';
    console.log(`${name}${active}`);
  });
}

function use(name) {
  const config = readConfig();
  if (!config.configs[name]) {
    console.error(`Config "${name}" not found`);
    process.exit(1);
  }
  config.active = name;
  writeConfig(config);
  setEnv(config.configs[name]);
  console.log(`✓ Using config: ${name}`);
}

function remove(name) {
  const config = readConfig();
  if (!config.configs[name]) {
    console.error(`Config "${name}" not found`);
    process.exit(1);
  }
  delete config.configs[name];
  if (config.active === name) config.active = null;
  writeConfig(config);
  console.log(`✓ Removed config: ${name}`);
}

function current() {
  const config = readConfig();
  if (!config.active) {
    console.log('No active config');
    return;
  }
  const cfg = config.configs[config.active];
  console.log(`Active: ${config.active}`);
  console.log(`URL: ${cfg.url}`);
  console.log(`Key: ${cfg.key.substring(0, 10)}...`);
}

module.exports = { add, list, use, remove, current };

const fs = require('fs');
const path = require('path');
const os = require('os');

const CLAUDE_DIR = path.join(os.homedir(), '.claude');
const SETTINGS_FILE = path.join(CLAUDE_DIR, 'settings.json');
const CLAUDE_CONFIG_FILE = path.join(CLAUDE_DIR, 'config.json');

function ensureClaudeDir() {
  if (!fs.existsSync(CLAUDE_DIR)) {
    fs.mkdirSync(CLAUDE_DIR, { recursive: true });
  }
}

function readJsonFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return {};
  }
}

function setEnv(config) {
  ensureClaudeDir();

  const settings = readJsonFile(SETTINGS_FILE);
  settings.env = {
    ...settings.env,
    ANTHROPIC_AUTH_TOKEN: config.key,
    ANTHROPIC_BASE_URL: config.url,
    CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: 1
  };
  if (!settings.permissions) {
    settings.permissions = { allow: [], deny: [] };
  }
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2) + '\n');

  const claudeConfig = readJsonFile(CLAUDE_CONFIG_FILE);
  claudeConfig.primaryApiKey = config.key;
  fs.writeFileSync(CLAUDE_CONFIG_FILE, JSON.stringify(claudeConfig, null, 2) + '\n');

  console.log(`\n✓ Updated ${SETTINGS_FILE}`);
  console.log(`✓ Updated ${CLAUDE_CONFIG_FILE}`);
}

module.exports = { setEnv };

# ckey

CLI tool to manage Claude API keys and base URLs across different environments.

## Installation

```bash
npm install -g ckey
```

## Usage

### Add a new config
```bash
ckey add -n myconfig -u https://api.anthropic.com -k sk-ant-xxx
```

### List all configs
```bash
ckey list
```

### Use a config (sets environment variables)
```bash
ckey use myconfig
```

### Show current active config
```bash
ckey current
```

### Remove a config
```bash
ckey remove myconfig
```

## How it works

- Configs are stored in `~/.ckey/config.json`
- When you use a config, it automatically updates your shell config file (.zshrc, .bashrc, or .profile)
- Sets `ANTHROPIC_BASE_URL` and `ANTHROPIC_AUTH_TOKEN` environment variables
- Compatible with Windows, macOS, and Linux

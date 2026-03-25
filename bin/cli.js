#!/usr/bin/env node
const { program } = require('commander');
const { add, list, use, remove, current } = require('../lib/commands');

program
  .name('ckey')
  .description('Manage Claude API keys and base URLs')
  .version('1.0.0');

program
  .command('add')
  .description('Add a new config')
  .requiredOption('-n, --name <name>', 'Config name')
  .requiredOption('-u, --url <url>', 'Base URL')
  .requiredOption('-k, --key <key>', 'API key')
  .action(add);

program
  .command('list')
  .description('List all configs')
  .action(list);

program
  .command('use <name>')
  .description('Set active config')
  .action(use);

program
  .command('remove <name>')
  .description('Remove a config')
  .action(remove);

program
  .command('current')
  .description('Show current active config')
  .action(current);

program.parse();

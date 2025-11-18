import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import https from 'https';
import { Command } from "commander";

function handleError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(chalk.red(`[error] ${message}`));
  process.exitCode = 1;
}

export function registerCommands(cli: Command, options: { prefix: string; plugin: string }) {

  cli
    .command(`anx tools ${options.prefix} json-format <file>`)
    .description("Format JSON files for readability.")
    .action((file: string) => {
      try {
        if (!fs.existsSync(file)) {
          throw new Error(`File does not exist: ${file}`);
        }
        const content = fs.readFileSync(file, 'utf-8');
        const parsed = JSON.parse(content);
        const formatted = JSON.stringify(parsed, null, 2);
        fs.writeFileSync(file, formatted, 'utf-8');
        console.log(chalk.green(`Formatted JSON in: ${file}`));
      } catch (error) {
        handleError(error);
      }
    });

  cli
    .command(`anx tools ${options.prefix} json-validate <file>`)
    .description("Validate JSON structure and schema hints.")
    .action((file: string) => {
      try {
        if (!fs.existsSync(file)) {
          throw new Error(`File does not exist: ${file}`);
        }
        const content = fs.readFileSync(file, 'utf-8');
        JSON.parse(content);
        console.log(chalk.green(`JSON is valid: ${file}`));
      } catch (error) {
        if (error instanceof SyntaxError) {
          console.error(chalk.red(`Invalid JSON in ${file}: ${error.message}`));
        } else {
          handleError(error);
        }
      }
    });

  cli
    .command(`anx tools ${options.prefix} http-debug <url>`)
    .description("Perform a simple HTTP debug request.")
    .action((url: string) => {
      try {
        https.get(url, (res) => {
          console.log(chalk.bold(`Status: ${res.statusCode}`));
          console.log(chalk.bold('Headers:'));
          console.log(res.headers);
          let data = '';
          res.on('data', (chunk) => {
            data += chunk;
          });
          res.on('end', () => {
            console.log(chalk.bold('Body:'));
            console.log(data);
          });
        }).on('error', (error) => {
          handleError(error);
        });
      } catch (error) {
        handleError(error);
      }
    });

}

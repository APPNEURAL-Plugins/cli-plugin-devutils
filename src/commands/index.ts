import { Command } from "commander";

export function registerCommands(cli: Command, options: { prefix: string; plugin: string }) {

  cli
    .command(`anx tools ${options.prefix} json-format <file>`)
    .description("Format JSON files for readability.")
    .action((...args: unknown[]) => {
      console.log("Would run JSON formatting with args:", args);
    });

  cli
    .command(`anx tools ${options.prefix} json-validate <file>`)
    .description("Validate JSON structure and schema hints.")
    .action((...args: unknown[]) => {
      console.log("Would run JSON validation with args:", args);
    });

  cli
    .command(`anx tools ${options.prefix} http-debug <url>`)
    .description("Perform a simple HTTP debug request.")
    .action((...args: unknown[]) => {
      console.log("Would run HTTP debug with args:", args);
    });

}

import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
  name: "devutils",
  version: "0.1.0",
  install(cli: Command) {
    let toolsCmd = cli.commands.find((cmd: Command) => cmd.name() === "tools");
    if (!toolsCmd) {
      toolsCmd = cli.command("tools");
    }
    let devutilsCmd = toolsCmd.commands.find((cmd: Command) => cmd.name() === "devutils");
    if (!devutilsCmd) {
      devutilsCmd = toolsCmd.command("devutils");
    }
    registerCommands(devutilsCmd, { prefix: "", plugin: "devutils" });
  },
};

export default plugin;
import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

export default {
  name: "devutils",
  version: "0.1.0",
  install(cli: Command) {
    registerCommands(cli, { prefix: "devutils", plugin: "devutils" });
  },
};

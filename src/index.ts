import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

export default {
  name: "devutils",
  version: "0.1.0",
  install(cli: Command) {
    registerCommands(cli, { prefix: "devutils", plugin: "devutils" });
  },
};

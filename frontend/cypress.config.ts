import { defineConfig } from "cypress";
import codeCoverageTask from "@cypress/code-coverage/task";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      codeCoverageTask(on, config);
      return config;
    },
  },
  
// forteller systemet hvordan koden skal leses
  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    }
  }

});



import { app } from "./app";
import { initDB } from "./config/db";
import { envConfig } from "./config/env";

const startServer = async () => {
  try {
    await initDB();

    app.listen(envConfig.port, () => {
      console.log(`Event Hive server is running on the port ${envConfig.port}`);
    });
  } catch (error) {
    console.error("Failed to run server", error);
  }
};

startServer();

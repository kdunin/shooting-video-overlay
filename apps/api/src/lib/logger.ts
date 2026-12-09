import { logger } from "@kdunin/logger";

export class Logger {
  log(message: string) {
    logger.info(message);
  }
  error(message: string) {
    logger.error(message);
  }
}

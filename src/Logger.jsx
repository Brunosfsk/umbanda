const debug = import.meta.env.PROD ? 1 : 4;

export class Logger {
  level = 1;
  constructor(level) {
    if (level) this.level = level;
  }
  debug(...args) {
    if (this.level <= 4) console.log.call(console, ...args);
  }
  info(...args) {
    if (this.level <= 3) console.log.call(console, ...args);
  }
  warn(...args) {
    if (this.level <= 2) console.log.call(console, ...args);
  }
  error(...args) {
    if (this.level <= 1) console.log.call(console, ...args);
  }
}

const logger = new Logger(debug);
export default logger;

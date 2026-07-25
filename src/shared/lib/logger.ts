const isDev = import.meta.env.DEV; // vite provide in develoment - true and in prod - false

export const logger = {
  log: (...args: unknown[]) => { // rest operatore collect all arguments in a array with unknow type
    if (!isDev) return;
    console.log("[LOG]", ...args);
  },

  warn: (...args: unknown[]) => {
    if (!isDev) return;
    console.warn("[WARN]", ...args);
  },

  error: (...args: unknown[]) => {
    console.error("[ERROR]", ...args);
  },
};

/// "A logger is a single place that handles all logging.
//  Instead of using console.log() everywhere, we use logger.log(). - logger.log(user);
// This makes it easy to disable logs in production, 
// keep logs consistent, and later connect tools like Sentry without changing every file."
// error: (error) => {
//   console.error(error);
//   Sentry.captureException(error);
// }

// use in component
// logger.log();
// logger.warn();
// logger.error();
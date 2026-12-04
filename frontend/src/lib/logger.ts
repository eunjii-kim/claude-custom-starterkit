import pino from "pino";

/** 앱 전역에서 console.log 대신 사용하는 구조화 로거 */
export const logger = pino({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
});

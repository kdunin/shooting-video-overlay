import { beforeEach, describe, expect, it, mock } from "bun:test";

const info = mock(() => {});
const warn = mock(() => {});
const error = mock(() => {});
const debug = mock(() => {});

mock.module("@kdunin/logger", () => ({
  logger: { info, warn, error, debug },
}));

const { Logger } = await import("./logger");

describe("Logger helper", () => {
  beforeEach(() => {
    info.mockClear();
    error.mockClear();
  });

  it("log() emits the plain message via logger.info", () => {
    new Logger().log("server started");
    expect(info).toHaveBeenCalledTimes(1);
    expect(info.mock.calls[0]?.[0]).toBe("server started");
    expect(error).not.toHaveBeenCalled();
  });

  it("error() emits the plain message via logger.error", () => {
    new Logger().error("boom");
    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0]?.[0]).toBe("boom");
    expect(info).not.toHaveBeenCalled();
  });
});

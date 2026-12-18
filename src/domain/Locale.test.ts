import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  isSupportedLocale,
  resolveLocale,
} from "./Locale";

describe("Locale domain", () => {
  it("validates supported locales", () => {
    expect(isSupportedLocale("en")).toBe(true);
    expect(isSupportedLocale("es")).toBe(true);
    expect(isSupportedLocale("fr")).toBe(false);
    expect(isSupportedLocale(null)).toBe(false);
    expect(isSupportedLocale(undefined)).toBe(false);
  });

  it("prioritizes a valid stored manual override over browser languages", () => {
    expect(resolveLocale(["es-AR", "es"], "en")).toBe("en");
    expect(resolveLocale(["en-US", "en"], "es")).toBe("es");
  });

  it("ignores invalid stored values and falls back to browser languages", () => {
    expect(resolveLocale(["es-AR", "en-US"], "pt")).toBe("es");
    expect(resolveLocale(["en-GB"], "")).toBe("en");
  });

  it("detects Spanish from regional language tags", () => {
    expect(resolveLocale(["es"])).toBe("es");
    expect(resolveLocale(["es-AR"])).toBe("es");
    expect(resolveLocale(["es-ES"])).toBe("es");
    expect(resolveLocale(["es-419"])).toBe("es");
  });

  it("respects browser preference ordering when both supported locales are listed", () => {
    expect(resolveLocale(["fr-FR", "es-AR", "en-US"])).toBe("es");
    expect(resolveLocale(["fr-FR", "en-US", "es-AR"])).toBe("en");
  });

  it("falls back to default locale when no supported language matches", () => {
    expect(resolveLocale(["fr-FR", "de-DE"])).toBe(DEFAULT_LOCALE);
    expect(resolveLocale([])).toBe(DEFAULT_LOCALE);
  });
});

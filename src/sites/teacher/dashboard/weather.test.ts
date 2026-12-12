import assert from "node:assert/strict";
import test from "node:test";
import { describeWeather, parseOpenMeteo } from "./weather.ts";

test("WMO codes map to label and day/night icon", () => {
  assert.deepEqual(describeWeather(0, true), { label: "Trời quang", icon: "sun" });
  assert.deepEqual(describeWeather(0, false), { label: "Trời quang", icon: "moon" });
  assert.equal(describeWeather(2, false).icon, "cloud-moon");
  assert.equal(describeWeather(48, true).icon, "fog");
  assert.equal(describeWeather(81, true).icon, "rain");
  assert.equal(describeWeather(96, true).icon, "storm");
  assert.equal(describeWeather(1234, true).icon, "cloud");
});

test("parseOpenMeteo rounds and rejects bad payloads", () => {
  assert.deepEqual(parseOpenMeteo({ current: { temperature_2m: 31.6, weather_code: 3, is_day: 1 } }), {
    tempC: 32,
    code: 3,
    isDay: true,
  });
  assert.equal(parseOpenMeteo({ current: { temperature_2m: "hot", weather_code: 3 } }), null);
  assert.equal(parseOpenMeteo(null), null);
  assert.equal(parseOpenMeteo({}), null);
});

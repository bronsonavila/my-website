// Where the sun and moon stand over Honolulu at a given instant.
// Low-precision series from the Astronomical Almanac: the sun is good to about 0.01°,
// the moon to about 0.3°, which is far finer than anything the hero can show.

const LATITUDE = 21.3069
const LONGITUDE = -157.8583
const RAD = Math.PI / 180
const J2000_MS = Date.UTC(2000, 0, 1, 12)
const DAY_MS = 86_400_000

export type Body = {
  altitude: number // degrees above the horizon; negative when below
  azimuth: number // degrees clockwise from north
}

export type HonoluluSky = {
  sun: Body
  moon: Body & { fraction: number } // lit fraction of the disc, 0 to 1
}

const sin = (degrees: number) => Math.sin(degrees * RAD)
const cos = (degrees: number) => Math.cos(degrees * RAD)

function horizontal(rightAscension: number, declination: number, days: number): Body {
  const siderealTime = 280.46061837 + 360.98564736629 * days + LONGITUDE
  const hourAngle = siderealTime - rightAscension
  const altitude = Math.asin(sin(LATITUDE) * sin(declination) + cos(LATITUDE) * cos(declination) * cos(hourAngle)) / RAD
  const azimuth =
    Math.atan2(sin(hourAngle), cos(hourAngle) * sin(LATITUDE) - Math.tan(declination * RAD) * cos(LATITUDE)) / RAD + 180

  return { altitude, azimuth: ((azimuth % 360) + 360) % 360 }
}

function equatorial(longitude: number, latitude: number, obliquity: number) {
  return {
    declination: Math.asin(sin(latitude) * cos(obliquity) + cos(latitude) * sin(obliquity) * sin(longitude)) / RAD,
    rightAscension:
      Math.atan2(sin(longitude) * cos(obliquity) - Math.tan(latitude * RAD) * sin(obliquity), cos(longitude)) / RAD
  }
}

export function honoluluSky(date: Date): HonoluluSky {
  const days = (date.getTime() - J2000_MS) / DAY_MS
  const centuries = days / 36525
  const obliquity = 23.439 - 0.0000004 * days

  const anomaly = 357.528 + 0.9856003 * days
  const sunLongitude = 280.46 + 0.9856474 * days + 1.915 * sin(anomaly) + 0.02 * sin(2 * anomaly)
  const sunPosition = equatorial(sunLongitude, 0, obliquity)
  const sun = horizontal(sunPosition.rightAscension, sunPosition.declination, days)

  const moonLongitude =
    218.32 +
    481267.881 * centuries +
    6.29 * sin(135.0 + 477198.87 * centuries) -
    1.27 * sin(259.3 - 413335.36 * centuries) +
    0.66 * sin(235.7 + 890534.22 * centuries) +
    0.21 * sin(269.9 + 954397.74 * centuries) -
    0.19 * sin(357.5 + 35999.05 * centuries) -
    0.11 * sin(186.5 + 966404.03 * centuries)
  const moonLatitude =
    5.13 * sin(93.3 + 483202.02 * centuries) +
    0.28 * sin(228.2 + 960400.89 * centuries) -
    0.28 * sin(318.3 + 6003.15 * centuries) -
    0.17 * sin(217.6 - 407332.21 * centuries)
  const moonPosition = equatorial(moonLongitude, moonLatitude, obliquity)
  const moon = horizontal(moonPosition.rightAscension, moonPosition.declination, days)

  // The moon is close enough that an observer on the surface sees it lower than the centre of the earth would.
  moon.altitude -= 0.95 * cos(moon.altitude)

  const elongation = cos(moonLatitude) * cos(moonLongitude - sunLongitude)

  return { sun, moon: { ...moon, fraction: (1 - elongation) / 2 } }
}

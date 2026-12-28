#!/usr/bin/env python3
"""Works out the numbers behind the satellites and the race in the sky view.

Run it with:  python3 orbits.py
It prints the ORBITS line that index.html uses. It needs nothing but Python.
"""
import json
import math

MU = 398600.4418          # how hard the Earth pulls, in km^3 / s^2
EARTH = 6371.0            # radius of the Earth in km
DAY = 86164.1 / 60        # one full turn of the Earth, in minutes
LIGHT = 299792.458        # speed of light in empty space, km / s
GLASS = LIGHT / 1.468     # light is slower inside a glass fiber
TRIP = 5570.0             # New York to London along the ground, in km

HEIGHTS = {"low": 550.0, "middle": 20200.0, "high": 35786.0}


def lap(height):
    """Minutes for one lap around the Earth (Kepler's third law)."""
    return 2 * math.pi * math.sqrt((EARTH + height) ** 3 / MU) / 60


def drift(height):
    """Laps per minute as seen from the turning ground. Zero means it hangs still."""
    return 1 / lap(height) - 1 / DAY


def low_trip(height):
    """Up, along from satellite to satellite by laser, and down again (km)."""
    return 2 * height + TRIP * (EARTH + height) / EARTH


def high_trip(height):
    """Up to one satellite hanging over the middle of the trip, and down (km)."""
    half = TRIP / EARTH / 2
    r = EARTH + height
    return 2 * math.sqrt(EARTH ** 2 + r ** 2 - 2 * EARTH * r * math.cos(half))


def orbits():
    low = drift(HEIGHTS["low"])
    out = {}
    for name, height in HEIGHTS.items():
        pace = drift(height) / low
        out[name] = {"km": round(height), "lap": round(lap(height)), "pace": round(pace, 3) + 0.0}
    # there and back again, in thousandths of a second, with no waiting anywhere
    out["race"] = {
        "cable": round(2 * TRIP / GLASS * 1000),
        "low": round(2 * low_trip(HEIGHTS["low"]) / LIGHT * 1000),
        "high": round(2 * high_trip(HEIGHTS["high"]) / LIGHT * 1000),
    }
    return out


if __name__ == "__main__":
    print("const ORBITS = " + json.dumps(orbits()) + ";")

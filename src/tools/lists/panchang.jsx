"use client";

import { PanchangToday } from "../panchang/panchang-tools.jsx";

/** Today's panchang, opened on one city (/panchang-in-mumbai). */
export const PanchangCity = ({ p }) => <PanchangToday id="today-panchang" city={p.place} />;

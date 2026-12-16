"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import "d3-transition";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import flightsData from "./flights.json";

type Airport = { name: string; city: string; country: string; lat: number; lon: number };
type Trip = {
  id: string;
  label: string;
  flights: number;
  miles: number;
  start?: string;
  end?: string;
  era?: string;
  first?: number;
  last?: number;
  el?: HTMLDivElement;
};
type Flight = {
  seq: number;
  trip: string;
  from: string;
  to: string;
  via?: string[];
  miles: number;
};
type Meta = { total_flights: number };
type Data = {
  airports: Record<string, Airport>;
  trips: Trip[];
  flights: Flight[];
  meta: Meta;
};

const WORLD_ATLAS = "https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function FlightMap() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const $ = (id: string) => root.querySelector(`#${id}`) as HTMLElement;
    const fmt = d3.format(",");
    const data = flightsData as unknown as Data;
    const { airports, trips, flights, meta } = data;

    const tripById: Record<string, Trip> = Object.fromEntries(trips.map((t) => [t.id, t]));
    let k = 0;
    trips.forEach((t) => {
      t.first = k + 1;
      k += t.flights;
      t.last = k;
    });

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    (async () => {
      const world = (await fetch(WORLD_ATLAS).then((r) => r.json())) as Topology;
      if (cancelled) return;

      const W = 960;
      const proj = d3
        .geoNaturalEarth1()
        .rotate([-30, 0])
        .fitWidth(W, { type: "Sphere" });
      const [, yBottom] = proj([-30, -55]) as [number, number];
      const H = Math.round(yBottom);
      const path = d3.geoPath(proj);
      const svg = d3.select(root.querySelector("#fm-svg") as SVGSVGElement).attr("viewBox", `0 0 ${W} ${H}`);
      svg.selectAll("*").remove();
      const gWorld = svg.append("g").attr("class", "fm-world");
      gWorld
        .append("path")
        .attr("class", "fm-land")
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .attr("d", path(feature(world, world.objects.land as any) as any) ?? "");

      let playing = false;
      const ll = (c: string): [number, number] => [airports[c].lon, airports[c].lat];
      const geom = (f: Flight) => ({
        type: "LineString" as const,
        coordinates: [f.from, ...(f.via || []), f.to].map(ll),
      });

      const gArcs = gWorld.append("g");
      const arcs = gArcs
        .selectAll<SVGPathElement, Flight>("path.fm-arc")
        .data(flights)
        .join("path")
        .attr("class", "fm-arc")
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .attr("d", (f) => path(geom(f) as any) ?? "");
      const hits = gWorld
        .append("g")
        .selectAll<SVGPathElement, Flight>("path.fm-hit")
        .data(flights)
        .join("path")
        .attr("class", "fm-hit")
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .attr("d", (f) => path(geom(f) as any) ?? "");

      const gAp = gWorld.append("g");
      const plane = gWorld
        .append("text")
        .attr("class", "fm-plane")
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "central")
        .attr("font-size", 18)
        .text("✈")
        .style("display", "none");
      const codes = Object.keys(airports);
      const apDots = gAp
        .selectAll<SVGCircleElement, string>("circle")
        .data(codes)
        .join("circle")
        .attr("class", "fm-ap")
        .attr("r", 3)
        .attr("transform", (c) => `translate(${proj(ll(c))})`);
      const apLabels = gAp
        .selectAll<SVGTextElement, string>("text")
        .data(codes)
        .join("text")
        .attr("class", "fm-ap-label")
        .attr("transform", (c) => {
          const [x, y] = proj(ll(c)) as [number, number];
          return `translate(${x + 5},${y - 4})`;
        })
        .text((c) => c);

      const tip = $("fm-tip") as HTMLElement;
      const wrap = root.querySelector(".fm-map-wrap") as HTMLElement;
      const place = (c: string) => `${airports[c].city}, ${airports[c].country}`;

      hits
        .on("mousemove", (ev, f) => {
          const t = tripById[f.trip];
          tip.innerHTML = `<b>${[f.from, ...(f.via || []), f.to].join(" → ")}</b> · ${fmt(f.miles)} mi<br>
            <span class="fm-muted">${place(f.from)} to ${place(f.to)}</span><br>
            <span class="fm-muted">Flight ${f.seq} · ${t.label}${t.start ? " · " + whenText(t) : ""}</span>`;
          tip.style.display = "block";
          const r = wrap.getBoundingClientRect();
          let x = ev.clientX - r.left + 14;
          const y = ev.clientY - r.top + 14;
          if (x + tip.offsetWidth > r.width) x = ev.clientX - r.left - tip.offsetWidth - 14;
          tip.style.left = x + "px";
          tip.style.top = y + "px";
          arcs.classed("fm-hover", (d) => d === f);
        })
        .on("mouseleave", () => {
          tip.style.display = "none";
          arcs.classed("fm-hover", false);
        });

      let currentZoomKey: string | null = null;
      let currentK = 1;
      const applyZoom = (k: number, tx: number, ty: number, dur: number) => {
        currentK = k;
        gWorld
          .transition()
          .duration(dur)
          .ease(d3.easeCubicInOut)
          .attr("transform", `translate(${tx},${ty}) scale(${k})`);
        apDots.transition().duration(dur).attr("r", 3 / k);
        apLabels.transition().duration(dur).attr("font-size", 7 / k);
        plane.transition().duration(dur).attr("font-size", 18 / k);
      };
      const zoomToExtent = (
        x0: number,
        y0: number,
        x1: number,
        y1: number,
        pad: number,
        cap: number,
        dur: number,
      ) => {
        const w = x1 - x0 + pad * 2;
        const h = y1 - y0 + pad * 2;
        const k = Math.min(Math.min(W / w, H / h), cap);
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2;
        applyZoom(k, W / 2 - cx * k, H / 2 - cy * k, dur);
      };
      const zoomToFlight = (f: Flight, dur = 600) => {
        const key = "f:" + f.seq;
        if (currentZoomKey === key) return;
        currentZoomKey = key;
        const pts = [f.from, ...(f.via || []), f.to].map(
          (c) => proj(ll(c)) as [number, number],
        );
        const xs = pts.map((p) => p[0]);
        const ys = pts.map((p) => p[1]);
        zoomToExtent(
          Math.min(...xs),
          Math.min(...ys),
          Math.max(...xs),
          Math.max(...ys),
          20,
          24,
          dur,
        );
      };
      const zoomToTripCluster = (t: Trip, dur = 700) => {
        const key = "t:" + t.id;
        if (currentZoomKey === key) return;
        currentZoomKey = key;
        // Collect unique airports for the trip.
        const codes = new Set<string>();
        flights
          .filter((f) => f.trip === t.id)
          .forEach((f) =>
            [f.from, ...(f.via || []), f.to].forEach((c) => codes.add(c)),
          );
        const pts = Array.from(codes).map(
          (c) => proj(ll(c)) as [number, number],
        );
        // Keep only airports whose nearest neighbor is tight (≤ 2x median
        // nearest-neighbor distance). That drops a BOS home-base from a
        // Honduras cluster and keeps SAP/LCE/RTB; same for SE Asia.
        let keep = pts;
        if (pts.length >= 4) {
          const nearest = pts.map((p) => {
            let m = Infinity;
            for (const q of pts) {
              if (q === p) continue;
              const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
              if (d < m) m = d;
            }
            return m;
          });
          const sorted = [...nearest].sort((a, b) => a - b);
          const median = sorted[Math.floor(sorted.length / 2)];
          const thr = median * 2.5;
          keep = pts.filter((_, i) => nearest[i] <= thr);
          if (keep.length < 2) keep = pts;
        }
        const xs = keep.map((p) => p[0]);
        const ys = keep.map((p) => p[1]);
        zoomToExtent(
          Math.min(...xs),
          Math.min(...ys),
          Math.max(...xs),
          Math.max(...ys),
          30,
          20,
          dur,
        );
      };
      const zoomToWorld = (dur = 700) => {
        if (currentZoomKey === null) return;
        currentZoomKey = null;
        applyZoom(1, 0, 0, dur);
      };

      function fmtDate(s: string) {
        const [y, m, d] = s.split("-");
        return d ? `${MONTHS[+m - 1]} ${+d}, ${y}` : m ? `${MONTHS[+m - 1]} ${y}` : y;
      }
      function whenText(t: Trip): string {
        if (t.start && t.end) return `${fmtDate(t.start)} – ${fmtDate(t.end)}`;
        if (t.start) return fmtDate(t.start);
        if (t.era === "pre-2015") return t.end ? `ended ${fmtDate(t.end)}` : "2001–2015";
        const i = trips.indexOf(t);
        const prev = trips[i - 1];
        const next = trips[i + 1];
        const prevYear = (prev?.end || prev?.start || "").slice(0, 4);
        const nextYear = (next?.start || "").slice(0, 4);
        return `between ${prevYear} and ${nextYear}`;
      }

      const strip = $("fm-strip");
      strip.innerHTML = "";
      trips.forEach((t) => {
        const s = document.createElement("div");
        s.className = "fm-seg";
        s.style.flexGrow = String(t.flights);
        s.title = `${t.label} (${t.flights} flights)`;
        s.onclick = () => set(t.last!, "trip");
        strip.appendChild(s);
        t.el = s;
      });

      const axis = $("fm-axis");
      axis.innerHTML = "";
      let lastLabel: string | null = null;
      let lastPct = -99;
      trips.forEach((t) => {
        const label = t.start ? t.start.slice(0, 4) : t.era === "pre-2015" ? "2001–15" : null;
        if (!label || label === lastLabel) return;
        lastLabel = label;
        const pct = ((t.first! - 1) / flights.length) * 100;
        if (pct - lastPct < 4) return;
        lastPct = pct;
        const sp = document.createElement("span");
        sp.style.left = pct + "%";
        sp.textContent = label;
        if (pct < 3) sp.style.transform = "none";
        axis.appendChild(sp);
      });

      const tb = root.querySelector("#fm-table tbody") as HTMLTableSectionElement;
      tb.innerHTML = "";
      flights.forEach((f) => {
        tb.insertAdjacentHTML(
          "beforeend",
          `<tr><td>${f.seq}</td><td>${[f.from, ...(f.via || []), f.to].join(" → ")}</td><td class="fm-n">${fmt(f.miles)}</td></tr>`,
        );
      });

      $("fm-sub").textContent = `${fmt(meta.total_flights)} flights since 2001. Hover a route for details; drag the timeline to replay them in order.`;

      const range = $("fm-range") as HTMLInputElement;
      range.max = String(flights.length);

      const allSeen = new Set<string>();
      flights.forEach((f) =>
        [f.from, ...(f.via || []), f.to].forEach((c) => allSeen.add(c)),
      );
      const totalMiles = flights.reduce((s, f) => s + f.miles, 0);
      const totalCountries = new Set(
        Array.from(allSeen).map((c) => airports[c].country),
      ).size;

      let overview = false;
      function showOverview() {
        overview = true;
        arcs.style("display", "none").classed("fm-current", false);
        hits.style("display", "none");
        apDots.style("display", (c) => (allSeen.has(c) ? null : "none"));
        apLabels.style("display", "none");
        zoomToWorld();
        $("fm-flights").textContent = fmt(flights.length);
        $("fm-miles").textContent = fmt(totalMiles);
        $("fm-trips").textContent = fmt(trips.length);
        $("fm-airports").textContent = fmt(allSeen.size);
        $("fm-countries").textContent = String(totalCountries);
        $("fm-flights-label").textContent = "Flights";
        $("fm-miles-label").textContent = "Miles";
        $("fm-trips-label").textContent = "Trips";
        $("fm-airports-label").textContent = "Airports";
        $("fm-countries-label").textContent = "Countries";
        $("fm-trip").textContent = "All destinations";
        $("fm-when").textContent = "2001 – present";
        trips.forEach((t) => {
          t.el?.classList.remove("fm-active");
          t.el?.classList.remove("fm-done");
        });
      }

      function set(n: number, zoomMode: "flight" | "trip" = "flight") {
        overview = false;
        n = Math.max(1, Math.min(flights.length, n));
        range.value = String(n);
        const cur = flights[n - 1];
        const trip = tripById[cur.trip];
        const showAll = n === flights.length;
        const onlyCurrent = playing && !showAll;
        arcs
          .style("display", (f) =>
            onlyCurrent ? (f.seq === n ? null : "none") : f.seq <= n ? null : "none",
          )
          .classed("fm-current", (f) => !showAll && f.seq === n);
        hits.style("display", (f) =>
          onlyCurrent ? (f.seq === n ? null : "none") : f.seq <= n ? null : "none",
        );
        gArcs.selectAll("path.fm-current").raise();

        const seen = new Set<string>();
        let miles = 0;
        flights.slice(0, n).forEach((f) => {
          miles += f.miles;
          [f.from, ...(f.via || []), f.to].forEach((c) => seen.add(c));
        });
        apDots.style("display", (c) => (seen.has(c) ? null : "none"));
        // Only label the current flight's endpoints — showing every trip
        // airport at once was unreadable for dense SE Asia/Honduras trips.
        const curCodes = new Set([cur.from, ...(cur.via || []), cur.to]);
        apLabels.style("display", (c) =>
          !showAll && curCodes.has(c) ? null : "none",
        );

        if (showAll) zoomToWorld();
        else if (zoomMode === "trip") zoomToTripCluster(trip);
        else zoomToFlight(cur);

        const tripCount = trips.indexOf(trip) + 1;
        const countryCount = new Set(Array.from(seen).map((c) => airports[c].country)).size;
        $("fm-flights").textContent = fmt(n);
        $("fm-miles").textContent = fmt(miles);
        $("fm-trips").textContent = fmt(tripCount);
        $("fm-airports").textContent = fmt(seen.size);
        $("fm-countries").textContent = String(countryCount);
        $("fm-flights-label").textContent = n === 1 ? "Flight" : "Flights";
        $("fm-miles-label").textContent = miles === 1 ? "Mile" : "Miles";
        $("fm-trips-label").textContent = tripCount === 1 ? "Trip" : "Trips";
        $("fm-airports-label").textContent = seen.size === 1 ? "Airport" : "Airports";
        $("fm-countries-label").textContent = countryCount === 1 ? "Country" : "Countries";
        $("fm-trip").textContent = showAll ? "All flights" : trip.label;
        $("fm-when").textContent = showAll ? "" : whenText(trip);
        trips.forEach((t) => {
          t.el?.classList.toggle("fm-active", !showAll && t === trip);
          t.el?.classList.toggle("fm-done", (t.last ?? 0) <= n);
        });
      }

      const playBtn = $("fm-play") as HTMLButtonElement;
      const FLIGHT_MS = 900;
      const ZOOM_MS = 500;
      const WORLD_HOLD_MS = 300;
      let rafId: number | null = null;
      let pendingTimeout: number | null = null;
      const clearPending = () => {
        if (pendingTimeout != null) {
          clearTimeout(pendingTimeout);
          pendingTimeout = null;
        }
      };
      const stopPlay = () => {
        playing = false;
        if (rafId != null) cancelAnimationFrame(rafId);
        rafId = null;
        clearPending();
        plane.style("display", "none");
        playBtn.textContent = "▸ Play";
        playBtn.setAttribute("aria-label", "Play animation");
      };
      const doAnimateFlight = (n: number, f: Flight) => {
        if (!playing) return;
        const arcNode = arcs.filter((d) => d === f).node() as SVGPathElement | null;
        if (!arcNode) {
          animateFlight(n + 1);
          return;
        }
        const total = arcNode.getTotalLength();
        plane.style("display", null).raise();
        const start = performance.now();
        const step = (now: number) => {
          if (!playing) return;
          const t = Math.min(1, (now - start) / FLIGHT_MS);
          const here = arcNode.getPointAtLength(t * total);
          const next = arcNode.getPointAtLength(Math.min(total, t * total + 1));
          const angle = (Math.atan2(next.y - here.y, next.x - here.x) * 180) / Math.PI;
          plane.attr("transform", `translate(${here.x},${here.y}) rotate(${angle})`);
          if (t < 1) rafId = requestAnimationFrame(step);
          else animateFlight(n + 1);
        };
        rafId = requestAnimationFrame(step);
      };
      const animateFlight = (n: number) => {
        if (!playing) return;
        if (n > flights.length) {
          // End of all flights — zoom out to world and stop.
          plane.style("display", "none");
          zoomToWorld(ZOOM_MS);
          pendingTimeout = window.setTimeout(() => {
            pendingTimeout = null;
            stopPlay();
          }, ZOOM_MS);
          return;
        }
        const f = flights[n - 1];
        const prev = n > 1 ? flights[n - 2] : null;
        const isTripBoundary = prev && prev.trip !== f.trip;
        if (isTripBoundary) {
          // Zoom out to world between trips, hold briefly, then dive into
          // the new trip before animating the first flight.
          plane.style("display", "none");
          zoomToWorld(ZOOM_MS);
          pendingTimeout = window.setTimeout(() => {
            pendingTimeout = null;
            if (!playing) return;
            set(n);
            pendingTimeout = window.setTimeout(() => {
              pendingTimeout = null;
              if (!playing) return;
              doAnimateFlight(n, f);
            }, ZOOM_MS);
          }, ZOOM_MS + WORLD_HOLD_MS);
          return;
        }
        set(n);
        doAnimateFlight(n, f);
      };
      const startPlay = () => {
        playing = true;
        playBtn.textContent = "❚❚ Pause";
        playBtn.setAttribute("aria-label", "Pause animation");
        const from =
          overview || +range.value >= flights.length ? 1 : +range.value + 1;
        if (overview) {
          // From overview, give the first trip a moment to zoom in.
          set(from);
          pendingTimeout = window.setTimeout(() => {
            pendingTimeout = null;
            if (!playing) return;
            doAnimateFlight(from, flights[from - 1]);
          }, ZOOM_MS);
          return;
        }
        animateFlight(from);
      };

      range.oninput = () => {
        stopPlay();
        set(+range.value);
      };
      const curTrip = () => tripById[flights[+range.value - 1].trip];
      ($("fm-prev") as HTMLButtonElement).onclick = () => {
        stopPlay();
        const i = trips.indexOf(curTrip());
        set(i > 0 ? trips[i - 1].last! : 1, "trip");
      };
      ($("fm-next") as HTMLButtonElement).onclick = () => {
        stopPlay();
        const t = curTrip();
        set(
          +range.value === t.last ? (trips[trips.indexOf(t) + 1] || t).last! : t.last!,
          "trip",
        );
      };
      ($("fm-all") as HTMLButtonElement).onclick = () => {
        stopPlay();
        set(flights.length);
      };
      playBtn.onclick = () => (playing ? stopPlay() : startPlay());

      showOverview();

      cleanup = stopPlay;
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="fm" id="flight-map">
      <p className="fm-sub" id="fm-sub">
        Loading…
      </p>

      <div className="fm-stats">
        <div className="fm-stat">
          <b id="fm-flights">–</b>
          <span id="fm-flights-label">Flights</span>
        </div>
        <div className="fm-stat">
          <b id="fm-miles">–</b>
          <span id="fm-miles-label">Miles</span>
        </div>
        <div className="fm-stat">
          <b id="fm-trips">–</b>
          <span id="fm-trips-label">Trips</span>
        </div>
        <div className="fm-stat">
          <b id="fm-airports">–</b>
          <span id="fm-airports-label">Airports</span>
        </div>
        <div className="fm-stat">
          <b id="fm-countries">–</b>
          <span id="fm-countries-label">Countries</span>
        </div>
      </div>

      <div className="fm-map-wrap">
        <svg className="fm-map" id="fm-svg" role="img" aria-label="World map of flight routes" />
        <div className="fm-tip" id="fm-tip" />
      </div>

      <div className="fm-now">
        <div>
          <span className="fm-trip-label" id="fm-trip" /> <span className="fm-when" id="fm-when" />
        </div>
        <div className="fm-controls">
          <button id="fm-play" aria-label="Play animation">
            ▸ Play
          </button>
          <button id="fm-prev" aria-label="Previous trip">
            ‹ Prev
          </button>
          <button id="fm-next" aria-label="Next trip">
            Next ›
          </button>
          <button id="fm-all">Show all</button>
        </div>
      </div>
      <input type="range" id="fm-range" min={1} defaultValue={1} aria-label="Show flights up to" />
      <div className="fm-strip" id="fm-strip" />
      <div className="fm-axis" id="fm-axis" />

      <details className="fm-details">
        <summary>View all flights as a list</summary>
        <table id="fm-table" className="fm-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Route</th>
              <th className="fm-n">Miles</th>
            </tr>
          </thead>
          <tbody />
        </table>
      </details>
    </div>
  );
}

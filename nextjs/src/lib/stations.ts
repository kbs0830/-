import fs from "fs";
import path from "path";

export interface Station {
  stationCode: string;
  stationName: string;
  stationEName: string;
  stationAddrTw: string;
  stationTel: string;
  haveBike: string;
}

let cache: Station[] | null = null;

export function loadStations(limit?: number): Station[] {
  if (!cache) {
    try {
      const filePath = path.join(process.cwd(), "src", "data", "stations.json");
      const raw = fs.readFileSync(filePath, "utf-8");
      const items = JSON.parse(raw);
      if (!Array.isArray(items)) { cache = []; }
      else {
        cache = items
          .filter((item) => typeof item === "object" && item !== null)
          .map((item) => ({
            stationCode: String(item.stationCode ?? ""),
            stationName: String(item.stationName ?? item.name ?? ""),
            stationEName: String(item.stationEName ?? item.ename ?? ""),
            stationAddrTw: String(item.stationAddrTw ?? ""),
            stationTel: String(item.stationTel ?? ""),
            haveBike: String(item.haveBike ?? ""),
          }));
      }
    } catch {
      cache = [];
    }
  }
  return limit != null ? cache.slice(0, limit) : cache;
}

import type { Config, Context } from "@netlify/functions";
import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async (req: Request, _context: Context) => {
  try {
    if (req.method === "POST") {
      let body: Record<string, unknown>;
      try {
        body = (await req.json()) as Record<string, unknown>;
      } catch {
        return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
      }

      const hubId = String(body.hubId ?? "").trim().slice(0, 60);
      const hubName = String(body.hubName ?? "").trim().slice(0, 120);
      const region = String(body.region ?? "").trim().slice(0, 60);

      if (!hubId || !hubName || !region) {
        return Response.json({ error: "hubId, hubName, and region are required." }, { status: 400 });
      }

      const [updated] = await db.sql<{ hub_id: string; clicks_count: number }>`
        INSERT INTO corridor_interests (hub_id, hub_name, region, clicks_count)
        VALUES (${hubId}, ${hubName}, ${region}, 1)
        ON CONFLICT (hub_id)
        DO UPDATE SET
          clicks_count = corridor_interests.clicks_count + 1,
          updated_at = NOW()
        RETURNING hub_id, clicks_count
      `;

      return Response.json({ ok: true, corridor: updated });
    }

    if (req.method === "GET") {
      const [totals] = await db.sql<{ total_enquiries: number }>`
        SELECT COUNT(*)::int AS total_enquiries FROM enquiries
      `;
      const byCategory = await db.sql<{ category: string; count: number }>`
        SELECT category, COUNT(*)::int AS count
        FROM enquiries
        GROUP BY category
        ORDER BY count DESC
      `;
      const topCorridors = await db.sql<{ hub_id: string; hub_name: string; region: string; clicks_count: number }>`
        SELECT hub_id, hub_name, region, clicks_count
        FROM corridor_interests
        ORDER BY clicks_count DESC
        LIMIT 6
      `;

      return Response.json({
        ok: true,
        totalEnquiries: totals?.total_enquiries ?? 0,
        byCategory,
        topCorridors
      });
    }

    return new Response("Method Not Allowed", { status: 405 });
  } catch (err) {
    console.error("Corridors stats error:", err);
    return Response.json({ error: "Database stats error." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/corridors",
  method: ["GET", "POST"]
};

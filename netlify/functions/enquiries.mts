import type { Config, Context } from "@netlify/functions";
import { getDatabase } from "@netlify/database";

const db = getDatabase();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanText(val: unknown, max = 300): string {
  return String(val ?? "").trim().slice(0, max);
}

export default async (req: Request, _context: Context) => {
  try {
    if (req.method === "GET") {
      const url = new URL(req.url);
      const ref = cleanText(url.searchParams.get("ref"), 40).toUpperCase();
      if (!ref) {
        return Response.json(
          { error: "Provide a ?ref=NK-2026-... reference ID to look up status." },
          { status: 400 }
        );
      }

      const rows = await db.sql<{
        ref_id: string;
        category: string;
        subject: string | null;
        status: string;
        created_at: string;
      }>`
        SELECT ref_id, category, subject, status, created_at
        FROM enquiries
        WHERE ref_id = ${ref}
        LIMIT 1
      `;

      if (rows.length === 0) {
        return Response.json({ found: false, refId: ref }, { status: 404 });
      }

      return Response.json({
        found: true,
        enquiry: rows[0]
      });
    }

    if (req.method === "POST") {
      let body: Record<string, unknown>;
      try {
        body = (await req.json()) as Record<string, unknown>;
      } catch {
        return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
      }

      const fullName = cleanText(body.name, 140);
      const email = cleanText(body.email, 180);
      const mobile = cleanText(body.mobile, 40);
      const organization = cleanText(body.organization, 180);
      const category = cleanText(body.category, 120) || "General Participation";
      const subject = cleanText(body.subject, 200);
      const message = cleanText(body.message, 2000);
      const corridorInterest = cleanText(body.corridorInterest, 100);

      if (!fullName || !email || !EMAIL_RE.test(email)) {
        return Response.json(
          { error: "Valid full name and email address are required." },
          { status: 400 }
        );
      }

      const rand = Math.floor(100000 + Math.random() * 900000);
      const refId = `NK-2026-${rand}`;

      const [inserted] = await db.sql<{
        id: number;
        ref_id: string;
        category: string;
        status: string;
        created_at: string;
      }>`
        INSERT INTO enquiries (
          ref_id,
          full_name,
          email,
          mobile,
          organization,
          category,
          subject,
          message,
          corridor_interest
        )
        VALUES (
          ${refId},
          ${fullName},
          ${email},
          ${mobile || null},
          ${organization || null},
          ${category},
          ${subject || null},
          ${message || null},
          ${corridorInterest || null}
        )
        RETURNING id, ref_id, category, status, created_at
      `;

      const [countRow] = await db.sql<{ total: number }>`
        SELECT COUNT(*)::int AS total FROM enquiries
      `;

      return Response.json(
        {
          ok: true,
          enquiry: inserted,
          totalCount: countRow?.total ?? 1
        },
        { status: 201 }
      );
    }

    return new Response("Method Not Allowed", { status: 405 });
  } catch (err) {
    console.error("Enquiries function error:", err);
    return Response.json(
      { error: "Database request could not be completed." },
      { status: 500 }
    );
  }
};

export const config: Config = {
  path: "/api/enquiries",
  method: ["GET", "POST"]
};

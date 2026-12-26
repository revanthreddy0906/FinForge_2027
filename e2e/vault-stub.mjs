/**
 * Local stand-in for the vault's two database functions, so the e2e tests can solve a case without
 * the real answers (which are only in the database). Never deployed. Its answer key is made up:
 * payments 1 and 2 are the "scam" in every case, and case 2 is locked.
 */
import { createServer } from "node:http";

const port = Number(process.env.VAULT_STUB_PORT ?? 3198);
const solves = new Map();

const reply = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
};

createServer((req, res) => {
  let raw = "";
  req.on("data", (chunk) => (raw += chunk));
  req.on("end", () => {
    if (req.url === "/health") return reply(res, 200, { ok: true });
    if (req.url === "/rest/v1/rpc/vault_board") {
      const counts = new Map();
      for (const college of solves.values()) counts.set(college, (counts.get(college) ?? 0) + 1);
      const rows = [...counts].map(([college_id, n]) => ({
        college_id,
        solved: n,
        investigators: n,
      }));
      return reply(res, 200, rows);
    }
    if (req.url === "/rest/v1/rpc/check_vault_case") {
      const { p_player, p_case, p_flagged, p_college } = JSON.parse(raw);
      if (p_case === 2) return reply(res, 400, { code: "P0001", message: "case_locked" });
      const caught = p_flagged.filter((id) => id <= 2).length;
      const blocked = p_flagged.length - caught;
      const cracked = caught === 2 && blocked === 0;
      if (cracked && p_college) solves.set(p_player, p_college);
      const won = cracked ? { digit: 4, debrief: "Stub debrief." } : { digit: null, debrief: null };
      return reply(res, 200, [{ cracked, caught, scams: 2, blocked, ...won }]);
    }
    return reply(res, 404, { message: "not found" });
  });
}).listen(port, "127.0.0.1");

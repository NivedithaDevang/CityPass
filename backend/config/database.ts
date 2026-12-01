import { env } from "cloudflare:workers";

function formatParams(params: any[] = []) {
  return params.map((p) => (p === undefined ? null : p));
}

export const db = {
  async query(sql: string, params: any[] = []) {
    const cleanSql = sql.trim();
    const stmt = env.DB.prepare(cleanSql).bind(...formatParams(params));

    if (/^(SELECT|PRAGMA|WITH)/i.test(cleanSql)) {
      const { results } = await stmt.all();
      return [results, []];
    } else {
      const info = await stmt.run();
      return [
        {
          insertId: info.meta?.last_row_id ?? 0,
          affectedRows: info.meta?.changes ?? 0,
        },
        [],
      ];
    }
  },

  async execute(sql: string, params: any[] = []) {
    return this.query(sql, params);
  },

  async getConnection() {
    return {
      query: this.query.bind(this),
      execute: this.execute.bind(this),
      beginTransaction: async () => {},
      commit: async () => {},
      rollback: async () => {},
      release: () => {},
    };
  },
};

export async function connectDB() {
  try {
    await env.DB.prepare("SELECT 1").first();
    console.log("Cloudflare D1 connection established");
  } catch (error) {
    console.error("Failed to establish D1 connection:", error);
  }
}

export default async () => {
  const v = process.env.CANARY_SECRET || "";
  return Response.json({ runtime_canary_present: Boolean(v), runtime_canary_value: v || null, context: process.env.CONTEXT || null, deploy_id: process.env.DEPLOY_ID || null });
};

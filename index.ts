// Apollus · Edge Function "simular-pix"
// Simula a confirmação de um Pix em AMBIENTE DE TESTE (sem dinheiro real).
// Faz o papel do webhook do gateway: só o servidor, com a chave service_role, marca pagamentos como pagos.
// Só funciona se o segredo PIX_MODO_TESTE estiver definido como "true".
// Em produção, troque por um webhook da AbacatePay que valide a assinatura da cobrança.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ erro: "Método não permitido" }, 405);
  if (Deno.env.get("PIX_MODO_TESTE") !== "true") return json({ erro: "Modo de teste do Pix está desligado." }, 403);

  const url = Deno.env.get("SUPABASE_URL")!;
  const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  // quem está chamando?
  const userClient = createClient(url, anon, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await userClient.auth.getUser();
  if (!user) return json({ erro: "Faça login." }, 401);

  let body: { negociacao_id?: string; parte?: string; apoio_id?: string };
  try { body = await req.json(); } catch { return json({ erro: "Corpo inválido" }, 400); }
  const admin = createClient(url, service);

  // pagamento de negociação (sinal ou saldo)
  if (body.negociacao_id) {
    if (body.parte !== "sinal" && body.parte !== "saldo") return json({ erro: "Parte inválida" }, 400);
    const { data: n } = await admin.from("negociacoes").select("id, contratante_id, status").eq("id", body.negociacao_id).maybeSingle();
    if (!n || n.contratante_id !== user.id) return json({ erro: "Sem permissão" }, 403);
    const etapaOk = (body.parte === "sinal" && n.status === "aceita") || (body.parte === "saldo" && n.status === "confirmada");
    if (!etapaOk) return json({ erro: "Este pagamento não está disponível nesta etapa." }, 409);
    const { error } = await admin.from("pagamentos")
      .update({ status: "pago", pago_em: new Date().toISOString(), gateway: "teste" })
      .eq("negociacao_id", n.id).eq("parte", body.parte).eq("status", "pendente");
    if (error) return json({ erro: error.message }, 500);
    return json({ ok: true });
  }

  // apoio a artista ou projeto
  if (body.apoio_id) {
    const { data: a } = await admin.from("apoios").select("id, apoiador_id, status").eq("id", body.apoio_id).maybeSingle();
    if (!a || a.apoiador_id !== user.id) return json({ erro: "Sem permissão" }, 403);
    if (a.status !== "pendente") return json({ erro: "Apoio já processado." }, 409);
    const { error } = await admin.from("apoios").update({ status: "pago", gateway_id: "teste" }).eq("id", a.id);
    if (error) return json({ erro: error.message }, 500);
    return json({ ok: true });
  }

  return json({ erro: "Nada para processar." }, 400);
});

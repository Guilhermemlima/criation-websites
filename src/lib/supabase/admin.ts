import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Cliente Supabase do SERVIDOR, com a chave de serviço (ignora RLS).
 *
 * Nunca importe este arquivo em componente de cliente: a chave de serviço
 * dá acesso total ao banco. As variáveis não têm prefixo NEXT_PUBLIC_,
 * então mesmo um import acidental no navegador receberia `undefined`.
 */

export interface SupabaseConfig {
  url: string;
  key: string;
}

/** Aceita os nomes criados pela integração Supabase ↔ Vercel e os manuais. */
export function readSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || '';
  return url && key ? { url, key } : null;
}

let client: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (client) return client;
  const config = readSupabaseConfig();
  if (!config) {
    throw new Error(
      'Supabase não configurado: defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.',
    );
  }
  client = createClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

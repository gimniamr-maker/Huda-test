import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

type Ad = {
  id: string;
  title: string;
  description: string | null;
  budget: number | null;
  status: string | null;
  created_at: string;
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export const dynamic = 'force-dynamic';

export default async function AdDetailPage({ params }: PageProps) {
  const { id } = await params;

  if (!supabase) {
    return <div className="p-8 text-red-600">Supabase is not configured.</div>;
  }

  const { data, error } = await supabase
    .from('ads')
    .select('id, title, description, budget, status, created_at')
    .eq('id', id)
    .single();

  if (error && error.code === 'PGRST116') {
    notFound();
  }

  if (error || !data) {
    return <div className="p-8 text-red-600">Failed to load ad.</div>;
  }

  const ad = data as Ad;

  return (
    <main className="p-8 space-y-4">
      <h1 className="text-3xl font-bold">{ad.title}</h1>
      {ad.status && <p className="text-sm text-gray-500">Status: {ad.status}</p>}
      {ad.budget != null && <p className="text-sm text-gray-500">Budget: {ad.budget}</p>}
      {ad.description && <p className="mt-4 text-lg">{ad.description}</p>}
    </main>
  );
}


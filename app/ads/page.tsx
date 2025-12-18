import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

type Ad = {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
};

export const dynamic = 'force-dynamic';

export default async function AdsPage() {
  if (!supabase) {
    return <div className="p-8 text-red-600">Supabase is not configured.</div>;
  }

  const { data, error } = await supabase
    .from('ads')
    .select('id, title, description, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    return <div className="p-8 text-red-600">Failed to load ads: {error.message}</div>;
  }

  const ads = (data ?? []) as Ad[];

  if (!ads.length) {
    return <div className="p-8">No ads found.</div>;
  }

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-3xl font-bold">Ads</h1>
      <ul className="space-y-4">
        {ads.map((ad) => (
          <li key={ad.id} className="border rounded-lg p-4 hover:shadow">
            <Link href={`/ads/${ad.id}`} className="text-xl font-semibold hover:underline">
              {ad.title}
            </Link>
            {ad.description && <p className="text-sm text-gray-600 mt-1">{ad.description}</p>}
          </li>
        ))}
      </ul>
    </main>
  );
}



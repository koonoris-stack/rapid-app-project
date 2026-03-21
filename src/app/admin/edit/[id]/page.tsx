"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import BinForm from '@/components/BinForm';

export default function EditBinPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [bin, setBin] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Auth guard
    try {
      const raw = localStorage.getItem('user');
      if (!raw) { router.replace('/login'); return; }
      const user = JSON.parse(raw);
      if (user.role !== 'admin') { router.replace('/map'); return; }
    } catch {
      router.replace('/login'); return;
    }

    // Fetch the specific bin
    fetch('/api/bins')
      .then(r => r.json())
      .then(data => {
        const found = (data.bins || []).find((b: any) => String(b.id) === String(id));
        if (!found) { router.replace('/admin'); return; }
        setBin(found);
      })
      .catch(() => router.replace('/admin'))
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#090c10', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', fontFamily: 'sans-serif' }}>
        กำลังโหลด...
      </div>
    );
  }

  if (!bin) return null;

  return (
    <BinForm
      mode="edit"
      initialData={{
        id: bin.id,
        type: bin.type,
        lat: String(bin.lat),
        lng: String(bin.lng),
        title: bin.title,
        description: bin.description || '',
      }}
    />
  );
}

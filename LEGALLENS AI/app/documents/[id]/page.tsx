'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { DocumentWorkspace } from '@/components/viewer/DocumentWorkspace';
import { DEMO_DOCUMENT_ID, DEMO_ANALYSIS_DATA } from '@/lib/services/demoData';
import { Loader2, AlertCircle } from 'lucide-react';
import { DocumentWorkspaceData } from '@/lib/types';

export default function DocumentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [data, setData] = useState<DocumentWorkspaceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    if (id === DEMO_DOCUMENT_ID) {
      setData(DEMO_ANALYSIS_DATA as any);
      setLoading(false);
      return;
    }

    fetch(`/api/documents/${id}`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || "Document not found");
        }
        setData(json);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col items-center justify-center p-8 space-y-4 focus:outline-none" aria-live="polite">
          <Loader2 className="w-10 h-10 text-amber-400 animate-spin" aria-hidden="true" />
          <p className="text-xs text-slate-400 font-medium">Loading document intelligence workspace...</p>
        </main>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col items-center justify-center p-8 space-y-4 focus:outline-none" role="alert">
          <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center" aria-hidden="true">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-bold">Document Not Found</h1>
          <p className="text-xs text-slate-400 max-w-sm text-center">
            {error || "We couldn't locate this document or you do not have permission to view it."}
          </p>
          <button
            onClick={() => router.push('/dashboard')}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
            aria-label="Return to document dashboard"
          >
            Back to Dashboard
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 font-sans flex flex-col">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
        <DocumentWorkspace data={data} />
      </main>
    </div>
  );
}

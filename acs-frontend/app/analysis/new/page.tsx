'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { Navbar } from '@/components/layout/Navbar';
import { ConstraintForm } from '@/components/ConstraintForm';
import { projectAPI } from '@/lib/api';
import { Constraints } from '@/types';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function NewAnalysisPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (
    constraints: Constraints,
    projectName: string,
    projectDescription: string
  ) => {
    setIsLoading(true);

    try {
      const response = await projectAPI.analyze(
        constraints,
        true,
        projectName,
        projectDescription
      );

      if (response.success && response.data?.projectId) {
        toast.success('Analysis complete!');
        router.push(`/analysis/${response.data.projectId}`);
      } else {
        toast.error('Analysis failed');
      }
    } catch (error: any) {
      console.error('Analysis error:', error);
      toast.error(error.response?.data?.message || 'Analysis failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Navbar />
        
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={() => router.push('/dashboard')}
              className="mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
              New Analysis
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Enter your project constraints to get AI-powered feasibility analysis
            </p>
          </div>

          <ConstraintForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
      </div>
    </ProtectedRoute>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { Navbar } from '@/components/layout/Navbar';
import { ConflictAlert } from '@/components/ConflictAlert';
import { StrategyCard } from '@/components/StrategyCard';
import { RiskDashboard } from '@/components/RiskDashboard';
import { GraphPanel } from '@/components/GraphPanel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { projectAPI } from '@/lib/api';
import { Project } from '@/types';
import { ArrowLeft, TrendingUp, AlertTriangle, DollarSign, MapPin } from 'lucide-react';
import { toast } from 'sonner';

export default function AnalysisResultsPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'graphs'>('overview');

  useEffect(() => {
    loadProject();
  }, [params.id]);

  const loadProject = async () => {
    try {
      const response = await projectAPI.getById(params.id as string);
      if (response.success && response.data) {
        setProject(response.data);
      } else {
        toast.error('Project not found');
        router.push('/dashboard');
      }
    } catch (error) {
      toast.error('Failed to load project');
      router.push('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
          <Navbar />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!project) {
    return null;
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Navbar />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => router.push('/dashboard')}
              className="mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
                  {project.name}
                </h1>
                {project.description && (
                  <p className="text-slate-600 dark:text-slate-400 mt-1">
                    {project.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.constraints.budget && (
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <DollarSign className="h-3 w-3" />
                      <span>${(project.constraints.budget / 1000).toFixed(0)}k</span>
                    </Badge>
                  )}
                  {project.constraints.squareFootage && (
                    <Badge variant="secondary">
                      {project.constraints.squareFootage.toLocaleString()} sq ft
                    </Badge>
                  )}
                  {project.constraints.slope && (
                    <Badge variant="secondary">
                      {project.constraints.slope}% slope
                    </Badge>
                  )}
                  {project.constraints.location && (
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>
                        {[
                          project.constraints.location.city,
                          project.constraints.location.state,
                        ]
                          .filter(Boolean)
                          .join(', ')}
                      </span>
                    </Badge>
                  )}
                </div>
              </div>

              {project.riskReport && (
                <Card className="w-48">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Overall Risk</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-center">
                      {project.riskReport.overall}%
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-slate-200 dark:border-slate-700 mb-8">
            <div className="flex space-x-8">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-4 px-1 border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-slate-900 dark:border-slate-50 text-slate-900 dark:text-slate-50'
                    : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Overview</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('graphs')}
                className={`pb-4 px-1 border-b-2 transition-colors ${
                  activeTab === 'graphs'
                    ? 'border-slate-900 dark:border-slate-50 text-slate-900 dark:text-slate-50'
                    : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Charts & Data</span>
                </div>
              </button>
            </div>
          </div>

          {/* Content */}
          {activeTab === 'overview' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Conflicts */}
                {project.conflicts && (
                  <ConflictAlert conflicts={project.conflicts} />
                )}

                {/* Strategies */}
                {project.strategies && project.strategies.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-4">
                      Recommended Strategies
                    </h2>
                    <div className="space-y-4">
                      {project.strategies.map((strategy, index) => (
                        <StrategyCard
                          key={index}
                          strategy={strategy}
                          rank={index + 1}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {project.riskReport && project.complianceReport && (
                  <RiskDashboard
                    riskReport={project.riskReport}
                    complianceReport={project.complianceReport}
                  />
                )}
              </div>
            </div>
          ) : (
            <div>
              {project.graphData ? (
                <GraphPanel graphData={project.graphData} />
              ) : (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-slate-600 dark:text-slate-400">
                      No graph data available for this project
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}

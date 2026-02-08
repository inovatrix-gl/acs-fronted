'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import api from '@/lib/api/client';
import { Project } from '@/types';
import { Plus, FileText, Calendar, Trash2, TrendingUp, DollarSign, MapPin, Loader2 } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await api.getAllProjects();
      if (response.success && response.data) {
        setProjects(response.data);
      }
    } catch (error) {
      toast.error('Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;

    try {
      await api.deleteProject(id);
      toast.success('Project deleted');
      loadProjects();
    } catch (error) {
      toast.error('Failed to delete project');
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Your Projects
              </h1>
              <p className="text-lg text-gray-600">
                Manage your architectural feasibility analyses
              </p>
            </div>
            <Button
              size="lg"
              onClick={() => router.push('/analysis/new')}
              icon={<Plus className="h-5 w-5" />}
            >
              New Analysis
            </Button>
          </div>

          {/* Projects Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-64 rounded-2xl" />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <Card className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-100 mb-6">
                <FileText className="h-10 w-10 text-primary-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                No projects yet
              </h3>
              <p className="text-gray-600 mb-8 max-w-sm mx-auto">
                Get started by creating your first architectural feasibility analysis
              </p>
              <Button
                size="lg"
                onClick={() => router.push('/analysis/new')}
                icon={<Plus className="h-5 w-5" />}
              >
                Create First Project
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card
                  key={project._id}
                  hover
                  className="group"
                  onClick={() => router.push(`/analysis/${project._id}`)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      {project.riskReport && (
                        <Badge
                          variant={
                            project.riskReport.overall >= 70
                              ? 'danger'
                              : project.riskReport.overall >= 40
                              ? 'warning'
                              : 'success'
                          }
                        >
                          {project.riskReport.overall}% Risk
                        </Badge>
                      )}
                    </div>
                    <CardDescription>
                      {project.description || 'No description provided'}
                    </CardDescription>
                  </CardHeader>

                  <div className="px-6 pb-6 space-y-4">
                    {/* Meta info */}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(project.createdAt)}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.constraints.budget && (
                        <Badge variant="outline">
                          <DollarSign className="h-3 w-3" />
                          {formatCurrency(project.constraints.budget)}
                        </Badge>
                      )}
                      {project.constraints.squareFootage && (
                        <Badge variant="outline">
                          {project.constraints.squareFootage.toLocaleString()} sq ft
                        </Badge>
                      )}
                      {project.constraints.location?.city && (
                        <Badge variant="outline">
                          <MapPin className="h-3 w-3" />
                          {project.constraints.location.city}
                        </Badge>
                      )}
                    </div>

                    {/* Stats */}
                    {project.strategies && project.strategies.length > 0 && (
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp className="h-4 w-4 text-primary-600" />
                          <span className="text-gray-600">
                            {project.strategies.length} strategies
                          </span>
                        </div>
                        {project.conflicts && project.conflicts.length > 0 && (
                          <Badge variant="danger">
                            {project.conflicts.length} conflicts
                          </Badge>
                        )}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end pt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(project._id, project.name);
                        }}
                        icon={<Trash2 className="h-4 w-4" />}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}

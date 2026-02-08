'use client';

import { RiskReport, ComplianceReport } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface RiskDashboardProps {
  riskReport: RiskReport;
  complianceReport: ComplianceReport;
}

export function RiskDashboard({ riskReport, complianceReport }: RiskDashboardProps) {
  const getRiskColor = (risk: number) => {
    if (risk >= 70) return 'text-red-600 dark:text-red-400';
    if (risk >= 40) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-green-600 dark:text-green-400';
  };

  const getRiskBg = (risk: number) => {
    if (risk >= 70) return 'bg-red-100 dark:bg-red-900/20';
    if (risk >= 40) return 'bg-yellow-100 dark:bg-yellow-900/20';
    return 'bg-green-100 dark:bg-green-900/20';
  };

  const getRiskLabel = (risk: number) => {
    if (risk >= 70) return 'High Risk';
    if (risk >= 40) return 'Moderate Risk';
    return 'Low Risk';
  };

  return (
    <div className="space-y-6">
      {/* Overall Risk */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Overall Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className={`text-4xl font-bold ${getRiskColor(riskReport.overall)}`}>
                {riskReport.overall}%
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {getRiskLabel(riskReport.overall)}
              </p>
            </div>
            <div className={`w-24 h-24 rounded-full ${getRiskBg(riskReport.overall)} flex items-center justify-center`}>
              <AlertTriangle className={`h-12 w-12 ${getRiskColor(riskReport.overall)}`} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Risk Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(riskReport.categories).map(([category, value]) => (
            <div key={category}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium capitalize">{category}</span>
                <span className={`text-sm font-bold ${getRiskColor(value)}`}>
                  {value}%
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 dark:bg-slate-700">
                <div
                  className={`h-2 rounded-full transition-all ${getRiskBg(value)}`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Risk Details */}
      {riskReport.details && riskReport.details.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Risk Details</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {riskReport.details.map((detail, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-600 dark:text-slate-400">{detail}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Compliance Report */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Compliance Assessment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(complianceReport).map(([category, data]) => (
            <div key={category} className="border-b border-slate-200 dark:border-slate-700 pb-4 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {data.compliant ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                  <span className="font-medium capitalize">{category}</span>
                </div>
                <Badge variant={data.risk > 50 ? 'destructive' : 'secondary'}>
                  Risk: {data.risk}%
                </Badge>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 ml-7">
                {data.details}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

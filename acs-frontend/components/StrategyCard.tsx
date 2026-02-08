'use client';

import { Strategy } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, DollarSign, Clock, Lightbulb, AlertTriangle } from 'lucide-react';

interface StrategyCardProps {
  strategy: Strategy;
  rank: number;
}

export function StrategyCard({ strategy, rank }: StrategyCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100 dark:bg-green-900/20';
    if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/20';
    return 'bg-red-100 dark:bg-red-900/20';
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="secondary">Strategy #{rank}</Badge>
              {rank === 1 && (
                <Badge className="bg-green-600 text-white">Recommended</Badge>
              )}
            </div>
            <CardTitle className="text-xl">{strategy.name}</CardTitle>
          </div>
          <div className={`flex flex-col items-center justify-center ${getScoreBg(strategy.feasibilityScore)} rounded-lg px-4 py-2`}>
            <TrendingUp className={`h-5 w-5 ${getScoreColor(strategy.feasibilityScore)}`} />
            <span className={`text-2xl font-bold ${getScoreColor(strategy.feasibilityScore)}`}>
              {strategy.feasibilityScore}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400">Score</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">{strategy.reasoning}</p>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-xs text-slate-500">Cost Estimate</p>
              <p className="text-sm font-semibold">
                ${strategy.costEstimate.toLocaleString()}
              </p>
            </div>
          </div>
          {strategy.timeline && (
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-slate-500" />
              <div>
                <p className="text-xs text-slate-500">Timeline</p>
                <p className="text-sm font-semibold">{strategy.timeline}</p>
              </div>
            </div>
          )}
        </div>

        {strategy.advantages && strategy.advantages.length > 0 && (
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Lightbulb className="h-4 w-4 text-green-600" />
              <p className="text-sm font-medium">Advantages</p>
            </div>
            <ul className="space-y-1">
              {strategy.advantages.slice(0, 3).map((advantage, i) => (
                <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  {advantage}
                </li>
              ))}
            </ul>
          </div>
        )}

        {strategy.tradeOffs && strategy.tradeOffs.length > 0 && (
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              <p className="text-sm font-medium">Trade-offs</p>
            </div>
            <ul className="space-y-1">
              {strategy.tradeOffs.slice(0, 3).map((tradeOff, i) => (
                <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start">
                  <span className="text-orange-600 mr-2">⚠</span>
                  {tradeOff}
                </li>
              ))}
            </ul>
          </div>
        )}

        {strategy.materialRecommendations && strategy.materialRecommendations.length > 0 && (
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Materials</p>
            <div className="flex flex-wrap gap-1">
              {strategy.materialRecommendations.slice(0, 4).map((material, i) => (
                <Badge key={i} variant="outline" className="text-xs">
                  {material}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

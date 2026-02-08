'use client';

import { GraphData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface GraphPanelProps {
  graphData: GraphData;
}

const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];

export function GraphPanel({ graphData }: GraphPanelProps) {
  return (
    <div className="space-y-6">
      {/* Disaster Risk Trend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Disaster Risk Trend (10-Year Projection)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={graphData.disasterRiskTrend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis 
                dataKey="year" 
                className="text-xs"
                stroke="currentColor"
              />
              <YAxis 
                className="text-xs"
                stroke="currentColor"
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="floodRisk" stroke="#3b82f6" name="Flood Risk" strokeWidth={2} />
              <Line type="monotone" dataKey="windRisk" stroke="#10b981" name="Wind Risk" strokeWidth={2} />
              <Line type="monotone" dataKey="earthquakeRisk" stroke="#f59e0b" name="Earthquake Risk" strokeWidth={2} />
              <Line type="monotone" dataKey="fireRisk" stroke="#ef4444" name="Fire Risk" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Budget Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Budget vs Estimated Cost</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={[
                {
                  name: 'Budget',
                  amount: graphData.budgetComparison.budget,
                },
                {
                  name: 'Estimated Cost',
                  amount: graphData.budgetComparison.estimatedCost,
                },
                {
                  name: 'Contingency',
                  amount: graphData.budgetComparison.contingency,
                },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis 
                dataKey="name" 
                className="text-xs"
                stroke="currentColor"
              />
              <YAxis 
                className="text-xs"
                stroke="currentColor"
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value: number) => `$${value.toLocaleString()}`}
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem'
                }}
              />
              <Bar dataKey="amount" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Feasibility Scores */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Strategy Feasibility Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={graphData.feasibilityScores} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis 
                type="number" 
                domain={[0, 100]}
                className="text-xs"
                stroke="currentColor"
              />
              <YAxis 
                dataKey="strategy" 
                type="category" 
                width={150}
                className="text-xs"
                stroke="currentColor"
              />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem'
                }}
              />
              <Bar dataKey="score" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Risk Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Risk Category Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={graphData.riskBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, score }) => `${category}: ${score}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="score"
              >
                {graphData.riskBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

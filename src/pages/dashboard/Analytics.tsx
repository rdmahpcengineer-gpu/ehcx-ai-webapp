import React, { useState } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Calendar, Download } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

const timeRanges = ['Today', '7 Days', '30 Days', '90 Days', 'Custom'];

const summaryStats = [
  { label: 'Total Calls', value: '12,456', change: '+12.5%', positive: true },
  { label: 'Avg Handle Time', value: '4:23', change: '-8.3%', positive: true },
  { label: 'First Call Resolution', value: '78.4%', change: '+2.1%', positive: true },
  { label: 'Customer Satisfaction', value: '4.7/5', change: '+0.3', positive: true },
];

export default function Analytics() {
  const [selectedRange, setSelectedRange] = useState('7 Days');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-500">Comprehensive insights into your contact center performance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-gray-100 rounded-xl p-1">
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedRange === range
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                stat.positive ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {stat.positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {stat.change}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Call Volume Trend</h3>
          <div className="h-80 flex items-center justify-center bg-gray-50 rounded-xl">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Line chart showing call volume over time</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Channel Distribution</h3>
          <div className="h-80 flex items-center justify-center bg-gray-50 rounded-xl">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Pie chart showing channel breakdown</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Agent Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Agent Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Agent</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Calls</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Avg Handle Time</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">FCR</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">CSAT</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Sarah Johnson', calls: 234, aht: '3:45', fcr: '85%', csat: '4.9' },
                  { name: 'Mike Chen', calls: 198, aht: '4:12', fcr: '78%', csat: '4.7' },
                  { name: 'Emily Davis', calls: 187, aht: '3:58', fcr: '82%', csat: '4.8' },
                  { name: 'AI Agent', calls: 456, aht: '2:30', fcr: '72%', csat: '4.5' },
                ].map((agent, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <span className="font-medium text-gray-900">{agent.name}</span>
                    </td>
                    <td className="py-4 px-4 text-gray-600">{agent.calls}</td>
                    <td className="py-4 px-4 font-mono text-gray-600">{agent.aht}</td>
                    <td className="py-4 px-4 text-gray-600">{agent.fcr}</td>
                    <td className="py-4 px-4">
                      <span className="text-emerald-600 font-medium">{agent.csat}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

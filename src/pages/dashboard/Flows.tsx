import React from 'react';
import { GitBranch, Plus, Play, Pause, Settings, MoreVertical, Phone } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';

const flows = [
  { id: 1, name: 'Main IVR', description: 'Primary inbound call routing', status: 'active', calls: 1234, queue: 'Sales' },
  { id: 2, name: 'Support Queue', description: 'Technical support routing', status: 'active', calls: 567, queue: 'Support' },
  { id: 3, name: 'After Hours', description: 'Voicemail and callback scheduling', status: 'active', calls: 89, queue: 'General' },
  { id: 4, name: 'Holiday Greeting', description: 'Holiday closure announcement', status: 'paused', calls: 0, queue: 'All' },
];

export default function Flows() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contact Flows</h1>
          <p className="text-gray-500">Manage your IVR flows and call routing logic</p>
        </div>
        <Button size="lg">
          <Plus className="w-5 h-5" />
          Create Flow
        </Button>
      </div>

      {/* Flow Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {flows.map((flow) => (
          <Card key={flow.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center',
                  flow.status === 'active' ? 'bg-emerald-100' : 'bg-gray-100'
                )}>
                  <GitBranch className={cn('w-6 h-6', flow.status === 'active' ? 'text-emerald-600' : 'text-gray-400')} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{flow.name}</h3>
                  <p className="text-sm text-gray-500">{flow.description}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <span className={cn(
                'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold',
                flow.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'
              )}>
                <div className={cn('w-1.5 h-1.5 rounded-full', flow.status === 'active' ? 'bg-emerald-500' : 'bg-gray-400')} />
                {flow.status === 'active' ? 'Active' : 'Paused'}
              </span>
              <span className="text-sm text-gray-500">
                <Phone className="w-4 h-4 inline mr-1" />
                {flow.calls.toLocaleString()} calls today
              </span>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              <Button variant="outline" size="sm" className="flex-1">
                <Settings className="w-4 h-4" />
                Edit
              </Button>
              <Button variant={flow.status === 'active' ? 'secondary' : 'primary'} size="sm" className="flex-1">
                {flow.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {flow.status === 'active' ? 'Pause' : 'Activate'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Flow Builder Placeholder */}
      <Card className="p-8">
        <div className="text-center">
          <GitBranch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Visual Flow Builder</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            Drag and drop to create sophisticated call flows with AI-powered routing, IVR menus, and queue management.
          </p>
          <Button>Open Flow Builder</Button>
        </div>
      </Card>
    </div>
  );
}

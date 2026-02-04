import React from 'react';
import { Users, Plus, Phone, Clock, Star, MoreVertical, UserCheck, UserX } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';

const agents = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah@company.com', role: 'Senior Agent', status: 'available', calls: 45, aht: '3:45', csat: 4.9 },
  { id: 2, name: 'Mike Chen', email: 'mike@company.com', role: 'Agent', status: 'on-call', calls: 38, aht: '4:12', csat: 4.7 },
  { id: 3, name: 'Emily Davis', email: 'emily@company.com', role: 'Agent', status: 'available', calls: 42, aht: '3:58', csat: 4.8 },
  { id: 4, name: 'James Wilson', email: 'james@company.com', role: 'Agent', status: 'away', calls: 0, aht: '-', csat: 4.6 },
  { id: 5, name: 'AI Agent Alpha', email: null, role: 'AI Agent', status: 'available', calls: 156, aht: '2:30', csat: 4.5 },
];

const statusConfig = {
  'available': { label: 'Available', color: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
  'on-call': { label: 'On Call', color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500 animate-pulse' },
  'away': { label: 'Away', color: 'bg-gray-100 text-gray-600', dot: 'bg-gray-400' },
  'offline': { label: 'Offline', color: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
};

export default function Agents() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agents</h1>
          <p className="text-gray-500">Manage your team and AI agents</p>
        </div>
        <Button size="lg">
          <Plus className="w-5 h-5" />
          Invite Agent
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">3</p>
              <p className="text-sm text-gray-500">Available</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Phone className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1</p>
              <p className="text-sm text-gray-500">On Call</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
              <UserX className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1</p>
              <p className="text-sm text-gray-500">Away</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">5</p>
              <p className="text-sm text-gray-500">Total Agents</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Agents Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((agent) => {
          const status = statusConfig[agent.status as keyof typeof statusConfig];
          return (
            <Card key={agent.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{agent.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{agent.name}</h3>
                    <p className="text-sm text-gray-500">{agent.role}</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <span className={cn(
                'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold mb-4',
                status.color
              )}>
                <div className={cn('w-1.5 h-1.5 rounded-full', status.dot)} />
                {status.label}
              </span>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-gray-500 mb-1">
                    <Phone className="w-3 h-3" />
                  </div>
                  <p className="text-lg font-bold text-gray-900">{agent.calls}</p>
                  <p className="text-xs text-gray-500">Calls</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-gray-500 mb-1">
                    <Clock className="w-3 h-3" />
                  </div>
                  <p className="text-lg font-bold text-gray-900">{agent.aht}</p>
                  <p className="text-xs text-gray-500">AHT</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-gray-500 mb-1">
                    <Star className="w-3 h-3" />
                  </div>
                  <p className="text-lg font-bold text-gray-900">{agent.csat}</p>
                  <p className="text-xs text-gray-500">CSAT</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

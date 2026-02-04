import React from 'react';
import { PhoneCall, PhoneIncoming, PhoneOutgoing, Clock, User, Bot } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { cn } from '../../lib/utils';

const liveActivities = [
  { id: 1, type: 'inbound', caller: '+1 (555) 123-4567', agent: 'Sarah Johnson', duration: '02:34', status: 'in-progress', ai: false },
  { id: 2, type: 'outbound', caller: '+1 (555) 987-6543', agent: 'AI Agent', duration: '01:12', status: 'in-progress', ai: true },
  { id: 3, type: 'inbound', caller: '+1 (555) 456-7890', agent: 'Mike Chen', duration: '05:45', status: 'in-progress', ai: false },
  { id: 4, type: 'inbound', caller: '+1 (555) 234-5678', agent: 'AI Agent', duration: '00:45', status: 'in-progress', ai: true },
  { id: 5, type: 'inbound', caller: '+1 (555) 345-6789', agent: null, duration: '00:15', status: 'queued', ai: false },
];

const recentCalls = [
  { id: 1, caller: '+1 (555) 111-2222', agent: 'Sarah Johnson', duration: '04:23', status: 'completed', time: '2 min ago' },
  { id: 2, caller: '+1 (555) 222-3333', agent: 'AI Agent', duration: '01:45', status: 'completed', time: '5 min ago' },
  { id: 3, caller: '+1 (555) 333-4444', agent: 'Mike Chen', duration: '08:12', status: 'completed', time: '8 min ago' },
  { id: 4, caller: '+1 (555) 444-5555', agent: null, duration: '00:00', status: 'abandoned', time: '12 min ago' },
];

export default function Activity() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Live Activity</h1>
        <p className="text-gray-500">Real-time view of ongoing and recent calls</p>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-emerald-50 border-emerald-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
              <PhoneCall className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-700">23</p>
              <p className="text-sm text-emerald-600">Active Calls</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center">
              <PhoneIncoming className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-700">5</p>
              <p className="text-sm text-blue-600">In Queue</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-orange-50 border-orange-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-700">0:23</p>
              <p className="text-sm text-orange-600">Avg Wait</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 bg-purple-50 border-purple-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-700">8</p>
              <p className="text-sm text-purple-600">AI Handling</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Live Calls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Calls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Caller</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Agent</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Duration</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {liveActivities.map((activity) => (
                  <tr key={activity.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {activity.type === 'inbound' ? (
                          <PhoneIncoming className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <PhoneOutgoing className="w-4 h-4 text-blue-500" />
                        )}
                        <span className="font-medium text-gray-900">{activity.caller}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {activity.ai ? (
                          <Bot className="w-4 h-4 text-purple-500" />
                        ) : activity.agent ? (
                          <User className="w-4 h-4 text-gray-400" />
                        ) : null}
                        <span className={cn('text-sm', activity.agent ? 'text-gray-700' : 'text-gray-400')}>
                          {activity.agent || 'Waiting...'}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-mono text-sm text-gray-600">{activity.duration}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={cn(
                        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold',
                        activity.status === 'in-progress' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
                      )}>
                        <div className={cn('w-1.5 h-1.5 rounded-full', activity.status === 'in-progress' ? 'bg-emerald-500 animate-pulse' : 'bg-yellow-500')} />
                        {activity.status === 'in-progress' ? 'In Progress' : 'Queued'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recent Calls */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Calls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentCalls.map((call) => (
              <div key={call.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center',
                    call.status === 'completed' ? 'bg-emerald-100' : 'bg-red-100'
                  )}>
                    <PhoneCall className={cn('w-5 h-5', call.status === 'completed' ? 'text-emerald-600' : 'text-red-600')} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{call.caller}</p>
                    <p className="text-sm text-gray-500">{call.agent || 'No agent'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm text-gray-900">{call.duration}</p>
                  <p className="text-xs text-gray-500">{call.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

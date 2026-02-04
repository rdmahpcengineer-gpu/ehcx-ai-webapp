import React from 'react';
import {
  Phone,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  Plus,
  Users,
  AlertCircle,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  MetricCard,
  CallsMetric,
  ActiveCallsMetric,
  AgentsOnlineMetric,
  AvgWaitTimeMetric,
  ServiceLevelMetric,
  CSATMetric,
  AIResolutionMetric,
} from '../../components/dashboard/MetricCard';
import { cn } from '../../lib/utils';

// Simulated data - in production this would come from API
const hasData = true;

const activeMetrics = {
  callsToday: 1247,
  activeCalls: 23,
  agentsOnline: 15,
  agentsTotal: 20,
  avgWaitTime: 23,
  serviceLevel: 94.2,
  csatScore: 4.7,
  abandonmentRate: 3.2,
  aiResolutionRate: 67,
};

const setupChecklist = [
  { id: 1, label: 'Configure business hours', completed: true },
  { id: 2, label: 'Set up your first queue', completed: true },
  { id: 3, label: 'Create IVR flow', completed: false },
  { id: 4, label: 'Claim phone number', completed: false },
  { id: 5, label: 'Invite team members', completed: false },
];

function WelcomeBanner() {
  const completedCount = setupChecklist.filter((i) => i.completed).length;
  const progress = (completedCount / setupChecklist.length) * 100;

  return (
    <Card className="bg-gradient-to-r from-orange-500 to-blue-600 border-0 text-white mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Welcome to EHCX.ai!</h2>
            <p className="text-white/80">
              Let's get your contact center running. Complete the setup checklist to start taking calls.
            </p>
          </div>
          <Button variant="white" size="lg">
            Complete Setup
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2">
            <span>{completedCount} of {setupChecklist.length} completed</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SetupChecklist() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-orange-500" />
          Setup Checklist
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {setupChecklist.map((item) => (
            <li
              key={item.id}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl transition-colors',
                item.completed
                  ? 'bg-emerald-50'
                  : 'bg-gray-50 hover:bg-gray-100 cursor-pointer'
              )}
            >
              <div
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center shrink-0',
                  item.completed
                    ? 'bg-emerald-500'
                    : 'border-2 border-gray-300'
                )}
              >
                {item.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
              </div>
              <span
                className={cn(
                  'text-sm',
                  item.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                )}
              >
                {item.label}
              </span>
              {!item.completed && (
                <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function QuickActions() {
  const actions = [
    { label: 'Claim Phone Number', icon: Phone },
    { label: 'Create IVR Flow', icon: Plus },
    { label: 'Invite Agents', icon: Users },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {actions.map((action) => (
            <button
              key={action.label}
              className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                <action.icon className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-sm font-medium text-gray-900">{action.label}</span>
              <ArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyChart({ title }: { title: string }) {
  return (
    <Card className="h-64">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-center h-40">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">Start taking calls to see your metrics</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Overview() {
  const showNewUserFlow = !hasData;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">
          {showNewUserFlow
            ? 'Get started with your contact center'
            : 'Real-time overview of your contact center'}
        </p>
      </div>

      {showNewUserFlow ? (
        <>
          <WelcomeBanner />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <CallsMetric value={null} />
            <ActiveCallsMetric value={null} />
            <AgentsOnlineMetric value={null} />
            <AvgWaitTimeMetric seconds={null} />
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <EmptyChart title="Call Volume" />
            </div>
            <div className="space-y-6">
              <SetupChecklist />
              <QuickActions />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <CallsMetric
              value={activeMetrics.callsToday}
              trend={{ value: 12, direction: 'up', isPositive: true }}
            />
            <ActiveCallsMetric value={activeMetrics.activeCalls} />
            <AgentsOnlineMetric
              value={activeMetrics.agentsOnline}
              total={activeMetrics.agentsTotal}
            />
            <AvgWaitTimeMetric
              seconds={activeMetrics.avgWaitTime}
              trend={{ value: 8, direction: 'down', isPositive: true }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <ServiceLevelMetric
              value={activeMetrics.serviceLevel}
              trend={{ value: 2.1, direction: 'up', isPositive: true }}
            />
            <CSATMetric
              value={activeMetrics.csatScore}
              trend={{ value: 0.3, direction: 'up', isPositive: true }}
            />
            <MetricCard
              label="Abandonment Rate"
              value={`${activeMetrics.abandonmentRate}%`}
              icon={PhoneCall}
              color={activeMetrics.abandonmentRate < 5 ? 'success' : 'warning'}
              trend={{ value: 1.2, direction: 'down', isPositive: true }}
            />
            <AIResolutionMetric
              value={activeMetrics.aiResolutionRate}
              trend={{ value: 5, direction: 'up', isPositive: true }}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Call Volume (24hr)</h3>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl">
                <p className="text-gray-500">Chart visualization will render here</p>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Channel Distribution</h3>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl">
                <p className="text-gray-500">Donut chart will render here</p>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

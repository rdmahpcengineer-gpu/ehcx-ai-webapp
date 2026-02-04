import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Phone,
  PhoneCall,
  Users,
  Clock,
  Target,
  Star,
  Bot,
  type LucideIcon,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { cn, formatNumber, formatTime, formatPercent } from '../../lib/utils';

interface MetricCardProps {
  label: string;
  value: number | string | null;
  unit?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
    isPositive: boolean;
  };
  icon: LucideIcon;
  color?: 'default' | 'success' | 'warning' | 'error' | 'info';
  isLoading?: boolean;
}

const colorStyles = {
  default: {
    gradient: 'from-gray-500 to-gray-600',
    bg: 'bg-gray-100',
    text: 'text-gray-600',
  },
  success: {
    gradient: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-100',
    text: 'text-emerald-600',
  },
  warning: {
    gradient: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-100',
    text: 'text-amber-600',
  },
  error: {
    gradient: 'from-rose-500 to-red-500',
    bg: 'bg-rose-100',
    text: 'text-rose-600',
  },
  info: {
    gradient: 'from-blue-500 to-indigo-500',
    bg: 'bg-blue-100',
    text: 'text-blue-600',
  },
};

export function MetricCard({
  label,
  value,
  unit,
  trend,
  icon: Icon,
  color = 'default',
  isLoading = false,
}: MetricCardProps) {
  const styles = colorStyles[color];

  return (
    <Card className="relative overflow-hidden p-6 hover:shadow-lg transition-shadow">
      {/* Top gradient accent */}
      <div
        className={cn(
          'absolute top-0 left-0 right-0 h-1 bg-gradient-to-r',
          styles.gradient
        )}
      />

      <div className="flex items-start justify-between mb-4">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        <div className={cn('p-2 rounded-xl', styles.bg)}>
          <Icon className={cn('w-5 h-5', styles.text)} />
        </div>
      </div>

      {isLoading ? (
        <div className="h-9 w-24 bg-gray-200 rounded animate-pulse" />
      ) : value === null ? (
        <span className="text-3xl font-bold text-gray-300">--</span>
      ) : (
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-gray-900">
            {typeof value === 'number' ? formatNumber(value) : value}
          </span>
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>
      )}

      {trend && (
        <div
          className={cn(
            'flex items-center gap-1 mt-3 text-sm',
            trend.isPositive ? 'text-emerald-600' : 'text-rose-600'
          )}
        >
          {trend.direction === 'up' ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>{trend.value}%</span>
          <span className="text-gray-500">vs last period</span>
        </div>
      )}
    </Card>
  );
}

// Pre-configured metric card variants
export function CallsMetric({
  value,
  trend,
  isLoading,
}: {
  value: number | null;
  trend?: MetricCardProps['trend'];
  isLoading?: boolean;
}) {
  return (
    <MetricCard
      label="Calls Today"
      value={value}
      icon={Phone}
      color="info"
      trend={trend}
      isLoading={isLoading}
    />
  );
}

export function ActiveCallsMetric({
  value,
  isLoading,
}: {
  value: number | null;
  isLoading?: boolean;
}) {
  return (
    <MetricCard
      label="Active Calls"
      value={value}
      icon={PhoneCall}
      color="success"
      isLoading={isLoading}
    />
  );
}

export function AgentsOnlineMetric({
  value,
  total,
  isLoading,
}: {
  value: number | null;
  total?: number;
  isLoading?: boolean;
}) {
  return (
    <MetricCard
      label="Agents Online"
      value={value}
      unit={total ? `/ ${total}` : undefined}
      icon={Users}
      color="success"
      isLoading={isLoading}
    />
  );
}

export function AvgWaitTimeMetric({
  seconds,
  trend,
  isLoading,
}: {
  seconds: number | null;
  trend?: MetricCardProps['trend'];
  isLoading?: boolean;
}) {
  return (
    <MetricCard
      label="Avg Wait Time"
      value={seconds !== null ? formatTime(seconds) : null}
      icon={Clock}
      color={seconds !== null && seconds > 60 ? 'warning' : 'success'}
      trend={trend}
      isLoading={isLoading}
    />
  );
}

export function ServiceLevelMetric({
  value,
  trend,
  isLoading,
}: {
  value: number | null;
  trend?: MetricCardProps['trend'];
  isLoading?: boolean;
}) {
  return (
    <MetricCard
      label="Service Level"
      value={value !== null ? formatPercent(value) : null}
      icon={Target}
      color={value !== null && value >= 80 ? 'success' : 'warning'}
      trend={trend}
      isLoading={isLoading}
    />
  );
}

export function CSATMetric({
  value,
  trend,
  isLoading,
}: {
  value: number | null;
  trend?: MetricCardProps['trend'];
  isLoading?: boolean;
}) {
  return (
    <MetricCard
      label="CSAT Score"
      value={value !== null ? value.toFixed(1) : null}
      unit="/ 5"
      icon={Star}
      color={value !== null && value >= 4 ? 'success' : 'warning'}
      trend={trend}
      isLoading={isLoading}
    />
  );
}

export function AIResolutionMetric({
  value,
  trend,
  isLoading,
}: {
  value: number | null;
  trend?: MetricCardProps['trend'];
  isLoading?: boolean;
}) {
  return (
    <MetricCard
      label="AI Resolved"
      value={value !== null ? `${value}%` : null}
      icon={Bot}
      color="info"
      trend={trend}
      isLoading={isLoading}
    />
  );
}

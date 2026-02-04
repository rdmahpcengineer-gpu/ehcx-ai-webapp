import React from 'react';
import { CreditCard, Download, Check, ArrowRight, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';

const plans = [
  {
    name: 'Starter',
    price: 49,
    features: ['Up to 5 agents', '1 phone number', 'Basic IVR', 'Email support'],
    current: false,
  },
  {
    name: 'Growth',
    price: 99,
    features: ['Up to 25 agents', '5 phone numbers', 'Advanced IVR with AI', 'Priority support', 'CRM integrations'],
    current: true,
    popular: true,
  },
  {
    name: 'Scale',
    price: 199,
    features: ['Unlimited agents', 'Unlimited numbers', 'AI agents included', '24/7 support', 'All integrations', 'SSO/SAML'],
    current: false,
  },
];

const invoices = [
  { id: 'INV-001', date: 'Jan 1, 2024', amount: '$495.00', status: 'Paid' },
  { id: 'INV-002', date: 'Dec 1, 2023', amount: '$495.00', status: 'Paid' },
  { id: 'INV-003', date: 'Nov 1, 2023', amount: '$495.00', status: 'Paid' },
];

export default function Billing() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Billing</h1>
        <p className="text-gray-500">Manage your subscription and billing information</p>
      </div>

      {/* Current Plan */}
      <Card className="p-6 bg-gradient-to-r from-orange-500 to-blue-600 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-white/80 mb-1">Current Plan</p>
            <h2 className="text-3xl font-bold mb-2">Growth Plan</h2>
            <p className="text-white/80">$99/agent/month - 5 agents = $495/month</p>
          </div>
          <div className="flex gap-3">
            <Button variant="white">
              Upgrade Plan
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Usage */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-6">
          <p className="text-sm text-gray-500 mb-2">Agents Used</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-gray-900">5</span>
            <span className="text-gray-500 mb-1">/ 25</span>
          </div>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 rounded-full" style={{ width: '20%' }} />
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-gray-500 mb-2">Phone Numbers</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-gray-900">3</span>
            <span className="text-gray-500 mb-1">/ 5</span>
          </div>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: '60%' }} />
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-gray-500 mb-2">AI Minutes Used</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-gray-900">2,450</span>
            <span className="text-gray-500 mb-1">/ 5,000</span>
          </div>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full" style={{ width: '49%' }} />
          </div>
        </Card>
      </div>

      {/* Plans */}
      <Card>
        <CardHeader>
          <CardTitle>Available Plans</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  'relative p-6 rounded-2xl border-2 transition-all',
                  plan.current ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-300'
                )}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                    Current Plan
                  </span>
                )}
                <h3 className="font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-500">/agent/mo</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.current ? 'secondary' : 'outline'}
                  className="w-full"
                  disabled={plan.current}
                >
                  {plan.current ? 'Current Plan' : 'Switch Plan'}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Visa ending in 4242</p>
                <p className="text-sm text-gray-500">Expires 12/25</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Update</Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Invoice</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Date</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Amount</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Status</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-medium text-gray-900">{invoice.id}</td>
                    <td className="py-4 px-4 text-gray-600">{invoice.date}</td>
                    <td className="py-4 px-4 font-medium text-gray-900">{invoice.amount}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
                        <Check className="w-3 h-3" />
                        {invoice.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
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

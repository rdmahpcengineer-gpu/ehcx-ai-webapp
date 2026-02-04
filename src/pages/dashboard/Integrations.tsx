import React from 'react';
import { Plug, Plus, Check, ExternalLink, Settings } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';

const integrations = [
  { id: 1, name: 'Salesforce', category: 'CRM', description: 'Sync contacts and log calls automatically', icon: '/icons/salesforce.svg', connected: true },
  { id: 2, name: 'HubSpot', category: 'CRM', description: 'Unified customer data across platforms', icon: '/icons/hubspot.svg', connected: false },
  { id: 3, name: 'Zendesk', category: 'Helpdesk', description: 'Create tickets from calls and chats', icon: '/icons/zendesk.svg', connected: true },
  { id: 4, name: 'Slack', category: 'Communication', description: 'Real-time notifications and alerts', icon: '/icons/slack.svg', connected: true },
  { id: 5, name: 'Microsoft Teams', category: 'Communication', description: 'Call notifications and presence sync', icon: '/icons/teams.svg', connected: false },
  { id: 6, name: 'Zapier', category: 'Automation', description: 'Connect to 5000+ apps', icon: '/icons/zapier.svg', connected: false },
];

const categories = ['All', 'CRM', 'Helpdesk', 'Communication', 'Automation'];

export default function Integrations() {
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredIntegrations = selectedCategory === 'All'
    ? integrations
    : integrations.filter(i => i.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
          <p className="text-gray-500">Connect your favorite tools and services</p>
        </div>
        <Button size="lg">
          <Plus className="w-5 h-5" />
          Browse Marketplace
        </Button>
      </div>

      {/* Connected Stats */}
      <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
        <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center">
          <Plug className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-lg font-bold text-emerald-900">3 integrations connected</p>
          <p className="text-sm text-emerald-700">Your contact center is synced with your tools</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
              selectedCategory === category
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Integrations Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredIntegrations.map((integration) => (
          <Card key={integration.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
                <Plug className="w-7 h-7 text-gray-600" />
              </div>
              {integration.connected && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
                  <Check className="w-3 h-3" />
                  Connected
                </span>
              )}
            </div>

            <h3 className="font-bold text-gray-900 mb-1">{integration.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{integration.description}</p>
            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium mb-4">
              {integration.category}
            </span>

            <div className="flex gap-2">
              {integration.connected ? (
                <>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Settings className="w-4 h-4" />
                    Configure
                  </Button>
                  <Button variant="secondary" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <Button size="sm" className="flex-1">
                  <Plus className="w-4 h-4" />
                  Connect
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { Phone, Plus, Globe, MapPin, Settings, MoreVertical } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';

const phoneNumbers = [
  { id: 1, number: '+1 (555) 123-4567', type: 'Toll-Free', country: 'US', flow: 'Main IVR', calls: 456, status: 'active' },
  { id: 2, number: '+1 (555) 987-6543', type: 'Local', country: 'US', flow: 'Support Queue', calls: 234, status: 'active' },
  { id: 3, number: '+44 20 7946 0958', type: 'Local', country: 'UK', flow: 'UK Support', calls: 89, status: 'active' },
  { id: 4, number: '+1 (555) 246-8135', type: 'Local', country: 'US', flow: null, status: 'available' },
];

export default function PhoneNumbers() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Phone Numbers</h1>
          <p className="text-gray-500">Manage your inbound and outbound phone numbers</p>
        </div>
        <Button size="lg">
          <Plus className="w-5 h-5" />
          Claim Number
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">4</p>
              <p className="text-sm text-gray-500">Total Numbers</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Globe className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">2</p>
              <p className="text-sm text-gray-500">Countries</p>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
              <Phone className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">779</p>
              <p className="text-sm text-gray-500">Calls Today</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Numbers List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Numbers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Number</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Type</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Country</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Flow</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Calls Today</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4">Status</th>
                  <th className="text-left text-xs font-bold text-gray-500 uppercase tracking-wider py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {phoneNumbers.map((phone) => (
                  <tr key={phone.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <span className="font-mono font-medium text-gray-900">{phone.number}</span>
                    </td>
                    <td className="py-4 px-4 text-gray-600">{phone.type}</td>
                    <td className="py-4 px-4">
                      <span className="flex items-center gap-1 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        {phone.country}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {phone.flow ? (
                        <span className="text-gray-900">{phone.flow}</span>
                      ) : (
                        <span className="text-gray-400 italic">Unassigned</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-gray-600">{phone.calls}</td>
                    <td className="py-4 px-4">
                      <span className={cn(
                        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold',
                        phone.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                      )}>
                        <div className={cn('w-1.5 h-1.5 rounded-full', phone.status === 'active' ? 'bg-emerald-500' : 'bg-blue-500')} />
                        {phone.status === 'active' ? 'Active' : 'Available'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Settings className="w-4 h-4 text-gray-400" />
                      </button>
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

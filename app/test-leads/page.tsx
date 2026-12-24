'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { getAnonymousId } from '@/lib/lead-tracking';
import { Button } from '@/components/ui/button';

export default function TestLeadsPage() {
  const [anonymousId, setAnonymousId] = useState('');
  const [leads, setLeads] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [surveys, setSurveys] = useState<any[]>([]);
  const [emails, setEmails] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const id = getAnonymousId();
    setAnonymousId(id);
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');

    try {
      const { data: leadsData, error: leadsError } = await supabase
        .from('leads')
        .select('*')
        .order('first_seen_at', { ascending: false })
        .limit(10);

      if (leadsError) throw leadsError;
      setLeads(leadsData || []);

      const { data: eventsData, error: eventsError } = await supabase
        .from('events')
        .select('*, leads(email, anonymous_id)')
        .order('occurred_at', { ascending: false })
        .limit(20);

      if (eventsError) throw eventsError;
      setEvents(eventsData || []);

      const { data: surveysData, error: surveysError } = await supabase
        .from('survey_submissions')
        .select('*, leads(email, anonymous_id)')
        .order('created_at', { ascending: false });

      if (surveysError) throw surveysError;
      setSurveys(surveysData || []);

      const { data: emailsData, error: emailsError } = await supabase
        .from('email_sends')
        .select('*, leads(email, anonymous_id)')
        .order('queued_at', { ascending: false });

      if (emailsError) throw emailsError;
      setEmails(emailsData || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearLocalStorage = () => {
    localStorage.removeItem('willcraft_anonymous_id');
    setAnonymousId('');
    alert('Anonymous ID cleared! Refresh the page to generate a new one.');
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Lead Tracking Test Dashboard</h1>
          <div className="bg-white rounded-lg p-6 mb-4">
            <h2 className="text-xl font-semibold mb-2">Your Anonymous ID</h2>
            <p className="font-mono text-sm bg-gray-100 p-3 rounded mb-3 break-all">
              {anonymousId || 'Not set'}
            </p>
            <div className="flex gap-3">
              <Button onClick={fetchData} disabled={loading}>
                {loading ? 'Loading...' : 'Fetch All Data'}
              </Button>
              <Button onClick={clearLocalStorage} variant="outline">
                Clear Anonymous ID
              </Button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded mb-4">
              <strong>Error:</strong> {error}
              <p className="text-sm mt-2">
                This usually means RLS policies are blocking the query. You need to be
                authenticated as an admin user to view this data.
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6">
          <section className="bg-white rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Leads ({leads.length})
            </h2>
            {leads.length === 0 ? (
              <p className="text-gray-500">No leads yet. Complete the quiz or early access form to create one.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Anonymous ID</th>
                      <th className="text-left p-2">Email</th>
                      <th className="text-left p-2">Wants Playbook</th>
                      <th className="text-left p-2">UTM Source</th>
                      <th className="text-left p-2">First Seen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.id} className="border-b hover:bg-gray-50">
                        <td className="p-2 font-mono text-xs">{lead.anonymous_id.substring(0, 20)}...</td>
                        <td className="p-2">{lead.email || '-'}</td>
                        <td className="p-2">{lead.wants_playbook ? '✓' : '-'}</td>
                        <td className="p-2">{lead.utm_source || '-'}</td>
                        <td className="p-2">{new Date(lead.first_seen_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="bg-white rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Events ({events.length})
            </h2>
            {events.length === 0 ? (
              <p className="text-gray-500">No events tracked yet.</p>
            ) : (
              <div className="space-y-2">
                {events.map((event) => (
                  <div key={event.id} className="border rounded p-3 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-semibold">{event.name}</span>
                        {event.leads && (
                          <span className="text-sm text-gray-600 ml-2">
                            ({event.leads.email || event.leads.anonymous_id?.substring(0, 15)})
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(event.occurred_at).toLocaleString()}
                      </span>
                    </div>
                    {event.properties && (
                      <pre className="text-xs bg-gray-100 p-2 mt-2 rounded overflow-x-auto">
                        {JSON.stringify(event.properties, null, 2)}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Survey Submissions ({surveys.length})
            </h2>
            {surveys.length === 0 ? (
              <p className="text-gray-500">No survey submissions yet.</p>
            ) : (
              <div className="space-y-3">
                {surveys.map((survey) => (
                  <div key={survey.id} className="border rounded p-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <strong>Lead:</strong> {survey.leads?.email || survey.leads?.anonymous_id?.substring(0, 15)}
                      </div>
                      <div>
                        <strong>Life Stage:</strong> {survey.life_stage}
                      </div>
                      <div>
                        <strong>Finance Stage:</strong> {survey.finance_stage}
                      </div>
                      <div>
                        <strong>Awareness:</strong> {survey.awareness}
                      </div>
                      <div className="col-span-2">
                        <strong>Dependents:</strong> {survey.dependents?.join(', ') || 'none'}
                      </div>
                      <div className="col-span-2 text-xs text-gray-500">
                        {new Date(survey.created_at).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Email Queue ({emails.length})
            </h2>
            {emails.length === 0 ? (
              <p className="text-gray-500">No emails queued yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">To</th>
                      <th className="text-left p-2">Template</th>
                      <th className="text-left p-2">Status</th>
                      <th className="text-left p-2">Queued At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {emails.map((email) => (
                      <tr key={email.id} className="border-b hover:bg-gray-50">
                        <td className="p-2">{email.to_email}</td>
                        <td className="p-2 font-mono text-xs">{email.template}</td>
                        <td className="p-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            email.status === 'queued' ? 'bg-yellow-100 text-yellow-800' :
                            email.status === 'sent' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {email.status}
                          </span>
                        </td>
                        <td className="p-2">{new Date(email.queued_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold mb-2">Testing Instructions</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm">
            <li>Go to the homepage and complete the "Are You Will-Ready?" quiz</li>
            <li>Visit the /early-access page and submit the form</li>
            <li>Return to this page and click "Fetch All Data"</li>
            <li>You should see your lead, events, survey submission, and queued emails</li>
            <li>Try adding UTM parameters to the URL: ?utm_source=test&utm_campaign=demo</li>
          </ol>
          <p className="text-sm text-gray-600 mt-4">
            <strong>Note:</strong> If you see an RLS error, it means the database policies are working correctly.
            Only authenticated admin users can view all leads. The app itself can still create and update leads.
          </p>
        </div>
      </div>
    </div>
  );
}

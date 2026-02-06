import React, { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import { nuker } from '../../utils/nuker';

const DebugDashboard: React.FC = () => {
    const [report, setReport] = useState<any>({});
    const [loading, setLoading] = useState(true);

    const runDiagnostics = async () => {
        setLoading(true);
        const results: any = {};

        // 1. Browser Info
        results.userAgent = navigator.userAgent;
        results.cookiesEnabled = navigator.cookieEnabled;
        results.serviceWorkers = 'serviceWorker' in navigator
            ? (await navigator.serviceWorker.getRegistrations()).length
            : 'Not Supported';

        // 2. Storage
        results.localStorageKeys = Object.keys(localStorage);
        results.sessionStorageKeys = Object.keys(sessionStorage);

        // 3. Supabase Auth
        const { data: { session } } = await supabase.auth.getSession();
        results.authSession = session ? 'Creating Session...' : 'No Session';
        results.userEmail = session?.user?.email;

        // 4. Database Connectivity
        try {
            const start = performance.now();
            const { error, count } = await supabase.from('content').select('*', { count: 'exact', head: true });
            const duration = performance.now() - start;

            results.dbConnection = error ? 'FAILED' : 'SUCCESS';
            results.dbPingTime = `${Math.round(duration)}ms`;
            results.postCount = count;
            if (error) results.dbError = error.message;
        } catch (err: any) {
            results.dbConnection = 'CRITICAL FAILURE';
            results.dbException = err.message;
        }

        setReport(results);
        setLoading(false);
    };

    useEffect(() => {
        runDiagnostics();
    }, []);

    return (
        <div className="min-h-screen bg-black text-green-400 p-8 font-mono overflow-auto">
            <h1 className="text-2xl mb-4 border-b border-green-800 pb-2">MAISON SYSTEM DIAGNOSTICS</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h2 className="text-white mb-2">STATUS: {loading ? 'RUNNING...' : 'COMPLETE'}</h2>

                    <pre className="bg-gray-900 p-4 rounded border border-green-900 text-xs overflow-x-auto">
                        {JSON.stringify(report, null, 2)}
                    </pre>

                    <div className="mt-6 flex gap-4">
                        <button
                            onClick={runDiagnostics}
                            className="px-4 py-2 bg-blue-900 text-white hover:bg-blue-700"
                        >
                            Re-Run Test
                        </button>

                        <button
                            onClick={() => nuker()}
                            className="px-4 py-2 bg-red-900 text-white hover:bg-red-700 animate-pulse"
                        >
                            NUKE LOCAL STATE (Fix Login)
                        </button>
                    </div>
                </div>

                <div>
                    <h2 className="text-white mb-2">TROUBLESHOOTING GUIDE</h2>
                    <ul className="text-sm space-y-2 text-gray-400">
                        <li><strong className="text-white">DB Connection Failed?</strong> Check if your IP is blocked or if RLS policies are preventing anonymous access.</li>
                        <li><strong className="text-white">Auth Loop?</strong> Click "NUKE LOCAL STATE". This clears all local tokens.</li>
                        <li><strong className="text-white">Service Worker Count {'>'} 0?</strong> This is bad locally. Nuke it.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default DebugDashboard;

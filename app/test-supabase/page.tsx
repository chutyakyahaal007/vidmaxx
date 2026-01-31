'use client'

import { useSupabase } from '@/components/providers/supabase-provider'
import { useEffect, useState } from 'react'

export default function TestSupabase() {
    const { supabase } = useSupabase()
    const [status, setStatus] = useState<string>('Connecting...')
    const [session, setSession] = useState<any>(null)

    useEffect(() => {
        async function checkConnection() {
            try {
                const { data, error } = await supabase.auth.getSession()
                if (error) {
                    setStatus(`Error: ${error.message}`)
                } else {
                    setSession(data.session)
                    setStatus('Connected (Client initialized)')
                }
            } catch (e: any) {
                setStatus(`Exception: ${e.message}`)
            }
        }
        checkConnection()
    }, [supabase])

    return (
        <div className="p-10 font-sans">
            <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>
            <div className="p-4 border rounded bg-gray-50">
                <p><strong>Status:</strong> {status}</p>
                <p><strong>Session:</strong> {session ? 'Active' : 'None'}</p>
            </div>
            <p className="mt-4 text-sm text-gray-500">
                If status is "Connected", the client is successfully initialized.
                "None" session is expected if not logged in.
            </p>
        </div>
    )
}

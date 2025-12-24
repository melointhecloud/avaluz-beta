import type { User } from '@supabase/supabase-js'
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { supabaseService } from '@/services/supabase.service'

interface IProfile {
    id: string
    email: string | null
    credits: number
}

interface IAuthContextData {
    user: User | null
    profile: IProfile | null
    loading: boolean
}

const AuthContext = createContext<IAuthContextData>(
    {} as IAuthContextData
)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null)
    const [profile, setProfile] = useState<IProfile | null>(null)
    const [loading, setLoading] = useState(true)

    const loadUserAndProfile = async (user: User | null) => {
        setUser(user)

        if (!user) {
            setProfile(null)
            return
        }

        try {
            const profile = await supabaseService.getMyProfile()
            setProfile(profile)
        } catch (err) {
            console.error('Erro ao carregar profile:', err)
            setProfile(null)
        }
    }

    useEffect(() => {
        let mounted = true

        supabase.auth.getSession().then(async ({ data }) => {
            if (!mounted) return
            await loadUserAndProfile(data.session?.user ?? null)
            setLoading(false)
        })

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                if (!mounted) return
                setLoading(true)
                await loadUserAndProfile(session?.user ?? null)
                setLoading(false)
            }
        )

        return () => {
            mounted = false
            subscription.unsubscribe()
        }
    }, [])

    return (
        <AuthContext.Provider value={{ user, profile, loading }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)

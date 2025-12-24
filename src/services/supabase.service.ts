import { supabase } from "@/integrations/supabase/client";

export const supabaseService = {
    loginWithEmail: async (email: string, password: string) => {
        const { error } =
            await supabase.auth.signInWithPassword({
                email,
                password,
            });

        if (error) throw error;
    },

    signUpWithEmail: async (
        email: string,
        password: string,
    ) => {
        const { data, error } =
            await supabase.auth.signUp({
                email,
                password,
            })

        if (error) throw error

        const user = data.user

        if (!user) {
            throw new Error('Usuário não retornado no cadastro')
        }

        // cria o profile
        const { error: profileError } =
            await supabase.from('profiles').insert({
                id: user.id,
                email: user.email,
                credits: 0,
            })

        if (profileError) throw profileError;

        return user;
    },


    getMyProfile: async () => {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .single();

        if (error) throw error;

        return data;
    }

};

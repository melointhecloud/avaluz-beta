import React, { useState } from 'react'
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ChartBar,
    FileText,
    Building2,
} from 'lucide-react'

import logoAvaluz from '@/assets/avaluz-logo.png'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { supabaseService } from '@/services/supabase.service'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signUpSchema, type SignUpFormData } from '@/validators/SignUp'
import { showSuccess } from '@/lib/sonner'
import { useNavigate } from 'react-router-dom'

const SignUp: React.FC = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignUpFormData>({
        resolver: zodResolver(signUpSchema),
    })

    const onSubmit = async (data: SignUpFormData) => {
        try {
            await supabaseService.signUpWithEmail(
                data.email,
                data.password,
            )

            showSuccess("Conta criada com sucesso!");
            navigate("/auth/login");

        } catch (error: any) {
            alert(error.message ?? 'Houve um erro interno ao criar conta.');
        }
    }

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
            {/* LEFT / BRANDING */}
            <aside className="hidden lg:flex relative bg-[#0A3F74] text-white overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0A3F74] via-[#0B1F33] to-[#0A3F74]" />

                <div className="relative z-10 flex flex-col justify-between p-12 w-full">
                    {/* logo */}
                    <div>
                        <img
                            src={logoAvaluz}
                            alt="Avaluz"
                            className="h-12 w-auto"
                        />
                    </div>

                    {/* hero */}
                    <div className="space-y-8 max-w-xl">
                        <h1 className="font-heading text-[48px] leading-tight font-extrabold">
                            Transforme visitas em{' '}
                            <span className="text-[#DF6009]">
                                propostas profissionais
                            </span>
                            .
                        </h1>

                        <p className="font-body text-lg text-white/80">
                            Crie sua conta e comece a gerar avaliações de imóveis,
                            análises de mercado e relatórios PDF prontos para o
                            cliente.
                        </p>

                        <div className="space-y-4 pt-4">
                            <Feature
                                icon={<ChartBar className="w-5 h-5" />}
                                text="Avaliações baseadas em dados reais"
                            />
                            <Feature
                                icon={<FileText className="w-5 h-5" />}
                                text="Relatórios claros e profissionais"
                            />
                            <Feature
                                icon={<Building2 className="w-5 h-5" />}
                                text="Mais autoridade na negociação"
                            />
                        </div>
                    </div>

                    {/* testimonial */}
                    <div className="bg-white/10 backdrop-blur rounded-xl p-6 max-w-sm">
                        <p className="font-body text-sm italic text-white/90">
                            “O cliente confia quando você mostra dados. O AvaLuz
                            faz isso por você.”
                        </p>

                        <div className="mt-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#DF6009]/20 flex items-center justify-center">
                                <span className="text-[#DF6009] font-bold">+</span>
                            </div>
                            <div>
                                <p className="font-body text-sm font-medium">
                                    Plataforma profissional
                                </p>
                                <p className="text-xs text-white/70">
                                    feita para o mercado imobiliário
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* RIGHT / FORM */}
            <main className="flex items-center justify-center bg-[#F8FAFC] px-6 py-12">
                <div className="w-full max-w-md space-y-8">
                    {/* mobile logo */}
                    <div className="lg:hidden flex justify-center">
                        <img
                            src={logoAvaluz}
                            alt="Avaluz"
                            className="h-10 w-auto"
                        />
                    </div>

                    {/* header */}
                    <div className="text-center space-y-2">
                        <h2 className="font-heading text-3xl font-bold text-[#0F172A]">
                            Criar conta
                        </h2>
                        <p className="font-body text-[#64748B]">
                            Comece a usar o AvaLuz hoje mesmo
                        </p>
                    </div>

                    {/* social buttons */}
                    <div className="space-y-3">
                        <Button
                            variant="outline"
                            size="lg"
                            className="w-full gap-3"
                        >
                            <span className="text-base">G</span>
                            Cadastrar com Google
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="w-full gap-3"
                        >
                            <span className="text-base">f</span>
                            Cadastrar com Facebook
                        </Button>
                    </div>

                    {/* divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200" />
                        </div>
                        <div className="relative flex justify-center">
                            <span className="bg-[#F8FAFC] px-4 text-xs uppercase text-[#64748B] font-body">
                                ou crie com email
                            </span>
                        </div>
                    </div>

                    {/* form */}
                    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                        <div className="space-y-2">
                            <Label className="font-body">Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
                                <Input
                                    placeholder="seu@email.com"
                                    className="pl-12"
                                    {...register('email')}
                                />
                            </div>
                            {errors.email && (
                                <p className="text-sm text-red-500">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label className="font-body">Senha</Label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
                                <Input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Crie uma senha segura"
                                    className="pl-12 pr-12"
                                    {...register('password')}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-sm text-red-500">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label className="font-body">
                                Confirmar senha
                            </Label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
                                <Input
                                    type="password"
                                    placeholder="Repita a senha"
                                    className="pl-12"
                                    {...register('confirmPassword')}
                                />
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-sm text-red-500">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            disabled={isSubmitting}
                            className="w-full bg-[#DF6009] hover:bg-[#DF6009]/90 text-white"
                        >
                            {isSubmitting ? 'Criando conta...' : 'Criar conta'}
                        </Button>
                    </form>

                    {/* footer */}
                    <p className="text-center text-sm text-[#64748B] font-body">
                        Já tem uma conta?{' '}
                        <button className="text-[#DF6009] font-medium hover:underline">
                            <a href="/auth/signin">Entrar</a>
                        </button>
                    </p>
                </div>
            </main>
        </div>
    )
}

/* ------------------------------------------------------------------ */

const Feature = ({
    icon,
    text,
}: {
    icon: React.ReactNode
    text: string
}) => (
    <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
            {icon}
        </div>
        <span className="font-body text-white/90">
            {text}
        </span>
    </div>
)

export default SignUp;

# 📂 Estrutura do Projeto

Este documento detalha a arquitetura de pastas e a organização dos arquivos do projeto **Avaluz App**. A estrutura foi desenhada visando escalabilidade, separação de responsabilidades e facilidade de manutenção.

## 💡Visualização da Árvore

```text
src/
├── components/         # Componentes visuais reutilizáveis
│   └── ui/             # Componentes de UI genéricos (botões, inputs, avisos)
├── contexts/           # Gerenciamento de estado global (Context API)
├── integrations/       # Configuração de serviços externos
│   └── supabase/       # Inicialização do cliente Supabase
├── lib/                # Funções utilitárias e configurações de bibliotecas
├── pages/              # As "telas" da aplicação
├── routes/             # Configuração de rotas e navegação
├── services/           # Camada de lógica de negócios e chamadas à API
├── validators/         # Schemas de validação de dados (formulários)
├── App.tsx             # Componente raiz da aplicação
├── main.tsx            # Ponto de entrada (Entry point)
└── index.css           # Estilos globais
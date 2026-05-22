# Dynamic Form App CP3

O objetivo do projeto é criar um aplicativo mobile capaz de gerar formulários dinamicamente a partir de uma estrutura JSON.

## Alunos

- **Thamiris Almeida Soares da Silva** — RM559155
- **Werbeth Kauan Aires Nunes** — RM559067

## Descrição

O aplicativo simula um cenário real de aplicações profissionais, onde os campos de um formulário são definidos em um arquivo de configuração JSON e renderizados automaticamente na tela.

O formulário permite preencher dados do usuário, validar campos obrigatórios, salvar as informações localmente com AsyncStorage, recuperar os dados ao abrir o app novamente e limpar os dados salvos.

## Tecnologias utilizadas

- React Native
- Expo SDK 55
- TypeScript
- AsyncStorage
- React Hooks
- StyleSheet
- Flexbox

## Funcionalidades

- Geração dinâmica de formulário a partir de JSON
- Renderização automática dos campos conforme o tipo definido
- Controle de valor de cada campo
- Validação de campos obrigatórios
- Exibição dos dados após o envio
- Persistência local com AsyncStorage
- Recuperação dos dados ao abrir o aplicativo
- Limpeza dos dados salvos
- Funcionamento em Android, iOS e Web

## Tipos de campos implementados

- text
- email
- password
- number
- multiline / textarea
- select / combo
- radio
- checkbox
- switch
- date

## Hooks utilizados

- useState
- useEffect
- useMemo
- useCallback

## Estrutura de pastas

```txt
dynamic-form-app-cp3/
├── src/
│   ├── components/
│   │   └── DynamicField.tsx
│   ├── config/
│   │   └── formConfig.ts
│   ├── screens/
│   │   └── HomeScreen.tsx
│   ├── services/
│   │   └── storage.ts
│   ├── types/
│   │   └── form.ts
│   └── utils/
│       └── validation.ts
├── App.tsx
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md

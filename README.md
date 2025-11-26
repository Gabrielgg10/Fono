# Fono Feliciano - Sistema de Gestão de Pacientes

Um sistema web simples e funcional para gerenciar informações de pacientes em fonoaudiologia, desenvolvido com **HTML, CSS e JavaScript puro**.

## 📋 Características

- ✅ **Cadastro de Pacientes**: Adicione novos pacientes com nome, idade, deficiência e descrição do processo
- ✅ **Listagem de Pacientes**: Visualize todos os pacientes cadastrados em cards organizados
- ✅ **Edição de Dados**: Atualize as informações dos pacientes
- ✅ **Exclusão de Pacientes**: Remova pacientes do sistema
- ✅ **Autenticação Simples**: Sistema de login básico
- ✅ **Armazenamento Local**: Dados salvos no navegador (localStorage)
- ✅ **Design Responsivo**: Funciona em desktop, tablet e mobile
- ✅ **Interface Amigável**: Design moderno e intuitivo

## 🚀 Como Usar

### 1. Preparação

Extraia os arquivos em uma pasta no seu computador:
```
fono_feliciano/
├── index.html
├── login.html
├── styles.css
├── script.js
└── README.md
```

### 2. Abrir o Projeto

Você tem 3 opções:

**Opção A: Abrir diretamente no navegador**
- Clique duas vezes em `login.html`
- Ou arraste o arquivo para o navegador

**Opção B: Usar Visual Studio Code**
1. Abra a pasta no VS Code
2. Instale a extensão "Live Server"
3. Clique com botão direito em `login.html`
4. Selecione "Open with Live Server"

**Opção C: Usar um servidor local (Python)**
```bash
# Python 3
python -m http.server 8000

# Depois acesse: http://localhost:8000/login.html
```

### 3. Fazer Login

- **Nome de Usuário**: Digite qualquer nome (mínimo 3 caracteres)
- **Senha**: Digite qualquer senha (mínimo 4 caracteres)
- Clique em "Fazer Login"

### 4. Usar o Sistema

**Adicionar Paciente:**
1. Clique no botão "+ Novo Paciente"
2. Preencha os dados:
   - Nome do Paciente
   - Idade
   - Deficiência
   - Descrição do Processo
3. Clique em "Cadastrar Paciente"

**Editar Paciente:**
1. Clique no botão "✏️ Editar" no card do paciente
2. Modifique os dados
3. Clique em "Salvar Alterações"

**Remover Paciente:**
1. Clique no botão "🗑️ Remover" no card do paciente
2. Confirme a exclusão

**Sair:**
1. Clique em "Sair" no canto superior direito

## 📁 Estrutura de Arquivos

```
├── login.html          # Página de login
├── index.html          # Página principal (sistema)
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md           # Este arquivo
```

## 💾 Armazenamento de Dados

Os dados são armazenados no **localStorage** do navegador, o que significa:

✅ **Vantagens:**
- Dados persistem entre sessões
- Não precisa de servidor
- Rápido e seguro localmente

⚠️ **Limitações:**
- Dados são perdidos se você limpar o cache do navegador
- Dados não são sincronizados entre dispositivos
- Limite de ~5-10MB por domínio

## 🎨 Personalização

### Mudar Cores

Abra `styles.css` e procure pela seção `:root`:

```css
:root {
    --primary-color: #4f46e5;      /* Cor principal (azul) */
    --danger-color: #ef4444;       /* Cor de perigo (vermelho) */
    --success-color: #10b981;      /* Cor de sucesso (verde) */
    /* ... outras cores ... */
}
```

### Mudar Logo

No `index.html` e `login.html`, procure por:
```html
<div class="logo">🎤</div>
```

Substitua o emoji por outro ou por uma imagem:
```html
<img src="seu-logo.png" alt="Logo" class="logo">
```

### Mudar Título

Procure por `<title>` em ambos os arquivos HTML e altere.

## 🔒 Segurança

⚠️ **Importante:** Este sistema é para uso local/educacional. Para um sistema em produção:

- Implemente autenticação real (OAuth, JWT, etc.)
- Use um banco de dados real (MySQL, PostgreSQL, etc.)
- Implemente validação de dados no servidor
- Use HTTPS
- Implemente controle de acesso baseado em papéis

## 🐛 Troubleshooting

**Problema: "Arquivo não encontrado"**
- Certifique-se de que todos os 4 arquivos estão na mesma pasta
- Verifique os nomes dos arquivos (case-sensitive)

**Problema: "Estilos não carregam"**
- Recarregue a página (Ctrl+F5 ou Cmd+Shift+R)
- Verifique se `styles.css` está na mesma pasta

**Problema: "Dados desaparecem"**
- Você pode ter limpado o cache do navegador
- Dados no localStorage são específicos por domínio/porta

**Problema: "Login não funciona"**
- Certifique-se de que JavaScript está habilitado
- Tente abrir em outro navegador

## 📱 Compatibilidade

✅ Chrome/Chromium
✅ Firefox
✅ Safari
✅ Edge
✅ Opera

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique o console do navegador (F12 → Console)
2. Verifique se todos os arquivos estão no lugar correto
3. Tente em outro navegador

## 📝 Licença

Este projeto é fornecido como está para uso pessoal e educacional.

---

**Desenvolvido com ❤️ para Fono Feliciano**

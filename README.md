# Sistema de Configuração de Painel Elétrico

Sistema web para desenvolvimento de layout de painéis elétricos com geração automática de coordenadas de furação em formato JSON.

![Status](https://img.shields.io/badge/Status-Funcional-brightgreen)
![Versão](https://img.shields.io/badge/Versão-2.0.0-blue)

## 📋 Sobre o Projeto

Sistema desenvolvido para auxiliar na montagem de painéis elétricos, permitindo:
- ✅ Criação visual de layouts com canaletas e trilhos DIN
- ✅ Posicionamento intuitivo via drag & drop
- ✅ Cálculo automático de pontos de furação
- ✅ Geração de JSON com todas as coordenadas
- ✅ Download do arquivo JSON
- ✅ Gerenciamento de manutenção preventiva

## ✨ Funcionalidades Principais

### 1. Configurador de Painel
**Tamanhos de Painel Disponíveis:**
- 50x50 cm (500x500 mm)
- 40x60 cm (400x600 mm)
- 30x20 cm (300x200 mm)
- 80x60 cm (800x600 mm)
- 40x50 cm (400x500 mm)

### 2. Componentes

#### Canaletas
- **Larguras padrão comerciais:** 20mm, 30mm, 50mm, 80mm
- Comprimento configurável
- Orientação horizontal ou vertical

#### Trilho DIN
- **Largura fixa:** 35mm (conforme norma)
- Comprimento configurável
- Orientação horizontal ou vertical

### 3. Pontos de Furação
O sistema calcula automaticamente os pontos de furação com base nas seguintes regras:
- **Pontos nas extremidades:** 20mm das bordas
- **Pontos intermediários:** A cada 200mm
- Pontos centralizados na largura do componente

### 4. Geração de JSON
- Exportação completa do layout
- Coordenadas de todos os componentes
- Pontos de furação calculados
- Download automático do arquivo

### 5. Sistema de Manutenção
- Cadastro de peças e intervalos de manutenção
- Alertas automáticos quando a manutenção se aproxima
- Alertas críticos para manutenções atrasadas
- Dashboard com estatísticas
- Exportação de dados

## 🚀 Como Usar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd projeto-encerramento-mecatronica
```

2. Instale as dependências:
```bash
npm install
```

3. Execute em modo desenvolvimento:
```bash
npm run dev
```

4. Acesse no navegador:
```
http://localhost:4321
```

### Build para Produção

```bash
npm run build
npm run preview
```

## 📖 Guia de Uso Rápido

### Criando um Layout

1. **Selecione o tamanho do painel**
   - Escolha um dos tamanhos disponíveis no dropdown
   - O painel aparecerá na tela imediatamente

2. **Adicione componentes**
   - Clique em "Adicionar Trilho DIN" ou "Adicionar Canaleta"
   - Configure no modal:
     - Posição X e Y inicial
     - Largura (apenas para canaletas, trilho é fixo em 35mm)
     - Comprimento
     - Orientação (horizontal ou vertical)

3. **Posicione os componentes**
   - Arraste os componentes para a posição desejada
   - Os pontos vermelhos indicam onde serão feitos os furos
   - Use o botão X vermelho para deletar componentes

4. **Gere o JSON**
   - Clique em "📥 Baixar JSON" para fazer download do arquivo
   - Ou use "📄 Ver JSON no Console" para visualizar os dados

## 🔧 Tecnologias Utilizadas

- **Framework:** Astro 5.x
- **Frontend:** React 18
- **Estilização:** CSS3 + Tailwind CSS
- **Drag & Drop:** SVG nativo com eventos de mouse

## 📊 Formato do JSON Gerado

```json
{
  "board": {
    "width": 500,
    "height": 500
  },
  "items": [
    {
      "id": 1234567890,
      "type": "trilho",
      "orientation": "horizontal",
      "position": { "x": 20, "y": 50 },
      "dimensions": { "width": 300, "height": 35 },
      "drillingPoints": [
        { "x": 40, "y": 67.5 },
        { "x": 240, "y": 67.5 },
        { "x": 300, "y": 67.5 }
      ]
    },
    {
      "id": 1234567891,
      "type": "canaleta",
      "orientation": "vertical",
      "position": { "x": 50, "y": 100 },
      "dimensions": { "width": 50, "height": 400 },
      "drillingPoints": [
        { "x": 75, "y": 120 },
        { "x": 75, "y": 320 },
        { "x": 75, "y": 480 }
      ]
    }
  ],
  "totalDrillingPoints": 6
}
```

### Estrutura dos Dados

| Campo | Descrição |
|-------|-----------|
| `board.width` | Largura do painel em mm |
| `board.height` | Altura do painel em mm |
| `items[].id` | ID único do componente |
| `items[].type` | Tipo: "trilho" ou "canaleta" |
| `items[].orientation` | "horizontal" ou "vertical" |
| `items[].position` | Coordenadas X,Y do canto superior esquerdo |
| `items[].dimensions` | Largura e altura do componente |
| `items[].drillingPoints` | Array de coordenadas X,Y para furação |
| `totalDrillingPoints` | Total de pontos de furação no painel |

## 🐛 Correções Implementadas (v2.0.0)

### ✅ Problemas Resolvidos:

1. **Orientação invertida corrigida**
   - Horizontal agora exibe corretamente (largura = comprimento)
   - Vertical agora exibe corretamente (altura = comprimento)

2. **Trilho DIN com largura fixa**
   - Sempre 35mm, não permite alteração

3. **Tamanhos de canaleta corrigidos**
   - Agora usa padrões comerciais: 20mm, 30mm, 50mm, 80mm

4. **Tamanhos de painel corrigidos**
   - Implementados conforme proposta: 50x50, 40x60, 30x20, 80x60, 40x50

5. **Board aparece ao selecionar**
   - Visualização imediata do painel após seleção

6. **Drag & Drop implementado**
   - Arraste suave dos componentes
   - Limites dentro do painel

7. **Geração de coordenadas implementada**
   - 20mm das extremidades
   - Pontos a cada 200mm

8. **Sistema simplificado**
   - Sem dependências desnecessárias
   - Foco na geração de JSON

## 📁 Estrutura do Projeto

```
projeto-encerramento-mecatronica/
├── src/
│   ├── components/
│   │   ├── BoardApp.jsx          # Componente principal
│   │   └── board.css              # Estilos
│   ├── pages/
│   │   ├── index.astro            # Página do configurador
│   │   └── maintenance.astro      # Página de manutenção
│   └── styles.css                 # Estilos globais
├── package.json
├── README.md
├── GUIA_USO.md                    # Guia detalhado
└── CHANGELOG.md                    # Histórico de versões
```

## 🎨 Interface

- **Design moderno e responsivo**
- **Cores intuitivas:**
  - Azul (#3b82f6) - Trilho DIN
  - Laranja (#f59e0b) - Canaletas
  - Vermelho - Pontos de furação
- **Feedback visual em todas as ações**
- **Animações suaves**

## 💡 Exemplo de Uso Completo

```javascript
// 1. Selecione o painel: 50x50 cm

// 2. Adicione um trilho DIN horizontal:
// - Posição X: 50mm
// - Posição Y: 100mm
// - Comprimento: 400mm
// - Orientação: Horizontal

// 3. Adicione uma canaleta vertical:
// - Posição X: 100mm
// - Posição Y: 50mm
// - Largura: 50mm
// - Comprimento: 400mm
// - Orientação: Vertical

// 4. Ajuste as posições arrastando

// 5. Clique em "Baixar JSON"

// Resultado: arquivo painel_500x500_2025-01-XX.json
```

## 📝 Dicas de Uso

### Para Obter Melhores Resultados:

1. **Planeje antes:** Desenhe o layout no papel primeiro
2. **Use margens:** Deixe pelo menos 20mm de borda
3. **Organize:** Use a canaleta superior como referência
4. **Espaçamento:** Mantenha 40-50mm entre componentes paralelos
5. **Valide:** Verifique o total de pontos de furação antes de baixar

### Cálculo Rápido de Centralização:

Para centralizar um componente horizontalmente:
```
Posição X = (Largura do Painel - Comprimento do Componente) / 2
```

Exemplo:
- Painel: 500mm
- Componente: 300mm
- X = (500 - 300) / 2 = 100mm

## 🔧 Solução de Problemas

### O painel não aparece ao selecionar
- **Solução:** Limpe o cache do navegador (Ctrl+Shift+Del)
- Recarregue com Ctrl+F5

### Componente sai fora do painel
- **Solução:** Arraste de volta ou ajuste a posição no modal
- O sistema não permite que componentes saiam completamente

### Poucos pontos de furação
- **Componentes < 240mm:** Terão apenas 2 pontos (extremidades)
- **Solução:** Aumente o comprimento para ≥ 240mm para ter 3+ pontos

### Não consigo baixar o JSON
- Verifique se há componentes no painel
- Tente usar "Ver JSON no Console" primeiro
- Verifique as permissões de download do navegador

## 🎓 Casos de Uso

### Painel Residencial Simples
- Painel: 40x50 cm
- 2 trilhos DIN
- 1 canaleta superior
- Total: ~8-10 pontos de furação

### Painel Industrial
- Painel: 80x60 cm
- 4 trilhos DIN
- Canaletas em moldura
- Total: ~20-25 pontos de furação

### Quadro de Distribuição
- Painel: 50x50 cm
- 3 trilhos DIN horizontais
- Canaletas laterais
- Total: ~12-15 pontos de furação

## 🚀 Próximas Melhorias Sugeridas

- [ ] Importação de layouts salvos
- [ ] Templates pré-configurados
- [ ] Zoom in/out no canvas
- [ ] Régua com medidas
- [ ] Histórico de ações (undo/redo)
- [ ] Modo escuro
- [ ] Impressão otimizada
- [ ] Exportação em PDF

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é parte do Projeto de Encerramento do Curso de Mecatrônica.

## 👥 Autores

Desenvolvido como projeto de conclusão de curso.

## 📞 Suporte

Para dúvidas ou problemas:
- Consulte o `GUIA_USO.md` para exemplos detalhados
- Abra uma issue no repositório

---

**Última atualização:** Janeiro 2025  
**Versão:** 2.0.0 - Sistema simplificado e funcional  

✨ **Pronto para usar!** Basta selecionar o painel e começar a criar seu layout!
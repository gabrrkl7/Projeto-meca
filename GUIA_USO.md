# 📘 Guia Prático de Uso - Sistema de Painel Elétrico

## 🎯 Índice
1. [Exemplo Básico - Painel Simples](#exemplo-1-painel-simples)
2. [Exemplo Intermediário - Painel com Múltiplas Canaletas](#exemplo-2-painel-com-múltiplas-canaletas)
3. [Exemplo Avançado - Painel Completo](#exemplo-3-painel-completo)
4. [Dicas e Boas Práticas](#dicas-e-boas-práticas)
5. [Solução de Problemas Comuns](#solução-de-problemas)

---

## Exemplo 1: Painel Simples

### Objetivo
Criar um painel básico 50x50cm com um trilho DIN horizontal.

### Passo a Passo

**1. Selecionar o Painel**
```
Tamanho: 50x50 cm (500x500 mm)
```

**2. Adicionar Trilho DIN**
- Clique em "Adicionar Trilho DIN"
- Configure:
  - Posição X: `50` mm
  - Posição Y: `100` mm
  - Comprimento: `400` mm
  - Orientação: `Horizontal`

**3. Resultado Esperado**
- Trilho de 400mm de comprimento × 35mm de largura
- 3 pontos de furação:
  - Ponto 1: 20mm da extremidade esquerda
  - Ponto 2: No centro (200mm)
  - Ponto 3: 20mm da extremidade direita

**4. JSON Gerado**
```json
{
  "board": { "width": 500, "height": 500 },
  "items": [{
    "id": 1234567890,
    "type": "trilho",
    "orientation": "horizontal",
    "position": { "x": 50, "y": 100 },
    "dimensions": { "width": 400, "height": 35 },
    "drillingPoints": [
      { "x": 70, "y": 117.5 },
      { "x": 270, "y": 117.5 },
      { "x": 430, "y": 117.5 }
    ]
  }],
  "totalDrillingPoints": 3
}
```

---

## Exemplo 2: Painel com Múltiplas Canaletas

### Objetivo
Criar um painel 80x60cm com sistema de canaletas organizadas.

### Passo a Passo

**1. Selecionar o Painel**
```
Tamanho: 80x60 cm (800x600 mm)
```

**2. Adicionar Canaleta Superior (Horizontal)**
- Posição X: `20` mm
- Posição Y: `20` mm
- Largura: `50` mm
- Comprimento: `760` mm
- Orientação: `Horizontal`

**3. Adicionar Canaleta Lateral Esquerda (Vertical)**
- Posição X: `20` mm
- Posição Y: `90` mm
- Largura: `30` mm
- Comprimento: `490` mm
- Orientação: `Vertical`

**4. Adicionar Canaleta Lateral Direita (Vertical)**
- Posição X: `750` mm
- Posição Y: `90` mm
- Largura: `30` mm
- Comprimento: `490` mm
- Orientação: `Vertical`

**5. Adicionar Canaleta Inferior (Horizontal)**
- Posição X: `20` mm
- Posição Y: `560` mm
- Largura: `50` mm
- Comprimento: `760` mm
- Orientação: `Horizontal`

**6. Resultado**
- Layout em formato de moldura
- Total de 24 pontos de furação aproximadamente
- Estrutura completa de suporte

---

## Exemplo 3: Painel Completo

### Objetivo
Criar um painel profissional 40x60cm com trilhos DIN e canaletas organizadas.

### Layout Proposto

```
┌──────────────────────────────┐
│  Canaleta 80mm (Horizontal)  │ ← Superior
├──────────────────────────────┤
│                              │
│  Trilho DIN 1 (Horizontal)   │ ← Área de montagem 1
│                              │
│  Trilho DIN 2 (Horizontal)   │ ← Área de montagem 2
│                              │
│  Trilho DIN 3 (Horizontal)   │ ← Área de montagem 3
│                              │
├──────────────────────────────┤
│  Canaleta 50mm (Horizontal)  │ ← Inferior
└──────────────────────────────┘
```

### Configuração Detalhada

**Painel Base**
- Tamanho: 40x60 cm (400x600 mm)

**Componentes:**

1. **Canaleta Superior (80mm)**
   - X: `20`, Y: `20`
   - Largura: `80mm`, Comprimento: `360mm`
   - Orientação: Horizontal

2. **Trilho DIN 1**
   - X: `50`, Y: `150`
   - Comprimento: `300mm`
   - Orientação: Horizontal

3. **Trilho DIN 2**
   - X: `50`, Y: `250`
   - Comprimento: `300mm`
   - Orientação: Horizontal

4. **Trilho DIN 3**
   - X: `50`, Y: `350`
   - Comprimento: `300mm`
   - Orientação: Horizontal

5. **Canaleta Inferior (50mm)**
   - X: `20`, Y: `530`
   - Largura: `50mm`, Comprimento: `360mm`
   - Orientação: Horizontal

6. **Canaleta Lateral Esquerda (30mm) - Opcional**
   - X: `10`, Y: `120`
   - Largura: `30mm`, Comprimento: `360mm`
   - Orientação: Vertical

**Total de Pontos de Furação: ~15-18 pontos**

---

## 🎯 Dicas e Boas Práticas

### 1. Planejamento Inicial

✅ **FAÇA:**
- Desenhe o layout no papel primeiro
- Planeje o espaçamento entre componentes
- Deixe pelo menos 20mm de margem nas bordas
- Considere o acesso para manutenção

❌ **EVITE:**
- Posicionar componentes muito próximos
- Esquecer de deixar espaço para cabos
- Colocar componentes sobre outros

### 2. Escolha de Componentes

**Canaletas (20, 30, 50, 80mm):**
- 20mm: Fiação leve, sensores
- 30mm: Fiação média, controle
- 50mm: Fiação geral, distribuição
- 80mm: Cabos principais, alimentação

**Trilho DIN (35mm fixo):**
- Para montagem de disjuntores
- Contatores e relés
- Controladores e CLPs

### 3. Orientação dos Componentes

**Horizontal (→):**
- Melhor para componentes ao longo da largura
- Ideal para painéis largos
- Facilita distribuição uniforme

**Vertical (↓):**
- Melhor para componentes em altura
- Ideal para painéis altos
- Organização por seção/zona

### 4. Pontos de Referência

**Sistema de coordenadas:**
```
(0,0) ────────────→ X (largura)
  │
  │
  │
  ↓
  Y (altura)
```

**Exemplo de cálculo de posição central:**
- Painel: 500mm de largura
- Componente: 300mm de comprimento
- Posição X centralizada: (500 - 300) / 2 = 100mm

### 5. Distâncias Recomendadas

| Tipo | Distância Mínima |
|------|------------------|
| Entre canaletas paralelas | 40mm |
| Entre trilhos DIN | 50mm |
| Da borda do painel | 20mm |
| Canaleta e trilho DIN | 30mm |

### 6. Workflow Recomendado

```
1. Selecionar tamanho do painel
   ↓
2. Adicionar canaleta superior (referência)
   ↓
3. Adicionar canaletas laterais
   ↓
4. Adicionar trilhos DIN na área central
   ↓
5. Adicionar canaleta inferior
   ↓
6. Ajustar posições com drag & drop
   ↓
7. Verificar pontos de furação
   ↓
8. Enviar via MQTT
```

---

## 🔧 Solução de Problemas

### Problema 1: Componente fica fora do painel

**Sintoma:** Parte do componente não aparece ou fica cortada

**Solução:**
1. Verifique as dimensões do painel
2. Calcule: Posição + Comprimento deve ser ≤ Dimensão do painel
3. Exemplo: Se painel tem 500mm de largura
   - Posição X máxima para componente de 200mm: 300mm
   - Cálculo: 300 + 200 = 500 ✓

### Problema 2: Muitos pontos de furação

**Sintoma:** Componente gera pontos demais

**Solução:**
- Pontos são gerados a cada 200mm
- Reduza o comprimento do componente
- Ou aceite o número de pontos (é seguro ter mais pontos)

### Problema 3: Poucos pontos de furação

**Sintoma:** Componente muito pequeno tem só 2 pontos

**Solução:**
- Componentes < 240mm terão apenas 2 pontos (extremidades)
- Aumente o comprimento para ≥ 240mm para ter 3+ pontos
- Ou mantenha assim (2 pontos podem ser suficientes)

### Problema 4: Não consigo arrastar o componente

**Solução:**
1. Certifique-se de clicar sobre o retângulo do componente
2. Não clique no X de deletar
3. Não clique nos pontos vermelhos
4. Arraste com movimento suave

### Problema 5: MQTT não conecta

**Solução:**
1. Verifique sua conexão com internet
2. Broker público pode estar indisponível
3. Tente recarregar a página
4. Use outro broker se necessário

### Problema 6: Componente horizontal aparece vertical

**Solução:**
- Este problema foi CORRIGIDO na v2.0.0
- Se ainda ocorrer:
  1. Limpe o cache do navegador (Ctrl+Shift+Delete)
  2. Recarregue a página com Ctrl+F5
  3. Recrie o componente

---

## 📊 Cálculos de Referência Rápida

### Centralizar Componente Horizontalmente
```
Posição X = (Largura do Painel - Comprimento do Componente) / 2
```

**Exemplo:**
- Painel: 500mm
- Componente: 300mm
- X = (500 - 300) / 2 = 100mm

### Centralizar Componente Verticalmente
```
Posição Y = (Altura do Painel - Comprimento do Componente) / 2
```

### Distribuir Componentes Uniformemente
```
Espaçamento = (Dimensão Total - Soma dos Componentes) / (N + 1)
```

**Exemplo - 3 trilhos em painel de 600mm:**
- Componentes: 3 trilhos de 35mm cada = 105mm
- Espaço disponível: 600 - 105 = 495mm
- Espaçamento: 495 / 4 = 123.75mm ≈ 124mm

**Posições Y:**
- Trilho 1: 124mm
- Trilho 2: 124 + 35 + 124 = 283mm
- Trilho 3: 283 + 35 + 124 = 442mm

---

## 🎓 Casos de Uso Comuns

### 1. Painel de Automação Residencial
- Painel: 40x50 cm
- 2 trilhos DIN para disjuntores
- 1 canaleta superior para entrada
- 1 canaleta inferior para distribuição

### 2. Painel Industrial Básico
- Painel: 80x60 cm
- 4 trilhos DIN para equipamentos
- Canaletas formando moldura
- Espaçamento amplo para ventilação

### 3. Quadro de Distribuição
- Painel: 50x50 cm
- 3 trilhos DIN horizontais
- Canaletas laterais verticais
- Canaleta superior para entrada principal

### 4. Painel de Comando
- Painel: 40x60 cm
- 2 trilhos DIN superiores
- Área inferior livre para IHM/Display
- Canaletas de passagem lateral

---

## 📝 Checklist Antes de Enviar via MQTT

- [ ] Painel selecionado
- [ ] Todos os componentes posicionados
- [ ] Nenhum componente sobreposto
- [ ] Componentes dentro dos limites do painel
- [ ] Pontos de furação visíveis e corretos
- [ ] Total de pontos verificado
- [ ] MQTT conectado (indicador verde)
- [ ] Layout revisado e aprovado

---

## 🎨 Legenda Visual

**No Canvas:**
- 🟦 Azul = Trilho DIN (35mm fixo)
- 🟧 Laranja = Canaleta (largura variável)
- 🔴 Vermelho = Pontos de furação
- ❌ X Vermelho = Botão deletar

**Status MQTT:**
- 🟢 Verde = Conectado
- 🔴 Vermelho = Desconectado

---

## 💡 Exemplos de Nomenclatura

**Boas práticas para nomear layouts salvos:**
- `painel_automacao_residencial_v1`
- `quadro_distribuicao_50x50_2025-01`
- `painel_industrial_completo_rev2`

---

## 🔗 Links Úteis

- **Página Principal:** `/`
- **Manutenção:** `/maintenance.astro`
- **Console do Navegador:** F12 → Console (para ver JSON)

---

**Versão do Guia:** 1.0  
**Compatível com:** Sistema v2.0.0  
**Última Atualização:** Janeiro 2025

---

💡 **Dica Final:** Comece sempre com layouts simples e vá aumentando a complexidade gradualmente. Não hesite em experimentar!
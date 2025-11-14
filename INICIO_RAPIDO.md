# 🚀 Guia de Início Rápido

## ⚡ 3 Passos para Começar

### 1. Instalação (primeira vez)
```bash
npm install
```

### 2. Executar o Sistema
```bash
npm run dev
```

### 3. Acessar no Navegador
```
http://localhost:4321
```

---

## 📝 Como Usar (5 minutos)

### Passo 1: Selecione o Painel
![Passo 1](https://via.placeholder.com/800x100/667eea/ffffff?text=Selecione+o+tamanho+do+painel)

Escolha um tamanho na lista:
- ✅ 50x50 cm ← Recomendado para começar
- 40x60 cm
- 30x20 cm
- 80x60 cm
- 40x50 cm

**O painel aparecerá na tela automaticamente!**

---

### Passo 2: Adicione um Trilho DIN
![Passo 2](https://via.placeholder.com/800x100/3b82f6/ffffff?text=Clique+em+Adicionar+Trilho+DIN)

1. Clique no botão azul **"+ Adicionar Trilho DIN"**
2. Configure no modal:
   ```
   Posição X: 50   (mm)
   Posição Y: 100  (mm)
   Comprimento: 400 (mm)
   Orientação: Horizontal
   ```
3. Clique em **"Adicionar"**

**Pronto!** O trilho azul aparecerá no painel com pontos vermelhos (furos).

---

### Passo 3: Adicione uma Canaleta
![Passo 3](https://via.placeholder.com/800x100/f59e0b/ffffff?text=Clique+em+Adicionar+Canaleta)

1. Clique no botão laranja **"+ Adicionar Canaleta"**
2. Configure:
   ```
   Posição X: 50
   Posição Y: 200
   Largura: 50mm
   Comprimento: 400
   Orientação: Horizontal
   ```
3. Clique em **"Adicionar"**

**Canaleta laranja adicionada!**

---

### Passo 4: Arraste para Ajustar
![Passo 4](https://via.placeholder.com/800x100/10b981/ffffff?text=Arraste+os+componentes)

- Clique e arraste qualquer componente
- Os pontos vermelhos se movem junto
- Use o **X vermelho** para deletar

---

### Passo 5: Baixe o JSON
![Passo 5](https://via.placeholder.com/800x100/6366f1/ffffff?text=Baixar+JSON)

Clique em **"📥 Baixar JSON"**

Arquivo gerado: `painel_500x500_2025-01-XX.json`

---

## 📄 Exemplo de JSON Gerado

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
      "position": { "x": 50, "y": 100 },
      "dimensions": { "width": 400, "height": 35 },
      "drillingPoints": [
        { "x": 70, "y": 117.5 },
        { "x": 270, "y": 117.5 },
        { "x": 430, "y": 117.5 }
      ]
    },
    {
      "id": 1234567891,
      "type": "canaleta",
      "orientation": "horizontal",
      "position": { "x": 50, "y": 200 },
      "dimensions": { "width": 400, "height": 50 },
      "drillingPoints": [
        { "x": 70, "y": 225 },
        { "x": 270, "y": 225 },
        { "x": 430, "y": 225 }
      ]
    }
  ],
  "totalDrillingPoints": 6
}
```

---

## 🎨 Legenda Visual

| Cor | Componente |
|-----|------------|
| 🟦 Azul | Trilho DIN (largura fixa 35mm) |
| 🟧 Laranja | Canaleta (largura: 20, 30, 50 ou 80mm) |
| 🔴 Vermelho | Pontos de furação |

---

## 💡 Dicas Rápidas

### ✅ Faça:
- Use margens de pelo menos 20mm
- Deixe 40-50mm entre componentes
- Arraste para ajustar posições
- Baixe o JSON ao finalizar

### ❌ Evite:
- Sobrepor componentes
- Posicionar muito próximo da borda
- Esquecer de salvar o JSON

---

## 🔢 Cálculos Úteis

### Centralizar Componente:
```
Posição X = (Largura Painel - Comprimento) / 2
```

**Exemplo:**
- Painel: 500mm
- Componente: 300mm
- **X = 100mm** ✅

### Pontos de Furação:
- Componentes < 240mm → 2 pontos
- Componentes ≥ 240mm → 3+ pontos
- Pontos a cada 200mm

---

## 🐛 Problemas Comuns

### "Não vejo o painel"
✅ Certifique-se de selecionar um tamanho no dropdown

### "Componente não aparece"
✅ Clique em "Adicionar" no modal

### "Não consigo arrastar"
✅ Clique sobre o retângulo colorido, não no X

### "JSON não baixa"
✅ Adicione pelo menos 1 componente antes

---

## 📱 Atalhos do Teclado

| Tecla | Ação |
|-------|------|
| F12 | Abrir console (ver JSON) |
| Ctrl+F5 | Recarregar página |
| ESC | Fechar modal |

---

## 🎯 Seu Primeiro Layout Completo

### Layout Recomendado para Iniciantes:

**Painel: 50x50 cm**

1. **Canaleta Superior**
   - X: 20, Y: 20
   - Largura: 50mm, Comprimento: 460mm
   - Horizontal

2. **Trilho DIN 1**
   - X: 50, Y: 100
   - Comprimento: 400mm
   - Horizontal

3. **Trilho DIN 2**
   - X: 50, Y: 200
   - Comprimento: 400mm
   - Horizontal

4. **Canaleta Inferior**
   - X: 20, Y: 460
   - Largura: 30mm, Comprimento: 460mm
   - Horizontal

**Total: ~12-14 pontos de furação**

---

## 🎓 Próximos Passos

Depois de dominar o básico:

1. ✅ Experimente diferentes tamanhos de painel
2. ✅ Use componentes verticais
3. ✅ Crie layouts mais complexos
4. ✅ Explore a página de Manutenção
5. ✅ Leia o `GUIA_USO.md` para exemplos avançados

---

## 🆘 Precisa de Ajuda?

- 📖 **Guia Completo:** Veja `GUIA_USO.md`
- 📝 **Documentação:** Leia `README.md`
- 🔄 **Mudanças:** Confira `CHANGELOG.md`

---

## ✨ Pronto!

Agora você sabe usar o sistema! 

Comece simples e vá aumentando a complexidade. 

**Boa sorte com seu projeto!** 🚀

---

**Tempo estimado:** 5 minutos  
**Dificuldade:** ⭐ Fácil  
**Versão:** 2.0.0
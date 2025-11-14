import React, { useState, useRef } from "react";

const BoardApp = () => {
  // Tamanhos de painel conforme proposta (em mm)
  const boardSizes = [
    { label: "50x50 cm", width: 500, height: 500 },
    { label: "40x60 cm", width: 400, height: 600 },
    { label: "30x20 cm", width: 300, height: 200 },
    { label: "80x60 cm", width: 800, height: 600 },
    { label: "40x50 cm", width: 400, height: 500 },
  ];

  // Larguras padrão comerciais para canaletas (em mm)
  const canaletaWidths = [20, 30, 50, 80];

  // Trilho DIN tem largura FIXA de 35mm por norma
  const TRILHO_DIN_WIDTH = 35;

  const [board, setBoard] = useState(null);
  const [items, setItems] = useState([]);
  const [modalConfig, setModalConfig] = useState(null);
  const [draggingItem, setDraggingItem] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const svgRef = useRef(null);

  const calculateDrillingCoordinates = (item) => {
    const coordinates = [];
    const isHorizontal = item.orientation === "horizontal";

    const length = isHorizontal ? item.width : item.height;
    const width = isHorizontal ? item.height : item.width;

    const startPoint = 20;
    const endPoint = length - 20;

    if (isHorizontal) {
      coordinates.push({ x: item.x + startPoint, y: item.y + width / 2 });

      let currentPos = startPoint + 200;
      while (currentPos < endPoint) {
        coordinates.push({ x: item.x + currentPos, y: item.y + width / 2 });
        currentPos += 200;
      }

      if (length > 40) {
        coordinates.push({ x: item.x + endPoint, y: item.y + width / 2 });
      }
    } else {
      coordinates.push({ x: item.x + width / 2, y: item.y + startPoint });

      let currentPos = startPoint + 200;
      while (currentPos < endPoint) {
        coordinates.push({ x: item.x + width / 2, y: item.y + currentPos });
        currentPos += 200;
      }

      if (length > 40) {
        coordinates.push({ x: item.x + width / 2, y: item.y + endPoint });
      }
    }

    return coordinates;
  };

  const generateCoordinatesJSON = () => {
    const data = {
      unit: "mm",
      description:
        "Todas as medidas estão em milímetros (mm) - Medidas reais para fabricação",
      board: {
        width_mm: board.width,
        height_mm: board.height,
        label: board.label,
      },
      items: items.map((item) => ({
        id: item.id,
        type: item.type,
        orientation: item.orientation,
        position_mm: {
          x: item.x,
          y: item.y,
          description:
            "Posição real em mm a partir do canto superior esquerdo do painel",
        },
        dimensions_mm: {
          width: item.width,
          height: item.height,
          description: "Dimensões reais do componente em mm",
        },
        drillingPoints_mm: calculateDrillingCoordinates(item).map((point) => ({
          x: point.x,
          y: point.y,
          description: "Coordenadas reais para furação em mm",
        })),
      })),
      totalDrillingPoints: items.reduce(
        (acc, item) => acc + calculateDrillingCoordinates(item).length,
        0,
      ),
    };
    return data;
  };

  const downloadJSON = () => {
    const data = generateCoordinatesJSON();
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `painel_${board.width}x${board.height}_${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const addItem = (type, config) => {
    const isHorizontal = config.orientation === "horizontal";
    let itemWidth, itemHeight;

    if (type === "trilho") {
      if (isHorizontal) {
        itemWidth = config.length || 100;
        itemHeight = TRILHO_DIN_WIDTH;
      } else {
        itemWidth = TRILHO_DIN_WIDTH;
        itemHeight = config.length || 100;
      }
    } else {
      if (isHorizontal) {
        itemWidth = config.length || 100;
        itemHeight = config.width || 20;
      } else {
        itemWidth = config.width || 20;
        itemHeight = config.length || 100;
      }
    }

    const newItem = {
      id: Date.now(),
      type,
      x: config.x || 20,
      y: config.y || 20,
      width: itemWidth,
      height: itemHeight,
      orientation: config.orientation || "horizontal",
      configWidth: config.width || (type === "trilho" ? TRILHO_DIN_WIDTH : 20),
      configLength: config.length || 100,
    };

    setItems([...items, newItem]);
    setModalConfig(null);
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleMouseDown = (e, item) => {
    e.preventDefault();
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

    setDraggingItem(item);
    setDragOffset({
      x: svgP.x - item.x,
      y: svgP.y - item.y,
    });
  };

  const handleMouseMove = (e) => {
    if (!draggingItem) return;

    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

    const newX = Math.max(
      0,
      Math.min(board.width - draggingItem.width, svgP.x - dragOffset.x),
    );
    const newY = Math.max(
      0,
      Math.min(board.height - draggingItem.height, svgP.y - dragOffset.y),
    );

    setItems(
      items.map((item) =>
        item.id === draggingItem.id ? { ...item, x: newX, y: newY } : item,
      ),
    );
  };

  const handleMouseUp = () => {
    setDraggingItem(null);
  };

  const openModal = (type) => {
    setModalConfig({
      type,
      x: 20,
      y: 20,
      width: type === "trilho" ? TRILHO_DIN_WIDTH : 20,
      length: 100,
      orientation: "horizontal",
    });
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "1400px",
        margin: "0 auto",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1f2937" }}>
          Configurador de Painel Elétrico
        </h1>
        <a
          href="/maintenance.astro"
          style={{
            padding: "8px 16px",
            backgroundColor: "#6366f1",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          🔧 Manutenção
        </a>
      </div>

      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          marginBottom: "20px",
        }}
      >
        <label
          style={{
            display: "block",
            marginBottom: "10px",
            fontWeight: "600",
            color: "#374151",
            fontSize: "16px",
          }}
        >
          Selecione o Tamanho do Painel:
        </label>
        <select
          style={{
            border: "2px solid #e5e7eb",
            padding: "10px",
            borderRadius: "8px",
            width: "100%",
            fontSize: "14px",
            cursor: "pointer",
          }}
          onChange={(e) => {
            if (e.target.value) {
              const selected = JSON.parse(e.target.value);
              setBoard(selected);
              setItems([]);
            }
          }}
          value={board ? JSON.stringify(board) : ""}
        >
          <option value="">-- Selecione um tamanho --</option>
          {boardSizes.map((size, index) => (
            <option key={index} value={JSON.stringify(size)}>
              {size.label} ({size.width} x {size.height} mm)
            </option>
          ))}
        </select>
      </div>

      {board && (
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            marginBottom: "20px",
          }}
        >
          <label
            style={{
              display: "block",
              marginBottom: "10px",
              fontWeight: "600",
              color: "#374151",
              fontSize: "16px",
            }}
          >
            Adicione Componentes ao Painel:
          </label>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              style={{
                backgroundColor: "#3b82f6",
                color: "white",
                padding: "12px 24px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "14px",
                flex: 1,
                transition: "all 0.2s",
              }}
              onClick={() => openModal("trilho")}
              onMouseOver={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
            >
              + Adicionar Trilho DIN (35mm fixo)
            </button>
            <button
              style={{
                backgroundColor: "#f59e0b",
                color: "white",
                padding: "12px 24px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "14px",
                flex: 1,
                transition: "all 0.2s",
              }}
              onClick={() => openModal("canaleta")}
              onMouseOver={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
            >
              + Adicionar Canaleta
            </button>
          </div>
        </div>
      )}

      {board && (
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            marginBottom: "20px",
          }}
        >
          <label
            style={{
              display: "block",
              marginBottom: "10px",
              fontWeight: "600",
              color: "#374151",
              fontSize: "16px",
            }}
          >
            Monte o Layout (Arraste os componentes):
          </label>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              overflow: "auto",
              border: "2px solid #e5e7eb",
              borderRadius: "8px",
              padding: "20px",
              backgroundColor: "#f9fafb",
            }}
          >
            <svg
              ref={svgRef}
              width={board.width}
              height={board.height}
              style={{
                border: "3px solid #374151",
                backgroundColor: "#ffffff",
                cursor: draggingItem ? "grabbing" : "default",
              }}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <defs>
                <pattern
                  id="grid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 10 0 L 0 0 0 10"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {items.map((item) => {
                const drillingPoints = calculateDrillingCoordinates(item);
                return (
                  <g key={item.id}>
                    <rect
                      x={item.x}
                      y={item.y}
                      width={item.width}
                      height={item.height}
                      fill={item.type === "trilho" ? "#60a5fa" : "#fbbf24"}
                      stroke="#1f2937"
                      strokeWidth="2"
                      style={{ cursor: "grab" }}
                      onMouseDown={(e) => handleMouseDown(e, item)}
                    />

                    <text
                      x={item.x + item.width / 2}
                      y={item.y + item.height / 2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#1f2937"
                      fontSize="12"
                      fontWeight="bold"
                      pointerEvents="none"
                    >
                      {item.type === "trilho" ? "Trilho DIN" : "Canaleta"}{" "}
                      {item.configWidth}mm
                    </text>

                    {drillingPoints.map((point, idx) => (
                      <circle
                        key={idx}
                        cx={point.x}
                        cy={point.y}
                        r="3"
                        fill="#dc2626"
                        stroke="#ffffff"
                        strokeWidth="1"
                      />
                    ))}

                    <circle
                      cx={item.x + item.width - 10}
                      cy={item.y + 10}
                      r="8"
                      fill="#ef4444"
                      style={{ cursor: "pointer" }}
                      onClick={() => deleteItem(item.id)}
                    />
                    <text
                      x={item.x + item.width - 10}
                      y={item.y + 10}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="12"
                      fontWeight="bold"
                      style={{ cursor: "pointer", pointerEvents: "none" }}
                    >
                      ×
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {items.length > 0 && (
            <div
              style={{
                marginTop: "15px",
                padding: "12px",
                backgroundColor: "#f3f4f6",
                borderRadius: "6px",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  color: "#374151",
                  fontWeight: "600",
                }}
              >
                🔴 Total de pontos de furação:{" "}
                {items.reduce(
                  (acc, item) =>
                    acc + calculateDrillingCoordinates(item).length,
                  0,
                )}
              </p>
            </div>
          )}
        </div>
      )}

      {board && items.length > 0 && (
        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            marginBottom: "20px",
          }}
        >
          <label
            style={{
              display: "block",
              marginBottom: "10px",
              fontWeight: "600",
              color: "#374151",
              fontSize: "16px",
            }}
          >
            Gerar JSON com Coordenadas:
          </label>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              style={{
                backgroundColor: "#10b981",
                color: "white",
                padding: "12px 24px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "14px",
                flex: 1,
                transition: "all 0.2s",
              }}
              onClick={downloadJSON}
              onMouseOver={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
            >
              📥 Baixar JSON
            </button>
            <button
              style={{
                backgroundColor: "#6366f1",
                color: "white",
                padding: "12px 24px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "14px",
                flex: 1,
                transition: "all 0.2s",
              }}
              onClick={() => {
                const data = generateCoordinatesJSON();
                console.log("Coordenadas:", data);
                alert("JSON gerado! Verifique o console (F12)");
              }}
              onMouseOver={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
            >
              📄 Ver JSON no Console
            </button>
          </div>
        </div>
      )}

      {modalConfig && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setModalConfig(null)}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "12px",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
              width: "420px",
              maxHeight: "90vh",
              overflow: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                marginBottom: "20px",
                color: "#1f2937",
              }}
            >
              Configurar{" "}
              {modalConfig.type === "trilho" ? "Trilho DIN" : "Canaleta"}
            </h2>

            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: "500",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Posição X (mm):
              </label>
              <input
                type="number"
                value={modalConfig.x}
                style={{
                  border: "2px solid #e5e7eb",
                  padding: "8px",
                  width: "100%",
                  borderRadius: "6px",
                  fontSize: "14px",
                }}
                onChange={(e) =>
                  setModalConfig({
                    ...modalConfig,
                    x: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: "500",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Posição Y (mm):
              </label>
              <input
                type="number"
                value={modalConfig.y}
                style={{
                  border: "2px solid #e5e7eb",
                  padding: "8px",
                  width: "100%",
                  borderRadius: "6px",
                  fontSize: "14px",
                }}
                onChange={(e) =>
                  setModalConfig({
                    ...modalConfig,
                    y: parseInt(e.target.value) || 0,
                  })
                }
              />
            </div>

            {modalConfig.type === "canaleta" && (
              <div style={{ marginBottom: "16px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "6px",
                    fontWeight: "500",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  Largura da Canaleta:
                </label>
                <select
                  value={modalConfig.width}
                  style={{
                    border: "2px solid #e5e7eb",
                    padding: "8px",
                    width: "100%",
                    borderRadius: "6px",
                    fontSize: "14px",
                  }}
                  onChange={(e) =>
                    setModalConfig({
                      ...modalConfig,
                      width: parseInt(e.target.value),
                    })
                  }
                >
                  {canaletaWidths.map((width) => (
                    <option key={width} value={width}>
                      {width} mm
                    </option>
                  ))}
                </select>
              </div>
            )}

            {modalConfig.type === "trilho" && (
              <div
                style={{
                  marginBottom: "16px",
                  padding: "12px",
                  backgroundColor: "#dbeafe",
                  borderRadius: "6px",
                  border: "1px solid #3b82f6",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    color: "#1e40af",
                    fontWeight: "500",
                  }}
                >
                  ℹ️ Trilho DIN tem largura fixa de {TRILHO_DIN_WIDTH}mm (norma)
                </p>
              </div>
            )}

            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: "500",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Comprimento (mm):
              </label>
              <input
                type="number"
                value={modalConfig.length}
                min="50"
                style={{
                  border: "2px solid #e5e7eb",
                  padding: "8px",
                  width: "100%",
                  borderRadius: "6px",
                  fontSize: "14px",
                }}
                onChange={(e) =>
                  setModalConfig({
                    ...modalConfig,
                    length: parseInt(e.target.value) || 50,
                  })
                }
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: "500",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Orientação:
              </label>
              <select
                value={modalConfig.orientation}
                style={{
                  border: "2px solid #e5e7eb",
                  padding: "8px",
                  width: "100%",
                  borderRadius: "6px",
                  fontSize: "14px",
                }}
                onChange={(e) =>
                  setModalConfig({
                    ...modalConfig,
                    orientation: e.target.value,
                  })
                }
              >
                <option value="horizontal">Horizontal (→)</option>
                <option value="vertical">Vertical (↓)</option>
              </select>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                style={{
                  backgroundColor: "#e5e7eb",
                  color: "#374151",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "500",
                  fontSize: "14px",
                }}
                onClick={() => setModalConfig(null)}
              >
                Cancelar
              </button>
              <button
                style={{
                  backgroundColor:
                    modalConfig.type === "trilho" ? "#3b82f6" : "#f59e0b",
                  color: "white",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "500",
                  fontSize: "14px",
                }}
                onClick={() => addItem(modalConfig.type, modalConfig)}
              >
                Adicionar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BoardApp;

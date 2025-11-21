function App() {
  return (
    <div className="p-8">
      {/* PRUEBA 1: Si ves esto, React funciona */}
      <h1 style={{ color: 'red', fontSize: '24px', marginBottom: '20px' }}>
        🔴 SI VES ESTO ROJO: REACT FUNCIONA
      </h1>
      
      {/* PRUEBA 2: Si esto tiene fondo azul, Tailwind funciona */}
      <div className="bg-blue-500 text-white p-4 rounded text-center text-xl">
        🟢 SI ESTO ES AZUL: TAILWIND FUNCIONA
      </div>

      {/* PRUEBA 3: Grid de colores */}
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="bg-red-500 p-4 text-white text-center">Rojo</div>
        <div className="bg-green-500 p-4 text-white text-center">Verde</div>
        <div className="bg-yellow-500 p-4 text-black text-center">Amarillo</div>
      </div>

      {/* PRUEBA 4: Botón con hover */}
      <button className="mt-4 bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded">
        Pásame el mouse
      </button>
    </div>
  )
}

export default App
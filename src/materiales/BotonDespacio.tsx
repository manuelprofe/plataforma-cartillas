/** Oír despacio: una tortuga, para que la reconozca también quien todavía no lee. */
export function BotonDespacio({ clase, alTocar, rotulo = false }: { clase: string; alTocar: () => void; rotulo?: boolean }) {
  return (
    <button type="button" className={clase} onClick={alTocar} aria-label="Escuchar despacio">
      <img src={`${import.meta.env.BASE_URL}fichas/dibujos/color/tortuga.webp`} width="44" height="44" alt="" />
      {rotulo && 'Despacio'}
    </button>
  );
}

import { jsx as _jsx } from "react/jsx-runtime";
export const CALCOMANIAS = {
    participar: { nombre: 'Mano levantada', dibujo: 'participar' },
    completar: { nombre: 'Bandera', dibujo: 'completar' },
    pronunciar: { nombre: 'Lo dije en voz alta', dibujo: 'pronunciar' },
    colaborar: { nombre: 'Trabajo en equipo', dibujo: 'colaborar' },
    mejorar: { nombre: 'Goma: corregí y mejoré', dibujo: 'mejorar' },
    autoevaluar: { nombre: 'Espejo: pensé en lo que aprendí', dibujo: 'autoevaluar' },
};
export const imagenCalcomania = (tipo) => `${import.meta.env.BASE_URL}calcomanias/${CALCOMANIAS[tipo === 'anterior' ? 'completar' : tipo].dibujo}.webp`;
/** Dibujo de una calcomanía. Sin `tipo`, la de terminar misión, que representa a todas. */
export function Calcomania({ tipo = 'completar', alto = 32, className }) {
    return _jsx("img", { className: className ?? 'calcomania', src: imagenCalcomania(tipo), alt: "", height: alto, style: { height: alto, width: 'auto' }, draggable: false });
}

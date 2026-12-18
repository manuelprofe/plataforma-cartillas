// Íconos de los botones de todos los juegos (Phosphor, trazo grueso). Así la bocina, el micrófono, las flechas y
// el cerrar se ven iguales en cada plantilla y no dependen de los emojis de cada aparato.
import { ArrowCounterClockwise, ArrowFatUp, ArrowRight, ArrowsDownUp, BookOpen, CaretLeft, CaretRight, ChatCircleDots, Check, HandPointing, Keyboard, Microphone, SpeakerHigh, ThumbsUp, X } from '@phosphor-icons/react';

const P = { size: '1em', weight: 'bold', 'aria-hidden': true } as const;

export const IcBocina = () => <SpeakerHigh {...P} />;
export const IcMicro = () => <Microphone {...P} />;
export const IcHablar = () => <ChatCircleDots {...P} />;
export const IcTeclado = () => <Keyboard {...P} />;
export const IcCerrar = () => <X {...P} />;
export const IcListo = () => <Check {...P} />;
export const IcSiguiente = () => <ArrowRight {...P} />;
export const IcAtras = () => <CaretLeft {...P} />;
export const IcAdelante = () => <CaretRight {...P} />;
export const IcReiniciar = () => <ArrowCounterClockwise {...P} />;
export const IcLibro = () => <BookOpen {...P} />;
export const IcSalto = () => <ArrowFatUp {...P} />;
export const IcPalanca = () => <ArrowsDownUp {...P} />;
export const IcPulgar = () => <ThumbsUp {...P} />;
export const IcManita = () => <HandPointing {...P} />;

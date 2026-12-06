import { decir } from '../audio';
export function decirAyuda(props, clave, alTerminar) {
    const frase = props.ayudas[clave];
    if (!frase) {
        alTerminar?.();
        return;
    }
    if (props.modo === 'es')
        decir(frase.es, props.vozHistoria, alTerminar);
    else if (props.modo === 'en')
        decir(frase.en, props.idiomaVoz, alTerminar);
    else
        decir(frase.en, props.idiomaVoz, () => decir(frase.es, props.vozHistoria, alTerminar));
}

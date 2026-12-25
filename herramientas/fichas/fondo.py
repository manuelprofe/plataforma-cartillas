"""Lo blanco que rodea un dibujo, separado del blanco que está dentro de él."""
import numpy as np


def fondo(claro):
    """claro: máscara de lo blanco. Devuelve solo lo que se toca con el borde. Avanza por tramos enteros de fila y de columna: es muy rápido."""
    s = np.zeros_like(claro)
    s[[0, -1]], s[:, [0, -1]] = claro[[0, -1]], claro[:, [0, -1]]
    n = -1
    while n != (n := int(s.sum())):
        for _ in range(2):
            t = np.cumsum(~claro, axis=1) + np.arange(claro.shape[0])[:, None] * (claro.shape[1] + 1)
            s = claro & (np.bincount(t.ravel(), s.ravel(), t.max() + 1) > 0)[t]
            s, claro = s.T, claro.T
    return s

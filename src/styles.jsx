// bibliotecas instaladas  styled-components - Biblioteca que cria componentes react com estilos dinamicos embutidos

import { createGlobalStyle } from "styled-components";

export default createGlobalStyle`
    body {
    background-color: ${({ theme }) => theme.background};
    color: ${({ theme}) => theme.text}
    }
`
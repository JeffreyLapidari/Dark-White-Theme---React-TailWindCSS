import styled from "styled-components";


//Criando componente botão estilizado com a biblioteca styled-components

const Button = styled.button`
    background-color: ${({ theme }) => theme.bgButton};
    color: ${({ theme }) => theme.colorButton};
    padding: 8px 12px;
    border: none;
    border-radius: 20%;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
`;

const ButtonComponent = ({onClick, children}) => {
    return <Button onClick={onClick}>{children}</Button>;
};

export default ButtonComponent;
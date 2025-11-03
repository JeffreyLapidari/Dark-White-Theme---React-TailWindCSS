
/*Bibliotecas e icones importados*/
import { useState, useEffect } from "react";
import { ThemeProvider, styled } from "styled-components";
import { light, dark} from "./theme";
import GlobalTheme from "./styles";
import ButtonComponent from "./components/button";
import { FaSun, FaMoon } from "react-icons/fa";


/* posição do botão de tema na tela */
const ButtonWrapper = styled.div`
  position: absolute;
  top: 150px;
  right: 20px; 
`;

const App = () => {
  // useState le a função localStorage
  const [darkMode, setDarkMode] = useState(() => {
    // Tenta pegar o valor salvo no localStorage
    const savedMode = localStorage.getItem("darkMode");
    // Se achou, usa esse valor (convertido de string para boolean)
    // Se não achou (primeira visita), usa 'false' (tema claro)
    return savedMode ? JSON.parse(savedMode) : false;
  });

    // Função useEffect salva o tema escolhido no localStorage
  useEffect(() => {
    // Quando tema escolhido na função darkMode mudar, salva o novo valor no localStorage
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]); // O [darkMode] diz para o React rodar isso SÓ quando o darkMode mudar



  return (
    <ThemeProvider theme ={darkMode ? dark : light}> {/*Se o tema escolhido for o dark vai puxar as propriedades do dark, se n vai puxar as propriedades do white */}
      <GlobalTheme />


     { /*Conteudo usado como placeholder, pra ver se a função dark/light funnciona*/ } 
      <h1>Teste switch modo Dark/light</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic temporibus nisi non, qui, necessitatibus laboriosam deleniti repudiandae quidem est consectetur corrupti accusamus impedit quos ducimus nihil, laudantium enim fuga ipsum!</p>
      <br />
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic temporibus nisi non, qui, necessitatibus laboriosam deleniti repudiandae quidem est consectetur corrupti accusamus impedit quos ducimus nihil, laudantium enim fuga ipsum!</p><p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic temporibus nisi non, qui, necessitatibus laboriosam deleniti repudiandae quidem est consectetur corrupti accusamus impedit quos ducimus nihil, laudantium enim fuga ipsum!</p>
     
      <ButtonWrapper>

        <ButtonComponent
         onClick={() => setDarkMode(!darkMode)}
         >

        {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}

        </ButtonComponent>


      </ButtonWrapper>

       
       
     

      

    </ThemeProvider>



  );
};

export default App;

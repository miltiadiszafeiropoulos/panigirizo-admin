import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`

  @font-face {
    font-family: 'Geologica';
    src: url('/fonts/Geologica-VariableFont.ttf') format('truetype');
    font-weight: 100 900; /* since it's a variable font */
    font-stretch: 75% 125%;
    font-style: normal;
  }

  body {
    margin: 0;
    font-family: 'Geologica', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scroll-behavior: smooth;
    background: ${(props) => props.theme.global.white};
    overflow: hidden;
    // fix the react select buttons glitch
    @media (max-width:768px){
      height: 100vh;
      overflow-y: auto; /* Enable vertical scrolling */
    }
  }
  
  h1{ 
    font-size:30px;
    @media (max-width:768px){
      font-size: 23px;
    }
  }

  h1, h2, h3, h4, h5, h6, button{
    font-family: 'Geologica' !important;
    font-weight: 700 !important;
  }

  input, select{
      font-family: 'Geologica' !important;
  }

  /* Total scrollbar */
    ::-webkit-scrollbar {
    width: 10px;  /* Width of the vertical scrollbar */
    height: 12px; /* Height of the horizontal scrollbar */
    }
    // for menu bar on the left (scrollbar)
    .ps-sidebar-container::-webkit-scrollbar{
        width: 0.01px;  /* Width of the vertical scrollbar */
    }

/* Track */
::-webkit-scrollbar-track {
  background: ${(props) =>
    props.theme.global.white};  /* Color of the scrollbar track */
}

/* Handle */
::-webkit-scrollbar-thumb {
  background: ${(props) =>
    props.theme.global.blue};  /* Color of the scrollbar thumb */
  border-radius: 6px; /* Rounded corners for the thumb */
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #12a6c0ff;  /* Color of the scrollbar thumb when hovered */
}



/*–– SweetAlert2 buttons ––*/
  .swal2-confirm-button {
    background:    ${(props) => props.theme.global.black};
    color:         ${(props) => props.theme.global.white};
    font-size:     1rem;
    padding:       0.6em 1.4em;
    border:        none;
    border-radius: 0.5em;
    cursor:        pointer;
    transition:    background 0.2s ease;
  }
  .swal2-confirm-button:hover {
    background: ${(props) => props.theme.global.black};
  }

  .swal2-cancel-button {
    background:    ${(props) => props.theme.global.red};
    color:         ${(props) => props.theme.global.black};
    font-size:     1rem;
    padding:       0.6em 1.4em;
    border:        none;
    border-radius: 0.5em;
    cursor:        pointer;
    transition:    opacity 0.2s ease;
  }
  .swal2-cancel-button:hover {
    opacity: 0.8;
  }
`;

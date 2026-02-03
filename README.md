# ✅ Pronúncia Instantânea - Sua assistente de pronúncia pessoal

> Uma extensão para Google Chrome que conecta a Web Speech API e Dicionários Fonéticos para facilitar o aprendizado de inglês diretamente no navegador.

![Preview do Projeto](icons/Captura%20de%20tela%202026-02-03%20091104.png)

---

## 🚀 Funcionalidades Principais

🗣️ **Text-to-Speech (TTS):** Reprodução de áudio nativo usando a síntese de voz do sistema operacional.
📖 **Transcrição Fonética (IPA):** Exibição automática dos símbolos fonéticos (ex: /həˈləʊ/) ao selecionar palavras únicas.
🎨 **Feedback Visual Interativo:** Interface que reage ao estado da fala (Azul = Pronto, Verde = Falando) usando manipulação de DOM.
🧠 **Detecção de Contexto:** Identifica automaticamente se o texto selecionado é uma palavra única (busca fonética) ou frase (apenas áudio).

---

## 🛠️ Tecnologias Utilizadas

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JSON](https://img.shields.io/badge/json-5E5C5C?style=for-the-badge&logo=json&logoColor=white)
![Google Chrome](https://img.shields.io/badge/Google%20Chrome-%234285F4.svg?style=for-the-badge&logo=GoogleChrome&logoColor=white)

---

## 🧠 Como a "Mágica" Acontece?

O diferencial deste projeto é a lógica por trás da interface. Abaixo estão os principais conceitos de TI aplicados:

| Conceito                    | Aplicação no Projeto                                                                                                                                |
| :-------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Shadow DOM**              | Utilizado para criar um encapsulamento total do CSS (sandbox), garantindo que o estilo da extensão não quebre o layout do site onde ela é injetada. |
| **Web Speech API**          | Implementação da interface `SpeechSynthesisUtterance` para gerar voz sintetizada diretamente no navegador, sem custos de API de terceiros.          |
| **Fetch API & Async/Await** | Realização de chamadas assíncronas à _Free Dictionary API_ para buscar dados fonéticos sem congelar a interface do usuário.                         |
| **Manipulação JSON**        | Estruturação do manifesto da extensão e parsing da resposta da API para extrair campos aninhados (phonetics) de forma dinâmica.                     |

---

## 🎮 Como Usar

1. **Instalação:** Acesse `chrome://extensions`, ative o "Modo do Desenvolvedor" e clique em "Carregar sem compactação", selecionando a pasta deste projeto.
2. **Ativação:** Clique no ícone da extensão na barra do navegador para garantir que ela esteja ligada (ON).
3. **Seleção:** Vá a qualquer site (ex: Wikipedia), selecione uma palavra ou frase em inglês.
4. **Ação:** Clique no botão flutuante 🔊 que aparecerá para ouvir a pronúncia e ver o IPA.

---

## 📝 Aprendizados

Durante o desenvolvimento, foram solidificados conhecimentos sobre:

- **Browser APIs:** Manipulação de eventos de mouse (`mouseup`) e cálculo de coordenadas de tela (`getBoundingClientRect`) para posicionamento de widgets.
- **Tratamento de Strings:** Uso de Regex para limpeza de input e detecção básica de idioma.
- **UX/UI Dinâmico:** Feedback visual instantâneo manipulando estilos CSS via JavaScript puro.

---

Made with 💻 and ☕ by **Jhonata Henrique Aleixo dos Santos.**

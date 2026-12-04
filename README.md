# Sorteador de Suturas Veterinárias

Aplicação web didática que sorteia uma entre dez técnicas de sutura cadastradas. O projeto mantém a identidade visual em tons de creme, dourado e pêssego, com um dado animado como elemento central.

## Funcionalidades

- Sorteio aleatório entre dez técnicas.
- Animação do dado com indicação visual do resultado selecionado.
- Histórico dos últimos dez sorteios, com horário.
- Contagem total de sorteios realizados.
- Estatísticas individuais por técnica.
- Armazenamento local do histórico e das estatísticas no navegador (`localStorage`).
- Layout responsivo para computadores, tablets e celulares.
- Suporte a teclado, leitores de tela e preferência por movimento reduzido.

## Tecnologias

- HTML5: estrutura semântica da página.
- CSS3: identidade visual, responsividade e animações.
- JavaScript: sorteio, atualização da interface e persistência local.

Não é necessário instalar dependências ou configurar um servidor de backend.

## Estrutura do projeto

```text
sorteador-suturas/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Como executar

### Opção 1 — Abrir diretamente

1. Baixe ou clone o projeto.
2. Extraia os arquivos, caso estejam compactados.
3. Abra `index.html` em um navegador atualizado.

### Opção 2 — Visual Studio Code

1. Abra a pasta do projeto no VS Code.
2. Instale a extensão **Live Server**, caso ainda não esteja instalada.
3. Clique com o botão direito em `index.html`.
4. Selecione **Open with Live Server**.

## Como utilizar

1. Clique no dado ou no botão **Girar dado**.
2. Aguarde a animação terminar.
3. A técnica sorteada será exibida abaixo do dado.
4. O resultado será incluído no histórico e nas estatísticas.
5. Use **Limpar** para apagar o histórico e reiniciar as contagens.

## Técnicas cadastradas

As técnicas são mantidas no array `suturas`, no início de `script.js`:

1. Sutura simples contínua
2. Sutura Wolf
3. Sutura Wolf contínua
4. Sutura Cushing
5. Sutura Lambert
6. Sutura zigue-zague
7. Sutura simples
8. Sutura intradérmica
9. Sutura Schieden
10. Sutura festonada

Para adicionar, remover ou alterar uma opção, edite esse array. A interface e as estatísticas são montadas automaticamente a partir dele.

**Atenção:** os nomes foram preservados conforme a lista do projeto original, com ajustes de apresentação e acentuação. Confirme a nomenclatura técnica adotada na disciplina ou no material do professor.

## Persistência dos dados

O projeto utiliza `localStorage`, recurso do navegador, para guardar:

- Os últimos dez resultados.
- A contagem acumulada de cada técnica.

Os dados ficam salvos no navegador e no dispositivo em que a aplicação foi utilizada. Eles não são enviados para um servidor e não são sincronizados automaticamente entre dispositivos ou navegadores. Limpar os dados do site no navegador também pode apagar essas informações.

## Observações técnicas

- O sorteio é feito com `Math.random()`, adequado para uma atividade didática.
- Os botões ficam temporariamente desativados durante a animação para impedir múltiplos sorteios simultâneos.
- O histórico é criado com `textContent`, evitando interpretar o nome da técnica como HTML.
- Se o navegador bloquear o armazenamento local, o sorteio continua funcionando, mas os dados podem não permanecer salvos após fechar ou atualizar a página.

## Uso responsável

Este sistema é um recurso de estudo e revisão. O resultado aleatório não substitui avaliação, conhecimento técnico, orientação docente ou decisão de um profissional habilitado. A escolha de uma técnica em um procedimento real depende da indicação clínica e das características do caso.

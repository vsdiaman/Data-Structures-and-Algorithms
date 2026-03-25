import type { GuideSection } from '../../types/guide';

export const practiceSections: GuideSection[] = [
  {
    id: 'identificar',
    html: `
<div class="level-badge level-special">🎯 Guia Prático</div>
<h2 class="section-title">Como identificar padrões em problemas</h2>
<p>Esta é a habilidade que transforma um estudante de DSA em um solucionador autônomo. Reconhecer o padrão certo é 80% da solução.</p>
<table>
<thead>
<tr><th>Se o problema diz...</th><th>Pense em...</th></tr>
</thead>
<tbody>
<tr><td>"array ordenado" + "encontre par/trio"</td><td>Two Pointers</td></tr>
<tr><td>"subarray/substring contígua" + "maior/menor"</td><td>Sliding Window</td></tr>
<tr><td>"array ordenado" + "O(log n)"</td><td>Busca Binária</td></tr>
<tr><td>"verificar existência" + "O(1)"</td><td>Hash Map / Set</td></tr>
<tr><td>"k maiores/menores"</td><td>Heap</td></tr>
<tr><td>"todos os caminhos/combinações"</td><td>Backtracking</td></tr>
<tr><td>"máximo/mínimo de ..." (otimização)</td><td>DP ou Greedy</td></tr>
<tr><td>"nível por nível" / "menor distância"</td><td>BFS</td></tr>
<tr><td>"existe caminho?" / "ciclo?"</td><td>DFS ou Union Find</td></tr>
<tr><td>"prefixo de string" / "autocompletar"</td><td>Trie</td></tr>
<tr><td>"próximo maior/menor elemento"</td><td>Monotonic Stack</td></tr>
<tr><td>"soma de subarray múltiplas vezes"</td><td>Prefix Sum</td></tr>
</tbody>
</table>
<h3>O processo de escolha de estrutura</h3>
<div class="steps">
<div class="step"><div class="step-num">1</div><div class="step-content"><p>Entenda o problema. Quais são os inputs e outputs exatos?</p></div></div>
<div class="step"><div class="step-num">2</div><div class="step-content"><p>Pense na força bruta. Qual é a solução óbvia mais lenta?</p></div></div>
<div class="step"><div class="step-num">3</div><div class="step-content"><p>O que está sendo repetido desnecessariamente na força bruta?</p></div></div>
<div class="step"><div class="step-num">4</div><div class="step-content"><p>O que posso pré-calcular ou guardar para evitar repetição?</p></div></div>
<div class="step"><div class="step-num">5</div><div class="step-content"><p>Qual estrutura ou técnica elimina a ineficiência identificada?</p></div></div>
</div>
<h3>Como sair do branco</h3>
<div class="callout info">
<div class="callout-title">💡 Quando você travar</div>
<p><strong>1.</strong> Trabalhe em um exemplo pequeno à mão. Veja o que você faz instintivamente.</p>
<p><strong>2.</strong> Tente um exemplo ainda menor. Um array de 3 elementos. Uma string de 4 letras.</p>
<p><strong>3.</strong> Resolva o caso mais simples possível (n=0, n=1).</p>
<p><strong>4.</strong> Pergunte: se eu já tivesse a solução para n-1, conseguiria resolver para n?</p>
<p><strong>5.</strong> Mude de perspectiva: em vez de construir a solução, tente verificar se uma solução candidata é válida.</p>
</div>
    `,
  },
  {
    id: 'plano',
    html: `
<div class="level-badge level-special">📋 Seção Final</div>
<h2 class="section-title">Plano de prática: da teoria ao LeetCode autônomo</h2>
<h3>Ordem recomendada de estudo</h3>
<div class="steps">
<div class="step"><div class="step-num">1</div><div class="step-content"><p><strong>Semana 1-2:</strong> Arrays, Strings, Hash Maps, Big O. Base sólida. Problemas fáceis de LeetCode (Easy).</p></div></div>
<div class="step"><div class="step-num">2</div><div class="step-content"><p><strong>Semana 3:</strong> Stack, Queue, Linked List. Dois ponteiros. Primeiros Medium.</p></div></div>
<div class="step"><div class="step-num">3</div><div class="step-content"><p><strong>Semana 4-5:</strong> Recursão, Busca Binária, Sliding Window, Prefix Sum. Muitos Medium.</p></div></div>
<div class="step"><div class="step-num">4</div><div class="step-content"><p><strong>Semana 6-7:</strong> Árvores, BFS, DFS. Heaps. Problemas de árvore no LeetCode.</p></div></div>
<div class="step"><div class="step-num">5</div><div class="step-content"><p><strong>Semana 8-9:</strong> Grafos, Backtracking, Greedy. Problemas Medium-Hard.</p></div></div>
<div class="step"><div class="step-num">6</div><div class="step-content"><p><strong>Semana 10+:</strong> Programação Dinâmica. Paciência e persistência. Hard problems.</p></div></div>
</div>
<h3>Como medir sua evolução</h3>
<p><strong>Sinal de que realmente entendeu um assunto:</strong></p>
<ul class="checklist">
<li>Consegue explicar o conceito sem olhar anotações</li>
<li>Consegue identificar quando o assunto aparece em um problema novo</li>
<li>Consegue implementar a estrutura/técnica do zero</li>
<li>Consegue analisar a complexidade da sua solução</li>
<li>Consegue ensinar para outra pessoa</li>
</ul>
<h3>Como revisar erros</h3>
<div class="callout tip">
<div class="callout-title">🎯 Protocolo de revisão pós-erro</div>
<p><strong>1.</strong> Identifique onde no processo você errou: entendimento do problema? Escolha da técnica? Implementação? Caso especial?</p>
<p><strong>2.</strong> Escreva com suas próprias palavras o que você entendeu errado.</p>
<p><strong>3.</strong> Resolva o problema novamente do zero, sem olhar a solução.</p>
<p><strong>4.</strong> Adicione o problema à sua lista de revisão para refazer em 3 dias.</p>
</div>
<h3>Quando avançar para o próximo tema</h3>
<p>Avance quando conseguir resolver 70-80% dos problemas Easy-Medium daquele tema <strong>sem olhar hints</strong>. Não espere 100% — você aprenderá mais enquanto aprende temas avançados e volta para revisar.</p>
<h3>Checklist de domínio por área</h3>
<table>
<thead><tr><th>Área</th><th>Critério de domínio</th></tr></thead>
<tbody>
<tr><td>Big O</td><td>Analisar qualquer código em segundos</td></tr>
<tr><td>Arrays/Strings</td><td>Two Sum, anagramas, palíndromos fluentemente</td></tr>
<tr><td>Hash Map</td><td>Identificar automaticamente quando guardar algo</td></tr>
<tr><td>Stack/Queue</td><td>Parênteses, BFS, DFS sem hesitar</td></tr>
<tr><td>Busca Binária</td><td>Template memorizado e variações reconhecidas</td></tr>
<tr><td>Two Pointers</td><td>Reconhecer em 30 segundos quando usar</td></tr>
<tr><td>Sliding Window</td><td>Fixo e variável, sem confundir</td></tr>
<tr><td>Árvores</td><td>Todas as travessias, altura, diâmetro fluentemente</td></tr>
<tr><td>BFS/DFS</td><td>Saber qual usar e implementar iterativamente</td></tr>
<tr><td>Heap</td><td>K-ésimo elemento e top-K sem pensar</td></tr>
<tr><td>Grafos</td><td>Detectar ciclo, componentes, caminho</td></tr>
<tr><td>DP</td><td>Definir estado e transição para problemas 1D</td></tr>
</tbody>
</table>
    `,
  },
  {
    id: 'mapa',
    html: `
<div class="level-badge level-special">🗺 Visão Geral</div>
<h2 class="section-title">Mapa mental — Como tudo se conecta</h2>
<div class="diagram">DSA — Mapa de conexões

FUNDAMENTOS
  └── Big O → base para avaliar TUDO que vem depois

ESTRUTURAS LINEARES
  ├── Array → base de quase tudo
  │   ├── Strings (array de chars)
  │   ├── Prefix Sum (pré-computação sobre arrays)
  │   └── Sliding Window (janela sobre arrays)
  ├── Hash Map → busca O(1), memoização, contagem
  ├── Stack → DFS iterativo, parênteses, monotônica
  └── Queue → BFS, processamento em ordem

RECURSÃO → base de DFS, backtracking, DP top-down
  └── Memoização → base da DP

BUSCA BINÁRIA → O(log n) em espaço ordenado
  └── aplicada em arrays, BSTs, espaços de resposta

ÁRVORES
  ├── Árvore Binária → base
  ├── BST → busca O(log n) + propriedade de ordem
  ├── DFS (pre/in/post-order)
  ├── BFS (nível por nível)
  └── Heap → árvore binária com propriedade de prioridade

TWO POINTERS → elimina loop aninhado em dados ordenados

GRAFOS (generalização de árvores)
  ├── BFS → menor caminho, exploração por níveis
  ├── DFS → conectividade, ciclos, backtracking
  └── Union Find → componentes conectados eficientemente

TÉCNICAS AVANÇADAS
  ├── Backtracking → DFS + desfazer escolha
  ├── Greedy → escolha local ótima
  ├── DP → recursão + memoização + ordem de cálculo
  └── Tries → árvore especializada em strings/prefixos</div>
<h3>Os erros clássicos de quem está começando</h3>
<div class="callout danger">
<div class="callout-title">🚫 Erros que vão te atrasar</div>
<p><strong>1.</strong> Ver a solução antes de tentar sério. Você rouba de si mesmo o processo de aprendizado.</p>
<p><strong>2.</strong> Resolver 200 problemas fáceis sem entrar nos médios. A curva de dificuldade existe por um motivo.</p>
<p><strong>3.</strong> Não analisar complexidade das suas soluções. Resolver certo mas em O(n³) é problemático.</p>
<p><strong>4.</strong> Pular DP porque é difícil. É difícil mas é fundamental. Enfrente de frente.</p>
<p><strong>5.</strong> Não revisar. Só avançar sem consolidar é construir sobre areia.</p>
<p><strong>6.</strong> Comparar seu progresso com o de outros. Cada pessoa tem uma curva diferente.</p>
</div>
<div class="callout tip">
<div class="callout-title">🌟 Lembre sempre</div>
<p>DSA é uma habilidade, não um conhecimento. Habilidades se constroem com prática deliberada e tempo. Não existe atalho, mas existe método. Este material é o seu método. Use-o com paciência e consistência.</p>
<p>A diferença entre quem aprende e quem não aprende não é talento — é a disposição de se sentar com desconforto, pensar devagar, e não desistir quando travar. Você já deu o primeiro passo ao estar aqui.</p>
</div>
    `,
  }
];

import type { GuideSection } from '../../types/guide';

export const level1Sections: GuideSection[] = [
  {
    id: 'logica',
    html: `
<div class="level-badge level-1">⬢ Nível 1 · Base</div>
<h2 class="section-title">Lógica de resolução de problemas</h2>
<p>Antes de aprender qualquer estrutura de dado, você precisa entender como decompor problemas. Esse é o meta-skill que torna todo o resto possível.</p>
<h3>O que é um algoritmo?</h3>
<p>Um algoritmo é uma sequência finita de instruções bem definidas que resolve um problema. Simples assim. Mas o que isso significa na prática?</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Uma receita de bolo é um algoritmo. Tem entradas (ingredientes), passos definidos (instruções), e uma saída esperada (o bolo). Um algoritmo computacional faz a mesma coisa: recebe dados, processa de forma determinada, e produz um resultado.</p>
</div>
<h3>O processo de resolver problemas</h3>
<p>Todo bom solucionador de problemas segue, conscientemente ou não, um processo parecido com este:</p>
<div class="steps">
<div class="step">
<div class="step-num">1</div>
<div class="step-content">
<p><strong>Entenda o problema completamente.</strong> Quais são os inputs? Quais são os outputs? Há casos especiais (edge cases)? Qual é o tamanho dos dados?</p>
</div>
</div>
<div class="step">
<div class="step-num">2</div>
<div class="step-content">
<p><strong>Trabalhe com exemplos concretos.</strong> Crie 2-3 exemplos à mão. Um normal, um pequeno e um especial (lista vazia, número negativo, etc.).</p>
</div>
</div>
<div class="step">
<div class="step-num">3</div>
<div class="step-content">
<p><strong>Pense na força bruta primeiro.</strong> Qual é a solução mais óbvia, mesmo que lenta? Isso define o ponto de partida e clarifica o problema.</p>
</div>
</div>
<div class="step">
<div class="step-num">4</div>
<div class="step-content">
<p><strong>Otimize.</strong> O que está sendo redundante? O que pode ser pré-computado? Qual estrutura de dados ajudaria?</p>
</div>
</div>
<div class="step">
<div class="step-num">5</div>
<div class="step-content">
<p><strong>Implemente com clareza.</strong> Código limpo é mais fácil de debugar. Variáveis com nomes descritivos, funções pequenas.</p>
</div>
</div>
<div class="step">
<div class="step-num">6</div>
<div class="step-content">
<p><strong>Teste nos seus exemplos.</strong> Especialmente nos casos especiais.</p>
</div>
</div>
</div>
<div class="callout tip">
<div class="callout-title">🎯 Dica de ouro</div>
<p>Se você não consegue resolver o problema no papel (com exemplos à mão), você não vai resolver no código. Sempre comece analógico, depois vá para o digital.</p>
</div>
<h3>Como decompor um problema</h3>
<p>Problemas complexos são compostos de sub-problemas menores. A habilidade mais importante em DSA é identificar esses sub-problemas e resolvê-los individualmente.</p>
<p><strong>Exemplo:</strong> "Dado um array de inteiros, encontre o par que soma ao valor alvo."</p>
<p>Decompondo: <strong>(1)</strong> Para cada elemento, preciso saber se o complemento (alvo - elemento) existe no array. <strong>(2)</strong> Como verifico se um valor existe eficientemente? Com um hash map. <strong>(3)</strong> Então: percorro o array, guardo cada elemento no hash map, e para cada elemento verifico se o complemento já está no map.</p>
<p>Veja: o problema complexo se tornou três sub-problemas simples, e cada um tem uma resposta clara.</p>
    `,
  },
  {
    id: 'bigo',
    html: `
<div class="level-badge level-1">⬢ Nível 1 · Base</div>
<h2 class="section-title">Big O — Complexidade de Tempo e Espaço</h2>
<p>Big O é a linguagem que usamos para falar sobre a <strong>eficiência de algoritmos</strong>. Sem ela, você não consegue comparar soluções ou justificar escolhas.</p>
<h3>O que é Big O?</h3>
<p>Big O descreve como o tempo de execução (ou uso de memória) de um algoritmo cresce conforme o tamanho dos dados de entrada cresce. Não é sobre velocidade absoluta — é sobre <strong>taxa de crescimento</strong>.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Imagine que você precisa encontrar o nome de uma pessoa em uma lista. Se a lista tem 10 nomes, você pode verificar um por um rapidamente. Se a lista tem 10 milhões de nomes, essa abordagem leva tempo proporcional. O Big O captura exatamente essa relação: como o tempo escala com o tamanho do problema.</p>
</div>
<h3>As complexidades mais importantes</h3>
<table>
<thead>
<tr>
<th>Notação</th>
<th>Nome</th>
<th>Exemplo intuitivo</th>
<th>Comportamento com n=1.000</th>
</tr>
</thead>
<tbody>
<tr><td class="o1">O(1)</td><td>Constante</td><td>Acessar posição de array</td><td>~1 operação</td></tr>
<tr><td class="olog">O(log n)</td><td>Logarítmica</td><td>Busca binária</td><td>~10 operações</td></tr>
<tr><td class="on">O(n)</td><td>Linear</td><td>Percorrer uma lista</td><td>~1.000 operações</td></tr>
<tr><td class="onlog">O(n log n)</td><td>Linearítmica</td><td>Merge Sort</td><td>~10.000 operações</td></tr>
<tr><td class="on2">O(n²)</td><td>Quadrática</td><td>Dois loops aninhados</td><td>~1.000.000 operações</td></tr>
<tr><td class="o2n">O(2ⁿ)</td><td>Exponencial</td><td>Subconjuntos de um conjunto</td><td>≈ 10^301 operações</td></tr>
</tbody>
</table>
<div class="callout warn">
<div class="callout-title">⚠ Atenção</div>
<p>Big O descreve o pior caso (worst case) em geral. Também existem análise de melhor caso (best case) e caso médio (average case), mas o pior caso é o mais útil na prática porque garante o limite superior do tempo.</p>
</div>
<h3>Como calcular Big O na prática</h3>
<p><strong>Regra 1:</strong> Loops simples = O(n). Cada elemento visitado uma vez.</p>
<pre><code><span class="c"># O(n) — percorre o array uma vez</span>
<span class="k">for</span> item <span class="k">in</span> array:
    print(item)</code></pre>
<p><strong>Regra 2:</strong> Loops aninhados = multiplica. Dois loops = O(n²).</p>
<pre><code><span class="c"># O(n²) — para cada item, percorre tudo de novo</span>
<span class="k">for</span> i <span class="k">in</span> array:
    <span class="k">for</span> j <span class="k">in</span> array:
        print(i, j)</code></pre>
<p><strong>Regra 3:</strong> Descarte constantes e termos menores. O(2n + 5) = O(n). O(n² + n) = O(n²).</p>
<p><strong>Regra 4:</strong> Operações sequenciais = soma (mas descarte o menor). O(n) + O(n²) = O(n²).</p>
<h3>Complexidade de Espaço</h3>
<p>Além do tempo, todo algoritmo usa memória. A complexidade de espaço mede quanto espaço extra o algoritmo precisa além dos dados de entrada.</p>
<div class="compare-grid">
<div class="compare-card a">
<h5>Espaço O(1) — Constante</h5>
<ul>
<li>Usa poucas variáveis fixas</li>
<li>Não depende do tamanho do input</li>
<li>Ideal quando memória é limitada</li>
<li>Ex: trocar dois valores in-place</li>
</ul>
</div>
<div class="compare-card b">
<h5>Espaço O(n) — Linear</h5>
<ul>
<li>Cria estrutura proporcional ao input</li>
<li>Comum em algoritmos que usam hash maps</li>
<li>Troca memória por velocidade</li>
<li>Ex: contar frequência de elementos</li>
</ul>
</div>
</div>
<h3>Erros comuns ao analisar complexidade</h3>
<div class="callout danger">
<div class="callout-title">🚫 Armadilhas comuns</div>
<p><strong>Erro 1:</strong> Confundir operações com linhas de código. Uma linha pode ter complexidade O(n) escondida (ex: <code>.sort()</code> é O(n log n)).</p>
<p><strong>Erro 2:</strong> Esquecer que operações de dicionário (hash map) podem ter pior caso O(n), mas são O(1) na média.</p>
<p><strong>Erro 3:</strong> Ignorar a complexidade de espaço da call stack em recursão. Cada chamada recursiva ocupa espaço.</p>
</div>
<div class="exercise">
<div class="exercise-header">
<span class="exercise-type ex-conceptual">Exercício Conceitual</span>
<h5>Identifique as complexidades</h5>
</div>
<div class="exercise-body">
<p>Para cada trecho abaixo, identifique a complexidade de tempo e espaço:</p>
<p><strong>1.</strong> Encontrar o maior elemento em um array não ordenado.</p>
<p><strong>2.</strong> Verificar se um número é primo.</p>
<p><strong>3.</strong> Dado um array de n elementos, gerar todos os pares possíveis.</p>
<p><em>Resposta: 1) O(n) tempo, O(1) espaço. 2) O(√n) tempo, O(1) espaço. 3) O(n²) tempo, O(1) espaço.</em></p>
</div>
</div>
    `,
  },
  {
    id: 'tradeoffs',
    html: `
<div class="level-badge level-1">⬢ Nível 1 · Base</div>
<h2 class="section-title">Trade-offs — A arte de escolher</h2>
<p>Um trade-off (troca, compromisso) em algoritmos é sempre uma decisão entre recursos concorrentes. Na maioria das vezes, você está trocando tempo por espaço, ou vice-versa.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Imagine que você precisa de um táxi amanhã cedo. Você pode ligar agora e reservar (gasta tempo agora, economiza estresse amanhã), ou pode tentar pegar um na rua (não gasta tempo agora, mas arrisca tempo amanhã). Todo algoritmo faz escolhas parecidas.</p>
</div>
<h3>O trade-off mais comum: Tempo vs. Espaço</h3>
<p>Muitas otimizações de algoritmos funcionam assim: <strong>use mais memória para economizar tempo</strong>. O hash map é o exemplo perfeito — ele usa O(n) de memória para transformar buscas de O(n) em O(1).</p>
<p>A pergunta certa não é "qual é melhor?". É: <strong>dado o meu contexto, qual recurso é mais valioso?</strong></p>
<table>
<thead>
<tr><th>Contexto</th><th>Recurso escasso</th><th>Estratégia</th></tr>
</thead>
<tbody>
<tr><td>Banco de dados com bilhões de registros</td><td>Tempo</td><td>Use mais memória (índices, cache)</td></tr>
<tr><td>Dispositivo embarcado com 256KB de RAM</td><td>Memória</td><td>Use algoritmos in-place mesmo que mais lentos</td></tr>
<tr><td>Sistema em tempo real (latência crítica)</td><td>Tempo</td><td>Pré-compute tudo que puder</td></tr>
<tr><td>Pipeline de dados offline</td><td>Nenhum crítico</td><td>Prefira clareza e manutenibilidade</td></tr>
</tbody>
</table>
    `,
  }
];

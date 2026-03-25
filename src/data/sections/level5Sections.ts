import type { GuideSection } from '../../types/guide';

export const level5Sections: GuideSection[] = [
  {
    id: 'graphs',
    html: `
<div class="level-badge level-5">◉ Nível 5 · Avançado</div>
<h2 class="section-title">Grafos — A estrutura mais geral</h2>
<p>Um grafo é um conjunto de vértices (nós) conectados por arestas (edges). Árvores são grafos! Mas grafos são mais gerais: podem ter ciclos, direções e pesos.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Uma rede social é um grafo. Cada pessoa é um vértice. Cada amizade é uma aresta. Se a amizade é mútua, a aresta é não-direcionada. Se fosse "segue mas não é seguido de volta" (como no Twitter), seria direcionada. Se cada conexão tivesse um "peso de proximidade", seria ponderada.</p>
</div>
<h3>Representações de grafo</h3>
<div class="compare-grid">
<div class="compare-card a">
<h5>Lista de Adjacência</h5>
<ul>
<li>Dicionário: vértice → lista de vizinhos</li>
<li>Espaço: O(V + E)</li>
<li>Ideal para grafos esparsos</li>
<li>Iteração sobre vizinhos: O(grau)</li>
<li>Verificar aresta: O(grau)</li>
</ul>
</div>
<div class="compare-card b">
<h5>Matriz de Adjacência</h5>
<ul>
<li>Grid V×V: matrix[i][j] = 1 se há aresta</li>
<li>Espaço: O(V²)</li>
<li>Ideal para grafos densos</li>
<li>Verificar aresta: O(1)</li>
<li>Iteração sobre vizinhos: O(V)</li>
</ul>
</div>
</div>
<pre><code><span class="c"># Lista de adjacência (mais comum em entrevistas)</span>
grafo = {
    <span class="n">0</span>: [<span class="n">1</span>, <span class="n">2</span>],
    <span class="n">1</span>: [<span class="n">0</span>, <span class="n">3</span>],
    <span class="n">2</span>: [<span class="n">0</span>],
    <span class="n">3</span>: [<span class="n">1</span>]
}

<span class="c"># BFS em grafo</span>
<span class="k">def</span> <span class="f">bfs_grafo</span>(grafo, inicio):
    visitado = set([inicio])
    fila = deque([inicio])

    <span class="k">while</span> fila:
        vertice = fila.popleft()
        print(vertice)
        <span class="k">for</span> vizinho <span class="k">in</span> grafo[vertice]:
            <span class="k">if</span> vizinho <span class="k">not in</span> visitado:
                visitado.add(vizinho)
                fila.append(vizinho)

<span class="c"># DFS em grafo</span>
<span class="k">def</span> <span class="f">dfs_grafo</span>(grafo, vertice, visitado=<span class="k">None</span>):
    <span class="k">if</span> visitado <span class="k">is None</span>: visitado = set()
    visitado.add(vertice)
    print(vertice)
    <span class="k">for</span> vizinho <span class="k">in</span> grafo[vertice]:
        <span class="k">if</span> vizinho <span class="k">not in</span> visitado:
            dfs_grafo(grafo, vizinho, visitado)</code></pre>
<div class="callout warn">
<div class="callout-title">⚠ Diferença crítica: grafos vs. árvores</div>
<p>Em árvores, não há ciclos, então DFS/BFS nunca visita o mesmo nó duas vezes. Em grafos, SEMPRE use um conjunto "visitado" para evitar loops infinitos.</p>
</div>
    `,
  },
  {
    id: 'union-find',
    html: `
<div class="level-badge level-5">◉ Nível 5 · Avançado</div>
<h2 class="section-title">Union Find — Componentes conectados</h2>
<p>Union Find (também chamado Disjoint Set Union — DSU) é uma estrutura para rastrear quais elementos pertencem ao mesmo conjunto (componente conectado).</p>
<pre><code><span class="k">class</span> <span class="t">UnionFind</span>:
    <span class="k">def</span> <span class="f">__init__</span>(self, n):
        self.pai = list(range(n))  <span class="c"># cada nó é seu próprio pai</span>
        self.rank = [<span class="n">0</span>] * n

    <span class="k">def</span> <span class="f">encontrar</span>(self, x):
        <span class="c"># Compressão de caminho</span>
        <span class="k">if</span> self.pai[x] != x:
            self.pai[x] = self.encontrar(self.pai[x])
        <span class="k">return</span> self.pai[x]

    <span class="k">def</span> <span class="f">unir</span>(self, x, y):
        px, py = self.encontrar(x), self.encontrar(y)
        <span class="k">if</span> px == py: <span class="k">return False</span>  <span class="c"># já no mesmo conjunto</span>
        <span class="c"># União por rank</span>
        <span class="k">if</span> self.rank[px] &lt; self.rank[py]: px, py = py, px
        self.pai[py] = px
        <span class="k">if</span> self.rank[px] == self.rank[py]: self.rank[px] += <span class="n">1</span>
        <span class="k">return True</span>

<span class="c"># Praticamente O(α(n)) ≈ O(1) com path compression + union by rank</span></code></pre>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Union Find</div>
<p>"Componentes conectados", "quantos grupos?", "esses dois elementos estão conectados?", "detectar ciclo em grafo não-direcionado". Perfeito para problemas onde você vai adicionando arestas e precisa verificar conectividade.</p>
</div>
    `,
  },
  {
    id: 'backtracking',
    html: `
<div class="level-badge level-5">◉ Nível 5 · Avançado</div>
<h2 class="section-title">Backtracking — Explorar e retroceder</h2>
<p>Backtracking é uma técnica recursiva para resolver problemas que requerem explorar múltiplas possibilidades. Você vai construindo uma solução passo a passo, e quando encontra um caminho sem saída, <em>desfaz</em> o último passo (backtrack) e tenta outra opção.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Imagine um labirinto. Você explora um corredor até o fim. Se chegou a um beco sem saída, você volta para a última encruzilhada e tenta outro caminho. Backtracking é exatamente isso: explorar sistematicamente todas as possibilidades, desfazendo escolhas quando chegam a dead ends.</p>
</div>
<pre><code><span class="c"># Template de backtracking</span>
<span class="k">def</span> <span class="f">backtrack</span>(estado_atual, escolhas, resultado):
    <span class="c"># Caso base: chegou em uma solução válida</span>
    <span class="k">if</span> eh_solucao(estado_atual):
        resultado.append(list(estado_atual))
        <span class="k">return</span>

    <span class="k">for</span> escolha <span class="k">in</span> escolhas:
        <span class="k">if</span> eh_valida(escolha, estado_atual):
            estado_atual.append(escolha)    <span class="c"># faz a escolha</span>
            backtrack(estado_atual, ...)     <span class="c"># explora recursivamente</span>
            estado_atual.pop()              <span class="c"># DESFAZ a escolha (backtrack!)</span>

<span class="c"># Exemplo: todas as permutações de [1, 2, 3]</span>
<span class="k">def</span> <span class="f">permutacoes</span>(nums):
    resultado = []

    <span class="k">def</span> <span class="f">backtrack</span>(caminho, restante):
        <span class="k">if not</span> restante:
            resultado.append(caminho[:])
            <span class="k">return</span>
        <span class="k">for</span> i <span class="k">in</span> range(len(restante)):
            caminho.append(restante[i])
            backtrack(caminho, restante[:<span class="n">i</span>] + restante[<span class="n">i</span>+<span class="n">1</span>:])
            caminho.pop()  <span class="c"># backtrack!</span>

    backtrack([], nums)
    <span class="k">return</span> resultado</code></pre>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Backtracking</div>
<p>"Todas as combinações", "todas as permutações", "todos os subconjuntos", "N-Queens", "Sudoku", "geração de todos os caminhos válidos". Qualquer problema que pede TODOS os resultados possíveis com alguma restrição.</p>
</div>
    `,
  },
  {
    id: 'greedy',
    html: `
<div class="level-badge level-5">◉ Nível 5 · Avançado</div>
<h2 class="section-title">Greedy — Algoritmos Gulosos</h2>
<p>Um algoritmo greedy (guloso) faz sempre a escolha localmente ótima em cada passo, sem reconsiderar escolhas passadas. A aposta é que decisões localmente ótimas levam a uma solução globalmente ótima.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Imagine troco de uma máquina de venda automática. Para dar troco de R$0,86, ela usa sempre a moeda de maior valor possível: primeiro R$0,50, depois R$0,25, depois R$0,10, depois R$0,01. Isso é greedy. Funciona para o sistema monetário brasileiro, mas nem sempre funciona — em alguns sistemas de moedas inventados, essa estratégia dá o troco errado.</p>
</div>
<pre><code><span class="c"># Problema clássico: interval scheduling (agendamento de intervalos)</span>
<span class="c"># Quantas reuniões sem sobreposição cabem no dia?</span>

<span class="k">def</span> <span class="f">max_reunioes</span>(intervalos):
    <span class="c"># Greedy: sempre escolhe a reunião que termina mais cedo</span>
    intervalos.sort(key=<span class="k">lambda</span> x: x[<span class="n">1</span>])  <span class="c"># ordena por fim</span>
    contagem = <span class="n">0</span>
    fim_ultimo = -float(<span class="s">'inf'</span>)

    <span class="k">for</span> inicio, fim <span class="k">in</span> intervalos:
        <span class="k">if</span> inicio &gt;= fim_ultimo:
            contagem += <span class="n">1</span>
            fim_ultimo = fim

    <span class="k">return</span> contagem</code></pre>
<div class="callout warn">
<div class="callout-title">⚠ Quando Greedy não funciona</div>
<p>Greedy falha quando a melhor escolha local leva a um caminho subótimo globalmente. Nesses casos, você precisa de Programação Dinâmica. A prova de que greedy funciona para um problema específico geralmente envolve mostrar que a "troca" — substituir qualquer solução ótima por outra que começa com a escolha greedy — nunca piora o resultado.</p>
</div>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Greedy</div>
<p>"Máximo número de ...", "mínimo custo para ...", intervalos, agendamentos, seleção de atividades. Sempre que você pode provar que a escolha ótima local não compromete a solução global.</p>
</div>
    `,
  },
  {
    id: 'dp',
    html: `
<div class="level-badge level-5">◉ Nível 5 · Avançado</div>
<h2 class="section-title">Programação Dinâmica — O coração avançado</h2>
<p>Programação Dinâmica (DP — Dynamic Programming) é uma técnica para resolver problemas de otimização que possuem <strong>subestrutura ótima</strong> e <strong>subproblemas sobrepostos</strong>. É a técnica mais temida e mais importante de DSA.</p>
<h3>Dois requisitos para aplicar DP</h3>
<p><strong>1. Subestrutura ótima:</strong> a solução ótima do problema pode ser construída a partir das soluções ótimas dos subproblemas.</p>
<p><strong>2. Subproblemas sobrepostos:</strong> os mesmos subproblemas são resolvidos repetidamente. Se cada subproblema fosse único, seria melhor dividir e conquistar.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Calcular o caminho mais curto entre duas cidades em um mapa. O caminho ótimo de A até C, passando por B, usa o caminho ótimo de A até B E o caminho ótimo de B até C. Isso é subestrutura ótima. E se você precisa calcular vários caminhos, B vai aparecer como intermediário muitas vezes — subproblemas sobrepostos. DP guarda o caminho mínimo até cada cidade para não recalcular.</p>
</div>
<h3>Duas abordagens: Top-Down e Bottom-Up</h3>
<div class="compare-grid">
<div class="compare-card a">
<h5>Top-Down (Memoização)</h5>
<ul>
<li>Recursão + cache de resultados</li>
<li>Mais intuitivo de pensar</li>
<li>Calcula apenas o necessário</li>
<li>Overhead de recursão</li>
<li>Código mais próximo do raciocínio natural</li>
</ul>
</div>
<div class="compare-card b">
<h5>Bottom-Up (Tabulação)</h5>
<ul>
<li>Iterativo com tabela de resultados</li>
<li>Sem overhead de recursão</li>
<li>Calcula todos os subproblemas</li>
<li>Mais eficiente em prática</li>
<li>Código mais compacto, mas menos intuitivo</li>
</ul>
</div>
</div>
<h3>Exemplo completo: Problema da Mochila 0/1</h3>
<p>Dado n itens com pesos e valores, e uma mochila com capacidade W, maximize o valor total sem exceder o peso.</p>
<pre><code><span class="c"># Bottom-up DP — O(n*W) tempo e espaço</span>
<span class="k">def</span> <span class="f">mochila</span>(pesos, valores, W):
    n = len(pesos)
    <span class="c"># dp[i][w] = valor máximo usando itens 0..i com capacidade w</span>
    dp = [[<span class="n">0</span>] * (W + <span class="n">1</span>) <span class="k">for</span> _ <span class="k">in</span> range(n + <span class="n">1</span>)]

    <span class="k">for</span> i <span class="k">in</span> range(<span class="n">1</span>, n + <span class="n">1</span>):
        <span class="k">for</span> w <span class="k">in</span> range(W + <span class="n">1</span>):
            <span class="c"># Opção 1: não pegar o item i</span>
            dp[i][w] = dp[i-<span class="n">1</span>][w]
            <span class="c"># Opção 2: pegar o item i (se couber)</span>
            <span class="k">if</span> pesos[i-<span class="n">1</span>] &lt;= w:
                dp[i][w] = max(dp[i][w],
                    dp[i-<span class="n">1</span>][w - pesos[i-<span class="n">1</span>]] + valores[i-<span class="n">1</span>])

    <span class="k">return</span> dp[n][W]

<span class="c"># Exemplo: Coin Change (troco mínimo)</span>
<span class="k">def</span> <span class="f">min_moedas</span>(moedas, quantia):
    <span class="c"># dp[i] = mínimo de moedas para fazer a quantia i</span>
    dp = [float(<span class="s">'inf'</span>)] * (quantia + <span class="n">1</span>)
    dp[<span class="n">0</span>] = <span class="n">0</span>  <span class="c"># caso base: 0 moedas para quantia 0</span>

    <span class="k">for</span> i <span class="k">in</span> range(<span class="n">1</span>, quantia + <span class="n">1</span>):
        <span class="k">for</span> moeda <span class="k">in</span> moedas:
            <span class="k">if</span> moeda &lt;= i:
                dp[i] = min(dp[i], dp[i - moeda] + <span class="n">1</span>)

    <span class="k">return</span> dp[quantia] <span class="k">if</span> dp[quantia] != float(<span class="s">'inf'</span>) <span class="k">else</span> -<span class="n">1</span></code></pre>
<h3>O processo de pensar em DP</h3>
<div class="steps">
<div class="step"><div class="step-num">1</div><div class="step-content"><p><strong>Defina o estado:</strong> o que dp[i] (ou dp[i][j]) representa? Seja explícito e preciso.</p></div></div>
<div class="step"><div class="step-num">2</div><div class="step-content"><p><strong>Encontre a transição:</strong> como dp[i] se relaciona com dp[i-1] ou outros estados anteriores?</p></div></div>
<div class="step"><div class="step-num">3</div><div class="step-content"><p><strong>Defina o caso base:</strong> quais estados têm resposta óbvia sem depender de outros?</p></div></div>
<div class="step"><div class="step-num">4</div><div class="step-content"><p><strong>Defina a ordem de cálculo:</strong> calcule os subproblemas menores antes dos maiores.</p></div></div>
<div class="step"><div class="step-num">5</div><div class="step-content"><p><strong>Identifique a resposta:</strong> qual estado ou combinação de estados é a resposta final?</p></div></div>
</div>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é DP</div>
<p>"Máximo/mínimo de ...", "quantas formas de...", "existe uma forma de...", "subsequência mais longa", "subarray com maior soma". Qualquer problema de otimização onde a força bruta faz trabalho repetido.</p>
</div>
    `,
  },
  {
    id: 'tries',
    html: `
<div class="level-badge level-5">◉ Nível 5 · Avançado</div>
<h2 class="section-title">Tries — Árvore de prefixos</h2>
<p>Uma Trie (pronuncia-se "trai") é uma árvore especializada para armazenar strings, onde cada caminho da raiz a uma folha representa uma palavra, e nós com o mesmo prefixo são compartilhados.</p>
<pre><code><span class="k">class</span> <span class="t">NoTrie</span>:
    <span class="k">def</span> <span class="f">__init__</span>(self):
        self.filhos = {}
        self.fim = <span class="k">False</span>

<span class="k">class</span> <span class="t">Trie</span>:
    <span class="k">def</span> <span class="f">__init__</span>(self):
        self.raiz = NoTrie()

    <span class="k">def</span> <span class="f">inserir</span>(self, palavra):
        no = self.raiz
        <span class="k">for</span> char <span class="k">in</span> palavra:
            <span class="k">if</span> char <span class="k">not in</span> no.filhos:
                no.filhos[char] = NoTrie()
            no = no.filhos[char]
        no.fim = <span class="k">True</span>

    <span class="k">def</span> <span class="f">buscar</span>(self, palavra):
        no = self.raiz
        <span class="k">for</span> char <span class="k">in</span> palavra:
            <span class="k">if</span> char <span class="k">not in</span> no.filhos:
                <span class="k">return False</span>
            no = no.filhos[char]
        <span class="k">return</span> no.fim</code></pre>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Trie</div>
<p>Autocompletar, busca por prefixo, "quantas palavras começam com X?", dicionário com prefixos, validação eficiente de palavras. Sempre que o problema envolve operações de prefixo em coleções de strings.</p>
</div>
    `,
  },
  {
    id: 'bits',
    html: `
<div class="level-badge level-5">◉ Nível 5 · Avançado</div>
<h2 class="section-title">Manipulação de Bits — Bit Manipulation</h2>
<p>Operações sobre a representação binária de números. Útil para otimizações e para problemas onde conjuntos ou flags são representados por bits.</p>
<table>
<thead><tr><th>Operação</th><th>Símbolo</th><th>Uso prático</th></tr></thead>
<tbody>
<tr><td>AND</td><td><code>&amp;</code></td><td>Verificar se bit está ligado: <code>n &amp; 1</code> (último bit)</td></tr>
<tr><td>OR</td><td><code>|</code></td><td>Ligar um bit específico</td></tr>
<tr><td>XOR</td><td><code>^</code></td><td>Encontrar elemento único (XOR cancela pares)</td></tr>
<tr><td>NOT</td><td><code>~</code></td><td>Inverter todos os bits</td></tr>
<tr><td>Left shift</td><td><code>&lt;&lt;</code></td><td>Multiplicar por 2: <code>n &lt;&lt; 1</code></td></tr>
<tr><td>Right shift</td><td><code>&gt;&gt;</code></td><td>Dividir por 2: <code>n &gt;&gt; 1</code></td></tr>
</tbody>
</table>
<pre><code><span class="c"># Clássico de bit: encontrar o único elemento não-duplicado</span>
<span class="k">def</span> <span class="f">elemento_unico</span>(nums):
    resultado = <span class="n">0</span>
    <span class="k">for</span> n <span class="k">in</span> nums:
        resultado ^= n  <span class="c"># XOR: pares se cancelam, único sobrevive</span>
    <span class="k">return</span> resultado

<span class="c"># [4, 1, 2, 1, 2] → 4^1^2^1^2 = 4^(1^1)^(2^2) = 4^0^0 = 4</span>

<span class="c"># Verificar se n é potência de 2</span>
<span class="k">def</span> <span class="f">potencia_de_2</span>(n):
    <span class="k">return</span> n &gt; <span class="n">0</span> <span class="k">and</span> (n &amp; (n - <span class="n">1</span>)) == <span class="n">0</span>
<span class="c"># n=8=1000, n-1=7=0111, AND=0000 → é potência de 2</span></code></pre>
    `,
  }
];

import type { GuideSection } from '../../types/guide';

export const level4Sections: GuideSection[] = [
  {
    id: 'trees',
    html: `
<div class="level-badge level-4">◆ Nível 4 · Intermediário</div>
<h2 class="section-title">Árvores — Estruturas hierárquicas</h2>
<p>Uma árvore é uma estrutura de dados hierárquica composta por nós, onde cada nó pode ter zero ou mais filhos, e existe exatamente um nó raiz (root) sem pai.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Pense na árvore genealógica da sua família. Há um ancestral no topo (raiz). Cada pessoa tem zero ou mais filhos. Qualquer pessoa conecta à raiz por exatamente um caminho único. Não há loops.</p>
</div>
<div class="diagram">Terminologia de árvore:

         [A]          ← raiz (root)
        /   \\
      [B]   [C]       ← filhos de A, nós internos
      / \\     \\
    [D] [E]   [F]     ← D, E, F são folhas (leaves)

  - Raiz (root): nó sem pai — A
  - Folha (leaf): nó sem filhos — D, E, F
  - Altura (height): comprimento do caminho mais longo até uma folha
  - Profundidade (depth): distância do nó até a raiz
  - Subárvore: qualquer nó + seus descendentes</div>
<h3>Árvore Binária</h3>
<p>Uma árvore binária é uma árvore onde cada nó tem no máximo 2 filhos: filho esquerdo e filho direito.</p>
<pre><code><span class="k">class</span> <span class="t">NoArvore</span>:
    <span class="k">def</span> <span class="f">__init__</span>(self, val=<span class="n">0</span>, esq=<span class="k">None</span>, dir=<span class="k">None</span>):
        self.val = val
        self.esq = esq
        self.dir = dir</code></pre>
    `,
  },
  {
    id: 'bst',
    html: `
<div class="level-badge level-4">◆ Nível 4 · Intermediário</div>
<h2 class="section-title">Árvore Binária de Busca (BST)</h2>
<p>Uma BST (Binary Search Tree — Árvore Binária de Busca) é uma árvore binária com uma propriedade adicional: para qualquer nó, todos os valores na subárvore esquerda são menores, e todos na direita são maiores.</p>
<div class="diagram">Exemplo de BST válida:

          [8]
         /   \\
       [3]   [10]
       / \\      \\
     [1] [6]   [14]
         / \\   /
       [4] [7] [13]

Regra: para qualquer nó N:
  - todos os nós à esquerda &lt; N
  - todos os nós à direita &gt; N</div>
<div class="compare-grid">
<div class="compare-card a">
<h5>Árvore Binária Comum</h5>
<ul>
<li>Sem restrição de ordenação</li>
<li>Busca: O(n) no pior caso</li>
<li>Inserção: qualquer posição</li>
<li>Útil para representar hierarquias</li>
</ul>
</div>
<div class="compare-card b">
<h5>BST — Árvore Binária de Busca</h5>
<ul>
<li>Elementos ordenados implicitamente</li>
<li>Busca: O(log n) balanceada, O(n) degenerada</li>
<li>Inserção mantém propriedade de ordem</li>
<li>Útil para busca/inserção/remoção eficiente</li>
</ul>
</div>
</div>
<pre><code><span class="k">def</span> <span class="f">busca_bst</span>(raiz, alvo):
    <span class="k">if not</span> raiz <span class="k">or</span> raiz.val == alvo:
        <span class="k">return</span> raiz

    <span class="k">if</span> alvo &lt; raiz.val:
        <span class="k">return</span> busca_bst(raiz.esq, alvo)  <span class="c"># vai para esquerda</span>
    <span class="k">else</span>:
        <span class="k">return</span> busca_bst(raiz.dir, alvo)  <span class="c"># vai para direita

<span class="c"># Em uma BST balanceada: O(log n) — cada passo elimina metade da árvore</span></span></code></pre>
<div class="callout warn">
<div class="callout-title">⚠ BST degenerada</div>
<p>Se você inserir elementos já ordenados (1, 2, 3, 4, 5...) em uma BST, ela vira uma "lista encadeada disfarçada" e a busca volta a ser O(n). BSTs balanceadas (AVL, Red-Black) resolvem isso, mas têm implementação mais complexa.</p>
</div>
    `,
  },
  {
    id: 'tree-traversal',
    html: `
<div class="level-badge level-4">◆ Nível 4 · Intermediário</div>
<h2 class="section-title">Travessia de Árvore</h2>
<p>Traversal (travessia) é o processo de visitar todos os nós de uma árvore. Existem múltiplas ordens, e a escolha da ordem depende do que você precisa fazer com os nós.</p>
<h3>DFS em árvores — 3 variações</h3>
<div class="diagram">Árvore de exemplo:
         [1]
        /   \\
      [2]   [3]
      / \\
    [4] [5]

Pré-ordem (Pre-order):  1 2 4 5 3  (raiz, esq, dir)
Em-ordem (In-order):    4 2 5 1 3  (esq, raiz, dir)  ← ordena BST!
Pós-ordem (Post-order): 4 5 2 3 1  (esq, dir, raiz)</div>
<pre><code><span class="c"># Pre-order: útil para copiar ou serializar árvores</span>
<span class="k">def</span> <span class="f">pre_order</span>(raiz):
    <span class="k">if not</span> raiz: <span class="k">return</span>
    print(raiz.val)   <span class="c"># processa ANTES dos filhos</span>
    pre_order(raiz.esq)
    pre_order(raiz.dir)

<span class="c"># In-order: em BST, produz valores em ordem crescente!</span>
<span class="k">def</span> <span class="f">in_order</span>(raiz):
    <span class="k">if not</span> raiz: <span class="k">return</span>
    in_order(raiz.esq)
    print(raiz.val)   <span class="c"># processa ENTRE os filhos</span>
    in_order(raiz.dir)

<span class="c"># Post-order: útil para deletar árvores (deleta filhos antes do pai)</span>
<span class="k">def</span> <span class="f">post_order</span>(raiz):
    <span class="k">if not</span> raiz: <span class="k">return</span>
    post_order(raiz.esq)
    post_order(raiz.dir)
    print(raiz.val)   <span class="c"># processa DEPOIS dos filhos</span></code></pre>
<h3>BFS em árvores — Nível por nível</h3>
<pre><code><span class="k">from</span> collections <span class="k">import</span> deque

<span class="k">def</span> <span class="f">bfs_arvore</span>(raiz):
    <span class="k">if not</span> raiz: <span class="k">return</span> []
    resultado = []
    fila = deque([raiz])

    <span class="k">while</span> fila:
        nivel_tamanho = len(fila)
        nivel_atual = []

        <span class="k">for</span> _ <span class="k">in</span> range(nivel_tamanho):
            no = fila.popleft()
            nivel_atual.append(no.val)
            <span class="k">if</span> no.esq: fila.append(no.esq)
            <span class="k">if</span> no.dir: fila.append(no.dir)

        resultado.append(nivel_atual)
    <span class="k">return</span> resultado
<span class="c"># Retorna [[1], [2, 3], [4, 5]] para a árvore acima</span></code></pre>
    `,
  },
  {
    id: 'bfs-dfs',
    html: `
<div class="level-badge level-4">◆ Nível 4 · Intermediário</div>
<h2 class="section-title">BFS vs DFS — Quando usar cada um</h2>
<div class="compare-grid">
<div class="compare-card a">
<h5>BFS — Busca em Largura</h5>
<ul>
<li>Explora nível por nível</li>
<li>Usa fila (Queue)</li>
<li>Encontra caminho <em>mais curto</em> (em grafos não ponderados)</li>
<li>Bom para: menor distância, alcance por nível</li>
<li>Memória: O(largura máxima)</li>
</ul>
</div>
<div class="compare-card b">
<h5>DFS — Busca em Profundidade</h5>
<ul>
<li>Vai até o fundo antes de voltar</li>
<li>Usa pilha (ou recursão)</li>
<li>Não garante caminho mais curto</li>
<li>Bom para: explorar todos os caminhos, backtracking</li>
<li>Memória: O(altura máxima)</li>
</ul>
</div>
</div>
<div class="callout tip">
<div class="callout-title">🎯 Regra prática de escolha</div>
<p><strong>Use BFS quando:</strong> "menor número de passos", "nível mais próximo", "menor distância".</p>
<p><strong>Use DFS quando:</strong> "existe um caminho?", "todos os caminhos possíveis", "explorar recursivamente".</p>
</div>
    `,
  },
  {
    id: 'heaps',
    html: `
<div class="level-badge level-4">◆ Nível 4 · Intermediário</div>
<h2 class="section-title">Heaps &amp; Priority Queue — Fila de prioridade</h2>
<p>Um heap (montículo) é uma árvore binária com uma propriedade especial: o pai sempre é maior (max-heap) ou menor (min-heap) que os filhos. Isso permite extrair o maior/menor elemento em O(log n).</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Um pronto-socorro usa uma fila de prioridade. Não é quem chegou primeiro que é atendido — é quem está em estado mais crítico. O heap é a estrutura que implementa isso: sempre mantém o "mais prioritário" acessível imediatamente.</p>
</div>
<table>
<thead><tr><th>Operação</th><th>Heap</th><th>Por quê não O(1)?</th></tr></thead>
<tbody>
<tr><td>Ver mínimo/máximo</td><td class="o1">O(1)</td><td>Está sempre na raiz</td></tr>
<tr><td>Inserir</td><td class="olog">O(log n)</td><td>Precisa "subir" para restaurar propriedade</td></tr>
<tr><td>Extrair min/max</td><td class="olog">O(log n)</td><td>Remove raiz, reorganiza a árvore</td></tr>
<tr><td>Construir de array</td><td class="on">O(n)</td><td>Algoritmo heapify otimizado</td></tr>
</tbody>
</table>
<pre><code><span class="k">import</span> heapq

<span class="c"># Python tem min-heap por padrão</span>
heap = []
heapq.heappush(heap, <span class="n">5</span>)
heapq.heappush(heap, <span class="n">1</span>)
heapq.heappush(heap, <span class="n">3</span>)

minimo = heapq.heappop(heap)  <span class="c"># retorna 1</span>

<span class="c"># Para max-heap, use valores negativos</span>
heapq.heappush(heap, -<span class="n">5</span>)
maximo = -heapq.heappop(heap)  <span class="c"># retorna 5</span>

<span class="c"># Padrão clássico: k maiores elementos</span>
<span class="k">def</span> <span class="f">k_maiores</span>(nums, k):
    <span class="k">return</span> heapq.nlargest(k, nums)  <span class="c"># O(n log k)</span>

<span class="c"># Padrão: k-ésimo maior elemento</span>
<span class="k">def</span> <span class="f">k_esimo_maior</span>(nums, k):
    heap = nums[:<span class="n">k</span>]
    heapq.heapify(heap)  <span class="c"># O(k)</span>
    <span class="k">for</span> n <span class="k">in</span> nums[k:]:
        <span class="k">if</span> n &gt; heap[<span class="n">0</span>]:
            heapq.heapreplace(heap, n)  <span class="c"># O(log k)</span>
    <span class="k">return</span> heap[<span class="n">0</span>]  <span class="c"># O(n log k) total</span></code></pre>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Heap</div>
<p>"K maiores", "K menores", "K-ésimo maior/menor", "maior elemento disponível a cada passo", "mediana de um stream de dados". Sempre que você precisa acessar repetidamente o máximo ou mínimo de um conjunto que muda.</p>
</div>
    `,
  },
  {
    id: 'monotonic',
    html: `
<div class="level-badge level-4">◆ Nível 4 · Intermediário</div>
<h2 class="section-title">Monotonic Stack &amp; Queue</h2>
<p>Uma pilha monotônica (monotonic stack) é uma pilha que mantém uma propriedade de ordenação — crescente ou decrescente — eliminando elementos que violam essa propriedade.</p>
<h3>Quando usar: "próximo maior/menor elemento"</h3>
<pre><code><span class="c"># Próximo elemento maior para cada posição</span>
<span class="k">def</span> <span class="f">proximo_maior</span>(nums):
    n = len(nums)
    resultado = [-<span class="n">1</span>] * n  <span class="c"># -1 se não houver próximo maior</span>
    pilha = []  <span class="c"># guarda índices, não valores</span>

    <span class="k">for</span> i <span class="k">in</span> range(n):
        <span class="c"># enquanto o elemento atual é maior que o topo</span>
        <span class="k">while</span> pilha <span class="k">and</span> nums[i] &gt; nums[pilha[-<span class="n">1</span>]]:
            idx = pilha.pop()
            resultado[idx] = nums[i]  <span class="c"># nums[i] é o próximo maior de idx</span>
        pilha.append(i)

    <span class="k">return</span> resultado

<span class="c"># Input:    [2, 1, 5, 3, 6]</span>
<span class="c"># Saída:    [5, 5, 6, 6, -1]</span></code></pre>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Monotonic Stack</div>
<p>"Próximo maior elemento", "temperatura mais quente nos dias seguintes", "próxima barra maior no histograma". Problemas onde para cada elemento você precisa encontrar algo sobre os elementos à sua direita/esquerda de forma eficiente.</p>
</div>
    `,
  }
];

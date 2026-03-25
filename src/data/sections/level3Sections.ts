import type { GuideSection } from '../../types/guide';

export const level3Sections: GuideSection[] = [
  {
    id: 'recursion',
    html: `
<div class="level-badge level-3">◈ Nível 3 · Técnicas</div>
<h2 class="section-title">Recursão — A função que chama a si mesma</h2>
<p>Recursão é uma das ideias mais poderosas e mais mal compreendidas em programação. Uma função recursiva se define em termos dela mesma — resolve um problema dividindo-o em versões menores do mesmo problema.</p>
<h3>O que é e por que existe</h3>
<p>Algumas estruturas e problemas são naturalmente recursivos — eles têm subestruturas que são menores versões do problema original. Árvores, grafos, sequências com dependências anteriores... todos se expressam naturalmente com recursão.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Para saber quantas pessoas estão na sua frente em uma fila, você pode perguntar à pessoa diretamente à sua frente: "quantas pessoas estão na sua frente?" Ela faz a mesma pergunta para quem está à frente dela, e assim por diante. Quando alguém está na primeira posição, responde 0. A resposta volta: 0+1+1+1... até chegar em você. Cada pessoa resolveu a versão menor do problema.</p>
</div>
<h3>As duas regras obrigatórias</h3>
<div class="callout danger">
<div class="callout-title">🚫 Toda função recursiva PRECISA ter:</div>
<p><strong>1. Caso base:</strong> a condição que para a recursão. Sem isso, a função chama a si mesma infinitamente até explodir (stack overflow).</p>
<p><strong>2. Caso recursivo:</strong> chama a si mesma com um problema <em>menor</em>. Sem isso, nunca resolve o problema.</p>
</div>
<pre><code><span class="k">def</span> <span class="f">fatorial</span>(n):
    <span class="c"># Caso base: fatorial de 0 é 1</span>
    <span class="k">if</span> n == <span class="n">0</span>:
        <span class="k">return</span> <span class="n">1</span>

    <span class="c"># Caso recursivo: n! = n × (n-1)!</span>
    <span class="k">return</span> n * fatorial(n - <span class="n">1</span>)

<span class="c"># Trace de fatorial(4):</span>
<span class="c"># fatorial(4) = 4 × fatorial(3)</span>
<span class="c"># fatorial(3) = 3 × fatorial(2)</span>
<span class="c"># fatorial(2) = 2 × fatorial(1)</span>
<span class="c"># fatorial(1) = 1 × fatorial(0)</span>
<span class="c"># fatorial(0) = 1  ← caso base</span>
<span class="c"># Voltando: 1×1=1, 2×1=2, 3×2=6, 4×6=24</span></code></pre>
<h3>A call stack — Pilha de chamadas</h3>
<p>Toda chamada recursiva empilha um quadro (frame) na call stack. Isso significa que recursão tem complexidade de espaço proporcional à profundidade máxima de recursão — tipicamente O(n) ou O(log n) dependendo do algoritmo.</p>
<div class="callout warn">
<div class="callout-title">⚠ Stack Overflow</div>
<p>Se a recursão for muito profunda (geralmente mais de 1.000-10.000 chamadas em Python), ocorre um stack overflow. Para problemas com n muito grande, considere usar iteração com stack explícita.</p>
</div>
<h3>Fibonacci: o exemplo pedagógico perfeito</h3>
<pre><code><span class="c"># Versão recursiva ingênua: O(2ⁿ) — extremamente lenta!</span>
<span class="k">def</span> <span class="f">fib_lento</span>(n):
    <span class="k">if</span> n &lt;= <span class="n">1</span>: <span class="k">return</span> n
    <span class="k">return</span> fib_lento(n-<span class="n">1</span>) + fib_lento(n-<span class="n">2</span>)

<span class="c"># Por que é lenta? Recalcula os mesmos subproblemas exponencialmente</span>
<span class="c"># fib(5) chama fib(4) e fib(3)</span>
<span class="c"># fib(4) chama fib(3) e fib(2) — fib(3) já foi calculado!</span>

<span class="c"># Versão com memoização: O(n) tempo, O(n) espaço</span>
<span class="k">def</span> <span class="f">fib_memo</span>(n, memo={}):
    <span class="k">if</span> n &lt;= <span class="n">1</span>: <span class="k">return</span> n
    <span class="k">if</span> n <span class="k">in</span> memo: <span class="k">return</span> memo[n]
    memo[n] = fib_memo(n-<span class="n">1</span>, memo) + fib_memo(n-<span class="n">2</span>, memo)
    <span class="k">return</span> memo[n]

<span class="c"># Versão iterativa: O(n) tempo, O(1) espaço</span>
<span class="k">def</span> <span class="f">fib_iter</span>(n):
    <span class="k">if</span> n &lt;= <span class="n">1</span>: <span class="k">return</span> n
    a, b = <span class="n">0</span>, <span class="n">1</span>
    <span class="k">for</span> _ <span class="k">in</span> range(<span class="n">2</span>, n + <span class="n">1</span>):
        a, b = b, a + b
    <span class="k">return</span> b</code></pre>
<div class="callout info">
<div class="callout-title">💡 O insight da memoização</div>
<p>A versão ingênua recalcula os mesmos valores exponencialmente. Se guardarmos cada resultado na primeira vez que calculamos, nunca recalculamos. Isso transforma O(2ⁿ) em O(n) — uma redução gigantesca. Esse conceito é a base da Programação Dinâmica (Nível 5).</p>
</div>
    `,
  },
  {
    id: 'binary-search',
    html: `
<div class="level-badge level-3">◈ Nível 3 · Técnicas</div>
<h2 class="section-title">Busca Binária — O(log n) na prática</h2>
<p>A busca binária é um dos algoritmos mais elegantes que existem. Ela resolve o problema de busca em dados ordenados em O(log n) — imensamente mais rápido que O(n) para grandes volumes.</p>
<h3>A ideia central</h3>
<div class="analogy">
<div class="analogy-title">Analogia: adivinhar um número</div>
<p>Pense no jogo de adivinhar um número entre 1 e 1000. Se você adivinhar sequencialmente (1, 2, 3...), precisa de até 1000 tentativas. Mas se você usar "é maior ou menor?", sempre começa pelo meio: "500". Se a resposta é "maior", o espaço de busca vai para 501-1000. Você eliminou metade dos candidatos com uma pergunta. Continua: "750"... e assim por diante. Em no máximo 10 tentativas, você encontra o número (log₂(1000) ≈ 10).</p>
</div>
<div class="diagram">Busca por 7 no array [1, 3, 5, 7, 9, 11, 13]:

Passo 1: esq=0, dir=6, meio=3 → array[3]=7 → encontrou!

Busca por 5 no array [1, 3, 5, 7, 9, 11, 13]:

Passo 1: esq=0, dir=6, meio=3 → array[3]=7 → 5 &lt; 7, vai para esquerda
Passo 2: esq=0, dir=2, meio=1 → array[1]=3 → 5 &gt; 3, vai para direita
Passo 3: esq=2, dir=2, meio=2 → array[2]=5 → encontrou!</div>
<pre><code><span class="k">def</span> <span class="f">busca_binaria</span>(array, alvo):
    esq, dir = <span class="n">0</span>, len(array) - <span class="n">1</span>

    <span class="k">while</span> esq &lt;= dir:
        meio = (esq + dir) // <span class="n">2</span>  <span class="c"># calcula o índice do meio</span>

        <span class="k">if</span> array[meio] == alvo:
            <span class="k">return</span> meio             <span class="c"># encontrou!</span>
        <span class="k">elif</span> array[meio] &lt; alvo:
            esq = meio + <span class="n">1</span>          <span class="c"># busca na metade direita</span>
        <span class="k">else</span>:
            dir = meio - <span class="n">1</span>          <span class="c"># busca na metade esquerda</span>

    <span class="k">return</span> -<span class="n">1</span>  <span class="c"># não encontrado</span>

<span class="c"># Complexidade: O(log n) tempo, O(1) espaço</span></code></pre>
<div class="callout warn">
<div class="callout-title">⚠ Condição obrigatória</div>
<p>A busca binária só funciona em dados <strong>ordenados</strong>. Se o array não estiver ordenado, os resultados serão incorretos.</p>
</div>
<h3>Identificando problemas de busca binária</h3>
<p>A busca binária aparece em três contextos:</p>
<p><strong>Contexto 1:</strong> Buscar em array ordenado — o caso clássico.</p>
<p><strong>Contexto 2:</strong> "Encontrar o menor/maior X que satisfaz condição Y" — busca binária no espaço de resposta.</p>
<p><strong>Contexto 3:</strong> Qualquer problema onde você consegue reduzir o espaço de busca à metade a cada passo.</p>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é busca binária</div>
<p>O problema menciona array ordenado + O(log n). Ou: "encontre o mínimo X tal que..." onde X tem uma relação monotônica com a condição.</p>
</div>
    `,
  },
  {
    id: 'two-pointers',
    html: `
<div class="level-badge level-3">◈ Nível 3 · Técnicas</div>
<h2 class="section-title">Two Pointers — Dois ponteiros, um problema</h2>
<p>Two Pointers (Dois Ponteiros) é uma técnica onde você usa dois índices para percorrer a estrutura, muitas vezes eliminando a necessidade de um loop aninhado e reduzindo de O(n²) para O(n).</p>
<h3>Padrão 1: Ponteiros nas extremidades</h3>
<pre><code><span class="c"># Problema: duas somas em array ordenado</span>
<span class="k">def</span> <span class="f">dois_soma_ordenado</span>(nums, alvo):
    esq, dir = <span class="n">0</span>, len(nums) - <span class="n">1</span>

    <span class="k">while</span> esq &lt; dir:
        soma = nums[esq] + nums[dir]
        <span class="k">if</span> soma == alvo:
            <span class="k">return</span> [esq, dir]
        <span class="k">elif</span> soma &lt; alvo:
            esq += <span class="n">1</span>  <span class="c"># soma pequena → mover esquerda para aumentar</span>
        <span class="k">else</span>:
            dir -= <span class="n">1</span>  <span class="c"># soma grande → mover direita para diminuir</span>

    <span class="k">return</span> []</code></pre>
<div class="callout info">
<div class="callout-title">💡 Por que funciona?</div>
<p>Como o array está ordenado, mover o ponteiro da esquerda para direita aumenta a soma. Mover o da direita para esquerda diminui. Isso garante que cada passo nos aproxima da resposta, e nunca perdemos uma solução válida.</p>
</div>
<h3>Padrão 2: Ponteiros no mesmo sentido</h3>
<pre><code><span class="c"># Remover duplicatas de array ordenado (in-place)</span>
<span class="k">def</span> <span class="f">remover_duplicatas</span>(nums):
    <span class="k">if not</span> nums: <span class="k">return</span> <span class="n">0</span>
    lento = <span class="n">0</span>  <span class="c"># ponteiro de escrita</span>

    <span class="k">for</span> rapido <span class="k">in</span> range(<span class="n">1</span>, len(nums)):
        <span class="k">if</span> nums[rapido] != nums[lento]:
            lento += <span class="n">1</span>
            nums[lento] = nums[rapido]  <span class="c"># escreve só se for único</span>

    <span class="k">return</span> lento + <span class="n">1</span>  <span class="c"># tamanho do resultado</span></code></pre>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Two Pointers</div>
<p>Palavras-chave: par, soma, palíndromo, comparação de elementos, array ordenado, "sem espaço extra". Ou quando você precisa comparar elementos em posições diferentes simultaneamente.</p>
</div>
    `,
  },
  {
    id: 'sliding-window',
    html: `
<div class="level-badge level-3">◈ Nível 3 · Técnicas</div>
<h2 class="section-title">Sliding Window — Janela Deslizante</h2>
<p>Sliding Window (Janela Deslizante) é uma técnica para processar subarrays ou substrings de forma eficiente. Em vez de recalcular do zero a cada posição, você mantém uma "janela" que expande e contrai conforme avança.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Pense numa janela de trem. Conforme o trem avança, a paisagem que você vê muda: novos elementos entram pelo lado direito, elementos antigos saem pelo lado esquerdo. Você não precisa reconstruir a cena completa a cada instante — apenas atualiza o que mudou.</p>
</div>
<h3>Janela de tamanho fixo</h3>
<pre><code><span class="c"># Subarray de tamanho k com maior soma</span>
<span class="k">def</span> <span class="f">maior_soma_k</span>(nums, k):
    <span class="c"># Calcula soma da primeira janela</span>
    soma_janela = sum(nums[:<span class="n">k</span>])
    maior = soma_janela

    <span class="c"># Desliza a janela</span>
    <span class="k">for</span> i <span class="k">in</span> range(k, len(nums)):
        <span class="c"># Adiciona novo elemento, remove o que saiu</span>
        soma_janela += nums[i] - nums[i - k]
        maior = max(maior, soma_janela)

    <span class="k">return</span> maior

<span class="c"># O(n) — cada elemento entra e sai da janela uma vez</span></code></pre>
<h3>Janela de tamanho variável</h3>
<pre><code><span class="c"># Substring mais longa sem caracteres repetidos</span>
<span class="k">def</span> <span class="f">mais_longa_sem_repeat</span>(s):
    char_index = {}  <span class="c"># char → último índice visto</span>
    esq = <span class="n">0</span>
    maior = <span class="n">0</span>

    <span class="k">for</span> dir, char <span class="k">in</span> enumerate(s):
        <span class="c"># Se char já está na janela, move borda esquerda</span>
        <span class="k">if</span> char <span class="k">in</span> char_index <span class="k">and</span> char_index[char] &gt;= esq:
            esq = char_index[char] + <span class="n">1</span>

        char_index[char] = dir
        maior = max(maior, dir - esq + <span class="n">1</span>)

    <span class="k">return</span> maior</code></pre>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Sliding Window</div>
<p>Palavras-chave: "subarray", "substring", "contíguo", "janela", "tamanho k", "mínimo/máximo de uma subsequência contígua". Sempre que o problema pede a melhor subsequência <em>contígua</em> de um array/string.</p>
</div>
    `,
  },
  {
    id: 'prefix-sum',
    html: `
<div class="level-badge level-3">◈ Nível 3 · Técnicas</div>
<h2 class="section-title">Prefix Sum — Soma de prefixo</h2>
<p>Prefix Sum (Soma de Prefixo) é uma técnica de pré-computação que permite responder consultas de "qual é a soma do subarray de i a j?" em O(1) após O(n) de pré-processamento.</p>
<pre><code><span class="k">def</span> <span class="f">construir_prefix</span>(nums):
    prefix = [<span class="n">0</span>] * (len(nums) + <span class="n">1</span>)
    <span class="k">for</span> i, n <span class="k">in</span> enumerate(nums):
        prefix[i + <span class="n">1</span>] = prefix[i] + n
    <span class="k">return</span> prefix

<span class="k">def</span> <span class="f">soma_subarray</span>(prefix, esq, dir):
    <span class="c"># Soma de nums[esq..dir] em O(1)</span>
    <span class="k">return</span> prefix[dir + <span class="n">1</span>] - prefix[esq]

<span class="c"># nums = [2, 4, 1, 6, 3]</span>
<span class="c"># prefix = [0, 2, 6, 7, 13, 16]</span>
<span class="c"># soma de índice 1 a 3 = prefix[4] - prefix[1] = 13 - 2 = 11 ✓</span></code></pre>
<div class="callout tip">
<div class="callout-title">🎯 Sinal de que é Prefix Sum</div>
<p>Muitas consultas de soma de subarray. "Quantas submatrizes somam a k?". Qualquer problema que envolve somas acumuladas e múltiplas consultas sobre o mesmo array.</p>
</div>
    `,
  }
];

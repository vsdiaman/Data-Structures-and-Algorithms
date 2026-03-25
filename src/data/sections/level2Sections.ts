import type { GuideSection } from '../../types/guide';

export const level2Sections: GuideSection[] = [
  {
    id: 'arrays',
    html: `
<div class="level-badge level-2">⬡ Nível 2 · Estruturas</div>
<h2 class="section-title">Arrays — A estrutura mais fundamental</h2>
<p>Um array (também chamado de vetor ou lista em algumas linguagens) é uma coleção de elementos armazenados em posições contíguas na memória. É a estrutura mais básica e mais usada em computação.</p>
<h3>O que é, por que existe</h3>
<p>Arrays existem porque precisamos armazenar múltiplos valores do mesmo tipo de forma organizada e acessível por posição. A natureza contígua na memória é o que torna o acesso por índice O(1).</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Pense em um array como um armário de gavetas numeradas. Cada gaveta tem um número (índice) e guarda um item. Para acessar a gaveta 5, você vai direto até ela — não precisa abrir da 1 até a 4. Isso é acesso O(1). Para encontrar um item específico sem saber onde está, você precisa abrir uma a uma — isso é O(n).</p>
</div>
<h3>Operações e suas complexidades</h3>
<table>
<thead>
<tr><th>Operação</th><th>Complexidade</th><th>Por quê?</th></tr>
</thead>
<tbody>
<tr><td>Acesso por índice (array[i])</td><td class="o1">O(1)</td><td>Posição calculada diretamente: endereço_base + i × tamanho</td></tr>
<tr><td>Busca (elemento desconhecido)</td><td class="on">O(n)</td><td>Pode estar em qualquer posição — precisa checar todas</td></tr>
<tr><td>Inserção no final</td><td class="o1">O(1) amortizado</td><td>Adiciona no próximo slot disponível</td></tr>
<tr><td>Inserção no meio/início</td><td class="on">O(n)</td><td>Precisa deslocar todos os elementos à frente</td></tr>
<tr><td>Remoção no final</td><td class="o1">O(1)</td><td>Remove o último elemento sem mover nada</td></tr>
<tr><td>Remoção no meio/início</td><td class="on">O(n)</td><td>Precisa deslocar todos os elementos subsequentes</td></tr>
</tbody>
</table>
<h3>Quando usar arrays</h3>
<ul style="list-style:none;margin:0 0 20px">
<li style="padding:6px 0 6px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--accent)">✓</span> Acesso por índice é frequente</li>
<li style="padding:6px 0 6px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--accent)">✓</span> O tamanho é conhecido ou raramente muda</li>
<li style="padding:6px 0 6px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--accent)">✓</span> Percorrer todos os elementos em ordem</li>
<li style="padding:6px 0 6px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--danger)">✗</span> Inserções e remoções frequentes no meio</li>
<li style="padding:6px 0 6px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--danger)">✗</span> Tamanho altamente dinâmico e imprevisível</li>
</ul>
<h3>Exemplo prático: dois problemas clássicos</h3>
<h4>Problema 1: Encontrar o maior elemento</h4>
<pre><code><span class="c"># Abordagem ingênua clara e correta</span>
<span class="k">def</span> <span class="f">maior_elemento</span>(array):
    <span class="c"># Caso especial: array vazio</span>
    <span class="k">if not</span> array:
        <span class="k">return</span> <span class="k">None</span>

    maior = array[<span class="n">0</span>]  <span class="c"># assume que o primeiro é o maior</span>

    <span class="k">for</span> elemento <span class="k">in</span> array:
        <span class="k">if</span> elemento &gt; maior:
            maior = elemento

    <span class="k">return</span> maior

<span class="c"># Complexidade: O(n) tempo, O(1) espaço</span></code></pre>
<p><strong>Por que O(1) de espaço?</strong> Usamos apenas a variável <code>maior</code>, independente do tamanho do array. Não criamos estruturas novas.</p>
<h4>Problema 2: Two Sum (soma de dois números)</h4>
<p>Dado um array e um alvo, encontre dois índices cujos valores somam ao alvo.</p>
<pre><code><span class="c"># Versão força bruta: O(n²) tempo</span>
<span class="k">def</span> <span class="f">two_sum_bruto</span>(nums, alvo):
    <span class="k">for</span> i <span class="k">in</span> range(len(nums)):
        <span class="k">for</span> j <span class="k">in</span> range(i + <span class="n">1</span>, len(nums)):
            <span class="k">if</span> nums[i] + nums[j] == alvo:
                <span class="k">return</span> [i, j]

<span class="c"># Versão otimizada com hash map: O(n) tempo, O(n) espaço</span>
<span class="k">def</span> <span class="f">two_sum_otimizado</span>(nums, alvo):
    visto = {}  <span class="c"># mapa: valor → índice</span>

    <span class="k">for</span> i, num <span class="k">in</span> enumerate(nums):
        complemento = alvo - num

        <span class="k">if</span> complemento <span class="k">in</span> visto:
            <span class="k">return</span> [visto[complemento], i]

        visto[num] = i  <span class="c"># guarda para usar depois</span></code></pre>
<div class="callout info">
<div class="callout-title">💡 O insight da otimização</div>
<p>A versão ingênua pergunta: "para cada par (i, j), eles somam ao alvo?" A versão otimizada inverte: "dado o elemento atual, qual seria seu complemento? Já vi esse complemento antes?" Essa inversão de perspectiva elimina o loop interno inteiro.</p>
</div>
<div class="exercise">
<div class="exercise-header">
<span class="exercise-type ex-challenge">Mini Desafio</span>
<h5>Pratique agora</h5>
</div>
<div class="exercise-body">
<p>Dado um array de inteiros, retorne o segundo maior elemento. Tente resolver em O(n) com O(1) de espaço.</p>
<p><em>Dica: você precisa de mais de uma variável para rastrear o estado.</em></p>
</div>
</div>
    `,
  },
  {
    id: 'strings',
    html: `
<div class="level-badge level-2">⬡ Nível 2 · Estruturas</div>
<h2 class="section-title">Strings — Texto como estrutura de dados</h2>
<p>Uma string é uma sequência de caracteres. Em muitas linguagens, strings são arrays de caracteres — portanto, tudo que você sabe sobre arrays se aplica aqui, com algumas particularidades.</p>
<h3>Particularidades importantes de Strings</h3>
<p>Em Python, strings são <strong>imutáveis</strong>. Isso significa que operações como concatenação criam novas strings em vez de modificar a original. Isso tem um impacto importante na complexidade.</p>
<div class="callout danger">
<div class="callout-title">🚫 Armadilha clássica</div>
<p>Concatenar strings em loop em Python é O(n²), não O(n). Cada concatenação cria uma string nova e copia tudo. Use <code>"".join(lista)</code> que é O(n).</p>
</div>
<pre><code><span class="c"># ❌ Ruim — O(n²) porque cada += cria uma string nova</span>
resultado = <span class="s">""</span>
<span class="k">for</span> char <span class="k">in</span> palavras:
    resultado += char

<span class="c"># ✅ Bom — O(n) usando join</span>
resultado = <span class="s">""</span>.join(palavras)</code></pre>
<h3>Técnicas comuns em problemas de string</h3>
<h4>1. Contagem de frequência</h4>
<p>Muitos problemas de string se resolvem contando quantas vezes cada caractere aparece. Use um hash map para isso.</p>
<pre><code><span class="k">def</span> <span class="f">anagrama</span>(s, t):
    <span class="c"># Duas strings são anagramas se têm os mesmos caracteres</span>
    <span class="k">if</span> len(s) != len(t):
        <span class="k">return False</span>

    contagem = {}
    <span class="k">for</span> c <span class="k">in</span> s:
        contagem[c] = contagem.get(c, <span class="n">0</span>) + <span class="n">1</span>
    <span class="k">for</span> c <span class="k">in</span> t:
        contagem[c] = contagem.get(c, <span class="n">0</span>) - <span class="n">1</span>

    <span class="k">return all</span>(v == <span class="n">0</span> <span class="k">for</span> v <span class="k">in</span> contagem.values())</code></pre>
<h4>2. Two Pointers em strings</h4>
<p>Para verificar palíndromo, use dois ponteiros — um no início, um no fim, caminhando um em direção ao outro.</p>
<pre><code><span class="k">def</span> <span class="f">palindromo</span>(s):
    esq, dir = <span class="n">0</span>, len(s) - <span class="n">1</span>
    <span class="k">while</span> esq &lt; dir:
        <span class="k">if</span> s[esq] != s[dir]:
            <span class="k">return False</span>
        esq += <span class="n">1</span>
        dir -= <span class="n">1</span>
    <span class="k">return True</span>

<span class="c"># O(n) tempo, O(1) espaço</span></code></pre>
    `,
  },
  {
    id: 'hashmaps',
    html: `
<div class="level-badge level-2">⬡ Nível 2 · Estruturas</div>
<h2 class="section-title">Hash Maps &amp; Sets — Busca em O(1)</h2>
<p>O hash map (mapa de hash, dicionário, tabela de dispersão) é possivelmente a estrutura de dados mais importante para resolver problemas de algoritmo. Entender quando e por que usá-lo é transformador.</p>
<h3>O que é e por que existe</h3>
<p>Um hash map armazena pares de <strong>chave → valor</strong> e permite acesso, inserção e remoção em O(1) na média. Ele existe para resolver o problema de busca eficiente sem precisar ordenar os dados.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Um hash map é como um armário com um sistema inteligente de etiquetas. Quando você guarda um item, o sistema calcula automaticamente em qual gaveta ele deve ir. Quando você quer recuperar o item pela etiqueta, o sistema calcula novamente e vai direto à gaveta certa — sem precisar procurar gaveta por gaveta.</p>
<p>Esse "cálculo de onde guardar" é a <strong>função hash</strong>. Ela transforma qualquer chave (string, número, etc.) em um índice de posição.</p>
</div>
<h3>Hash Map vs. Set</h3>
<div class="compare-grid">
<div class="compare-card a">
<h5>Hash Map (dicionário)</h5>
<ul>
<li>Armazena chave → valor</li>
<li>Acesso por chave retorna valor</li>
<li>Ex: { "alice": 25, "bob": 30 }</li>
<li>Use quando precisa associar dados</li>
<li>Python: <code>dict</code></li>
</ul>
</div>
<div class="compare-card b">
<h5>Set (conjunto)</h5>
<ul>
<li>Armazena só chaves (sem valor)</li>
<li>Verifica existência em O(1)</li>
<li>Ex: { "alice", "bob", "carol" }</li>
<li>Use quando só precisa saber "existe?"</li>
<li>Python: <code>set</code></li>
</ul>
</div>
</div>
<h3>Padrões de uso mais comuns</h3>
<h4>Padrão 1: Contar frequência</h4>
<pre><code><span class="c"># Contar ocorrências de cada elemento</span>
frequencia = {}
<span class="k">for</span> item <span class="k">in</span> lista:
    frequencia[item] = frequencia.get(item, <span class="n">0</span>) + <span class="n">1</span></code></pre>
<h4>Padrão 2: Verificar duplicatas</h4>
<pre><code><span class="k">def</span> <span class="f">tem_duplicata</span>(nums):
    visto = set()
    <span class="k">for</span> n <span class="k">in</span> nums:
        <span class="k">if</span> n <span class="k">in</span> visto:
            <span class="k">return True</span>
        visto.add(n)
    <span class="k">return False</span></code></pre>
<h4>Padrão 3: Memoização (guardar resultado calculado)</h4>
<pre><code>memo = {}
<span class="k">def</span> <span class="f">fibonacci</span>(n):
    <span class="k">if</span> n &lt;= <span class="n">1</span>: <span class="k">return</span> n
    <span class="k">if</span> n <span class="k">in</span> memo: <span class="k">return</span> memo[n]
    memo[n] = fibonacci(n-<span class="n">1</span>) + fibonacci(n-<span class="n">2</span>)
    <span class="k">return</span> memo[n]</code></pre>
<div class="callout warn">
<div class="callout-title">⚠ Importante sobre O(1)</div>
<p>Hash maps têm O(1) na <strong>média</strong>. Em casos de muitas colisões (quando a função hash manda muitas chaves para o mesmo lugar), pode degradar para O(n). Na prática, isso raramente acontece com boas implementações, mas é importante saber.</p>
</div>
<div class="exercise">
<div class="exercise-header">
<span class="exercise-type ex-review">Pergunta de Revisão</span>
<h5>Teste seu entendimento</h5>
</div>
<div class="exercise-body">
<p>Por que usamos um hash map em vez de percorrer o array para verificar se um elemento já foi visto?</p>
<p>O que mudaria na complexidade total do algoritmo se você usasse busca linear em vez de hash map no Two Sum?</p>
</div>
</div>
    `,
  },
  {
    id: 'stack-queue',
    html: `
<div class="level-badge level-2">⬡ Nível 2 · Estruturas</div>
<h2 class="section-title">Stack &amp; Queue — Pilha e Fila</h2>
<p>Stack (pilha) e Queue (fila) são estruturas com regras estritas sobre como inserir e remover elementos. Essa restrição, que parece uma limitação, é exatamente o que as torna poderosas para certos problemas.</p>
<h3>Stack — Pilha (LIFO: Last In, First Out)</h3>
<div class="analogy">
<div class="analogy-title">Analogia: pilha de pratos</div>
<p>Imagine uma pilha de pratos. Você só consegue adicionar ou tirar um prato pelo topo. O último prato colocado é o primeiro a sair. Isso é LIFO: Last In, First Out (o último a entrar é o primeiro a sair).</p>
</div>
<div class="diagram">Stack (visualização):

    Topo →  [ 5 ]   ← último elemento adicionado
            [ 3 ]
            [ 7 ]
    Base →  [ 1 ]   ← primeiro elemento adicionado

push(8):    [ 8 ]   ← novo topo
            [ 5 ]
            ...

pop():      remove [ 8 ] e retorna 8</div>
<table>
<thead><tr><th>Operação</th><th>Stack</th><th>Complexidade</th></tr></thead>
<tbody>
<tr><td>Inserir (push)</td><td>Adiciona no topo</td><td class="o1">O(1)</td></tr>
<tr><td>Remover (pop)</td><td>Remove do topo</td><td class="o1">O(1)</td></tr>
<tr><td>Ver topo (peek)</td><td>Vê sem remover</td><td class="o1">O(1)</td></tr>
</tbody>
</table>
<pre><code><span class="c"># Em Python, use uma lista como stack</span>
pilha = []
pilha.append(<span class="n">1</span>)   <span class="c"># push: [1]</span>
pilha.append(<span class="n">2</span>)   <span class="c"># push: [1, 2]</span>
pilha.append(<span class="n">3</span>)   <span class="c"># push: [1, 2, 3]</span>
topo = pilha.pop() <span class="c"># pop: retorna 3, pilha = [1, 2]</span>
ver = pilha[-<span class="n">1</span>]   <span class="c"># peek: 2 (sem remover)</span></code></pre>
<h4>Quando usar Stack?</h4>
<ul style="list-style:none;margin:0 0 20px">
<li style="padding:5px 0 5px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--accent)">→</span> Processar parênteses, colchetes e chaves (balanceamento)</li>
<li style="padding:5px 0 5px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--accent)">→</span> Navegar para trás (histórico de navegador, Ctrl+Z)</li>
<li style="padding:5px 0 5px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--accent)">→</span> Implementar recursão de forma iterativa</li>
<li style="padding:5px 0 5px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--accent)">→</span> DFS (busca em profundidade) iterativa</li>
<li style="padding:5px 0 5px 20px;position:relative;color:var(--text-muted)"><span style="position:absolute;left:0;color:var(--accent)">→</span> Avaliar expressões matemáticas</li>
</ul>
<h4>Problema clássico com Stack: Parênteses Balanceados</h4>
<pre><code><span class="k">def</span> <span class="f">parenteses_validos</span>(s):
    pilha = []
    pares = {<span class="s">')'</span>: <span class="s">'('</span>, <span class="s">']'</span>: <span class="s">'['</span>, <span class="s">'}'</span>: <span class="s">'{'</span>}

    <span class="k">for</span> char <span class="k">in</span> s:
        <span class="k">if</span> char <span class="k">in</span> <span class="s">'([{'</span>:
            pilha.append(char)  <span class="c"># abre: empilha</span>
        <span class="k">elif</span> char <span class="k">in</span> pares:
            <span class="c"># fecha: verifica se topo corresponde</span>
            <span class="k">if not</span> pilha <span class="k">or</span> pilha[-<span class="n">1</span>] != pares[char]:
                <span class="k">return False</span>
            pilha.pop()

    <span class="k">return</span> len(pilha) == <span class="n">0</span>  <span class="c"># válido se pilha vazia no fim</span></code></pre>
<h3>Queue — Fila (FIFO: First In, First Out)</h3>
<div class="analogy">
<div class="analogy-title">Analogia: fila de banco</div>
<p>Numa fila de banco, quem chegou primeiro é atendido primeiro. Você entra pelo final da fila e sai pelo início. FIFO: First In, First Out.</p>
</div>
<div class="compare-grid">
<div class="compare-card a">
<h5>Stack (Pilha)</h5>
<ul>
<li>LIFO — último entra, primeiro sai</li>
<li>Acesso por um único lado (topo)</li>
<li>push/pop</li>
<li>Ideal para: DFS, histórico, backtracking</li>
<li>Python: <code>list</code> (append/pop)</li>
</ul>
</div>
<div class="compare-card b">
<h5>Queue (Fila)</h5>
<ul>
<li>FIFO — primeiro entra, primeiro sai</li>
<li>Entra por um lado, sai pelo outro</li>
<li>enqueue/dequeue</li>
<li>Ideal para: BFS, processamento em ordem</li>
<li>Python: <code>collections.deque</code></li>
</ul>
</div>
</div>
<pre><code><span class="k">from</span> collections <span class="k">import</span> deque

fila = deque()
fila.append(<span class="n">1</span>)          <span class="c"># entra pelo fim: [1]</span>
fila.append(<span class="n">2</span>)          <span class="c"># [1, 2]</span>
fila.append(<span class="n">3</span>)          <span class="c"># [1, 2, 3]</span>
primeiro = fila.popleft() <span class="c"># sai pelo início: retorna 1, fila=[2,3]</span>

<span class="c"># Use deque, não list, para queue — popleft() é O(1)</span>
<span class="c"># list.pop(0) é O(n) porque desloca todos elementos</span></code></pre>
<div class="callout warn">
<div class="callout-title">⚠ Armadilha: não use list como queue</div>
<p>Em Python, remover do início de uma <code>list</code> com <code>pop(0)</code> é O(n) porque todos os elementos precisam ser deslocados. Use sempre <code>collections.deque</code> para queues.</p>
</div>
    `,
  },
  {
    id: 'linked-list',
    html: `
<div class="level-badge level-2">⬡ Nível 2 · Estruturas</div>
<h2 class="section-title">Linked List — Lista Encadeada</h2>
<p>Uma linked list (lista encadeada) é uma coleção de nós onde cada nó armazena um valor e um ponteiro para o próximo nó. Diferente de arrays, os elementos não precisam estar contíguos na memória.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Imagine uma caça ao tesouro onde cada pista não te diz onde está o próximo baú, mas te entrega um papel com o endereço do próximo passo. Para chegar ao 5º baú, você precisa passar por todos os anteriores na ordem. Não existe acesso direto ao item do meio.</p>
</div>
<div class="diagram">Linked List (singly linked — simplesmente encadeada):

  Head
   ↓
  [1] → [3] → [7] → [2] → None

Cada nó contém:
  - valor: o dado guardado
  - next: ponteiro para o próximo nó

O último nó aponta para None (fim da lista)</div>
<h3>Array vs. Linked List — A comparação fundamental</h3>
<table>
<thead>
<tr><th>Operação</th><th>Array</th><th>Linked List</th></tr>
</thead>
<tbody>
<tr><td>Acesso por índice</td><td class="o1">O(1)</td><td class="on">O(n)</td></tr>
<tr><td>Busca por valor</td><td class="on">O(n)</td><td class="on">O(n)</td></tr>
<tr><td>Inserção no início</td><td class="on">O(n)</td><td class="o1">O(1)</td></tr>
<tr><td>Inserção no final (com tail pointer)</td><td class="o1">O(1)</td><td class="o1">O(1)</td></tr>
<tr><td>Inserção no meio</td><td class="on">O(n)</td><td class="on">O(n)</td></tr>
<tr><td>Remoção do início</td><td class="on">O(n)</td><td class="o1">O(1)</td></tr>
<tr><td>Memória extra</td><td>Nenhuma</td><td>O(n) — ponteiros</td></tr>
</tbody>
</table>
<pre><code><span class="c"># Implementação básica de nó</span>
<span class="k">class</span> <span class="t">No</span>:
    <span class="k">def</span> <span class="f">__init__</span>(self, val=<span class="n">0</span>, proximo=<span class="k">None</span>):
        self.val = val
        self.proximo = proximo

<span class="c"># Criar: 1 → 3 → 7 → None</span>
n3 = No(<span class="n">7</span>)
n2 = No(<span class="n">3</span>, n3)
cabeca = No(<span class="n">1</span>, n2)

<span class="c"># Percorrer a lista</span>
<span class="k">def</span> <span class="f">percorrer</span>(cabeca):
    atual = cabeca
    <span class="k">while</span> atual:
        print(atual.val)
        atual = atual.proximo</code></pre>
<h4>Técnica clássica: Fast &amp; Slow Pointers (Floyd's Cycle Detection)</h4>
<p>Muitos problemas de linked list usam dois ponteiros com velocidades diferentes. Isso detecta ciclos, encontra o meio da lista, e muito mais.</p>
<pre><code><span class="k">def</span> <span class="f">tem_ciclo</span>(cabeca):
    lento, rapido = cabeca, cabeca
    <span class="k">while</span> rapido <span class="k">and</span> rapido.proximo:
        lento = lento.proximo         <span class="c"># move 1 passo</span>
        rapido = rapido.proximo.proximo  <span class="c"># move 2 passos</span>
        <span class="k">if</span> lento == rapido:
            <span class="k">return True</span>  <span class="c"># se se encontram, há ciclo</span>
    <span class="k">return False</span>

<span class="k">def</span> <span class="f">meio_da_lista</span>(cabeca):
    lento, rapido = cabeca, cabeca
    <span class="k">while</span> rapido <span class="k">and</span> rapido.proximo:
        lento = lento.proximo
        rapido = rapido.proximo.proximo
    <span class="k">return</span> lento  <span class="c"># quando rapido chega ao fim, lento está no meio</span></code></pre>
<div class="callout info">
<div class="callout-title">💡 Por que funciona?</div>
<p>Se há um ciclo, o ponteiro rápido "perseguirá" o lento dentro do ciclo. Como o rápido anda 2 passos por vez e o lento 1, eles inevitavelmente se encontram (a distância entre eles diminui 1 a cada iteração). Para encontrar o meio: quando o rápido percorre n passos, o lento percorreu n/2.</p>
</div>
<div class="exercise">
<div class="exercise-header">
<span class="exercise-type ex-code">Exercício de Código</span>
<h5>Reverter uma Linked List</h5>
</div>
<div class="exercise-body">
<p>Dado <code>1 → 3 → 7 → 2 → None</code>, produza <code>2 → 7 → 3 → 1 → None</code>.</p>
<p>Tente fazer in-place (sem criar uma nova lista) com O(1) de espaço extra.</p>
<p><em>Dica: você vai precisar de três ponteiros (anterior, atual, próximo). Pense no que acontece quando você vira a direção de um ponteiro.</em></p>
</div>
</div>
    `,
  }
];

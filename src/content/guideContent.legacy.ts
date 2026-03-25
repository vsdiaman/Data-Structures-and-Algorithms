export const guideMainContent = `
HERO 
<div class="hero" id="top">
<div class="hero-eyebrow">// Material completo · Português Brasileiro</div>
<h1>DSA do <em>Zero</em><br/>ao Avançado</h1>
<p>Estruturas de Dados e Algoritmos com foco em <strong>entendimento real</strong>, não memorização. Um curso escrito para quem quer aprender a pensar, não decorar receitas.</p>
<div class="hero-stats">
<div class="hero-stat"><strong>6</strong><span>Níveis progressivos</span></div>
<div class="hero-stat"><strong>30+</strong><span>Tópicos cobertos</span></div>
<div class="hero-stat"><strong>100%</strong><span>Em português</span></div>
<div class="hero-stat"><strong>∞</strong><span>Exercícios &amp; exemplos</span></div>
</div>
</div>
<div class="content">
<!-- ===== INTRO ===== -->
<section class="section" id="intro">
<div class="level-badge level-special">🗺 Orientação Geral</div>
<h2 class="section-title">Por que este material existe</h2>
<p>A maioria dos materiais sobre DSA (Data Structures and Algorithms — Estruturas de Dados e Algoritmos) te ensina a resolver problemas. Este material vai te ensinar a <strong>pensar sobre problemas</strong>. Existe uma diferença enorme entre os dois.</p>
<p>Quem aprende a resolver vai decorar padrões e travar no primeiro problema que foge do script. Quem aprende a pensar vai conseguir atacar qualquer problema desconhecido com raciocínio estruturado.</p>
<div class="analogy">
<div class="analogy-title">Analogia do dia a dia</div>
<p>Imagine que você quer aprender a cozinhar. Você pode decorar 100 receitas, ou pode entender os princípios de como o calor transforma os alimentos, como os sabores se equilibram, e quando usar cada técnica. Quem decorou 100 receitas fica perdido diante de um ingrediente desconhecido. Quem entendeu os princípios improvisa um prato excelente.</p>
<p>DSA é igual. Você pode decorar 300 soluções de LeetCode, ou pode entender por que cada estrutura e técnica existe — e aí qualquer problema se torna tratável.</p>
</div>
<h3>Como usar este material</h3>
<div class="steps">
<div class="step">
<div class="step-num">1</div>
<div class="step-content">
<p><strong>Leia sem pressa.</strong> Cada seção conecta com a próxima. Resistir à tentação de pular é fundamental.</p>
</div>
</div>
<div class="step">
<div class="step-num">2</div>
<div class="step-content">
<p><strong>Faça os exercícios conceituais antes de ver código.</strong> A compreensão vem antes da implementação.</p>
</div>
</div>
<div class="step">
<div class="step-num">3</div>
<div class="step-content">
<p><strong>Sempre que terminar um módulo, explique em voz alta.</strong> Se você trava ao explicar, ainda não entendeu de verdade.</p>
</div>
</div>
<div class="step">
<div class="step-num">4</div>
<div class="step-content">
<p><strong>Volte sempre.</strong> Este material é uma referência viva. Revisitar é mais importante que avançar rápido.</p>
</div>
</div>
<div class="step">
<div class="step-num">5</div>
<div class="step-content">
<p><strong>Falhe deliberadamente.</strong> Tente resolver os problemas antes de ver a solução. O erro é a aula.</p>
</div>
</div>
</div>
<h3>Tabela de conteúdo</h3>
<div class="toc-grid">
<a class="toc-card" href="#logica">
<div class="num">Nível 1</div>
<div class="title">Base &amp; Lógica Inicial</div>
<div class="desc">Big O, complexidade, trade-offs, pensamento algorítmico</div>
</a>
<a class="toc-card" href="#arrays">
<div class="num">Nível 2</div>
<div class="title">Estruturas Fundamentais</div>
<div class="desc">Arrays, strings, hash maps, stack, queue, linked list</div>
</a>
<a class="toc-card" href="#recursion">
<div class="num">Nível 3</div>
<div class="title">Técnicas Clássicas</div>
<div class="desc">Recursão, busca binária, two pointers, sliding window</div>
</a>
<a class="toc-card" href="#trees">
<div class="num">Nível 4</div>
<div class="title">Intermediário</div>
<div class="desc">Árvores, BFS, DFS, heaps, pilhas/filas monotônicas</div>
</a>
<a class="toc-card" href="#graphs">
<div class="num">Nível 5</div>
<div class="title">Avançado</div>
<div class="desc">Grafos, backtracking, greedy, DP, tries, bits</div>
</a>
<a class="toc-card" href="#plano">
<div class="num">Consolidação</div>
<div class="title">Plano de Prática</div>
<div class="desc">Como resolver LeetCode com autonomia e medir sua evolução</div>
</a>
</div>
</section>
<!-- ===== PARAR DE DECORAR ===== -->
<section class="section" id="parar-decorar">
<div class="level-badge level-special">⚡ Seção Especial</div>
<h2 class="section-title">Como parar de decorar e começar a entender</h2>
<p>Esta seção é a mais importante do material. Leia ela antes de qualquer coisa. Ela vai mudar a forma como você estuda.</p>
<h3>Por que tanta gente trava em DSA</h3>
<p>A maioria das pessoas aprende DSA da forma errada. O caminho típico é: ver uma solução no YouTube ou no LeetCode, entender superficialmente, resolver os próximos 5 problemas similares com o mesmo padrão memorizado, e travar completamente quando aparece algo ligeiramente diferente.</p>
<p>O problema não é falta de inteligência. É <strong>metodologia errada</strong>.</p>
<div class="callout info">
<div class="callout-title">💡 O erro fundamental</div>
<p>Decorar soluções é como memorizar respostas de um teste sem entender a disciplina. Funciona no teste específico que você decorou. Falha em tudo que não está no script.</p>
</div>
<h3>Por que decorar solução não funciona</h3>
<p>Quando você vê uma solução pronta e "entende" ela, você está fazendo o seguinte: reconhecendo que o raciocínio faz sentido <em>dado que alguém já pensou por você</em>. É muito diferente de conseguir gerar esse raciocínio sozinho.</p>
<p>O cérebro tem facilidade de confundir <strong>"entender ao ler"</strong> com <strong>"saber fazer sozinho"</strong>. São habilidades completamente diferentes.</p>
<div class="analogy">
<div class="analogy-title">Analogia</div>
<p>Você lê uma prova de matemática e acha que está seguindo. O raciocínio parece claro. Mas se você fechar o livro e tentar reproduzir, trava. Isso acontece porque entender o raciocínio de outro é passivo. Gerar o raciocínio é ativo. O LeetCode exige o modo ativo.</p>
</div>
<h3>Como estudar do jeito certo</h3>
<div class="steps">
<div class="step">
<div class="step-num">1</div>
<div class="step-content">
<p><strong>Aprenda o conceito em profundidade, não a solução.</strong> Antes de ver qualquer código para um problema específico, você precisa entender por que a estrutura ou técnica existe. Qual problema ela resolve? Por que foi inventada?</p>
</div>
</div>
<div class="step">
<div class="step-num">2</div>
<div class="step-content">
<p><strong>Tente o problema sozinho, mesmo que vá falhar.</strong> Reserve 20-30 minutos para atacar qualquer problema antes de pedir ajuda. O esforço de tentar cria o contexto mental que vai fazer a solução "grudar" quando você a vir.</p>
</div>
</div>
<div class="step">
<div class="step-num">3</div>
<div class="step-content">
<p><strong>Quando ver a solução, pergunte: por que isso? Não: o que é isso.</strong> Cada decisão na solução tem um motivo. Entender o motivo é mais importante que entender a mecânica.</p>
</div>
</div>
<div class="step">
<div class="step-num">4</div>
<div class="step-content">
<p><strong>Feche a solução e reimplemente do zero.</strong> Se não conseguir, você não entendeu ainda. Volte e procure o ponto exato onde trancou.</p>
</div>
</div>
<div class="step">
<div class="step-num">5</div>
<div class="step-content">
<p><strong>Explique em voz alta como se estivesse ensinando.</strong> Isso revela instantaneamente onde há lacunas no entendimento.</p>
</div>
</div>
<div class="step">
<div class="step-num">6</div>
<div class="step-content">
<p><strong>Espaçe a revisão.</strong> Revise o problema 1 dia depois, 3 dias depois, 1 semana depois. Isso é aprendizado espaçado (spaced repetition) e é a maneira mais eficiente de consolidar conhecimento.</p>
</div>
</div>
</div>
<h3>Como praticar no LeetCode sem virar refém de resposta pronta</h3>
<p>O LeetCode tem uma armadilha: a solução está a um clique de distância. A disciplina de resistir a esse clique é o que separa quem aprende de quem acumula solução sem entender.</p>
<div class="callout warn">
<div class="callout-title">⚠ Protocolo de LeetCode</div>
<p><strong>Fase 1 (10 min):</strong> Leia o problema, identifique inputs e outputs, escreva exemplos à mão.</p>
<p><strong>Fase 2 (10 min):</strong> Pense na solução mais ingênua (brute force) possível. Qual seria o jeito mais direto, mesmo que ineficiente?</p>
<p><strong>Fase 3 (15 min):</strong> Tente melhorar. Pergunte: o que está sendo repetido? Posso guardar algo? Posso ordenar? Posso usar uma estrutura específica?</p>
<p><strong>Fase 4:</strong> Se ainda travado, veja só a dica (hint), não a solução. Tente mais 15 min.</p>
<p><strong>Fase 5:</strong> Só então veja a solução — e apenas para entender o porquê de cada decisão.</p>
</div>
<h3>Como construir raciocínio autônomo</h3>
<p>Raciocínio autônomo não vem de resolver muitos problemas. Vem de <strong>entender profundamente cada problema que você resolve</strong>. Resolva menos e entenda mais.</p>
<p>Todo problema tem uma "ideia central" — uma insight que desbloqueou a solução. Identificar essa ideia e perguntar "em que outros contextos esse insight aparece?" é o que constrói o raciocínio transferível.</p>
</section>
<!-- ===== NÍVEL 1: LÓGICA ===== -->
<section class="section" id="logica">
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
</section>
<!-- ===== BIG O ===== -->
<section class="section" id="bigo">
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
</section>
<!-- ===== TRADE-OFFS ===== -->
<section class="section" id="tradeoffs">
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
</section>
<!-- ===== NÍVEL 2: ARRAYS ===== -->
<section class="section" id="arrays">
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
</section>
<!-- ===== STRINGS ===== -->
<section class="section" id="strings">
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
</section>
<!-- ===== HASH MAPS ===== -->
<section class="section" id="hashmaps">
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
</section>
<!-- ===== STACK & QUEUE ===== -->
<section class="section" id="stack-queue">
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
</section>
<!-- ===== LINKED LIST ===== -->
<section class="section" id="linked-list">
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
</section>
<!-- ===== NÍVEL 3: RECURSÃO ===== -->
<section class="section" id="recursion">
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
</section>
<!-- ===== BINARY SEARCH ===== -->
<section class="section" id="binary-search">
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
</section>
<!-- ===== TWO POINTERS ===== -->
<section class="section" id="two-pointers">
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
</section>
<!-- ===== SLIDING WINDOW ===== -->
<section class="section" id="sliding-window">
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
</section>
<!-- ===== PREFIX SUM ===== -->
<section class="section" id="prefix-sum">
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
</section>
<!-- ===== ÁRVORES ===== -->
<section class="section" id="trees">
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
</section>
<!-- ===== BST ===== -->
<section class="section" id="bst">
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
</section>
<!-- ===== TREE TRAVERSAL / BFS DFS ===== -->
<section class="section" id="tree-traversal">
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
</section>
<!-- ===== BFS vs DFS ===== -->
<section class="section" id="bfs-dfs">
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
</section>
<!-- ===== HEAPS ===== -->
<section class="section" id="heaps">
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
</section>
<!-- ===== MONOTONIC STACK ===== -->
<section class="section" id="monotonic">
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
</section>
<!-- ===== GRAFOS ===== -->
<section class="section" id="graphs">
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
</section>
<!-- ===== UNION FIND ===== -->
<section class="section" id="union-find">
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
</section>
<!-- ===== BACKTRACKING ===== -->
<section class="section" id="backtracking">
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
</section>
<!-- ===== GREEDY ===== -->
<section class="section" id="greedy">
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
</section>
<!-- ===== PROGRAMAÇÃO DINÂMICA ===== -->
<section class="section" id="dp">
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
</section>
<!-- ===== TRIES ===== -->
<section class="section" id="tries">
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
</section>
<!-- ===== BITS ===== -->
<section class="section" id="bits">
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
</section>
<!-- ===== IDENTIFICAR PADRÕES ===== -->
<section class="section" id="identificar">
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
</section>
<!-- ===== PLANO DE PRÁTICA ===== -->
<section class="section" id="plano">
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
</section>
<!-- ===== MAPA MENTAL ===== -->
<section class="section" id="mapa">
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
</section>
</div> end .content
`;

import type { GuideSection } from '../../types/guide';

export const introSections: GuideSection[] = [
  {
    id: 'intro',
    html: `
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
    `,
  },
  {
    id: 'parar-decorar',
    html: `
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
    `,
  }
];

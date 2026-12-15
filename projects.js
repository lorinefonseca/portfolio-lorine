/* =========================================================
   Projetos em destaque
   - Coleção Musa: leque de marca-páginas. Passar o mouse vira o marcador;
     clicar abre um livro com um conto inspirado na musa (PT e EN).
   - CUPLOVER 14 anos: player com os 4 episódios.
   Para incluir outra musa: adicione as imagens em assets/musa/ e um item na lista abaixo.
   ========================================================= */
var MUSAS = {
  lizzy: {
    name: 'Lizzy Bennet',
    title: { pt: 'La Musa dello Spirito', en: 'La Musa dello Spirito' },
    pass: { pt: ['Toscana', 'primavera', 'Libertà'], en: ['Tuscany', 'spring', 'Libertà'] },
    words: { pt: 'inteligência · ironia · independência', en: 'intelligence · irony · independence' },
    story: {
      pt: {
        t: 'Cartas de Siena',
        p: [
          'Querida Jane, escrevo de uma varanda cercada de ciprestes, onde o vinho é melhor que a conversa e o sol não pede licença a ninguém.',
          'Ontem, um senhor inglês muito sério declarou que a Toscana era “agradável, mas desorganizada”. Respondi que a beleza raramente se dá ao trabalho de ser organizada. Ele ficou vermelho como as papoulas do caminho.',
          'Há também um vinicultor que discorda de tudo o que eu digo e, ainda assim, sempre volta para discordar mais um pouco. Acho que gosto dele. Não conte à mamãe.',
          'Aqui ninguém me pergunta quando vou me casar. Perguntam o que estou lendo. Que lugar extraordinário, Jane.'
        ]
      },
      en: {
        t: 'Letters from Siena',
        p: [
          'Dearest Jane, I write from a terrace ringed with cypresses, where the wine is better than the conversation and the sun asks no one’s permission.',
          'Yesterday a very serious English gentleman declared Tuscany “pleasant, but disorganised”. I told him beauty rarely bothers to be organised. He turned as red as the poppies by the road.',
          'There is also a winemaker who disagrees with everything I say, and yet keeps coming back to disagree a little more. I think I like him. Do not tell Mamma.',
          'Here nobody asks me when I shall marry. They ask me what I am reading. What an extraordinary place, Jane.'
        ]
      }
    }
  },
  grace: {
    name: 'Grace Kelly',
    title: { pt: 'La Musa dell’Eleganza', en: 'La Musa dell’Eleganza' },
    pass: { pt: ['Firenze', 'primavera', 'Bellezza Rinascimentale'], en: ['Florence', 'spring', 'Bellezza Rinascimentale'] },
    words: { pt: 'graça · classe · delicadeza', en: 'grace · class · delicacy' },
    story: {
      pt: {
        t: 'Luvas brancas em Florença',
        p: [
          'Chiara restaurava anjos. Passava os dias numa sala dos fundos da galeria, de luvas brancas, devolvendo o azul a céus pintados há quinhentos anos.',
          'Numa manhã de abril, um fotógrafo americano entrou por engano, procurando a saída. Ficou meia hora olhando ela trabalhar e não disse nada. Ela gostou disso.',
          'No dia seguinte, ele voltou com dois cafés e uma pergunta: como se sabe a hora de parar de restaurar? “Quando a peça volta a respirar sozinha”, ela respondeu, sem tirar os olhos do anjo.',
          'Ele levou a frase para Nova York. Ela ficou com a fotografia que ele tirou: as mãos de luvas brancas e o céu, finalmente azul.'
        ]
      },
      en: {
        t: 'White gloves in Florence',
        p: [
          'Chiara restored angels. She spent her days in a back room of the gallery, wearing white gloves, giving the blue back to skies painted five hundred years ago.',
          'One April morning, an American photographer walked in by mistake, looking for the exit. He spent half an hour watching her work and said nothing. She liked that.',
          'The next day he came back with two coffees and a question: how do you know when to stop restoring? “When the piece starts breathing on its own,” she said, without looking up from the angel.',
          'He took that sentence back to New York. She kept the photograph he took: her white-gloved hands and the sky, blue at last.'
        ]
      }
    }
  },
  vivien: {
    name: 'Vivien Leigh',
    title: { pt: 'La Musa della Passione', en: 'La Musa della Passione' },
    pass: { pt: ['Sicília', 'primavera', 'Passione'], en: ['Sicily', 'spring', 'Passione'] },
    words: { pt: 'intensidade · talento · paixão', en: 'intensity · talent · passion' },
    story: {
      pt: {
        t: 'Amanhã, em Taormina',
        p: [
          'O teatro grego de Taormina não tinha teto, e Rosalia achava isso justo: emoção grande precisa de céu inteiro.',
          'Faltavam três dias para a estreia e ela ainda brigava com a última fala. O diretor pedia contenção. Ela respondia que mulher nenhuma contém um vulcão. O Etna, lá atrás, parecia concordar.',
          'Na noite do ensaio geral, o vento apagou as luzes no meio da cena. Rosalia não parou. Disse a fala no escuro, com a voz que sobrava, e quando as luzes voltaram, a plateia de técnicos estava de pé.',
          'Depois, sentada na pedra fria, ela sorriu para o mar. Afinal, amanhã é outro dia, e ela pretendia estar pronta para ele.'
        ]
      },
      en: {
        t: 'Tomorrow, in Taormina',
        p: [
          'The Greek theatre in Taormina had no roof, and Rosalia thought that was only fair: big feelings need the whole sky.',
          'Three days before opening night, she was still fighting with her last line. The director asked for restraint. She replied that no woman restrains a volcano. Etna, behind them, seemed to agree.',
          'At the dress rehearsal the wind blew the lights out mid-scene. Rosalia did not stop. She spoke the line in the dark, with every bit of voice she had left, and when the lights came back the crew was on its feet.',
          'Afterwards, sitting on the cold stone, she smiled at the sea. After all, tomorrow is another day, and she meant to be ready for it.'
        ]
      }
    }
  },
  kate: {
    name: 'Kate Middleton',
    title: { pt: 'La Musa della Grazia', en: 'La Musa della Grazia' },
    pass: { pt: ['Lago di Como', 'primavera', 'Eleganza Naturale'], en: ['Lake Como', 'spring', 'Eleganza Naturale'] },
    words: { pt: 'refinamento · equilíbrio · elegância', en: 'refinement · balance · elegance' },
    story: {
      pt: {
        t: 'A calma do lago',
        p: [
          'Eleanor tinha prometido à melhor amiga um casamento perfeito à beira do lago. Às dez da manhã, as flores estavam na cidade errada e o barco dos convidados tinha quebrado o motor.',
          'Ela não levantou a voz. Prendeu o cabelo, tirou os sapatos de salto e foi até o píer conversar com o barqueiro mais velho da vila, um senhor que só falava italiano e paciência.',
          'Ao meio-dia, os convidados cruzavam o lago em seis barquinhos de pesca enfeitados com glicínias do jardim da igreja. Todo mundo achou que tinha sido planejado assim.',
          'Na foto oficial, a noiva ri. Eleanor aparece no canto, descalça, com o barqueiro piscando para ela.'
        ]
      },
      en: {
        t: 'The calm of the lake',
        p: [
          'Eleanor had promised her best friend a perfect lakeside wedding. At ten in the morning the flowers were in the wrong town and the guests’ boat had a broken engine.',
          'She did not raise her voice. She tied her hair back, took off her heels and walked down to the pier to talk to the oldest boatman in the village, a man who spoke only Italian and patience.',
          'By noon the guests were crossing the lake in six little fishing boats dressed with wisteria from the church garden. Everyone assumed it had been planned that way.',
          'In the official photo, the bride is laughing. Eleanor is in the corner, barefoot, with the boatman winking at her.'
        ]
      }
    }
  },
  ge: {
    name: 'Ge Gotardelo',
    rare: true,
    title: { pt: 'La Musa di CUPLOVER', en: 'La Musa di CUPLOVER' },
    pass: { pt: ['Veneza', 'primavera', 'Arte & Ispirazione'], en: ['Venice', 'spring', 'Arte & Ispirazione'] },
    words: { pt: 'criatividade · sensibilidade · inspiração', en: 'creativity · sensitivity · inspiration' },
    story: {
      pt: {
        t: 'O caderno de Veneza',
        p: [
          'Quando era menina, ela desenhava vestidos nas margens dos cadernos da escola. Mangas bufantes, laços, saias que giravam. A professora reclamava. A mãe guardava todos.',
          'Anos depois, em Veneza, ela se perdeu de propósito. Entre uma ponte e outra, viu uma janela com cortina de renda cor de chá e parou ali mesmo para desenhar, num guardanapo de café.',
          'O garçom espiou por cima do ombro e perguntou se ela era estilista. Ela pensou um pouco e respondeu que sim. Era a primeira vez que dizia isso em voz alta.',
          'Aquele guardanapo virou vestido. O vestido virou coleção. E a coleção virou um lugar onde cada mulher pode reconhecer a musa que existe nela.'
        ]
      },
      en: {
        t: 'The Venice notebook',
        p: [
          'As a girl, she drew dresses in the margins of her school notebooks. Puffed sleeves, bows, skirts that twirled. Her teacher complained. Her mother kept every one.',
          'Years later, in Venice, she got lost on purpose. Between one bridge and the next she saw a window with tea-coloured lace curtains and stopped right there to sketch it on a café napkin.',
          'The waiter peeked over her shoulder and asked if she was a designer. She thought for a moment and said yes. It was the first time she had said it out loud.',
          'That napkin became a dress. The dress became a collection. And the collection became a place where every woman can recognise the muse in herself.'
        ]
      }
    }
  },
  diana: {
    name: 'Lady Diana',
    title: { pt: 'La Musa della Grazia', en: 'La Musa della Grazia' },
    pass: { pt: ['Costa Amalfitana', 'primavera', 'La Dolce Vita'], en: ['Amalfi Coast', 'spring', 'La Dolce Vita'] },
    words: { pt: 'gentileza · empatia · elegância', en: 'kindness · empathy · elegance' },
    story: {
      pt: {
        t: 'Limões de Positano',
        p: [
          'Marina era enfermeira e estava de férias pela primeira vez em cinco anos. Prometeu a si mesma que não ia cuidar de ninguém.',
          'No segundo dia, viu um senhor tropeçar na escadaria com uma cesta de limões. Os limões rolaram até o mar, e ela já estava ajoelhada ao lado dele antes de lembrar da promessa.',
          'Era só um tornozelo torcido. Ela improvisou uma faixa com o lenço azul-marinho e passou a tarde vendendo limões na barraca dele, errando todos os trocos.',
          'O neto apareceu ao pôr do sol, preocupado, e encontrou o avô rindo. Voltou no dia seguinte para agradecer. E no outro. No fim das férias, Marina já não sabia quem estava cuidando de quem.'
        ]
      },
      en: {
        t: 'Positano lemons',
        p: [
          'Marina was a nurse on her first holiday in five years. She had promised herself she would not look after anyone.',
          'On her second day she saw an old man stumble on the steps with a basket of lemons. The lemons rolled down to the sea, and she was kneeling beside him before she remembered her promise.',
          'It was only a twisted ankle. She made a bandage from her navy scarf and spent the afternoon selling lemons at his stall, getting every bit of change wrong.',
          'His grandson turned up at sunset, worried, and found the old man laughing. He came back the next day to say thank you. And the day after. By the end of the holiday Marina was no longer sure who was looking after whom.'
        ]
      }
    }
  },
  marilyn: {
    name: 'Marilyn Monroe',
    title: { pt: 'La Musa del Fascino', en: 'La Musa del Fascino' },
    pass: { pt: ['Capri', 'verão', 'La Dolce Vita'], en: ['Capri', 'summer', 'La Dolce Vita'] },
    words: { pt: 'glamour · magnetismo · feminilidade', en: 'glamour · magnetism · femininity' },
    story: {
      pt: {
        t: 'Batom vermelho em Capri',
        p: [
          'Toda noite, às onze, Lola cantava no piano-bar do porto. Vestido azul-marinho, batom vermelho e uma voz que fazia os garçons errarem os pedidos.',
          'O pianista novo era tímido demais para olhar para ela. Tocava de cabeça baixa, perfeito, e fugia assim que a última nota acabava.',
          'Uma noite, Lola mudou o repertório sem avisar. Ele hesitou dois compassos e então a acompanhou, nota por nota, como se já conhecesse a música de cor.',
          'Quando o bar esvaziou, ela deixou um guardanapo sobre o piano, marcado de batom. Embaixo da marca, só uma palavra: “amanhã?”. Ele levantou a cabeça pela primeira vez.'
        ]
      },
      en: {
        t: 'Red lipstick in Capri',
        p: [
          'Every night at eleven, Lola sang at the piano bar by the harbour. A navy dress, red lipstick and a voice that made the waiters mix up the orders.',
          'The new pianist was too shy to look at her. He played with his head down, flawless, and slipped away as soon as the last note faded.',
          'One night Lola changed the set without warning. He hesitated for two bars and then followed her, note for note, as if he had always known the song by heart.',
          'When the bar emptied, she left a napkin on the piano with a lipstick kiss. Under it, a single word: “tomorrow?”. For the first time, he looked up.'
        ]
      }
    }
  },
  audrey: {
    name: 'Audrey Hepburn',
    title: { pt: 'La Musa della Delicatezza', en: 'La Musa della Delicatezza' },
    pass: { pt: ['Roma', 'primavera', 'Dolce Vita'], en: ['Rome', 'spring', 'Dolce Vita'] },
    words: { pt: 'delicadeza · gentileza · elegância', en: 'delicacy · kindness · elegance' },
    story: {
      pt: {
        t: 'Um dia de folga em Roma',
        p: [
          'Ana era intérprete e passava as conferências trancada numa cabine de vidro, traduzindo discursos sobre tarifas e comércio.',
          'Numa terça-feira de primavera, o palestrante das nove faltou. Ela tirou os fones, saiu pela porta lateral e simplesmente não voltou.',
          'Comprou um sorvete de pistache, alugou uma bicicleta cor-de-rosa e pedalou sem mapa até se perder numa praça com uma fonte barulhenta. Um vendedor de flores lhe deu uma margarida por puro capricho.',
          'Naquele dia, Ana não traduziu nada. Só ouviu. E descobriu que Roma, quando ninguém está com pressa, fala uma língua que todo mundo entende.'
        ]
      },
      en: {
        t: 'A day off in Rome',
        p: [
          'Ana was an interpreter who spent her conferences shut inside a glass booth, translating speeches about tariffs and trade.',
          'One spring Tuesday, the nine o’clock speaker did not show up. She took off her headphones, walked out of the side door and simply never went back.',
          'She bought a pistachio gelato, hired a pink bicycle and rode with no map until she got lost in a square with a noisy fountain. A flower seller gave her a daisy on a whim.',
          'That day Ana did not translate a single word. She only listened. And she found out that Rome, when nobody is in a hurry, speaks a language everyone understands.'
        ]
      }
    }
  },
  bardot: {
    name: 'Brigitte Bardot',
    title: { pt: 'La Musa della Libertà', en: 'La Musa della Libertà' },
    pass: { pt: ['Sardenha', 'verão', 'Esprit Libre'], en: ['Sardinia', 'summer', 'Esprit Libre'] },
    words: { pt: 'sensualidade · liberdade · espontaneidade', en: 'sensuality · freedom · spontaneity' },
    story: {
      pt: {
        t: 'Descalça na Sardenha',
        p: [
          'Juliette chegou à ilha com uma mala cheia de roupas passadas e uma lista de passeios marcados de hora em hora.',
          'Na primeira manhã, o vento levou o chapéu dela para o mar. Ela correu atrás, de sandália, depois sem sandália, depois com água até a cintura, rindo como não ria havia anos.',
          'Um pescador que consertava a rede devolveu o chapéu e ofereceu um passeio de barco até uma enseada sem nome. Ela olhou para a lista, dobrou o papel e aceitou.',
          'Voltou para casa uma semana depois, com o cabelo bagunçado de sal, os pés morenos e a mala ainda cheia de roupas passadas. Não tinha usado nenhuma.'
        ]
      },
      en: {
        t: 'Barefoot in Sardinia',
        p: [
          'Juliette arrived on the island with a suitcase of neatly ironed clothes and a list of outings booked hour by hour.',
          'On the first morning the wind blew her hat into the sea. She ran after it in her sandals, then without them, then waist-deep in the water, laughing as she had not laughed in years.',
          'A fisherman mending his net brought the hat back and offered her a boat ride to a cove with no name. She looked at her list, folded it up and said yes.',
          'She went home a week later with salt-tangled hair, sun-browned feet and a suitcase still full of ironed clothes. She had not worn a single one.'
        ]
      }
    }
  }
};

(function () {
  var L = function () { return (window.loLang && loLang()) || 'pt'; };

  /* ---------- leque ---------- */
  var fan = document.getElementById('fan');
  var dlg = document.getElementById('reader');
  if (fan && dlg) {
    var fanBms = Array.prototype.slice.call(fan.querySelectorAll('.bm'));
    var order = fanBms.map(function (b) { return b.getAttribute('data-musa'); });
    var n = order.length;
    fanBms.forEach(function (b, i) {
      b.style.setProperty('--k', (i - (n - 1) / 2).toFixed(2));
      b.addEventListener('mouseenter', function () { if (window.loSound) loSound.play('flip'); });
      b.addEventListener('click', function () { open(i); });
    });
    // o leque abre quando aparece na tela
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) { fan.classList.add('open'); io.disconnect(); }
      }, { rootMargin: '0px 0px -15% 0px' });
      io.observe(fan);
    } else fan.classList.add('open');

    /* ---------- prova de leitura (livro ilustrativo) ---------- */
    var cur = 0;
    var el = function (id) { return document.getElementById(id); };
    var bm = el('reader-bm');
    var book = el('open-book');
    var trayBms = Array.prototype.slice.call(dlg.querySelectorAll('.tray-bm'));
    function fill(i) {
      var k = order[i], m = MUSAS[k], l = L(), s = m.story[l];
      el('book-front').src = 'assets/musa/' + k + '-frente.webp';
      el('book-back').src = 'assets/musa/' + k + '-verso.webp';
      el('book-front').alt = (l === 'en' ? 'Bookmark front: ' : 'Frente do marcador: ') + m.name;
      el('book-back').alt = (l === 'en' ? 'Bookmark back, the Musa Pass: ' : 'Verso do marcador, o Musa Pass: ') + m.name;
      el('book-n').textContent = (l === 'en' ? 'chapter ' : 'capítulo ') + (i + 1) + (m.rare ? (l === 'en' ? ' · rare edition 1/1' : ' · edição rara 1/1') : '');
      el('book-title').textContent = s.t;
      el('book-sub').textContent = (l === 'en' ? 'a tale inspired by ' : 'um conto inspirado em ') + m.name;
      var lab = l === 'en' ? ['destination', 'season', 'essence'] : ['destino', 'estação', 'essência'];
      el('book-pass').innerHTML = lab.map(function (t, j) { return '<div><dt>' + t + '</dt><dd>' + m.pass[l][j] + '</dd></div>'; }).join('') +
        '<div class="bp-words"><dt class="sr-only">' + (l === 'en' ? 'keywords' : 'palavras') + '</dt><dd>' + m.words[l] + '</dd></div>';
      var ps = s.p.map(function (p) { return '<p>' + p + '</p>'; });
      el('story-l').innerHTML = ps.slice(0, 1).join('');
      el('story-r').innerHTML = ps.slice(1).join('');
      bm.classList.remove('flipped');
      bm.setAttribute('aria-pressed', 'false');
      trayBms.forEach(function (t, j) { t.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
      book.scrollTop = 0;
      Array.prototype.forEach.call(book.querySelectorAll('.leaf'), function (lf) { lf.scrollTop = 0; });
    }
    function open(i) {
      cur = i; fill(i);
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      document.documentElement.classList.add('book-open');
      if (window.loSound) loSound.play('page');
      var t = trayBms[i]; if (t && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    function pick(i) {
      if (i === cur) return;
      cur = (i + n) % n;
      book.classList.remove('swap'); void book.offsetWidth; book.classList.add('swap');
      setTimeout(function () { fill(cur); }, 230);
      if (window.loSound) loSound.play('page');
      var t = trayBms[cur]; if (t) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
    function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
    dlg.addEventListener('close', function () {
      document.documentElement.classList.remove('book-open');
      var b = fanBms[cur]; if (b) b.focus({ preventScroll: true });
    });
    trayBms.forEach(function (t, i) { t.addEventListener('click', function () { pick(i); }); });
    el('reader-close').addEventListener('click', close);
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('reader-wrap')) close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') pick(cur + 1);
      if (e.key === 'ArrowLeft') pick(cur - 1);
    });
    bm.addEventListener('click', function () {
      var f = bm.classList.toggle('flipped');
      bm.setAttribute('aria-pressed', f ? 'true' : 'false');
      if (window.loSound) loSound.play('flip');
    });
  }

  /* ---------- série CUPLOVER 14 anos ---------- */
  var v = document.getElementById('series-video');
  var cap = document.getElementById('series-cap');
  var eps = document.querySelectorAll('.ep');
  Array.prototype.forEach.call(eps, function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-ep');
      Array.prototype.forEach.call(eps, function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      var base = 'assets/cuplover-aniversario/ep' + k;
      v.poster = base + '-poster.jpg';
      v.querySelector('source').src = base + '.mp4';
      v.load();
      v.play().catch(function () {});
      cap.textContent = 'ep. 0' + k + ' · ' + b.querySelector('.ep-t').textContent;
    });
  });
  var plPlay = document.getElementById('pl-play');
  if (v && plPlay) {
    plPlay.addEventListener('click', function () { if (v.paused) v.play().catch(function () {}); else v.pause(); });
    v.addEventListener('play', function () { plPlay.classList.add('on'); document.querySelector('.playlist').classList.add('playing'); });
    v.addEventListener('pause', function () { plPlay.classList.remove('on'); document.querySelector('.playlist').classList.remove('playing'); });
    // ao terminar um episódio, toca o próximo
    v.addEventListener('ended', function () {
      var on = document.querySelector('.ep[aria-pressed="true"]');
      var k = on ? +on.getAttribute('data-ep') : 0;
      if (k < eps.length) eps[k].click();
    });
  }
  // um vídeo de cada vez
  Array.prototype.forEach.call(document.querySelectorAll('.projects video'), function (vid, i, all) {
    vid.addEventListener('play', function () {
      Array.prototype.forEach.call(all, function (o) { if (o !== vid) o.pause(); });
    });
  });
})();

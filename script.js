
var NAME = "meu amor";
var z = 10;
var n = 0;

var msgs = [
    "você é a pessoa mais especial do meu mundo.",
    "se hoje (ou ontem, caso você esteja vendo no dia seguinte) foi difícil, tudo bem. eu estou aqui com você.",
    "respira fundo. em breve vou poder te dar muitos carinhos e te confortar.",
    "eu te amo feito chama ardente.",
    "um gatinho virtual está mandando um abraço apertado.",
    "seu sorriso deixa tudo mais bonito. quero ver ele logo.",
    "não precisa estar bem o tempo todo. te amo do mesmo jeito.",
    "você é a pessoa mais incrível que eu conheço. e eu tenho sorte de ter você.",
];

var cats = ["🐱", "😺", "😻", "🐈", "😽", "🐈‍⬛"];

var pos = [
    [16, 20],
    [40, 140],
    [24, 260],
    [60, 60]
];

function win(title, html, x, y) {
    var w = document.createElement("div");

    w.className = "win";
    w.style.left = x + "px";
    w.style.top = y + "px";
    w.style.zIndex = ++z;

    w.innerHTML =
        '<div class="bar">' +
            '<span>' + title + '</span>' +
            '<button class="x">×</button>' +
        '</div>' +
        '<div class="body">' + html + '</div>';

    document.body.appendChild(w);

    w.querySelector(".x").onclick = function () {
        w.remove();
    };

    drag(w);

    return w;
}

function drag(w) {
    var bar = w.querySelector(".bar");

    var sx, sy, ox, oy;
    var on = false;

    w.addEventListener("pointerdown", function () {
        w.style.zIndex = ++z;
    });

    bar.addEventListener("pointerdown", function (e) {
        if (e.target.closest(".x")) return;
        on = true;

        sx = e.clientX;
        sy = e.clientY;

        ox = w.offsetLeft;
        oy = w.offsetTop;

        bar.setPointerCapture(e.pointerId);
    });

    bar.addEventListener("pointermove", function (e) {
        if (!on) return;

        w.style.left = (ox + e.clientX - sx) + "px";
        w.style.top = (oy + e.clientY - sy) + "px";
    });

    bar.addEventListener("pointerup", function () {
        on = false;
    });
}

function hearts(x, y) {
    ["💗", "✨", "🐾", "💖"].forEach(function (h, i) {
        var f = document.createElement("div");

        f.className = "float";
        f.textContent = h;

        f.style.left = (x + i * 18 - 30) + "px";
        f.style.top = y + "px";

        document.body.appendChild(f);

        setTimeout(function () {
            f.remove();
        }, 1600);
    });
}

function welcome() {
    win(
        "bem-vinda.exe",
        '<div class="cat">🐱</div>' +
        '<p>oi, <b>' + NAME + '</b>! preparei umas janelinhas fofas pra você. pode arrastar, clicar, entrar no menu e bagunçar tudo.</p>' +
        '<button class="b" id="b1">abrir mensagem especial 💌</button>',
        16,
        24
    );

    document.getElementById("b1").onclick = function () {
        cartinha();
    };
}

var AC = null;

function purr() {
    try {
        AC = AC || new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        if (AC.state === "suspended") {
            AC.resume();
        }

        var t = AC.currentTime;
        var d = 1.4;
        var len = AC.sampleRate * d;

        var buf = AC.createBuffer(1, len, AC.sampleRate);
        var a = buf.getChannelData(0);

        var last = 0;

        for (var i = 0; i < len; i++) {
            var wn = Math.random() * 2 - 1;

            last = (last + 0.04 * wn) / 1.04;
            a[i] = last * 8;
        }

        var src = AC.createBufferSource();
        src.buffer = buf;

        var lp = AC.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 260;

        var g = AC.createGain();
        g.gain.value = 0;

        var lfo = AC.createOscillator();
        lfo.frequency.value = 24;

        var lg = AC.createGain();
        lg.gain.value = 0.35;

        var env = AC.createGain();

        env.gain.setValueAtTime(0, t);
        env.gain.linearRampToValueAtTime(0.9, t + 0.25);
        env.gain.linearRampToValueAtTime(0, t + d);

        g.gain.value = 0.5;

        lfo.connect(lg);
        lg.connect(g.gain);

        src.connect(lp);
        lp.connect(g);
        g.connect(env);
        env.connect(AC.destination);

        src.start(t);
        lfo.start(t);
        lfo.stop(t + d);

    } catch (e) {}
}

function carinho() {
    var c = 0;

    var w = win(
        "gatinho.exe",
        '<div class="cat" id="gt">😺</div>' +
        '<p>faça carinho no gatinho!<br>' +
        '<b id="ron">0</b> ronronados 💕</p>',
        40,
        170
    );

    var cat = w.querySelector("#gt");

    cat.onclick = function (e) {
        purr();

        c++;

        w.querySelector("#ron").textContent = c;
        cat.textContent = cats[c % cats.length];

        hearts(e.clientX, e.clientY);

        if (c == 10) {
            msg("uau, 10 carinhos! o gatinho te ama 😻 (calma babi não fica com ciúmes)");
        }
    };
}

function msg(t) {
    var p = pos[n++ % pos.length];

    var m = t || msgs[
        Math.floor(Math.random() * msgs.length)
    ];

    win(
        "mensagem.txt",
        '<div class="cat" style="font-size:44px">' +
            cats[n % cats.length] +
        '</div>' +
        '<p>' + m + '</p>' +
        '<button class="b">fofo, fechar</button>',
        p[0] + n * 6 % 40,
        p[1] + n * 8 % 60
    )
    .querySelector(".b").onclick = function (e) {
        e.target.closest(".win").remove();
    };
}

function erro() {
    var w = win(
        "⚠ erro.exe",
        '<div class="cat" style="font-size:44px">😿</div>' +
        '<p><b>erro identificado:</b> notamos que você está triste.<br>' +
        'escolha uma solução:</p>' +

        '<button class="b" id="e1">🤗 receber abraço</button>' +
        '<button class="b" id="e2">😺 ver gatinho</button>' +
        '<button class="b" id="e3">💌 ler mensagens</button>' +
        '<button class="b" id="e4">✨ já estou melhor</button>',
        30,
        90
    );

    w.querySelector("#e1").onclick = function (e) {
        hearts(e.clientX, e.clientY);

        msg(
            "abraço enviado! 🤗 bem apertadinho, sem pressa de soltar."
        );
    };

    w.querySelector("#e3").onclick = function () {
        mensagens();
    };

    w.querySelector("#e4").onclick = function () {
        w.remove();

        msg(
            "erro resolvido! 🎉 sistema 100% fofo de novo."
        );
    };

    w.querySelector("#e2").onclick = function () {
        carinho();
    };
}

function chuvaChocolate() {
    var doces = ["🍫", "🍬", "🍭", "💖"];

    for (var i = 0; i < 25; i++) {
        var c = document.createElement("div");
        c.textContent = doces[i % doces.length];
        c.style.cssText =
            "position:fixed;top:-50px;pointer-events:none;z-index:10001;" +
            "font-size:" + (24 + Math.random() * 20) + "px;" +
            "left:" + Math.random() * 100 + "vw";
        document.body.appendChild(c);

        c.animate(
            [
                { transform: "translateY(0) rotate(0deg)" },
                { transform: "translateY(110vh) rotate(" + (Math.random() * 360) + "deg)" }
            ],
            { duration: 1800 + Math.random() * 1200, delay: Math.random() * 600, easing: "ease-in", fill: "forwards" }
        ).onfinish = (function (el) { return function () { el.remove(); }; })(c);
    }

    var big = document.createElement("div");
    big.textContent = "🍫";
    big.style.cssText =
        "position:fixed;left:50%;top:50%;font-size:120px;pointer-events:none;z-index:10002;";
    document.body.appendChild(big);

    big.animate(
        [
            { transform: "translate(-50%,-50%) scale(0)", opacity: 0 },
            { transform: "translate(-50%,-50%) scale(1.3)", opacity: 1, offset: 0.3 },
            { transform: "translate(-50%,-50%) scale(1)", opacity: 1, offset: 0.6 },
            { transform: "translate(-50%,-50%) scale(1.5)", opacity: 0 }
        ],
        { duration: 2000, easing: "ease-out", fill: "forwards" }
    ).onfinish = function () { big.remove(); };
}

function vales() {
    var l = [
        ["🤗 vale 1 abraço apertado", "✅ resgatado! me cobra quando eu for em sp 💌"],
        ["🎬 vale 1 filme no cinema", "✅ resgatado! me cobra quando eu for em sp 💌"],
        ["🍫 vale 1 chocolate surpresa", "✅ resgatado! chocolate virtual entregue 🍫💕"],
        ["💆 vale 1 massagem nos pés (do meu jeitinho ok kakakakak)", "✅ resgatado! me cobra quando eu for em sp 💌"],
        ["💋 vale escolher onde quer beijinhos", "✅ resgatado! me cobra quando eu for em sp 💌"],
        ["📞 vale 1 ligação só pra mimar", "✅ resgatado! é só me falar o dia que eu ligo 💕"]
    ];

    var h = l.map(function (v, i) {
        return '<button class="b" data-i="' + i + '" style="display:block;width:100%">' +
            v[0] +
        '</button>';
    }).join("");

    var w = win(
        "cupons.exe",
        '<p>toque para resgatar:</p>' + h,
        50,
        100
    );

    w.querySelectorAll("button.b").forEach(function (b) {
        b.onclick = function (e) {
            b.textContent = l[b.dataset.i][1];
            b.disabled = true;

            hearts(e.clientX, e.clientY);
                if (l[b.dataset.i][0].indexOf("chocolate") !== -1) {
                chuvaChocolate();
            }
        };
    });
}

function amor() {
    var p = 40;

    var w = win(
        "medidor.exe",
        '<p>nível de amor</p>' +

        '<div style="border:2px solid var(--edge);border-radius:8px;height:22px;overflow:hidden;background:#fff">' +
            '<div class="fill" style="height:100%;width:40%;background:linear-gradient(90deg,#ff7eb6,#b28cff);transition:width .3s"></div>' +
        '</div>' +

        '<p class="pc"><b>40%</b></p>' +
        '<button class="b">aumentar 💗</button>',
        60,
        120
    );

    var f = w.querySelector(".fill");
    var pc = w.querySelector(".pc");

    w.querySelector(".b").onclick = function (e) {
        p += 15;

        hearts(e.clientX, e.clientY);

        if (p < 100) {
            f.style.width = p + "%";
            pc.innerHTML = "<b>" + p + "%</b>";
        } else {
            f.style.width = "100%";

            pc.innerHTML =
                "<b>100%... e continua aumentando ♾️💖</b>";
        }
    };
}

function caca() {
    var s = 0;

    var w = win(
        "caça-gatinhos.exe",
        '<p>pegue os gatinhos! <b class="sc">0</b>/10</p>' +
        '<div class="ar" style="position:relative;height:170px;border:2px dashed var(--edge);border-radius:8px;overflow:hidden"></div>',
        20,
        80
    );

    var ar = w.querySelector(".ar");
    var sc = w.querySelector(".sc");

    var iv = setInterval(function () {
        if (!document.body.contains(w)) {
            clearInterval(iv);
            return;
        }

        var c = document.createElement("span");

        c.textContent = cats[
            Math.floor(Math.random() * cats.length)
        ];

        c.style.cssText =
            "position:absolute;font-size:34px;cursor:pointer;left:" +
            Math.random() * 80 + "%;top:" +
            Math.random() * 70 + "%";

        c.onpointerdown = function (e) {
            e.stopPropagation();

            c.remove();

            s++;
            sc.textContent = s;

            hearts(e.clientX, e.clientY);

            if (s == 10) {
                clearInterval(iv);

                msg(
                    "você pegou todos os gatinhos! prêmio: um abraço virtual 🐱💕"
                );
            }
        };

        ar.appendChild(c);

        setTimeout(function () {
            c.remove();
        }, 1500);

    }, 700);
}

var mw = null;

function mensagens() {
  if (mw && document.body.contains(mw)) {
    mw.style.zIndex = ++z;
    return;
  }

  var i = Math.floor(Math.random() * msgs.length);

  mw = win(
    "mensagens.txt",
    '<p class="cnt"></p>' +
    '<div class="cat" style="font-size:44px">💌</div>' +
    '<p class="txt"></p>' +
    '<button class="b prev">◀ Anterior</button>' +
    '<button class="b next">Próxima ▶</button>' +
    '<button class="b rnd">🎲 Sortear</button>',
    20, 60
  );

  var cnt = mw.querySelector(".cnt");
  var txt = mw.querySelector(".txt");

  function show() {
    cnt.innerHTML = "<b>Mensagem " + (i + 1) + " de " + msgs.length + "</b>";
    txt.textContent = msgs[i];
  }

  mw.querySelector(".prev").onclick = function () {
    i = (i - 1 + msgs.length) % msgs.length;
    show();
  };

  mw.querySelector(".next").onclick = function () {
    i = (i + 1) % msgs.length;
    show();
  };

  mw.querySelector(".rnd").onclick = function () {
    var j;
    do {
      j = Math.floor(Math.random() * msgs.length);
    } while (j === i && msgs.length > 1);
    i = j;
    show();
  };

  show();
}

function cartinha() {
  var texto =
    "talvez eu não consiga estar pertinho de você o tempo todo, te abraçar quando precisar ou segurar sua mão nos dias ruins, mas quero que você nunca esqueça que eu tô com você, mesmo de longe. " +
    "mesmo que a distância não me permita cuidar de você da maneira que eu gostaria, quero sempre encontrar jeitos de demonstrar meu carinho, te fazer sorrir, deixar seu dia um pouquinho mais leve e lembrar que você tem alguém aqui que pensa em você e quer te ver bem.\n\n" +
    "espero que, mesmo através de uma tela, você consiga sentir todo o amor que tenho por você.\n\n" +
    "fiz esse site só pra você se sentir melhor. espero que goste. 💖";

  var letras = Array.from(texto);

  var w = win(
    "cartinha.txt",
    '<p class="carta" style="white-space:pre-wrap;text-align:left;margin:0"></p>',
    30, 60
  );

  var el = w.querySelector(".carta");
  var k = 0;

  var iv = setInterval(function () {
    if (!document.body.contains(w)) {
      clearInterval(iv);
      return;
    }
    k++;
    el.textContent = letras.slice(0, k).join("");
    if (k >= letras.length) clearInterval(iv);
  }, 20);
}

var items = [
    ["💌 mensagens fofas", msg],
    ["😺 fazer carinho", carinho],
    ["🎟️ cupons de carinho", vales],
    ["💗 medidor de amor", amor],
    ["🎮 caça-gatinhos", caca],
    ["⚠ erro identificado", erro]
];

var menu = document.createElement("div");
menu.className = "menu";

items.forEach(function (it) {
    var b = document.createElement("button");

    b.className = "b";
    b.textContent = it[0];

    b.onclick = function () {
        menu.style.display = "none";
        it[1]();
    };

    menu.appendChild(b);
});

document.body.appendChild(menu);


document.getElementById("novo").onclick = function () {
    menu.style.display =
        menu.style.display == "flex" ? "none" : "flex";
};

document.addEventListener("pointerdown", function (e) {
    if (e.target.id != "novo" && !menu.contains(e.target)) {
        menu.style.display = "none";
    }
});

var st = document.getElementById("stars");

for (var i = 0; i < 24; i++) {
    var s = document.createElement("span");

    s.textContent = ["✦", "♡", "✧", "🐾"][i % 4];

    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 3 + "s";

    st.appendChild(s);
}


function tick() {
    var d = new Date();

    document.getElementById("clock").textContent =
        "♡ " +
        ("0" + d.getHours()).slice(-2) +
        ":" +
        ("0" + d.getMinutes()).slice(-2);
}

tick();

setInterval(tick, 30000);

welcome();

setTimeout(erro, 1200);

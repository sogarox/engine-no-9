/*
 * Contenido del curso.
 * Para añadir un video a un módulo, mete un objeto en su lista `videos`:
 *   { title: "Nombre", vimeoId: "1234567890", hash: "abcdef1234" }
 * `hash` es lo que va después de "?h=" en el link del embed de Vimeo
 * (déjalo vacío si el video no tiene).
 */
const MODULES = [
    {
        title: "Módulo 1",
        videos: [
            { title: "Wipe", vimeoId: "1250611938", hash: "8649e695e0" },
        ],
    },
    {
        title: "Módulo 2",
        videos: [
            { title: "Sesión 4", vimeoId: "1251938470", hash: "01f92befb4" },
        ],
    },
    {
        title: "Módulo 3",
        videos: [],
    },
];

const PLAYER_COLOR = "4f9580"; // el verde azulado del logo de la portada

const list = document.getElementById("module-list");
const stage = document.getElementById("stage");

function slug(index) {
    return `modulo-${index + 1}`;
}

function embedUrl({ vimeoId, hash }) {
    const params = new URLSearchParams({
        color: PLAYER_COLOR,
        title: "0",
        byline: "0",
        portrait: "0",
    });
    if (hash) params.set("h", hash);
    return `https://player.vimeo.com/video/${vimeoId}?${params}`;
}

function watchUrl({ vimeoId, hash }) {
    return `https://vimeo.com/${vimeoId}${hash ? `/${hash}` : ""}`;
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function renderNav(activeIndex) {
    list.replaceChildren();
    MODULES.forEach((mod, i) => {
        const a = el("a", "module-link");
        a.href = `#${slug(i)}`;
        if (i === activeIndex) a.setAttribute("aria-current", "page");

        const n = mod.videos.length;
        const count = n === 0 ? "Sin videos" : n === 1 ? "1 video" : `${n} videos`;
        a.append(el("span", "module-name", mod.title), el("span", "module-count", count));

        const li = el("li");
        li.append(a);
        list.append(li);
    });
}

function videoFigure(video) {
    const iframe = el("iframe");
    iframe.src = embedUrl(video);
    iframe.title = video.title;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share";
    iframe.allowFullscreen = true;

    const frame = el("div", "frame");
    frame.append(iframe);

    const link = el("a", null, "Abrir en Vimeo");
    link.href = watchUrl(video);
    link.target = "_blank";
    link.rel = "noopener";

    const caption = el("figcaption");
    caption.append(el("h2", null, video.title), link);

    const figure = el("figure", "video");
    figure.append(frame, caption);
    return figure;
}

function renderStage(index) {
    const mod = MODULES[index];
    stage.replaceChildren(el("h1", "stage-title", mod.title.toLowerCase()));

    if (mod.videos.length === 0) {
        const empty = el("div", "empty");
        empty.append(el("p", null, "Este módulo todavía no tiene videos."));
        const hint = el("p", "hint");
        hint.innerHTML = `Añádelos en <code>index.js</code>, en la lista <code>videos</code> del ${mod.title.toLowerCase()}.`;
        empty.append(hint);
        stage.append(empty);
        return;
    }

    mod.videos.forEach((video) => stage.append(videoFigure(video)));
}

function currentIndex() {
    const match = location.hash.match(/^#modulo-(\d+)$/);
    const i = match ? Number(match[1]) - 1 : 0;
    return i >= 0 && i < MODULES.length ? i : 0;
}

function render() {
    const i = currentIndex();
    renderNav(i);
    renderStage(i);
    document.title = `${MODULES[i].title} — Engine No.9`;
}

window.addEventListener("hashchange", () => {
    render();
    stage.focus({ preventScroll: true });
});

render();

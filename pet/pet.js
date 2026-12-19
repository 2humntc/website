(function () {
    // ===== Same settings as pet.py =====
    const ART_FOLDER = "/pet/aya/";
    const FILES = {
        stand: "aya_walk_stand.png",
        walk_down: "aya_walk_front.png",
        walk_up: "aya_walk_back.png",
        walk_left: "aya_walk_left.png",
        walk_right: "aya_walk_right.png",
    };
    const FRAME = 32;
    const SCALE = 2;
    const SPEED = 2;
    const ANIM_MS = 100;

    const SIZE = Math.max(1, Math.round(FRAME * SCALE));
    const DIRS = {
        walk_up: [0, -1], walk_down: [0, 1],
        walk_left: [-1, 0], walk_right: [1, 0],
    };

    function load(file) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                const w = img.naturalWidth, h = img.naturalHeight;
                const frames = [];
                for (let y = 0; y < h; y += FRAME)
                    for (let x = 0; x < w; x += FRAME)
                        frames.push(`-${x * SCALE}px -${y * SCALE}px`);
                resolve({ url: img.src, size: `${w * SCALE}px ${h * SCALE}px`, frames });
            };
            img.onerror = () => reject(new Error("Can't load: " + img.src));
            img.src = ART_FOLDER + file;
        });
    }

    async function start() {
        const sheets = {};
        for (const [name, file] of Object.entries(FILES)) {
            sheets[name] = await load(file);
        }

        const pet = document.createElement("div");
        Object.assign(pet.style, {
            position: "fixed", left: "0", top: "0",
            width: SIZE + "px", height: SIZE + "px",
            backgroundRepeat: "no-repeat",
            imageRendering: "pixelated",
            cursor: "grab", zIndex: "9999",
            touchAction: "none", userSelect: "none",
        });
        document.body.appendChild(pet);

        let state = "stand", i = 0, drag = null;
        let x = innerWidth / 2 - SIZE / 2;
        let y = innerHeight / 2 - SIZE / 2;
        try {
            const saved = JSON.parse(localStorage.getItem("ayaPos"));
            if (saved) { x = saved.x; y = saved.y; }
        } catch (e) { }

        function save() {
            try { localStorage.setItem("ayaPos", JSON.stringify({ x, y })); } catch (e) { }
        }
        addEventListener("pagehide", save);

        function clamp() {
            x = Math.max(0, Math.min(x, innerWidth - SIZE));
            y = Math.max(0, Math.min(y, innerHeight - SIZE));
        }

        function draw() {
            const s = sheets[state];
            pet.style.backgroundImage = `url("${s.url}")`;
            pet.style.backgroundSize = s.size;
            pet.style.backgroundPosition = s.frames[i];
            pet.style.transform = `translate(${x}px, ${y}px)`;
        }

        function pickState() {
            if (drag) return;
            const choices = ["stand", "stand", "stand", "stand", ...Object.keys(DIRS)];
            state = choices[Math.floor(Math.random() * choices.length)];
            i = 0;
        }

        function tick() {
            i = (i + 1) % sheets[state].frames.length;

            if (DIRS[state] && !drag) {
                const [dx, dy] = DIRS[state];
                const nx = x + dx * SPEED, ny = y + dy * SPEED;
                if (nx >= 0 && nx <= innerWidth - SIZE &&
                    ny >= 0 && ny <= innerHeight - SIZE) {
                    x = nx; y = ny;
                } else {
                    state = "stand"; i = 0;
                }
            }
            draw();
        }

        pet.addEventListener("pointerdown", (e) => {
            if (e.button !== 0) return;
            pet.setPointerCapture(e.pointerId);
            drag = { dx: e.clientX - x, dy: e.clientY - y };
            state = "stand"; i = 0;
            pet.style.cursor = "grabbing";
            draw();
        });
        pet.addEventListener("pointermove", (e) => {
            if (!drag) return;
            x = e.clientX - drag.dx;
            y = e.clientY - drag.dy;
            clamp();
            draw();
        });
        const endDrag = () => { drag = null; pet.style.cursor = "grab"; };
        pet.addEventListener("pointerup", endDrag);
        pet.addEventListener("pointercancel", endDrag);

        addEventListener("resize", () => { clamp(); draw(); });

        clamp();
        draw();
        setInterval(tick, ANIM_MS);
        setInterval(pickState, 2500);
    }

    start().catch((err) => console.error("Desktop pet:", err.message));
})();
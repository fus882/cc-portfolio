
document.addEventListener("DOMContentLoaded", function () {

    // 01 - System boot

    const boot = document.createElement("div");
    boot.id = "boot-screen";

    boot.innerHTML = '<pre id="boot-text"></pre>';

    document.body.appendChild(boot);

    const messages = [
        "> FOO.exe is running...",
        "> INITIALIZING SYSTEM...",
        "> USER: SHUZHENG FU",
        "> LOADING CREATIVE ARCHIVE...",
        "> 07 PROJECTS DETECTED",
        "> ACCESS GRANTED",
        "> SYSTEM ONLINE_"
    ];

    let line = 0;

    const bootTimer = setInterval(function () {

        document.getElementById("boot-text").textContent +=
            messages[line] + "\n";

        line++;

        if (line === messages.length) {
            clearInterval(bootTimer);

            setTimeout(function () {
                boot.classList.add("boot-hide");

                setTimeout(function () {
                    boot.remove();
                }, 500);

            }, 500);
        }

    }, 250);


    // 02 - Mouse tracking

    const tracker = document.createElement("div");

    tracker.id = "mouse-tracker";

    tracker.textContent = "TRACKING ACTIVE // X: 000 Y: 000";

    document.body.appendChild(tracker);

    document.addEventListener("mousemove", function (e) {

        tracker.textContent =
            "TRACKING ACTIVE // X: " +
            e.clientX +
            " Y: " +
            e.clientY;
    });


    // 03 - Text decryption

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%/<>";

    const titles = document.querySelectorAll("h1, h2, .project-card h3");

    titles.forEach(function (element) {

        const original = element.textContent;

        let timer;

        element.addEventListener("mouseenter", function () {

            clearInterval(timer);

            let iteration = 0;

            timer = setInterval(function () {

                element.textContent = original
                    .split("")
                    .map(function (letter, index) {

                        if (letter === " " || index < iteration) {
                            return letter;
                        }

                        return characters[
                            Math.floor(Math.random() * characters.length)
                        ];

                    })
                    .join("");

                iteration += 0.8;

                if (iteration >= original.length) {
                    clearInterval(timer);
                    element.textContent = original;
                }

            }, 30);

        });

        element.addEventListener("mouseleave", function () {
            clearInterval(timer);
            element.textContent = original;
        });

    });


    // 04 - Access granted transition

    const links = document.querySelectorAll(".project-card");

    let opening = false;

    links.forEach(function (link) {

        link.addEventListener("click", function (e) {

            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
                return;
            }

            e.preventDefault();

            if (opening) return;

            opening = true;

            const destination = link.href;

            const access = document.createElement("div");

            access.id = "access-screen";

            access.textContent = "VERIFYING TARGET...";

            document.body.appendChild(access);

            setTimeout(function () {

                access.textContent = "[ ACCESS GRANTED ]";

            }, 300);

            setTimeout(function () {

                window.location.href = destination;

            }, 800);

        });

    });

    window.addEventListener("pageshow", function (e) {
        if (e.persisted) {
            document.getElementById("access-screen")?.remove();
            opening = false;
        }
    });


    // 05 - FOO digital rain

    const rain = document.createElement("canvas");

    rain.id = "digital-rain";

    document.body.appendChild(rain);

    const ctx = rain.getContext("2d");

    const fontSize = 16;

    let drops = [];

    function resizeRain() {

        rain.width = window.innerWidth;
        rain.height = window.innerHeight;

        drops = Array.from(
            { length: Math.ceil(rain.width / fontSize) },
            () => Math.random() * rain.height / fontSize
        );

    }

    resizeRain();

    window.addEventListener("resize", resizeRain);

    function drawRain() {

        ctx.fillStyle = "rgba(0, 0, 0, 0.12)";

        ctx.fillRect(0, 0, rain.width, rain.height);

        ctx.fillStyle = "#e5ed00";

        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {

            let letter = "FOO01"[
                Math.floor(Math.random() * 5)
            ];

            ctx.fillText(
                letter,
                i * fontSize,
                drops[i] * fontSize
            );

            if (
                drops[i] * fontSize > rain.height &&
                Math.random() > 0.975
            ) {
                drops[i] = 0;
            }

            drops[i] += 0.5;
        }
    }

    setInterval(drawRain, 60);

});

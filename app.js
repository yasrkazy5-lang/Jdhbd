/*  ========================================
    Z7 Store — app.js
    ========================================
    المنطق الرئيسي للموقع
    يعتمد على البيانات من index.js
    ========================================  */

(function () {
    "use strict";

    // ===== انتظار تحميل الصفحة =====
    window.addEventListener("load", function () {
        setTimeout(function () {
            document.getElementById("loader").classList.add("done");
        }, 1800);

        initCanvas();
        renderServices();
        renderAccounts();
        renderTopups();
        renderReviews();
        renderDownloadButtons();
        renderSocialLinks();
        setupNav();
        setupMobileMenu();
        setupScrollTop();
        setupFilters();
        setupTopupOptions();
        setupCounters();
        setupReveal();
        setupYear();
    });

    // ===== الخلفية Canvas =====
    function initCanvas() {
        var canvas = document.getElementById("bgCanvas");
        var ctx = canvas.getContext("2d");
        var dots = [];
        var dotCount = 50;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize);

        for (var i = 0; i < dotCount; i++) {
            dots.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.5 + 0.5,
                dx: (Math.random() - 0.5) * 0.4,
                dy: (Math.random() - 0.5) * 0.4,
                o: Math.random() * 0.3 + 0.1
            });
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (var i = 0; i < dots.length; i++) {
                var d = dots[i];
                d.x += d.dx;
                d.y += d.dy;

                if (d.x < 0 || d.x > canvas.width) d.dx *= -1;
                if (d.y < 0 || d.y > canvas.height) d.dy *= -1;

                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(0, 200, 255, " + d.o + ")";
                ctx.fill();

                for (var j = i + 1; j < dots.length; j++) {
                    var d2 = dots[j];
                    var dist = Math.sqrt(Math.pow(d.x - d2.x, 2) + Math.pow(d.y - d2.y, 2));
                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.moveTo(d.x, d.y);
                        ctx.lineTo(d2.x, d2.y);
                        ctx.strokeStyle = "rgba(0, 200, 255, " + (0.04 * (1 - dist / 150)) + ")";
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(draw);
        }
        draw();
    }

    // ===== رندر الخدمات =====
    function renderServices() {
        var grid = document.getElementById("servicesGrid");
        if (!grid) return;
        var html = "";
        Z7_CONFIG.services.forEach(function (s, i) {
            html += '<div class="svc-card reveal" style="transition-delay:' + (i * 0.08) + 's">';
            html += '  <div class="svc-icon"><i class="' + s.icon + '"></i></div>';
            html += "  <h3>" + s.title + "</h3>";
            html += "  <p>" + s.desc + "</p>";
            html += "</div>";
        });
        grid.innerHTML = html;
    }

    // ===== رندر الحسابات =====
    function renderAccounts(filter) {
        var grid = document.getElementById("accountsGrid");
        if (!grid) return;

        var items = Z7_CONFIG.accounts;
        if (filter && filter !== "all") {
            items = items.filter(function (a) {
                return a.category === filter;
            });
        }

        var html = "";
        items.forEach(function (a, i) {
            html += '<div class="acc-card reveal" data-cat="' + a.category + '" style="transition-delay:' + (i * 0.06) + 's">';
            html += '  <div class="acc-thumb" style="background:' + a.bg + '">';
            html += "    <span>" + a.emoji + "</span>";
            html += '    <span class="acc-tag ' + a.tag + '">' + a.tagText + "</span>";
            html += "  </div>";
            html += '  <div class="acc-body">';
            html += "    <h3>" + a.game + "</h3>";
            html += "    <p>" + a.desc + "</p>";
            html += '    <div class="acc-footer">';
            html += '      <div class="acc-price">';
            html += '        <span class="price-now">$' + a.price + "</span>";
            html += '        <span class="price-old">$' + a.oldPrice + "</span>";
            html += "      </div>";
            html += '      <button class="btn-sm btn-buy">شراء</button>';
            html += "    </div>";
            html += "  </div>";
            html += "</div>";
        });
        grid.innerHTML = html;

        // اعادة ربط الانيميشن
        setTimeout(function () {
            grid.querySelectorAll(".reveal").forEach(function (el) {
                el.classList.add("shown");
            });
        }, 50);

        // ربط ازرار الشراء
        grid.querySelectorAll(".btn-buy").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var self = this;
                self.textContent = "✓ تمت الإضافة";
                self.style.background = "linear-gradient(135deg, #1b5e20, #2e7d32)";
                setTimeout(function () {
                    self.textContent = "شراء";
                    self.style.background = "";
                }, 2000);
            });
        });
    }

    // ===== رندر الشحن =====
    function renderTopups() {
        var grid = document.getElementById("topupGrid");
        if (!grid) return;
        var html = "";
        Z7_CONFIG.topups.forEach(function (t, i) {
            html += '<div class="topup-card reveal" style="transition-delay:' + (i * 0.08) + 's">';
            html += '  <div class="topup-emoji">' + t.emoji + "</div>";
            html += "  <h3>" + t.game + "</h3>";
            html += "  <p>" + t.desc + "</p>";
            html += '  <div class="topup-opts">';
            t.options.forEach(function (opt) {
                html += '    <span class="topup-opt">' + opt + "</span>";
            });
            html += "  </div>";
            html += "</div>";
        });
        grid.innerHTML = html;
    }

    // ===== رندر الآراء =====
    function renderReviews() {
        var grid = document.getElementById("reviewsGrid");
        if (!grid) return;
        var html = "";
        Z7_CONFIG.reviews.forEach(function (r, i) {
            var starsHtml = "";
            var full = Math.floor(r.stars);
            var half = r.stars % 1 !== 0;
            for (var s = 0; s < full; s++) {
                starsHtml += '<i class="fas fa-star"></i>';
            }
            if (half) starsHtml += '<i class="fas fa-star-half-alt"></i>';

            html += '<div class="review-card reveal" style="transition-delay:' + (i * 0.1) + 's">';
            html += '  <div class="review-stars">' + starsHtml + "</div>";
            html += '  <p class="review-text">"' + r.text + '"</p>';
            html += '  <div class="review-author">';
            html += '    <div class="review-avatar" style="background:' + r.color + '">' + r.avatar + "</div>";
            html += "    <div>";
            html += '      <div class="review-name">' + r.name + "</div>";
            html += '      <div class="review-role">' + r.role + "</div>";
            html += "    </div>";
            html += "  </div>";
            html += "</div>";
        });
        grid.innerHTML = html;
    }

    // ===== رندر أزرار التحميل =====
    function renderDownloadButtons() {
        var container = document.getElementById("appButtons");
        if (!container) return;

        var links = Z7_CONFIG.downloadLinks;
        var html = "";

        for (var key in links) {
            if (links.hasOwnProperty(key)) {
                var l = links[key];
                html += '<a href="' + l.url + '" target="_blank" rel="noopener" class="dl-btn ' + l.class + '">';
                html += '  <i class="' + l.icon + '"></i>';
                html += "  <div><small>حمّل من</small>" + l.label + "</div>";
                html += "</a>";
            }
        }
        container.innerHTML = html;
    }

    // ===== رندر روابط السوشال =====
    function renderSocialLinks() {
        var social = Z7_CONFIG.socialLinks;

        // Footer social
        var footerSocial = document.getElementById("footerSocial");
        if (footerSocial) {
            var icons = {
                twitter: "fab fa-twitter",
                instagram: "fab fa-instagram",
                discord: "fab fa-discord",
                telegram: "fab fa-telegram-plane",
                youtube: "fab fa-youtube",
                tiktok: "fab fa-tiktok"
            };
            var html = "";
            for (var key in icons) {
                if (social[key]) {
                    html += '<a href="' + social[key] + '" target="_blank" rel="noopener"><i class="' + icons[key] + '"></i></a>';
                }
            }
            footerSocial.innerHTML = html;
        }

        // CTA social icons
        var mapping = {
            socialTelegram: social.telegram,
            socialDiscord: social.discord,
            socialInstagram: social.instagram,
            socialTwitter: social.twitter,
            socialTiktok: social.tiktok
        };
        for (var id in mapping) {
            var el = document.getElementById(id);
            if (el && mapping[id]) {
                el.href = mapping[id];
                el.target = "_blank";
                el.rel = "noopener";
            }
        }

        // WhatsApp button
        var waBtn = document.getElementById("btnWhatsapp");
        if (waBtn && social.whatsapp) {
            waBtn.href = social.whatsapp;
            waBtn.target = "_blank";
            waBtn.rel = "noopener";
        }
    }

    // ===== الهيدر =====
    function setupNav() {
        var header = document.getElementById("header");
        window.addEventListener("scroll", function () {
            if (window.scrollY > 60) {
                header.classList.add("solid");
            } else {
                header.classList.remove("solid");
            }
        });

        // Active link on scroll
        var sections = document.querySelectorAll("section[id]");
        window.addEventListener("scroll", function () {
            var scrollY = window.scrollY + 120;
            sections.forEach(function (sec) {
                var top = sec.offsetTop;
                var h = sec.offsetHeight;
                var id = sec.getAttribute("id");
                var link = document.querySelector('.nav-link[data-section="' + id + '"]');
                if (link) {
                    if (scrollY >= top && scrollY < top + h) {
                        document.querySelectorAll(".nav-link").forEach(function (l) {
                            l.classList.remove("active");
                        });
                        link.classList.add("active");
                    }
                }
            });
        });
    }

    // ===== الموبايل ميني =====
    function setupMobileMenu() {
        var btn = document.getElementById("menuBtn");
        var menu = document.getElementById("mobileMenu");

        btn.addEventListener("click", function () {
            btn.classList.toggle("open");
            menu.classList.toggle("open");
            document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
        });

        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                btn.classList.remove("open");
                menu.classList.remove("open");
                document.body.style.overflow = "";
            });
        });
    }

    // ===== زر الصعود =====
    function setupScrollTop() {
        var btn = document.getElementById("toTop");
        window.addEventListener("scroll", function () {
            if (window.scrollY > 500) {
                btn.classList.add("show");
            } else {
                btn.classList.remove("show");
            }
        });
        btn.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ===== الفلاتر =====
    function setupFilters() {
        var btns = document.querySelectorAll(".filter-btn");
        btns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                btns.forEach(function (b) { b.classList.remove("active"); });
                this.classList.add("active");
                renderAccounts(this.getAttribute("data-filter"));
            });
        });
    }

    // ===== خيارات الشحن =====
    function setupTopupOptions() {
        document.addEventListener("click", function (e) {
            if (e.target.classList.contains("topup-opt")) {
                var parent = e.target.closest(".topup-opts");
                if (parent) {
                    parent.querySelectorAll(".topup-opt").forEach(function (o) {
                        o.classList.remove("selected");
                    });
                }
                e.target.classList.add("selected");
            }
        });
    }

    // ===== العدادات =====
    function setupCounters() {
        var counters = document.querySelectorAll(".stat-num");
        var started = false;

        function animateCounters() {
            counters.forEach(function (el) {
                var target = parseInt(el.getAttribute("data-target"));
                var duration = 2000;
                var step = target / (duration / 16);
                var current = 0;

                function update() {
                    current += step;
                    if (current >= target) {
                        el.textContent = target.toLocaleString();
                        return;
                    }
                    el.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(update);
                }
                update();
            });
        }

        var statsBar = document.querySelector(".stats-bar");
        if (statsBar) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting && !started) {
                        started = true;
                        animateCounters();
                    }
                });
            }, { threshold: 0.5 });
            observer.observe(statsBar);
        }
    }

    // ===== Scroll Reveal =====
    function setupReveal() {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("shown");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.08,
            rootMargin: "0px 0px -40px 0px"
        });

        document.querySelectorAll(".reveal").forEach(function (el) {
            observer.observe(el);
        });
    }

    // ===== السنة الحالية =====
    function setupYear() {
        var el = document.getElementById("currentYear");
        if (el) el.textContent = new Date().getFullYear();
    }

})();
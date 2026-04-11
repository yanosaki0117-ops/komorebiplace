console.log("main.js loaded");
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOMContentLoaded");

    const hamburger = document.getElementById("hamburger");
    const nav = document.querySelector(".header-nav");

    console.log(hamburger);
    console.log(nav);

    hamburger.addEventListener("click", () => {
        console.log("clicked");
        hamburger.classList.toggle("active");
        nav.classList.toggle("active");
    });

    const navLinks = document.querySelectorAll(".nav-list a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            nav.classList.remove("active");
        });
    });
});

// カードの部分
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".rotateY");

    function showCardsOnScroll() {
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();

            if (rect.top < window.innerHeight - 100) {
                card.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", showCardsOnScroll);

    /* 読み込み時にも判定 */
    showCardsOnScroll();
});

// 緑のライン
window.addEventListener("scroll", () => {
    const flowBody = document.querySelector(".flow-body");

    if (!flowBody) return;

    const rect = flowBody.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
        flowBody.classList.add("active");
    }
});

// 画像の動き
document.addEventListener("DOMContentLoaded", () => {
    const targets = document.querySelectorAll(".fly-left, .fly-right");

    function showOnScroll() {
        targets.forEach(el => {
            const rect = el.getBoundingClientRect();

            if (rect.top < window.innerHeight - 100) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", showOnScroll);
    showOnScroll();
});

// アコーディオン
$(function () {
    $('.rules-title').on('click', function () {
        const box = $(this).next('.box');

        if ($(this).hasClass('close')) {
            $(this).removeClass('close');
            box.slideUp(500);
        } else {
            $('.rules-title').removeClass('close');
            $('.box').slideUp(500);

            $(this).addClass('close');
            box.slideDown(500);
        }
    });
});

// 星キラキラ
particlesJS("particles-js", {
	"particles":{
		"number":{
			"value":346,//この数値を変更すると星の数が増減できる
			"density":{
				"enable":true,
				"value_area":800
			}
		},
		"color":{
			"value":"#FFCE53"
		},
		"shape":{
			"type":"circle",//形状はcircleを指定
			"stroke":{
				"width":0
			},
			},
		"opacity":{
			"value":1,//シェイプの透明度
			"random":true,//シェイプの透明度をランダムにする
			"anim":{
				"enable":true,//シェイプの透明度をアニメーションさせる
				"speed":3,//シェイプの透明度をアニメーションさせる
				"opacity_min":0,//透明度の最小値０
				"sync":false//全てを同時にアニメーションさせない
			}
		},
		"size":{
			"value":3,
			"random":true,
			"anim":{
				"enable":false,
				"speed":4,
				"size_min":0.3,
				"sync":false
			}
		},
		"line_linked":{
			"enable":false,
		},
		"move":{
			"enable":true,
			"speed":120,//この数値を小さくするとゆっくりな動きになる
		"direction":"none",//方向指定なし
		"random":true,//動きはランダムに
		"straight":true,//動きをとどめる
			"out_mode":"out",
			"bounce":false,
			"attract":{
				"enable":false,
				"rotateX":600,
				"rotateY":600
			}
		}
	},
	"interactivity":{
		"detect_on":"canvas",
		"events":{
			"onhover":{
				"enable":false,
			},
			"onclick":{
				"enable":false,
			},
			"resize":true
		}
	},
	"retina_detect":true
});

// ふわっと表示
document.addEventListener("DOMContentLoaded", () => {
    const fadeEls = document.querySelectorAll(".fadeUp");

    function fadeUpOnScroll() {
        fadeEls.forEach(el => {
            const rect = el.getBoundingClientRect();

            if (rect.top < window.innerHeight - 100) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", fadeUpOnScroll);

    // 初回チェック
    fadeUpOnScroll();
});

// レスポンシブした時のカード
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector(".community-grid");
    const prevBtn = document.querySelector(".community-arrow-prev");
    const nextBtn = document.querySelector(".community-arrow-next");

    if (!grid || !prevBtn || !nextBtn) return;

    function getScrollAmount() {
        const card = grid.querySelector(".rotateY");
        if (!card) return 0;

        const gap = 16; // CSSのgapと合わせる
        return card.offsetWidth + gap;
    }

    prevBtn.addEventListener("click", () => {
        grid.scrollBy({
        left: -getScrollAmount(),
        behavior: "smooth"
        });
    });

    nextBtn.addEventListener("click", () => {
        grid.scrollBy({
        left: getScrollAmount(),
        behavior: "smooth"
        });
    });
});
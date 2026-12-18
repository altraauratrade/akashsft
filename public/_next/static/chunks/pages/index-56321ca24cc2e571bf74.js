_N_E = (window.webpackJsonp_N_E = window.webpackJsonp_N_E || []).push([[29], {
    RNiq: function(e, s, t) {
        "use strict";
        t.r(s),
        t.d(s, "default", (function() {
            return d
        }
        ));
        var c = t("nKUr")
          , i = t("ovf6")
          , r = t("g4pe")
          , l = t.n(r)
          , a = t("q1tI")
          , n = t("iW14");
        function d() {
            var e = Object(a.useState)(!1)
              , s = e[0]
              , t = e[1]
              , r = {
                title: "Akashx | Home",
                description: "Akashx is an educational platform that provides cutting-edge tools for our community to master digital currencies.",
                image: "https://mdc-assets.s3.us-east-2.amazonaws.com/akashx.png",
                siteName: "Akashx"
            };
            return Object(a.useEffect)((function() {
                document.getElementById("menu-toggle").addEventListener("click", (function() {
                    var e = document.getElementById("mobile-menu");
                    (null === e || void 0 === e ? void 0 : e.classList.contains("hidden")) ? (null === e || void 0 === e || e.classList.remove("hidden"),
                    null === e || void 0 === e || e.classList.add("flex")) : (null === e || void 0 === e || e.classList.add("hidden"),
                    null === e || void 0 === e || e.classList.remove("flex"))
                }
                ))
            }
            ), []),
            Object(a.useEffect)((function() {
                window.Swiper && (new window.Swiper(".v3_tradingSlider",{
                    slidesPerView: 1,
                    speed: 2e3,
                    spaceBetween: 20,
                    centeredSlides: !1,
                    slidesPerGroup: 1,
                    loop: !0,
                    loopAdditionalSlides: 2,
                    watchSlidesProgress: !0,
                    watchSlidesVisibility: !0,
                    autoplay: {
                        delay: 3e3,
                        disableOnInteraction: !1
                    },
                    breakpoints: {
                        0: {
                            slidesPerView: 1
                        },
                        450: {
                            slidesPerView: 1,
                            spaceBetween: 20
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 20
                        },
                        1024: {
                            slidesPerView: 4
                        },
                        1440: {
                            slidesPerView: 5,
                            spaceBetween: 30
                        },
                        1537: {
                            slidesPerView: 6,
                            spaceBetween: 30
                        }
                    }
                }),
                new window.Swiper(".v3_scannersSlider",{
                    slidesPerView: 1,
                    speed: 2e3,
                    spaceBetween: 20,
                    centeredSlides: !1,
                    slidesPerGroup: 1,
                    loop: !0,
                    loopAdditionalSlides: 2,
                    watchSlidesProgress: !0,
                    watchSlidesVisibility: !0,
                    autoplay: {
                        delay: 3e3,
                        disableOnInteraction: !1
                    },
                    breakpoints: {
                        0: {
                            slidesPerView: 1
                        },
                        450: {
                            slidesPerView: 1,
                            spaceBetween: 20
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 20
                        },
                        1024: {
                            slidesPerView: 2.5
                        },
                        1440: {
                            slidesPerView: 2.5,
                            spaceBetween: 30
                        },
                        1537: {
                            slidesPerView: 2.5,
                            spaceBetween: 30
                        }
                    }
                }),
                new window.Swiper(".testimonial-swiper.rtl",{
                    spaceBetween: 30,
                    loop: !0,
                    speed: 5e3,
                    autoplay: {
                        delay: 0,
                        disableOnInteraction: !1
                    },
                    allowTouchMove: !1,
                    freeMode: !0,
                    freeModeMomentum: !1,
                    breakpoints: {
                        0: {
                            slidesPerView: 1
                        },
                        576: {
                            slidesPerView: 1.5
                        },
                        769: {
                            slidesPerView: 2.5
                        },
                        1910: {
                            slidesPerView: 3.5
                        }
                    }
                }),
                new window.Swiper(".testimonial-swiper.ltr",{
                    spaceBetween: 30,
                    loop: !0,
                    speed: 5e3,
                    autoplay: {
                        delay: 0,
                        disableOnInteraction: !1,
                        reverseDirection: !0
                    },
                    allowTouchMove: !1,
                    freeMode: !0,
                    freeModeMomentum: !1,
                    breakpoints: {
                        0: {
                            slidesPerView: 1
                        },
                        576: {
                            slidesPerView: 1.5
                        },
                        769: {
                            slidesPerView: 2.5
                        },
                        1910: {
                            slidesPerView: 3.5
                        }
                    }
                }))
            }
            ), []),
            Object(c.jsxs)(i.a, {
                pageTitle: "Home",
                children: [Object(c.jsxs)(l.a, {
                    children: [Object(c.jsx)("title", {
                        children: null === r || void 0 === r ? void 0 : r.title
                    }), Object(c.jsx)("meta", {
                        name: "author",
                        content: "Akashx"
                    }), Object(c.jsx)("meta", {
                        name: "keywords",
                        content: null === r || void 0 === r ? void 0 : r.title
                    }), Object(c.jsx)("meta", {
                        name: "description",
                        content: null === r || void 0 === r ? void 0 : r.description
                    }), Object(c.jsx)("meta", {
                        property: "og:title",
                        content: null === r || void 0 === r ? void 0 : r.title
                    }), Object(c.jsx)("meta", {
                        property: "og:description",
                        content: null === r || void 0 === r ? void 0 : r.description
                    }), Object(c.jsx)("meta", {
                        property: "og:image",
                        content: null === r || void 0 === r ? void 0 : r.image
                    }), Object(c.jsx)("meta", {
                        name: "twitter:card",
                        content: "summary_large_image"
                    }), Object(c.jsx)("meta", {
                        name: "twitter:creator",
                        content: null === r || void 0 === r ? void 0 : r.siteName
                    }), Object(c.jsx)("meta", {
                        name: "twitter:title",
                        content: null === r || void 0 === r ? void 0 : r.title
                    }), Object(c.jsx)("meta", {
                        name: "twitter:site",
                        content: "@Akashx"
                    }), Object(c.jsx)("meta", {
                        name: "twitter:image",
                        content: null === r || void 0 === r ? void 0 : r.image
                    }), Object(c.jsx)("meta", {
                        name: "twitter:description",
                        content: null === r || void 0 === r ? void 0 : r.description
                    })]
                }), Object(c.jsxs)("section", {
                    class: "v3_subpage-header v3_hero-section v3-lr-spacing",
                    children: [Object(c.jsxs)("video", {
                        autoPlay: !0,
                        muted: !0,
                        loop: !0,
                        children: [Object(c.jsx)("source", {
                            src: "/assets/video/banner.mp4",
                            type: "video/mp4"
                        }), "Your browser does not support the video tag."]
                    }), Object(c.jsxs)("div", {
                        class: "v3_subpage-header__content",
                        children: [Object(c.jsx)("div", {
                            class: "v3_section-title",
                            children: "Welcome to akashx"
                        }), Object(c.jsx)("h1", {
                            children: "Take Your Trading to the Next Level"
                        })]
                    }), Object(c.jsx)("div", {
                        class: "v3_hero-bottom-area",
                        children: Object(c.jsxs)("div", {
                            class: "v3_hero-bottom-text",
                            children: [Object(c.jsx)("p", {
                                children: "Step into the world of trading excellence and seize every opportunity with our advanced platform, expert guidance, and strategic insights for unrivaled financial success."
                            }), Object(c.jsx)("a", {
                                href: "javascript:void(0)",
                                class: "v3_btn v3_btn__secondary",
                                onClick: function() {
                                    return t(!0)
                                },
                                children: Object(c.jsxs)("span", {
                                    children: ["get started now", " ", Object(c.jsx)("img", {
                                        src: "/v3/images/icons/arrow-right.svg",
                                        alt: "arrow-right"
                                    })]
                                })
                            })]
                        })
                    })]
                }), Object(c.jsx)("section", {
                    class: "v3_tap-and-alert-section v3_pt-150 v3-lr-spacing bg-black",
                    id: "trade",
                    children: Object(c.jsxs)("div", {
                        class: "v3_container",
                        children: [Object(c.jsxs)("div", {
                            class: "v3_subpage-section-heading",
                            children: [Object(c.jsx)("div", {
                                class: "v3_section-title",
                                children: "Tap & Alerts"
                            }), Object(c.jsx)("h3", {
                                class: "v3_title",
                                children: "Effortless Trading with Exact Entry Control"
                            }), Object(c.jsx)("p", {
                                children: "Leverage our tap to trade and trade alerts technology to start winning in the markets. Perfect your trading skills with precise entries by tapping approve on your favorite trade setups."
                            })]
                        }), Object(c.jsxs)("div", {
                            class: "v3_grid v3_column-3 v3_pt-80",
                            children: [Object(c.jsxs)("div", {
                                class: "v3_grid-item",
                                children: [Object(c.jsx)("img", {
                                    src: "/v3/images/tap1.png",
                                    alt: ""
                                }), Object(c.jsxs)("div", {
                                    class: "v3_text-content",
                                    children: [Object(c.jsx)("h4", {
                                        children: "Trade Alerts"
                                    }), Object(c.jsx)("p", {
                                        children: "Maximize your trading with daily alerts from Akashx Educators. Get expert Forex, Crypto, Indices, and Commodities insights\u2014delivered to you."
                                    })]
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_grid-item",
                                children: [Object(c.jsxs)("div", {
                                    class: "v3_text-content",
                                    children: [Object(c.jsx)("h4", {
                                        children: "Live Chart"
                                    }), Object(c.jsx)("p", {
                                        children: "Stay updated with our real-time price chart displaying live market data for your trade alert symbols. Monitor price movements instantly to make timely and informed trading decisions."
                                    })]
                                }), Object(c.jsx)("img", {
                                    src: "/v3/images/tap2.png",
                                    alt: ""
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_grid-item",
                                children: [Object(c.jsx)("img", {
                                    src: "/v3/images/tap3.png",
                                    alt: ""
                                }), Object(c.jsxs)("div", {
                                    class: "v3_text-content",
                                    children: [Object(c.jsx)("h4", {
                                        children: "Trade Providers"
                                    }), Object(c.jsx)("p", {
                                        children: "Access expert trade setups from our professional providers to enhance your trading accuracy and success."
                                    })]
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_grid-item",
                                children: [Object(c.jsxs)("div", {
                                    class: "v3_text-content",
                                    children: [Object(c.jsx)("h4", {
                                        children: "Tap To Trade"
                                    }), Object(c.jsx)("p", {
                                        children: "Leverage tap-to-trade technology for precise entries and winning setups. Compatible with MetaTrader 4, 5, and TradeLocker."
                                    })]
                                }), Object(c.jsx)("img", {
                                    src: "/v3/images/tap4.png",
                                    alt: ""
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_grid-item",
                                children: [Object(c.jsx)("img", {
                                    src: "/v3/images/tap5.png",
                                    alt: ""
                                }), Object(c.jsxs)("div", {
                                    class: "v3_text-content",
                                    children: [Object(c.jsx)("h4", {
                                        children: "Trade History"
                                    }), Object(c.jsx)("p", {
                                        children: "Easily track and review all your past trades with our comprehensive trade history feature. Analyze performance, monitor patterns, and make data-driven decisions to improve your trading strategy."
                                    })]
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_grid-item",
                                children: [Object(c.jsxs)("div", {
                                    class: "v3_text-content",
                                    children: [Object(c.jsx)("h4", {
                                        children: "Follow Your Provider"
                                    }), Object(c.jsx)("p", {
                                        children: "Follow top trade providers to receive real-time signals and boost your trading performance."
                                    })]
                                }), Object(c.jsx)("img", {
                                    src: "/v3/images/tap6.png",
                                    alt: ""
                                })]
                            })]
                        }), Object(c.jsxs)("div", {
                            class: "v3_spray-feature-wrapper v3_pt-80",
                            children: [Object(c.jsxs)("div", {
                                class: "v3_single-spray-feature",
                                children: [Object(c.jsx)("img", {
                                    src: "/v3/images/icons/feature-1.svg",
                                    alt: ""
                                }), Object(c.jsx)("h4", {
                                    children: "Tap-to-Trade Technology"
                                }), Object(c.jsx)("p", {
                                    children: "Execute trades instantly with just a tap for faster market action."
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_single-spray-feature",
                                children: [Object(c.jsx)("img", {
                                    src: "/v3/images/icons/feature-2.svg",
                                    alt: ""
                                }), Object(c.jsx)("h4", {
                                    children: "Precise Entry Execution"
                                }), Object(c.jsx)("p", {
                                    children: "Approve trades quickly to ensure accurate and timely entries."
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_single-spray-feature",
                                children: [Object(c.jsx)("img", {
                                    src: "/v3/images/icons/feature-3.svg",
                                    alt: ""
                                }), Object(c.jsx)("h4", {
                                    children: "Real-Time Trade Alerts"
                                }), Object(c.jsx)("p", {
                                    children: "Receive immediate notifications on promising trade setups."
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_single-spray-feature",
                                children: [Object(c.jsx)("img", {
                                    src: "/v3/images/icons/feature-4.svg",
                                    alt: ""
                                }), Object(c.jsx)("h4", {
                                    children: "User-Friendly Interface"
                                }), Object(c.jsx)("p", {
                                    children: "Trade easily with an intuitive, beginner-friendly platform."
                                })]
                            })]
                        })]
                    })
                }), Object(c.jsxs)("div", {
                    class: "v3_global-wrapper bg-black",
                    children: [Object(c.jsx)("section", {
                        class: "v3_img-block v3_pt-150 v3-lr-spacing",
                        id: "live-sessions",
                        children: Object(c.jsx)("div", {
                            class: "v3_container",
                            children: Object(c.jsxs)("div", {
                                class: "v3_flex-center",
                                children: [Object(c.jsxs)("div", {
                                    class: "v3_left-content",
                                    children: [Object(c.jsx)("div", {
                                        class: "v3_section-title",
                                        children: "Live Sessions"
                                    }), Object(c.jsx)("h3", {
                                        children: "Daily Live Trading Sessions with Top Educators"
                                    }), Object(c.jsx)("p", {
                                        children: "Join daily live sessions with expert educators, get your questions answered, and learn proven strategies across Forex, Crypto, Indices, and Commodities \u2014 with replays and multilingual support."
                                    })]
                                }), Object(c.jsx)("div", {
                                    class: "v3_right-content v3_bg-transparent",
                                    children: Object(c.jsx)("img", {
                                        src: "/v3/images/video-image.png",
                                        alt: ""
                                    })
                                })]
                            })
                        })
                    }), Object(c.jsx)("section", {
                        class: "v3_scanners v3_pt-150 v3-pb-120 v3-lr-spacing",
                        id: "academy",
                        children: Object(c.jsxs)("div", {
                            class: "v3_container",
                            children: [Object(c.jsxs)("div", {
                                class: "v3_subpage-section-heading",
                                children: [Object(c.jsx)("div", {
                                    class: "v3_section-title",
                                    children: "Trading Academy"
                                }), Object(c.jsx)("h3", {
                                    class: "v3_title",
                                    children: "Learn Forex, Stocks, Crypto, and more with expert-led academy courses"
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_scanners__slider-wrap v3_pt-150 v3_bg-gradient",
                                children: [Object(c.jsx)("img", {
                                    class: "curve-bg",
                                    src: "/v3/images/scanner-bg.png",
                                    alt: ""
                                }), Object(c.jsx)("div", {
                                    class: "section-over-image",
                                    children: Object(c.jsx)("img", {
                                        src: "/v3/images/laptop-big.png",
                                        alt: ""
                                    })
                                }), Object(c.jsx)("div", {
                                    class: "v3_tradingSlider",
                                    children: Object(c.jsxs)("div", {
                                        class: "swiper-wrapper",
                                        children: [Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading1.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/luxury-yellow.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "forex"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading2.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/icon-gold.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "crypto"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading3.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/luxury-yellow.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "future"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading4.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/icon-gold.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "indices"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading5.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/luxury-yellow.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "gold"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading1.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/luxury-yellow.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "forex"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading2.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/icon-gold.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "crypto"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading3.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/luxury-yellow.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "future"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading4.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/icon-gold.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "indices"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading5.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/luxury-yellow.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "gold"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading2.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/icon-gold.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "crypto"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading3.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/luxury-yellow.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "future"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading4.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/icon-gold.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "indices"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/trading5.png",
                                                    alt: ""
                                                }), Object(c.jsx)("img", {
                                                    class: "v3_trade-icon",
                                                    src: "/v3/images/icons/luxury-yellow.svg",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "gold"
                                                }), Object(c.jsx)("p", {
                                                    children: "Total 135 Courses"
                                                })]
                                            })
                                        })]
                                    })
                                })]
                            })]
                        })
                    }), Object(c.jsx)("section", {
                        class: "v3_scanners v3_pt-150 v3-lr-spacing",
                        id: "tools",
                        children: Object(c.jsxs)("div", {
                            class: "v3_container",
                            children: [Object(c.jsxs)("div", {
                                class: "v3_subpage-section-heading",
                                children: [Object(c.jsx)("div", {
                                    class: "v3_section-title",
                                    children: "Scanners"
                                }), Object(c.jsx)("h3", {
                                    class: "v3_title",
                                    children: "Access powerful scanners and tools to spot top trading opportunities in real time."
                                })]
                            }), Object(c.jsx)("div", {
                                class: "v3_scanners__slider-wrap v3_pt-80",
                                children: Object(c.jsx)("div", {
                                    class: "v3_scannersSlider",
                                    children: Object(c.jsxs)("div", {
                                        class: "swiper-wrapper",
                                        children: [Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/scanners/02_go.png",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "Go"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/scanners/03_blitz.png",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "Blitz"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/scanners/04_breakout_momentum.png",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "Breakout Momentum"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/scanners/05_pivot_reversal.png",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "Pivot Reversal"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/scanners/06_smart_cash.png",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "Smart Cash"
                                                })]
                                            })
                                        }), Object(c.jsx)("div", {
                                            class: "swiper-slide",
                                            children: Object(c.jsxs)("div", {
                                                class: "v3_slide-card",
                                                children: [Object(c.jsx)("img", {
                                                    class: "v3_slide-card-bg",
                                                    src: "/v3/images/scanners/01_elite_sniper.png",
                                                    alt: ""
                                                }), Object(c.jsx)("h5", {
                                                    children: "Elite Sniper"
                                                })]
                                            })
                                        })]
                                    })
                                })
                            })]
                        })
                    }), Object(c.jsxs)("section", {
                        class: "v3_scanners v3_pt-150",
                        children: [Object(c.jsxs)("div", {
                            class: "v3_subpage-section-heading v3-lr-spacing",
                            children: [Object(c.jsx)("div", {
                                class: "v3_section-title",
                                children: "Testimonials"
                            }), Object(c.jsx)("h3", {
                                class: "v3_title",
                                children: "What Our Customers Say"
                            })]
                        }), Object(c.jsxs)("div", {
                            class: "v3_testimonials__slider-wrap v3_pt-80",
                            children: [Object(c.jsx)("div", {
                                class: "swiper testimonial-swiper rtl",
                                children: Object(c.jsxs)("div", {
                                    class: "swiper-wrapper",
                                    children: [Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cAkashx trade alerts are super accurate and fast. They\u2019ve helped me catch high-quality setups with confidence. I finally feel like I\u2019m trading with an edge.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Carlos M"
                                                })
                                            })]
                                        })
                                    }), Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cTap to Trade makes executing trades ridiculously easy. Just one tap and I\u2019m in\u2014no more fumbling with brokers. It saves me time and keeps me from missing entries.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Sarah T"
                                                })
                                            })]
                                        })
                                    }), Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cThe Academy lessons are clear, structured, and powerful. Even as a beginner, I was able to follow and apply concepts. It\u2019s the education I wish I had when I started.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "James R"
                                                })
                                            })]
                                        })
                                    }), Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cLive sessions give me real-time insights I can act on. The educators break down market moves as they happen. It\u2019s like having a trading mentor right in my pocket.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Melissa G"
                                                })
                                            })]
                                        })
                                    })]
                                })
                            }), Object(c.jsx)("div", {
                                class: "swiper testimonial-swiper ltr v3_pt-30",
                                children: Object(c.jsxs)("div", {
                                    class: "swiper-wrapper",
                                    children: [Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cThe trade alerts have changed the way I trade completely. I\u2019m no longer guessing\u2014I\u2019m reacting to smart signals. My results have been more consistent ever since.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Ali K"
                                                })
                                            })]
                                        })
                                    }), Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cTap to Trade is by far my favorite feature. Instant execution with no delay or hassle. It\u2019s smooth, fast, and works perfectly every time.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Denise B"
                                                })
                                            })]
                                        })
                                    }), Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cAkashx Academy gave me the foundation I needed. I\u2019ve gone from beginner to confident trader in weeks. It\u2019s practical, not just theory.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Aaron C"
                                                })
                                            })]
                                        })
                                    }), Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cI never miss a learning opportunity with live sessions. They\u2019re interactive, engaging, and full of value. I look forward to them every week.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Natalie F"
                                                })
                                            })]
                                        })
                                    }), Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cThe alerts come in right when I need them most. It\u2019s like having a professional trader guide me daily. Simple, accurate, and incredibly helpful.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Victor D"
                                                })
                                            })]
                                        })
                                    }), Object(c.jsx)("div", {
                                        class: "swiper-slide",
                                        children: Object(c.jsxs)("div", {
                                            class: "v3_testimonial-card",
                                            children: [Object(c.jsx)("p", {
                                                children: "\u201cEverything I need is right here on Akashx. Signals, training, and execution all in one platform. It\u2019s built to help traders succeed.\u201d"
                                            }), Object(c.jsx)("div", {
                                                class: "v3_profile-wrap",
                                                children: Object(c.jsx)("h5", {
                                                    children: "Emily S"
                                                })
                                            })]
                                        })
                                    })]
                                })
                            })]
                        })]
                    }), Object(c.jsx)("section", {
                        class: "v3_company-movement v3_pt-150 v3-lr-spacing",
                        children: Object(c.jsxs)("div", {
                            class: "v3_container",
                            children: [Object(c.jsxs)("div", {
                                class: "v3_subpage-section-heading",
                                children: [Object(c.jsx)("div", {
                                    class: "v3_section-title",
                                    children: "Mobile App"
                                }), Object(c.jsx)("h3", {
                                    class: "v3_title",
                                    children: "Stay connected with the Mobile App."
                                })]
                            }), Object(c.jsxs)("div", {
                                class: "v3_movement-wrapper v3_pt-80 v3_pb-80",
                                children: [Object(c.jsx)("div", {
                                    class: "v3_movement-content",
                                    children: Object(c.jsx)("img", {
                                        src: "/v3/images/phone.png",
                                        alt: ""
                                    })
                                }), Object(c.jsxs)("div", {
                                    class: "v3_movement-facts",
                                    children: [Object(c.jsxs)("div", {
                                        class: "v3_single-fact",
                                        children: [Object(c.jsx)("img", {
                                            src: "/v3/images/icons/easy-use.svg",
                                            alt: ""
                                        }), Object(c.jsxs)("div", {
                                            class: "v3_fact-text",
                                            children: [Object(c.jsx)("h4", {
                                                children: "Easy to Use"
                                            }), Object(c.jsx)("p", {
                                                children: "Navigate the app effortlessly with a clean, intuitive interface."
                                            })]
                                        })]
                                    }), Object(c.jsxs)("div", {
                                        class: "v3_single-fact",
                                        children: [Object(c.jsx)("img", {
                                            src: "/v3/images/icons/full-access.svg",
                                            alt: ""
                                        }), Object(c.jsxs)("div", {
                                            class: "v3_fact-text",
                                            children: [Object(c.jsx)("h4", {
                                                children: "Full Platform Access"
                                            }), Object(c.jsx)("p", {
                                                children: "Enjoy all tools and features right from your mobile app."
                                            })]
                                        })]
                                    }), Object(c.jsxs)("div", {
                                        class: "v3_single-fact",
                                        children: [Object(c.jsx)("img", {
                                            src: "/v3/images/icons/quick-access.svg",
                                            alt: ""
                                        }), Object(c.jsxs)("div", {
                                            class: "v3_fact-text",
                                            children: [Object(c.jsx)("h4", {
                                                children: "Quick Access"
                                            }), Object(c.jsx)("p", {
                                                children: "Log in instantly and manage your trades anytime, anywhere."
                                            })]
                                        })]
                                    }), Object(c.jsxs)("div", {
                                        class: "v3_single-fact",
                                        children: [Object(c.jsx)("img", {
                                            src: "/v3/images/icons/real-time.svg",
                                            alt: ""
                                        }), Object(c.jsxs)("div", {
                                            class: "v3_fact-text",
                                            children: [Object(c.jsx)("h4", {
                                                children: "Real Time Notifications"
                                            }), Object(c.jsx)("p", {
                                                children: "Get instant alerts on new tap to trade and trade alerts"
                                            })]
                                        })]
                                    }), Object(c.jsxs)("div", {
                                        class: "app-download",
                                        children: [Object(c.jsx)("a", {
                                            href: "https://play.google.com/store/apps/details?id=com.mlmprotec.akashxv3",
                                            target: "_blank",
                                            children: Object(c.jsx)("img", {
                                                src: "/v3/images/google-play.png",
                                                alt: ""
                                            })
                                        }), Object(c.jsx)("a", {
                                            href: "https://apps.apple.com/us/app/akashx/id1662500018",
                                            target: "_blank",
                                            children: Object(c.jsx)("img", {
                                                src: "/v3/images/app-store.png",
                                                alt: ""
                                            })
                                        })]
                                    })]
                                })]
                            })]
                        })
                    })]
                }), Object(c.jsx)(n.a, {
                    isOpen: s,
                    onClose: function() {
                        return t(!1)
                    }
                })]
            })
        }
    },
    ovf6: function(e, s, t) {
        "use strict";
        t.d(s, "a", (function() {
            return x
        }
        ));
        var c = t("nKUr")
          , i = t("q1tI")
          , r = t("/MKj")
          , l = t("TeRw")
          , a = t("20a2")
          , n = t("g4pe")
          , d = t.n(n)
          , j = t("MXb5")
          , o = t.n(j)
          , v = t("SMlj")
          , h = t("gPg4")
          , b = t("7RK/")
          , p = t("RkFI");
        function x(e) {
            var s = e.children
              , t = e.pageTitle
              , n = e.page
              , j = Object(r.b)()
              , x = (Object(a.useRouter)().query,
            Object(r.c)((function(e) {
                return e.auth.user
            }
            )))
              , g = Object(r.c)((function(e) {
                return e.checkout.orderError
            }
            ))
              , O = (Object(r.c)((function(e) {
                return e.mlm.referer
            }
            )),
            Object(i.useState)(!1))
              , m = O[0]
              , u = O[1];
            return Object(i.useEffect)((function() {
                var e = Object(v.b)();
                e && j({
                    type: "auth.SET_LOGGED_IN",
                    payload: {
                        user: e
                    }
                })
            }
            ), [n]),
            Object(i.useEffect)((function() {
                g && (l.a.warning({
                    message: g
                }),
                j({
                    type: "CLEAR_ORDER_ERROR"
                }))
            }
            ), [g]),
            Object(i.useEffect)((function() {
                if (x && Object(v.b)()) {
                    var e = document.querySelector("html");
                    e && (1 * x.type === 1 ? null === e || void 0 === e || e.classList.add("authed-layout") : (null === e || void 0 === e || e.classList.add("authed-layout"),
                    null === e || void 0 === e || e.classList.add("customer")))
                }
            }
            ), [x]),
            Object(i.useEffect)((function() {
                var e = null;
                try {
                    e = JSON.parse(localStorage.getItem("mdcCart"))
                } catch (s) {}
                e && j({
                    type: "SET_SAVED_STORAGE",
                    payload: e
                })
            }
            ), []),
            Object(i.useEffect)((function() {
                j({
                    type: "auth.RELOAD"
                })
            }
            ), []),
            Object(c.jsxs)(c.Fragment, {
                children: [Object(c.jsxs)(d.a, {
                    children: [Object(c.jsx)("title", {
                        children: "Akashx"
                    }), Object(c.jsx)("meta", {
                        charset: "utf-8"
                    }), Object(c.jsx)("meta", {
                        "http-equiv": "X-UA-Compatible",
                        content: "IE=edge"
                    }), Object(c.jsx)("meta", {
                        name: "viewport",
                        content: "width=device-width, initial-scale=1"
                    }), Object(c.jsx)("script", {
                        src: "https://cdn.tailwindcss.com"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
                    }), Object(c.jsx)("link", {
                        rel: "shortcut icon",
                        type: "image/x-icon",
                        href: "/favicon.png"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/css/owl.carousel.min.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/css/aos.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/css/bootstrap.min.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/css/style.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/css/checkout.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/fonts/stylesheet.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/assets/css/global.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/assets/dist/output.css"
                    }), Object(c.jsx)("script", {
                        src: "https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"
                    }), Object(c.jsx)("script", {
                        src: "/js/owl.carousel.js"
                    }), Object(c.jsx)("script", {
                        src: "/js/aos.js"
                    }), Object(c.jsx)("script", {
                        src: "/js/bootstrap.min.js"
                    }), Object(c.jsx)("script", {
                        src: "/assets/js/global.js"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/v3/css/common.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/v3/css/style.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "/v3/css/custom.css"
                    }), Object(c.jsx)("link", {
                        rel: "stylesheet",
                        href: "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"
                    }), Object(c.jsx)("script", {
                        src: "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js",
                        strategy: "beforeInteractive"
                    })]
                }), Object(c.jsx)("body", {
                    style: {
                        overflow: "visible"
                    },
                    children: Object(c.jsxs)("div", {
                        className: "".concat(t ? t.replace(/ /g, "") : "", " ").concat(x ? "authed-user" : "unauther-user"),
                        children: [Object(c.jsx)(b.a, {
                            modalOpen: m,
                            setModalOpen: u
                        }), Object(c.jsx)(p.a, {}), Object(c.jsx)(o.a, {
                            smooth: !0,
                            style: {
                                borderRadius: "50%",
                                padding: 10,
                                backgroundColor: "#E3B339 ",
                                bottom: 70
                            },
                            width: "20px",
                            height: "20px",
                            color: "#ffffff"
                        }), s, Object(c.jsx)(h.a, {})]
                    })
                })]
            })
        }
    },
    vlRD: function(e, s, t) {
        (window.__NEXT_P = window.__NEXT_P || []).push(["/", function() {
            return t("RNiq")
        }
        ])
    }
}, [["vlRD", 1, 2, 9, 7, 6, 11, 12, 10, 0, 3, 4, 5, 8]]]);

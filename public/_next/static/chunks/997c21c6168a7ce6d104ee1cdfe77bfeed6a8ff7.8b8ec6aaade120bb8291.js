(window.webpackJsonp_N_E = window.webpackJsonp_N_E || []).push([[5], {
    "3leU": function(e, t, n) {
        "use strict";
        var r = n("q1tI")
          , o = n.n(r)
          , i = n("hMnm");
        function a(e, t) {
            return (a = Object.setPrototypeOf || function(e, t) {
                return e.__proto__ = t,
                e
            }
            )(e, t)
        }
        var u = {
            play: "onPlay",
            pause: "onPause",
            ended: "onEnd",
            timeupdate: "onTimeUpdate",
            progress: "onProgress",
            seeked: "onSeeked",
            texttrackchange: "onTextTrackChange",
            cuechange: "onCueChange",
            cuepoint: "onCuePoint",
            volumechange: "onVolumeChange",
            playbackratechange: "onPlaybackRateChange",
            error: "onError",
            loaded: "onLoaded"
        }
          , c = function(e) {
            var t, n;
            function r(t) {
                var n;
                return (n = e.call(this, t) || this).refContainer = n.refContainer.bind(function(e) {
                    if (void 0 === e)
                        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(n)),
                n
            }
            n = e,
            (t = r).prototype = Object.create(n.prototype),
            t.prototype.constructor = t,
            a(t, n);
            var c = r.prototype;
            return c.componentDidMount = function() {
                this.createPlayer()
            }
            ,
            c.componentDidUpdate = function(e) {
                var t = this
                  , n = Object.keys(this.props).filter((function(n) {
                    return t.props[n] !== e[n]
                }
                ));
                this.updateProps(n)
            }
            ,
            c.componentWillUnmount = function() {
                this.player.destroy()
            }
            ,
            c.getInitialOptions = function() {
                return {
                    id: this.props.video,
                    width: this.props.width,
                    height: this.props.height,
                    autopause: this.props.autopause,
                    autoplay: this.props.autoplay,
                    byline: this.props.showByline,
                    color: this.props.color,
                    controls: this.props.controls,
                    loop: this.props.loop,
                    portrait: this.props.showPortrait,
                    title: this.props.showTitle,
                    muted: this.props.muted,
                    background: this.props.background,
                    responsive: this.props.responsive,
                    dnt: this.props.dnt,
                    speed: this.props.speed
                }
            }
            ,
            c.updateProps = function(e) {
                var t = this
                  , n = this.player;
                e.forEach((function(e) {
                    var r = t.props[e];
                    switch (e) {
                    case "autopause":
                        n.setAutopause(r);
                        break;
                    case "color":
                        n.setColor(r);
                        break;
                    case "loop":
                        n.setLoop(r);
                        break;
                    case "volume":
                        n.setVolume(r);
                        break;
                    case "paused":
                        n.getPaused().then((function(e) {
                            return r && !e ? n.pause() : !r && e ? n.play() : null
                        }
                        ));
                        break;
                    case "width":
                    case "height":
                        n.element[e] = r;
                        break;
                    case "video":
                        if (r) {
                            var o = t.props.start
                              , i = n.loadVideo(r);
                            "number" === typeof o && i.then((function() {
                                n.setCurrentTime(o)
                            }
                            ))
                        } else
                            n.unload()
                    }
                }
                ))
            }
            ,
            c.createPlayer = function() {
                var e = this
                  , t = this.props
                  , n = t.start
                  , r = t.volume;
                this.player = new i.a(this.container,this.getInitialOptions()),
                Object.keys(u).forEach((function(t) {
                    var n = u[t];
                    e.player.on(t, (function(t) {
                        var r = e.props[n];
                        r && r(t)
                    }
                    ))
                }
                ));
                var o = this.props
                  , a = o.onError
                  , c = o.onReady;
                this.player.ready().then((function() {
                    c && c(e.player)
                }
                ), (function(e) {
                    if (!a)
                        throw e;
                    a(e)
                }
                )),
                "number" === typeof n && this.player.setCurrentTime(n),
                "number" === typeof r && this.updateProps(["volume"])
            }
            ,
            c.refContainer = function(e) {
                this.container = e
            }
            ,
            c.render = function() {
                var e = this.props
                  , t = e.id
                  , n = e.className
                  , r = e.style;
                return o.a.createElement("div", {
                    id: t,
                    className: n,
                    style: r,
                    ref: this.refContainer
                })
            }
            ,
            r
        }(o.a.Component);
        c.defaultProps = {
            autopause: !0,
            autoplay: !1,
            showByline: !0,
            controls: !0,
            loop: !1,
            showPortrait: !0,
            showTitle: !0,
            muted: !1,
            background: !1,
            responsive: !1,
            dnt: !1,
            speed: !1
        },
        t.a = c
    },
    hMnm: function(e, t, n) {
        "use strict";
        (function(e) {
            function n(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }
                    ))),
                    n.push.apply(n, r)
                }
                return n
            }
            function r(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? n(Object(r), !0).forEach((function(t) {
                        l(e, t, r[t])
                    }
                    )) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : n(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }
                    ))
                }
                return e
            }
            function o() {
                o = function() {
                    return e
                }
                ;
                var e = {}
                  , t = Object.prototype
                  , n = t.hasOwnProperty
                  , r = Object.defineProperty || function(e, t, n) {
                    e[t] = n.value
                }
                  , i = "function" == typeof Symbol ? Symbol : {}
                  , a = i.iterator || "@@iterator"
                  , u = i.asyncIterator || "@@asyncIterator"
                  , c = i.toStringTag || "@@toStringTag";
                function s(e, t, n) {
                    return Object.defineProperty(e, t, {
                        value: n,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }),
                    e[t]
                }
                try {
                    s({}, "")
                } catch (C) {
                    s = function(e, t, n) {
                        return e[t] = n
                    }
                }
                function l(e, t, n, o) {
                    var i = t && t.prototype instanceof h ? t : h
                      , a = Object.create(i.prototype)
                      , u = new j(o || []);
                    return r(a, "_invoke", {
                        value: E(e, n, u)
                    }),
                    a
                }
                function f(e, t, n) {
                    try {
                        return {
                            type: "normal",
                            arg: e.call(t, n)
                        }
                    } catch (C) {
                        return {
                            type: "throw",
                            arg: C
                        }
                    }
                }
                e.wrap = l;
                var d = {};
                function h() {}
                function p() {}
                function v() {}
                var y = {};
                s(y, a, (function() {
                    return this
                }
                ));
                var m = Object.getPrototypeOf
                  , g = m && m(m(_([])));
                g && g !== t && n.call(g, a) && (y = g);
                var w = v.prototype = h.prototype = Object.create(y);
                function b(e) {
                    ["next", "throw", "return"].forEach((function(t) {
                        s(e, t, (function(e) {
                            return this._invoke(t, e)
                        }
                        ))
                    }
                    ))
                }
                function k(e, t) {
                    function o(r, i, a, u) {
                        var c = f(e[r], e, i);
                        if ("throw" !== c.type) {
                            var s = c.arg
                              , l = s.value;
                            return l && "object" == typeof l && n.call(l, "__await") ? t.resolve(l.__await).then((function(e) {
                                o("next", e, a, u)
                            }
                            ), (function(e) {
                                o("throw", e, a, u)
                            }
                            )) : t.resolve(l).then((function(e) {
                                s.value = e,
                                a(s)
                            }
                            ), (function(e) {
                                return o("throw", e, a, u)
                            }
                            ))
                        }
                        u(c.arg)
                    }
                    var i;
                    r(this, "_invoke", {
                        value: function(e, n) {
                            function r() {
                                return new t((function(t, r) {
                                    o(e, n, t, r)
                                }
                                ))
                            }
                            return i = i ? i.then(r, r) : r()
                        }
                    })
                }
                function E(e, t, n) {
                    var r = "suspendedStart";
                    return function(o, i) {
                        if ("executing" === r)
                            throw new Error("Generator is already running");
                        if ("completed" === r) {
                            if ("throw" === o)
                                throw i;
                            return O()
                        }
                        for (n.method = o,
                        n.arg = i; ; ) {
                            var a = n.delegate;
                            if (a) {
                                var u = P(a, n);
                                if (u) {
                                    if (u === d)
                                        continue;
                                    return u
                                }
                            }
                            if ("next" === n.method)
                                n.sent = n._sent = n.arg;
                            else if ("throw" === n.method) {
                                if ("suspendedStart" === r)
                                    throw r = "completed",
                                    n.arg;
                                n.dispatchException(n.arg)
                            } else
                                "return" === n.method && n.abrupt("return", n.arg);
                            r = "executing";
                            var c = f(e, t, n);
                            if ("normal" === c.type) {
                                if (r = n.done ? "completed" : "suspendedYield",
                                c.arg === d)
                                    continue;
                                return {
                                    value: c.arg,
                                    done: n.done
                                }
                            }
                            "throw" === c.type && (r = "completed",
                            n.method = "throw",
                            n.arg = c.arg)
                        }
                    }
                }
                function P(e, t) {
                    var n = t.method
                      , r = e.iterator[n];
                    if (void 0 === r)
                        return t.delegate = null,
                        "throw" === n && e.iterator.return && (t.method = "return",
                        t.arg = void 0,
                        P(e, t),
                        "throw" === t.method) || "return" !== n && (t.method = "throw",
                        t.arg = new TypeError("The iterator does not provide a '" + n + "' method")),
                        d;
                    var o = f(r, e.iterator, t.arg);
                    if ("throw" === o.type)
                        return t.method = "throw",
                        t.arg = o.arg,
                        t.delegate = null,
                        d;
                    var i = o.arg;
                    return i ? i.done ? (t[e.resultName] = i.value,
                    t.next = e.nextLoc,
                    "return" !== t.method && (t.method = "next",
                    t.arg = void 0),
                    t.delegate = null,
                    d) : i : (t.method = "throw",
                    t.arg = new TypeError("iterator result is not an object"),
                    t.delegate = null,
                    d)
                }
                function x(e) {
                    var t = {
                        tryLoc: e[0]
                    };
                    1 in e && (t.catchLoc = e[1]),
                    2 in e && (t.finallyLoc = e[2],
                    t.afterLoc = e[3]),
                    this.tryEntries.push(t)
                }
                function T(e) {
                    var t = e.completion || {};
                    t.type = "normal",
                    delete t.arg,
                    e.completion = t
                }
                function j(e) {
                    this.tryEntries = [{
                        tryLoc: "root"
                    }],
                    e.forEach(x, this),
                    this.reset(!0)
                }
                function _(e) {
                    if (e) {
                        var t = e[a];
                        if (t)
                            return t.call(e);
                        if ("function" == typeof e.next)
                            return e;
                        if (!isNaN(e.length)) {
                            var r = -1
                              , o = function t() {
                                for (; ++r < e.length; )
                                    if (n.call(e, r))
                                        return t.value = e[r],
                                        t.done = !1,
                                        t;
                                return t.value = void 0,
                                t.done = !0,
                                t
                            };
                            return o.next = o
                        }
                    }
                    return {
                        next: O
                    }
                }
                function O() {
                    return {
                        value: void 0,
                        done: !0
                    }
                }
                return p.prototype = v,
                r(w, "constructor", {
                    value: v,
                    configurable: !0
                }),
                r(v, "constructor", {
                    value: p,
                    configurable: !0
                }),
                p.displayName = s(v, c, "GeneratorFunction"),
                e.isGeneratorFunction = function(e) {
                    var t = "function" == typeof e && e.constructor;
                    return !!t && (t === p || "GeneratorFunction" === (t.displayName || t.name))
                }
                ,
                e.mark = function(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, v) : (e.__proto__ = v,
                    s(e, c, "GeneratorFunction")),
                    e.prototype = Object.create(w),
                    e
                }
                ,
                e.awrap = function(e) {
                    return {
                        __await: e
                    }
                }
                ,
                b(k.prototype),
                s(k.prototype, u, (function() {
                    return this
                }
                )),
                e.AsyncIterator = k,
                e.async = function(t, n, r, o, i) {
                    void 0 === i && (i = Promise);
                    var a = new k(l(t, n, r, o),i);
                    return e.isGeneratorFunction(n) ? a : a.next().then((function(e) {
                        return e.done ? e.value : a.next()
                    }
                    ))
                }
                ,
                b(w),
                s(w, c, "Generator"),
                s(w, a, (function() {
                    return this
                }
                )),
                s(w, "toString", (function() {
                    return "[object Generator]"
                }
                )),
                e.keys = function(e) {
                    var t = Object(e)
                      , n = [];
                    for (var r in t)
                        n.push(r);
                    return n.reverse(),
                    function e() {
                        for (; n.length; ) {
                            var r = n.pop();
                            if (r in t)
                                return e.value = r,
                                e.done = !1,
                                e
                        }
                        return e.done = !0,
                        e
                    }
                }
                ,
                e.values = _,
                j.prototype = {
                    constructor: j,
                    reset: function(e) {
                        if (this.prev = 0,
                        this.next = 0,
                        this.sent = this._sent = void 0,
                        this.done = !1,
                        this.delegate = null,
                        this.method = "next",
                        this.arg = void 0,
                        this.tryEntries.forEach(T),
                        !e)
                            for (var t in this)
                                "t" === t.charAt(0) && n.call(this, t) && !isNaN(+t.slice(1)) && (this[t] = void 0)
                    },
                    stop: function() {
                        this.done = !0;
                        var e = this.tryEntries[0].completion;
                        if ("throw" === e.type)
                            throw e.arg;
                        return this.rval
                    },
                    dispatchException: function(e) {
                        if (this.done)
                            throw e;
                        var t = this;
                        function r(n, r) {
                            return a.type = "throw",
                            a.arg = e,
                            t.next = n,
                            r && (t.method = "next",
                            t.arg = void 0),
                            !!r
                        }
                        for (var o = this.tryEntries.length - 1; o >= 0; --o) {
                            var i = this.tryEntries[o]
                              , a = i.completion;
                            if ("root" === i.tryLoc)
                                return r("end");
                            if (i.tryLoc <= this.prev) {
                                var u = n.call(i, "catchLoc")
                                  , c = n.call(i, "finallyLoc");
                                if (u && c) {
                                    if (this.prev < i.catchLoc)
                                        return r(i.catchLoc, !0);
                                    if (this.prev < i.finallyLoc)
                                        return r(i.finallyLoc)
                                } else if (u) {
                                    if (this.prev < i.catchLoc)
                                        return r(i.catchLoc, !0)
                                } else {
                                    if (!c)
                                        throw new Error("try statement without catch or finally");
                                    if (this.prev < i.finallyLoc)
                                        return r(i.finallyLoc)
                                }
                            }
                        }
                    },
                    abrupt: function(e, t) {
                        for (var r = this.tryEntries.length - 1; r >= 0; --r) {
                            var o = this.tryEntries[r];
                            if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                var i = o;
                                break
                            }
                        }
                        i && ("break" === e || "continue" === e) && i.tryLoc <= t && t <= i.finallyLoc && (i = null);
                        var a = i ? i.completion : {};
                        return a.type = e,
                        a.arg = t,
                        i ? (this.method = "next",
                        this.next = i.finallyLoc,
                        d) : this.complete(a)
                    },
                    complete: function(e, t) {
                        if ("throw" === e.type)
                            throw e.arg;
                        return "break" === e.type || "continue" === e.type ? this.next = e.arg : "return" === e.type ? (this.rval = this.arg = e.arg,
                        this.method = "return",
                        this.next = "end") : "normal" === e.type && t && (this.next = t),
                        d
                    },
                    finish: function(e) {
                        for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                            var n = this.tryEntries[t];
                            if (n.finallyLoc === e)
                                return this.complete(n.completion, n.afterLoc),
                                T(n),
                                d
                        }
                    },
                    catch: function(e) {
                        for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                            var n = this.tryEntries[t];
                            if (n.tryLoc === e) {
                                var r = n.completion;
                                if ("throw" === r.type) {
                                    var o = r.arg;
                                    T(n)
                                }
                                return o
                            }
                        }
                        throw new Error("illegal catch attempt")
                    },
                    delegateYield: function(e, t, n) {
                        return this.delegate = {
                            iterator: _(e),
                            resultName: t,
                            nextLoc: n
                        },
                        "next" === this.method && (this.arg = void 0),
                        d
                    }
                },
                e
            }
            function i(e, t, n, r, o, i, a) {
                try {
                    var u = e[i](a)
                      , c = u.value
                } catch (s) {
                    return void n(s)
                }
                u.done ? t(c) : Promise.resolve(c).then(r, o)
            }
            function a(e) {
                return function() {
                    var t = this
                      , n = arguments;
                    return new Promise((function(r, o) {
                        var a = e.apply(t, n);
                        function u(e) {
                            i(a, r, o, u, c, "next", e)
                        }
                        function c(e) {
                            i(a, r, o, u, c, "throw", e)
                        }
                        u(void 0)
                    }
                    ))
                }
            }
            function u(e, t) {
                if (!(e instanceof t))
                    throw new TypeError("Cannot call a class as a function")
            }
            function c(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1,
                    r.configurable = !0,
                    "value"in r && (r.writable = !0),
                    Object.defineProperty(e, b(r.key), r)
                }
            }
            function s(e, t, n) {
                return t && c(e.prototype, t),
                n && c(e, n),
                Object.defineProperty(e, "prototype", {
                    writable: !1
                }),
                e
            }
            function l(e, t, n) {
                return (t = b(t))in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n,
                e
            }
            function f(e) {
                return (f = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                }
                )(e)
            }
            function d(e, t) {
                return (d = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t,
                    e
                }
                )(e, t)
            }
            function h() {
                if ("undefined" === typeof Reflect || !Reflect.construct)
                    return !1;
                if (Reflect.construct.sham)
                    return !1;
                if ("function" === typeof Proxy)
                    return !0;
                try {
                    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                    ))),
                    !0
                } catch (e) {
                    return !1
                }
            }
            function p(e, t, n) {
                return (p = h() ? Reflect.construct.bind() : function(e, t, n) {
                    var r = [null];
                    r.push.apply(r, t);
                    var o = new (Function.bind.apply(e, r));
                    return n && d(o, n.prototype),
                    o
                }
                ).apply(null, arguments)
            }
            function v(e) {
                var t = "function" === typeof Map ? new Map : void 0;
                return (v = function(e) {
                    if (null === e || (n = e,
                    -1 === Function.toString.call(n).indexOf("[native code]")))
                        return e;
                    var n;
                    if ("function" !== typeof e)
                        throw new TypeError("Super expression must either be null or a function");
                    if ("undefined" !== typeof t) {
                        if (t.has(e))
                            return t.get(e);
                        t.set(e, r)
                    }
                    function r() {
                        return p(e, arguments, f(this).constructor)
                    }
                    return r.prototype = Object.create(e.prototype, {
                        constructor: {
                            value: r,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }),
                    d(r, e)
                }
                )(e)
            }
            function y(e) {
                if (void 0 === e)
                    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return e
            }
            function m(e, t) {
                if (t && ("object" === typeof t || "function" === typeof t))
                    return t;
                if (void 0 !== t)
                    throw new TypeError("Derived constructors may only return object or undefined");
                return y(e)
            }
            function g(e, t) {
                return function(e) {
                    if (Array.isArray(e))
                        return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, i, a, u = [], c = !0, s = !1;
                        try {
                            if (i = (n = n.call(e)).next,
                            0 === t) {
                                if (Object(n) !== n)
                                    return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (u.push(r.value),
                                u.length !== t); c = !0)
                                    ;
                        } catch (l) {
                            s = !0,
                            o = l
                        } finally {
                            try {
                                if (!c && null != n.return && (a = n.return(),
                                Object(a) !== a))
                                    return
                            } finally {
                                if (s)
                                    throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (!e)
                        return;
                    if ("string" === typeof e)
                        return w(e, t);
                    var n = Object.prototype.toString.call(e).slice(8, -1);
                    "Object" === n && e.constructor && (n = e.constructor.name);
                    if ("Map" === n || "Set" === n)
                        return Array.from(e);
                    if ("Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
                        return w(e, t)
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }
            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = new Array(t); n < t; n++)
                    r[n] = e[n];
                return r
            }
            function b(e) {
                var t = function(e, t) {
                    if ("object" !== typeof e || null === e)
                        return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" !== typeof r)
                            return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" === typeof t ? t : String(t)
            }
            var k = "undefined" !== typeof e && "[object global]" === {}.toString.call(e)
              , E = "undefined" !== typeof Bun
              , P = "undefined" !== typeof Deno
              , x = k || E || P;
            function T(e, t) {
                return 0 === e.indexOf(t.toLowerCase()) ? e : "".concat(t.toLowerCase()).concat(e.substr(0, 1).toUpperCase()).concat(e.substr(1))
            }
            function j(e) {
                return Boolean(e && 1 === e.nodeType && "nodeName"in e && e.ownerDocument && e.ownerDocument.defaultView)
            }
            function _(e) {
                return !isNaN(parseFloat(e)) && isFinite(e) && Math.floor(e) == e
            }
            function O(e) {
                return /^(https?:)?\/\/((((player|www)\.)?vimeo\.com)|((player\.)?[a-zA-Z0-9-]+\.(videoji\.(hk|cn)|vimeo\.work)))(?=$|\/)/.test(e)
            }
            function C(e) {
                return /^https:\/\/player\.((vimeo\.com)|([a-zA-Z0-9-]+\.(videoji\.(hk|cn)|vimeo\.work)))\/video\/\d+/.test(e)
            }
            function M(e) {
                for (var t = (e || "").match(/^(?:https?:)?(?:\/\/)?([^/?]+)/), n = (t && t[1] || "").replace("player.", ""), r = 0, o = [".videoji.hk", ".vimeo.work", ".videoji.cn"]; r < o.length; r++) {
                    var i = o[r];
                    if (n.endsWith(i))
                        return n
                }
                return "vimeo.com"
            }
            function S() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = e.id
                  , n = e.url
                  , r = t || n;
                if (!r)
                    throw new Error("An id or url must be passed, either in an options object or as a data-vimeo-id or data-vimeo-url attribute.");
                if (_(r))
                    return "https://vimeo.com/".concat(r);
                if (O(r))
                    return r.replace("http:", "https:");
                if (t)
                    throw new TypeError("\u201c".concat(t, "\u201d is not a valid video id."));
                throw new TypeError("\u201c".concat(r, "\u201d is not a vimeo.com url."))
            }
            var A = function(e, t, n) {
                var r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "addEventListener"
                  , o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "removeEventListener"
                  , i = "string" === typeof t ? [t] : t;
                return i.forEach((function(t) {
                    e[r](t, n)
                }
                )),
                {
                    cancel: function() {
                        return i.forEach((function(t) {
                            return e[o](t, n)
                        }
                        ))
                    }
                }
            };
            function N(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
                if (!e || !t || "function" !== typeof t.querySelectorAll)
                    return null;
                for (var n = t.querySelectorAll("iframe"), r = 0; r < n.length; r++)
                    if (n[r] && n[r].contentWindow === e)
                        return n[r];
                return null
            }
            var L = "undefined" !== typeof Array.prototype.indexOf
              , F = "undefined" !== typeof window && "undefined" !== typeof window.postMessage;
            if (!x && (!L || !F))
                throw new Error("Sorry, the Vimeo Player API is not available in this browser.");
            var R = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof e ? e : "undefined" !== typeof self ? self : {};
            !function(e) {
                if (!e.WeakMap) {
                    var t = Object.prototype.hasOwnProperty
                      , n = Object.defineProperty && function() {
                        try {
                            return 1 === Object.defineProperty({}, "x", {
                                value: 1
                            }).x
                        } catch (e) {}
                    }()
                      , r = function(e, t, r) {
                        n ? Object.defineProperty(e, t, {
                            configurable: !0,
                            writable: !0,
                            value: r
                        }) : e[t] = r
                    };
                    e.WeakMap = function() {
                        function e() {
                            if (void 0 === this)
                                throw new TypeError("Constructor WeakMap requires 'new'");
                            if (r(this, "_id", i("_WeakMap")),
                            arguments.length > 0)
                                throw new TypeError("WeakMap iterable is not supported")
                        }
                        function n(e, n) {
                            if (!o(e) || !t.call(e, "_id"))
                                throw new TypeError(n + " method called on incompatible receiver " + typeof e)
                        }
                        function i(e) {
                            return e + "_" + a() + "." + a()
                        }
                        function a() {
                            return Math.random().toString().substring(2)
                        }
                        return r(e.prototype, "delete", (function(e) {
                            if (n(this, "delete"),
                            !o(e))
                                return !1;
                            var t = e[this._id];
                            return !(!t || t[0] !== e) && (delete e[this._id],
                            !0)
                        }
                        )),
                        r(e.prototype, "get", (function(e) {
                            if (n(this, "get"),
                            o(e)) {
                                var t = e[this._id];
                                return t && t[0] === e ? t[1] : void 0
                            }
                        }
                        )),
                        r(e.prototype, "has", (function(e) {
                            if (n(this, "has"),
                            !o(e))
                                return !1;
                            var t = e[this._id];
                            return !(!t || t[0] !== e)
                        }
                        )),
                        r(e.prototype, "set", (function(e, t) {
                            if (n(this, "set"),
                            !o(e))
                                throw new TypeError("Invalid value used as weak map key");
                            var i = e[this._id];
                            return i && i[0] === e ? (i[1] = t,
                            this) : (r(e, this._id, [e, t]),
                            this)
                        }
                        )),
                        r(e, "_polyfill", !0),
                        e
                    }()
                }
                function o(e) {
                    return Object(e) === e
                }
            }("undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : R);
            var I = function(e, t) {
                return e(t = {
                    exports: {}
                }, t.exports),
                t.exports
            }((function(e) {
                var t, n, r;
                r = function() {
                    var e, t, n, r = Object.prototype.toString, o = "undefined" != typeof setImmediate ? function(e) {
                        return setImmediate(e)
                    }
                    : setTimeout;
                    try {
                        Object.defineProperty({}, "x", {}),
                        e = function(e, t, n, r) {
                            return Object.defineProperty(e, t, {
                                value: n,
                                writable: !0,
                                configurable: !1 !== r
                            })
                        }
                    } catch (y) {
                        e = function(e, t, n) {
                            return e[t] = n,
                            e
                        }
                    }
                    function i(e, r) {
                        n.add(e, r),
                        t || (t = o(n.drain))
                    }
                    function a(e) {
                        var t, n = typeof e;
                        return null == e || "object" != n && "function" != n || (t = e.then),
                        "function" == typeof t && t
                    }
                    function u() {
                        for (var e = 0; e < this.chain.length; e++)
                            c(this, 1 === this.state ? this.chain[e].success : this.chain[e].failure, this.chain[e]);
                        this.chain.length = 0
                    }
                    function c(e, t, n) {
                        var r, o;
                        try {
                            !1 === t ? n.reject(e.msg) : (r = !0 === t ? e.msg : t.call(void 0, e.msg)) === n.promise ? n.reject(TypeError("Promise-chain cycle")) : (o = a(r)) ? o.call(r, n.resolve, n.reject) : n.resolve(r)
                        } catch (y) {
                            n.reject(y)
                        }
                    }
                    function s(e) {
                        var t, n = this;
                        if (!n.triggered) {
                            n.triggered = !0,
                            n.def && (n = n.def);
                            try {
                                (t = a(e)) ? i((function() {
                                    var r = new d(n);
                                    try {
                                        t.call(e, (function() {
                                            s.apply(r, arguments)
                                        }
                                        ), (function() {
                                            l.apply(r, arguments)
                                        }
                                        ))
                                    } catch (y) {
                                        l.call(r, y)
                                    }
                                }
                                )) : (n.msg = e,
                                n.state = 1,
                                n.chain.length > 0 && i(u, n))
                            } catch (y) {
                                l.call(new d(n), y)
                            }
                        }
                    }
                    function l(e) {
                        var t = this;
                        t.triggered || (t.triggered = !0,
                        t.def && (t = t.def),
                        t.msg = e,
                        t.state = 2,
                        t.chain.length > 0 && i(u, t))
                    }
                    function f(e, t, n, r) {
                        for (var o = 0; o < t.length; o++)
                            !function(o) {
                                e.resolve(t[o]).then((function(e) {
                                    n(o, e)
                                }
                                ), r)
                            }(o)
                    }
                    function d(e) {
                        this.def = e,
                        this.triggered = !1
                    }
                    function h(e) {
                        this.promise = e,
                        this.state = 0,
                        this.triggered = !1,
                        this.chain = [],
                        this.msg = void 0
                    }
                    function p(e) {
                        if ("function" != typeof e)
                            throw TypeError("Not a function");
                        if (0 !== this.__NPO__)
                            throw TypeError("Not a promise");
                        this.__NPO__ = 1;
                        var t = new h(this);
                        this.then = function(e, n) {
                            var r = {
                                success: "function" != typeof e || e,
                                failure: "function" == typeof n && n
                            };
                            return r.promise = new this.constructor((function(e, t) {
                                if ("function" != typeof e || "function" != typeof t)
                                    throw TypeError("Not a function");
                                r.resolve = e,
                                r.reject = t
                            }
                            )),
                            t.chain.push(r),
                            0 !== t.state && i(u, t),
                            r.promise
                        }
                        ,
                        this.catch = function(e) {
                            return this.then(void 0, e)
                        }
                        ;
                        try {
                            e.call(void 0, (function(e) {
                                s.call(t, e)
                            }
                            ), (function(e) {
                                l.call(t, e)
                            }
                            ))
                        } catch (y) {
                            l.call(t, y)
                        }
                    }
                    n = function() {
                        var e, n, r;
                        function o(e, t) {
                            this.fn = e,
                            this.self = t,
                            this.next = void 0
                        }
                        return {
                            add: function(t, i) {
                                r = new o(t,i),
                                n ? n.next = r : e = r,
                                n = r,
                                r = void 0
                            },
                            drain: function() {
                                var r = e;
                                for (e = n = t = void 0; r; )
                                    r.fn.call(r.self),
                                    r = r.next
                            }
                        }
                    }();
                    var v = e({}, "constructor", p, !1);
                    return p.prototype = v,
                    e(v, "__NPO__", 0, !1),
                    e(p, "resolve", (function(e) {
                        return e && "object" == typeof e && 1 === e.__NPO__ ? e : new this((function(t, n) {
                            if ("function" != typeof t || "function" != typeof n)
                                throw TypeError("Not a function");
                            t(e)
                        }
                        ))
                    }
                    )),
                    e(p, "reject", (function(e) {
                        return new this((function(t, n) {
                            if ("function" != typeof t || "function" != typeof n)
                                throw TypeError("Not a function");
                            n(e)
                        }
                        ))
                    }
                    )),
                    e(p, "all", (function(e) {
                        var t = this;
                        return "[object Array]" != r.call(e) ? t.reject(TypeError("Not an array")) : 0 === e.length ? t.resolve([]) : new t((function(n, r) {
                            if ("function" != typeof n || "function" != typeof r)
                                throw TypeError("Not a function");
                            var o = e.length
                              , i = Array(o)
                              , a = 0;
                            f(t, e, (function(e, t) {
                                i[e] = t,
                                ++a === o && n(i)
                            }
                            ), r)
                        }
                        ))
                    }
                    )),
                    e(p, "race", (function(e) {
                        var t = this;
                        return "[object Array]" != r.call(e) ? t.reject(TypeError("Not an array")) : new t((function(n, r) {
                            if ("function" != typeof n || "function" != typeof r)
                                throw TypeError("Not a function");
                            f(t, e, (function(e, t) {
                                n(t)
                            }
                            ), r)
                        }
                        ))
                    }
                    )),
                    p
                }
                ,
                (n = R)[t = "Promise"] = n[t] || r(),
                e.exports && (e.exports = n[t])
            }
            ))
              , q = new WeakMap;
            function V(e, t, n) {
                var r = q.get(e.element) || {};
                t in r || (r[t] = []),
                r[t].push(n),
                q.set(e.element, r)
            }
            function D(e, t) {
                return (q.get(e.element) || {})[t] || []
            }
            function U(e, t, n) {
                var r = q.get(e.element) || {};
                if (!r[t])
                    return !0;
                if (!n)
                    return r[t] = [],
                    q.set(e.element, r),
                    !0;
                var o = r[t].indexOf(n);
                return -1 !== o && r[t].splice(o, 1),
                q.set(e.element, r),
                r[t] && 0 === r[t].length
            }
            function W(e, t) {
                var n = q.get(e);
                q.set(t, n),
                q.delete(e)
            }
            function z(e) {
                if ("string" === typeof e)
                    try {
                        e = JSON.parse(e)
                    } catch (t) {
                        return console.warn(t),
                        {}
                    }
                return e
            }
            function B(e, t, n) {
                if (e.element.contentWindow && e.element.contentWindow.postMessage) {
                    var r = {
                        method: t
                    };
                    void 0 !== n && (r.value = n);
                    var o = parseFloat(navigator.userAgent.toLowerCase().replace(/^.*msie (\d+).*$/, "$1"));
                    o >= 8 && o < 10 && (r = JSON.stringify(r)),
                    e.element.contentWindow.postMessage(r, e.origin)
                }
            }
            function G(e, t) {
                var n, r = [];
                if ((t = z(t)).event) {
                    if ("error" === t.event)
                        D(e, t.data.method).forEach((function(n) {
                            var r = new Error(t.data.message);
                            r.name = t.data.name,
                            n.reject(r),
                            U(e, t.data.method, n)
                        }
                        ));
                    r = D(e, "event:".concat(t.event)),
                    n = t.data
                } else if (t.method) {
                    var o = function(e, t) {
                        var n = D(e, t);
                        if (n.length < 1)
                            return !1;
                        var r = n.shift();
                        return U(e, t, r),
                        r
                    }(e, t.method);
                    o && (r.push(o),
                    n = t.value)
                }
                r.forEach((function(t) {
                    try {
                        if ("function" === typeof t)
                            return void t.call(e, n);
                        t.resolve(n)
                    } catch (r) {}
                }
                ))
            }
            var Y = ["airplay", "audio_tracks", "audiotrack", "autopause", "autoplay", "background", "byline", "cc", "chapter_id", "chapters", "chromecast", "color", "colors", "controls", "dnt", "end_time", "fullscreen", "height", "id", "initial_quality", "interactive_params", "keyboard", "loop", "maxheight", "max_quality", "maxwidth", "min_quality", "muted", "play_button_position", "playsinline", "portrait", "preload", "progress_bar", "quality", "quality_selector", "responsive", "skipping_forward", "speed", "start_time", "texttrack", "thumbnail_id", "title", "transcript", "transparent", "unmute_button", "url", "vimeo_logo", "volume", "watch_full_video", "width"];
            function H(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return Y.reduce((function(t, n) {
                    var r = e.getAttribute("data-vimeo-".concat(n));
                    return (r || "" === r) && (t[n] = "" === r ? 1 : r),
                    t
                }
                ), t)
            }
            function Q(e, t) {
                var n = e.html;
                if (!t)
                    throw new TypeError("An element must be provided");
                if (null !== t.getAttribute("data-vimeo-initialized"))
                    return t.querySelector("iframe");
                var r = document.createElement("div");
                return r.innerHTML = n,
                t.appendChild(r.firstChild),
                t.setAttribute("data-vimeo-initialized", "true"),
                t.querySelector("iframe")
            }
            function J(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
                  , n = arguments.length > 2 ? arguments[2] : void 0;
                return new Promise((function(r, o) {
                    if (!O(e))
                        throw new TypeError("\u201c".concat(e, "\u201d is not a vimeo.com url."));
                    var i = M(e)
                      , a = "https://".concat(i, "/api/oembed.json?url=").concat(encodeURIComponent(e));
                    for (var u in t)
                        t.hasOwnProperty(u) && (a += "&".concat(u, "=").concat(encodeURIComponent(t[u])));
                    var c = "XDomainRequest"in window ? new XDomainRequest : new XMLHttpRequest;
                    c.open("GET", a, !0),
                    c.onload = function() {
                        if (404 !== c.status)
                            if (403 !== c.status)
                                try {
                                    var t = JSON.parse(c.responseText);
                                    if (403 === t.domain_status_code)
                                        return Q(t, n),
                                        void o(new Error("\u201c".concat(e, "\u201d is not embeddable.")));
                                    r(t)
                                } catch (i) {
                                    o(i)
                                }
                            else
                                o(new Error("\u201c".concat(e, "\u201d is not embeddable.")));
                        else
                            o(new Error("\u201c".concat(e, "\u201d was not found.")))
                    }
                    ,
                    c.onerror = function() {
                        var e = c.status ? " (".concat(c.status, ")") : "";
                        o(new Error("There was an error fetching the embed code from Vimeo".concat(e, ".")))
                    }
                    ,
                    c.send()
                }
                ))
            }
            var $ = {
                role: "viewer",
                autoPlayMuted: !0,
                allowedDrift: .3,
                maxAllowedDrift: 1,
                minCheckInterval: .1,
                maxRateAdjustment: .2,
                maxTimeToCatchUp: 1
            }
              , X = function(e) {
                !function(e, t) {
                    if ("function" !== typeof t && null !== t)
                        throw new TypeError("Super expression must either be null or a function");
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            writable: !0,
                            configurable: !0
                        }
                    }),
                    Object.defineProperty(e, "prototype", {
                        writable: !1
                    }),
                    t && d(e, t)
                }(n, e);
                var t = function(e) {
                    var t = h();
                    return function() {
                        var n, r = f(e);
                        if (t) {
                            var o = f(this).constructor;
                            n = Reflect.construct(r, arguments, o)
                        } else
                            n = r.apply(this, arguments);
                        return m(this, n)
                    }
                }(n);
                function n(e, i) {
                    var c, s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, f = arguments.length > 3 ? arguments[3] : void 0;
                    return u(this, n),
                    l(y(c = t.call(this)), "logger", void 0),
                    l(y(c), "speedAdjustment", 0),
                    l(y(c), "adjustSpeed", function() {
                        var e = a(o().mark((function e(t, n) {
                            var r;
                            return o().wrap((function(e) {
                                for (; ; )
                                    switch (e.prev = e.next) {
                                    case 0:
                                        if (c.speedAdjustment !== n) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.next = 4,
                                        t.getPlaybackRate();
                                    case 4:
                                        return e.t0 = e.sent,
                                        e.t1 = c.speedAdjustment,
                                        e.t2 = e.t0 - e.t1,
                                        e.t3 = n,
                                        r = e.t2 + e.t3,
                                        c.log("New playbackRate:  ".concat(r)),
                                        e.next = 12,
                                        t.setPlaybackRate(r);
                                    case 12:
                                        c.speedAdjustment = n;
                                    case 13:
                                    case "end":
                                        return e.stop()
                                    }
                            }
                            ), e)
                        }
                        )));
                        return function(t, n) {
                            return e.apply(this, arguments)
                        }
                    }()),
                    c.logger = f,
                    c.init(i, e, r(r({}, $), s)),
                    c
                }
                return s(n, [{
                    key: "disconnect",
                    value: function() {
                        this.dispatchEvent(new Event("disconnect"))
                    }
                }, {
                    key: "init",
                    value: function() {
                        var e = a(o().mark((function e(t, n, r) {
                            var i, a, u, c = this;
                            return o().wrap((function(e) {
                                for (; ; )
                                    switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2,
                                        this.waitForTOReadyState(t, "open");
                                    case 2:
                                        if ("viewer" !== r.role) {
                                            e.next = 10;
                                            break
                                        }
                                        return e.next = 5,
                                        this.updatePlayer(t, n, r);
                                    case 5:
                                        i = A(t, "change", (function() {
                                            return c.updatePlayer(t, n, r)
                                        }
                                        )),
                                        a = this.maintainPlaybackPosition(t, n, r),
                                        this.addEventListener("disconnect", (function() {
                                            a.cancel(),
                                            i.cancel()
                                        }
                                        )),
                                        e.next = 14;
                                        break;
                                    case 10:
                                        return e.next = 12,
                                        this.updateTimingObject(t, n);
                                    case 12:
                                        u = A(n, ["seeked", "play", "pause", "ratechange"], (function() {
                                            return c.updateTimingObject(t, n)
                                        }
                                        ), "on", "off"),
                                        this.addEventListener("disconnect", (function() {
                                            return u.cancel()
                                        }
                                        ));
                                    case 14:
                                    case "end":
                                        return e.stop()
                                    }
                            }
                            ), e, this)
                        }
                        )));
                        return function(t, n, r) {
                            return e.apply(this, arguments)
                        }
                    }()
                }, {
                    key: "updateTimingObject",
                    value: function() {
                        var e = a(o().mark((function e(t, n) {
                            var r, i, a, u, c;
                            return o().wrap((function(e) {
                                for (; ; )
                                    switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2,
                                        Promise.all([n.getCurrentTime(), n.getPaused(), n.getPlaybackRate()]);
                                    case 2:
                                        r = e.sent,
                                        i = g(r, 3),
                                        a = i[0],
                                        u = i[1],
                                        c = i[2],
                                        t.update({
                                            position: a,
                                            velocity: u ? 0 : c
                                        });
                                    case 8:
                                    case "end":
                                        return e.stop()
                                    }
                            }
                            ), e)
                        }
                        )));
                        return function(t, n) {
                            return e.apply(this, arguments)
                        }
                    }()
                }, {
                    key: "updatePlayer",
                    value: function() {
                        var e = a(o().mark((function e(t, n, r) {
                            var i, u, c;
                            return o().wrap((function(e) {
                                for (; ; )
                                    switch (e.prev = e.next) {
                                    case 0:
                                        if (i = t.query(),
                                        u = i.position,
                                        c = i.velocity,
                                        "number" === typeof u && n.setCurrentTime(u),
                                        "number" !== typeof c) {
                                            e.next = 25;
                                            break
                                        }
                                        if (0 !== c) {
                                            e.next = 11;
                                            break
                                        }
                                        return e.next = 6,
                                        n.getPaused();
                                    case 6:
                                        if (e.t0 = e.sent,
                                        !1 !== e.t0) {
                                            e.next = 9;
                                            break
                                        }
                                        n.pause();
                                    case 9:
                                        e.next = 25;
                                        break;
                                    case 11:
                                        if (!(c > 0)) {
                                            e.next = 25;
                                            break
                                        }
                                        return e.next = 14,
                                        n.getPaused();
                                    case 14:
                                        if (e.t1 = e.sent,
                                        !0 !== e.t1) {
                                            e.next = 19;
                                            break
                                        }
                                        return e.next = 18,
                                        n.play().catch(function() {
                                            var e = a(o().mark((function e(t) {
                                                return o().wrap((function(e) {
                                                    for (; ; )
                                                        switch (e.prev = e.next) {
                                                        case 0:
                                                            if ("NotAllowedError" !== t.name || !r.autoPlayMuted) {
                                                                e.next = 5;
                                                                break
                                                            }
                                                            return e.next = 3,
                                                            n.setMuted(!0);
                                                        case 3:
                                                            return e.next = 5,
                                                            n.play().catch((function(e) {
                                                                return console.error("Couldn't play the video from TimingSrcConnector. Error:", e)
                                                            }
                                                            ));
                                                        case 5:
                                                        case "end":
                                                            return e.stop()
                                                        }
                                                }
                                                ), e)
                                            }
                                            )));
                                            return function(t) {
                                                return e.apply(this, arguments)
                                            }
                                        }());
                                    case 18:
                                        this.updatePlayer(t, n, r);
                                    case 19:
                                        return e.next = 21,
                                        n.getPlaybackRate();
                                    case 21:
                                        if (e.t2 = e.sent,
                                        e.t3 = c,
                                        e.t2 === e.t3) {
                                            e.next = 25;
                                            break
                                        }
                                        n.setPlaybackRate(c);
                                    case 25:
                                    case "end":
                                        return e.stop()
                                    }
                            }
                            ), e, this)
                        }
                        )));
                        return function(t, n, r) {
                            return e.apply(this, arguments)
                        }
                    }()
                }, {
                    key: "maintainPlaybackPosition",
                    value: function(e, t, n) {
                        var r = this
                          , i = n.allowedDrift
                          , u = n.maxAllowedDrift
                          , c = n.minCheckInterval
                          , s = n.maxRateAdjustment
                          , l = n.maxTimeToCatchUp
                          , f = 1e3 * Math.min(l, Math.max(c, u))
                          , d = function() {
                            var n = a(o().mark((function n() {
                                var a, c, f, d, h;
                                return o().wrap((function(n) {
                                    for (; ; )
                                        switch (n.prev = n.next) {
                                        case 0:
                                            if (n.t0 = 0 === e.query().velocity,
                                            n.t0) {
                                                n.next = 6;
                                                break
                                            }
                                            return n.next = 4,
                                            t.getPaused();
                                        case 4:
                                            n.t1 = n.sent,
                                            n.t0 = !0 === n.t1;
                                        case 6:
                                            if (!n.t0) {
                                                n.next = 8;
                                                break
                                            }
                                            return n.abrupt("return");
                                        case 8:
                                            return n.t2 = e.query().position,
                                            n.next = 11,
                                            t.getCurrentTime();
                                        case 11:
                                            if (n.t3 = n.sent,
                                            a = n.t2 - n.t3,
                                            c = Math.abs(a),
                                            r.log("Drift: ".concat(a)),
                                            !(c > u)) {
                                                n.next = 22;
                                                break
                                            }
                                            return n.next = 18,
                                            r.adjustSpeed(t, 0);
                                        case 18:
                                            t.setCurrentTime(e.query().position),
                                            r.log("Resync by currentTime"),
                                            n.next = 29;
                                            break;
                                        case 22:
                                            if (!(c > i)) {
                                                n.next = 29;
                                                break
                                            }
                                            return h = (f = c / l) < (d = s) ? (d - f) / 2 : d,
                                            n.next = 28,
                                            r.adjustSpeed(t, h * Math.sign(a));
                                        case 28:
                                            r.log("Resync by playbackRate");
                                        case 29:
                                        case "end":
                                            return n.stop()
                                        }
                                }
                                ), n)
                            }
                            )));
                            return function() {
                                return n.apply(this, arguments)
                            }
                        }()
                          , h = setInterval((function() {
                            return d()
                        }
                        ), f);
                        return {
                            cancel: function() {
                                return clearInterval(h)
                            }
                        }
                    }
                }, {
                    key: "log",
                    value: function(e) {
                        var t;
                        null === (t = this.logger) || void 0 === t || t.call(this, "TimingSrcConnector: ".concat(e))
                    }
                }, {
                    key: "waitForTOReadyState",
                    value: function(e, t) {
                        return new Promise((function(n) {
                            !function r() {
                                e.readyState === t ? n() : e.addEventListener("readystatechange", r, {
                                    once: !0
                                })
                            }()
                        }
                        ))
                    }
                }]),
                n
            }(v(EventTarget))
              , Z = new WeakMap
              , K = new WeakMap
              , ee = {}
              , te = function() {
                function e(t) {
                    var n = this
                      , r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    if (u(this, e),
                    window.jQuery && t instanceof jQuery && (t.length > 1 && window.console && console.warn && console.warn("A jQuery object with multiple elements was passed, using the first element."),
                    t = t[0]),
                    "undefined" !== typeof document && "string" === typeof t && (t = document.getElementById(t)),
                    !j(t))
                        throw new TypeError("You must pass either a valid element or a valid id.");
                    if ("IFRAME" !== t.nodeName) {
                        var o = t.querySelector("iframe");
                        o && (t = o)
                    }
                    if ("IFRAME" === t.nodeName && !O(t.getAttribute("src") || ""))
                        throw new Error("The player element passed isn\u2019t a Vimeo embed.");
                    if (Z.has(t))
                        return Z.get(t);
                    this._window = t.ownerDocument.defaultView,
                    this.element = t,
                    this.origin = "*";
                    var i = new I((function(e, o) {
                        if (n._onMessage = function(t) {
                            if (O(t.origin) && n.element.contentWindow === t.source) {
                                "*" === n.origin && (n.origin = t.origin);
                                var r = z(t.data);
                                if (r && "error" === r.event && r.data && "ready" === r.data.method) {
                                    var i = new Error(r.data.message);
                                    return i.name = r.data.name,
                                    void o(i)
                                }
                                var a = r && "ready" === r.event
                                  , u = r && "ping" === r.method;
                                if (a || u)
                                    return n.element.setAttribute("data-ready", "true"),
                                    void e();
                                G(n, r)
                            }
                        }
                        ,
                        n._window.addEventListener("message", n._onMessage),
                        "IFRAME" !== n.element.nodeName) {
                            var i = H(t, r);
                            J(S(i), i, t).then((function(e) {
                                var r = Q(e, t);
                                return n.element = r,
                                n._originalElement = t,
                                W(t, r),
                                Z.set(n.element, n),
                                e
                            }
                            )).catch(o)
                        }
                    }
                    ));
                    if (K.set(this, i),
                    Z.set(this.element, this),
                    "IFRAME" === this.element.nodeName && B(this, "ping"),
                    ee.isEnabled) {
                        var a = function() {
                            return ee.exit()
                        };
                        this.fullscreenchangeHandler = function() {
                            ee.isFullscreen ? V(n, "event:exitFullscreen", a) : U(n, "event:exitFullscreen", a),
                            n.ready().then((function() {
                                B(n, "fullscreenchange", ee.isFullscreen)
                            }
                            ))
                        }
                        ,
                        ee.on("fullscreenchange", this.fullscreenchangeHandler)
                    }
                    return this
                }
                return s(e, [{
                    key: "callMethod",
                    value: function(e) {
                        for (var t = this, n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++)
                            r[o - 1] = arguments[o];
                        if (void 0 === e || null === e)
                            throw new TypeError("You must pass a method name.");
                        return new I((function(n, o) {
                            return t.ready().then((function() {
                                V(t, e, {
                                    resolve: n,
                                    reject: o
                                }),
                                0 === r.length ? r = {} : 1 === r.length && (r = r[0]),
                                B(t, e, r)
                            }
                            )).catch(o)
                        }
                        ))
                    }
                }, {
                    key: "get",
                    value: function(e) {
                        var t = this;
                        return new I((function(n, r) {
                            return e = T(e, "get"),
                            t.ready().then((function() {
                                V(t, e, {
                                    resolve: n,
                                    reject: r
                                }),
                                B(t, e)
                            }
                            )).catch(r)
                        }
                        ))
                    }
                }, {
                    key: "set",
                    value: function(e, t) {
                        var n = this;
                        return new I((function(r, o) {
                            if (e = T(e, "set"),
                            void 0 === t || null === t)
                                throw new TypeError("There must be a value to set.");
                            return n.ready().then((function() {
                                V(n, e, {
                                    resolve: r,
                                    reject: o
                                }),
                                B(n, e, t)
                            }
                            )).catch(o)
                        }
                        ))
                    }
                }, {
                    key: "on",
                    value: function(e, t) {
                        if (!e)
                            throw new TypeError("You must pass an event name.");
                        if (!t)
                            throw new TypeError("You must pass a callback function.");
                        if ("function" !== typeof t)
                            throw new TypeError("The callback must be a function.");
                        0 === D(this, "event:".concat(e)).length && this.callMethod("addEventListener", e).catch((function() {}
                        )),
                        V(this, "event:".concat(e), t)
                    }
                }, {
                    key: "off",
                    value: function(e, t) {
                        if (!e)
                            throw new TypeError("You must pass an event name.");
                        if (t && "function" !== typeof t)
                            throw new TypeError("The callback must be a function.");
                        U(this, "event:".concat(e), t) && this.callMethod("removeEventListener", e).catch((function(e) {}
                        ))
                    }
                }, {
                    key: "loadVideo",
                    value: function(e) {
                        return this.callMethod("loadVideo", e)
                    }
                }, {
                    key: "ready",
                    value: function() {
                        var e = K.get(this) || new I((function(e, t) {
                            t(new Error("Unknown player. Probably unloaded."))
                        }
                        ));
                        return I.resolve(e)
                    }
                }, {
                    key: "addCuePoint",
                    value: function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                        return this.callMethod("addCuePoint", {
                            time: e,
                            data: t
                        })
                    }
                }, {
                    key: "removeCuePoint",
                    value: function(e) {
                        return this.callMethod("removeCuePoint", e)
                    }
                }, {
                    key: "enableTextTrack",
                    value: function(e, t) {
                        if (!e)
                            throw new TypeError("You must pass a language.");
                        return this.callMethod("enableTextTrack", {
                            language: e,
                            kind: t
                        })
                    }
                }, {
                    key: "disableTextTrack",
                    value: function() {
                        return this.callMethod("disableTextTrack")
                    }
                }, {
                    key: "pause",
                    value: function() {
                        return this.callMethod("pause")
                    }
                }, {
                    key: "play",
                    value: function() {
                        return this.callMethod("play")
                    }
                }, {
                    key: "requestFullscreen",
                    value: function() {
                        return ee.isEnabled ? ee.request(this.element) : this.callMethod("requestFullscreen")
                    }
                }, {
                    key: "exitFullscreen",
                    value: function() {
                        return ee.isEnabled ? ee.exit() : this.callMethod("exitFullscreen")
                    }
                }, {
                    key: "getFullscreen",
                    value: function() {
                        return ee.isEnabled ? I.resolve(ee.isFullscreen) : this.get("fullscreen")
                    }
                }, {
                    key: "requestPictureInPicture",
                    value: function() {
                        return this.callMethod("requestPictureInPicture")
                    }
                }, {
                    key: "exitPictureInPicture",
                    value: function() {
                        return this.callMethod("exitPictureInPicture")
                    }
                }, {
                    key: "getPictureInPicture",
                    value: function() {
                        return this.get("pictureInPicture")
                    }
                }, {
                    key: "remotePlaybackPrompt",
                    value: function() {
                        return this.callMethod("remotePlaybackPrompt")
                    }
                }, {
                    key: "unload",
                    value: function() {
                        return this.callMethod("unload")
                    }
                }, {
                    key: "destroy",
                    value: function() {
                        var e = this;
                        return new I((function(t) {
                            if (K.delete(e),
                            Z.delete(e.element),
                            e._originalElement && (Z.delete(e._originalElement),
                            e._originalElement.removeAttribute("data-vimeo-initialized")),
                            e.element && "IFRAME" === e.element.nodeName && e.element.parentNode && (e.element.parentNode.parentNode && e._originalElement && e._originalElement !== e.element.parentNode ? e.element.parentNode.parentNode.removeChild(e.element.parentNode) : e.element.parentNode.removeChild(e.element)),
                            e.element && "DIV" === e.element.nodeName && e.element.parentNode) {
                                e.element.removeAttribute("data-vimeo-initialized");
                                var n = e.element.querySelector("iframe");
                                n && n.parentNode && (n.parentNode.parentNode && e._originalElement && e._originalElement !== n.parentNode ? n.parentNode.parentNode.removeChild(n.parentNode) : n.parentNode.removeChild(n))
                            }
                            e._window.removeEventListener("message", e._onMessage),
                            ee.isEnabled && ee.off("fullscreenchange", e.fullscreenchangeHandler),
                            t()
                        }
                        ))
                    }
                }, {
                    key: "getAutopause",
                    value: function() {
                        return this.get("autopause")
                    }
                }, {
                    key: "setAutopause",
                    value: function(e) {
                        return this.set("autopause", e)
                    }
                }, {
                    key: "getBuffered",
                    value: function() {
                        return this.get("buffered")
                    }
                }, {
                    key: "getCameraProps",
                    value: function() {
                        return this.get("cameraProps")
                    }
                }, {
                    key: "setCameraProps",
                    value: function(e) {
                        return this.set("cameraProps", e)
                    }
                }, {
                    key: "getChapters",
                    value: function() {
                        return this.get("chapters")
                    }
                }, {
                    key: "getCurrentChapter",
                    value: function() {
                        return this.get("currentChapter")
                    }
                }, {
                    key: "getColor",
                    value: function() {
                        return this.get("color")
                    }
                }, {
                    key: "getColors",
                    value: function() {
                        return I.all([this.get("colorOne"), this.get("colorTwo"), this.get("colorThree"), this.get("colorFour")])
                    }
                }, {
                    key: "setColor",
                    value: function(e) {
                        return this.set("color", e)
                    }
                }, {
                    key: "setColors",
                    value: function(e) {
                        if (!Array.isArray(e))
                            return new I((function(e, t) {
                                return t(new TypeError("Argument must be an array."))
                            }
                            ));
                        var t = new I((function(e) {
                            return e(null)
                        }
                        ))
                          , n = [e[0] ? this.set("colorOne", e[0]) : t, e[1] ? this.set("colorTwo", e[1]) : t, e[2] ? this.set("colorThree", e[2]) : t, e[3] ? this.set("colorFour", e[3]) : t];
                        return I.all(n)
                    }
                }, {
                    key: "getCuePoints",
                    value: function() {
                        return this.get("cuePoints")
                    }
                }, {
                    key: "getCurrentTime",
                    value: function() {
                        return this.get("currentTime")
                    }
                }, {
                    key: "setCurrentTime",
                    value: function(e) {
                        return this.set("currentTime", e)
                    }
                }, {
                    key: "getDuration",
                    value: function() {
                        return this.get("duration")
                    }
                }, {
                    key: "getEnded",
                    value: function() {
                        return this.get("ended")
                    }
                }, {
                    key: "getLoop",
                    value: function() {
                        return this.get("loop")
                    }
                }, {
                    key: "setLoop",
                    value: function(e) {
                        return this.set("loop", e)
                    }
                }, {
                    key: "setMuted",
                    value: function(e) {
                        return this.set("muted", e)
                    }
                }, {
                    key: "getMuted",
                    value: function() {
                        return this.get("muted")
                    }
                }, {
                    key: "getPaused",
                    value: function() {
                        return this.get("paused")
                    }
                }, {
                    key: "getPlaybackRate",
                    value: function() {
                        return this.get("playbackRate")
                    }
                }, {
                    key: "setPlaybackRate",
                    value: function(e) {
                        return this.set("playbackRate", e)
                    }
                }, {
                    key: "getPlayed",
                    value: function() {
                        return this.get("played")
                    }
                }, {
                    key: "getQualities",
                    value: function() {
                        return this.get("qualities")
                    }
                }, {
                    key: "getQuality",
                    value: function() {
                        return this.get("quality")
                    }
                }, {
                    key: "setQuality",
                    value: function(e) {
                        return this.set("quality", e)
                    }
                }, {
                    key: "getRemotePlaybackAvailability",
                    value: function() {
                        return this.get("remotePlaybackAvailability")
                    }
                }, {
                    key: "getRemotePlaybackState",
                    value: function() {
                        return this.get("remotePlaybackState")
                    }
                }, {
                    key: "getSeekable",
                    value: function() {
                        return this.get("seekable")
                    }
                }, {
                    key: "getSeeking",
                    value: function() {
                        return this.get("seeking")
                    }
                }, {
                    key: "getTextTracks",
                    value: function() {
                        return this.get("textTracks")
                    }
                }, {
                    key: "getVideoEmbedCode",
                    value: function() {
                        return this.get("videoEmbedCode")
                    }
                }, {
                    key: "getVideoId",
                    value: function() {
                        return this.get("videoId")
                    }
                }, {
                    key: "getVideoTitle",
                    value: function() {
                        return this.get("videoTitle")
                    }
                }, {
                    key: "getVideoWidth",
                    value: function() {
                        return this.get("videoWidth")
                    }
                }, {
                    key: "getVideoHeight",
                    value: function() {
                        return this.get("videoHeight")
                    }
                }, {
                    key: "getVideoUrl",
                    value: function() {
                        return this.get("videoUrl")
                    }
                }, {
                    key: "getVolume",
                    value: function() {
                        return this.get("volume")
                    }
                }, {
                    key: "setVolume",
                    value: function(e) {
                        return this.set("volume", e)
                    }
                }, {
                    key: "setTimingSrc",
                    value: function() {
                        var e = a(o().mark((function e(t, n) {
                            var r, i = this;
                            return o().wrap((function(e) {
                                for (; ; )
                                    switch (e.prev = e.next) {
                                    case 0:
                                        if (t) {
                                            e.next = 2;
                                            break
                                        }
                                        throw new TypeError("A Timing Object must be provided.");
                                    case 2:
                                        return e.next = 4,
                                        this.ready();
                                    case 4:
                                        return r = new X(this,t,n),
                                        B(this, "notifyTimingObjectConnect"),
                                        r.addEventListener("disconnect", (function() {
                                            return B(i, "notifyTimingObjectDisconnect")
                                        }
                                        )),
                                        e.abrupt("return", r);
                                    case 8:
                                    case "end":
                                        return e.stop()
                                    }
                            }
                            ), e, this)
                        }
                        )));
                        return function(t, n) {
                            return e.apply(this, arguments)
                        }
                    }()
                }], [{
                    key: "isVimeoUrl",
                    value: function(e) {
                        return O(e)
                    }
                }]),
                e
            }();
            x || (ee = function() {
                var e = function() {
                    for (var e, t = [["requestFullscreen", "exitFullscreen", "fullscreenElement", "fullscreenEnabled", "fullscreenchange", "fullscreenerror"], ["webkitRequestFullscreen", "webkitExitFullscreen", "webkitFullscreenElement", "webkitFullscreenEnabled", "webkitfullscreenchange", "webkitfullscreenerror"], ["webkitRequestFullScreen", "webkitCancelFullScreen", "webkitCurrentFullScreenElement", "webkitCancelFullScreen", "webkitfullscreenchange", "webkitfullscreenerror"], ["mozRequestFullScreen", "mozCancelFullScreen", "mozFullScreenElement", "mozFullScreenEnabled", "mozfullscreenchange", "mozfullscreenerror"], ["msRequestFullscreen", "msExitFullscreen", "msFullscreenElement", "msFullscreenEnabled", "MSFullscreenChange", "MSFullscreenError"]], n = 0, r = t.length, o = {}; n < r; n++)
                        if ((e = t[n]) && e[1]in document) {
                            for (n = 0; n < e.length; n++)
                                o[t[0][n]] = e[n];
                            return o
                        }
                    return !1
                }()
                  , t = {
                    fullscreenchange: e.fullscreenchange,
                    fullscreenerror: e.fullscreenerror
                }
                  , n = {
                    request: function(t) {
                        return new Promise((function(r, o) {
                            var i = function e() {
                                n.off("fullscreenchange", e),
                                r()
                            };
                            n.on("fullscreenchange", i);
                            var a = (t = t || document.documentElement)[e.requestFullscreen]();
                            a instanceof Promise && a.then(i).catch(o)
                        }
                        ))
                    },
                    exit: function() {
                        return new Promise((function(t, r) {
                            if (n.isFullscreen) {
                                var o = function e() {
                                    n.off("fullscreenchange", e),
                                    t()
                                };
                                n.on("fullscreenchange", o);
                                var i = document[e.exitFullscreen]();
                                i instanceof Promise && i.then(o).catch(r)
                            } else
                                t()
                        }
                        ))
                    },
                    on: function(e, n) {
                        var r = t[e];
                        r && document.addEventListener(r, n)
                    },
                    off: function(e, n) {
                        var r = t[e];
                        r && document.removeEventListener(r, n)
                    }
                };
                return Object.defineProperties(n, {
                    isFullscreen: {
                        get: function() {
                            return Boolean(document[e.fullscreenElement])
                        }
                    },
                    element: {
                        enumerable: !0,
                        get: function() {
                            return document[e.fullscreenElement]
                        }
                    },
                    isEnabled: {
                        enumerable: !0,
                        get: function() {
                            return Boolean(document[e.fullscreenEnabled])
                        }
                    }
                }),
                n
            }(),
            function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document
                  , t = [].slice.call(e.querySelectorAll("[data-vimeo-id], [data-vimeo-url]"))
                  , n = function(e) {
                    "console"in window && console.error && console.error("There was an error creating an embed: ".concat(e))
                };
                t.forEach((function(e) {
                    try {
                        if (null !== e.getAttribute("data-vimeo-defer"))
                            return;
                        var t = H(e);
                        J(S(t), t, e).then((function(t) {
                            return Q(t, e)
                        }
                        )).catch(n)
                    } catch (r) {
                        n(r)
                    }
                }
                ))
            }(),
            function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document;
                if (!window.VimeoPlayerResizeEmbeds_) {
                    window.VimeoPlayerResizeEmbeds_ = !0;
                    var t = function(t) {
                        if (O(t.origin) && t.data && "spacechange" === t.data.event) {
                            var n = t.source ? N(t.source, e) : null;
                            n && (n.parentElement.style.paddingBottom = "".concat(t.data.data[0].bottom, "px"))
                        }
                    };
                    window.addEventListener("message", t)
                }
            }(),
            function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document;
                if (!window.VimeoSeoMetadataAppended) {
                    window.VimeoSeoMetadataAppended = !0;
                    var t = function(t) {
                        if (O(t.origin)) {
                            var n = z(t.data);
                            if (n && "ready" === n.event) {
                                var r = t.source ? N(t.source, e) : null;
                                r && C(r.src) && new te(r).callMethod("appendVideoMetadata", window.location.href)
                            }
                        }
                    };
                    window.addEventListener("message", t)
                }
            }(),
            function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document;
                if (!window.VimeoCheckedUrlTimeParam) {
                    window.VimeoCheckedUrlTimeParam = !0;
                    var t = function(e) {
                        "console"in window && console.error && console.error("There was an error getting video Id: ".concat(e))
                    }
                      , n = function(n) {
                        if (O(n.origin)) {
                            var r = z(n.data);
                            if (r && "ready" === r.event) {
                                var o = n.source ? N(n.source, e) : null;
                                if (o && C(o.src)) {
                                    var i = new te(o);
                                    i.getVideoId().then((function(e) {
                                        var t = new RegExp("[?&]vimeo_t_".concat(e, "=([^&#]*)")).exec(window.location.href);
                                        if (t && t[1]) {
                                            var n = decodeURI(t[1]);
                                            i.setCurrentTime(n)
                                        }
                                    }
                                    )).catch(t)
                                }
                            }
                        }
                    };
                    window.addEventListener("message", n)
                }
            }(),
            window.VimeoDRMEmbedsUpdated || (window.VimeoDRMEmbedsUpdated = !0,
            window.addEventListener("message", (function(e) {
                if (O(e.origin)) {
                    var t = z(e.data);
                    if (t && "drminitfailed" === t.event) {
                        var n = e.source ? N(e.source) : null;
                        if (n) {
                            var r = n.getAttribute("allow") || "";
                            if (!r.includes("encrypted-media")) {
                                n.setAttribute("allow", "".concat(r, "; encrypted-media"));
                                var o = new URL(n.getAttribute("src"));
                                return o.searchParams.set("forcereload", "drm"),
                                void n.setAttribute("src", o.toString())
                            }
                        }
                    }
                }
            }
            )))),
            t.a = te
        }
        ).call(this, n("yLpj"))
    }
}]);

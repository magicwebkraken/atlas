function ZC(e, t) {
  for (var n = 0; n < t.length; n++) {
    const i = t[n];
    if (typeof i != "string" && !Array.isArray(i)) {
      for (const o in i)
        if (o !== "default" && !(o in e)) {
          const l = Object.getOwnPropertyDescriptor(i, o);
          l &&
            Object.defineProperty(
              e,
              o,
              l.get ? l : { enumerable: !0, get: () => i[o] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) i(o);
  new MutationObserver((o) => {
    for (const l of o)
      if (l.type === "childList")
        for (const u of l.addedNodes)
          u.tagName === "LINK" && u.rel === "modulepreload" && i(u);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(o) {
    const l = {};
    return (
      o.integrity && (l.integrity = o.integrity),
      o.referrerPolicy && (l.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (l.credentials = "include")
        : o.crossOrigin === "anonymous"
        ? (l.credentials = "omit")
        : (l.credentials = "same-origin"),
      l
    );
  }
  function i(o) {
    if (o.ep) return;
    o.ep = !0;
    const l = n(o);
    fetch(o.href, l);
  }
})();
function Mx(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Md = { exports: {} },
  Ao = {},
  jd = { exports: {} },
  je = {};
var ty;
function XC() {
  if (ty) return je;
  ty = 1;
  var e = Symbol.for("react.element"),
    t = Symbol.for("react.portal"),
    n = Symbol.for("react.fragment"),
    i = Symbol.for("react.strict_mode"),
    o = Symbol.for("react.profiler"),
    l = Symbol.for("react.provider"),
    u = Symbol.for("react.context"),
    d = Symbol.for("react.forward_ref"),
    f = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    m = Symbol.for("react.lazy"),
    y = Symbol.iterator;
  function v(D) {
    return D === null || typeof D != "object"
      ? null
      : ((D = (y && D[y]) || D["@@iterator"]),
        typeof D == "function" ? D : null);
  }
  var C = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    k = Object.assign,
    b = {};
  function P(D, $, _e) {
    (this.props = D),
      (this.context = $),
      (this.refs = b),
      (this.updater = _e || C);
  }
  (P.prototype.isReactComponent = {}),
    (P.prototype.setState = function (D, $) {
      if (typeof D != "object" && typeof D != "function" && D != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, D, $, "setState");
    }),
    (P.prototype.forceUpdate = function (D) {
      this.updater.enqueueForceUpdate(this, D, "forceUpdate");
    });
  function E() {}
  E.prototype = P.prototype;
  function _(D, $, _e) {
    (this.props = D),
      (this.context = $),
      (this.refs = b),
      (this.updater = _e || C);
  }
  var O = (_.prototype = new E());
  (O.constructor = _), k(O, P.prototype), (O.isPureReactComponent = !0);
  var j = Array.isArray,
    L = Object.prototype.hasOwnProperty,
    W = { current: null },
    U = { key: !0, ref: !0, __self: !0, __source: !0 };
  function X(D, $, _e) {
    var Ne,
      Ie = {},
      Le = null,
      Ve = null;
    if ($ != null)
      for (Ne in ($.ref !== void 0 && (Ve = $.ref),
      $.key !== void 0 && (Le = "" + $.key),
      $))
        L.call($, Ne) && !U.hasOwnProperty(Ne) && (Ie[Ne] = $[Ne]);
    var ze = arguments.length - 2;
    if (ze === 1) Ie.children = _e;
    else if (1 < ze) {
      for (var He = Array(ze), Pt = 0; Pt < ze; Pt++)
        He[Pt] = arguments[Pt + 2];
      Ie.children = He;
    }
    if (D && D.defaultProps)
      for (Ne in ((ze = D.defaultProps), ze))
        Ie[Ne] === void 0 && (Ie[Ne] = ze[Ne]);
    return {
      $$typeof: e,
      type: D,
      key: Le,
      ref: Ve,
      props: Ie,
      _owner: W.current,
    };
  }
  function ce(D, $) {
    return {
      $$typeof: e,
      type: D.type,
      key: $,
      ref: D.ref,
      props: D.props,
      _owner: D._owner,
    };
  }
  function he(D) {
    return typeof D == "object" && D !== null && D.$$typeof === e;
  }
  function we(D) {
    var $ = { "=": "=0", ":": "=2" };
    return (
      "$" +
      D.replace(/[=:]/g, function (_e) {
        return $[_e];
      })
    );
  }
  var Y = /\/+/g;
  function ie(D, $) {
    return typeof D == "object" && D !== null && D.key != null
      ? we("" + D.key)
      : $.toString(36);
  }
  function K(D, $, _e, Ne, Ie) {
    var Le = typeof D;
    (Le === "undefined" || Le === "boolean") && (D = null);
    var Ve = !1;
    if (D === null) Ve = !0;
    else
      switch (Le) {
        case "string":
        case "number":
          Ve = !0;
          break;
        case "object":
          switch (D.$$typeof) {
            case e:
            case t:
              Ve = !0;
          }
      }
    if (Ve)
      return (
        (Ve = D),
        (Ie = Ie(Ve)),
        (D = Ne === "" ? "." + ie(Ve, 0) : Ne),
        j(Ie)
          ? ((_e = ""),
            D != null && (_e = D.replace(Y, "$&/") + "/"),
            K(Ie, $, _e, "", function (Pt) {
              return Pt;
            }))
          : Ie != null &&
            (he(Ie) &&
              (Ie = ce(
                Ie,
                _e +
                  (!Ie.key || (Ve && Ve.key === Ie.key)
                    ? ""
                    : ("" + Ie.key).replace(Y, "$&/") + "/") +
                  D
              )),
            $.push(Ie)),
        1
      );
    if (((Ve = 0), (Ne = Ne === "" ? "." : Ne + ":"), j(D)))
      for (var ze = 0; ze < D.length; ze++) {
        Le = D[ze];
        var He = Ne + ie(Le, ze);
        Ve += K(Le, $, _e, He, Ie);
      }
    else if (((He = v(D)), typeof He == "function"))
      for (D = He.call(D), ze = 0; !(Le = D.next()).done; )
        (Le = Le.value), (He = Ne + ie(Le, ze++)), (Ve += K(Le, $, _e, He, Ie));
    else if (Le === "object")
      throw (
        (($ = String(D)),
        Error(
          "Objects are not valid as a React child (found: " +
            ($ === "[object Object]"
              ? "object with keys {" + Object.keys(D).join(", ") + "}"
              : $) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    return Ve;
  }
  function Se(D, $, _e) {
    if (D == null) return D;
    var Ne = [],
      Ie = 0;
    return (
      K(D, Ne, "", "", function (Le) {
        return $.call(_e, Le, Ie++);
      }),
      Ne
    );
  }
  function ge(D) {
    if (D._status === -1) {
      var $ = D._result;
      ($ = $()),
        $.then(
          function (_e) {
            (D._status === 0 || D._status === -1) &&
              ((D._status = 1), (D._result = _e));
          },
          function (_e) {
            (D._status === 0 || D._status === -1) &&
              ((D._status = 2), (D._result = _e));
          }
        ),
        D._status === -1 && ((D._status = 0), (D._result = $));
    }
    if (D._status === 1) return D._result.default;
    throw D._result;
  }
  var se = { current: null },
    z = { transition: null },
    ne = {
      ReactCurrentDispatcher: se,
      ReactCurrentBatchConfig: z,
      ReactCurrentOwner: W,
    };
  function J() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (je.Children = {
      map: Se,
      forEach: function (D, $, _e) {
        Se(
          D,
          function () {
            $.apply(this, arguments);
          },
          _e
        );
      },
      count: function (D) {
        var $ = 0;
        return (
          Se(D, function () {
            $++;
          }),
          $
        );
      },
      toArray: function (D) {
        return (
          Se(D, function ($) {
            return $;
          }) || []
        );
      },
      only: function (D) {
        if (!he(D))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return D;
      },
    }),
    (je.Component = P),
    (je.Fragment = n),
    (je.Profiler = o),
    (je.PureComponent = _),
    (je.StrictMode = i),
    (je.Suspense = f),
    (je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ne),
    (je.act = J),
    (je.cloneElement = function (D, $, _e) {
      if (D == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            D +
            "."
        );
      var Ne = k({}, D.props),
        Ie = D.key,
        Le = D.ref,
        Ve = D._owner;
      if ($ != null) {
        if (
          ($.ref !== void 0 && ((Le = $.ref), (Ve = W.current)),
          $.key !== void 0 && (Ie = "" + $.key),
          D.type && D.type.defaultProps)
        )
          var ze = D.type.defaultProps;
        for (He in $)
          L.call($, He) &&
            !U.hasOwnProperty(He) &&
            (Ne[He] = $[He] === void 0 && ze !== void 0 ? ze[He] : $[He]);
      }
      var He = arguments.length - 2;
      if (He === 1) Ne.children = _e;
      else if (1 < He) {
        ze = Array(He);
        for (var Pt = 0; Pt < He; Pt++) ze[Pt] = arguments[Pt + 2];
        Ne.children = ze;
      }
      return {
        $$typeof: e,
        type: D.type,
        key: Ie,
        ref: Le,
        props: Ne,
        _owner: Ve,
      };
    }),
    (je.createContext = function (D) {
      return (
        (D = {
          $$typeof: u,
          _currentValue: D,
          _currentValue2: D,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (D.Provider = { $$typeof: l, _context: D }),
        (D.Consumer = D)
      );
    }),
    (je.createElement = X),
    (je.createFactory = function (D) {
      var $ = X.bind(null, D);
      return ($.type = D), $;
    }),
    (je.createRef = function () {
      return { current: null };
    }),
    (je.forwardRef = function (D) {
      return { $$typeof: d, render: D };
    }),
    (je.isValidElement = he),
    (je.lazy = function (D) {
      return { $$typeof: m, _payload: { _status: -1, _result: D }, _init: ge };
    }),
    (je.memo = function (D, $) {
      return { $$typeof: p, type: D, compare: $ === void 0 ? null : $ };
    }),
    (je.startTransition = function (D) {
      var $ = z.transition;
      z.transition = {};
      try {
        D();
      } finally {
        z.transition = $;
      }
    }),
    (je.unstable_act = J),
    (je.useCallback = function (D, $) {
      return se.current.useCallback(D, $);
    }),
    (je.useContext = function (D) {
      return se.current.useContext(D);
    }),
    (je.useDebugValue = function () {}),
    (je.useDeferredValue = function (D) {
      return se.current.useDeferredValue(D);
    }),
    (je.useEffect = function (D, $) {
      return se.current.useEffect(D, $);
    }),
    (je.useId = function () {
      return se.current.useId();
    }),
    (je.useImperativeHandle = function (D, $, _e) {
      return se.current.useImperativeHandle(D, $, _e);
    }),
    (je.useInsertionEffect = function (D, $) {
      return se.current.useInsertionEffect(D, $);
    }),
    (je.useLayoutEffect = function (D, $) {
      return se.current.useLayoutEffect(D, $);
    }),
    (je.useMemo = function (D, $) {
      return se.current.useMemo(D, $);
    }),
    (je.useReducer = function (D, $, _e) {
      return se.current.useReducer(D, $, _e);
    }),
    (je.useRef = function (D) {
      return se.current.useRef(D);
    }),
    (je.useState = function (D) {
      return se.current.useState(D);
    }),
    (je.useSyncExternalStore = function (D, $, _e) {
      return se.current.useSyncExternalStore(D, $, _e);
    }),
    (je.useTransition = function () {
      return se.current.useTransition();
    }),
    (je.version = "18.3.1"),
    je
  );
}
var ny;
function bu() {
  return ny || ((ny = 1), (jd.exports = XC())), jd.exports;
}
var ry;
function YC() {
  if (ry) return Ao;
  ry = 1;
  var e = bu(),
    t = Symbol.for("react.element"),
    n = Symbol.for("react.fragment"),
    i = Object.prototype.hasOwnProperty,
    o = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    l = { key: !0, ref: !0, __self: !0, __source: !0 };
  function u(d, f, p) {
    var m,
      y = {},
      v = null,
      C = null;
    p !== void 0 && (v = "" + p),
      f.key !== void 0 && (v = "" + f.key),
      f.ref !== void 0 && (C = f.ref);
    for (m in f) i.call(f, m) && !l.hasOwnProperty(m) && (y[m] = f[m]);
    if (d && d.defaultProps)
      for (m in ((f = d.defaultProps), f)) y[m] === void 0 && (y[m] = f[m]);
    return {
      $$typeof: t,
      type: d,
      key: v,
      ref: C,
      props: y,
      _owner: o.current,
    };
  }
  return (Ao.Fragment = n), (Ao.jsx = u), (Ao.jsxs = u), Ao;
}
var sy;
function JC() {
  return sy || ((sy = 1), (Md.exports = YC())), Md.exports;
}
var w = JC(),
  Rl = {},
  Id = { exports: {} },
  en = {},
  Ld = { exports: {} },
  Vd = {};
var iy;
function eP() {
  return (
    iy ||
      ((iy = 1),
      (function (e) {
        function t(z, ne) {
          var J = z.length;
          z.push(ne);
          e: for (; 0 < J; ) {
            var D = (J - 1) >>> 1,
              $ = z[D];
            if (0 < o($, ne)) (z[D] = ne), (z[J] = $), (J = D);
            else break e;
          }
        }
        function n(z) {
          return z.length === 0 ? null : z[0];
        }
        function i(z) {
          if (z.length === 0) return null;
          var ne = z[0],
            J = z.pop();
          if (J !== ne) {
            z[0] = J;
            e: for (var D = 0, $ = z.length, _e = $ >>> 1; D < _e; ) {
              var Ne = 2 * (D + 1) - 1,
                Ie = z[Ne],
                Le = Ne + 1,
                Ve = z[Le];
              if (0 > o(Ie, J))
                Le < $ && 0 > o(Ve, Ie)
                  ? ((z[D] = Ve), (z[Le] = J), (D = Le))
                  : ((z[D] = Ie), (z[Ne] = J), (D = Ne));
              else if (Le < $ && 0 > o(Ve, J))
                (z[D] = Ve), (z[Le] = J), (D = Le);
              else break e;
            }
          }
          return ne;
        }
        function o(z, ne) {
          var J = z.sortIndex - ne.sortIndex;
          return J !== 0 ? J : z.id - ne.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var l = performance;
          e.unstable_now = function () {
            return l.now();
          };
        } else {
          var u = Date,
            d = u.now();
          e.unstable_now = function () {
            return u.now() - d;
          };
        }
        var f = [],
          p = [],
          m = 1,
          y = null,
          v = 3,
          C = !1,
          k = !1,
          b = !1,
          P = typeof setTimeout == "function" ? setTimeout : null,
          E = typeof clearTimeout == "function" ? clearTimeout : null,
          _ = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function O(z) {
          for (var ne = n(p); ne !== null; ) {
            if (ne.callback === null) i(p);
            else if (ne.startTime <= z)
              i(p), (ne.sortIndex = ne.expirationTime), t(f, ne);
            else break;
            ne = n(p);
          }
        }
        function j(z) {
          if (((b = !1), O(z), !k))
            if (n(f) !== null) (k = !0), ge(L);
            else {
              var ne = n(p);
              ne !== null && se(j, ne.startTime - z);
            }
        }
        function L(z, ne) {
          (k = !1), b && ((b = !1), E(X), (X = -1)), (C = !0);
          var J = v;
          try {
            for (
              O(ne), y = n(f);
              y !== null && (!(y.expirationTime > ne) || (z && !we()));

            ) {
              var D = y.callback;
              if (typeof D == "function") {
                (y.callback = null), (v = y.priorityLevel);
                var $ = D(y.expirationTime <= ne);
                (ne = e.unstable_now()),
                  typeof $ == "function"
                    ? (y.callback = $)
                    : y === n(f) && i(f),
                  O(ne);
              } else i(f);
              y = n(f);
            }
            if (y !== null) var _e = !0;
            else {
              var Ne = n(p);
              Ne !== null && se(j, Ne.startTime - ne), (_e = !1);
            }
            return _e;
          } finally {
            (y = null), (v = J), (C = !1);
          }
        }
        var W = !1,
          U = null,
          X = -1,
          ce = 5,
          he = -1;
        function we() {
          return !(e.unstable_now() - he < ce);
        }
        function Y() {
          if (U !== null) {
            var z = e.unstable_now();
            he = z;
            var ne = !0;
            try {
              ne = U(!0, z);
            } finally {
              ne ? ie() : ((W = !1), (U = null));
            }
          } else W = !1;
        }
        var ie;
        if (typeof _ == "function")
          ie = function () {
            _(Y);
          };
        else if (typeof MessageChannel < "u") {
          var K = new MessageChannel(),
            Se = K.port2;
          (K.port1.onmessage = Y),
            (ie = function () {
              Se.postMessage(null);
            });
        } else
          ie = function () {
            P(Y, 0);
          };
        function ge(z) {
          (U = z), W || ((W = !0), ie());
        }
        function se(z, ne) {
          X = P(function () {
            z(e.unstable_now());
          }, ne);
        }
        (e.unstable_IdlePriority = 5),
          (e.unstable_ImmediatePriority = 1),
          (e.unstable_LowPriority = 4),
          (e.unstable_NormalPriority = 3),
          (e.unstable_Profiling = null),
          (e.unstable_UserBlockingPriority = 2),
          (e.unstable_cancelCallback = function (z) {
            z.callback = null;
          }),
          (e.unstable_continueExecution = function () {
            k || C || ((k = !0), ge(L));
          }),
          (e.unstable_forceFrameRate = function (z) {
            0 > z || 125 < z
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (ce = 0 < z ? Math.floor(1e3 / z) : 5);
          }),
          (e.unstable_getCurrentPriorityLevel = function () {
            return v;
          }),
          (e.unstable_getFirstCallbackNode = function () {
            return n(f);
          }),
          (e.unstable_next = function (z) {
            switch (v) {
              case 1:
              case 2:
              case 3:
                var ne = 3;
                break;
              default:
                ne = v;
            }
            var J = v;
            v = ne;
            try {
              return z();
            } finally {
              v = J;
            }
          }),
          (e.unstable_pauseExecution = function () {}),
          (e.unstable_requestPaint = function () {}),
          (e.unstable_runWithPriority = function (z, ne) {
            switch (z) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                z = 3;
            }
            var J = v;
            v = z;
            try {
              return ne();
            } finally {
              v = J;
            }
          }),
          (e.unstable_scheduleCallback = function (z, ne, J) {
            var D = e.unstable_now();
            switch (
              (typeof J == "object" && J !== null
                ? ((J = J.delay),
                  (J = typeof J == "number" && 0 < J ? D + J : D))
                : (J = D),
              z)
            ) {
              case 1:
                var $ = -1;
                break;
              case 2:
                $ = 250;
                break;
              case 5:
                $ = 1073741823;
                break;
              case 4:
                $ = 1e4;
                break;
              default:
                $ = 5e3;
            }
            return (
              ($ = J + $),
              (z = {
                id: m++,
                callback: ne,
                priorityLevel: z,
                startTime: J,
                expirationTime: $,
                sortIndex: -1,
              }),
              J > D
                ? ((z.sortIndex = J),
                  t(p, z),
                  n(f) === null &&
                    z === n(p) &&
                    (b ? (E(X), (X = -1)) : (b = !0), se(j, J - D)))
                : ((z.sortIndex = $), t(f, z), k || C || ((k = !0), ge(L))),
              z
            );
          }),
          (e.unstable_shouldYield = we),
          (e.unstable_wrapCallback = function (z) {
            var ne = v;
            return function () {
              var J = v;
              v = ne;
              try {
                return z.apply(this, arguments);
              } finally {
                v = J;
              }
            };
          });
      })(Vd)),
    Vd
  );
}
var oy;
function tP() {
  return oy || ((oy = 1), (Ld.exports = eP())), Ld.exports;
}
var ay;
function nP() {
  if (ay) return en;
  ay = 1;
  var e = bu(),
    t = tP();
  function n(r) {
    for (
      var s = "https://reactjs.org/docs/error-decoder.html?invariant=" + r,
        a = 1;
      a < arguments.length;
      a++
    )
      s += "&args[]=" + encodeURIComponent(arguments[a]);
    return (
      "Minified React error #" +
      r +
      "; visit " +
      s +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var i = new Set(),
    o = {};
  function l(r, s) {
    u(r, s), u(r + "Capture", s);
  }
  function u(r, s) {
    for (o[r] = s, r = 0; r < s.length; r++) i.add(s[r]);
  }
  var d = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    f = Object.prototype.hasOwnProperty,
    p =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    m = {},
    y = {};
  function v(r) {
    return f.call(y, r)
      ? !0
      : f.call(m, r)
      ? !1
      : p.test(r)
      ? (y[r] = !0)
      : ((m[r] = !0), !1);
  }
  function C(r, s, a, c) {
    if (a !== null && a.type === 0) return !1;
    switch (typeof s) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return c
          ? !1
          : a !== null
          ? !a.acceptsBooleans
          : ((r = r.toLowerCase().slice(0, 5)), r !== "data-" && r !== "aria-");
      default:
        return !1;
    }
  }
  function k(r, s, a, c) {
    if (s === null || typeof s > "u" || C(r, s, a, c)) return !0;
    if (c) return !1;
    if (a !== null)
      switch (a.type) {
        case 3:
          return !s;
        case 4:
          return s === !1;
        case 5:
          return isNaN(s);
        case 6:
          return isNaN(s) || 1 > s;
      }
    return !1;
  }
  function b(r, s, a, c, h, g, x) {
    (this.acceptsBooleans = s === 2 || s === 3 || s === 4),
      (this.attributeName = c),
      (this.attributeNamespace = h),
      (this.mustUseProperty = a),
      (this.propertyName = r),
      (this.type = s),
      (this.sanitizeURL = g),
      (this.removeEmptyString = x);
  }
  var P = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (r) {
      P[r] = new b(r, 0, !1, r, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (r) {
      var s = r[0];
      P[s] = new b(s, 1, !1, r[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (
      r
    ) {
      P[r] = new b(r, 2, !1, r.toLowerCase(), null, !1, !1);
    }),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (r) {
      P[r] = new b(r, 2, !1, r, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (r) {
        P[r] = new b(r, 3, !1, r.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (r) {
      P[r] = new b(r, 3, !0, r, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (r) {
      P[r] = new b(r, 4, !1, r, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (r) {
      P[r] = new b(r, 6, !1, r, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (r) {
      P[r] = new b(r, 5, !1, r.toLowerCase(), null, !1, !1);
    });
  var E = /[\-:]([a-z])/g;
  function _(r) {
    return r[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (r) {
      var s = r.replace(E, _);
      P[s] = new b(s, 1, !1, r, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (r) {
        var s = r.replace(E, _);
        P[s] = new b(s, 1, !1, r, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (r) {
      var s = r.replace(E, _);
      P[s] = new b(s, 1, !1, r, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (r) {
      P[r] = new b(r, 1, !1, r.toLowerCase(), null, !1, !1);
    }),
    (P.xlinkHref = new b(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1
    )),
    ["src", "href", "action", "formAction"].forEach(function (r) {
      P[r] = new b(r, 1, !1, r.toLowerCase(), null, !0, !0);
    });
  function O(r, s, a, c) {
    var h = P.hasOwnProperty(s) ? P[s] : null;
    (h !== null
      ? h.type !== 0
      : c ||
        !(2 < s.length) ||
        (s[0] !== "o" && s[0] !== "O") ||
        (s[1] !== "n" && s[1] !== "N")) &&
      (k(s, a, h, c) && (a = null),
      c || h === null
        ? v(s) &&
          (a === null ? r.removeAttribute(s) : r.setAttribute(s, "" + a))
        : h.mustUseProperty
        ? (r[h.propertyName] = a === null ? (h.type === 3 ? !1 : "") : a)
        : ((s = h.attributeName),
          (c = h.attributeNamespace),
          a === null
            ? r.removeAttribute(s)
            : ((h = h.type),
              (a = h === 3 || (h === 4 && a === !0) ? "" : "" + a),
              c ? r.setAttributeNS(c, s, a) : r.setAttribute(s, a))));
  }
  var j = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    L = Symbol.for("react.element"),
    W = Symbol.for("react.portal"),
    U = Symbol.for("react.fragment"),
    X = Symbol.for("react.strict_mode"),
    ce = Symbol.for("react.profiler"),
    he = Symbol.for("react.provider"),
    we = Symbol.for("react.context"),
    Y = Symbol.for("react.forward_ref"),
    ie = Symbol.for("react.suspense"),
    K = Symbol.for("react.suspense_list"),
    Se = Symbol.for("react.memo"),
    ge = Symbol.for("react.lazy"),
    se = Symbol.for("react.offscreen"),
    z = Symbol.iterator;
  function ne(r) {
    return r === null || typeof r != "object"
      ? null
      : ((r = (z && r[z]) || r["@@iterator"]),
        typeof r == "function" ? r : null);
  }
  var J = Object.assign,
    D;
  function $(r) {
    if (D === void 0)
      try {
        throw Error();
      } catch (a) {
        var s = a.stack.trim().match(/\n( *(at )?)/);
        D = (s && s[1]) || "";
      }
    return (
      `
` +
      D +
      r
    );
  }
  var _e = !1;
  function Ne(r, s) {
    if (!r || _e) return "";
    _e = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (s)
        if (
          ((s = function () {
            throw Error();
          }),
          Object.defineProperty(s.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(s, []);
          } catch (F) {
            var c = F;
          }
          Reflect.construct(r, [], s);
        } else {
          try {
            s.call();
          } catch (F) {
            c = F;
          }
          r.call(s.prototype);
        }
      else {
        try {
          throw Error();
        } catch (F) {
          c = F;
        }
        r();
      }
    } catch (F) {
      if (F && c && typeof F.stack == "string") {
        for (
          var h = F.stack.split(`
`),
            g = c.stack.split(`
`),
            x = h.length - 1,
            T = g.length - 1;
          1 <= x && 0 <= T && h[x] !== g[T];

        )
          T--;
        for (; 1 <= x && 0 <= T; x--, T--)
          if (h[x] !== g[T]) {
            if (x !== 1 || T !== 1)
              do
                if ((x--, T--, 0 > T || h[x] !== g[T])) {
                  var N =
                    `
` + h[x].replace(" at new ", " at ");
                  return (
                    r.displayName &&
                      N.includes("<anonymous>") &&
                      (N = N.replace("<anonymous>", r.displayName)),
                    N
                  );
                }
              while (1 <= x && 0 <= T);
            break;
          }
      }
    } finally {
      (_e = !1), (Error.prepareStackTrace = a);
    }
    return (r = r ? r.displayName || r.name : "") ? $(r) : "";
  }
  function Ie(r) {
    switch (r.tag) {
      case 5:
        return $(r.type);
      case 16:
        return $("Lazy");
      case 13:
        return $("Suspense");
      case 19:
        return $("SuspenseList");
      case 0:
      case 2:
      case 15:
        return (r = Ne(r.type, !1)), r;
      case 11:
        return (r = Ne(r.type.render, !1)), r;
      case 1:
        return (r = Ne(r.type, !0)), r;
      default:
        return "";
    }
  }
  function Le(r) {
    if (r == null) return null;
    if (typeof r == "function") return r.displayName || r.name || null;
    if (typeof r == "string") return r;
    switch (r) {
      case U:
        return "Fragment";
      case W:
        return "Portal";
      case ce:
        return "Profiler";
      case X:
        return "StrictMode";
      case ie:
        return "Suspense";
      case K:
        return "SuspenseList";
    }
    if (typeof r == "object")
      switch (r.$$typeof) {
        case we:
          return (r.displayName || "Context") + ".Consumer";
        case he:
          return (r._context.displayName || "Context") + ".Provider";
        case Y:
          var s = r.render;
          return (
            (r = r.displayName),
            r ||
              ((r = s.displayName || s.name || ""),
              (r = r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef")),
            r
          );
        case Se:
          return (
            (s = r.displayName || null), s !== null ? s : Le(r.type) || "Memo"
          );
        case ge:
          (s = r._payload), (r = r._init);
          try {
            return Le(r(s));
          } catch {}
      }
    return null;
  }
  function Ve(r) {
    var s = r.type;
    switch (r.tag) {
      case 24:
        return "Cache";
      case 9:
        return (s.displayName || "Context") + ".Consumer";
      case 10:
        return (s._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (r = s.render),
          (r = r.displayName || r.name || ""),
          s.displayName || (r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return s;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Le(s);
      case 8:
        return s === X ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof s == "function") return s.displayName || s.name || null;
        if (typeof s == "string") return s;
    }
    return null;
  }
  function ze(r) {
    switch (typeof r) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return r;
      case "object":
        return r;
      default:
        return "";
    }
  }
  function He(r) {
    var s = r.type;
    return (
      (r = r.nodeName) &&
      r.toLowerCase() === "input" &&
      (s === "checkbox" || s === "radio")
    );
  }
  function Pt(r) {
    var s = He(r) ? "checked" : "value",
      a = Object.getOwnPropertyDescriptor(r.constructor.prototype, s),
      c = "" + r[s];
    if (
      !r.hasOwnProperty(s) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var h = a.get,
        g = a.set;
      return (
        Object.defineProperty(r, s, {
          configurable: !0,
          get: function () {
            return h.call(this);
          },
          set: function (x) {
            (c = "" + x), g.call(this, x);
          },
        }),
        Object.defineProperty(r, s, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return c;
          },
          setValue: function (x) {
            c = "" + x;
          },
          stopTracking: function () {
            (r._valueTracker = null), delete r[s];
          },
        }
      );
    }
  }
  function Bn(r) {
    r._valueTracker || (r._valueTracker = Pt(r));
  }
  function os(r) {
    if (!r) return !1;
    var s = r._valueTracker;
    if (!s) return !0;
    var a = s.getValue(),
      c = "";
    return (
      r && (c = He(r) ? (r.checked ? "true" : "false") : r.value),
      (r = c),
      r !== a ? (s.setValue(r), !0) : !1
    );
  }
  function Cn(r) {
    if (
      ((r = r || (typeof document < "u" ? document : void 0)), typeof r > "u")
    )
      return null;
    try {
      return r.activeElement || r.body;
    } catch {
      return r.body;
    }
  }
  function Is(r, s) {
    var a = s.checked;
    return J({}, s, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: a ?? r._wrapperState.initialChecked,
    });
  }
  function ba(r, s) {
    var a = s.defaultValue == null ? "" : s.defaultValue,
      c = s.checked != null ? s.checked : s.defaultChecked;
    (a = ze(s.value != null ? s.value : a)),
      (r._wrapperState = {
        initialChecked: c,
        initialValue: a,
        controlled:
          s.type === "checkbox" || s.type === "radio"
            ? s.checked != null
            : s.value != null,
      });
  }
  function $i(r, s) {
    (s = s.checked), s != null && O(r, "checked", s, !1);
  }
  function Ls(r, s) {
    $i(r, s);
    var a = ze(s.value),
      c = s.type;
    if (a != null)
      c === "number"
        ? ((a === 0 && r.value === "") || r.value != a) && (r.value = "" + a)
        : r.value !== "" + a && (r.value = "" + a);
    else if (c === "submit" || c === "reset") {
      r.removeAttribute("value");
      return;
    }
    s.hasOwnProperty("value")
      ? Wi(r, s.type, a)
      : s.hasOwnProperty("defaultValue") && Wi(r, s.type, ze(s.defaultValue)),
      s.checked == null &&
        s.defaultChecked != null &&
        (r.defaultChecked = !!s.defaultChecked);
  }
  function Ca(r, s, a) {
    if (s.hasOwnProperty("value") || s.hasOwnProperty("defaultValue")) {
      var c = s.type;
      if (
        !(
          (c !== "submit" && c !== "reset") ||
          (s.value !== void 0 && s.value !== null)
        )
      )
        return;
      (s = "" + r._wrapperState.initialValue),
        a || s === r.value || (r.value = s),
        (r.defaultValue = s);
    }
    (a = r.name),
      a !== "" && (r.name = ""),
      (r.defaultChecked = !!r._wrapperState.initialChecked),
      a !== "" && (r.name = a);
  }
  function Wi(r, s, a) {
    (s !== "number" || Cn(r.ownerDocument) !== r) &&
      (a == null
        ? (r.defaultValue = "" + r._wrapperState.initialValue)
        : r.defaultValue !== "" + a && (r.defaultValue = "" + a));
  }
  var Vs = Array.isArray;
  function rr(r, s, a, c) {
    if (((r = r.options), s)) {
      s = {};
      for (var h = 0; h < a.length; h++) s["$" + a[h]] = !0;
      for (a = 0; a < r.length; a++)
        (h = s.hasOwnProperty("$" + r[a].value)),
          r[a].selected !== h && (r[a].selected = h),
          h && c && (r[a].defaultSelected = !0);
    } else {
      for (a = "" + ze(a), s = null, h = 0; h < r.length; h++) {
        if (r[h].value === a) {
          (r[h].selected = !0), c && (r[h].defaultSelected = !0);
          return;
        }
        s !== null || r[h].disabled || (s = r[h]);
      }
      s !== null && (s.selected = !0);
    }
  }
  function A(r, s) {
    if (s.dangerouslySetInnerHTML != null) throw Error(n(91));
    return J({}, s, {
      value: void 0,
      defaultValue: void 0,
      children: "" + r._wrapperState.initialValue,
    });
  }
  function V(r, s) {
    var a = s.value;
    if (a == null) {
      if (((a = s.children), (s = s.defaultValue), a != null)) {
        if (s != null) throw Error(n(92));
        if (Vs(a)) {
          if (1 < a.length) throw Error(n(93));
          a = a[0];
        }
        s = a;
      }
      s == null && (s = ""), (a = s);
    }
    r._wrapperState = { initialValue: ze(a) };
  }
  function B(r, s) {
    var a = ze(s.value),
      c = ze(s.defaultValue);
    a != null &&
      ((a = "" + a),
      a !== r.value && (r.value = a),
      s.defaultValue == null && r.defaultValue !== a && (r.defaultValue = a)),
      c != null && (r.defaultValue = "" + c);
  }
  function le(r) {
    var s = r.textContent;
    s === r._wrapperState.initialValue &&
      s !== "" &&
      s !== null &&
      (r.value = s);
  }
  function re(r) {
    switch (r) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ee(r, s) {
    return r == null || r === "http://www.w3.org/1999/xhtml"
      ? re(s)
      : r === "http://www.w3.org/2000/svg" && s === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : r;
  }
  var fe,
    Fe = (function (r) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (s, a, c, h) {
            MSApp.execUnsafeLocalFunction(function () {
              return r(s, a, c, h);
            });
          }
        : r;
    })(function (r, s) {
      if (r.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in r)
        r.innerHTML = s;
      else {
        for (
          fe = fe || document.createElement("div"),
            fe.innerHTML = "<svg>" + s.valueOf().toString() + "</svg>",
            s = fe.firstChild;
          r.firstChild;

        )
          r.removeChild(r.firstChild);
        for (; s.firstChild; ) r.appendChild(s.firstChild);
      }
    });
  function Ge(r, s) {
    if (s) {
      var a = r.firstChild;
      if (a && a === r.lastChild && a.nodeType === 3) {
        a.nodeValue = s;
        return;
      }
    }
    r.textContent = s;
  }
  var ot = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    qu = ["Webkit", "ms", "Moz", "O"];
  Object.keys(ot).forEach(function (r) {
    qu.forEach(function (s) {
      (s = s + r.charAt(0).toUpperCase() + r.substring(1)), (ot[s] = ot[r]);
    });
  });
  function Fs(r, s, a) {
    return s == null || typeof s == "boolean" || s === ""
      ? ""
      : a || typeof s != "number" || s === 0 || (ot.hasOwnProperty(r) && ot[r])
      ? ("" + s).trim()
      : s + "px";
  }
  function zs(r, s) {
    r = r.style;
    for (var a in s)
      if (s.hasOwnProperty(a)) {
        var c = a.indexOf("--") === 0,
          h = Fs(a, s[a], c);
        a === "float" && (a = "cssFloat"), c ? r.setProperty(a, h) : (r[a] = h);
      }
  }
  var Ku = J(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    }
  );
  function Bs(r, s) {
    if (s) {
      if (Ku[r] && (s.children != null || s.dangerouslySetInnerHTML != null))
        throw Error(n(137, r));
      if (s.dangerouslySetInnerHTML != null) {
        if (s.children != null) throw Error(n(60));
        if (
          typeof s.dangerouslySetInnerHTML != "object" ||
          !("__html" in s.dangerouslySetInnerHTML)
        )
          throw Error(n(61));
      }
      if (s.style != null && typeof s.style != "object") throw Error(n(62));
    }
  }
  function Hi(r, s) {
    if (r.indexOf("-") === -1) return typeof s.is == "string";
    switch (r) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Us = null;
  function Gu(r) {
    return (
      (r = r.target || r.srcElement || window),
      r.correspondingUseElement && (r = r.correspondingUseElement),
      r.nodeType === 3 ? r.parentNode : r
    );
  }
  var Zu = null,
    $s = null,
    Ws = null;
  function vp(r) {
    if ((r = po(r))) {
      if (typeof Zu != "function") throw Error(n(280));
      var s = r.stateNode;
      s && ((s = Qa(s)), Zu(r.stateNode, r.type, s));
    }
  }
  function xp(r) {
    $s ? (Ws ? Ws.push(r) : (Ws = [r])) : ($s = r);
  }
  function wp() {
    if ($s) {
      var r = $s,
        s = Ws;
      if (((Ws = $s = null), vp(r), s)) for (r = 0; r < s.length; r++) vp(s[r]);
    }
  }
  function Sp(r, s) {
    return r(s);
  }
  function bp() {}
  var Xu = !1;
  function Cp(r, s, a) {
    if (Xu) return r(s, a);
    Xu = !0;
    try {
      return Sp(r, s, a);
    } finally {
      (Xu = !1), ($s !== null || Ws !== null) && (bp(), wp());
    }
  }
  function Qi(r, s) {
    var a = r.stateNode;
    if (a === null) return null;
    var c = Qa(a);
    if (c === null) return null;
    a = c[s];
    e: switch (s) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (c = !c.disabled) ||
          ((r = r.type),
          (c = !(
            r === "button" ||
            r === "input" ||
            r === "select" ||
            r === "textarea"
          ))),
          (r = !c);
        break e;
      default:
        r = !1;
    }
    if (r) return null;
    if (a && typeof a != "function") throw Error(n(231, s, typeof a));
    return a;
  }
  var Yu = !1;
  if (d)
    try {
      var qi = {};
      Object.defineProperty(qi, "passive", {
        get: function () {
          Yu = !0;
        },
      }),
        window.addEventListener("test", qi, qi),
        window.removeEventListener("test", qi, qi);
    } catch {
      Yu = !1;
    }
  function n1(r, s, a, c, h, g, x, T, N) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      s.apply(a, F);
    } catch (q) {
      this.onError(q);
    }
  }
  var Ki = !1,
    Pa = null,
    Ta = !1,
    Ju = null,
    r1 = {
      onError: function (r) {
        (Ki = !0), (Pa = r);
      },
    };
  function s1(r, s, a, c, h, g, x, T, N) {
    (Ki = !1), (Pa = null), n1.apply(r1, arguments);
  }
  function i1(r, s, a, c, h, g, x, T, N) {
    if ((s1.apply(this, arguments), Ki)) {
      if (Ki) {
        var F = Pa;
        (Ki = !1), (Pa = null);
      } else throw Error(n(198));
      Ta || ((Ta = !0), (Ju = F));
    }
  }
  function as(r) {
    var s = r,
      a = r;
    if (r.alternate) for (; s.return; ) s = s.return;
    else {
      r = s;
      do (s = r), (s.flags & 4098) !== 0 && (a = s.return), (r = s.return);
      while (r);
    }
    return s.tag === 3 ? a : null;
  }
  function Pp(r) {
    if (r.tag === 13) {
      var s = r.memoizedState;
      if (
        (s === null && ((r = r.alternate), r !== null && (s = r.memoizedState)),
        s !== null)
      )
        return s.dehydrated;
    }
    return null;
  }
  function Tp(r) {
    if (as(r) !== r) throw Error(n(188));
  }
  function o1(r) {
    var s = r.alternate;
    if (!s) {
      if (((s = as(r)), s === null)) throw Error(n(188));
      return s !== r ? null : r;
    }
    for (var a = r, c = s; ; ) {
      var h = a.return;
      if (h === null) break;
      var g = h.alternate;
      if (g === null) {
        if (((c = h.return), c !== null)) {
          a = c;
          continue;
        }
        break;
      }
      if (h.child === g.child) {
        for (g = h.child; g; ) {
          if (g === a) return Tp(h), r;
          if (g === c) return Tp(h), s;
          g = g.sibling;
        }
        throw Error(n(188));
      }
      if (a.return !== c.return) (a = h), (c = g);
      else {
        for (var x = !1, T = h.child; T; ) {
          if (T === a) {
            (x = !0), (a = h), (c = g);
            break;
          }
          if (T === c) {
            (x = !0), (c = h), (a = g);
            break;
          }
          T = T.sibling;
        }
        if (!x) {
          for (T = g.child; T; ) {
            if (T === a) {
              (x = !0), (a = g), (c = h);
              break;
            }
            if (T === c) {
              (x = !0), (c = g), (a = h);
              break;
            }
            T = T.sibling;
          }
          if (!x) throw Error(n(189));
        }
      }
      if (a.alternate !== c) throw Error(n(190));
    }
    if (a.tag !== 3) throw Error(n(188));
    return a.stateNode.current === a ? r : s;
  }
  function _p(r) {
    return (r = o1(r)), r !== null ? kp(r) : null;
  }
  function kp(r) {
    if (r.tag === 5 || r.tag === 6) return r;
    for (r = r.child; r !== null; ) {
      var s = kp(r);
      if (s !== null) return s;
      r = r.sibling;
    }
    return null;
  }
  var Ep = t.unstable_scheduleCallback,
    Ap = t.unstable_cancelCallback,
    a1 = t.unstable_shouldYield,
    l1 = t.unstable_requestPaint,
    ft = t.unstable_now,
    u1 = t.unstable_getCurrentPriorityLevel,
    ec = t.unstable_ImmediatePriority,
    Np = t.unstable_UserBlockingPriority,
    _a = t.unstable_NormalPriority,
    c1 = t.unstable_LowPriority,
    Rp = t.unstable_IdlePriority,
    ka = null,
    Un = null;
  function d1(r) {
    if (Un && typeof Un.onCommitFiberRoot == "function")
      try {
        Un.onCommitFiberRoot(ka, r, void 0, (r.current.flags & 128) === 128);
      } catch {}
  }
  var Pn = Math.clz32 ? Math.clz32 : p1,
    f1 = Math.log,
    h1 = Math.LN2;
  function p1(r) {
    return (r >>>= 0), r === 0 ? 32 : (31 - ((f1(r) / h1) | 0)) | 0;
  }
  var Ea = 64,
    Aa = 4194304;
  function Gi(r) {
    switch (r & -r) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return r & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return r & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return r;
    }
  }
  function Na(r, s) {
    var a = r.pendingLanes;
    if (a === 0) return 0;
    var c = 0,
      h = r.suspendedLanes,
      g = r.pingedLanes,
      x = a & 268435455;
    if (x !== 0) {
      var T = x & ~h;
      T !== 0 ? (c = Gi(T)) : ((g &= x), g !== 0 && (c = Gi(g)));
    } else (x = a & ~h), x !== 0 ? (c = Gi(x)) : g !== 0 && (c = Gi(g));
    if (c === 0) return 0;
    if (
      s !== 0 &&
      s !== c &&
      (s & h) === 0 &&
      ((h = c & -c), (g = s & -s), h >= g || (h === 16 && (g & 4194240) !== 0))
    )
      return s;
    if (((c & 4) !== 0 && (c |= a & 16), (s = r.entangledLanes), s !== 0))
      for (r = r.entanglements, s &= c; 0 < s; )
        (a = 31 - Pn(s)), (h = 1 << a), (c |= r[a]), (s &= ~h);
    return c;
  }
  function m1(r, s) {
    switch (r) {
      case 1:
      case 2:
      case 4:
        return s + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return s + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function g1(r, s) {
    for (
      var a = r.suspendedLanes,
        c = r.pingedLanes,
        h = r.expirationTimes,
        g = r.pendingLanes;
      0 < g;

    ) {
      var x = 31 - Pn(g),
        T = 1 << x,
        N = h[x];
      N === -1
        ? ((T & a) === 0 || (T & c) !== 0) && (h[x] = m1(T, s))
        : N <= s && (r.expiredLanes |= T),
        (g &= ~T);
    }
  }
  function tc(r) {
    return (
      (r = r.pendingLanes & -1073741825),
      r !== 0 ? r : r & 1073741824 ? 1073741824 : 0
    );
  }
  function Dp() {
    var r = Ea;
    return (Ea <<= 1), (Ea & 4194240) === 0 && (Ea = 64), r;
  }
  function nc(r) {
    for (var s = [], a = 0; 31 > a; a++) s.push(r);
    return s;
  }
  function Zi(r, s, a) {
    (r.pendingLanes |= s),
      s !== 536870912 && ((r.suspendedLanes = 0), (r.pingedLanes = 0)),
      (r = r.eventTimes),
      (s = 31 - Pn(s)),
      (r[s] = a);
  }
  function y1(r, s) {
    var a = r.pendingLanes & ~s;
    (r.pendingLanes = s),
      (r.suspendedLanes = 0),
      (r.pingedLanes = 0),
      (r.expiredLanes &= s),
      (r.mutableReadLanes &= s),
      (r.entangledLanes &= s),
      (s = r.entanglements);
    var c = r.eventTimes;
    for (r = r.expirationTimes; 0 < a; ) {
      var h = 31 - Pn(a),
        g = 1 << h;
      (s[h] = 0), (c[h] = -1), (r[h] = -1), (a &= ~g);
    }
  }
  function rc(r, s) {
    var a = (r.entangledLanes |= s);
    for (r = r.entanglements; a; ) {
      var c = 31 - Pn(a),
        h = 1 << c;
      (h & s) | (r[c] & s) && (r[c] |= s), (a &= ~h);
    }
  }
  var Ke = 0;
  function Op(r) {
    return (
      (r &= -r),
      1 < r ? (4 < r ? ((r & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var Mp,
    sc,
    jp,
    Ip,
    Lp,
    ic = !1,
    Ra = [],
    Tr = null,
    _r = null,
    kr = null,
    Xi = new Map(),
    Yi = new Map(),
    Er = [],
    v1 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " "
      );
  function Vp(r, s) {
    switch (r) {
      case "focusin":
      case "focusout":
        Tr = null;
        break;
      case "dragenter":
      case "dragleave":
        _r = null;
        break;
      case "mouseover":
      case "mouseout":
        kr = null;
        break;
      case "pointerover":
      case "pointerout":
        Xi.delete(s.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Yi.delete(s.pointerId);
    }
  }
  function Ji(r, s, a, c, h, g) {
    return r === null || r.nativeEvent !== g
      ? ((r = {
          blockedOn: s,
          domEventName: a,
          eventSystemFlags: c,
          nativeEvent: g,
          targetContainers: [h],
        }),
        s !== null && ((s = po(s)), s !== null && sc(s)),
        r)
      : ((r.eventSystemFlags |= c),
        (s = r.targetContainers),
        h !== null && s.indexOf(h) === -1 && s.push(h),
        r);
  }
  function x1(r, s, a, c, h) {
    switch (s) {
      case "focusin":
        return (Tr = Ji(Tr, r, s, a, c, h)), !0;
      case "dragenter":
        return (_r = Ji(_r, r, s, a, c, h)), !0;
      case "mouseover":
        return (kr = Ji(kr, r, s, a, c, h)), !0;
      case "pointerover":
        var g = h.pointerId;
        return Xi.set(g, Ji(Xi.get(g) || null, r, s, a, c, h)), !0;
      case "gotpointercapture":
        return (
          (g = h.pointerId), Yi.set(g, Ji(Yi.get(g) || null, r, s, a, c, h)), !0
        );
    }
    return !1;
  }
  function Fp(r) {
    var s = ls(r.target);
    if (s !== null) {
      var a = as(s);
      if (a !== null) {
        if (((s = a.tag), s === 13)) {
          if (((s = Pp(a)), s !== null)) {
            (r.blockedOn = s),
              Lp(r.priority, function () {
                jp(a);
              });
            return;
          }
        } else if (s === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          r.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    r.blockedOn = null;
  }
  function Da(r) {
    if (r.blockedOn !== null) return !1;
    for (var s = r.targetContainers; 0 < s.length; ) {
      var a = ac(r.domEventName, r.eventSystemFlags, s[0], r.nativeEvent);
      if (a === null) {
        a = r.nativeEvent;
        var c = new a.constructor(a.type, a);
        (Us = c), a.target.dispatchEvent(c), (Us = null);
      } else return (s = po(a)), s !== null && sc(s), (r.blockedOn = a), !1;
      s.shift();
    }
    return !0;
  }
  function zp(r, s, a) {
    Da(r) && a.delete(s);
  }
  function w1() {
    (ic = !1),
      Tr !== null && Da(Tr) && (Tr = null),
      _r !== null && Da(_r) && (_r = null),
      kr !== null && Da(kr) && (kr = null),
      Xi.forEach(zp),
      Yi.forEach(zp);
  }
  function eo(r, s) {
    r.blockedOn === s &&
      ((r.blockedOn = null),
      ic ||
        ((ic = !0),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, w1)));
  }
  function to(r) {
    function s(h) {
      return eo(h, r);
    }
    if (0 < Ra.length) {
      eo(Ra[0], r);
      for (var a = 1; a < Ra.length; a++) {
        var c = Ra[a];
        c.blockedOn === r && (c.blockedOn = null);
      }
    }
    for (
      Tr !== null && eo(Tr, r),
        _r !== null && eo(_r, r),
        kr !== null && eo(kr, r),
        Xi.forEach(s),
        Yi.forEach(s),
        a = 0;
      a < Er.length;
      a++
    )
      (c = Er[a]), c.blockedOn === r && (c.blockedOn = null);
    for (; 0 < Er.length && ((a = Er[0]), a.blockedOn === null); )
      Fp(a), a.blockedOn === null && Er.shift();
  }
  var Hs = j.ReactCurrentBatchConfig,
    Oa = !0;
  function S1(r, s, a, c) {
    var h = Ke,
      g = Hs.transition;
    Hs.transition = null;
    try {
      (Ke = 1), oc(r, s, a, c);
    } finally {
      (Ke = h), (Hs.transition = g);
    }
  }
  function b1(r, s, a, c) {
    var h = Ke,
      g = Hs.transition;
    Hs.transition = null;
    try {
      (Ke = 4), oc(r, s, a, c);
    } finally {
      (Ke = h), (Hs.transition = g);
    }
  }
  function oc(r, s, a, c) {
    if (Oa) {
      var h = ac(r, s, a, c);
      if (h === null) Pc(r, s, c, Ma, a), Vp(r, c);
      else if (x1(h, r, s, a, c)) c.stopPropagation();
      else if ((Vp(r, c), s & 4 && -1 < v1.indexOf(r))) {
        for (; h !== null; ) {
          var g = po(h);
          if (
            (g !== null && Mp(g),
            (g = ac(r, s, a, c)),
            g === null && Pc(r, s, c, Ma, a),
            g === h)
          )
            break;
          h = g;
        }
        h !== null && c.stopPropagation();
      } else Pc(r, s, c, null, a);
    }
  }
  var Ma = null;
  function ac(r, s, a, c) {
    if (((Ma = null), (r = Gu(c)), (r = ls(r)), r !== null))
      if (((s = as(r)), s === null)) r = null;
      else if (((a = s.tag), a === 13)) {
        if (((r = Pp(s)), r !== null)) return r;
        r = null;
      } else if (a === 3) {
        if (s.stateNode.current.memoizedState.isDehydrated)
          return s.tag === 3 ? s.stateNode.containerInfo : null;
        r = null;
      } else s !== r && (r = null);
    return (Ma = r), null;
  }
  function Bp(r) {
    switch (r) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (u1()) {
          case ec:
            return 1;
          case Np:
            return 4;
          case _a:
          case c1:
            return 16;
          case Rp:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ar = null,
    lc = null,
    ja = null;
  function Up() {
    if (ja) return ja;
    var r,
      s = lc,
      a = s.length,
      c,
      h = "value" in Ar ? Ar.value : Ar.textContent,
      g = h.length;
    for (r = 0; r < a && s[r] === h[r]; r++);
    var x = a - r;
    for (c = 1; c <= x && s[a - c] === h[g - c]; c++);
    return (ja = h.slice(r, 1 < c ? 1 - c : void 0));
  }
  function Ia(r) {
    var s = r.keyCode;
    return (
      "charCode" in r
        ? ((r = r.charCode), r === 0 && s === 13 && (r = 13))
        : (r = s),
      r === 10 && (r = 13),
      32 <= r || r === 13 ? r : 0
    );
  }
  function La() {
    return !0;
  }
  function $p() {
    return !1;
  }
  function tn(r) {
    function s(a, c, h, g, x) {
      (this._reactName = a),
        (this._targetInst = h),
        (this.type = c),
        (this.nativeEvent = g),
        (this.target = x),
        (this.currentTarget = null);
      for (var T in r)
        r.hasOwnProperty(T) && ((a = r[T]), (this[T] = a ? a(g) : g[T]));
      return (
        (this.isDefaultPrevented = (
          g.defaultPrevented != null ? g.defaultPrevented : g.returnValue === !1
        )
          ? La
          : $p),
        (this.isPropagationStopped = $p),
        this
      );
    }
    return (
      J(s.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = La));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = La));
        },
        persist: function () {},
        isPersistent: La,
      }),
      s
    );
  }
  var Qs = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (r) {
        return r.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    uc = tn(Qs),
    no = J({}, Qs, { view: 0, detail: 0 }),
    C1 = tn(no),
    cc,
    dc,
    ro,
    Va = J({}, no, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: hc,
      button: 0,
      buttons: 0,
      relatedTarget: function (r) {
        return r.relatedTarget === void 0
          ? r.fromElement === r.srcElement
            ? r.toElement
            : r.fromElement
          : r.relatedTarget;
      },
      movementX: function (r) {
        return "movementX" in r
          ? r.movementX
          : (r !== ro &&
              (ro && r.type === "mousemove"
                ? ((cc = r.screenX - ro.screenX), (dc = r.screenY - ro.screenY))
                : (dc = cc = 0),
              (ro = r)),
            cc);
      },
      movementY: function (r) {
        return "movementY" in r ? r.movementY : dc;
      },
    }),
    Wp = tn(Va),
    P1 = J({}, Va, { dataTransfer: 0 }),
    T1 = tn(P1),
    _1 = J({}, no, { relatedTarget: 0 }),
    fc = tn(_1),
    k1 = J({}, Qs, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    E1 = tn(k1),
    A1 = J({}, Qs, {
      clipboardData: function (r) {
        return "clipboardData" in r ? r.clipboardData : window.clipboardData;
      },
    }),
    N1 = tn(A1),
    R1 = J({}, Qs, { data: 0 }),
    Hp = tn(R1),
    D1 = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    O1 = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    M1 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function j1(r) {
    var s = this.nativeEvent;
    return s.getModifierState
      ? s.getModifierState(r)
      : (r = M1[r])
      ? !!s[r]
      : !1;
  }
  function hc() {
    return j1;
  }
  var I1 = J({}, no, {
      key: function (r) {
        if (r.key) {
          var s = D1[r.key] || r.key;
          if (s !== "Unidentified") return s;
        }
        return r.type === "keypress"
          ? ((r = Ia(r)), r === 13 ? "Enter" : String.fromCharCode(r))
          : r.type === "keydown" || r.type === "keyup"
          ? O1[r.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: hc,
      charCode: function (r) {
        return r.type === "keypress" ? Ia(r) : 0;
      },
      keyCode: function (r) {
        return r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0;
      },
      which: function (r) {
        return r.type === "keypress"
          ? Ia(r)
          : r.type === "keydown" || r.type === "keyup"
          ? r.keyCode
          : 0;
      },
    }),
    L1 = tn(I1),
    V1 = J({}, Va, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Qp = tn(V1),
    F1 = J({}, no, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: hc,
    }),
    z1 = tn(F1),
    B1 = J({}, Qs, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    U1 = tn(B1),
    $1 = J({}, Va, {
      deltaX: function (r) {
        return "deltaX" in r
          ? r.deltaX
          : "wheelDeltaX" in r
          ? -r.wheelDeltaX
          : 0;
      },
      deltaY: function (r) {
        return "deltaY" in r
          ? r.deltaY
          : "wheelDeltaY" in r
          ? -r.wheelDeltaY
          : "wheelDelta" in r
          ? -r.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    W1 = tn($1),
    H1 = [9, 13, 27, 32],
    pc = d && "CompositionEvent" in window,
    so = null;
  d && "documentMode" in document && (so = document.documentMode);
  var Q1 = d && "TextEvent" in window && !so,
    qp = d && (!pc || (so && 8 < so && 11 >= so)),
    Kp = " ",
    Gp = !1;
  function Zp(r, s) {
    switch (r) {
      case "keyup":
        return H1.indexOf(s.keyCode) !== -1;
      case "keydown":
        return s.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Xp(r) {
    return (r = r.detail), typeof r == "object" && "data" in r ? r.data : null;
  }
  var qs = !1;
  function q1(r, s) {
    switch (r) {
      case "compositionend":
        return Xp(s);
      case "keypress":
        return s.which !== 32 ? null : ((Gp = !0), Kp);
      case "textInput":
        return (r = s.data), r === Kp && Gp ? null : r;
      default:
        return null;
    }
  }
  function K1(r, s) {
    if (qs)
      return r === "compositionend" || (!pc && Zp(r, s))
        ? ((r = Up()), (ja = lc = Ar = null), (qs = !1), r)
        : null;
    switch (r) {
      case "paste":
        return null;
      case "keypress":
        if (!(s.ctrlKey || s.altKey || s.metaKey) || (s.ctrlKey && s.altKey)) {
          if (s.char && 1 < s.char.length) return s.char;
          if (s.which) return String.fromCharCode(s.which);
        }
        return null;
      case "compositionend":
        return qp && s.locale !== "ko" ? null : s.data;
      default:
        return null;
    }
  }
  var G1 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Yp(r) {
    var s = r && r.nodeName && r.nodeName.toLowerCase();
    return s === "input" ? !!G1[r.type] : s === "textarea";
  }
  function Jp(r, s, a, c) {
    xp(c),
      (s = $a(s, "onChange")),
      0 < s.length &&
        ((a = new uc("onChange", "change", null, a, c)),
        r.push({ event: a, listeners: s }));
  }
  var io = null,
    oo = null;
  function Z1(r) {
    ym(r, 0);
  }
  function Fa(r) {
    var s = Ys(r);
    if (os(s)) return r;
  }
  function X1(r, s) {
    if (r === "change") return s;
  }
  var em = !1;
  if (d) {
    var mc;
    if (d) {
      var gc = "oninput" in document;
      if (!gc) {
        var tm = document.createElement("div");
        tm.setAttribute("oninput", "return;"),
          (gc = typeof tm.oninput == "function");
      }
      mc = gc;
    } else mc = !1;
    em = mc && (!document.documentMode || 9 < document.documentMode);
  }
  function nm() {
    io && (io.detachEvent("onpropertychange", rm), (oo = io = null));
  }
  function rm(r) {
    if (r.propertyName === "value" && Fa(oo)) {
      var s = [];
      Jp(s, oo, r, Gu(r)), Cp(Z1, s);
    }
  }
  function Y1(r, s, a) {
    r === "focusin"
      ? (nm(), (io = s), (oo = a), io.attachEvent("onpropertychange", rm))
      : r === "focusout" && nm();
  }
  function J1(r) {
    if (r === "selectionchange" || r === "keyup" || r === "keydown")
      return Fa(oo);
  }
  function eC(r, s) {
    if (r === "click") return Fa(s);
  }
  function tC(r, s) {
    if (r === "input" || r === "change") return Fa(s);
  }
  function nC(r, s) {
    return (r === s && (r !== 0 || 1 / r === 1 / s)) || (r !== r && s !== s);
  }
  var Tn = typeof Object.is == "function" ? Object.is : nC;
  function ao(r, s) {
    if (Tn(r, s)) return !0;
    if (
      typeof r != "object" ||
      r === null ||
      typeof s != "object" ||
      s === null
    )
      return !1;
    var a = Object.keys(r),
      c = Object.keys(s);
    if (a.length !== c.length) return !1;
    for (c = 0; c < a.length; c++) {
      var h = a[c];
      if (!f.call(s, h) || !Tn(r[h], s[h])) return !1;
    }
    return !0;
  }
  function sm(r) {
    for (; r && r.firstChild; ) r = r.firstChild;
    return r;
  }
  function im(r, s) {
    var a = sm(r);
    r = 0;
    for (var c; a; ) {
      if (a.nodeType === 3) {
        if (((c = r + a.textContent.length), r <= s && c >= s))
          return { node: a, offset: s - r };
        r = c;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = sm(a);
    }
  }
  function om(r, s) {
    return r && s
      ? r === s
        ? !0
        : r && r.nodeType === 3
        ? !1
        : s && s.nodeType === 3
        ? om(r, s.parentNode)
        : "contains" in r
        ? r.contains(s)
        : r.compareDocumentPosition
        ? !!(r.compareDocumentPosition(s) & 16)
        : !1
      : !1;
  }
  function am() {
    for (var r = window, s = Cn(); s instanceof r.HTMLIFrameElement; ) {
      try {
        var a = typeof s.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) r = s.contentWindow;
      else break;
      s = Cn(r.document);
    }
    return s;
  }
  function yc(r) {
    var s = r && r.nodeName && r.nodeName.toLowerCase();
    return (
      s &&
      ((s === "input" &&
        (r.type === "text" ||
          r.type === "search" ||
          r.type === "tel" ||
          r.type === "url" ||
          r.type === "password")) ||
        s === "textarea" ||
        r.contentEditable === "true")
    );
  }
  function rC(r) {
    var s = am(),
      a = r.focusedElem,
      c = r.selectionRange;
    if (
      s !== a &&
      a &&
      a.ownerDocument &&
      om(a.ownerDocument.documentElement, a)
    ) {
      if (c !== null && yc(a)) {
        if (
          ((s = c.start),
          (r = c.end),
          r === void 0 && (r = s),
          "selectionStart" in a)
        )
          (a.selectionStart = s),
            (a.selectionEnd = Math.min(r, a.value.length));
        else if (
          ((r = ((s = a.ownerDocument || document) && s.defaultView) || window),
          r.getSelection)
        ) {
          r = r.getSelection();
          var h = a.textContent.length,
            g = Math.min(c.start, h);
          (c = c.end === void 0 ? g : Math.min(c.end, h)),
            !r.extend && g > c && ((h = c), (c = g), (g = h)),
            (h = im(a, g));
          var x = im(a, c);
          h &&
            x &&
            (r.rangeCount !== 1 ||
              r.anchorNode !== h.node ||
              r.anchorOffset !== h.offset ||
              r.focusNode !== x.node ||
              r.focusOffset !== x.offset) &&
            ((s = s.createRange()),
            s.setStart(h.node, h.offset),
            r.removeAllRanges(),
            g > c
              ? (r.addRange(s), r.extend(x.node, x.offset))
              : (s.setEnd(x.node, x.offset), r.addRange(s)));
        }
      }
      for (s = [], r = a; (r = r.parentNode); )
        r.nodeType === 1 &&
          s.push({ element: r, left: r.scrollLeft, top: r.scrollTop });
      for (typeof a.focus == "function" && a.focus(), a = 0; a < s.length; a++)
        (r = s[a]),
          (r.element.scrollLeft = r.left),
          (r.element.scrollTop = r.top);
    }
  }
  var sC = d && "documentMode" in document && 11 >= document.documentMode,
    Ks = null,
    vc = null,
    lo = null,
    xc = !1;
  function lm(r, s, a) {
    var c =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    xc ||
      Ks == null ||
      Ks !== Cn(c) ||
      ((c = Ks),
      "selectionStart" in c && yc(c)
        ? (c = { start: c.selectionStart, end: c.selectionEnd })
        : ((c = (
            (c.ownerDocument && c.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (c = {
            anchorNode: c.anchorNode,
            anchorOffset: c.anchorOffset,
            focusNode: c.focusNode,
            focusOffset: c.focusOffset,
          })),
      (lo && ao(lo, c)) ||
        ((lo = c),
        (c = $a(vc, "onSelect")),
        0 < c.length &&
          ((s = new uc("onSelect", "select", null, s, a)),
          r.push({ event: s, listeners: c }),
          (s.target = Ks))));
  }
  function za(r, s) {
    var a = {};
    return (
      (a[r.toLowerCase()] = s.toLowerCase()),
      (a["Webkit" + r] = "webkit" + s),
      (a["Moz" + r] = "moz" + s),
      a
    );
  }
  var Gs = {
      animationend: za("Animation", "AnimationEnd"),
      animationiteration: za("Animation", "AnimationIteration"),
      animationstart: za("Animation", "AnimationStart"),
      transitionend: za("Transition", "TransitionEnd"),
    },
    wc = {},
    um = {};
  d &&
    ((um = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Gs.animationend.animation,
      delete Gs.animationiteration.animation,
      delete Gs.animationstart.animation),
    "TransitionEvent" in window || delete Gs.transitionend.transition);
  function Ba(r) {
    if (wc[r]) return wc[r];
    if (!Gs[r]) return r;
    var s = Gs[r],
      a;
    for (a in s) if (s.hasOwnProperty(a) && a in um) return (wc[r] = s[a]);
    return r;
  }
  var cm = Ba("animationend"),
    dm = Ba("animationiteration"),
    fm = Ba("animationstart"),
    hm = Ba("transitionend"),
    pm = new Map(),
    mm =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  function Nr(r, s) {
    pm.set(r, s), l(s, [r]);
  }
  for (var Sc = 0; Sc < mm.length; Sc++) {
    var bc = mm[Sc],
      iC = bc.toLowerCase(),
      oC = bc[0].toUpperCase() + bc.slice(1);
    Nr(iC, "on" + oC);
  }
  Nr(cm, "onAnimationEnd"),
    Nr(dm, "onAnimationIteration"),
    Nr(fm, "onAnimationStart"),
    Nr("dblclick", "onDoubleClick"),
    Nr("focusin", "onFocus"),
    Nr("focusout", "onBlur"),
    Nr(hm, "onTransitionEnd"),
    u("onMouseEnter", ["mouseout", "mouseover"]),
    u("onMouseLeave", ["mouseout", "mouseover"]),
    u("onPointerEnter", ["pointerout", "pointerover"]),
    u("onPointerLeave", ["pointerout", "pointerover"]),
    l(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    l(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    l("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    l(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    l(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    l(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var uo =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    aC = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(uo)
    );
  function gm(r, s, a) {
    var c = r.type || "unknown-event";
    (r.currentTarget = a), i1(c, s, void 0, r), (r.currentTarget = null);
  }
  function ym(r, s) {
    s = (s & 4) !== 0;
    for (var a = 0; a < r.length; a++) {
      var c = r[a],
        h = c.event;
      c = c.listeners;
      e: {
        var g = void 0;
        if (s)
          for (var x = c.length - 1; 0 <= x; x--) {
            var T = c[x],
              N = T.instance,
              F = T.currentTarget;
            if (((T = T.listener), N !== g && h.isPropagationStopped()))
              break e;
            gm(h, T, F), (g = N);
          }
        else
          for (x = 0; x < c.length; x++) {
            if (
              ((T = c[x]),
              (N = T.instance),
              (F = T.currentTarget),
              (T = T.listener),
              N !== g && h.isPropagationStopped())
            )
              break e;
            gm(h, T, F), (g = N);
          }
      }
    }
    if (Ta) throw ((r = Ju), (Ta = !1), (Ju = null), r);
  }
  function Xe(r, s) {
    var a = s[Nc];
    a === void 0 && (a = s[Nc] = new Set());
    var c = r + "__bubble";
    a.has(c) || (vm(s, r, 2, !1), a.add(c));
  }
  function Cc(r, s, a) {
    var c = 0;
    s && (c |= 4), vm(a, r, c, s);
  }
  var Ua = "_reactListening" + Math.random().toString(36).slice(2);
  function co(r) {
    if (!r[Ua]) {
      (r[Ua] = !0),
        i.forEach(function (a) {
          a !== "selectionchange" && (aC.has(a) || Cc(a, !1, r), Cc(a, !0, r));
        });
      var s = r.nodeType === 9 ? r : r.ownerDocument;
      s === null || s[Ua] || ((s[Ua] = !0), Cc("selectionchange", !1, s));
    }
  }
  function vm(r, s, a, c) {
    switch (Bp(s)) {
      case 1:
        var h = S1;
        break;
      case 4:
        h = b1;
        break;
      default:
        h = oc;
    }
    (a = h.bind(null, s, a, r)),
      (h = void 0),
      !Yu ||
        (s !== "touchstart" && s !== "touchmove" && s !== "wheel") ||
        (h = !0),
      c
        ? h !== void 0
          ? r.addEventListener(s, a, { capture: !0, passive: h })
          : r.addEventListener(s, a, !0)
        : h !== void 0
        ? r.addEventListener(s, a, { passive: h })
        : r.addEventListener(s, a, !1);
  }
  function Pc(r, s, a, c, h) {
    var g = c;
    if ((s & 1) === 0 && (s & 2) === 0 && c !== null)
      e: for (;;) {
        if (c === null) return;
        var x = c.tag;
        if (x === 3 || x === 4) {
          var T = c.stateNode.containerInfo;
          if (T === h || (T.nodeType === 8 && T.parentNode === h)) break;
          if (x === 4)
            for (x = c.return; x !== null; ) {
              var N = x.tag;
              if (
                (N === 3 || N === 4) &&
                ((N = x.stateNode.containerInfo),
                N === h || (N.nodeType === 8 && N.parentNode === h))
              )
                return;
              x = x.return;
            }
          for (; T !== null; ) {
            if (((x = ls(T)), x === null)) return;
            if (((N = x.tag), N === 5 || N === 6)) {
              c = g = x;
              continue e;
            }
            T = T.parentNode;
          }
        }
        c = c.return;
      }
    Cp(function () {
      var F = g,
        q = Gu(a),
        G = [];
      e: {
        var H = pm.get(r);
        if (H !== void 0) {
          var ue = uc,
            me = r;
          switch (r) {
            case "keypress":
              if (Ia(a) === 0) break e;
            case "keydown":
            case "keyup":
              ue = L1;
              break;
            case "focusin":
              (me = "focus"), (ue = fc);
              break;
            case "focusout":
              (me = "blur"), (ue = fc);
              break;
            case "beforeblur":
            case "afterblur":
              ue = fc;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ue = Wp;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ue = T1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ue = z1;
              break;
            case cm:
            case dm:
            case fm:
              ue = E1;
              break;
            case hm:
              ue = U1;
              break;
            case "scroll":
              ue = C1;
              break;
            case "wheel":
              ue = W1;
              break;
            case "copy":
            case "cut":
            case "paste":
              ue = N1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ue = Qp;
          }
          var ye = (s & 4) !== 0,
            ht = !ye && r === "scroll",
            M = ye ? (H !== null ? H + "Capture" : null) : H;
          ye = [];
          for (var R = F, I; R !== null; ) {
            I = R;
            var te = I.stateNode;
            if (
              (I.tag === 5 &&
                te !== null &&
                ((I = te),
                M !== null &&
                  ((te = Qi(R, M)), te != null && ye.push(fo(R, te, I)))),
              ht)
            )
              break;
            R = R.return;
          }
          0 < ye.length &&
            ((H = new ue(H, me, null, a, q)),
            G.push({ event: H, listeners: ye }));
        }
      }
      if ((s & 7) === 0) {
        e: {
          if (
            ((H = r === "mouseover" || r === "pointerover"),
            (ue = r === "mouseout" || r === "pointerout"),
            H &&
              a !== Us &&
              (me = a.relatedTarget || a.fromElement) &&
              (ls(me) || me[sr]))
          )
            break e;
          if (
            (ue || H) &&
            ((H =
              q.window === q
                ? q
                : (H = q.ownerDocument)
                ? H.defaultView || H.parentWindow
                : window),
            ue
              ? ((me = a.relatedTarget || a.toElement),
                (ue = F),
                (me = me ? ls(me) : null),
                me !== null &&
                  ((ht = as(me)),
                  me !== ht || (me.tag !== 5 && me.tag !== 6)) &&
                  (me = null))
              : ((ue = null), (me = F)),
            ue !== me)
          ) {
            if (
              ((ye = Wp),
              (te = "onMouseLeave"),
              (M = "onMouseEnter"),
              (R = "mouse"),
              (r === "pointerout" || r === "pointerover") &&
                ((ye = Qp),
                (te = "onPointerLeave"),
                (M = "onPointerEnter"),
                (R = "pointer")),
              (ht = ue == null ? H : Ys(ue)),
              (I = me == null ? H : Ys(me)),
              (H = new ye(te, R + "leave", ue, a, q)),
              (H.target = ht),
              (H.relatedTarget = I),
              (te = null),
              ls(q) === F &&
                ((ye = new ye(M, R + "enter", me, a, q)),
                (ye.target = I),
                (ye.relatedTarget = ht),
                (te = ye)),
              (ht = te),
              ue && me)
            )
              t: {
                for (ye = ue, M = me, R = 0, I = ye; I; I = Zs(I)) R++;
                for (I = 0, te = M; te; te = Zs(te)) I++;
                for (; 0 < R - I; ) (ye = Zs(ye)), R--;
                for (; 0 < I - R; ) (M = Zs(M)), I--;
                for (; R--; ) {
                  if (ye === M || (M !== null && ye === M.alternate)) break t;
                  (ye = Zs(ye)), (M = Zs(M));
                }
                ye = null;
              }
            else ye = null;
            ue !== null && xm(G, H, ue, ye, !1),
              me !== null && ht !== null && xm(G, ht, me, ye, !0);
          }
        }
        e: {
          if (
            ((H = F ? Ys(F) : window),
            (ue = H.nodeName && H.nodeName.toLowerCase()),
            ue === "select" || (ue === "input" && H.type === "file"))
          )
            var ve = X1;
          else if (Yp(H))
            if (em) ve = tC;
            else {
              ve = J1;
              var be = Y1;
            }
          else
            (ue = H.nodeName) &&
              ue.toLowerCase() === "input" &&
              (H.type === "checkbox" || H.type === "radio") &&
              (ve = eC);
          if (ve && (ve = ve(r, F))) {
            Jp(G, ve, a, q);
            break e;
          }
          be && be(r, H, F),
            r === "focusout" &&
              (be = H._wrapperState) &&
              be.controlled &&
              H.type === "number" &&
              Wi(H, "number", H.value);
        }
        switch (((be = F ? Ys(F) : window), r)) {
          case "focusin":
            (Yp(be) || be.contentEditable === "true") &&
              ((Ks = be), (vc = F), (lo = null));
            break;
          case "focusout":
            lo = vc = Ks = null;
            break;
          case "mousedown":
            xc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (xc = !1), lm(G, a, q);
            break;
          case "selectionchange":
            if (sC) break;
          case "keydown":
          case "keyup":
            lm(G, a, q);
        }
        var Ce;
        if (pc)
          e: {
            switch (r) {
              case "compositionstart":
                var Ae = "onCompositionStart";
                break e;
              case "compositionend":
                Ae = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ae = "onCompositionUpdate";
                break e;
            }
            Ae = void 0;
          }
        else
          qs
            ? Zp(r, a) && (Ae = "onCompositionEnd")
            : r === "keydown" &&
              a.keyCode === 229 &&
              (Ae = "onCompositionStart");
        Ae &&
          (qp &&
            a.locale !== "ko" &&
            (qs || Ae !== "onCompositionStart"
              ? Ae === "onCompositionEnd" && qs && (Ce = Up())
              : ((Ar = q),
                (lc = "value" in Ar ? Ar.value : Ar.textContent),
                (qs = !0))),
          (be = $a(F, Ae)),
          0 < be.length &&
            ((Ae = new Hp(Ae, r, null, a, q)),
            G.push({ event: Ae, listeners: be }),
            Ce
              ? (Ae.data = Ce)
              : ((Ce = Xp(a)), Ce !== null && (Ae.data = Ce)))),
          (Ce = Q1 ? q1(r, a) : K1(r, a)) &&
            ((F = $a(F, "onBeforeInput")),
            0 < F.length &&
              ((q = new Hp("onBeforeInput", "beforeinput", null, a, q)),
              G.push({ event: q, listeners: F }),
              (q.data = Ce)));
      }
      ym(G, s);
    });
  }
  function fo(r, s, a) {
    return { instance: r, listener: s, currentTarget: a };
  }
  function $a(r, s) {
    for (var a = s + "Capture", c = []; r !== null; ) {
      var h = r,
        g = h.stateNode;
      h.tag === 5 &&
        g !== null &&
        ((h = g),
        (g = Qi(r, a)),
        g != null && c.unshift(fo(r, g, h)),
        (g = Qi(r, s)),
        g != null && c.push(fo(r, g, h))),
        (r = r.return);
    }
    return c;
  }
  function Zs(r) {
    if (r === null) return null;
    do r = r.return;
    while (r && r.tag !== 5);
    return r || null;
  }
  function xm(r, s, a, c, h) {
    for (var g = s._reactName, x = []; a !== null && a !== c; ) {
      var T = a,
        N = T.alternate,
        F = T.stateNode;
      if (N !== null && N === c) break;
      T.tag === 5 &&
        F !== null &&
        ((T = F),
        h
          ? ((N = Qi(a, g)), N != null && x.unshift(fo(a, N, T)))
          : h || ((N = Qi(a, g)), N != null && x.push(fo(a, N, T)))),
        (a = a.return);
    }
    x.length !== 0 && r.push({ event: s, listeners: x });
  }
  var lC = /\r\n?/g,
    uC = /\u0000|\uFFFD/g;
  function wm(r) {
    return (typeof r == "string" ? r : "" + r)
      .replace(
        lC,
        `
`
      )
      .replace(uC, "");
  }
  function Wa(r, s, a) {
    if (((s = wm(s)), wm(r) !== s && a)) throw Error(n(425));
  }
  function Ha() {}
  var Tc = null,
    _c = null;
  function kc(r, s) {
    return (
      r === "textarea" ||
      r === "noscript" ||
      typeof s.children == "string" ||
      typeof s.children == "number" ||
      (typeof s.dangerouslySetInnerHTML == "object" &&
        s.dangerouslySetInnerHTML !== null &&
        s.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ec = typeof setTimeout == "function" ? setTimeout : void 0,
    cC = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Sm = typeof Promise == "function" ? Promise : void 0,
    dC =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Sm < "u"
        ? function (r) {
            return Sm.resolve(null).then(r).catch(fC);
          }
        : Ec;
  function fC(r) {
    setTimeout(function () {
      throw r;
    });
  }
  function Ac(r, s) {
    var a = s,
      c = 0;
    do {
      var h = a.nextSibling;
      if ((r.removeChild(a), h && h.nodeType === 8))
        if (((a = h.data), a === "/$")) {
          if (c === 0) {
            r.removeChild(h), to(s);
            return;
          }
          c--;
        } else (a !== "$" && a !== "$?" && a !== "$!") || c++;
      a = h;
    } while (a);
    to(s);
  }
  function Rr(r) {
    for (; r != null; r = r.nextSibling) {
      var s = r.nodeType;
      if (s === 1 || s === 3) break;
      if (s === 8) {
        if (((s = r.data), s === "$" || s === "$!" || s === "$?")) break;
        if (s === "/$") return null;
      }
    }
    return r;
  }
  function bm(r) {
    r = r.previousSibling;
    for (var s = 0; r; ) {
      if (r.nodeType === 8) {
        var a = r.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (s === 0) return r;
          s--;
        } else a === "/$" && s++;
      }
      r = r.previousSibling;
    }
    return null;
  }
  var Xs = Math.random().toString(36).slice(2),
    $n = "__reactFiber$" + Xs,
    ho = "__reactProps$" + Xs,
    sr = "__reactContainer$" + Xs,
    Nc = "__reactEvents$" + Xs,
    hC = "__reactListeners$" + Xs,
    pC = "__reactHandles$" + Xs;
  function ls(r) {
    var s = r[$n];
    if (s) return s;
    for (var a = r.parentNode; a; ) {
      if ((s = a[sr] || a[$n])) {
        if (
          ((a = s.alternate),
          s.child !== null || (a !== null && a.child !== null))
        )
          for (r = bm(r); r !== null; ) {
            if ((a = r[$n])) return a;
            r = bm(r);
          }
        return s;
      }
      (r = a), (a = r.parentNode);
    }
    return null;
  }
  function po(r) {
    return (
      (r = r[$n] || r[sr]),
      !r || (r.tag !== 5 && r.tag !== 6 && r.tag !== 13 && r.tag !== 3)
        ? null
        : r
    );
  }
  function Ys(r) {
    if (r.tag === 5 || r.tag === 6) return r.stateNode;
    throw Error(n(33));
  }
  function Qa(r) {
    return r[ho] || null;
  }
  var Rc = [],
    Js = -1;
  function Dr(r) {
    return { current: r };
  }
  function Ye(r) {
    0 > Js || ((r.current = Rc[Js]), (Rc[Js] = null), Js--);
  }
  function Ze(r, s) {
    Js++, (Rc[Js] = r.current), (r.current = s);
  }
  var Or = {},
    It = Dr(Or),
    Gt = Dr(!1),
    us = Or;
  function ei(r, s) {
    var a = r.type.contextTypes;
    if (!a) return Or;
    var c = r.stateNode;
    if (c && c.__reactInternalMemoizedUnmaskedChildContext === s)
      return c.__reactInternalMemoizedMaskedChildContext;
    var h = {},
      g;
    for (g in a) h[g] = s[g];
    return (
      c &&
        ((r = r.stateNode),
        (r.__reactInternalMemoizedUnmaskedChildContext = s),
        (r.__reactInternalMemoizedMaskedChildContext = h)),
      h
    );
  }
  function Zt(r) {
    return (r = r.childContextTypes), r != null;
  }
  function qa() {
    Ye(Gt), Ye(It);
  }
  function Cm(r, s, a) {
    if (It.current !== Or) throw Error(n(168));
    Ze(It, s), Ze(Gt, a);
  }
  function Pm(r, s, a) {
    var c = r.stateNode;
    if (((s = s.childContextTypes), typeof c.getChildContext != "function"))
      return a;
    c = c.getChildContext();
    for (var h in c) if (!(h in s)) throw Error(n(108, Ve(r) || "Unknown", h));
    return J({}, a, c);
  }
  function Ka(r) {
    return (
      (r =
        ((r = r.stateNode) && r.__reactInternalMemoizedMergedChildContext) ||
        Or),
      (us = It.current),
      Ze(It, r),
      Ze(Gt, Gt.current),
      !0
    );
  }
  function Tm(r, s, a) {
    var c = r.stateNode;
    if (!c) throw Error(n(169));
    a
      ? ((r = Pm(r, s, us)),
        (c.__reactInternalMemoizedMergedChildContext = r),
        Ye(Gt),
        Ye(It),
        Ze(It, r))
      : Ye(Gt),
      Ze(Gt, a);
  }
  var ir = null,
    Ga = !1,
    Dc = !1;
  function _m(r) {
    ir === null ? (ir = [r]) : ir.push(r);
  }
  function mC(r) {
    (Ga = !0), _m(r);
  }
  function Mr() {
    if (!Dc && ir !== null) {
      Dc = !0;
      var r = 0,
        s = Ke;
      try {
        var a = ir;
        for (Ke = 1; r < a.length; r++) {
          var c = a[r];
          do c = c(!0);
          while (c !== null);
        }
        (ir = null), (Ga = !1);
      } catch (h) {
        throw (ir !== null && (ir = ir.slice(r + 1)), Ep(ec, Mr), h);
      } finally {
        (Ke = s), (Dc = !1);
      }
    }
    return null;
  }
  var ti = [],
    ni = 0,
    Za = null,
    Xa = 0,
    fn = [],
    hn = 0,
    cs = null,
    or = 1,
    ar = "";
  function ds(r, s) {
    (ti[ni++] = Xa), (ti[ni++] = Za), (Za = r), (Xa = s);
  }
  function km(r, s, a) {
    (fn[hn++] = or), (fn[hn++] = ar), (fn[hn++] = cs), (cs = r);
    var c = or;
    r = ar;
    var h = 32 - Pn(c) - 1;
    (c &= ~(1 << h)), (a += 1);
    var g = 32 - Pn(s) + h;
    if (30 < g) {
      var x = h - (h % 5);
      (g = (c & ((1 << x) - 1)).toString(32)),
        (c >>= x),
        (h -= x),
        (or = (1 << (32 - Pn(s) + h)) | (a << h) | c),
        (ar = g + r);
    } else (or = (1 << g) | (a << h) | c), (ar = r);
  }
  function Oc(r) {
    r.return !== null && (ds(r, 1), km(r, 1, 0));
  }
  function Mc(r) {
    for (; r === Za; )
      (Za = ti[--ni]), (ti[ni] = null), (Xa = ti[--ni]), (ti[ni] = null);
    for (; r === cs; )
      (cs = fn[--hn]),
        (fn[hn] = null),
        (ar = fn[--hn]),
        (fn[hn] = null),
        (or = fn[--hn]),
        (fn[hn] = null);
  }
  var nn = null,
    rn = null,
    et = !1,
    _n = null;
  function Em(r, s) {
    var a = yn(5, null, null, 0);
    (a.elementType = "DELETED"),
      (a.stateNode = s),
      (a.return = r),
      (s = r.deletions),
      s === null ? ((r.deletions = [a]), (r.flags |= 16)) : s.push(a);
  }
  function Am(r, s) {
    switch (r.tag) {
      case 5:
        var a = r.type;
        return (
          (s =
            s.nodeType !== 1 || a.toLowerCase() !== s.nodeName.toLowerCase()
              ? null
              : s),
          s !== null
            ? ((r.stateNode = s), (nn = r), (rn = Rr(s.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (s = r.pendingProps === "" || s.nodeType !== 3 ? null : s),
          s !== null ? ((r.stateNode = s), (nn = r), (rn = null), !0) : !1
        );
      case 13:
        return (
          (s = s.nodeType !== 8 ? null : s),
          s !== null
            ? ((a = cs !== null ? { id: or, overflow: ar } : null),
              (r.memoizedState = {
                dehydrated: s,
                treeContext: a,
                retryLane: 1073741824,
              }),
              (a = yn(18, null, null, 0)),
              (a.stateNode = s),
              (a.return = r),
              (r.child = a),
              (nn = r),
              (rn = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function jc(r) {
    return (r.mode & 1) !== 0 && (r.flags & 128) === 0;
  }
  function Ic(r) {
    if (et) {
      var s = rn;
      if (s) {
        var a = s;
        if (!Am(r, s)) {
          if (jc(r)) throw Error(n(418));
          s = Rr(a.nextSibling);
          var c = nn;
          s && Am(r, s)
            ? Em(c, a)
            : ((r.flags = (r.flags & -4097) | 2), (et = !1), (nn = r));
        }
      } else {
        if (jc(r)) throw Error(n(418));
        (r.flags = (r.flags & -4097) | 2), (et = !1), (nn = r);
      }
    }
  }
  function Nm(r) {
    for (
      r = r.return;
      r !== null && r.tag !== 5 && r.tag !== 3 && r.tag !== 13;

    )
      r = r.return;
    nn = r;
  }
  function Ya(r) {
    if (r !== nn) return !1;
    if (!et) return Nm(r), (et = !0), !1;
    var s;
    if (
      ((s = r.tag !== 3) &&
        !(s = r.tag !== 5) &&
        ((s = r.type),
        (s = s !== "head" && s !== "body" && !kc(r.type, r.memoizedProps))),
      s && (s = rn))
    ) {
      if (jc(r)) throw (Rm(), Error(n(418)));
      for (; s; ) Em(r, s), (s = Rr(s.nextSibling));
    }
    if ((Nm(r), r.tag === 13)) {
      if (((r = r.memoizedState), (r = r !== null ? r.dehydrated : null), !r))
        throw Error(n(317));
      e: {
        for (r = r.nextSibling, s = 0; r; ) {
          if (r.nodeType === 8) {
            var a = r.data;
            if (a === "/$") {
              if (s === 0) {
                rn = Rr(r.nextSibling);
                break e;
              }
              s--;
            } else (a !== "$" && a !== "$!" && a !== "$?") || s++;
          }
          r = r.nextSibling;
        }
        rn = null;
      }
    } else rn = nn ? Rr(r.stateNode.nextSibling) : null;
    return !0;
  }
  function Rm() {
    for (var r = rn; r; ) r = Rr(r.nextSibling);
  }
  function ri() {
    (rn = nn = null), (et = !1);
  }
  function Lc(r) {
    _n === null ? (_n = [r]) : _n.push(r);
  }
  var gC = j.ReactCurrentBatchConfig;
  function mo(r, s, a) {
    if (
      ((r = a.ref),
      r !== null && typeof r != "function" && typeof r != "object")
    ) {
      if (a._owner) {
        if (((a = a._owner), a)) {
          if (a.tag !== 1) throw Error(n(309));
          var c = a.stateNode;
        }
        if (!c) throw Error(n(147, r));
        var h = c,
          g = "" + r;
        return s !== null &&
          s.ref !== null &&
          typeof s.ref == "function" &&
          s.ref._stringRef === g
          ? s.ref
          : ((s = function (x) {
              var T = h.refs;
              x === null ? delete T[g] : (T[g] = x);
            }),
            (s._stringRef = g),
            s);
      }
      if (typeof r != "string") throw Error(n(284));
      if (!a._owner) throw Error(n(290, r));
    }
    return r;
  }
  function Ja(r, s) {
    throw (
      ((r = Object.prototype.toString.call(s)),
      Error(
        n(
          31,
          r === "[object Object]"
            ? "object with keys {" + Object.keys(s).join(", ") + "}"
            : r
        )
      ))
    );
  }
  function Dm(r) {
    var s = r._init;
    return s(r._payload);
  }
  function Om(r) {
    function s(M, R) {
      if (r) {
        var I = M.deletions;
        I === null ? ((M.deletions = [R]), (M.flags |= 16)) : I.push(R);
      }
    }
    function a(M, R) {
      if (!r) return null;
      for (; R !== null; ) s(M, R), (R = R.sibling);
      return null;
    }
    function c(M, R) {
      for (M = new Map(); R !== null; )
        R.key !== null ? M.set(R.key, R) : M.set(R.index, R), (R = R.sibling);
      return M;
    }
    function h(M, R) {
      return (M = Ur(M, R)), (M.index = 0), (M.sibling = null), M;
    }
    function g(M, R, I) {
      return (
        (M.index = I),
        r
          ? ((I = M.alternate),
            I !== null
              ? ((I = I.index), I < R ? ((M.flags |= 2), R) : I)
              : ((M.flags |= 2), R))
          : ((M.flags |= 1048576), R)
      );
    }
    function x(M) {
      return r && M.alternate === null && (M.flags |= 2), M;
    }
    function T(M, R, I, te) {
      return R === null || R.tag !== 6
        ? ((R = Ed(I, M.mode, te)), (R.return = M), R)
        : ((R = h(R, I)), (R.return = M), R);
    }
    function N(M, R, I, te) {
      var ve = I.type;
      return ve === U
        ? q(M, R, I.props.children, te, I.key)
        : R !== null &&
          (R.elementType === ve ||
            (typeof ve == "object" &&
              ve !== null &&
              ve.$$typeof === ge &&
              Dm(ve) === R.type))
        ? ((te = h(R, I.props)), (te.ref = mo(M, R, I)), (te.return = M), te)
        : ((te = Cl(I.type, I.key, I.props, null, M.mode, te)),
          (te.ref = mo(M, R, I)),
          (te.return = M),
          te);
    }
    function F(M, R, I, te) {
      return R === null ||
        R.tag !== 4 ||
        R.stateNode.containerInfo !== I.containerInfo ||
        R.stateNode.implementation !== I.implementation
        ? ((R = Ad(I, M.mode, te)), (R.return = M), R)
        : ((R = h(R, I.children || [])), (R.return = M), R);
    }
    function q(M, R, I, te, ve) {
      return R === null || R.tag !== 7
        ? ((R = xs(I, M.mode, te, ve)), (R.return = M), R)
        : ((R = h(R, I)), (R.return = M), R);
    }
    function G(M, R, I) {
      if ((typeof R == "string" && R !== "") || typeof R == "number")
        return (R = Ed("" + R, M.mode, I)), (R.return = M), R;
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case L:
            return (
              (I = Cl(R.type, R.key, R.props, null, M.mode, I)),
              (I.ref = mo(M, null, R)),
              (I.return = M),
              I
            );
          case W:
            return (R = Ad(R, M.mode, I)), (R.return = M), R;
          case ge:
            var te = R._init;
            return G(M, te(R._payload), I);
        }
        if (Vs(R) || ne(R))
          return (R = xs(R, M.mode, I, null)), (R.return = M), R;
        Ja(M, R);
      }
      return null;
    }
    function H(M, R, I, te) {
      var ve = R !== null ? R.key : null;
      if ((typeof I == "string" && I !== "") || typeof I == "number")
        return ve !== null ? null : T(M, R, "" + I, te);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case L:
            return I.key === ve ? N(M, R, I, te) : null;
          case W:
            return I.key === ve ? F(M, R, I, te) : null;
          case ge:
            return (ve = I._init), H(M, R, ve(I._payload), te);
        }
        if (Vs(I) || ne(I)) return ve !== null ? null : q(M, R, I, te, null);
        Ja(M, I);
      }
      return null;
    }
    function ue(M, R, I, te, ve) {
      if ((typeof te == "string" && te !== "") || typeof te == "number")
        return (M = M.get(I) || null), T(R, M, "" + te, ve);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case L:
            return (
              (M = M.get(te.key === null ? I : te.key) || null), N(R, M, te, ve)
            );
          case W:
            return (
              (M = M.get(te.key === null ? I : te.key) || null), F(R, M, te, ve)
            );
          case ge:
            var be = te._init;
            return ue(M, R, I, be(te._payload), ve);
        }
        if (Vs(te) || ne(te))
          return (M = M.get(I) || null), q(R, M, te, ve, null);
        Ja(R, te);
      }
      return null;
    }
    function me(M, R, I, te) {
      for (
        var ve = null, be = null, Ce = R, Ae = (R = 0), kt = null;
        Ce !== null && Ae < I.length;
        Ae++
      ) {
        Ce.index > Ae ? ((kt = Ce), (Ce = null)) : (kt = Ce.sibling);
        var We = H(M, Ce, I[Ae], te);
        if (We === null) {
          Ce === null && (Ce = kt);
          break;
        }
        r && Ce && We.alternate === null && s(M, Ce),
          (R = g(We, R, Ae)),
          be === null ? (ve = We) : (be.sibling = We),
          (be = We),
          (Ce = kt);
      }
      if (Ae === I.length) return a(M, Ce), et && ds(M, Ae), ve;
      if (Ce === null) {
        for (; Ae < I.length; Ae++)
          (Ce = G(M, I[Ae], te)),
            Ce !== null &&
              ((R = g(Ce, R, Ae)),
              be === null ? (ve = Ce) : (be.sibling = Ce),
              (be = Ce));
        return et && ds(M, Ae), ve;
      }
      for (Ce = c(M, Ce); Ae < I.length; Ae++)
        (kt = ue(Ce, M, Ae, I[Ae], te)),
          kt !== null &&
            (r &&
              kt.alternate !== null &&
              Ce.delete(kt.key === null ? Ae : kt.key),
            (R = g(kt, R, Ae)),
            be === null ? (ve = kt) : (be.sibling = kt),
            (be = kt));
      return (
        r &&
          Ce.forEach(function ($r) {
            return s(M, $r);
          }),
        et && ds(M, Ae),
        ve
      );
    }
    function ye(M, R, I, te) {
      var ve = ne(I);
      if (typeof ve != "function") throw Error(n(150));
      if (((I = ve.call(I)), I == null)) throw Error(n(151));
      for (
        var be = (ve = null), Ce = R, Ae = (R = 0), kt = null, We = I.next();
        Ce !== null && !We.done;
        Ae++, We = I.next()
      ) {
        Ce.index > Ae ? ((kt = Ce), (Ce = null)) : (kt = Ce.sibling);
        var $r = H(M, Ce, We.value, te);
        if ($r === null) {
          Ce === null && (Ce = kt);
          break;
        }
        r && Ce && $r.alternate === null && s(M, Ce),
          (R = g($r, R, Ae)),
          be === null ? (ve = $r) : (be.sibling = $r),
          (be = $r),
          (Ce = kt);
      }
      if (We.done) return a(M, Ce), et && ds(M, Ae), ve;
      if (Ce === null) {
        for (; !We.done; Ae++, We = I.next())
          (We = G(M, We.value, te)),
            We !== null &&
              ((R = g(We, R, Ae)),
              be === null ? (ve = We) : (be.sibling = We),
              (be = We));
        return et && ds(M, Ae), ve;
      }
      for (Ce = c(M, Ce); !We.done; Ae++, We = I.next())
        (We = ue(Ce, M, Ae, We.value, te)),
          We !== null &&
            (r &&
              We.alternate !== null &&
              Ce.delete(We.key === null ? Ae : We.key),
            (R = g(We, R, Ae)),
            be === null ? (ve = We) : (be.sibling = We),
            (be = We));
      return (
        r &&
          Ce.forEach(function (GC) {
            return s(M, GC);
          }),
        et && ds(M, Ae),
        ve
      );
    }
    function ht(M, R, I, te) {
      if (
        (typeof I == "object" &&
          I !== null &&
          I.type === U &&
          I.key === null &&
          (I = I.props.children),
        typeof I == "object" && I !== null)
      ) {
        switch (I.$$typeof) {
          case L:
            e: {
              for (var ve = I.key, be = R; be !== null; ) {
                if (be.key === ve) {
                  if (((ve = I.type), ve === U)) {
                    if (be.tag === 7) {
                      a(M, be.sibling),
                        (R = h(be, I.props.children)),
                        (R.return = M),
                        (M = R);
                      break e;
                    }
                  } else if (
                    be.elementType === ve ||
                    (typeof ve == "object" &&
                      ve !== null &&
                      ve.$$typeof === ge &&
                      Dm(ve) === be.type)
                  ) {
                    a(M, be.sibling),
                      (R = h(be, I.props)),
                      (R.ref = mo(M, be, I)),
                      (R.return = M),
                      (M = R);
                    break e;
                  }
                  a(M, be);
                  break;
                } else s(M, be);
                be = be.sibling;
              }
              I.type === U
                ? ((R = xs(I.props.children, M.mode, te, I.key)),
                  (R.return = M),
                  (M = R))
                : ((te = Cl(I.type, I.key, I.props, null, M.mode, te)),
                  (te.ref = mo(M, R, I)),
                  (te.return = M),
                  (M = te));
            }
            return x(M);
          case W:
            e: {
              for (be = I.key; R !== null; ) {
                if (R.key === be)
                  if (
                    R.tag === 4 &&
                    R.stateNode.containerInfo === I.containerInfo &&
                    R.stateNode.implementation === I.implementation
                  ) {
                    a(M, R.sibling),
                      (R = h(R, I.children || [])),
                      (R.return = M),
                      (M = R);
                    break e;
                  } else {
                    a(M, R);
                    break;
                  }
                else s(M, R);
                R = R.sibling;
              }
              (R = Ad(I, M.mode, te)), (R.return = M), (M = R);
            }
            return x(M);
          case ge:
            return (be = I._init), ht(M, R, be(I._payload), te);
        }
        if (Vs(I)) return me(M, R, I, te);
        if (ne(I)) return ye(M, R, I, te);
        Ja(M, I);
      }
      return (typeof I == "string" && I !== "") || typeof I == "number"
        ? ((I = "" + I),
          R !== null && R.tag === 6
            ? (a(M, R.sibling), (R = h(R, I)), (R.return = M), (M = R))
            : (a(M, R), (R = Ed(I, M.mode, te)), (R.return = M), (M = R)),
          x(M))
        : a(M, R);
    }
    return ht;
  }
  var si = Om(!0),
    Mm = Om(!1),
    el = Dr(null),
    tl = null,
    ii = null,
    Vc = null;
  function Fc() {
    Vc = ii = tl = null;
  }
  function zc(r) {
    var s = el.current;
    Ye(el), (r._currentValue = s);
  }
  function Bc(r, s, a) {
    for (; r !== null; ) {
      var c = r.alternate;
      if (
        ((r.childLanes & s) !== s
          ? ((r.childLanes |= s), c !== null && (c.childLanes |= s))
          : c !== null && (c.childLanes & s) !== s && (c.childLanes |= s),
        r === a)
      )
        break;
      r = r.return;
    }
  }
  function oi(r, s) {
    (tl = r),
      (Vc = ii = null),
      (r = r.dependencies),
      r !== null &&
        r.firstContext !== null &&
        ((r.lanes & s) !== 0 && (Xt = !0), (r.firstContext = null));
  }
  function pn(r) {
    var s = r._currentValue;
    if (Vc !== r)
      if (((r = { context: r, memoizedValue: s, next: null }), ii === null)) {
        if (tl === null) throw Error(n(308));
        (ii = r), (tl.dependencies = { lanes: 0, firstContext: r });
      } else ii = ii.next = r;
    return s;
  }
  var fs = null;
  function Uc(r) {
    fs === null ? (fs = [r]) : fs.push(r);
  }
  function jm(r, s, a, c) {
    var h = s.interleaved;
    return (
      h === null ? ((a.next = a), Uc(s)) : ((a.next = h.next), (h.next = a)),
      (s.interleaved = a),
      lr(r, c)
    );
  }
  function lr(r, s) {
    r.lanes |= s;
    var a = r.alternate;
    for (a !== null && (a.lanes |= s), a = r, r = r.return; r !== null; )
      (r.childLanes |= s),
        (a = r.alternate),
        a !== null && (a.childLanes |= s),
        (a = r),
        (r = r.return);
    return a.tag === 3 ? a.stateNode : null;
  }
  var jr = !1;
  function $c(r) {
    r.updateQueue = {
      baseState: r.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Im(r, s) {
    (r = r.updateQueue),
      s.updateQueue === r &&
        (s.updateQueue = {
          baseState: r.baseState,
          firstBaseUpdate: r.firstBaseUpdate,
          lastBaseUpdate: r.lastBaseUpdate,
          shared: r.shared,
          effects: r.effects,
        });
  }
  function ur(r, s) {
    return {
      eventTime: r,
      lane: s,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Ir(r, s, a) {
    var c = r.updateQueue;
    if (c === null) return null;
    if (((c = c.shared), (Ue & 2) !== 0)) {
      var h = c.pending;
      return (
        h === null ? (s.next = s) : ((s.next = h.next), (h.next = s)),
        (c.pending = s),
        lr(r, a)
      );
    }
    return (
      (h = c.interleaved),
      h === null ? ((s.next = s), Uc(c)) : ((s.next = h.next), (h.next = s)),
      (c.interleaved = s),
      lr(r, a)
    );
  }
  function nl(r, s, a) {
    if (
      ((s = s.updateQueue), s !== null && ((s = s.shared), (a & 4194240) !== 0))
    ) {
      var c = s.lanes;
      (c &= r.pendingLanes), (a |= c), (s.lanes = a), rc(r, a);
    }
  }
  function Lm(r, s) {
    var a = r.updateQueue,
      c = r.alternate;
    if (c !== null && ((c = c.updateQueue), a === c)) {
      var h = null,
        g = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var x = {
            eventTime: a.eventTime,
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: a.callback,
            next: null,
          };
          g === null ? (h = g = x) : (g = g.next = x), (a = a.next);
        } while (a !== null);
        g === null ? (h = g = s) : (g = g.next = s);
      } else h = g = s;
      (a = {
        baseState: c.baseState,
        firstBaseUpdate: h,
        lastBaseUpdate: g,
        shared: c.shared,
        effects: c.effects,
      }),
        (r.updateQueue = a);
      return;
    }
    (r = a.lastBaseUpdate),
      r === null ? (a.firstBaseUpdate = s) : (r.next = s),
      (a.lastBaseUpdate = s);
  }
  function rl(r, s, a, c) {
    var h = r.updateQueue;
    jr = !1;
    var g = h.firstBaseUpdate,
      x = h.lastBaseUpdate,
      T = h.shared.pending;
    if (T !== null) {
      h.shared.pending = null;
      var N = T,
        F = N.next;
      (N.next = null), x === null ? (g = F) : (x.next = F), (x = N);
      var q = r.alternate;
      q !== null &&
        ((q = q.updateQueue),
        (T = q.lastBaseUpdate),
        T !== x &&
          (T === null ? (q.firstBaseUpdate = F) : (T.next = F),
          (q.lastBaseUpdate = N)));
    }
    if (g !== null) {
      var G = h.baseState;
      (x = 0), (q = F = N = null), (T = g);
      do {
        var H = T.lane,
          ue = T.eventTime;
        if ((c & H) === H) {
          q !== null &&
            (q = q.next =
              {
                eventTime: ue,
                lane: 0,
                tag: T.tag,
                payload: T.payload,
                callback: T.callback,
                next: null,
              });
          e: {
            var me = r,
              ye = T;
            switch (((H = s), (ue = a), ye.tag)) {
              case 1:
                if (((me = ye.payload), typeof me == "function")) {
                  G = me.call(ue, G, H);
                  break e;
                }
                G = me;
                break e;
              case 3:
                me.flags = (me.flags & -65537) | 128;
              case 0:
                if (
                  ((me = ye.payload),
                  (H = typeof me == "function" ? me.call(ue, G, H) : me),
                  H == null)
                )
                  break e;
                G = J({}, G, H);
                break e;
              case 2:
                jr = !0;
            }
          }
          T.callback !== null &&
            T.lane !== 0 &&
            ((r.flags |= 64),
            (H = h.effects),
            H === null ? (h.effects = [T]) : H.push(T));
        } else
          (ue = {
            eventTime: ue,
            lane: H,
            tag: T.tag,
            payload: T.payload,
            callback: T.callback,
            next: null,
          }),
            q === null ? ((F = q = ue), (N = G)) : (q = q.next = ue),
            (x |= H);
        if (((T = T.next), T === null)) {
          if (((T = h.shared.pending), T === null)) break;
          (H = T),
            (T = H.next),
            (H.next = null),
            (h.lastBaseUpdate = H),
            (h.shared.pending = null);
        }
      } while (!0);
      if (
        (q === null && (N = G),
        (h.baseState = N),
        (h.firstBaseUpdate = F),
        (h.lastBaseUpdate = q),
        (s = h.shared.interleaved),
        s !== null)
      ) {
        h = s;
        do (x |= h.lane), (h = h.next);
        while (h !== s);
      } else g === null && (h.shared.lanes = 0);
      (ms |= x), (r.lanes = x), (r.memoizedState = G);
    }
  }
  function Vm(r, s, a) {
    if (((r = s.effects), (s.effects = null), r !== null))
      for (s = 0; s < r.length; s++) {
        var c = r[s],
          h = c.callback;
        if (h !== null) {
          if (((c.callback = null), (c = a), typeof h != "function"))
            throw Error(n(191, h));
          h.call(c);
        }
      }
  }
  var go = {},
    Wn = Dr(go),
    yo = Dr(go),
    vo = Dr(go);
  function hs(r) {
    if (r === go) throw Error(n(174));
    return r;
  }
  function Wc(r, s) {
    switch ((Ze(vo, s), Ze(yo, r), Ze(Wn, go), (r = s.nodeType), r)) {
      case 9:
      case 11:
        s = (s = s.documentElement) ? s.namespaceURI : ee(null, "");
        break;
      default:
        (r = r === 8 ? s.parentNode : s),
          (s = r.namespaceURI || null),
          (r = r.tagName),
          (s = ee(s, r));
    }
    Ye(Wn), Ze(Wn, s);
  }
  function ai() {
    Ye(Wn), Ye(yo), Ye(vo);
  }
  function Fm(r) {
    hs(vo.current);
    var s = hs(Wn.current),
      a = ee(s, r.type);
    s !== a && (Ze(yo, r), Ze(Wn, a));
  }
  function Hc(r) {
    yo.current === r && (Ye(Wn), Ye(yo));
  }
  var tt = Dr(0);
  function sl(r) {
    for (var s = r; s !== null; ) {
      if (s.tag === 13) {
        var a = s.memoizedState;
        if (
          a !== null &&
          ((a = a.dehydrated), a === null || a.data === "$?" || a.data === "$!")
        )
          return s;
      } else if (s.tag === 19 && s.memoizedProps.revealOrder !== void 0) {
        if ((s.flags & 128) !== 0) return s;
      } else if (s.child !== null) {
        (s.child.return = s), (s = s.child);
        continue;
      }
      if (s === r) break;
      for (; s.sibling === null; ) {
        if (s.return === null || s.return === r) return null;
        s = s.return;
      }
      (s.sibling.return = s.return), (s = s.sibling);
    }
    return null;
  }
  var Qc = [];
  function qc() {
    for (var r = 0; r < Qc.length; r++)
      Qc[r]._workInProgressVersionPrimary = null;
    Qc.length = 0;
  }
  var il = j.ReactCurrentDispatcher,
    Kc = j.ReactCurrentBatchConfig,
    ps = 0,
    nt = null,
    wt = null,
    Tt = null,
    ol = !1,
    xo = !1,
    wo = 0,
    yC = 0;
  function Lt() {
    throw Error(n(321));
  }
  function Gc(r, s) {
    if (s === null) return !1;
    for (var a = 0; a < s.length && a < r.length; a++)
      if (!Tn(r[a], s[a])) return !1;
    return !0;
  }
  function Zc(r, s, a, c, h, g) {
    if (
      ((ps = g),
      (nt = s),
      (s.memoizedState = null),
      (s.updateQueue = null),
      (s.lanes = 0),
      (il.current = r === null || r.memoizedState === null ? SC : bC),
      (r = a(c, h)),
      xo)
    ) {
      g = 0;
      do {
        if (((xo = !1), (wo = 0), 25 <= g)) throw Error(n(301));
        (g += 1),
          (Tt = wt = null),
          (s.updateQueue = null),
          (il.current = CC),
          (r = a(c, h));
      } while (xo);
    }
    if (
      ((il.current = ul),
      (s = wt !== null && wt.next !== null),
      (ps = 0),
      (Tt = wt = nt = null),
      (ol = !1),
      s)
    )
      throw Error(n(300));
    return r;
  }
  function Xc() {
    var r = wo !== 0;
    return (wo = 0), r;
  }
  function Hn() {
    var r = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Tt === null ? (nt.memoizedState = Tt = r) : (Tt = Tt.next = r), Tt;
  }
  function mn() {
    if (wt === null) {
      var r = nt.alternate;
      r = r !== null ? r.memoizedState : null;
    } else r = wt.next;
    var s = Tt === null ? nt.memoizedState : Tt.next;
    if (s !== null) (Tt = s), (wt = r);
    else {
      if (r === null) throw Error(n(310));
      (wt = r),
        (r = {
          memoizedState: wt.memoizedState,
          baseState: wt.baseState,
          baseQueue: wt.baseQueue,
          queue: wt.queue,
          next: null,
        }),
        Tt === null ? (nt.memoizedState = Tt = r) : (Tt = Tt.next = r);
    }
    return Tt;
  }
  function So(r, s) {
    return typeof s == "function" ? s(r) : s;
  }
  function Yc(r) {
    var s = mn(),
      a = s.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = r;
    var c = wt,
      h = c.baseQueue,
      g = a.pending;
    if (g !== null) {
      if (h !== null) {
        var x = h.next;
        (h.next = g.next), (g.next = x);
      }
      (c.baseQueue = h = g), (a.pending = null);
    }
    if (h !== null) {
      (g = h.next), (c = c.baseState);
      var T = (x = null),
        N = null,
        F = g;
      do {
        var q = F.lane;
        if ((ps & q) === q)
          N !== null &&
            (N = N.next =
              {
                lane: 0,
                action: F.action,
                hasEagerState: F.hasEagerState,
                eagerState: F.eagerState,
                next: null,
              }),
            (c = F.hasEagerState ? F.eagerState : r(c, F.action));
        else {
          var G = {
            lane: q,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null,
          };
          N === null ? ((T = N = G), (x = c)) : (N = N.next = G),
            (nt.lanes |= q),
            (ms |= q);
        }
        F = F.next;
      } while (F !== null && F !== g);
      N === null ? (x = c) : (N.next = T),
        Tn(c, s.memoizedState) || (Xt = !0),
        (s.memoizedState = c),
        (s.baseState = x),
        (s.baseQueue = N),
        (a.lastRenderedState = c);
    }
    if (((r = a.interleaved), r !== null)) {
      h = r;
      do (g = h.lane), (nt.lanes |= g), (ms |= g), (h = h.next);
      while (h !== r);
    } else h === null && (a.lanes = 0);
    return [s.memoizedState, a.dispatch];
  }
  function Jc(r) {
    var s = mn(),
      a = s.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = r;
    var c = a.dispatch,
      h = a.pending,
      g = s.memoizedState;
    if (h !== null) {
      a.pending = null;
      var x = (h = h.next);
      do (g = r(g, x.action)), (x = x.next);
      while (x !== h);
      Tn(g, s.memoizedState) || (Xt = !0),
        (s.memoizedState = g),
        s.baseQueue === null && (s.baseState = g),
        (a.lastRenderedState = g);
    }
    return [g, c];
  }
  function zm() {}
  function Bm(r, s) {
    var a = nt,
      c = mn(),
      h = s(),
      g = !Tn(c.memoizedState, h);
    if (
      (g && ((c.memoizedState = h), (Xt = !0)),
      (c = c.queue),
      ed(Wm.bind(null, a, c, r), [r]),
      c.getSnapshot !== s || g || (Tt !== null && Tt.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        bo(9, $m.bind(null, a, c, h, s), void 0, null),
        _t === null)
      )
        throw Error(n(349));
      (ps & 30) !== 0 || Um(a, s, h);
    }
    return h;
  }
  function Um(r, s, a) {
    (r.flags |= 16384),
      (r = { getSnapshot: s, value: a }),
      (s = nt.updateQueue),
      s === null
        ? ((s = { lastEffect: null, stores: null }),
          (nt.updateQueue = s),
          (s.stores = [r]))
        : ((a = s.stores), a === null ? (s.stores = [r]) : a.push(r));
  }
  function $m(r, s, a, c) {
    (s.value = a), (s.getSnapshot = c), Hm(s) && Qm(r);
  }
  function Wm(r, s, a) {
    return a(function () {
      Hm(s) && Qm(r);
    });
  }
  function Hm(r) {
    var s = r.getSnapshot;
    r = r.value;
    try {
      var a = s();
      return !Tn(r, a);
    } catch {
      return !0;
    }
  }
  function Qm(r) {
    var s = lr(r, 1);
    s !== null && Nn(s, r, 1, -1);
  }
  function qm(r) {
    var s = Hn();
    return (
      typeof r == "function" && (r = r()),
      (s.memoizedState = s.baseState = r),
      (r = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: So,
        lastRenderedState: r,
      }),
      (s.queue = r),
      (r = r.dispatch = wC.bind(null, nt, r)),
      [s.memoizedState, r]
    );
  }
  function bo(r, s, a, c) {
    return (
      (r = { tag: r, create: s, destroy: a, deps: c, next: null }),
      (s = nt.updateQueue),
      s === null
        ? ((s = { lastEffect: null, stores: null }),
          (nt.updateQueue = s),
          (s.lastEffect = r.next = r))
        : ((a = s.lastEffect),
          a === null
            ? (s.lastEffect = r.next = r)
            : ((c = a.next), (a.next = r), (r.next = c), (s.lastEffect = r))),
      r
    );
  }
  function Km() {
    return mn().memoizedState;
  }
  function al(r, s, a, c) {
    var h = Hn();
    (nt.flags |= r),
      (h.memoizedState = bo(1 | s, a, void 0, c === void 0 ? null : c));
  }
  function ll(r, s, a, c) {
    var h = mn();
    c = c === void 0 ? null : c;
    var g = void 0;
    if (wt !== null) {
      var x = wt.memoizedState;
      if (((g = x.destroy), c !== null && Gc(c, x.deps))) {
        h.memoizedState = bo(s, a, g, c);
        return;
      }
    }
    (nt.flags |= r), (h.memoizedState = bo(1 | s, a, g, c));
  }
  function Gm(r, s) {
    return al(8390656, 8, r, s);
  }
  function ed(r, s) {
    return ll(2048, 8, r, s);
  }
  function Zm(r, s) {
    return ll(4, 2, r, s);
  }
  function Xm(r, s) {
    return ll(4, 4, r, s);
  }
  function Ym(r, s) {
    if (typeof s == "function")
      return (
        (r = r()),
        s(r),
        function () {
          s(null);
        }
      );
    if (s != null)
      return (
        (r = r()),
        (s.current = r),
        function () {
          s.current = null;
        }
      );
  }
  function Jm(r, s, a) {
    return (
      (a = a != null ? a.concat([r]) : null), ll(4, 4, Ym.bind(null, s, r), a)
    );
  }
  function td() {}
  function eg(r, s) {
    var a = mn();
    s = s === void 0 ? null : s;
    var c = a.memoizedState;
    return c !== null && s !== null && Gc(s, c[1])
      ? c[0]
      : ((a.memoizedState = [r, s]), r);
  }
  function tg(r, s) {
    var a = mn();
    s = s === void 0 ? null : s;
    var c = a.memoizedState;
    return c !== null && s !== null && Gc(s, c[1])
      ? c[0]
      : ((r = r()), (a.memoizedState = [r, s]), r);
  }
  function ng(r, s, a) {
    return (ps & 21) === 0
      ? (r.baseState && ((r.baseState = !1), (Xt = !0)), (r.memoizedState = a))
      : (Tn(a, s) ||
          ((a = Dp()), (nt.lanes |= a), (ms |= a), (r.baseState = !0)),
        s);
  }
  function vC(r, s) {
    var a = Ke;
    (Ke = a !== 0 && 4 > a ? a : 4), r(!0);
    var c = Kc.transition;
    Kc.transition = {};
    try {
      r(!1), s();
    } finally {
      (Ke = a), (Kc.transition = c);
    }
  }
  function rg() {
    return mn().memoizedState;
  }
  function xC(r, s, a) {
    var c = zr(r);
    if (
      ((a = {
        lane: c,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      sg(r))
    )
      ig(s, a);
    else if (((a = jm(r, s, a, c)), a !== null)) {
      var h = Ht();
      Nn(a, r, c, h), og(a, s, c);
    }
  }
  function wC(r, s, a) {
    var c = zr(r),
      h = {
        lane: c,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (sg(r)) ig(s, h);
    else {
      var g = r.alternate;
      if (
        r.lanes === 0 &&
        (g === null || g.lanes === 0) &&
        ((g = s.lastRenderedReducer), g !== null)
      )
        try {
          var x = s.lastRenderedState,
            T = g(x, a);
          if (((h.hasEagerState = !0), (h.eagerState = T), Tn(T, x))) {
            var N = s.interleaved;
            N === null
              ? ((h.next = h), Uc(s))
              : ((h.next = N.next), (N.next = h)),
              (s.interleaved = h);
            return;
          }
        } catch {}
      (a = jm(r, s, h, c)),
        a !== null && ((h = Ht()), Nn(a, r, c, h), og(a, s, c));
    }
  }
  function sg(r) {
    var s = r.alternate;
    return r === nt || (s !== null && s === nt);
  }
  function ig(r, s) {
    xo = ol = !0;
    var a = r.pending;
    a === null ? (s.next = s) : ((s.next = a.next), (a.next = s)),
      (r.pending = s);
  }
  function og(r, s, a) {
    if ((a & 4194240) !== 0) {
      var c = s.lanes;
      (c &= r.pendingLanes), (a |= c), (s.lanes = a), rc(r, a);
    }
  }
  var ul = {
      readContext: pn,
      useCallback: Lt,
      useContext: Lt,
      useEffect: Lt,
      useImperativeHandle: Lt,
      useInsertionEffect: Lt,
      useLayoutEffect: Lt,
      useMemo: Lt,
      useReducer: Lt,
      useRef: Lt,
      useState: Lt,
      useDebugValue: Lt,
      useDeferredValue: Lt,
      useTransition: Lt,
      useMutableSource: Lt,
      useSyncExternalStore: Lt,
      useId: Lt,
      unstable_isNewReconciler: !1,
    },
    SC = {
      readContext: pn,
      useCallback: function (r, s) {
        return (Hn().memoizedState = [r, s === void 0 ? null : s]), r;
      },
      useContext: pn,
      useEffect: Gm,
      useImperativeHandle: function (r, s, a) {
        return (
          (a = a != null ? a.concat([r]) : null),
          al(4194308, 4, Ym.bind(null, s, r), a)
        );
      },
      useLayoutEffect: function (r, s) {
        return al(4194308, 4, r, s);
      },
      useInsertionEffect: function (r, s) {
        return al(4, 2, r, s);
      },
      useMemo: function (r, s) {
        var a = Hn();
        return (
          (s = s === void 0 ? null : s),
          (r = r()),
          (a.memoizedState = [r, s]),
          r
        );
      },
      useReducer: function (r, s, a) {
        var c = Hn();
        return (
          (s = a !== void 0 ? a(s) : s),
          (c.memoizedState = c.baseState = s),
          (r = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: r,
            lastRenderedState: s,
          }),
          (c.queue = r),
          (r = r.dispatch = xC.bind(null, nt, r)),
          [c.memoizedState, r]
        );
      },
      useRef: function (r) {
        var s = Hn();
        return (r = { current: r }), (s.memoizedState = r);
      },
      useState: qm,
      useDebugValue: td,
      useDeferredValue: function (r) {
        return (Hn().memoizedState = r);
      },
      useTransition: function () {
        var r = qm(!1),
          s = r[0];
        return (r = vC.bind(null, r[1])), (Hn().memoizedState = r), [s, r];
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (r, s, a) {
        var c = nt,
          h = Hn();
        if (et) {
          if (a === void 0) throw Error(n(407));
          a = a();
        } else {
          if (((a = s()), _t === null)) throw Error(n(349));
          (ps & 30) !== 0 || Um(c, s, a);
        }
        h.memoizedState = a;
        var g = { value: a, getSnapshot: s };
        return (
          (h.queue = g),
          Gm(Wm.bind(null, c, g, r), [r]),
          (c.flags |= 2048),
          bo(9, $m.bind(null, c, g, a, s), void 0, null),
          a
        );
      },
      useId: function () {
        var r = Hn(),
          s = _t.identifierPrefix;
        if (et) {
          var a = ar,
            c = or;
          (a = (c & ~(1 << (32 - Pn(c) - 1))).toString(32) + a),
            (s = ":" + s + "R" + a),
            (a = wo++),
            0 < a && (s += "H" + a.toString(32)),
            (s += ":");
        } else (a = yC++), (s = ":" + s + "r" + a.toString(32) + ":");
        return (r.memoizedState = s);
      },
      unstable_isNewReconciler: !1,
    },
    bC = {
      readContext: pn,
      useCallback: eg,
      useContext: pn,
      useEffect: ed,
      useImperativeHandle: Jm,
      useInsertionEffect: Zm,
      useLayoutEffect: Xm,
      useMemo: tg,
      useReducer: Yc,
      useRef: Km,
      useState: function () {
        return Yc(So);
      },
      useDebugValue: td,
      useDeferredValue: function (r) {
        var s = mn();
        return ng(s, wt.memoizedState, r);
      },
      useTransition: function () {
        var r = Yc(So)[0],
          s = mn().memoizedState;
        return [r, s];
      },
      useMutableSource: zm,
      useSyncExternalStore: Bm,
      useId: rg,
      unstable_isNewReconciler: !1,
    },
    CC = {
      readContext: pn,
      useCallback: eg,
      useContext: pn,
      useEffect: ed,
      useImperativeHandle: Jm,
      useInsertionEffect: Zm,
      useLayoutEffect: Xm,
      useMemo: tg,
      useReducer: Jc,
      useRef: Km,
      useState: function () {
        return Jc(So);
      },
      useDebugValue: td,
      useDeferredValue: function (r) {
        var s = mn();
        return wt === null ? (s.memoizedState = r) : ng(s, wt.memoizedState, r);
      },
      useTransition: function () {
        var r = Jc(So)[0],
          s = mn().memoizedState;
        return [r, s];
      },
      useMutableSource: zm,
      useSyncExternalStore: Bm,
      useId: rg,
      unstable_isNewReconciler: !1,
    };
  function kn(r, s) {
    if (r && r.defaultProps) {
      (s = J({}, s)), (r = r.defaultProps);
      for (var a in r) s[a] === void 0 && (s[a] = r[a]);
      return s;
    }
    return s;
  }
  function nd(r, s, a, c) {
    (s = r.memoizedState),
      (a = a(c, s)),
      (a = a == null ? s : J({}, s, a)),
      (r.memoizedState = a),
      r.lanes === 0 && (r.updateQueue.baseState = a);
  }
  var cl = {
    isMounted: function (r) {
      return (r = r._reactInternals) ? as(r) === r : !1;
    },
    enqueueSetState: function (r, s, a) {
      r = r._reactInternals;
      var c = Ht(),
        h = zr(r),
        g = ur(c, h);
      (g.payload = s),
        a != null && (g.callback = a),
        (s = Ir(r, g, h)),
        s !== null && (Nn(s, r, h, c), nl(s, r, h));
    },
    enqueueReplaceState: function (r, s, a) {
      r = r._reactInternals;
      var c = Ht(),
        h = zr(r),
        g = ur(c, h);
      (g.tag = 1),
        (g.payload = s),
        a != null && (g.callback = a),
        (s = Ir(r, g, h)),
        s !== null && (Nn(s, r, h, c), nl(s, r, h));
    },
    enqueueForceUpdate: function (r, s) {
      r = r._reactInternals;
      var a = Ht(),
        c = zr(r),
        h = ur(a, c);
      (h.tag = 2),
        s != null && (h.callback = s),
        (s = Ir(r, h, c)),
        s !== null && (Nn(s, r, c, a), nl(s, r, c));
    },
  };
  function ag(r, s, a, c, h, g, x) {
    return (
      (r = r.stateNode),
      typeof r.shouldComponentUpdate == "function"
        ? r.shouldComponentUpdate(c, g, x)
        : s.prototype && s.prototype.isPureReactComponent
        ? !ao(a, c) || !ao(h, g)
        : !0
    );
  }
  function lg(r, s, a) {
    var c = !1,
      h = Or,
      g = s.contextType;
    return (
      typeof g == "object" && g !== null
        ? (g = pn(g))
        : ((h = Zt(s) ? us : It.current),
          (c = s.contextTypes),
          (g = (c = c != null) ? ei(r, h) : Or)),
      (s = new s(a, g)),
      (r.memoizedState =
        s.state !== null && s.state !== void 0 ? s.state : null),
      (s.updater = cl),
      (r.stateNode = s),
      (s._reactInternals = r),
      c &&
        ((r = r.stateNode),
        (r.__reactInternalMemoizedUnmaskedChildContext = h),
        (r.__reactInternalMemoizedMaskedChildContext = g)),
      s
    );
  }
  function ug(r, s, a, c) {
    (r = s.state),
      typeof s.componentWillReceiveProps == "function" &&
        s.componentWillReceiveProps(a, c),
      typeof s.UNSAFE_componentWillReceiveProps == "function" &&
        s.UNSAFE_componentWillReceiveProps(a, c),
      s.state !== r && cl.enqueueReplaceState(s, s.state, null);
  }
  function rd(r, s, a, c) {
    var h = r.stateNode;
    (h.props = a), (h.state = r.memoizedState), (h.refs = {}), $c(r);
    var g = s.contextType;
    typeof g == "object" && g !== null
      ? (h.context = pn(g))
      : ((g = Zt(s) ? us : It.current), (h.context = ei(r, g))),
      (h.state = r.memoizedState),
      (g = s.getDerivedStateFromProps),
      typeof g == "function" && (nd(r, s, g, a), (h.state = r.memoizedState)),
      typeof s.getDerivedStateFromProps == "function" ||
        typeof h.getSnapshotBeforeUpdate == "function" ||
        (typeof h.UNSAFE_componentWillMount != "function" &&
          typeof h.componentWillMount != "function") ||
        ((s = h.state),
        typeof h.componentWillMount == "function" && h.componentWillMount(),
        typeof h.UNSAFE_componentWillMount == "function" &&
          h.UNSAFE_componentWillMount(),
        s !== h.state && cl.enqueueReplaceState(h, h.state, null),
        rl(r, a, h, c),
        (h.state = r.memoizedState)),
      typeof h.componentDidMount == "function" && (r.flags |= 4194308);
  }
  function li(r, s) {
    try {
      var a = "",
        c = s;
      do (a += Ie(c)), (c = c.return);
      while (c);
      var h = a;
    } catch (g) {
      h =
        `
Error generating stack: ` +
        g.message +
        `
` +
        g.stack;
    }
    return { value: r, source: s, stack: h, digest: null };
  }
  function sd(r, s, a) {
    return { value: r, source: null, stack: a ?? null, digest: s ?? null };
  }
  function id(r, s) {
    try {
      console.error(s.value);
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  var PC = typeof WeakMap == "function" ? WeakMap : Map;
  function cg(r, s, a) {
    (a = ur(-1, a)), (a.tag = 3), (a.payload = { element: null });
    var c = s.value;
    return (
      (a.callback = function () {
        yl || ((yl = !0), (wd = c)), id(r, s);
      }),
      a
    );
  }
  function dg(r, s, a) {
    (a = ur(-1, a)), (a.tag = 3);
    var c = r.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var h = s.value;
      (a.payload = function () {
        return c(h);
      }),
        (a.callback = function () {
          id(r, s);
        });
    }
    var g = r.stateNode;
    return (
      g !== null &&
        typeof g.componentDidCatch == "function" &&
        (a.callback = function () {
          id(r, s),
            typeof c != "function" &&
              (Vr === null ? (Vr = new Set([this])) : Vr.add(this));
          var x = s.stack;
          this.componentDidCatch(s.value, {
            componentStack: x !== null ? x : "",
          });
        }),
      a
    );
  }
  function fg(r, s, a) {
    var c = r.pingCache;
    if (c === null) {
      c = r.pingCache = new PC();
      var h = new Set();
      c.set(s, h);
    } else (h = c.get(s)), h === void 0 && ((h = new Set()), c.set(s, h));
    h.has(a) || (h.add(a), (r = VC.bind(null, r, s, a)), s.then(r, r));
  }
  function hg(r) {
    do {
      var s;
      if (
        ((s = r.tag === 13) &&
          ((s = r.memoizedState),
          (s = s !== null ? s.dehydrated !== null : !0)),
        s)
      )
        return r;
      r = r.return;
    } while (r !== null);
    return null;
  }
  function pg(r, s, a, c, h) {
    return (r.mode & 1) === 0
      ? (r === s
          ? (r.flags |= 65536)
          : ((r.flags |= 128),
            (a.flags |= 131072),
            (a.flags &= -52805),
            a.tag === 1 &&
              (a.alternate === null
                ? (a.tag = 17)
                : ((s = ur(-1, 1)), (s.tag = 2), Ir(a, s, 1))),
            (a.lanes |= 1)),
        r)
      : ((r.flags |= 65536), (r.lanes = h), r);
  }
  var TC = j.ReactCurrentOwner,
    Xt = !1;
  function Wt(r, s, a, c) {
    s.child = r === null ? Mm(s, null, a, c) : si(s, r.child, a, c);
  }
  function mg(r, s, a, c, h) {
    a = a.render;
    var g = s.ref;
    return (
      oi(s, h),
      (c = Zc(r, s, a, c, g, h)),
      (a = Xc()),
      r !== null && !Xt
        ? ((s.updateQueue = r.updateQueue),
          (s.flags &= -2053),
          (r.lanes &= ~h),
          cr(r, s, h))
        : (et && a && Oc(s), (s.flags |= 1), Wt(r, s, c, h), s.child)
    );
  }
  function gg(r, s, a, c, h) {
    if (r === null) {
      var g = a.type;
      return typeof g == "function" &&
        !kd(g) &&
        g.defaultProps === void 0 &&
        a.compare === null &&
        a.defaultProps === void 0
        ? ((s.tag = 15), (s.type = g), yg(r, s, g, c, h))
        : ((r = Cl(a.type, null, c, s, s.mode, h)),
          (r.ref = s.ref),
          (r.return = s),
          (s.child = r));
    }
    if (((g = r.child), (r.lanes & h) === 0)) {
      var x = g.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : ao), a(x, c) && r.ref === s.ref)
      )
        return cr(r, s, h);
    }
    return (
      (s.flags |= 1),
      (r = Ur(g, c)),
      (r.ref = s.ref),
      (r.return = s),
      (s.child = r)
    );
  }
  function yg(r, s, a, c, h) {
    if (r !== null) {
      var g = r.memoizedProps;
      if (ao(g, c) && r.ref === s.ref)
        if (((Xt = !1), (s.pendingProps = c = g), (r.lanes & h) !== 0))
          (r.flags & 131072) !== 0 && (Xt = !0);
        else return (s.lanes = r.lanes), cr(r, s, h);
    }
    return od(r, s, a, c, h);
  }
  function vg(r, s, a) {
    var c = s.pendingProps,
      h = c.children,
      g = r !== null ? r.memoizedState : null;
    if (c.mode === "hidden")
      if ((s.mode & 1) === 0)
        (s.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Ze(ci, sn),
          (sn |= a);
      else {
        if ((a & 1073741824) === 0)
          return (
            (r = g !== null ? g.baseLanes | a : a),
            (s.lanes = s.childLanes = 1073741824),
            (s.memoizedState = {
              baseLanes: r,
              cachePool: null,
              transitions: null,
            }),
            (s.updateQueue = null),
            Ze(ci, sn),
            (sn |= r),
            null
          );
        (s.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (c = g !== null ? g.baseLanes : a),
          Ze(ci, sn),
          (sn |= c);
      }
    else
      g !== null ? ((c = g.baseLanes | a), (s.memoizedState = null)) : (c = a),
        Ze(ci, sn),
        (sn |= c);
    return Wt(r, s, h, a), s.child;
  }
  function xg(r, s) {
    var a = s.ref;
    ((r === null && a !== null) || (r !== null && r.ref !== a)) &&
      ((s.flags |= 512), (s.flags |= 2097152));
  }
  function od(r, s, a, c, h) {
    var g = Zt(a) ? us : It.current;
    return (
      (g = ei(s, g)),
      oi(s, h),
      (a = Zc(r, s, a, c, g, h)),
      (c = Xc()),
      r !== null && !Xt
        ? ((s.updateQueue = r.updateQueue),
          (s.flags &= -2053),
          (r.lanes &= ~h),
          cr(r, s, h))
        : (et && c && Oc(s), (s.flags |= 1), Wt(r, s, a, h), s.child)
    );
  }
  function wg(r, s, a, c, h) {
    if (Zt(a)) {
      var g = !0;
      Ka(s);
    } else g = !1;
    if ((oi(s, h), s.stateNode === null))
      fl(r, s), lg(s, a, c), rd(s, a, c, h), (c = !0);
    else if (r === null) {
      var x = s.stateNode,
        T = s.memoizedProps;
      x.props = T;
      var N = x.context,
        F = a.contextType;
      typeof F == "object" && F !== null
        ? (F = pn(F))
        : ((F = Zt(a) ? us : It.current), (F = ei(s, F)));
      var q = a.getDerivedStateFromProps,
        G =
          typeof q == "function" ||
          typeof x.getSnapshotBeforeUpdate == "function";
      G ||
        (typeof x.UNSAFE_componentWillReceiveProps != "function" &&
          typeof x.componentWillReceiveProps != "function") ||
        ((T !== c || N !== F) && ug(s, x, c, F)),
        (jr = !1);
      var H = s.memoizedState;
      (x.state = H),
        rl(s, c, x, h),
        (N = s.memoizedState),
        T !== c || H !== N || Gt.current || jr
          ? (typeof q == "function" && (nd(s, a, q, c), (N = s.memoizedState)),
            (T = jr || ag(s, a, T, c, H, N, F))
              ? (G ||
                  (typeof x.UNSAFE_componentWillMount != "function" &&
                    typeof x.componentWillMount != "function") ||
                  (typeof x.componentWillMount == "function" &&
                    x.componentWillMount(),
                  typeof x.UNSAFE_componentWillMount == "function" &&
                    x.UNSAFE_componentWillMount()),
                typeof x.componentDidMount == "function" &&
                  (s.flags |= 4194308))
              : (typeof x.componentDidMount == "function" &&
                  (s.flags |= 4194308),
                (s.memoizedProps = c),
                (s.memoizedState = N)),
            (x.props = c),
            (x.state = N),
            (x.context = F),
            (c = T))
          : (typeof x.componentDidMount == "function" && (s.flags |= 4194308),
            (c = !1));
    } else {
      (x = s.stateNode),
        Im(r, s),
        (T = s.memoizedProps),
        (F = s.type === s.elementType ? T : kn(s.type, T)),
        (x.props = F),
        (G = s.pendingProps),
        (H = x.context),
        (N = a.contextType),
        typeof N == "object" && N !== null
          ? (N = pn(N))
          : ((N = Zt(a) ? us : It.current), (N = ei(s, N)));
      var ue = a.getDerivedStateFromProps;
      (q =
        typeof ue == "function" ||
        typeof x.getSnapshotBeforeUpdate == "function") ||
        (typeof x.UNSAFE_componentWillReceiveProps != "function" &&
          typeof x.componentWillReceiveProps != "function") ||
        ((T !== G || H !== N) && ug(s, x, c, N)),
        (jr = !1),
        (H = s.memoizedState),
        (x.state = H),
        rl(s, c, x, h);
      var me = s.memoizedState;
      T !== G || H !== me || Gt.current || jr
        ? (typeof ue == "function" && (nd(s, a, ue, c), (me = s.memoizedState)),
          (F = jr || ag(s, a, F, c, H, me, N) || !1)
            ? (q ||
                (typeof x.UNSAFE_componentWillUpdate != "function" &&
                  typeof x.componentWillUpdate != "function") ||
                (typeof x.componentWillUpdate == "function" &&
                  x.componentWillUpdate(c, me, N),
                typeof x.UNSAFE_componentWillUpdate == "function" &&
                  x.UNSAFE_componentWillUpdate(c, me, N)),
              typeof x.componentDidUpdate == "function" && (s.flags |= 4),
              typeof x.getSnapshotBeforeUpdate == "function" &&
                (s.flags |= 1024))
            : (typeof x.componentDidUpdate != "function" ||
                (T === r.memoizedProps && H === r.memoizedState) ||
                (s.flags |= 4),
              typeof x.getSnapshotBeforeUpdate != "function" ||
                (T === r.memoizedProps && H === r.memoizedState) ||
                (s.flags |= 1024),
              (s.memoizedProps = c),
              (s.memoizedState = me)),
          (x.props = c),
          (x.state = me),
          (x.context = N),
          (c = F))
        : (typeof x.componentDidUpdate != "function" ||
            (T === r.memoizedProps && H === r.memoizedState) ||
            (s.flags |= 4),
          typeof x.getSnapshotBeforeUpdate != "function" ||
            (T === r.memoizedProps && H === r.memoizedState) ||
            (s.flags |= 1024),
          (c = !1));
    }
    return ad(r, s, a, c, g, h);
  }
  function ad(r, s, a, c, h, g) {
    xg(r, s);
    var x = (s.flags & 128) !== 0;
    if (!c && !x) return h && Tm(s, a, !1), cr(r, s, g);
    (c = s.stateNode), (TC.current = s);
    var T =
      x && typeof a.getDerivedStateFromError != "function" ? null : c.render();
    return (
      (s.flags |= 1),
      r !== null && x
        ? ((s.child = si(s, r.child, null, g)), (s.child = si(s, null, T, g)))
        : Wt(r, s, T, g),
      (s.memoizedState = c.state),
      h && Tm(s, a, !0),
      s.child
    );
  }
  function Sg(r) {
    var s = r.stateNode;
    s.pendingContext
      ? Cm(r, s.pendingContext, s.pendingContext !== s.context)
      : s.context && Cm(r, s.context, !1),
      Wc(r, s.containerInfo);
  }
  function bg(r, s, a, c, h) {
    return ri(), Lc(h), (s.flags |= 256), Wt(r, s, a, c), s.child;
  }
  var ld = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ud(r) {
    return { baseLanes: r, cachePool: null, transitions: null };
  }
  function Cg(r, s, a) {
    var c = s.pendingProps,
      h = tt.current,
      g = !1,
      x = (s.flags & 128) !== 0,
      T;
    if (
      ((T = x) ||
        (T = r !== null && r.memoizedState === null ? !1 : (h & 2) !== 0),
      T
        ? ((g = !0), (s.flags &= -129))
        : (r === null || r.memoizedState !== null) && (h |= 1),
      Ze(tt, h & 1),
      r === null)
    )
      return (
        Ic(s),
        (r = s.memoizedState),
        r !== null && ((r = r.dehydrated), r !== null)
          ? ((s.mode & 1) === 0
              ? (s.lanes = 1)
              : r.data === "$!"
              ? (s.lanes = 8)
              : (s.lanes = 1073741824),
            null)
          : ((x = c.children),
            (r = c.fallback),
            g
              ? ((c = s.mode),
                (g = s.child),
                (x = { mode: "hidden", children: x }),
                (c & 1) === 0 && g !== null
                  ? ((g.childLanes = 0), (g.pendingProps = x))
                  : (g = Pl(x, c, 0, null)),
                (r = xs(r, c, a, null)),
                (g.return = s),
                (r.return = s),
                (g.sibling = r),
                (s.child = g),
                (s.child.memoizedState = ud(a)),
                (s.memoizedState = ld),
                r)
              : cd(s, x))
      );
    if (((h = r.memoizedState), h !== null && ((T = h.dehydrated), T !== null)))
      return _C(r, s, x, c, T, h, a);
    if (g) {
      (g = c.fallback), (x = s.mode), (h = r.child), (T = h.sibling);
      var N = { mode: "hidden", children: c.children };
      return (
        (x & 1) === 0 && s.child !== h
          ? ((c = s.child),
            (c.childLanes = 0),
            (c.pendingProps = N),
            (s.deletions = null))
          : ((c = Ur(h, N)), (c.subtreeFlags = h.subtreeFlags & 14680064)),
        T !== null ? (g = Ur(T, g)) : ((g = xs(g, x, a, null)), (g.flags |= 2)),
        (g.return = s),
        (c.return = s),
        (c.sibling = g),
        (s.child = c),
        (c = g),
        (g = s.child),
        (x = r.child.memoizedState),
        (x =
          x === null
            ? ud(a)
            : {
                baseLanes: x.baseLanes | a,
                cachePool: null,
                transitions: x.transitions,
              }),
        (g.memoizedState = x),
        (g.childLanes = r.childLanes & ~a),
        (s.memoizedState = ld),
        c
      );
    }
    return (
      (g = r.child),
      (r = g.sibling),
      (c = Ur(g, { mode: "visible", children: c.children })),
      (s.mode & 1) === 0 && (c.lanes = a),
      (c.return = s),
      (c.sibling = null),
      r !== null &&
        ((a = s.deletions),
        a === null ? ((s.deletions = [r]), (s.flags |= 16)) : a.push(r)),
      (s.child = c),
      (s.memoizedState = null),
      c
    );
  }
  function cd(r, s) {
    return (
      (s = Pl({ mode: "visible", children: s }, r.mode, 0, null)),
      (s.return = r),
      (r.child = s)
    );
  }
  function dl(r, s, a, c) {
    return (
      c !== null && Lc(c),
      si(s, r.child, null, a),
      (r = cd(s, s.pendingProps.children)),
      (r.flags |= 2),
      (s.memoizedState = null),
      r
    );
  }
  function _C(r, s, a, c, h, g, x) {
    if (a)
      return s.flags & 256
        ? ((s.flags &= -257), (c = sd(Error(n(422)))), dl(r, s, x, c))
        : s.memoizedState !== null
        ? ((s.child = r.child), (s.flags |= 128), null)
        : ((g = c.fallback),
          (h = s.mode),
          (c = Pl({ mode: "visible", children: c.children }, h, 0, null)),
          (g = xs(g, h, x, null)),
          (g.flags |= 2),
          (c.return = s),
          (g.return = s),
          (c.sibling = g),
          (s.child = c),
          (s.mode & 1) !== 0 && si(s, r.child, null, x),
          (s.child.memoizedState = ud(x)),
          (s.memoizedState = ld),
          g);
    if ((s.mode & 1) === 0) return dl(r, s, x, null);
    if (h.data === "$!") {
      if (((c = h.nextSibling && h.nextSibling.dataset), c)) var T = c.dgst;
      return (
        (c = T), (g = Error(n(419))), (c = sd(g, c, void 0)), dl(r, s, x, c)
      );
    }
    if (((T = (x & r.childLanes) !== 0), Xt || T)) {
      if (((c = _t), c !== null)) {
        switch (x & -x) {
          case 4:
            h = 2;
            break;
          case 16:
            h = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            h = 32;
            break;
          case 536870912:
            h = 268435456;
            break;
          default:
            h = 0;
        }
        (h = (h & (c.suspendedLanes | x)) !== 0 ? 0 : h),
          h !== 0 &&
            h !== g.retryLane &&
            ((g.retryLane = h), lr(r, h), Nn(c, r, h, -1));
      }
      return _d(), (c = sd(Error(n(421)))), dl(r, s, x, c);
    }
    return h.data === "$?"
      ? ((s.flags |= 128),
        (s.child = r.child),
        (s = FC.bind(null, r)),
        (h._reactRetry = s),
        null)
      : ((r = g.treeContext),
        (rn = Rr(h.nextSibling)),
        (nn = s),
        (et = !0),
        (_n = null),
        r !== null &&
          ((fn[hn++] = or),
          (fn[hn++] = ar),
          (fn[hn++] = cs),
          (or = r.id),
          (ar = r.overflow),
          (cs = s)),
        (s = cd(s, c.children)),
        (s.flags |= 4096),
        s);
  }
  function Pg(r, s, a) {
    r.lanes |= s;
    var c = r.alternate;
    c !== null && (c.lanes |= s), Bc(r.return, s, a);
  }
  function dd(r, s, a, c, h) {
    var g = r.memoizedState;
    g === null
      ? (r.memoizedState = {
          isBackwards: s,
          rendering: null,
          renderingStartTime: 0,
          last: c,
          tail: a,
          tailMode: h,
        })
      : ((g.isBackwards = s),
        (g.rendering = null),
        (g.renderingStartTime = 0),
        (g.last = c),
        (g.tail = a),
        (g.tailMode = h));
  }
  function Tg(r, s, a) {
    var c = s.pendingProps,
      h = c.revealOrder,
      g = c.tail;
    if ((Wt(r, s, c.children, a), (c = tt.current), (c & 2) !== 0))
      (c = (c & 1) | 2), (s.flags |= 128);
    else {
      if (r !== null && (r.flags & 128) !== 0)
        e: for (r = s.child; r !== null; ) {
          if (r.tag === 13) r.memoizedState !== null && Pg(r, a, s);
          else if (r.tag === 19) Pg(r, a, s);
          else if (r.child !== null) {
            (r.child.return = r), (r = r.child);
            continue;
          }
          if (r === s) break e;
          for (; r.sibling === null; ) {
            if (r.return === null || r.return === s) break e;
            r = r.return;
          }
          (r.sibling.return = r.return), (r = r.sibling);
        }
      c &= 1;
    }
    if ((Ze(tt, c), (s.mode & 1) === 0)) s.memoizedState = null;
    else
      switch (h) {
        case "forwards":
          for (a = s.child, h = null; a !== null; )
            (r = a.alternate),
              r !== null && sl(r) === null && (h = a),
              (a = a.sibling);
          (a = h),
            a === null
              ? ((h = s.child), (s.child = null))
              : ((h = a.sibling), (a.sibling = null)),
            dd(s, !1, h, a, g);
          break;
        case "backwards":
          for (a = null, h = s.child, s.child = null; h !== null; ) {
            if (((r = h.alternate), r !== null && sl(r) === null)) {
              s.child = h;
              break;
            }
            (r = h.sibling), (h.sibling = a), (a = h), (h = r);
          }
          dd(s, !0, a, null, g);
          break;
        case "together":
          dd(s, !1, null, null, void 0);
          break;
        default:
          s.memoizedState = null;
      }
    return s.child;
  }
  function fl(r, s) {
    (s.mode & 1) === 0 &&
      r !== null &&
      ((r.alternate = null), (s.alternate = null), (s.flags |= 2));
  }
  function cr(r, s, a) {
    if (
      (r !== null && (s.dependencies = r.dependencies),
      (ms |= s.lanes),
      (a & s.childLanes) === 0)
    )
      return null;
    if (r !== null && s.child !== r.child) throw Error(n(153));
    if (s.child !== null) {
      for (
        r = s.child, a = Ur(r, r.pendingProps), s.child = a, a.return = s;
        r.sibling !== null;

      )
        (r = r.sibling),
          (a = a.sibling = Ur(r, r.pendingProps)),
          (a.return = s);
      a.sibling = null;
    }
    return s.child;
  }
  function kC(r, s, a) {
    switch (s.tag) {
      case 3:
        Sg(s), ri();
        break;
      case 5:
        Fm(s);
        break;
      case 1:
        Zt(s.type) && Ka(s);
        break;
      case 4:
        Wc(s, s.stateNode.containerInfo);
        break;
      case 10:
        var c = s.type._context,
          h = s.memoizedProps.value;
        Ze(el, c._currentValue), (c._currentValue = h);
        break;
      case 13:
        if (((c = s.memoizedState), c !== null))
          return c.dehydrated !== null
            ? (Ze(tt, tt.current & 1), (s.flags |= 128), null)
            : (a & s.child.childLanes) !== 0
            ? Cg(r, s, a)
            : (Ze(tt, tt.current & 1),
              (r = cr(r, s, a)),
              r !== null ? r.sibling : null);
        Ze(tt, tt.current & 1);
        break;
      case 19:
        if (((c = (a & s.childLanes) !== 0), (r.flags & 128) !== 0)) {
          if (c) return Tg(r, s, a);
          s.flags |= 128;
        }
        if (
          ((h = s.memoizedState),
          h !== null &&
            ((h.rendering = null), (h.tail = null), (h.lastEffect = null)),
          Ze(tt, tt.current),
          c)
        )
          break;
        return null;
      case 22:
      case 23:
        return (s.lanes = 0), vg(r, s, a);
    }
    return cr(r, s, a);
  }
  var _g, fd, kg, Eg;
  (_g = function (r, s) {
    for (var a = s.child; a !== null; ) {
      if (a.tag === 5 || a.tag === 6) r.appendChild(a.stateNode);
      else if (a.tag !== 4 && a.child !== null) {
        (a.child.return = a), (a = a.child);
        continue;
      }
      if (a === s) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === s) return;
        a = a.return;
      }
      (a.sibling.return = a.return), (a = a.sibling);
    }
  }),
    (fd = function () {}),
    (kg = function (r, s, a, c) {
      var h = r.memoizedProps;
      if (h !== c) {
        (r = s.stateNode), hs(Wn.current);
        var g = null;
        switch (a) {
          case "input":
            (h = Is(r, h)), (c = Is(r, c)), (g = []);
            break;
          case "select":
            (h = J({}, h, { value: void 0 })),
              (c = J({}, c, { value: void 0 })),
              (g = []);
            break;
          case "textarea":
            (h = A(r, h)), (c = A(r, c)), (g = []);
            break;
          default:
            typeof h.onClick != "function" &&
              typeof c.onClick == "function" &&
              (r.onclick = Ha);
        }
        Bs(a, c);
        var x;
        a = null;
        for (F in h)
          if (!c.hasOwnProperty(F) && h.hasOwnProperty(F) && h[F] != null)
            if (F === "style") {
              var T = h[F];
              for (x in T) T.hasOwnProperty(x) && (a || (a = {}), (a[x] = ""));
            } else
              F !== "dangerouslySetInnerHTML" &&
                F !== "children" &&
                F !== "suppressContentEditableWarning" &&
                F !== "suppressHydrationWarning" &&
                F !== "autoFocus" &&
                (o.hasOwnProperty(F)
                  ? g || (g = [])
                  : (g = g || []).push(F, null));
        for (F in c) {
          var N = c[F];
          if (
            ((T = h?.[F]),
            c.hasOwnProperty(F) && N !== T && (N != null || T != null))
          )
            if (F === "style")
              if (T) {
                for (x in T)
                  !T.hasOwnProperty(x) ||
                    (N && N.hasOwnProperty(x)) ||
                    (a || (a = {}), (a[x] = ""));
                for (x in N)
                  N.hasOwnProperty(x) &&
                    T[x] !== N[x] &&
                    (a || (a = {}), (a[x] = N[x]));
              } else a || (g || (g = []), g.push(F, a)), (a = N);
            else
              F === "dangerouslySetInnerHTML"
                ? ((N = N ? N.__html : void 0),
                  (T = T ? T.__html : void 0),
                  N != null && T !== N && (g = g || []).push(F, N))
                : F === "children"
                ? (typeof N != "string" && typeof N != "number") ||
                  (g = g || []).push(F, "" + N)
                : F !== "suppressContentEditableWarning" &&
                  F !== "suppressHydrationWarning" &&
                  (o.hasOwnProperty(F)
                    ? (N != null && F === "onScroll" && Xe("scroll", r),
                      g || T === N || (g = []))
                    : (g = g || []).push(F, N));
        }
        a && (g = g || []).push("style", a);
        var F = g;
        (s.updateQueue = F) && (s.flags |= 4);
      }
    }),
    (Eg = function (r, s, a, c) {
      a !== c && (s.flags |= 4);
    });
  function Co(r, s) {
    if (!et)
      switch (r.tailMode) {
        case "hidden":
          s = r.tail;
          for (var a = null; s !== null; )
            s.alternate !== null && (a = s), (s = s.sibling);
          a === null ? (r.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = r.tail;
          for (var c = null; a !== null; )
            a.alternate !== null && (c = a), (a = a.sibling);
          c === null
            ? s || r.tail === null
              ? (r.tail = null)
              : (r.tail.sibling = null)
            : (c.sibling = null);
      }
  }
  function Vt(r) {
    var s = r.alternate !== null && r.alternate.child === r.child,
      a = 0,
      c = 0;
    if (s)
      for (var h = r.child; h !== null; )
        (a |= h.lanes | h.childLanes),
          (c |= h.subtreeFlags & 14680064),
          (c |= h.flags & 14680064),
          (h.return = r),
          (h = h.sibling);
    else
      for (h = r.child; h !== null; )
        (a |= h.lanes | h.childLanes),
          (c |= h.subtreeFlags),
          (c |= h.flags),
          (h.return = r),
          (h = h.sibling);
    return (r.subtreeFlags |= c), (r.childLanes = a), s;
  }
  function EC(r, s, a) {
    var c = s.pendingProps;
    switch ((Mc(s), s.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Vt(s), null;
      case 1:
        return Zt(s.type) && qa(), Vt(s), null;
      case 3:
        return (
          (c = s.stateNode),
          ai(),
          Ye(Gt),
          Ye(It),
          qc(),
          c.pendingContext &&
            ((c.context = c.pendingContext), (c.pendingContext = null)),
          (r === null || r.child === null) &&
            (Ya(s)
              ? (s.flags |= 4)
              : r === null ||
                (r.memoizedState.isDehydrated && (s.flags & 256) === 0) ||
                ((s.flags |= 1024), _n !== null && (Cd(_n), (_n = null)))),
          fd(r, s),
          Vt(s),
          null
        );
      case 5:
        Hc(s);
        var h = hs(vo.current);
        if (((a = s.type), r !== null && s.stateNode != null))
          kg(r, s, a, c, h),
            r.ref !== s.ref && ((s.flags |= 512), (s.flags |= 2097152));
        else {
          if (!c) {
            if (s.stateNode === null) throw Error(n(166));
            return Vt(s), null;
          }
          if (((r = hs(Wn.current)), Ya(s))) {
            (c = s.stateNode), (a = s.type);
            var g = s.memoizedProps;
            switch (((c[$n] = s), (c[ho] = g), (r = (s.mode & 1) !== 0), a)) {
              case "dialog":
                Xe("cancel", c), Xe("close", c);
                break;
              case "iframe":
              case "object":
              case "embed":
                Xe("load", c);
                break;
              case "video":
              case "audio":
                for (h = 0; h < uo.length; h++) Xe(uo[h], c);
                break;
              case "source":
                Xe("error", c);
                break;
              case "img":
              case "image":
              case "link":
                Xe("error", c), Xe("load", c);
                break;
              case "details":
                Xe("toggle", c);
                break;
              case "input":
                ba(c, g), Xe("invalid", c);
                break;
              case "select":
                (c._wrapperState = { wasMultiple: !!g.multiple }),
                  Xe("invalid", c);
                break;
              case "textarea":
                V(c, g), Xe("invalid", c);
            }
            Bs(a, g), (h = null);
            for (var x in g)
              if (g.hasOwnProperty(x)) {
                var T = g[x];
                x === "children"
                  ? typeof T == "string"
                    ? c.textContent !== T &&
                      (g.suppressHydrationWarning !== !0 &&
                        Wa(c.textContent, T, r),
                      (h = ["children", T]))
                    : typeof T == "number" &&
                      c.textContent !== "" + T &&
                      (g.suppressHydrationWarning !== !0 &&
                        Wa(c.textContent, T, r),
                      (h = ["children", "" + T]))
                  : o.hasOwnProperty(x) &&
                    T != null &&
                    x === "onScroll" &&
                    Xe("scroll", c);
              }
            switch (a) {
              case "input":
                Bn(c), Ca(c, g, !0);
                break;
              case "textarea":
                Bn(c), le(c);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof g.onClick == "function" && (c.onclick = Ha);
            }
            (c = h), (s.updateQueue = c), c !== null && (s.flags |= 4);
          } else {
            (x = h.nodeType === 9 ? h : h.ownerDocument),
              r === "http://www.w3.org/1999/xhtml" && (r = re(a)),
              r === "http://www.w3.org/1999/xhtml"
                ? a === "script"
                  ? ((r = x.createElement("div")),
                    (r.innerHTML = "<script></script>"),
                    (r = r.removeChild(r.firstChild)))
                  : typeof c.is == "string"
                  ? (r = x.createElement(a, { is: c.is }))
                  : ((r = x.createElement(a)),
                    a === "select" &&
                      ((x = r),
                      c.multiple
                        ? (x.multiple = !0)
                        : c.size && (x.size = c.size)))
                : (r = x.createElementNS(r, a)),
              (r[$n] = s),
              (r[ho] = c),
              _g(r, s, !1, !1),
              (s.stateNode = r);
            e: {
              switch (((x = Hi(a, c)), a)) {
                case "dialog":
                  Xe("cancel", r), Xe("close", r), (h = c);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Xe("load", r), (h = c);
                  break;
                case "video":
                case "audio":
                  for (h = 0; h < uo.length; h++) Xe(uo[h], r);
                  h = c;
                  break;
                case "source":
                  Xe("error", r), (h = c);
                  break;
                case "img":
                case "image":
                case "link":
                  Xe("error", r), Xe("load", r), (h = c);
                  break;
                case "details":
                  Xe("toggle", r), (h = c);
                  break;
                case "input":
                  ba(r, c), (h = Is(r, c)), Xe("invalid", r);
                  break;
                case "option":
                  h = c;
                  break;
                case "select":
                  (r._wrapperState = { wasMultiple: !!c.multiple }),
                    (h = J({}, c, { value: void 0 })),
                    Xe("invalid", r);
                  break;
                case "textarea":
                  V(r, c), (h = A(r, c)), Xe("invalid", r);
                  break;
                default:
                  h = c;
              }
              Bs(a, h), (T = h);
              for (g in T)
                if (T.hasOwnProperty(g)) {
                  var N = T[g];
                  g === "style"
                    ? zs(r, N)
                    : g === "dangerouslySetInnerHTML"
                    ? ((N = N ? N.__html : void 0), N != null && Fe(r, N))
                    : g === "children"
                    ? typeof N == "string"
                      ? (a !== "textarea" || N !== "") && Ge(r, N)
                      : typeof N == "number" && Ge(r, "" + N)
                    : g !== "suppressContentEditableWarning" &&
                      g !== "suppressHydrationWarning" &&
                      g !== "autoFocus" &&
                      (o.hasOwnProperty(g)
                        ? N != null && g === "onScroll" && Xe("scroll", r)
                        : N != null && O(r, g, N, x));
                }
              switch (a) {
                case "input":
                  Bn(r), Ca(r, c, !1);
                  break;
                case "textarea":
                  Bn(r), le(r);
                  break;
                case "option":
                  c.value != null && r.setAttribute("value", "" + ze(c.value));
                  break;
                case "select":
                  (r.multiple = !!c.multiple),
                    (g = c.value),
                    g != null
                      ? rr(r, !!c.multiple, g, !1)
                      : c.defaultValue != null &&
                        rr(r, !!c.multiple, c.defaultValue, !0);
                  break;
                default:
                  typeof h.onClick == "function" && (r.onclick = Ha);
              }
              switch (a) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  c = !!c.autoFocus;
                  break e;
                case "img":
                  c = !0;
                  break e;
                default:
                  c = !1;
              }
            }
            c && (s.flags |= 4);
          }
          s.ref !== null && ((s.flags |= 512), (s.flags |= 2097152));
        }
        return Vt(s), null;
      case 6:
        if (r && s.stateNode != null) Eg(r, s, r.memoizedProps, c);
        else {
          if (typeof c != "string" && s.stateNode === null) throw Error(n(166));
          if (((a = hs(vo.current)), hs(Wn.current), Ya(s))) {
            if (
              ((c = s.stateNode),
              (a = s.memoizedProps),
              (c[$n] = s),
              (g = c.nodeValue !== a) && ((r = nn), r !== null))
            )
              switch (r.tag) {
                case 3:
                  Wa(c.nodeValue, a, (r.mode & 1) !== 0);
                  break;
                case 5:
                  r.memoizedProps.suppressHydrationWarning !== !0 &&
                    Wa(c.nodeValue, a, (r.mode & 1) !== 0);
              }
            g && (s.flags |= 4);
          } else
            (c = (a.nodeType === 9 ? a : a.ownerDocument).createTextNode(c)),
              (c[$n] = s),
              (s.stateNode = c);
        }
        return Vt(s), null;
      case 13:
        if (
          (Ye(tt),
          (c = s.memoizedState),
          r === null ||
            (r.memoizedState !== null && r.memoizedState.dehydrated !== null))
        ) {
          if (et && rn !== null && (s.mode & 1) !== 0 && (s.flags & 128) === 0)
            Rm(), ri(), (s.flags |= 98560), (g = !1);
          else if (((g = Ya(s)), c !== null && c.dehydrated !== null)) {
            if (r === null) {
              if (!g) throw Error(n(318));
              if (
                ((g = s.memoizedState),
                (g = g !== null ? g.dehydrated : null),
                !g)
              )
                throw Error(n(317));
              g[$n] = s;
            } else
              ri(),
                (s.flags & 128) === 0 && (s.memoizedState = null),
                (s.flags |= 4);
            Vt(s), (g = !1);
          } else _n !== null && (Cd(_n), (_n = null)), (g = !0);
          if (!g) return s.flags & 65536 ? s : null;
        }
        return (s.flags & 128) !== 0
          ? ((s.lanes = a), s)
          : ((c = c !== null),
            c !== (r !== null && r.memoizedState !== null) &&
              c &&
              ((s.child.flags |= 8192),
              (s.mode & 1) !== 0 &&
                (r === null || (tt.current & 1) !== 0
                  ? St === 0 && (St = 3)
                  : _d())),
            s.updateQueue !== null && (s.flags |= 4),
            Vt(s),
            null);
      case 4:
        return (
          ai(),
          fd(r, s),
          r === null && co(s.stateNode.containerInfo),
          Vt(s),
          null
        );
      case 10:
        return zc(s.type._context), Vt(s), null;
      case 17:
        return Zt(s.type) && qa(), Vt(s), null;
      case 19:
        if ((Ye(tt), (g = s.memoizedState), g === null)) return Vt(s), null;
        if (((c = (s.flags & 128) !== 0), (x = g.rendering), x === null))
          if (c) Co(g, !1);
          else {
            if (St !== 0 || (r !== null && (r.flags & 128) !== 0))
              for (r = s.child; r !== null; ) {
                if (((x = sl(r)), x !== null)) {
                  for (
                    s.flags |= 128,
                      Co(g, !1),
                      c = x.updateQueue,
                      c !== null && ((s.updateQueue = c), (s.flags |= 4)),
                      s.subtreeFlags = 0,
                      c = a,
                      a = s.child;
                    a !== null;

                  )
                    (g = a),
                      (r = c),
                      (g.flags &= 14680066),
                      (x = g.alternate),
                      x === null
                        ? ((g.childLanes = 0),
                          (g.lanes = r),
                          (g.child = null),
                          (g.subtreeFlags = 0),
                          (g.memoizedProps = null),
                          (g.memoizedState = null),
                          (g.updateQueue = null),
                          (g.dependencies = null),
                          (g.stateNode = null))
                        : ((g.childLanes = x.childLanes),
                          (g.lanes = x.lanes),
                          (g.child = x.child),
                          (g.subtreeFlags = 0),
                          (g.deletions = null),
                          (g.memoizedProps = x.memoizedProps),
                          (g.memoizedState = x.memoizedState),
                          (g.updateQueue = x.updateQueue),
                          (g.type = x.type),
                          (r = x.dependencies),
                          (g.dependencies =
                            r === null
                              ? null
                              : {
                                  lanes: r.lanes,
                                  firstContext: r.firstContext,
                                })),
                      (a = a.sibling);
                  return Ze(tt, (tt.current & 1) | 2), s.child;
                }
                r = r.sibling;
              }
            g.tail !== null &&
              ft() > di &&
              ((s.flags |= 128), (c = !0), Co(g, !1), (s.lanes = 4194304));
          }
        else {
          if (!c)
            if (((r = sl(x)), r !== null)) {
              if (
                ((s.flags |= 128),
                (c = !0),
                (a = r.updateQueue),
                a !== null && ((s.updateQueue = a), (s.flags |= 4)),
                Co(g, !0),
                g.tail === null &&
                  g.tailMode === "hidden" &&
                  !x.alternate &&
                  !et)
              )
                return Vt(s), null;
            } else
              2 * ft() - g.renderingStartTime > di &&
                a !== 1073741824 &&
                ((s.flags |= 128), (c = !0), Co(g, !1), (s.lanes = 4194304));
          g.isBackwards
            ? ((x.sibling = s.child), (s.child = x))
            : ((a = g.last),
              a !== null ? (a.sibling = x) : (s.child = x),
              (g.last = x));
        }
        return g.tail !== null
          ? ((s = g.tail),
            (g.rendering = s),
            (g.tail = s.sibling),
            (g.renderingStartTime = ft()),
            (s.sibling = null),
            (a = tt.current),
            Ze(tt, c ? (a & 1) | 2 : a & 1),
            s)
          : (Vt(s), null);
      case 22:
      case 23:
        return (
          Td(),
          (c = s.memoizedState !== null),
          r !== null && (r.memoizedState !== null) !== c && (s.flags |= 8192),
          c && (s.mode & 1) !== 0
            ? (sn & 1073741824) !== 0 &&
              (Vt(s), s.subtreeFlags & 6 && (s.flags |= 8192))
            : Vt(s),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(n(156, s.tag));
  }
  function AC(r, s) {
    switch ((Mc(s), s.tag)) {
      case 1:
        return (
          Zt(s.type) && qa(),
          (r = s.flags),
          r & 65536 ? ((s.flags = (r & -65537) | 128), s) : null
        );
      case 3:
        return (
          ai(),
          Ye(Gt),
          Ye(It),
          qc(),
          (r = s.flags),
          (r & 65536) !== 0 && (r & 128) === 0
            ? ((s.flags = (r & -65537) | 128), s)
            : null
        );
      case 5:
        return Hc(s), null;
      case 13:
        if (
          (Ye(tt), (r = s.memoizedState), r !== null && r.dehydrated !== null)
        ) {
          if (s.alternate === null) throw Error(n(340));
          ri();
        }
        return (
          (r = s.flags), r & 65536 ? ((s.flags = (r & -65537) | 128), s) : null
        );
      case 19:
        return Ye(tt), null;
      case 4:
        return ai(), null;
      case 10:
        return zc(s.type._context), null;
      case 22:
      case 23:
        return Td(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var hl = !1,
    Ft = !1,
    NC = typeof WeakSet == "function" ? WeakSet : Set,
    pe = null;
  function ui(r, s) {
    var a = r.ref;
    if (a !== null)
      if (typeof a == "function")
        try {
          a(null);
        } catch (c) {
          at(r, s, c);
        }
      else a.current = null;
  }
  function hd(r, s, a) {
    try {
      a();
    } catch (c) {
      at(r, s, c);
    }
  }
  var Ag = !1;
  function RC(r, s) {
    if (((Tc = Oa), (r = am()), yc(r))) {
      if ("selectionStart" in r)
        var a = { start: r.selectionStart, end: r.selectionEnd };
      else
        e: {
          a = ((a = r.ownerDocument) && a.defaultView) || window;
          var c = a.getSelection && a.getSelection();
          if (c && c.rangeCount !== 0) {
            a = c.anchorNode;
            var h = c.anchorOffset,
              g = c.focusNode;
            c = c.focusOffset;
            try {
              a.nodeType, g.nodeType;
            } catch {
              a = null;
              break e;
            }
            var x = 0,
              T = -1,
              N = -1,
              F = 0,
              q = 0,
              G = r,
              H = null;
            t: for (;;) {
              for (
                var ue;
                G !== a || (h !== 0 && G.nodeType !== 3) || (T = x + h),
                  G !== g || (c !== 0 && G.nodeType !== 3) || (N = x + c),
                  G.nodeType === 3 && (x += G.nodeValue.length),
                  (ue = G.firstChild) !== null;

              )
                (H = G), (G = ue);
              for (;;) {
                if (G === r) break t;
                if (
                  (H === a && ++F === h && (T = x),
                  H === g && ++q === c && (N = x),
                  (ue = G.nextSibling) !== null)
                )
                  break;
                (G = H), (H = G.parentNode);
              }
              G = ue;
            }
            a = T === -1 || N === -1 ? null : { start: T, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      _c = { focusedElem: r, selectionRange: a }, Oa = !1, pe = s;
      pe !== null;

    )
      if (
        ((s = pe), (r = s.child), (s.subtreeFlags & 1028) !== 0 && r !== null)
      )
        (r.return = s), (pe = r);
      else
        for (; pe !== null; ) {
          s = pe;
          try {
            var me = s.alternate;
            if ((s.flags & 1024) !== 0)
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (me !== null) {
                    var ye = me.memoizedProps,
                      ht = me.memoizedState,
                      M = s.stateNode,
                      R = M.getSnapshotBeforeUpdate(
                        s.elementType === s.type ? ye : kn(s.type, ye),
                        ht
                      );
                    M.__reactInternalSnapshotBeforeUpdate = R;
                  }
                  break;
                case 3:
                  var I = s.stateNode.containerInfo;
                  I.nodeType === 1
                    ? (I.textContent = "")
                    : I.nodeType === 9 &&
                      I.documentElement &&
                      I.removeChild(I.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(n(163));
              }
          } catch (te) {
            at(s, s.return, te);
          }
          if (((r = s.sibling), r !== null)) {
            (r.return = s.return), (pe = r);
            break;
          }
          pe = s.return;
        }
    return (me = Ag), (Ag = !1), me;
  }
  function Po(r, s, a) {
    var c = s.updateQueue;
    if (((c = c !== null ? c.lastEffect : null), c !== null)) {
      var h = (c = c.next);
      do {
        if ((h.tag & r) === r) {
          var g = h.destroy;
          (h.destroy = void 0), g !== void 0 && hd(s, a, g);
        }
        h = h.next;
      } while (h !== c);
    }
  }
  function pl(r, s) {
    if (
      ((s = s.updateQueue), (s = s !== null ? s.lastEffect : null), s !== null)
    ) {
      var a = (s = s.next);
      do {
        if ((a.tag & r) === r) {
          var c = a.create;
          a.destroy = c();
        }
        a = a.next;
      } while (a !== s);
    }
  }
  function pd(r) {
    var s = r.ref;
    if (s !== null) {
      var a = r.stateNode;
      r.tag, (r = a), typeof s == "function" ? s(r) : (s.current = r);
    }
  }
  function Ng(r) {
    var s = r.alternate;
    s !== null && ((r.alternate = null), Ng(s)),
      (r.child = null),
      (r.deletions = null),
      (r.sibling = null),
      r.tag === 5 &&
        ((s = r.stateNode),
        s !== null &&
          (delete s[$n],
          delete s[ho],
          delete s[Nc],
          delete s[hC],
          delete s[pC])),
      (r.stateNode = null),
      (r.return = null),
      (r.dependencies = null),
      (r.memoizedProps = null),
      (r.memoizedState = null),
      (r.pendingProps = null),
      (r.stateNode = null),
      (r.updateQueue = null);
  }
  function Rg(r) {
    return r.tag === 5 || r.tag === 3 || r.tag === 4;
  }
  function Dg(r) {
    e: for (;;) {
      for (; r.sibling === null; ) {
        if (r.return === null || Rg(r.return)) return null;
        r = r.return;
      }
      for (
        r.sibling.return = r.return, r = r.sibling;
        r.tag !== 5 && r.tag !== 6 && r.tag !== 18;

      ) {
        if (r.flags & 2 || r.child === null || r.tag === 4) continue e;
        (r.child.return = r), (r = r.child);
      }
      if (!(r.flags & 2)) return r.stateNode;
    }
  }
  function md(r, s, a) {
    var c = r.tag;
    if (c === 5 || c === 6)
      (r = r.stateNode),
        s
          ? a.nodeType === 8
            ? a.parentNode.insertBefore(r, s)
            : a.insertBefore(r, s)
          : (a.nodeType === 8
              ? ((s = a.parentNode), s.insertBefore(r, a))
              : ((s = a), s.appendChild(r)),
            (a = a._reactRootContainer),
            a != null || s.onclick !== null || (s.onclick = Ha));
    else if (c !== 4 && ((r = r.child), r !== null))
      for (md(r, s, a), r = r.sibling; r !== null; )
        md(r, s, a), (r = r.sibling);
  }
  function gd(r, s, a) {
    var c = r.tag;
    if (c === 5 || c === 6)
      (r = r.stateNode), s ? a.insertBefore(r, s) : a.appendChild(r);
    else if (c !== 4 && ((r = r.child), r !== null))
      for (gd(r, s, a), r = r.sibling; r !== null; )
        gd(r, s, a), (r = r.sibling);
  }
  var Rt = null,
    En = !1;
  function Lr(r, s, a) {
    for (a = a.child; a !== null; ) Og(r, s, a), (a = a.sibling);
  }
  function Og(r, s, a) {
    if (Un && typeof Un.onCommitFiberUnmount == "function")
      try {
        Un.onCommitFiberUnmount(ka, a);
      } catch {}
    switch (a.tag) {
      case 5:
        Ft || ui(a, s);
      case 6:
        var c = Rt,
          h = En;
        (Rt = null),
          Lr(r, s, a),
          (Rt = c),
          (En = h),
          Rt !== null &&
            (En
              ? ((r = Rt),
                (a = a.stateNode),
                r.nodeType === 8
                  ? r.parentNode.removeChild(a)
                  : r.removeChild(a))
              : Rt.removeChild(a.stateNode));
        break;
      case 18:
        Rt !== null &&
          (En
            ? ((r = Rt),
              (a = a.stateNode),
              r.nodeType === 8
                ? Ac(r.parentNode, a)
                : r.nodeType === 1 && Ac(r, a),
              to(r))
            : Ac(Rt, a.stateNode));
        break;
      case 4:
        (c = Rt),
          (h = En),
          (Rt = a.stateNode.containerInfo),
          (En = !0),
          Lr(r, s, a),
          (Rt = c),
          (En = h);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !Ft &&
          ((c = a.updateQueue), c !== null && ((c = c.lastEffect), c !== null))
        ) {
          h = c = c.next;
          do {
            var g = h,
              x = g.destroy;
            (g = g.tag),
              x !== void 0 && ((g & 2) !== 0 || (g & 4) !== 0) && hd(a, s, x),
              (h = h.next);
          } while (h !== c);
        }
        Lr(r, s, a);
        break;
      case 1:
        if (
          !Ft &&
          (ui(a, s),
          (c = a.stateNode),
          typeof c.componentWillUnmount == "function")
        )
          try {
            (c.props = a.memoizedProps),
              (c.state = a.memoizedState),
              c.componentWillUnmount();
          } catch (T) {
            at(a, s, T);
          }
        Lr(r, s, a);
        break;
      case 21:
        Lr(r, s, a);
        break;
      case 22:
        a.mode & 1
          ? ((Ft = (c = Ft) || a.memoizedState !== null), Lr(r, s, a), (Ft = c))
          : Lr(r, s, a);
        break;
      default:
        Lr(r, s, a);
    }
  }
  function Mg(r) {
    var s = r.updateQueue;
    if (s !== null) {
      r.updateQueue = null;
      var a = r.stateNode;
      a === null && (a = r.stateNode = new NC()),
        s.forEach(function (c) {
          var h = zC.bind(null, r, c);
          a.has(c) || (a.add(c), c.then(h, h));
        });
    }
  }
  function An(r, s) {
    var a = s.deletions;
    if (a !== null)
      for (var c = 0; c < a.length; c++) {
        var h = a[c];
        try {
          var g = r,
            x = s,
            T = x;
          e: for (; T !== null; ) {
            switch (T.tag) {
              case 5:
                (Rt = T.stateNode), (En = !1);
                break e;
              case 3:
                (Rt = T.stateNode.containerInfo), (En = !0);
                break e;
              case 4:
                (Rt = T.stateNode.containerInfo), (En = !0);
                break e;
            }
            T = T.return;
          }
          if (Rt === null) throw Error(n(160));
          Og(g, x, h), (Rt = null), (En = !1);
          var N = h.alternate;
          N !== null && (N.return = null), (h.return = null);
        } catch (F) {
          at(h, s, F);
        }
      }
    if (s.subtreeFlags & 12854)
      for (s = s.child; s !== null; ) jg(s, r), (s = s.sibling);
  }
  function jg(r, s) {
    var a = r.alternate,
      c = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((An(s, r), Qn(r), c & 4)) {
          try {
            Po(3, r, r.return), pl(3, r);
          } catch (ye) {
            at(r, r.return, ye);
          }
          try {
            Po(5, r, r.return);
          } catch (ye) {
            at(r, r.return, ye);
          }
        }
        break;
      case 1:
        An(s, r), Qn(r), c & 512 && a !== null && ui(a, a.return);
        break;
      case 5:
        if (
          (An(s, r),
          Qn(r),
          c & 512 && a !== null && ui(a, a.return),
          r.flags & 32)
        ) {
          var h = r.stateNode;
          try {
            Ge(h, "");
          } catch (ye) {
            at(r, r.return, ye);
          }
        }
        if (c & 4 && ((h = r.stateNode), h != null)) {
          var g = r.memoizedProps,
            x = a !== null ? a.memoizedProps : g,
            T = r.type,
            N = r.updateQueue;
          if (((r.updateQueue = null), N !== null))
            try {
              T === "input" && g.type === "radio" && g.name != null && $i(h, g),
                Hi(T, x);
              var F = Hi(T, g);
              for (x = 0; x < N.length; x += 2) {
                var q = N[x],
                  G = N[x + 1];
                q === "style"
                  ? zs(h, G)
                  : q === "dangerouslySetInnerHTML"
                  ? Fe(h, G)
                  : q === "children"
                  ? Ge(h, G)
                  : O(h, q, G, F);
              }
              switch (T) {
                case "input":
                  Ls(h, g);
                  break;
                case "textarea":
                  B(h, g);
                  break;
                case "select":
                  var H = h._wrapperState.wasMultiple;
                  h._wrapperState.wasMultiple = !!g.multiple;
                  var ue = g.value;
                  ue != null
                    ? rr(h, !!g.multiple, ue, !1)
                    : H !== !!g.multiple &&
                      (g.defaultValue != null
                        ? rr(h, !!g.multiple, g.defaultValue, !0)
                        : rr(h, !!g.multiple, g.multiple ? [] : "", !1));
              }
              h[ho] = g;
            } catch (ye) {
              at(r, r.return, ye);
            }
        }
        break;
      case 6:
        if ((An(s, r), Qn(r), c & 4)) {
          if (r.stateNode === null) throw Error(n(162));
          (h = r.stateNode), (g = r.memoizedProps);
          try {
            h.nodeValue = g;
          } catch (ye) {
            at(r, r.return, ye);
          }
        }
        break;
      case 3:
        if (
          (An(s, r), Qn(r), c & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            to(s.containerInfo);
          } catch (ye) {
            at(r, r.return, ye);
          }
        break;
      case 4:
        An(s, r), Qn(r);
        break;
      case 13:
        An(s, r),
          Qn(r),
          (h = r.child),
          h.flags & 8192 &&
            ((g = h.memoizedState !== null),
            (h.stateNode.isHidden = g),
            !g ||
              (h.alternate !== null && h.alternate.memoizedState !== null) ||
              (xd = ft())),
          c & 4 && Mg(r);
        break;
      case 22:
        if (
          ((q = a !== null && a.memoizedState !== null),
          r.mode & 1 ? ((Ft = (F = Ft) || q), An(s, r), (Ft = F)) : An(s, r),
          Qn(r),
          c & 8192)
        ) {
          if (
            ((F = r.memoizedState !== null),
            (r.stateNode.isHidden = F) && !q && (r.mode & 1) !== 0)
          )
            for (pe = r, q = r.child; q !== null; ) {
              for (G = pe = q; pe !== null; ) {
                switch (((H = pe), (ue = H.child), H.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Po(4, H, H.return);
                    break;
                  case 1:
                    ui(H, H.return);
                    var me = H.stateNode;
                    if (typeof me.componentWillUnmount == "function") {
                      (c = H), (a = H.return);
                      try {
                        (s = c),
                          (me.props = s.memoizedProps),
                          (me.state = s.memoizedState),
                          me.componentWillUnmount();
                      } catch (ye) {
                        at(c, a, ye);
                      }
                    }
                    break;
                  case 5:
                    ui(H, H.return);
                    break;
                  case 22:
                    if (H.memoizedState !== null) {
                      Vg(G);
                      continue;
                    }
                }
                ue !== null ? ((ue.return = H), (pe = ue)) : Vg(G);
              }
              q = q.sibling;
            }
          e: for (q = null, G = r; ; ) {
            if (G.tag === 5) {
              if (q === null) {
                q = G;
                try {
                  (h = G.stateNode),
                    F
                      ? ((g = h.style),
                        typeof g.setProperty == "function"
                          ? g.setProperty("display", "none", "important")
                          : (g.display = "none"))
                      : ((T = G.stateNode),
                        (N = G.memoizedProps.style),
                        (x =
                          N != null && N.hasOwnProperty("display")
                            ? N.display
                            : null),
                        (T.style.display = Fs("display", x)));
                } catch (ye) {
                  at(r, r.return, ye);
                }
              }
            } else if (G.tag === 6) {
              if (q === null)
                try {
                  G.stateNode.nodeValue = F ? "" : G.memoizedProps;
                } catch (ye) {
                  at(r, r.return, ye);
                }
            } else if (
              ((G.tag !== 22 && G.tag !== 23) ||
                G.memoizedState === null ||
                G === r) &&
              G.child !== null
            ) {
              (G.child.return = G), (G = G.child);
              continue;
            }
            if (G === r) break e;
            for (; G.sibling === null; ) {
              if (G.return === null || G.return === r) break e;
              q === G && (q = null), (G = G.return);
            }
            q === G && (q = null),
              (G.sibling.return = G.return),
              (G = G.sibling);
          }
        }
        break;
      case 19:
        An(s, r), Qn(r), c & 4 && Mg(r);
        break;
      case 21:
        break;
      default:
        An(s, r), Qn(r);
    }
  }
  function Qn(r) {
    var s = r.flags;
    if (s & 2) {
      try {
        e: {
          for (var a = r.return; a !== null; ) {
            if (Rg(a)) {
              var c = a;
              break e;
            }
            a = a.return;
          }
          throw Error(n(160));
        }
        switch (c.tag) {
          case 5:
            var h = c.stateNode;
            c.flags & 32 && (Ge(h, ""), (c.flags &= -33));
            var g = Dg(r);
            gd(r, g, h);
            break;
          case 3:
          case 4:
            var x = c.stateNode.containerInfo,
              T = Dg(r);
            md(r, T, x);
            break;
          default:
            throw Error(n(161));
        }
      } catch (N) {
        at(r, r.return, N);
      }
      r.flags &= -3;
    }
    s & 4096 && (r.flags &= -4097);
  }
  function DC(r, s, a) {
    (pe = r), Ig(r);
  }
  function Ig(r, s, a) {
    for (var c = (r.mode & 1) !== 0; pe !== null; ) {
      var h = pe,
        g = h.child;
      if (h.tag === 22 && c) {
        var x = h.memoizedState !== null || hl;
        if (!x) {
          var T = h.alternate,
            N = (T !== null && T.memoizedState !== null) || Ft;
          T = hl;
          var F = Ft;
          if (((hl = x), (Ft = N) && !F))
            for (pe = h; pe !== null; )
              (x = pe),
                (N = x.child),
                x.tag === 22 && x.memoizedState !== null
                  ? Fg(h)
                  : N !== null
                  ? ((N.return = x), (pe = N))
                  : Fg(h);
          for (; g !== null; ) (pe = g), Ig(g), (g = g.sibling);
          (pe = h), (hl = T), (Ft = F);
        }
        Lg(r);
      } else
        (h.subtreeFlags & 8772) !== 0 && g !== null
          ? ((g.return = h), (pe = g))
          : Lg(r);
    }
  }
  function Lg(r) {
    for (; pe !== null; ) {
      var s = pe;
      if ((s.flags & 8772) !== 0) {
        var a = s.alternate;
        try {
          if ((s.flags & 8772) !== 0)
            switch (s.tag) {
              case 0:
              case 11:
              case 15:
                Ft || pl(5, s);
                break;
              case 1:
                var c = s.stateNode;
                if (s.flags & 4 && !Ft)
                  if (a === null) c.componentDidMount();
                  else {
                    var h =
                      s.elementType === s.type
                        ? a.memoizedProps
                        : kn(s.type, a.memoizedProps);
                    c.componentDidUpdate(
                      h,
                      a.memoizedState,
                      c.__reactInternalSnapshotBeforeUpdate
                    );
                  }
                var g = s.updateQueue;
                g !== null && Vm(s, g, c);
                break;
              case 3:
                var x = s.updateQueue;
                if (x !== null) {
                  if (((a = null), s.child !== null))
                    switch (s.child.tag) {
                      case 5:
                        a = s.child.stateNode;
                        break;
                      case 1:
                        a = s.child.stateNode;
                    }
                  Vm(s, x, a);
                }
                break;
              case 5:
                var T = s.stateNode;
                if (a === null && s.flags & 4) {
                  a = T;
                  var N = s.memoizedProps;
                  switch (s.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      N.autoFocus && a.focus();
                      break;
                    case "img":
                      N.src && (a.src = N.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (s.memoizedState === null) {
                  var F = s.alternate;
                  if (F !== null) {
                    var q = F.memoizedState;
                    if (q !== null) {
                      var G = q.dehydrated;
                      G !== null && to(G);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(n(163));
            }
          Ft || (s.flags & 512 && pd(s));
        } catch (H) {
          at(s, s.return, H);
        }
      }
      if (s === r) {
        pe = null;
        break;
      }
      if (((a = s.sibling), a !== null)) {
        (a.return = s.return), (pe = a);
        break;
      }
      pe = s.return;
    }
  }
  function Vg(r) {
    for (; pe !== null; ) {
      var s = pe;
      if (s === r) {
        pe = null;
        break;
      }
      var a = s.sibling;
      if (a !== null) {
        (a.return = s.return), (pe = a);
        break;
      }
      pe = s.return;
    }
  }
  function Fg(r) {
    for (; pe !== null; ) {
      var s = pe;
      try {
        switch (s.tag) {
          case 0:
          case 11:
          case 15:
            var a = s.return;
            try {
              pl(4, s);
            } catch (N) {
              at(s, a, N);
            }
            break;
          case 1:
            var c = s.stateNode;
            if (typeof c.componentDidMount == "function") {
              var h = s.return;
              try {
                c.componentDidMount();
              } catch (N) {
                at(s, h, N);
              }
            }
            var g = s.return;
            try {
              pd(s);
            } catch (N) {
              at(s, g, N);
            }
            break;
          case 5:
            var x = s.return;
            try {
              pd(s);
            } catch (N) {
              at(s, x, N);
            }
        }
      } catch (N) {
        at(s, s.return, N);
      }
      if (s === r) {
        pe = null;
        break;
      }
      var T = s.sibling;
      if (T !== null) {
        (T.return = s.return), (pe = T);
        break;
      }
      pe = s.return;
    }
  }
  var OC = Math.ceil,
    ml = j.ReactCurrentDispatcher,
    yd = j.ReactCurrentOwner,
    gn = j.ReactCurrentBatchConfig,
    Ue = 0,
    _t = null,
    xt = null,
    Dt = 0,
    sn = 0,
    ci = Dr(0),
    St = 0,
    To = null,
    ms = 0,
    gl = 0,
    vd = 0,
    _o = null,
    Yt = null,
    xd = 0,
    di = 1 / 0,
    dr = null,
    yl = !1,
    wd = null,
    Vr = null,
    vl = !1,
    Fr = null,
    xl = 0,
    ko = 0,
    Sd = null,
    wl = -1,
    Sl = 0;
  function Ht() {
    return (Ue & 6) !== 0 ? ft() : wl !== -1 ? wl : (wl = ft());
  }
  function zr(r) {
    return (r.mode & 1) === 0
      ? 1
      : (Ue & 2) !== 0 && Dt !== 0
      ? Dt & -Dt
      : gC.transition !== null
      ? (Sl === 0 && (Sl = Dp()), Sl)
      : ((r = Ke),
        r !== 0 || ((r = window.event), (r = r === void 0 ? 16 : Bp(r.type))),
        r);
  }
  function Nn(r, s, a, c) {
    if (50 < ko) throw ((ko = 0), (Sd = null), Error(n(185)));
    Zi(r, a, c),
      ((Ue & 2) === 0 || r !== _t) &&
        (r === _t && ((Ue & 2) === 0 && (gl |= a), St === 4 && Br(r, Dt)),
        Jt(r, c),
        a === 1 &&
          Ue === 0 &&
          (s.mode & 1) === 0 &&
          ((di = ft() + 500), Ga && Mr()));
  }
  function Jt(r, s) {
    var a = r.callbackNode;
    g1(r, s);
    var c = Na(r, r === _t ? Dt : 0);
    if (c === 0)
      a !== null && Ap(a), (r.callbackNode = null), (r.callbackPriority = 0);
    else if (((s = c & -c), r.callbackPriority !== s)) {
      if ((a != null && Ap(a), s === 1))
        r.tag === 0 ? mC(Bg.bind(null, r)) : _m(Bg.bind(null, r)),
          dC(function () {
            (Ue & 6) === 0 && Mr();
          }),
          (a = null);
      else {
        switch (Op(c)) {
          case 1:
            a = ec;
            break;
          case 4:
            a = Np;
            break;
          case 16:
            a = _a;
            break;
          case 536870912:
            a = Rp;
            break;
          default:
            a = _a;
        }
        a = Gg(a, zg.bind(null, r));
      }
      (r.callbackPriority = s), (r.callbackNode = a);
    }
  }
  function zg(r, s) {
    if (((wl = -1), (Sl = 0), (Ue & 6) !== 0)) throw Error(n(327));
    var a = r.callbackNode;
    if (fi() && r.callbackNode !== a) return null;
    var c = Na(r, r === _t ? Dt : 0);
    if (c === 0) return null;
    if ((c & 30) !== 0 || (c & r.expiredLanes) !== 0 || s) s = bl(r, c);
    else {
      s = c;
      var h = Ue;
      Ue |= 2;
      var g = $g();
      (_t !== r || Dt !== s) && ((dr = null), (di = ft() + 500), ys(r, s));
      do
        try {
          IC();
          break;
        } catch (T) {
          Ug(r, T);
        }
      while (!0);
      Fc(),
        (ml.current = g),
        (Ue = h),
        xt !== null ? (s = 0) : ((_t = null), (Dt = 0), (s = St));
    }
    if (s !== 0) {
      if (
        (s === 2 && ((h = tc(r)), h !== 0 && ((c = h), (s = bd(r, h)))),
        s === 1)
      )
        throw ((a = To), ys(r, 0), Br(r, c), Jt(r, ft()), a);
      if (s === 6) Br(r, c);
      else {
        if (
          ((h = r.current.alternate),
          (c & 30) === 0 &&
            !MC(h) &&
            ((s = bl(r, c)),
            s === 2 && ((g = tc(r)), g !== 0 && ((c = g), (s = bd(r, g)))),
            s === 1))
        )
          throw ((a = To), ys(r, 0), Br(r, c), Jt(r, ft()), a);
        switch (((r.finishedWork = h), (r.finishedLanes = c), s)) {
          case 0:
          case 1:
            throw Error(n(345));
          case 2:
            vs(r, Yt, dr);
            break;
          case 3:
            if (
              (Br(r, c),
              (c & 130023424) === c && ((s = xd + 500 - ft()), 10 < s))
            ) {
              if (Na(r, 0) !== 0) break;
              if (((h = r.suspendedLanes), (h & c) !== c)) {
                Ht(), (r.pingedLanes |= r.suspendedLanes & h);
                break;
              }
              r.timeoutHandle = Ec(vs.bind(null, r, Yt, dr), s);
              break;
            }
            vs(r, Yt, dr);
            break;
          case 4:
            if ((Br(r, c), (c & 4194240) === c)) break;
            for (s = r.eventTimes, h = -1; 0 < c; ) {
              var x = 31 - Pn(c);
              (g = 1 << x), (x = s[x]), x > h && (h = x), (c &= ~g);
            }
            if (
              ((c = h),
              (c = ft() - c),
              (c =
                (120 > c
                  ? 120
                  : 480 > c
                  ? 480
                  : 1080 > c
                  ? 1080
                  : 1920 > c
                  ? 1920
                  : 3e3 > c
                  ? 3e3
                  : 4320 > c
                  ? 4320
                  : 1960 * OC(c / 1960)) - c),
              10 < c)
            ) {
              r.timeoutHandle = Ec(vs.bind(null, r, Yt, dr), c);
              break;
            }
            vs(r, Yt, dr);
            break;
          case 5:
            vs(r, Yt, dr);
            break;
          default:
            throw Error(n(329));
        }
      }
    }
    return Jt(r, ft()), r.callbackNode === a ? zg.bind(null, r) : null;
  }
  function bd(r, s) {
    var a = _o;
    return (
      r.current.memoizedState.isDehydrated && (ys(r, s).flags |= 256),
      (r = bl(r, s)),
      r !== 2 && ((s = Yt), (Yt = a), s !== null && Cd(s)),
      r
    );
  }
  function Cd(r) {
    Yt === null ? (Yt = r) : Yt.push.apply(Yt, r);
  }
  function MC(r) {
    for (var s = r; ; ) {
      if (s.flags & 16384) {
        var a = s.updateQueue;
        if (a !== null && ((a = a.stores), a !== null))
          for (var c = 0; c < a.length; c++) {
            var h = a[c],
              g = h.getSnapshot;
            h = h.value;
            try {
              if (!Tn(g(), h)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((a = s.child), s.subtreeFlags & 16384 && a !== null))
        (a.return = s), (s = a);
      else {
        if (s === r) break;
        for (; s.sibling === null; ) {
          if (s.return === null || s.return === r) return !0;
          s = s.return;
        }
        (s.sibling.return = s.return), (s = s.sibling);
      }
    }
    return !0;
  }
  function Br(r, s) {
    for (
      s &= ~vd,
        s &= ~gl,
        r.suspendedLanes |= s,
        r.pingedLanes &= ~s,
        r = r.expirationTimes;
      0 < s;

    ) {
      var a = 31 - Pn(s),
        c = 1 << a;
      (r[a] = -1), (s &= ~c);
    }
  }
  function Bg(r) {
    if ((Ue & 6) !== 0) throw Error(n(327));
    fi();
    var s = Na(r, 0);
    if ((s & 1) === 0) return Jt(r, ft()), null;
    var a = bl(r, s);
    if (r.tag !== 0 && a === 2) {
      var c = tc(r);
      c !== 0 && ((s = c), (a = bd(r, c)));
    }
    if (a === 1) throw ((a = To), ys(r, 0), Br(r, s), Jt(r, ft()), a);
    if (a === 6) throw Error(n(345));
    return (
      (r.finishedWork = r.current.alternate),
      (r.finishedLanes = s),
      vs(r, Yt, dr),
      Jt(r, ft()),
      null
    );
  }
  function Pd(r, s) {
    var a = Ue;
    Ue |= 1;
    try {
      return r(s);
    } finally {
      (Ue = a), Ue === 0 && ((di = ft() + 500), Ga && Mr());
    }
  }
  function gs(r) {
    Fr !== null && Fr.tag === 0 && (Ue & 6) === 0 && fi();
    var s = Ue;
    Ue |= 1;
    var a = gn.transition,
      c = Ke;
    try {
      if (((gn.transition = null), (Ke = 1), r)) return r();
    } finally {
      (Ke = c), (gn.transition = a), (Ue = s), (Ue & 6) === 0 && Mr();
    }
  }
  function Td() {
    (sn = ci.current), Ye(ci);
  }
  function ys(r, s) {
    (r.finishedWork = null), (r.finishedLanes = 0);
    var a = r.timeoutHandle;
    if ((a !== -1 && ((r.timeoutHandle = -1), cC(a)), xt !== null))
      for (a = xt.return; a !== null; ) {
        var c = a;
        switch ((Mc(c), c.tag)) {
          case 1:
            (c = c.type.childContextTypes), c != null && qa();
            break;
          case 3:
            ai(), Ye(Gt), Ye(It), qc();
            break;
          case 5:
            Hc(c);
            break;
          case 4:
            ai();
            break;
          case 13:
            Ye(tt);
            break;
          case 19:
            Ye(tt);
            break;
          case 10:
            zc(c.type._context);
            break;
          case 22:
          case 23:
            Td();
        }
        a = a.return;
      }
    if (
      ((_t = r),
      (xt = r = Ur(r.current, null)),
      (Dt = sn = s),
      (St = 0),
      (To = null),
      (vd = gl = ms = 0),
      (Yt = _o = null),
      fs !== null)
    ) {
      for (s = 0; s < fs.length; s++)
        if (((a = fs[s]), (c = a.interleaved), c !== null)) {
          a.interleaved = null;
          var h = c.next,
            g = a.pending;
          if (g !== null) {
            var x = g.next;
            (g.next = h), (c.next = x);
          }
          a.pending = c;
        }
      fs = null;
    }
    return r;
  }
  function Ug(r, s) {
    do {
      var a = xt;
      try {
        if ((Fc(), (il.current = ul), ol)) {
          for (var c = nt.memoizedState; c !== null; ) {
            var h = c.queue;
            h !== null && (h.pending = null), (c = c.next);
          }
          ol = !1;
        }
        if (
          ((ps = 0),
          (Tt = wt = nt = null),
          (xo = !1),
          (wo = 0),
          (yd.current = null),
          a === null || a.return === null)
        ) {
          (St = 1), (To = s), (xt = null);
          break;
        }
        e: {
          var g = r,
            x = a.return,
            T = a,
            N = s;
          if (
            ((s = Dt),
            (T.flags |= 32768),
            N !== null && typeof N == "object" && typeof N.then == "function")
          ) {
            var F = N,
              q = T,
              G = q.tag;
            if ((q.mode & 1) === 0 && (G === 0 || G === 11 || G === 15)) {
              var H = q.alternate;
              H
                ? ((q.updateQueue = H.updateQueue),
                  (q.memoizedState = H.memoizedState),
                  (q.lanes = H.lanes))
                : ((q.updateQueue = null), (q.memoizedState = null));
            }
            var ue = hg(x);
            if (ue !== null) {
              (ue.flags &= -257),
                pg(ue, x, T, g, s),
                ue.mode & 1 && fg(g, F, s),
                (s = ue),
                (N = F);
              var me = s.updateQueue;
              if (me === null) {
                var ye = new Set();
                ye.add(N), (s.updateQueue = ye);
              } else me.add(N);
              break e;
            } else {
              if ((s & 1) === 0) {
                fg(g, F, s), _d();
                break e;
              }
              N = Error(n(426));
            }
          } else if (et && T.mode & 1) {
            var ht = hg(x);
            if (ht !== null) {
              (ht.flags & 65536) === 0 && (ht.flags |= 256),
                pg(ht, x, T, g, s),
                Lc(li(N, T));
              break e;
            }
          }
          (g = N = li(N, T)),
            St !== 4 && (St = 2),
            _o === null ? (_o = [g]) : _o.push(g),
            (g = x);
          do {
            switch (g.tag) {
              case 3:
                (g.flags |= 65536), (s &= -s), (g.lanes |= s);
                var M = cg(g, N, s);
                Lm(g, M);
                break e;
              case 1:
                T = N;
                var R = g.type,
                  I = g.stateNode;
                if (
                  (g.flags & 128) === 0 &&
                  (typeof R.getDerivedStateFromError == "function" ||
                    (I !== null &&
                      typeof I.componentDidCatch == "function" &&
                      (Vr === null || !Vr.has(I))))
                ) {
                  (g.flags |= 65536), (s &= -s), (g.lanes |= s);
                  var te = dg(g, T, s);
                  Lm(g, te);
                  break e;
                }
            }
            g = g.return;
          } while (g !== null);
        }
        Hg(a);
      } catch (ve) {
        (s = ve), xt === a && a !== null && (xt = a = a.return);
        continue;
      }
      break;
    } while (!0);
  }
  function $g() {
    var r = ml.current;
    return (ml.current = ul), r === null ? ul : r;
  }
  function _d() {
    (St === 0 || St === 3 || St === 2) && (St = 4),
      _t === null ||
        ((ms & 268435455) === 0 && (gl & 268435455) === 0) ||
        Br(_t, Dt);
  }
  function bl(r, s) {
    var a = Ue;
    Ue |= 2;
    var c = $g();
    (_t !== r || Dt !== s) && ((dr = null), ys(r, s));
    do
      try {
        jC();
        break;
      } catch (h) {
        Ug(r, h);
      }
    while (!0);
    if ((Fc(), (Ue = a), (ml.current = c), xt !== null)) throw Error(n(261));
    return (_t = null), (Dt = 0), St;
  }
  function jC() {
    for (; xt !== null; ) Wg(xt);
  }
  function IC() {
    for (; xt !== null && !a1(); ) Wg(xt);
  }
  function Wg(r) {
    var s = Kg(r.alternate, r, sn);
    (r.memoizedProps = r.pendingProps),
      s === null ? Hg(r) : (xt = s),
      (yd.current = null);
  }
  function Hg(r) {
    var s = r;
    do {
      var a = s.alternate;
      if (((r = s.return), (s.flags & 32768) === 0)) {
        if (((a = EC(a, s, sn)), a !== null)) {
          xt = a;
          return;
        }
      } else {
        if (((a = AC(a, s)), a !== null)) {
          (a.flags &= 32767), (xt = a);
          return;
        }
        if (r !== null)
          (r.flags |= 32768), (r.subtreeFlags = 0), (r.deletions = null);
        else {
          (St = 6), (xt = null);
          return;
        }
      }
      if (((s = s.sibling), s !== null)) {
        xt = s;
        return;
      }
      xt = s = r;
    } while (s !== null);
    St === 0 && (St = 5);
  }
  function vs(r, s, a) {
    var c = Ke,
      h = gn.transition;
    try {
      (gn.transition = null), (Ke = 1), LC(r, s, a, c);
    } finally {
      (gn.transition = h), (Ke = c);
    }
    return null;
  }
  function LC(r, s, a, c) {
    do fi();
    while (Fr !== null);
    if ((Ue & 6) !== 0) throw Error(n(327));
    a = r.finishedWork;
    var h = r.finishedLanes;
    if (a === null) return null;
    if (((r.finishedWork = null), (r.finishedLanes = 0), a === r.current))
      throw Error(n(177));
    (r.callbackNode = null), (r.callbackPriority = 0);
    var g = a.lanes | a.childLanes;
    if (
      (y1(r, g),
      r === _t && ((xt = _t = null), (Dt = 0)),
      ((a.subtreeFlags & 2064) === 0 && (a.flags & 2064) === 0) ||
        vl ||
        ((vl = !0),
        Gg(_a, function () {
          return fi(), null;
        })),
      (g = (a.flags & 15990) !== 0),
      (a.subtreeFlags & 15990) !== 0 || g)
    ) {
      (g = gn.transition), (gn.transition = null);
      var x = Ke;
      Ke = 1;
      var T = Ue;
      (Ue |= 4),
        (yd.current = null),
        RC(r, a),
        jg(a, r),
        rC(_c),
        (Oa = !!Tc),
        (_c = Tc = null),
        (r.current = a),
        DC(a),
        l1(),
        (Ue = T),
        (Ke = x),
        (gn.transition = g);
    } else r.current = a;
    if (
      (vl && ((vl = !1), (Fr = r), (xl = h)),
      (g = r.pendingLanes),
      g === 0 && (Vr = null),
      d1(a.stateNode),
      Jt(r, ft()),
      s !== null)
    )
      for (c = r.onRecoverableError, a = 0; a < s.length; a++)
        (h = s[a]), c(h.value, { componentStack: h.stack, digest: h.digest });
    if (yl) throw ((yl = !1), (r = wd), (wd = null), r);
    return (
      (xl & 1) !== 0 && r.tag !== 0 && fi(),
      (g = r.pendingLanes),
      (g & 1) !== 0 ? (r === Sd ? ko++ : ((ko = 0), (Sd = r))) : (ko = 0),
      Mr(),
      null
    );
  }
  function fi() {
    if (Fr !== null) {
      var r = Op(xl),
        s = gn.transition,
        a = Ke;
      try {
        if (((gn.transition = null), (Ke = 16 > r ? 16 : r), Fr === null))
          var c = !1;
        else {
          if (((r = Fr), (Fr = null), (xl = 0), (Ue & 6) !== 0))
            throw Error(n(331));
          var h = Ue;
          for (Ue |= 4, pe = r.current; pe !== null; ) {
            var g = pe,
              x = g.child;
            if ((pe.flags & 16) !== 0) {
              var T = g.deletions;
              if (T !== null) {
                for (var N = 0; N < T.length; N++) {
                  var F = T[N];
                  for (pe = F; pe !== null; ) {
                    var q = pe;
                    switch (q.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Po(8, q, g);
                    }
                    var G = q.child;
                    if (G !== null) (G.return = q), (pe = G);
                    else
                      for (; pe !== null; ) {
                        q = pe;
                        var H = q.sibling,
                          ue = q.return;
                        if ((Ng(q), q === F)) {
                          pe = null;
                          break;
                        }
                        if (H !== null) {
                          (H.return = ue), (pe = H);
                          break;
                        }
                        pe = ue;
                      }
                  }
                }
                var me = g.alternate;
                if (me !== null) {
                  var ye = me.child;
                  if (ye !== null) {
                    me.child = null;
                    do {
                      var ht = ye.sibling;
                      (ye.sibling = null), (ye = ht);
                    } while (ye !== null);
                  }
                }
                pe = g;
              }
            }
            if ((g.subtreeFlags & 2064) !== 0 && x !== null)
              (x.return = g), (pe = x);
            else
              e: for (; pe !== null; ) {
                if (((g = pe), (g.flags & 2048) !== 0))
                  switch (g.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Po(9, g, g.return);
                  }
                var M = g.sibling;
                if (M !== null) {
                  (M.return = g.return), (pe = M);
                  break e;
                }
                pe = g.return;
              }
          }
          var R = r.current;
          for (pe = R; pe !== null; ) {
            x = pe;
            var I = x.child;
            if ((x.subtreeFlags & 2064) !== 0 && I !== null)
              (I.return = x), (pe = I);
            else
              e: for (x = R; pe !== null; ) {
                if (((T = pe), (T.flags & 2048) !== 0))
                  try {
                    switch (T.tag) {
                      case 0:
                      case 11:
                      case 15:
                        pl(9, T);
                    }
                  } catch (ve) {
                    at(T, T.return, ve);
                  }
                if (T === x) {
                  pe = null;
                  break e;
                }
                var te = T.sibling;
                if (te !== null) {
                  (te.return = T.return), (pe = te);
                  break e;
                }
                pe = T.return;
              }
          }
          if (
            ((Ue = h),
            Mr(),
            Un && typeof Un.onPostCommitFiberRoot == "function")
          )
            try {
              Un.onPostCommitFiberRoot(ka, r);
            } catch {}
          c = !0;
        }
        return c;
      } finally {
        (Ke = a), (gn.transition = s);
      }
    }
    return !1;
  }
  function Qg(r, s, a) {
    (s = li(a, s)),
      (s = cg(r, s, 1)),
      (r = Ir(r, s, 1)),
      (s = Ht()),
      r !== null && (Zi(r, 1, s), Jt(r, s));
  }
  function at(r, s, a) {
    if (r.tag === 3) Qg(r, r, a);
    else
      for (; s !== null; ) {
        if (s.tag === 3) {
          Qg(s, r, a);
          break;
        } else if (s.tag === 1) {
          var c = s.stateNode;
          if (
            typeof s.type.getDerivedStateFromError == "function" ||
            (typeof c.componentDidCatch == "function" &&
              (Vr === null || !Vr.has(c)))
          ) {
            (r = li(a, r)),
              (r = dg(s, r, 1)),
              (s = Ir(s, r, 1)),
              (r = Ht()),
              s !== null && (Zi(s, 1, r), Jt(s, r));
            break;
          }
        }
        s = s.return;
      }
  }
  function VC(r, s, a) {
    var c = r.pingCache;
    c !== null && c.delete(s),
      (s = Ht()),
      (r.pingedLanes |= r.suspendedLanes & a),
      _t === r &&
        (Dt & a) === a &&
        (St === 4 || (St === 3 && (Dt & 130023424) === Dt && 500 > ft() - xd)
          ? ys(r, 0)
          : (vd |= a)),
      Jt(r, s);
  }
  function qg(r, s) {
    s === 0 &&
      ((r.mode & 1) === 0
        ? (s = 1)
        : ((s = Aa), (Aa <<= 1), (Aa & 130023424) === 0 && (Aa = 4194304)));
    var a = Ht();
    (r = lr(r, s)), r !== null && (Zi(r, s, a), Jt(r, a));
  }
  function FC(r) {
    var s = r.memoizedState,
      a = 0;
    s !== null && (a = s.retryLane), qg(r, a);
  }
  function zC(r, s) {
    var a = 0;
    switch (r.tag) {
      case 13:
        var c = r.stateNode,
          h = r.memoizedState;
        h !== null && (a = h.retryLane);
        break;
      case 19:
        c = r.stateNode;
        break;
      default:
        throw Error(n(314));
    }
    c !== null && c.delete(s), qg(r, a);
  }
  var Kg;
  Kg = function (r, s, a) {
    if (r !== null)
      if (r.memoizedProps !== s.pendingProps || Gt.current) Xt = !0;
      else {
        if ((r.lanes & a) === 0 && (s.flags & 128) === 0)
          return (Xt = !1), kC(r, s, a);
        Xt = (r.flags & 131072) !== 0;
      }
    else (Xt = !1), et && (s.flags & 1048576) !== 0 && km(s, Xa, s.index);
    switch (((s.lanes = 0), s.tag)) {
      case 2:
        var c = s.type;
        fl(r, s), (r = s.pendingProps);
        var h = ei(s, It.current);
        oi(s, a), (h = Zc(null, s, c, r, h, a));
        var g = Xc();
        return (
          (s.flags |= 1),
          typeof h == "object" &&
          h !== null &&
          typeof h.render == "function" &&
          h.$$typeof === void 0
            ? ((s.tag = 1),
              (s.memoizedState = null),
              (s.updateQueue = null),
              Zt(c) ? ((g = !0), Ka(s)) : (g = !1),
              (s.memoizedState =
                h.state !== null && h.state !== void 0 ? h.state : null),
              $c(s),
              (h.updater = cl),
              (s.stateNode = h),
              (h._reactInternals = s),
              rd(s, c, r, a),
              (s = ad(null, s, c, !0, g, a)))
            : ((s.tag = 0), et && g && Oc(s), Wt(null, s, h, a), (s = s.child)),
          s
        );
      case 16:
        c = s.elementType;
        e: {
          switch (
            (fl(r, s),
            (r = s.pendingProps),
            (h = c._init),
            (c = h(c._payload)),
            (s.type = c),
            (h = s.tag = UC(c)),
            (r = kn(c, r)),
            h)
          ) {
            case 0:
              s = od(null, s, c, r, a);
              break e;
            case 1:
              s = wg(null, s, c, r, a);
              break e;
            case 11:
              s = mg(null, s, c, r, a);
              break e;
            case 14:
              s = gg(null, s, c, kn(c.type, r), a);
              break e;
          }
          throw Error(n(306, c, ""));
        }
        return s;
      case 0:
        return (
          (c = s.type),
          (h = s.pendingProps),
          (h = s.elementType === c ? h : kn(c, h)),
          od(r, s, c, h, a)
        );
      case 1:
        return (
          (c = s.type),
          (h = s.pendingProps),
          (h = s.elementType === c ? h : kn(c, h)),
          wg(r, s, c, h, a)
        );
      case 3:
        e: {
          if ((Sg(s), r === null)) throw Error(n(387));
          (c = s.pendingProps),
            (g = s.memoizedState),
            (h = g.element),
            Im(r, s),
            rl(s, c, null, a);
          var x = s.memoizedState;
          if (((c = x.element), g.isDehydrated))
            if (
              ((g = {
                element: c,
                isDehydrated: !1,
                cache: x.cache,
                pendingSuspenseBoundaries: x.pendingSuspenseBoundaries,
                transitions: x.transitions,
              }),
              (s.updateQueue.baseState = g),
              (s.memoizedState = g),
              s.flags & 256)
            ) {
              (h = li(Error(n(423)), s)), (s = bg(r, s, c, a, h));
              break e;
            } else if (c !== h) {
              (h = li(Error(n(424)), s)), (s = bg(r, s, c, a, h));
              break e;
            } else
              for (
                rn = Rr(s.stateNode.containerInfo.firstChild),
                  nn = s,
                  et = !0,
                  _n = null,
                  a = Mm(s, null, c, a),
                  s.child = a;
                a;

              )
                (a.flags = (a.flags & -3) | 4096), (a = a.sibling);
          else {
            if ((ri(), c === h)) {
              s = cr(r, s, a);
              break e;
            }
            Wt(r, s, c, a);
          }
          s = s.child;
        }
        return s;
      case 5:
        return (
          Fm(s),
          r === null && Ic(s),
          (c = s.type),
          (h = s.pendingProps),
          (g = r !== null ? r.memoizedProps : null),
          (x = h.children),
          kc(c, h) ? (x = null) : g !== null && kc(c, g) && (s.flags |= 32),
          xg(r, s),
          Wt(r, s, x, a),
          s.child
        );
      case 6:
        return r === null && Ic(s), null;
      case 13:
        return Cg(r, s, a);
      case 4:
        return (
          Wc(s, s.stateNode.containerInfo),
          (c = s.pendingProps),
          r === null ? (s.child = si(s, null, c, a)) : Wt(r, s, c, a),
          s.child
        );
      case 11:
        return (
          (c = s.type),
          (h = s.pendingProps),
          (h = s.elementType === c ? h : kn(c, h)),
          mg(r, s, c, h, a)
        );
      case 7:
        return Wt(r, s, s.pendingProps, a), s.child;
      case 8:
        return Wt(r, s, s.pendingProps.children, a), s.child;
      case 12:
        return Wt(r, s, s.pendingProps.children, a), s.child;
      case 10:
        e: {
          if (
            ((c = s.type._context),
            (h = s.pendingProps),
            (g = s.memoizedProps),
            (x = h.value),
            Ze(el, c._currentValue),
            (c._currentValue = x),
            g !== null)
          )
            if (Tn(g.value, x)) {
              if (g.children === h.children && !Gt.current) {
                s = cr(r, s, a);
                break e;
              }
            } else
              for (g = s.child, g !== null && (g.return = s); g !== null; ) {
                var T = g.dependencies;
                if (T !== null) {
                  x = g.child;
                  for (var N = T.firstContext; N !== null; ) {
                    if (N.context === c) {
                      if (g.tag === 1) {
                        (N = ur(-1, a & -a)), (N.tag = 2);
                        var F = g.updateQueue;
                        if (F !== null) {
                          F = F.shared;
                          var q = F.pending;
                          q === null
                            ? (N.next = N)
                            : ((N.next = q.next), (q.next = N)),
                            (F.pending = N);
                        }
                      }
                      (g.lanes |= a),
                        (N = g.alternate),
                        N !== null && (N.lanes |= a),
                        Bc(g.return, a, s),
                        (T.lanes |= a);
                      break;
                    }
                    N = N.next;
                  }
                } else if (g.tag === 10) x = g.type === s.type ? null : g.child;
                else if (g.tag === 18) {
                  if (((x = g.return), x === null)) throw Error(n(341));
                  (x.lanes |= a),
                    (T = x.alternate),
                    T !== null && (T.lanes |= a),
                    Bc(x, a, s),
                    (x = g.sibling);
                } else x = g.child;
                if (x !== null) x.return = g;
                else
                  for (x = g; x !== null; ) {
                    if (x === s) {
                      x = null;
                      break;
                    }
                    if (((g = x.sibling), g !== null)) {
                      (g.return = x.return), (x = g);
                      break;
                    }
                    x = x.return;
                  }
                g = x;
              }
          Wt(r, s, h.children, a), (s = s.child);
        }
        return s;
      case 9:
        return (
          (h = s.type),
          (c = s.pendingProps.children),
          oi(s, a),
          (h = pn(h)),
          (c = c(h)),
          (s.flags |= 1),
          Wt(r, s, c, a),
          s.child
        );
      case 14:
        return (
          (c = s.type),
          (h = kn(c, s.pendingProps)),
          (h = kn(c.type, h)),
          gg(r, s, c, h, a)
        );
      case 15:
        return yg(r, s, s.type, s.pendingProps, a);
      case 17:
        return (
          (c = s.type),
          (h = s.pendingProps),
          (h = s.elementType === c ? h : kn(c, h)),
          fl(r, s),
          (s.tag = 1),
          Zt(c) ? ((r = !0), Ka(s)) : (r = !1),
          oi(s, a),
          lg(s, c, h),
          rd(s, c, h, a),
          ad(null, s, c, !0, r, a)
        );
      case 19:
        return Tg(r, s, a);
      case 22:
        return vg(r, s, a);
    }
    throw Error(n(156, s.tag));
  };
  function Gg(r, s) {
    return Ep(r, s);
  }
  function BC(r, s, a, c) {
    (this.tag = r),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = s),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = c),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function yn(r, s, a, c) {
    return new BC(r, s, a, c);
  }
  function kd(r) {
    return (r = r.prototype), !(!r || !r.isReactComponent);
  }
  function UC(r) {
    if (typeof r == "function") return kd(r) ? 1 : 0;
    if (r != null) {
      if (((r = r.$$typeof), r === Y)) return 11;
      if (r === Se) return 14;
    }
    return 2;
  }
  function Ur(r, s) {
    var a = r.alternate;
    return (
      a === null
        ? ((a = yn(r.tag, s, r.key, r.mode)),
          (a.elementType = r.elementType),
          (a.type = r.type),
          (a.stateNode = r.stateNode),
          (a.alternate = r),
          (r.alternate = a))
        : ((a.pendingProps = s),
          (a.type = r.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = r.flags & 14680064),
      (a.childLanes = r.childLanes),
      (a.lanes = r.lanes),
      (a.child = r.child),
      (a.memoizedProps = r.memoizedProps),
      (a.memoizedState = r.memoizedState),
      (a.updateQueue = r.updateQueue),
      (s = r.dependencies),
      (a.dependencies =
        s === null ? null : { lanes: s.lanes, firstContext: s.firstContext }),
      (a.sibling = r.sibling),
      (a.index = r.index),
      (a.ref = r.ref),
      a
    );
  }
  function Cl(r, s, a, c, h, g) {
    var x = 2;
    if (((c = r), typeof r == "function")) kd(r) && (x = 1);
    else if (typeof r == "string") x = 5;
    else
      e: switch (r) {
        case U:
          return xs(a.children, h, g, s);
        case X:
          (x = 8), (h |= 8);
          break;
        case ce:
          return (
            (r = yn(12, a, s, h | 2)), (r.elementType = ce), (r.lanes = g), r
          );
        case ie:
          return (r = yn(13, a, s, h)), (r.elementType = ie), (r.lanes = g), r;
        case K:
          return (r = yn(19, a, s, h)), (r.elementType = K), (r.lanes = g), r;
        case se:
          return Pl(a, h, g, s);
        default:
          if (typeof r == "object" && r !== null)
            switch (r.$$typeof) {
              case he:
                x = 10;
                break e;
              case we:
                x = 9;
                break e;
              case Y:
                x = 11;
                break e;
              case Se:
                x = 14;
                break e;
              case ge:
                (x = 16), (c = null);
                break e;
            }
          throw Error(n(130, r == null ? r : typeof r, ""));
      }
    return (
      (s = yn(x, a, s, h)), (s.elementType = r), (s.type = c), (s.lanes = g), s
    );
  }
  function xs(r, s, a, c) {
    return (r = yn(7, r, c, s)), (r.lanes = a), r;
  }
  function Pl(r, s, a, c) {
    return (
      (r = yn(22, r, c, s)),
      (r.elementType = se),
      (r.lanes = a),
      (r.stateNode = { isHidden: !1 }),
      r
    );
  }
  function Ed(r, s, a) {
    return (r = yn(6, r, null, s)), (r.lanes = a), r;
  }
  function Ad(r, s, a) {
    return (
      (s = yn(4, r.children !== null ? r.children : [], r.key, s)),
      (s.lanes = a),
      (s.stateNode = {
        containerInfo: r.containerInfo,
        pendingChildren: null,
        implementation: r.implementation,
      }),
      s
    );
  }
  function $C(r, s, a, c, h) {
    (this.tag = s),
      (this.containerInfo = r),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = nc(0)),
      (this.expirationTimes = nc(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = nc(0)),
      (this.identifierPrefix = c),
      (this.onRecoverableError = h),
      (this.mutableSourceEagerHydrationData = null);
  }
  function Nd(r, s, a, c, h, g, x, T, N) {
    return (
      (r = new $C(r, s, a, T, N)),
      s === 1 ? ((s = 1), g === !0 && (s |= 8)) : (s = 0),
      (g = yn(3, null, null, s)),
      (r.current = g),
      (g.stateNode = r),
      (g.memoizedState = {
        element: c,
        isDehydrated: a,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      $c(g),
      r
    );
  }
  function WC(r, s, a) {
    var c =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: W,
      key: c == null ? null : "" + c,
      children: r,
      containerInfo: s,
      implementation: a,
    };
  }
  function Zg(r) {
    if (!r) return Or;
    r = r._reactInternals;
    e: {
      if (as(r) !== r || r.tag !== 1) throw Error(n(170));
      var s = r;
      do {
        switch (s.tag) {
          case 3:
            s = s.stateNode.context;
            break e;
          case 1:
            if (Zt(s.type)) {
              s = s.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        s = s.return;
      } while (s !== null);
      throw Error(n(171));
    }
    if (r.tag === 1) {
      var a = r.type;
      if (Zt(a)) return Pm(r, a, s);
    }
    return s;
  }
  function Xg(r, s, a, c, h, g, x, T, N) {
    return (
      (r = Nd(a, c, !0, r, h, g, x, T, N)),
      (r.context = Zg(null)),
      (a = r.current),
      (c = Ht()),
      (h = zr(a)),
      (g = ur(c, h)),
      (g.callback = s ?? null),
      Ir(a, g, h),
      (r.current.lanes = h),
      Zi(r, h, c),
      Jt(r, c),
      r
    );
  }
  function Tl(r, s, a, c) {
    var h = s.current,
      g = Ht(),
      x = zr(h);
    return (
      (a = Zg(a)),
      s.context === null ? (s.context = a) : (s.pendingContext = a),
      (s = ur(g, x)),
      (s.payload = { element: r }),
      (c = c === void 0 ? null : c),
      c !== null && (s.callback = c),
      (r = Ir(h, s, x)),
      r !== null && (Nn(r, h, x, g), nl(r, h, x)),
      x
    );
  }
  function _l(r) {
    return (
      (r = r.current), r.child ? (r.child.tag === 5, r.child.stateNode) : null
    );
  }
  function Yg(r, s) {
    if (((r = r.memoizedState), r !== null && r.dehydrated !== null)) {
      var a = r.retryLane;
      r.retryLane = a !== 0 && a < s ? a : s;
    }
  }
  function Rd(r, s) {
    Yg(r, s), (r = r.alternate) && Yg(r, s);
  }
  function HC() {
    return null;
  }
  var Jg =
    typeof reportError == "function"
      ? reportError
      : function (r) {
          console.error(r);
        };
  function Dd(r) {
    this._internalRoot = r;
  }
  (kl.prototype.render = Dd.prototype.render =
    function (r) {
      var s = this._internalRoot;
      if (s === null) throw Error(n(409));
      Tl(r, s, null, null);
    }),
    (kl.prototype.unmount = Dd.prototype.unmount =
      function () {
        var r = this._internalRoot;
        if (r !== null) {
          this._internalRoot = null;
          var s = r.containerInfo;
          gs(function () {
            Tl(null, r, null, null);
          }),
            (s[sr] = null);
        }
      });
  function kl(r) {
    this._internalRoot = r;
  }
  kl.prototype.unstable_scheduleHydration = function (r) {
    if (r) {
      var s = Ip();
      r = { blockedOn: null, target: r, priority: s };
      for (var a = 0; a < Er.length && s !== 0 && s < Er[a].priority; a++);
      Er.splice(a, 0, r), a === 0 && Fp(r);
    }
  };
  function Od(r) {
    return !(!r || (r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11));
  }
  function El(r) {
    return !(
      !r ||
      (r.nodeType !== 1 &&
        r.nodeType !== 9 &&
        r.nodeType !== 11 &&
        (r.nodeType !== 8 || r.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function ey() {}
  function QC(r, s, a, c, h) {
    if (h) {
      if (typeof c == "function") {
        var g = c;
        c = function () {
          var F = _l(x);
          g.call(F);
        };
      }
      var x = Xg(s, c, r, 0, null, !1, !1, "", ey);
      return (
        (r._reactRootContainer = x),
        (r[sr] = x.current),
        co(r.nodeType === 8 ? r.parentNode : r),
        gs(),
        x
      );
    }
    for (; (h = r.lastChild); ) r.removeChild(h);
    if (typeof c == "function") {
      var T = c;
      c = function () {
        var F = _l(N);
        T.call(F);
      };
    }
    var N = Nd(r, 0, !1, null, null, !1, !1, "", ey);
    return (
      (r._reactRootContainer = N),
      (r[sr] = N.current),
      co(r.nodeType === 8 ? r.parentNode : r),
      gs(function () {
        Tl(s, N, a, c);
      }),
      N
    );
  }
  function Al(r, s, a, c, h) {
    var g = a._reactRootContainer;
    if (g) {
      var x = g;
      if (typeof h == "function") {
        var T = h;
        h = function () {
          var N = _l(x);
          T.call(N);
        };
      }
      Tl(s, x, r, h);
    } else x = QC(a, s, r, h, c);
    return _l(x);
  }
  (Mp = function (r) {
    switch (r.tag) {
      case 3:
        var s = r.stateNode;
        if (s.current.memoizedState.isDehydrated) {
          var a = Gi(s.pendingLanes);
          a !== 0 &&
            (rc(s, a | 1),
            Jt(s, ft()),
            (Ue & 6) === 0 && ((di = ft() + 500), Mr()));
        }
        break;
      case 13:
        gs(function () {
          var c = lr(r, 1);
          if (c !== null) {
            var h = Ht();
            Nn(c, r, 1, h);
          }
        }),
          Rd(r, 1);
    }
  }),
    (sc = function (r) {
      if (r.tag === 13) {
        var s = lr(r, 134217728);
        if (s !== null) {
          var a = Ht();
          Nn(s, r, 134217728, a);
        }
        Rd(r, 134217728);
      }
    }),
    (jp = function (r) {
      if (r.tag === 13) {
        var s = zr(r),
          a = lr(r, s);
        if (a !== null) {
          var c = Ht();
          Nn(a, r, s, c);
        }
        Rd(r, s);
      }
    }),
    (Ip = function () {
      return Ke;
    }),
    (Lp = function (r, s) {
      var a = Ke;
      try {
        return (Ke = r), s();
      } finally {
        Ke = a;
      }
    }),
    (Zu = function (r, s, a) {
      switch (s) {
        case "input":
          if ((Ls(r, a), (s = a.name), a.type === "radio" && s != null)) {
            for (a = r; a.parentNode; ) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                "input[name=" + JSON.stringify("" + s) + '][type="radio"]'
              ),
                s = 0;
              s < a.length;
              s++
            ) {
              var c = a[s];
              if (c !== r && c.form === r.form) {
                var h = Qa(c);
                if (!h) throw Error(n(90));
                os(c), Ls(c, h);
              }
            }
          }
          break;
        case "textarea":
          B(r, a);
          break;
        case "select":
          (s = a.value), s != null && rr(r, !!a.multiple, s, !1);
      }
    }),
    (Sp = Pd),
    (bp = gs);
  var qC = { usingClientEntryPoint: !1, Events: [po, Ys, Qa, xp, wp, Pd] },
    Eo = {
      findFiberByHostInstance: ls,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    KC = {
      bundleType: Eo.bundleType,
      version: Eo.version,
      rendererPackageName: Eo.rendererPackageName,
      rendererConfig: Eo.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: j.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (r) {
        return (r = _p(r)), r === null ? null : r.stateNode;
      },
      findFiberByHostInstance: Eo.findFiberByHostInstance || HC,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Nl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Nl.isDisabled && Nl.supportsFiber)
      try {
        (ka = Nl.inject(KC)), (Un = Nl);
      } catch {}
  }
  return (
    (en.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = qC),
    (en.createPortal = function (r, s) {
      var a =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Od(s)) throw Error(n(200));
      return WC(r, s, null, a);
    }),
    (en.createRoot = function (r, s) {
      if (!Od(r)) throw Error(n(299));
      var a = !1,
        c = "",
        h = Jg;
      return (
        s != null &&
          (s.unstable_strictMode === !0 && (a = !0),
          s.identifierPrefix !== void 0 && (c = s.identifierPrefix),
          s.onRecoverableError !== void 0 && (h = s.onRecoverableError)),
        (s = Nd(r, 1, !1, null, null, a, !1, c, h)),
        (r[sr] = s.current),
        co(r.nodeType === 8 ? r.parentNode : r),
        new Dd(s)
      );
    }),
    (en.findDOMNode = function (r) {
      if (r == null) return null;
      if (r.nodeType === 1) return r;
      var s = r._reactInternals;
      if (s === void 0)
        throw typeof r.render == "function"
          ? Error(n(188))
          : ((r = Object.keys(r).join(",")), Error(n(268, r)));
      return (r = _p(s)), (r = r === null ? null : r.stateNode), r;
    }),
    (en.flushSync = function (r) {
      return gs(r);
    }),
    (en.hydrate = function (r, s, a) {
      if (!El(s)) throw Error(n(200));
      return Al(null, r, s, !0, a);
    }),
    (en.hydrateRoot = function (r, s, a) {
      if (!Od(r)) throw Error(n(405));
      var c = (a != null && a.hydratedSources) || null,
        h = !1,
        g = "",
        x = Jg;
      if (
        (a != null &&
          (a.unstable_strictMode === !0 && (h = !0),
          a.identifierPrefix !== void 0 && (g = a.identifierPrefix),
          a.onRecoverableError !== void 0 && (x = a.onRecoverableError)),
        (s = Xg(s, null, r, 1, a ?? null, h, !1, g, x)),
        (r[sr] = s.current),
        co(r),
        c)
      )
        for (r = 0; r < c.length; r++)
          (a = c[r]),
            (h = a._getVersion),
            (h = h(a._source)),
            s.mutableSourceEagerHydrationData == null
              ? (s.mutableSourceEagerHydrationData = [a, h])
              : s.mutableSourceEagerHydrationData.push(a, h);
      return new kl(s);
    }),
    (en.render = function (r, s, a) {
      if (!El(s)) throw Error(n(200));
      return Al(null, r, s, !1, a);
    }),
    (en.unmountComponentAtNode = function (r) {
      if (!El(r)) throw Error(n(40));
      return r._reactRootContainer
        ? (gs(function () {
            Al(null, null, r, !1, function () {
              (r._reactRootContainer = null), (r[sr] = null);
            });
          }),
          !0)
        : !1;
    }),
    (en.unstable_batchedUpdates = Pd),
    (en.unstable_renderSubtreeIntoContainer = function (r, s, a, c) {
      if (!El(a)) throw Error(n(200));
      if (r == null || r._reactInternals === void 0) throw Error(n(38));
      return Al(r, s, a, !1, c);
    }),
    (en.version = "18.3.1-next-f1338f8080-20240426"),
    en
  );
}
var ly;
function jx() {
  if (ly) return Id.exports;
  ly = 1;
  function e() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), (Id.exports = nP()), Id.exports;
}
var uy;
function rP() {
  if (uy) return Rl;
  uy = 1;
  var e = jx();
  return (Rl.createRoot = e.createRoot), (Rl.hydrateRoot = e.hydrateRoot), Rl;
}
var sP = rP();
function iP(e, t) {
  if (e instanceof RegExp) return { keys: !1, pattern: e };
  var n,
    i,
    o,
    l,
    u = [],
    d = "",
    f = e.split("/");
  for (f[0] || f.shift(); (o = f.shift()); )
    (n = o[0]),
      n === "*"
        ? (u.push(n), (d += o[1] === "?" ? "(?:/(.*))?" : "/(.*)"))
        : n === ":"
        ? ((i = o.indexOf("?", 1)),
          (l = o.indexOf(".", 1)),
          u.push(o.substring(1, ~i ? i : ~l ? l : o.length)),
          (d += ~i && !~l ? "(?:/([^/]+?))?" : "/([^/]+?)"),
          ~l && (d += (~i ? "?" : "") + "\\" + o.substring(l)))
        : (d += "/" + o);
  return {
    keys: u,
    pattern: new RegExp("^" + d + (t ? "(?=$|/)" : "/?$"), "i"),
  };
}
var S = bu();
const ke = Mx(S),
  oP = ZC({ __proto__: null, default: ke }, [S]);
var Fd = { exports: {} },
  zd = {};
var cy;
function aP() {
  if (cy) return zd;
  cy = 1;
  var e = bu();
  function t(y, v) {
    return (y === v && (y !== 0 || 1 / y === 1 / v)) || (y !== y && v !== v);
  }
  var n = typeof Object.is == "function" ? Object.is : t,
    i = e.useState,
    o = e.useEffect,
    l = e.useLayoutEffect,
    u = e.useDebugValue;
  function d(y, v) {
    var C = v(),
      k = i({ inst: { value: C, getSnapshot: v } }),
      b = k[0].inst,
      P = k[1];
    return (
      l(
        function () {
          (b.value = C), (b.getSnapshot = v), f(b) && P({ inst: b });
        },
        [y, C, v]
      ),
      o(
        function () {
          return (
            f(b) && P({ inst: b }),
            y(function () {
              f(b) && P({ inst: b });
            })
          );
        },
        [y]
      ),
      u(C),
      C
    );
  }
  function f(y) {
    var v = y.getSnapshot;
    y = y.value;
    try {
      var C = v();
      return !n(y, C);
    } catch {
      return !0;
    }
  }
  function p(y, v) {
    return v();
  }
  var m =
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
      ? p
      : d;
  return (
    (zd.useSyncExternalStore =
      e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : m),
    zd
  );
}
var dy;
function lP() {
  return dy || ((dy = 1), (Fd.exports = aP())), Fd.exports;
}
var uP = lP();
const cP = oP.useInsertionEffect,
  dP =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  fP = dP ? S.useLayoutEffect : S.useEffect,
  hP = cP || fP,
  Ix = (e) => {
    const t = S.useRef([e, (...n) => t[0](...n)]).current;
    return (
      hP(() => {
        t[0] = e;
      }),
      t[1]
    );
  },
  pP = "popstate",
  th = "pushState",
  nh = "replaceState",
  mP = "hashchange",
  fy = [pP, th, nh, mP],
  gP = (e) => {
    for (const t of fy) addEventListener(t, e);
    return () => {
      for (const t of fy) removeEventListener(t, e);
    };
  },
  Lx = (e, t) => uP.useSyncExternalStore(gP, e, t),
  yP = () => location.search,
  vP = ({ ssrSearch: e = "" } = {}) => Lx(yP, () => e),
  hy = () => location.pathname,
  xP = ({ ssrPath: e } = {}) => Lx(hy, e ? () => e : hy),
  wP = (e, { replace: t = !1, state: n = null } = {}) =>
    history[t ? nh : th](n, "", e),
  SP = (e = {}) => [xP(e), wP],
  py = Symbol.for("wouter_v3");
if (typeof history < "u" && typeof window[py] > "u") {
  for (const e of [th, nh]) {
    const t = history[e];
    history[e] = function () {
      const n = t.apply(this, arguments),
        i = new Event(e);
      return (i.arguments = arguments), dispatchEvent(i), n;
    };
  }
  Object.defineProperty(window, py, { value: !0 });
}
const bP = (e, t) =>
    t.toLowerCase().indexOf(e.toLowerCase())
      ? "~" + t
      : t.slice(e.length) || "/",
  Vx = (e = "") => (e === "/" ? "" : e),
  CP = (e, t) => (e[0] === "~" ? e.slice(1) : Vx(t) + e),
  PP = (e = "", t) => bP(my(Vx(e)), my(t)),
  my = (e) => {
    try {
      return decodeURI(e);
    } catch {
      return e;
    }
  },
  Fx = {
    hook: SP,
    searchHook: vP,
    parser: iP,
    base: "",
    ssrPath: void 0,
    ssrSearch: void 0,
    hrefs: (e) => e,
  },
  zx = S.createContext(Fx),
  Cu = () => S.useContext(zx),
  Bx = {},
  Ux = S.createContext(Bx),
  TP = () => S.useContext(Ux),
  rh = (e) => {
    const [t, n] = e.hook(e);
    return [PP(e.base, t), Ix((i, o) => n(CP(i, e.base), o))];
  },
  $x = (e, t, n, i) => {
    const { pattern: o, keys: l } =
        t instanceof RegExp ? { keys: !1, pattern: t } : e(t || "*", i),
      u = o.exec(n) || [],
      [d, ...f] = u;
    return d !== void 0
      ? [
          !0,
          (() => {
            const p =
              l !== !1
                ? Object.fromEntries(l.map((y, v) => [y, f[v]]))
                : u.groups;
            let m = { ...f };
            return p && Object.assign(m, p), m;
          })(),
          ...(i ? [d] : []),
        ]
      : [!1, null];
  },
  _P = ({ children: e, ...t }) => {
    const n = Cu(),
      i = t.hook ? Fx : n;
    let o = i;
    const [l, u] = t.ssrPath?.split("?") ?? [];
    u && ((t.ssrSearch = u), (t.ssrPath = l)),
      (t.hrefs = t.hrefs ?? t.hook?.hrefs);
    let d = S.useRef({}),
      f = d.current,
      p = f;
    for (let m in i) {
      const y = m === "base" ? i[m] + (t[m] || "") : t[m] || i[m];
      f === p && y !== p[m] && (d.current = p = { ...p }),
        (p[m] = y),
        y !== i[m] && (o = p);
    }
    return S.createElement(zx.Provider, { value: o, children: e });
  },
  gy = ({ children: e, component: t }, n) =>
    t ? S.createElement(t, { params: n }) : typeof e == "function" ? e(n) : e,
  kP = (e) => {
    let t = S.useRef(Bx),
      n = t.current;
    for (const i in e) e[i] !== n[i] && (n = e);
    return Object.keys(e).length === 0 && (n = e), (t.current = n);
  },
  yy = ({ path: e, nest: t, match: n, ...i }) => {
    const o = Cu(),
      [l] = rh(o),
      [u, d, f] = n ?? $x(o.parser, e, l, t),
      p = kP({ ...TP(), ...d });
    if (!u) return null;
    const m = f ? S.createElement(_P, { base: f }, gy(i, p)) : gy(i, p);
    return S.createElement(Ux.Provider, { value: p, children: m });
  };
S.forwardRef((e, t) => {
  const n = Cu(),
    [i, o] = rh(n),
    {
      to: l = "",
      href: u = l,
      onClick: d,
      asChild: f,
      children: p,
      className: m,
      replace: y,
      state: v,
      ...C
    } = e,
    k = Ix((P) => {
      P.ctrlKey ||
        P.metaKey ||
        P.altKey ||
        P.shiftKey ||
        P.button !== 0 ||
        (d?.(P), P.defaultPrevented || (P.preventDefault(), o(u, e)));
    }),
    b = n.hrefs(u[0] === "~" ? u.slice(1) : n.base + u, n);
  return f && S.isValidElement(p)
    ? S.cloneElement(p, { onClick: k, href: b })
    : S.createElement("a", {
        ...C,
        onClick: k,
        href: b,
        className: m?.call ? m(i === u) : m,
        children: p,
        ref: t,
      });
});
const Wx = (e) =>
    Array.isArray(e)
      ? e.flatMap((t) => Wx(t && t.type === S.Fragment ? t.props.children : t))
      : [e],
  EP = ({ children: e, location: t }) => {
    const n = Cu(),
      [i] = rh(n);
    for (const o of Wx(e)) {
      let l = 0;
      if (
        S.isValidElement(o) &&
        (l = $x(n.parser, o.props.path, t || i, o.props.nest))[0]
      )
        return S.cloneElement(o, { match: l });
    }
    return null;
  };
var Li = class {
    constructor() {
      (this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          this.listeners.delete(e), this.onUnsubscribe();
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  ks = typeof window > "u" || "Deno" in globalThis;
function wn() {}
function AP(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function hf(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function Hx(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function Si(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function On(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function vy(e, t) {
  const {
    type: n = "all",
    exact: i,
    fetchStatus: o,
    predicate: l,
    queryKey: u,
    stale: d,
  } = e;
  if (u) {
    if (i) {
      if (t.queryHash !== sh(u, t.options)) return !1;
    } else if (!Ho(t.queryKey, u)) return !1;
  }
  if (n !== "all") {
    const f = t.isActive();
    if ((n === "active" && !f) || (n === "inactive" && f)) return !1;
  }
  return !(
    (typeof d == "boolean" && t.isStale() !== d) ||
    (o && o !== t.state.fetchStatus) ||
    (l && !l(t))
  );
}
function xy(e, t) {
  const { exact: n, status: i, predicate: o, mutationKey: l } = e;
  if (l) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (Es(t.options.mutationKey) !== Es(l)) return !1;
    } else if (!Ho(t.options.mutationKey, l)) return !1;
  }
  return !((i && t.state.status !== i) || (o && !o(t)));
}
function sh(e, t) {
  return (t?.queryKeyHashFn || Es)(e);
}
function Es(e) {
  return JSON.stringify(e, (t, n) =>
    pf(n)
      ? Object.keys(n)
          .sort()
          .reduce((i, o) => ((i[o] = n[o]), i), {})
      : n
  );
}
function Ho(e, t) {
  return e === t
    ? !0
    : typeof e != typeof t
    ? !1
    : e && t && typeof e == "object" && typeof t == "object"
    ? !Object.keys(t).some((n) => !Ho(e[n], t[n]))
    : !1;
}
function Qx(e, t) {
  if (e === t) return e;
  const n = wy(e) && wy(t);
  if (n || (pf(e) && pf(t))) {
    const i = n ? e : Object.keys(e),
      o = i.length,
      l = n ? t : Object.keys(t),
      u = l.length,
      d = n ? [] : {};
    let f = 0;
    for (let p = 0; p < u; p++) {
      const m = n ? p : l[p];
      ((!n && i.includes(m)) || n) && e[m] === void 0 && t[m] === void 0
        ? ((d[m] = void 0), f++)
        : ((d[m] = Qx(e[m], t[m])), d[m] === e[m] && e[m] !== void 0 && f++);
    }
    return o === u && f === o ? e : d;
  }
  return t;
}
function ql(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (const n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function wy(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function pf(e) {
  if (!Sy(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const n = t.prototype;
  return !(
    !Sy(n) ||
    !n.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Sy(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function NP(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function mf(e, t, n) {
  return typeof n.structuralSharing == "function"
    ? n.structuralSharing(e, t)
    : n.structuralSharing !== !1
    ? Qx(e, t)
    : t;
}
function RP(e, t, n = 0) {
  const i = [...e, t];
  return n && i.length > n ? i.slice(1) : i;
}
function DP(e, t, n = 0) {
  const i = [t, ...e];
  return n && i.length > n ? i.slice(0, -1) : i;
}
var ih = Symbol();
function qx(e, t) {
  return !e.queryFn && t?.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === ih
    ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
    : e.queryFn;
}
var OP = class extends Li {
    #e;
    #t;
    #r;
    constructor() {
      super(),
        (this.#r = (e) => {
          if (!ks && window.addEventListener) {
            const t = () => e();
            return (
              window.addEventListener("visibilitychange", t, !1),
              () => {
                window.removeEventListener("visibilitychange", t);
              }
            );
          }
        });
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#r);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      (this.#r = e),
        this.#t?.(),
        (this.#t = e((t) => {
          typeof t == "boolean" ? this.setFocused(t) : this.onFocus();
        }));
    }
    setFocused(e) {
      this.#e !== e && ((this.#e = e), this.onFocus());
    }
    onFocus() {
      const e = this.isFocused();
      this.listeners.forEach((t) => {
        t(e);
      });
    }
    isFocused() {
      return typeof this.#e == "boolean"
        ? this.#e
        : globalThis.document?.visibilityState !== "hidden";
    }
  },
  oh = new OP(),
  MP = class extends Li {
    #e = !0;
    #t;
    #r;
    constructor() {
      super(),
        (this.#r = (e) => {
          if (!ks && window.addEventListener) {
            const t = () => e(!0),
              n = () => e(!1);
            return (
              window.addEventListener("online", t, !1),
              window.addEventListener("offline", n, !1),
              () => {
                window.removeEventListener("online", t),
                  window.removeEventListener("offline", n);
              }
            );
          }
        });
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#r);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      (this.#r = e), this.#t?.(), (this.#t = e(this.setOnline.bind(this)));
    }
    setOnline(e) {
      this.#e !== e &&
        ((this.#e = e),
        this.listeners.forEach((n) => {
          n(e);
        }));
    }
    isOnline() {
      return this.#e;
    }
  },
  Kl = new MP();
function gf() {
  let e, t;
  const n = new Promise((o, l) => {
    (e = o), (t = l);
  });
  (n.status = "pending"), n.catch(() => {});
  function i(o) {
    Object.assign(n, o), delete n.resolve, delete n.reject;
  }
  return (
    (n.resolve = (o) => {
      i({ status: "fulfilled", value: o }), e(o);
    }),
    (n.reject = (o) => {
      i({ status: "rejected", reason: o }), t(o);
    }),
    n
  );
}
function jP(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function Kx(e) {
  return (e ?? "online") === "online" ? Kl.isOnline() : !0;
}
var Gx = class extends Error {
  constructor(e) {
    super("CancelledError"),
      (this.revert = e?.revert),
      (this.silent = e?.silent);
  }
};
function Bd(e) {
  return e instanceof Gx;
}
function Zx(e) {
  let t = !1,
    n = 0,
    i = !1,
    o;
  const l = gf(),
    u = (b) => {
      i || (v(new Gx(b)), e.abort?.());
    },
    d = () => {
      t = !0;
    },
    f = () => {
      t = !1;
    },
    p = () =>
      oh.isFocused() &&
      (e.networkMode === "always" || Kl.isOnline()) &&
      e.canRun(),
    m = () => Kx(e.networkMode) && e.canRun(),
    y = (b) => {
      i || ((i = !0), e.onSuccess?.(b), o?.(), l.resolve(b));
    },
    v = (b) => {
      i || ((i = !0), e.onError?.(b), o?.(), l.reject(b));
    },
    C = () =>
      new Promise((b) => {
        (o = (P) => {
          (i || p()) && b(P);
        }),
          e.onPause?.();
      }).then(() => {
        (o = void 0), i || e.onContinue?.();
      }),
    k = () => {
      if (i) return;
      let b;
      const P = n === 0 ? e.initialPromise : void 0;
      try {
        b = P ?? e.fn();
      } catch (E) {
        b = Promise.reject(E);
      }
      Promise.resolve(b)
        .then(y)
        .catch((E) => {
          if (i) return;
          const _ = e.retry ?? (ks ? 0 : 3),
            O = e.retryDelay ?? jP,
            j = typeof O == "function" ? O(n, E) : O,
            L =
              _ === !0 ||
              (typeof _ == "number" && n < _) ||
              (typeof _ == "function" && _(n, E));
          if (t || !L) {
            v(E);
            return;
          }
          n++,
            e.onFail?.(n, E),
            NP(j)
              .then(() => (p() ? void 0 : C()))
              .then(() => {
                t ? v(E) : k();
              });
        });
    };
  return {
    promise: l,
    cancel: u,
    continue: () => (o?.(), l),
    cancelRetry: d,
    continueRetry: f,
    canStart: m,
    start: () => (m() ? k() : C().then(k), l),
  };
}
function IP() {
  let e = [],
    t = 0,
    n = (d) => {
      d();
    },
    i = (d) => {
      d();
    },
    o = (d) => setTimeout(d, 0);
  const l = (d) => {
      t
        ? e.push(d)
        : o(() => {
            n(d);
          });
    },
    u = () => {
      const d = e;
      (e = []),
        d.length &&
          o(() => {
            i(() => {
              d.forEach((f) => {
                n(f);
              });
            });
          });
    };
  return {
    batch: (d) => {
      let f;
      t++;
      try {
        f = d();
      } finally {
        t--, t || u();
      }
      return f;
    },
    batchCalls:
      (d) =>
      (...f) => {
        l(() => {
          d(...f);
        });
      },
    schedule: l,
    setNotifyFunction: (d) => {
      n = d;
    },
    setBatchNotifyFunction: (d) => {
      i = d;
    },
    setScheduler: (d) => {
      o = d;
    },
  };
}
var Ct = IP(),
  Xx = class {
    #e;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      this.clearGcTimeout(),
        hf(this.gcTime) &&
          (this.#e = setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime));
    }
    updateGcTime(e) {
      this.gcTime = Math.max(this.gcTime || 0, e ?? (ks ? 1 / 0 : 300 * 1e3));
    }
    clearGcTimeout() {
      this.#e && (clearTimeout(this.#e), (this.#e = void 0));
    }
  },
  LP = class extends Xx {
    #e;
    #t;
    #r;
    #n;
    #o;
    #i;
    constructor(e) {
      super(),
        (this.#i = !1),
        (this.#o = e.defaultOptions),
        this.setOptions(e.options),
        (this.observers = []),
        (this.#r = e.cache),
        (this.queryKey = e.queryKey),
        (this.queryHash = e.queryHash),
        (this.#e = VP(this.options)),
        (this.state = e.state ?? this.#e),
        this.scheduleGc();
    }
    get meta() {
      return this.options.meta;
    }
    get promise() {
      return this.#n?.promise;
    }
    setOptions(e) {
      (this.options = { ...this.#o, ...e }),
        this.updateGcTime(this.options.gcTime);
    }
    optionalRemove() {
      !this.observers.length &&
        this.state.fetchStatus === "idle" &&
        this.#r.remove(this);
    }
    setData(e, t) {
      const n = mf(this.state.data, e, this.options);
      return (
        this.#s({
          data: n,
          type: "success",
          dataUpdatedAt: t?.updatedAt,
          manual: t?.manual,
        }),
        n
      );
    }
    setState(e, t) {
      this.#s({ type: "setState", state: e, setStateOptions: t });
    }
    cancel(e) {
      const t = this.#n?.promise;
      return this.#n?.cancel(e), t ? t.then(wn).catch(wn) : Promise.resolve();
    }
    destroy() {
      super.destroy(), this.cancel({ silent: !0 });
    }
    reset() {
      this.destroy(), this.setState(this.#e);
    }
    isActive() {
      return this.observers.some((e) => On(e.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === ih ||
            this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
    }
    isStale() {
      return this.state.isInvalidated
        ? !0
        : this.getObserversCount() > 0
        ? this.observers.some((e) => e.getCurrentResult().isStale)
        : this.state.data === void 0;
    }
    isStaleByTime(e = 0) {
      return (
        this.state.isInvalidated ||
        this.state.data === void 0 ||
        !Hx(this.state.dataUpdatedAt, e)
      );
    }
    onFocus() {
      this.observers
        .find((t) => t.shouldFetchOnWindowFocus())
        ?.refetch({ cancelRefetch: !1 }),
        this.#n?.continue();
    }
    onOnline() {
      this.observers
        .find((t) => t.shouldFetchOnReconnect())
        ?.refetch({ cancelRefetch: !1 }),
        this.#n?.continue();
    }
    addObserver(e) {
      this.observers.includes(e) ||
        (this.observers.push(e),
        this.clearGcTimeout(),
        this.#r.notify({ type: "observerAdded", query: this, observer: e }));
    }
    removeObserver(e) {
      this.observers.includes(e) &&
        ((this.observers = this.observers.filter((t) => t !== e)),
        this.observers.length ||
          (this.#n &&
            (this.#i ? this.#n.cancel({ revert: !0 }) : this.#n.cancelRetry()),
          this.scheduleGc()),
        this.#r.notify({ type: "observerRemoved", query: this, observer: e }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    invalidate() {
      this.state.isInvalidated || this.#s({ type: "invalidate" });
    }
    fetch(e, t) {
      if (this.state.fetchStatus !== "idle") {
        if (this.state.data !== void 0 && t?.cancelRefetch)
          this.cancel({ silent: !0 });
        else if (this.#n) return this.#n.continueRetry(), this.#n.promise;
      }
      if ((e && this.setOptions(e), !this.options.queryFn)) {
        const d = this.observers.find((f) => f.options.queryFn);
        d && this.setOptions(d.options);
      }
      const n = new AbortController(),
        i = (d) => {
          Object.defineProperty(d, "signal", {
            enumerable: !0,
            get: () => ((this.#i = !0), n.signal),
          });
        },
        o = () => {
          const d = qx(this.options, t),
            f = { queryKey: this.queryKey, meta: this.meta };
          return (
            i(f),
            (this.#i = !1),
            this.options.persister ? this.options.persister(d, f, this) : d(f)
          );
        },
        l = {
          fetchOptions: t,
          options: this.options,
          queryKey: this.queryKey,
          state: this.state,
          fetchFn: o,
        };
      i(l),
        this.options.behavior?.onFetch(l, this),
        (this.#t = this.state),
        (this.state.fetchStatus === "idle" ||
          this.state.fetchMeta !== l.fetchOptions?.meta) &&
          this.#s({ type: "fetch", meta: l.fetchOptions?.meta });
      const u = (d) => {
        (Bd(d) && d.silent) || this.#s({ type: "error", error: d }),
          Bd(d) ||
            (this.#r.config.onError?.(d, this),
            this.#r.config.onSettled?.(this.state.data, d, this)),
          this.scheduleGc();
      };
      return (
        (this.#n = Zx({
          initialPromise: t?.initialPromise,
          fn: l.fetchFn,
          abort: n.abort.bind(n),
          onSuccess: (d) => {
            if (d === void 0) {
              u(new Error(`${this.queryHash} data is undefined`));
              return;
            }
            try {
              this.setData(d);
            } catch (f) {
              u(f);
              return;
            }
            this.#r.config.onSuccess?.(d, this),
              this.#r.config.onSettled?.(d, this.state.error, this),
              this.scheduleGc();
          },
          onError: u,
          onFail: (d, f) => {
            this.#s({ type: "failed", failureCount: d, error: f });
          },
          onPause: () => {
            this.#s({ type: "pause" });
          },
          onContinue: () => {
            this.#s({ type: "continue" });
          },
          retry: l.options.retry,
          retryDelay: l.options.retryDelay,
          networkMode: l.options.networkMode,
          canRun: () => !0,
        })),
        this.#n.start()
      );
    }
    #s(e) {
      const t = (n) => {
        switch (e.type) {
          case "failed":
            return {
              ...n,
              fetchFailureCount: e.failureCount,
              fetchFailureReason: e.error,
            };
          case "pause":
            return { ...n, fetchStatus: "paused" };
          case "continue":
            return { ...n, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...n,
              ...Yx(n.data, this.options),
              fetchMeta: e.meta ?? null,
            };
          case "success":
            return {
              ...n,
              data: e.data,
              dataUpdateCount: n.dataUpdateCount + 1,
              dataUpdatedAt: e.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: "success",
              ...(!e.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
          case "error":
            const i = e.error;
            return Bd(i) && i.revert && this.#t
              ? { ...this.#t, fetchStatus: "idle" }
              : {
                  ...n,
                  error: i,
                  errorUpdateCount: n.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: n.fetchFailureCount + 1,
                  fetchFailureReason: i,
                  fetchStatus: "idle",
                  status: "error",
                };
          case "invalidate":
            return { ...n, isInvalidated: !0 };
          case "setState":
            return { ...n, ...e.state };
        }
      };
      (this.state = t(this.state)),
        Ct.batch(() => {
          this.observers.forEach((n) => {
            n.onQueryUpdate();
          }),
            this.#r.notify({ query: this, type: "updated", action: e });
        });
    }
  };
function Yx(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Kx(t.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function VP(e) {
  const t =
      typeof e.initialData == "function" ? e.initialData() : e.initialData,
    n = t !== void 0,
    i = n
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? i ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var FP = class extends Li {
    constructor(e = {}) {
      super(), (this.config = e), (this.#e = new Map());
    }
    #e;
    build(e, t, n) {
      const i = t.queryKey,
        o = t.queryHash ?? sh(i, t);
      let l = this.get(o);
      return (
        l ||
          ((l = new LP({
            cache: this,
            queryKey: i,
            queryHash: o,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(i),
          })),
          this.add(l)),
        l
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e), this.notify({ type: "added", query: e }));
    }
    remove(e) {
      const t = this.#e.get(e.queryHash);
      t &&
        (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({ type: "removed", query: e }));
    }
    clear() {
      Ct.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      const t = { exact: !0, ...e };
      return this.getAll().find((n) => vy(t, n));
    }
    findAll(e = {}) {
      const t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((n) => vy(e, n)) : t;
    }
    notify(e) {
      Ct.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      Ct.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      Ct.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  zP = class extends Xx {
    #e;
    #t;
    #r;
    constructor(e) {
      super(),
        (this.mutationId = e.mutationId),
        (this.#t = e.mutationCache),
        (this.#e = []),
        (this.state = e.state || Jx()),
        this.setOptions(e.options),
        this.scheduleGc();
    }
    setOptions(e) {
      (this.options = e), this.updateGcTime(this.options.gcTime);
    }
    get meta() {
      return this.options.meta;
    }
    addObserver(e) {
      this.#e.includes(e) ||
        (this.#e.push(e),
        this.clearGcTimeout(),
        this.#t.notify({ type: "observerAdded", mutation: this, observer: e }));
    }
    removeObserver(e) {
      (this.#e = this.#e.filter((t) => t !== e)),
        this.scheduleGc(),
        this.#t.notify({
          type: "observerRemoved",
          mutation: this,
          observer: e,
        });
    }
    optionalRemove() {
      this.#e.length ||
        (this.state.status === "pending"
          ? this.scheduleGc()
          : this.#t.remove(this));
    }
    continue() {
      return this.#r?.continue() ?? this.execute(this.state.variables);
    }
    async execute(e) {
      this.#r = Zx({
        fn: () =>
          this.options.mutationFn
            ? this.options.mutationFn(e)
            : Promise.reject(new Error("No mutationFn found")),
        onFail: (i, o) => {
          this.#n({ type: "failed", failureCount: i, error: o });
        },
        onPause: () => {
          this.#n({ type: "pause" });
        },
        onContinue: () => {
          this.#n({ type: "continue" });
        },
        retry: this.options.retry ?? 0,
        retryDelay: this.options.retryDelay,
        networkMode: this.options.networkMode,
        canRun: () => this.#t.canRun(this),
      });
      const t = this.state.status === "pending",
        n = !this.#r.canStart();
      try {
        if (!t) {
          this.#n({ type: "pending", variables: e, isPaused: n }),
            await this.#t.config.onMutate?.(e, this);
          const o = await this.options.onMutate?.(e);
          o !== this.state.context &&
            this.#n({ type: "pending", context: o, variables: e, isPaused: n });
        }
        const i = await this.#r.start();
        return (
          await this.#t.config.onSuccess?.(i, e, this.state.context, this),
          await this.options.onSuccess?.(i, e, this.state.context),
          await this.#t.config.onSettled?.(
            i,
            null,
            this.state.variables,
            this.state.context,
            this
          ),
          await this.options.onSettled?.(i, null, e, this.state.context),
          this.#n({ type: "success", data: i }),
          i
        );
      } catch (i) {
        try {
          throw (
            (await this.#t.config.onError?.(i, e, this.state.context, this),
            await this.options.onError?.(i, e, this.state.context),
            await this.#t.config.onSettled?.(
              void 0,
              i,
              this.state.variables,
              this.state.context,
              this
            ),
            await this.options.onSettled?.(void 0, i, e, this.state.context),
            i)
          );
        } finally {
          this.#n({ type: "error", error: i });
        }
      } finally {
        this.#t.runNext(this);
      }
    }
    #n(e) {
      const t = (n) => {
        switch (e.type) {
          case "failed":
            return {
              ...n,
              failureCount: e.failureCount,
              failureReason: e.error,
            };
          case "pause":
            return { ...n, isPaused: !0 };
          case "continue":
            return { ...n, isPaused: !1 };
          case "pending":
            return {
              ...n,
              context: e.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: e.isPaused,
              status: "pending",
              variables: e.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...n,
              data: e.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...n,
              data: void 0,
              error: e.error,
              failureCount: n.failureCount + 1,
              failureReason: e.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      (this.state = t(this.state)),
        Ct.batch(() => {
          this.#e.forEach((n) => {
            n.onMutationUpdate(e);
          }),
            this.#t.notify({ mutation: this, type: "updated", action: e });
        });
    }
  };
function Jx() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var BP = class extends Li {
  constructor(e = {}) {
    super(), (this.config = e), (this.#e = new Map()), (this.#t = Date.now());
  }
  #e;
  #t;
  build(e, t, n) {
    const i = new zP({
      mutationCache: this,
      mutationId: ++this.#t,
      options: e.defaultMutationOptions(t),
      state: n,
    });
    return this.add(i), i;
  }
  add(e) {
    const t = Dl(e),
      n = this.#e.get(t) ?? [];
    n.push(e), this.#e.set(t, n), this.notify({ type: "added", mutation: e });
  }
  remove(e) {
    const t = Dl(e);
    if (this.#e.has(t)) {
      const n = this.#e.get(t)?.filter((i) => i !== e);
      n && (n.length === 0 ? this.#e.delete(t) : this.#e.set(t, n));
    }
    this.notify({ type: "removed", mutation: e });
  }
  canRun(e) {
    const t = this.#e.get(Dl(e))?.find((n) => n.state.status === "pending");
    return !t || t === e;
  }
  runNext(e) {
    return (
      this.#e
        .get(Dl(e))
        ?.find((n) => n !== e && n.state.isPaused)
        ?.continue() ?? Promise.resolve()
    );
  }
  clear() {
    Ct.batch(() => {
      this.getAll().forEach((e) => {
        this.remove(e);
      });
    });
  }
  getAll() {
    return [...this.#e.values()].flat();
  }
  find(e) {
    const t = { exact: !0, ...e };
    return this.getAll().find((n) => xy(t, n));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => xy(e, t));
  }
  notify(e) {
    Ct.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    const e = this.getAll().filter((t) => t.state.isPaused);
    return Ct.batch(() => Promise.all(e.map((t) => t.continue().catch(wn))));
  }
};
function Dl(e) {
  return e.options.scope?.id ?? String(e.mutationId);
}
function by(e) {
  return {
    onFetch: (t, n) => {
      const i = t.options,
        o = t.fetchOptions?.meta?.fetchMore?.direction,
        l = t.state.data?.pages || [],
        u = t.state.data?.pageParams || [];
      let d = { pages: [], pageParams: [] },
        f = 0;
      const p = async () => {
        let m = !1;
        const y = (k) => {
            Object.defineProperty(k, "signal", {
              enumerable: !0,
              get: () => (
                t.signal.aborted
                  ? (m = !0)
                  : t.signal.addEventListener("abort", () => {
                      m = !0;
                    }),
                t.signal
              ),
            });
          },
          v = qx(t.options, t.fetchOptions),
          C = async (k, b, P) => {
            if (m) return Promise.reject();
            if (b == null && k.pages.length) return Promise.resolve(k);
            const E = {
              queryKey: t.queryKey,
              pageParam: b,
              direction: P ? "backward" : "forward",
              meta: t.options.meta,
            };
            y(E);
            const _ = await v(E),
              { maxPages: O } = t.options,
              j = P ? DP : RP;
            return {
              pages: j(k.pages, _, O),
              pageParams: j(k.pageParams, b, O),
            };
          };
        if (o && l.length) {
          const k = o === "backward",
            b = k ? UP : Cy,
            P = { pages: l, pageParams: u },
            E = b(i, P);
          d = await C(P, E, k);
        } else {
          const k = e ?? l.length;
          do {
            const b = f === 0 ? u[0] ?? i.initialPageParam : Cy(i, d);
            if (f > 0 && b == null) break;
            (d = await C(d, b)), f++;
          } while (f < k);
        }
        return d;
      };
      t.options.persister
        ? (t.fetchFn = () =>
            t.options.persister?.(
              p,
              { queryKey: t.queryKey, meta: t.options.meta, signal: t.signal },
              n
            ))
        : (t.fetchFn = p);
    },
  };
}
function Cy(e, { pages: t, pageParams: n }) {
  const i = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[i], t, n[i], n) : void 0;
}
function UP(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
var $P = class {
    #e;
    #t;
    #r;
    #n;
    #o;
    #i;
    #s;
    #a;
    constructor(e = {}) {
      (this.#e = e.queryCache || new FP()),
        (this.#t = e.mutationCache || new BP()),
        (this.#r = e.defaultOptions || {}),
        (this.#n = new Map()),
        (this.#o = new Map()),
        (this.#i = 0);
    }
    mount() {
      this.#i++,
        this.#i === 1 &&
          ((this.#s = oh.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onFocus());
          })),
          (this.#a = Kl.subscribe(async (e) => {
            e && (await this.resumePausedMutations(), this.#e.onOnline());
          })));
    }
    unmount() {
      this.#i--,
        this.#i === 0 &&
          (this.#s?.(), (this.#s = void 0), this.#a?.(), (this.#a = void 0));
    }
    isFetching(e) {
      return this.#e.findAll({ ...e, fetchStatus: "fetching" }).length;
    }
    isMutating(e) {
      return this.#t.findAll({ ...e, status: "pending" }).length;
    }
    getQueryData(e) {
      const t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      const t = this.getQueryData(e.queryKey);
      if (t === void 0) return this.fetchQuery(e);
      {
        const n = this.defaultQueryOptions(e),
          i = this.#e.build(this, n);
        return (
          e.revalidateIfStale &&
            i.isStaleByTime(Si(n.staleTime, i)) &&
            this.prefetchQuery(n),
          Promise.resolve(t)
        );
      }
    }
    getQueriesData(e) {
      return this.#e.findAll(e).map(({ queryKey: t, state: n }) => {
        const i = n.data;
        return [t, i];
      });
    }
    setQueryData(e, t, n) {
      const i = this.defaultQueryOptions({ queryKey: e }),
        l = this.#e.get(i.queryHash)?.state.data,
        u = AP(t, l);
      if (u !== void 0)
        return this.#e.build(this, i).setData(u, { ...n, manual: !0 });
    }
    setQueriesData(e, t, n) {
      return Ct.batch(() =>
        this.#e
          .findAll(e)
          .map(({ queryKey: i }) => [i, this.setQueryData(i, t, n)])
      );
    }
    getQueryState(e) {
      const t = this.defaultQueryOptions({ queryKey: e });
      return this.#e.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      const t = this.#e;
      Ct.batch(() => {
        t.findAll(e).forEach((n) => {
          t.remove(n);
        });
      });
    }
    resetQueries(e, t) {
      const n = this.#e,
        i = { type: "active", ...e };
      return Ct.batch(
        () => (
          n.findAll(e).forEach((o) => {
            o.reset();
          }),
          this.refetchQueries(i, t)
        )
      );
    }
    cancelQueries(e = {}, t = {}) {
      const n = { revert: !0, ...t },
        i = Ct.batch(() => this.#e.findAll(e).map((o) => o.cancel(n)));
      return Promise.all(i).then(wn).catch(wn);
    }
    invalidateQueries(e = {}, t = {}) {
      return Ct.batch(() => {
        if (
          (this.#e.findAll(e).forEach((i) => {
            i.invalidate();
          }),
          e.refetchType === "none")
        )
          return Promise.resolve();
        const n = { ...e, type: e.refetchType ?? e.type ?? "active" };
        return this.refetchQueries(n, t);
      });
    }
    refetchQueries(e = {}, t) {
      const n = { ...t, cancelRefetch: t?.cancelRefetch ?? !0 },
        i = Ct.batch(() =>
          this.#e
            .findAll(e)
            .filter((o) => !o.isDisabled())
            .map((o) => {
              let l = o.fetch(void 0, n);
              return (
                n.throwOnError || (l = l.catch(wn)),
                o.state.fetchStatus === "paused" ? Promise.resolve() : l
              );
            })
        );
      return Promise.all(i).then(wn);
    }
    fetchQuery(e) {
      const t = this.defaultQueryOptions(e);
      t.retry === void 0 && (t.retry = !1);
      const n = this.#e.build(this, t);
      return n.isStaleByTime(Si(t.staleTime, n))
        ? n.fetch(t)
        : Promise.resolve(n.state.data);
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(wn).catch(wn);
    }
    fetchInfiniteQuery(e) {
      return (e.behavior = by(e.pages)), this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(wn).catch(wn);
    }
    ensureInfiniteQueryData(e) {
      return (e.behavior = by(e.pages)), this.ensureQueryData(e);
    }
    resumePausedMutations() {
      return Kl.isOnline()
        ? this.#t.resumePausedMutations()
        : Promise.resolve();
    }
    getQueryCache() {
      return this.#e;
    }
    getMutationCache() {
      return this.#t;
    }
    getDefaultOptions() {
      return this.#r;
    }
    setDefaultOptions(e) {
      this.#r = e;
    }
    setQueryDefaults(e, t) {
      this.#n.set(Es(e), { queryKey: e, defaultOptions: t });
    }
    getQueryDefaults(e) {
      const t = [...this.#n.values()];
      let n = {};
      return (
        t.forEach((i) => {
          Ho(e, i.queryKey) && (n = { ...n, ...i.defaultOptions });
        }),
        n
      );
    }
    setMutationDefaults(e, t) {
      this.#o.set(Es(e), { mutationKey: e, defaultOptions: t });
    }
    getMutationDefaults(e) {
      const t = [...this.#o.values()];
      let n = {};
      return (
        t.forEach((i) => {
          Ho(e, i.mutationKey) && (n = { ...n, ...i.defaultOptions });
        }),
        n
      );
    }
    defaultQueryOptions(e) {
      if (e._defaulted) return e;
      const t = {
        ...this.#r.queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: !0,
      };
      return (
        t.queryHash || (t.queryHash = sh(t.queryKey, t)),
        t.refetchOnReconnect === void 0 &&
          (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.enabled !== !0 && t.queryFn === ih && (t.enabled = !1),
        t
      );
    }
    defaultMutationOptions(e) {
      return e?._defaulted
        ? e
        : {
            ...this.#r.mutations,
            ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      this.#e.clear(), this.#t.clear();
    }
  },
  WP = class extends Li {
    constructor(e, t) {
      super(),
        (this.options = t),
        (this.#e = e),
        (this.#a = null),
        (this.#s = gf()),
        this.options.experimental_prefetchInRender ||
          this.#s.reject(
            new Error(
              "experimental_prefetchInRender feature flag is not enabled"
            )
          ),
        this.bindMethods(),
        this.setOptions(t);
    }
    #e;
    #t = void 0;
    #r = void 0;
    #n = void 0;
    #o;
    #i;
    #s;
    #a;
    #m;
    #f;
    #h;
    #u;
    #c;
    #l;
    #p = new Set();
    bindMethods() {
      this.refetch = this.refetch.bind(this);
    }
    onSubscribe() {
      this.listeners.size === 1 &&
        (this.#t.addObserver(this),
        Py(this.#t, this.options) ? this.#d() : this.updateResult(),
        this.#x());
    }
    onUnsubscribe() {
      this.hasListeners() || this.destroy();
    }
    shouldFetchOnReconnect() {
      return yf(this.#t, this.options, this.options.refetchOnReconnect);
    }
    shouldFetchOnWindowFocus() {
      return yf(this.#t, this.options, this.options.refetchOnWindowFocus);
    }
    destroy() {
      (this.listeners = new Set()),
        this.#w(),
        this.#S(),
        this.#t.removeObserver(this);
    }
    setOptions(e, t) {
      const n = this.options,
        i = this.#t;
      if (
        ((this.options = this.#e.defaultQueryOptions(e)),
        this.options.enabled !== void 0 &&
          typeof this.options.enabled != "boolean" &&
          typeof this.options.enabled != "function" &&
          typeof On(this.options.enabled, this.#t) != "boolean")
      )
        throw new Error(
          "Expected enabled to be a boolean or a callback that returns a boolean"
        );
      this.#b(),
        this.#t.setOptions(this.options),
        n._defaulted &&
          !ql(this.options, n) &&
          this.#e
            .getQueryCache()
            .notify({
              type: "observerOptionsUpdated",
              query: this.#t,
              observer: this,
            });
      const o = this.hasListeners();
      o && Ty(this.#t, i, this.options, n) && this.#d(),
        this.updateResult(t),
        o &&
          (this.#t !== i ||
            On(this.options.enabled, this.#t) !== On(n.enabled, this.#t) ||
            Si(this.options.staleTime, this.#t) !== Si(n.staleTime, this.#t)) &&
          this.#g();
      const l = this.#y();
      o &&
        (this.#t !== i ||
          On(this.options.enabled, this.#t) !== On(n.enabled, this.#t) ||
          l !== this.#l) &&
        this.#v(l);
    }
    getOptimisticResult(e) {
      const t = this.#e.getQueryCache().build(this.#e, e),
        n = this.createResult(t, e);
      return (
        QP(this, n) &&
          ((this.#n = n), (this.#i = this.options), (this.#o = this.#t.state)),
        n
      );
    }
    getCurrentResult() {
      return this.#n;
    }
    trackResult(e, t) {
      const n = {};
      return (
        Object.keys(e).forEach((i) => {
          Object.defineProperty(n, i, {
            configurable: !1,
            enumerable: !0,
            get: () => (this.trackProp(i), t?.(i), e[i]),
          });
        }),
        n
      );
    }
    trackProp(e) {
      this.#p.add(e);
    }
    getCurrentQuery() {
      return this.#t;
    }
    refetch({ ...e } = {}) {
      return this.fetch({ ...e });
    }
    fetchOptimistic(e) {
      const t = this.#e.defaultQueryOptions(e),
        n = this.#e.getQueryCache().build(this.#e, t);
      return n.fetch().then(() => this.createResult(n, t));
    }
    fetch(e) {
      return this.#d({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
        () => (this.updateResult(), this.#n)
      );
    }
    #d(e) {
      this.#b();
      let t = this.#t.fetch(this.options, e);
      return e?.throwOnError || (t = t.catch(wn)), t;
    }
    #g() {
      this.#w();
      const e = Si(this.options.staleTime, this.#t);
      if (ks || this.#n.isStale || !hf(e)) return;
      const n = Hx(this.#n.dataUpdatedAt, e) + 1;
      this.#u = setTimeout(() => {
        this.#n.isStale || this.updateResult();
      }, n);
    }
    #y() {
      return (
        (typeof this.options.refetchInterval == "function"
          ? this.options.refetchInterval(this.#t)
          : this.options.refetchInterval) ?? !1
      );
    }
    #v(e) {
      this.#S(),
        (this.#l = e),
        !(
          ks ||
          On(this.options.enabled, this.#t) === !1 ||
          !hf(this.#l) ||
          this.#l === 0
        ) &&
          (this.#c = setInterval(() => {
            (this.options.refetchIntervalInBackground || oh.isFocused()) &&
              this.#d();
          }, this.#l));
    }
    #x() {
      this.#g(), this.#v(this.#y());
    }
    #w() {
      this.#u && (clearTimeout(this.#u), (this.#u = void 0));
    }
    #S() {
      this.#c && (clearInterval(this.#c), (this.#c = void 0));
    }
    createResult(e, t) {
      const n = this.#t,
        i = this.options,
        o = this.#n,
        l = this.#o,
        u = this.#i,
        f = e !== n ? e.state : this.#r,
        { state: p } = e;
      let m = { ...p },
        y = !1,
        v;
      if (t._optimisticResults) {
        const U = this.hasListeners(),
          X = !U && Py(e, t),
          ce = U && Ty(e, n, t, i);
        (X || ce) && (m = { ...m, ...Yx(p.data, e.options) }),
          t._optimisticResults === "isRestoring" && (m.fetchStatus = "idle");
      }
      let { error: C, errorUpdatedAt: k, status: b } = m;
      if (t.select && m.data !== void 0)
        if (o && m.data === l?.data && t.select === this.#m) v = this.#f;
        else
          try {
            (this.#m = t.select),
              (v = t.select(m.data)),
              (v = mf(o?.data, v, t)),
              (this.#f = v),
              (this.#a = null);
          } catch (U) {
            this.#a = U;
          }
      else v = m.data;
      if (t.placeholderData !== void 0 && v === void 0 && b === "pending") {
        let U;
        if (o?.isPlaceholderData && t.placeholderData === u?.placeholderData)
          U = o.data;
        else if (
          ((U =
            typeof t.placeholderData == "function"
              ? t.placeholderData(this.#h?.state.data, this.#h)
              : t.placeholderData),
          t.select && U !== void 0)
        )
          try {
            (U = t.select(U)), (this.#a = null);
          } catch (X) {
            this.#a = X;
          }
        U !== void 0 && ((b = "success"), (v = mf(o?.data, U, t)), (y = !0));
      }
      this.#a &&
        ((C = this.#a), (v = this.#f), (k = Date.now()), (b = "error"));
      const P = m.fetchStatus === "fetching",
        E = b === "pending",
        _ = b === "error",
        O = E && P,
        j = v !== void 0,
        W = {
          status: b,
          fetchStatus: m.fetchStatus,
          isPending: E,
          isSuccess: b === "success",
          isError: _,
          isInitialLoading: O,
          isLoading: O,
          data: v,
          dataUpdatedAt: m.dataUpdatedAt,
          error: C,
          errorUpdatedAt: k,
          failureCount: m.fetchFailureCount,
          failureReason: m.fetchFailureReason,
          errorUpdateCount: m.errorUpdateCount,
          isFetched: m.dataUpdateCount > 0 || m.errorUpdateCount > 0,
          isFetchedAfterMount:
            m.dataUpdateCount > f.dataUpdateCount ||
            m.errorUpdateCount > f.errorUpdateCount,
          isFetching: P,
          isRefetching: P && !E,
          isLoadingError: _ && !j,
          isPaused: m.fetchStatus === "paused",
          isPlaceholderData: y,
          isRefetchError: _ && j,
          isStale: ah(e, t),
          refetch: this.refetch,
          promise: this.#s,
        };
      if (this.options.experimental_prefetchInRender) {
        const U = (he) => {
            W.status === "error"
              ? he.reject(W.error)
              : W.data !== void 0 && he.resolve(W.data);
          },
          X = () => {
            const he = (this.#s = W.promise = gf());
            U(he);
          },
          ce = this.#s;
        switch (ce.status) {
          case "pending":
            e.queryHash === n.queryHash && U(ce);
            break;
          case "fulfilled":
            (W.status === "error" || W.data !== ce.value) && X();
            break;
          case "rejected":
            (W.status !== "error" || W.error !== ce.reason) && X();
            break;
        }
      }
      return W;
    }
    updateResult(e) {
      const t = this.#n,
        n = this.createResult(this.#t, this.options);
      if (
        ((this.#o = this.#t.state),
        (this.#i = this.options),
        this.#o.data !== void 0 && (this.#h = this.#t),
        ql(n, t))
      )
        return;
      this.#n = n;
      const i = {},
        o = () => {
          if (!t) return !0;
          const { notifyOnChangeProps: l } = this.options,
            u = typeof l == "function" ? l() : l;
          if (u === "all" || (!u && !this.#p.size)) return !0;
          const d = new Set(u ?? this.#p);
          return (
            this.options.throwOnError && d.add("error"),
            Object.keys(this.#n).some((f) => {
              const p = f;
              return this.#n[p] !== t[p] && d.has(p);
            })
          );
        };
      e?.listeners !== !1 && o() && (i.listeners = !0), this.#C({ ...i, ...e });
    }
    #b() {
      const e = this.#e.getQueryCache().build(this.#e, this.options);
      if (e === this.#t) return;
      const t = this.#t;
      (this.#t = e),
        (this.#r = e.state),
        this.hasListeners() && (t?.removeObserver(this), e.addObserver(this));
    }
    onQueryUpdate() {
      this.updateResult(), this.hasListeners() && this.#x();
    }
    #C(e) {
      Ct.batch(() => {
        e.listeners &&
          this.listeners.forEach((t) => {
            t(this.#n);
          }),
          this.#e
            .getQueryCache()
            .notify({ query: this.#t, type: "observerResultsUpdated" });
      });
    }
  };
function HP(e, t) {
  return (
    On(t.enabled, e) !== !1 &&
    e.state.data === void 0 &&
    !(e.state.status === "error" && t.retryOnMount === !1)
  );
}
function Py(e, t) {
  return HP(e, t) || (e.state.data !== void 0 && yf(e, t, t.refetchOnMount));
}
function yf(e, t, n) {
  if (On(t.enabled, e) !== !1) {
    const i = typeof n == "function" ? n(e) : n;
    return i === "always" || (i !== !1 && ah(e, t));
  }
  return !1;
}
function Ty(e, t, n, i) {
  return (
    (e !== t || On(i.enabled, e) === !1) &&
    (!n.suspense || e.state.status !== "error") &&
    ah(e, n)
  );
}
function ah(e, t) {
  return On(t.enabled, e) !== !1 && e.isStaleByTime(Si(t.staleTime, e));
}
function QP(e, t) {
  return !ql(e.getCurrentResult(), t);
}
var qP = class extends Li {
    #e;
    #t = void 0;
    #r;
    #n;
    constructor(t, n) {
      super(), (this.#e = t), this.setOptions(n), this.bindMethods(), this.#o();
    }
    bindMethods() {
      (this.mutate = this.mutate.bind(this)),
        (this.reset = this.reset.bind(this));
    }
    setOptions(t) {
      const n = this.options;
      (this.options = this.#e.defaultMutationOptions(t)),
        ql(this.options, n) ||
          this.#e
            .getMutationCache()
            .notify({
              type: "observerOptionsUpdated",
              mutation: this.#r,
              observer: this,
            }),
        n?.mutationKey &&
        this.options.mutationKey &&
        Es(n.mutationKey) !== Es(this.options.mutationKey)
          ? this.reset()
          : this.#r?.state.status === "pending" &&
            this.#r.setOptions(this.options);
    }
    onUnsubscribe() {
      this.hasListeners() || this.#r?.removeObserver(this);
    }
    onMutationUpdate(t) {
      this.#o(), this.#i(t);
    }
    getCurrentResult() {
      return this.#t;
    }
    reset() {
      this.#r?.removeObserver(this), (this.#r = void 0), this.#o(), this.#i();
    }
    mutate(t, n) {
      return (
        (this.#n = n),
        this.#r?.removeObserver(this),
        (this.#r = this.#e.getMutationCache().build(this.#e, this.options)),
        this.#r.addObserver(this),
        this.#r.execute(t)
      );
    }
    #o() {
      const t = this.#r?.state ?? Jx();
      this.#t = {
        ...t,
        isPending: t.status === "pending",
        isSuccess: t.status === "success",
        isError: t.status === "error",
        isIdle: t.status === "idle",
        mutate: this.mutate,
        reset: this.reset,
      };
    }
    #i(t) {
      Ct.batch(() => {
        if (this.#n && this.hasListeners()) {
          const n = this.#t.variables,
            i = this.#t.context;
          t?.type === "success"
            ? (this.#n.onSuccess?.(t.data, n, i),
              this.#n.onSettled?.(t.data, null, n, i))
            : t?.type === "error" &&
              (this.#n.onError?.(t.error, n, i),
              this.#n.onSettled?.(void 0, t.error, n, i));
        }
        this.listeners.forEach((n) => {
          n(this.#t);
        });
      });
    }
  },
  e0 = S.createContext(void 0),
  lh = (e) => {
    const t = S.useContext(e0);
    if (!t)
      throw new Error("No QueryClient set, use QueryClientProvider to set one");
    return t;
  },
  KP = ({ client: e, children: t }) => (
    S.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e]
    ),
    w.jsx(e0.Provider, { value: e, children: t })
  ),
  t0 = S.createContext(!1),
  GP = () => S.useContext(t0);
t0.Provider;
function ZP() {
  let e = !1;
  return {
    clearReset: () => {
      e = !1;
    },
    reset: () => {
      e = !0;
    },
    isReset: () => e,
  };
}
var XP = S.createContext(ZP()),
  YP = () => S.useContext(XP);
function n0(e, t) {
  return typeof e == "function" ? e(...t) : !!e;
}
function vf() {}
var JP = (e, t) => {
    (e.suspense || e.throwOnError || e.experimental_prefetchInRender) &&
      (t.isReset() || (e.retryOnMount = !1));
  },
  eT = (e) => {
    S.useEffect(() => {
      e.clearReset();
    }, [e]);
  },
  tT = ({ result: e, errorResetBoundary: t, throwOnError: n, query: i }) =>
    e.isError && !t.isReset() && !e.isFetching && i && n0(n, [e.error, i]),
  nT = (e) => {
    e.suspense &&
      (e.staleTime === void 0 && (e.staleTime = 1e3),
      typeof e.gcTime == "number" && (e.gcTime = Math.max(e.gcTime, 1e3)));
  },
  rT = (e, t) => e.isLoading && e.isFetching && !t,
  sT = (e, t) => e?.suspense && t.isPending,
  _y = (e, t, n) =>
    t.fetchOptimistic(e).catch(() => {
      n.clearReset();
    });
function iT(e, t, n) {
  const i = lh(),
    o = GP(),
    l = YP(),
    u = i.defaultQueryOptions(e);
  i.getDefaultOptions().queries?._experimental_beforeQuery?.(u),
    (u._optimisticResults = o ? "isRestoring" : "optimistic"),
    nT(u),
    JP(u, l),
    eT(l);
  const d = !i.getQueryCache().get(u.queryHash),
    [f] = S.useState(() => new t(i, u)),
    p = f.getOptimisticResult(u);
  if (
    (S.useSyncExternalStore(
      S.useCallback(
        (m) => {
          const y = o ? vf : f.subscribe(Ct.batchCalls(m));
          return f.updateResult(), y;
        },
        [f, o]
      ),
      () => f.getCurrentResult(),
      () => f.getCurrentResult()
    ),
    S.useEffect(() => {
      f.setOptions(u, { listeners: !1 });
    }, [u, f]),
    sT(u, p))
  )
    throw _y(u, f, l);
  if (
    tT({
      result: p,
      errorResetBoundary: l,
      throwOnError: u.throwOnError,
      query: i.getQueryCache().get(u.queryHash),
    })
  )
    throw p.error;
  return (
    i.getDefaultOptions().queries?._experimental_afterQuery?.(u, p),
    u.experimental_prefetchInRender &&
      !ks &&
      rT(p, o) &&
      (d ? _y(u, f, l) : i.getQueryCache().get(u.queryHash)?.promise)
        ?.catch(vf)
        .finally(() => {
          f.updateResult();
        }),
    u.notifyOnChangeProps ? p : f.trackResult(p)
  );
}
function oT(e, t) {
  return iT(e, WP);
}
function r0(e, t) {
  const n = lh(),
    [i] = S.useState(() => new qP(n, e));
  S.useEffect(() => {
    i.setOptions(e);
  }, [i, e]);
  const o = S.useSyncExternalStore(
      S.useCallback((u) => i.subscribe(Ct.batchCalls(u)), [i]),
      () => i.getCurrentResult(),
      () => i.getCurrentResult()
    ),
    l = S.useCallback(
      (u, d) => {
        i.mutate(u, d).catch(vf);
      },
      [i]
    );
  if (o.error && n0(i.options.throwOnError, [o.error])) throw o.error;
  return { ...o, mutate: l, mutateAsync: o.mutate };
}
async function s0(e) {
  if (!e.ok) {
    const t = (await e.text()) || e.statusText;
    throw new Error(`${e.status}: ${t}`);
  }
}
async function i0(e, t, n) {
  const i = await fetch(t, {
    method: e,
    headers: n ? { "Content-Type": "application/json" } : {},
    body: n ? JSON.stringify(n) : void 0,
    credentials: "include",
  });
  return await s0(i), i;
}
const aT =
    ({ on401: e }) =>
    async ({ queryKey: t }) => {
      const n = await fetch(t.join("/"), { credentials: "include" });
      return await s0(n), await n.json();
    },
  lT = new $P({
    defaultOptions: {
      queries: {
        queryFn: aT({ on401: "throw" }),
        refetchInterval: !1,
        refetchOnWindowFocus: !1,
        staleTime: 1 / 0,
        retry: !1,
      },
      mutations: { retry: !1 },
    },
  }),
  uT = 1,
  cT = 1e6;
let Ud = 0;
function dT() {
  return (Ud = (Ud + 1) % Number.MAX_SAFE_INTEGER), Ud.toString();
}
const $d = new Map(),
  ky = (e) => {
    if ($d.has(e)) return;
    const t = setTimeout(() => {
      $d.delete(e), Lo({ type: "REMOVE_TOAST", toastId: e });
    }, cT);
    $d.set(e, t);
  },
  fT = (e, t) => {
    switch (t.type) {
      case "ADD_TOAST":
        return { ...e, toasts: [t.toast, ...e.toasts].slice(0, uT) };
      case "UPDATE_TOAST":
        return {
          ...e,
          toasts: e.toasts.map((n) =>
            n.id === t.toast.id ? { ...n, ...t.toast } : n
          ),
        };
      case "DISMISS_TOAST": {
        const { toastId: n } = t;
        return (
          n
            ? ky(n)
            : e.toasts.forEach((i) => {
                ky(i.id);
              }),
          {
            ...e,
            toasts: e.toasts.map((i) =>
              i.id === n || n === void 0 ? { ...i, open: !1 } : i
            ),
          }
        );
      }
      case "REMOVE_TOAST":
        return t.toastId === void 0
          ? { ...e, toasts: [] }
          : { ...e, toasts: e.toasts.filter((n) => n.id !== t.toastId) };
    }
  },
  Fl = [];
let zl = { toasts: [] };
function Lo(e) {
  (zl = fT(zl, e)),
    Fl.forEach((t) => {
      t(zl);
    });
}
function hT({ ...e }) {
  const t = dT(),
    n = (o) => Lo({ type: "UPDATE_TOAST", toast: { ...o, id: t } }),
    i = () => Lo({ type: "DISMISS_TOAST", toastId: t });
  return (
    Lo({
      type: "ADD_TOAST",
      toast: {
        ...e,
        id: t,
        open: !0,
        onOpenChange: (o) => {
          o || i();
        },
      },
    }),
    { id: t, dismiss: i, update: n }
  );
}
function Pu() {
  const [e, t] = S.useState(zl);
  return (
    S.useEffect(
      () => (
        Fl.push(t),
        () => {
          const n = Fl.indexOf(t);
          n > -1 && Fl.splice(n, 1);
        }
      ),
      [e]
    ),
    {
      ...e,
      toast: hT,
      dismiss: (n) => Lo({ type: "DISMISS_TOAST", toastId: n }),
    }
  );
}
var Tu = jx();
const pT = Mx(Tu);
function yt(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function (o) {
    if ((e?.(o), n === !1 || !o.defaultPrevented)) return t?.(o);
  };
}
function Ey(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
function o0(...e) {
  return (t) => {
    let n = !1;
    const i = e.map((o) => {
      const l = Ey(o, t);
      return !n && typeof l == "function" && (n = !0), l;
    });
    if (n)
      return () => {
        for (let o = 0; o < i.length; o++) {
          const l = i[o];
          typeof l == "function" ? l() : Ey(e[o], null);
        }
      };
  };
}
function Sn(...e) {
  return S.useCallback(o0(...e), e);
}
function da(e, t = []) {
  let n = [];
  function i(l, u) {
    const d = S.createContext(u),
      f = n.length;
    n = [...n, u];
    const p = (y) => {
      const { scope: v, children: C, ...k } = y,
        b = v?.[e]?.[f] || d,
        P = S.useMemo(() => k, Object.values(k));
      return w.jsx(b.Provider, { value: P, children: C });
    };
    p.displayName = l + "Provider";
    function m(y, v) {
      const C = v?.[e]?.[f] || d,
        k = S.useContext(C);
      if (k) return k;
      if (u !== void 0) return u;
      throw new Error(`\`${y}\` must be used within \`${l}\``);
    }
    return [p, m];
  }
  const o = () => {
    const l = n.map((u) => S.createContext(u));
    return function (d) {
      const f = d?.[e] || l;
      return S.useMemo(() => ({ [`__scope${e}`]: { ...d, [e]: f } }), [d, f]);
    };
  };
  return (o.scopeName = e), [i, mT(o, ...t)];
}
function mT(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const i = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (l) {
      const u = i.reduce((d, { useScope: f, scopeName: p }) => {
        const y = f(l)[`__scope${p}`];
        return { ...d, ...y };
      }, {});
      return S.useMemo(() => ({ [`__scope${t.scopeName}`]: u }), [u]);
    };
  };
  return (n.scopeName = t.scopeName), n;
}
function Gl(e) {
  const t = gT(e),
    n = S.forwardRef((i, o) => {
      const { children: l, ...u } = i,
        d = S.Children.toArray(l),
        f = d.find(vT);
      if (f) {
        const p = f.props.children,
          m = d.map((y) =>
            y === f
              ? S.Children.count(p) > 1
                ? S.Children.only(null)
                : S.isValidElement(p)
                ? p.props.children
                : null
              : y
          );
        return w.jsx(t, {
          ...u,
          ref: o,
          children: S.isValidElement(p) ? S.cloneElement(p, void 0, m) : null,
        });
      }
      return w.jsx(t, { ...u, ref: o, children: l });
    });
  return (n.displayName = `${e}.Slot`), n;
}
var a0 = Gl("Slot");
function gT(e) {
  const t = S.forwardRef((n, i) => {
    const { children: o, ...l } = n;
    if (S.isValidElement(o)) {
      const u = wT(o),
        d = xT(l, o.props);
      return (
        o.type !== S.Fragment && (d.ref = i ? o0(i, u) : u),
        S.cloneElement(o, d)
      );
    }
    return S.Children.count(o) > 1 ? S.Children.only(null) : null;
  });
  return (t.displayName = `${e}.SlotClone`), t;
}
var l0 = Symbol("radix.slottable");
function yT(e) {
  const t = ({ children: n }) => w.jsx(w.Fragment, { children: n });
  return (t.displayName = `${e}.Slottable`), (t.__radixId = l0), t;
}
function vT(e) {
  return (
    S.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === l0
  );
}
function xT(e, t) {
  const n = { ...t };
  for (const i in t) {
    const o = e[i],
      l = t[i];
    /^on[A-Z]/.test(i)
      ? o && l
        ? (n[i] = (...d) => {
            l(...d), o(...d);
          })
        : o && (n[i] = o)
      : i === "style"
      ? (n[i] = { ...o, ...l })
      : i === "className" && (n[i] = [o, l].filter(Boolean).join(" "));
  }
  return { ...e, ...n };
}
function wT(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, "ref")?.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function ST(e) {
  const t = e + "CollectionProvider",
    [n, i] = da(t),
    [o, l] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    u = (b) => {
      const { scope: P, children: E } = b,
        _ = ke.useRef(null),
        O = ke.useRef(new Map()).current;
      return w.jsx(o, { scope: P, itemMap: O, collectionRef: _, children: E });
    };
  u.displayName = t;
  const d = e + "CollectionSlot",
    f = Gl(d),
    p = ke.forwardRef((b, P) => {
      const { scope: E, children: _ } = b,
        O = l(d, E),
        j = Sn(P, O.collectionRef);
      return w.jsx(f, { ref: j, children: _ });
    });
  p.displayName = d;
  const m = e + "CollectionItemSlot",
    y = "data-radix-collection-item",
    v = Gl(m),
    C = ke.forwardRef((b, P) => {
      const { scope: E, children: _, ...O } = b,
        j = ke.useRef(null),
        L = Sn(P, j),
        W = l(m, E);
      return (
        ke.useEffect(
          () => (
            W.itemMap.set(j, { ref: j, ...O }),
            () => {
              W.itemMap.delete(j);
            }
          )
        ),
        w.jsx(v, { [y]: "", ref: L, children: _ })
      );
    });
  C.displayName = m;
  function k(b) {
    const P = l(e + "CollectionConsumer", b);
    return ke.useCallback(() => {
      const _ = P.collectionRef.current;
      if (!_) return [];
      const O = Array.from(_.querySelectorAll(`[${y}]`));
      return Array.from(P.itemMap.values()).sort(
        (W, U) => O.indexOf(W.ref.current) - O.indexOf(U.ref.current)
      );
    }, [P.collectionRef, P.itemMap]);
  }
  return [{ Provider: u, Slot: p, ItemSlot: C }, k, i];
}
var bT = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "span",
    "svg",
    "ul",
  ],
  jt = bT.reduce((e, t) => {
    const n = Gl(`Primitive.${t}`),
      i = S.forwardRef((o, l) => {
        const { asChild: u, ...d } = o,
          f = u ? n : t;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          w.jsx(f, { ...d, ref: l })
        );
      });
    return (i.displayName = `Primitive.${t}`), { ...e, [t]: i };
  }, {});
function u0(e, t) {
  e && Tu.flushSync(() => e.dispatchEvent(t));
}
function Yn(e) {
  const t = S.useRef(e);
  return (
    S.useEffect(() => {
      t.current = e;
    }),
    S.useMemo(
      () =>
        (...n) =>
          t.current?.(...n),
      []
    )
  );
}
function CT(e, t = globalThis?.document) {
  const n = Yn(e);
  S.useEffect(() => {
    const i = (o) => {
      o.key === "Escape" && n(o);
    };
    return (
      t.addEventListener("keydown", i, { capture: !0 }),
      () => t.removeEventListener("keydown", i, { capture: !0 })
    );
  }, [n, t]);
}
var PT = "DismissableLayer",
  xf = "dismissableLayer.update",
  TT = "dismissableLayer.pointerDownOutside",
  _T = "dismissableLayer.focusOutside",
  Ay,
  c0 = S.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  uh = S.forwardRef((e, t) => {
    const {
        disableOutsidePointerEvents: n = !1,
        onEscapeKeyDown: i,
        onPointerDownOutside: o,
        onFocusOutside: l,
        onInteractOutside: u,
        onDismiss: d,
        ...f
      } = e,
      p = S.useContext(c0),
      [m, y] = S.useState(null),
      v = m?.ownerDocument ?? globalThis?.document,
      [, C] = S.useState({}),
      k = Sn(t, (U) => y(U)),
      b = Array.from(p.layers),
      [P] = [...p.layersWithOutsidePointerEventsDisabled].slice(-1),
      E = b.indexOf(P),
      _ = m ? b.indexOf(m) : -1,
      O = p.layersWithOutsidePointerEventsDisabled.size > 0,
      j = _ >= E,
      L = ET((U) => {
        const X = U.target,
          ce = [...p.branches].some((he) => he.contains(X));
        !j || ce || (o?.(U), u?.(U), U.defaultPrevented || d?.());
      }, v),
      W = AT((U) => {
        const X = U.target;
        [...p.branches].some((he) => he.contains(X)) ||
          (l?.(U), u?.(U), U.defaultPrevented || d?.());
      }, v);
    return (
      CT((U) => {
        _ === p.layers.size - 1 &&
          (i?.(U), !U.defaultPrevented && d && (U.preventDefault(), d()));
      }, v),
      S.useEffect(() => {
        if (m)
          return (
            n &&
              (p.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((Ay = v.body.style.pointerEvents),
                (v.body.style.pointerEvents = "none")),
              p.layersWithOutsidePointerEventsDisabled.add(m)),
            p.layers.add(m),
            Ny(),
            () => {
              n &&
                p.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (v.body.style.pointerEvents = Ay);
            }
          );
      }, [m, v, n, p]),
      S.useEffect(
        () => () => {
          m &&
            (p.layers.delete(m),
            p.layersWithOutsidePointerEventsDisabled.delete(m),
            Ny());
        },
        [m, p]
      ),
      S.useEffect(() => {
        const U = () => C({});
        return (
          document.addEventListener(xf, U),
          () => document.removeEventListener(xf, U)
        );
      }, []),
      w.jsx(jt.div, {
        ...f,
        ref: k,
        style: {
          pointerEvents: O ? (j ? "auto" : "none") : void 0,
          ...e.style,
        },
        onFocusCapture: yt(e.onFocusCapture, W.onFocusCapture),
        onBlurCapture: yt(e.onBlurCapture, W.onBlurCapture),
        onPointerDownCapture: yt(
          e.onPointerDownCapture,
          L.onPointerDownCapture
        ),
      })
    );
  });
uh.displayName = PT;
var kT = "DismissableLayerBranch",
  d0 = S.forwardRef((e, t) => {
    const n = S.useContext(c0),
      i = S.useRef(null),
      o = Sn(t, i);
    return (
      S.useEffect(() => {
        const l = i.current;
        if (l)
          return (
            n.branches.add(l),
            () => {
              n.branches.delete(l);
            }
          );
      }, [n.branches]),
      w.jsx(jt.div, { ...e, ref: o })
    );
  });
d0.displayName = kT;
function ET(e, t = globalThis?.document) {
  const n = Yn(e),
    i = S.useRef(!1),
    o = S.useRef(() => {});
  return (
    S.useEffect(() => {
      const l = (d) => {
          if (d.target && !i.current) {
            let f = function () {
              f0(TT, n, p, { discrete: !0 });
            };
            const p = { originalEvent: d };
            d.pointerType === "touch"
              ? (t.removeEventListener("click", o.current),
                (o.current = f),
                t.addEventListener("click", o.current, { once: !0 }))
              : f();
          } else t.removeEventListener("click", o.current);
          i.current = !1;
        },
        u = window.setTimeout(() => {
          t.addEventListener("pointerdown", l);
        }, 0);
      return () => {
        window.clearTimeout(u),
          t.removeEventListener("pointerdown", l),
          t.removeEventListener("click", o.current);
      };
    }, [t, n]),
    { onPointerDownCapture: () => (i.current = !0) }
  );
}
function AT(e, t = globalThis?.document) {
  const n = Yn(e),
    i = S.useRef(!1);
  return (
    S.useEffect(() => {
      const o = (l) => {
        l.target &&
          !i.current &&
          f0(_T, n, { originalEvent: l }, { discrete: !1 });
      };
      return (
        t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
      );
    }, [t, n]),
    {
      onFocusCapture: () => (i.current = !0),
      onBlurCapture: () => (i.current = !1),
    }
  );
}
function Ny() {
  const e = new CustomEvent(xf);
  document.dispatchEvent(e);
}
function f0(e, t, n, { discrete: i }) {
  const o = n.originalEvent.target,
    l = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }),
    i ? u0(o, l) : o.dispatchEvent(l);
}
var NT = uh,
  RT = d0,
  As = globalThis?.document ? S.useLayoutEffect : () => {},
  DT = "Portal",
  h0 = S.forwardRef((e, t) => {
    const { container: n, ...i } = e,
      [o, l] = S.useState(!1);
    As(() => l(!0), []);
    const u = n || (o && globalThis?.document?.body);
    return u ? pT.createPortal(w.jsx(jt.div, { ...i, ref: t }), u) : null;
  });
h0.displayName = DT;
function OT(e, t) {
  return S.useReducer((n, i) => t[n][i] ?? n, e);
}
var _u = (e) => {
  const { present: t, children: n } = e,
    i = MT(t),
    o =
      typeof n == "function" ? n({ present: i.isPresent }) : S.Children.only(n),
    l = Sn(i.ref, jT(o));
  return typeof n == "function" || i.isPresent
    ? S.cloneElement(o, { ref: l })
    : null;
};
_u.displayName = "Presence";
function MT(e) {
  const [t, n] = S.useState(),
    i = S.useRef({}),
    o = S.useRef(e),
    l = S.useRef("none"),
    u = e ? "mounted" : "unmounted",
    [d, f] = OT(u, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    S.useEffect(() => {
      const p = Ol(i.current);
      l.current = d === "mounted" ? p : "none";
    }, [d]),
    As(() => {
      const p = i.current,
        m = o.current;
      if (m !== e) {
        const v = l.current,
          C = Ol(p);
        e
          ? f("MOUNT")
          : C === "none" || p?.display === "none"
          ? f("UNMOUNT")
          : f(m && v !== C ? "ANIMATION_OUT" : "UNMOUNT"),
          (o.current = e);
      }
    }, [e, f]),
    As(() => {
      if (t) {
        let p;
        const m = t.ownerDocument.defaultView ?? window,
          y = (C) => {
            const b = Ol(i.current).includes(C.animationName);
            if (C.target === t && b && (f("ANIMATION_END"), !o.current)) {
              const P = t.style.animationFillMode;
              (t.style.animationFillMode = "forwards"),
                (p = m.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = P);
                }));
            }
          },
          v = (C) => {
            C.target === t && (l.current = Ol(i.current));
          };
        return (
          t.addEventListener("animationstart", v),
          t.addEventListener("animationcancel", y),
          t.addEventListener("animationend", y),
          () => {
            m.clearTimeout(p),
              t.removeEventListener("animationstart", v),
              t.removeEventListener("animationcancel", y),
              t.removeEventListener("animationend", y);
          }
        );
      } else f("ANIMATION_END");
    }, [t, f]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(d),
      ref: S.useCallback((p) => {
        p && (i.current = getComputedStyle(p)), n(p);
      }, []),
    }
  );
}
function Ol(e) {
  return e?.animationName || "none";
}
function jT(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, "ref")?.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function p0({ prop: e, defaultProp: t, onChange: n = () => {} }) {
  const [i, o] = IT({ defaultProp: t, onChange: n }),
    l = e !== void 0,
    u = l ? e : i,
    d = Yn(n),
    f = S.useCallback(
      (p) => {
        if (l) {
          const y = typeof p == "function" ? p(e) : p;
          y !== e && d(y);
        } else o(p);
      },
      [l, e, o, d]
    );
  return [u, f];
}
function IT({ defaultProp: e, onChange: t }) {
  const n = S.useState(e),
    [i] = n,
    o = S.useRef(i),
    l = Yn(t);
  return (
    S.useEffect(() => {
      o.current !== i && (l(i), (o.current = i));
    }, [i, o, l]),
    n
  );
}
var LT = "VisuallyHidden",
  ku = S.forwardRef((e, t) =>
    w.jsx(jt.span, {
      ...e,
      ref: t,
      style: {
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        ...e.style,
      },
    })
  );
ku.displayName = LT;
var VT = ku,
  ch = "ToastProvider",
  [dh, FT, zT] = ST("Toast"),
  [m0] = da("Toast", [zT]),
  [BT, Eu] = m0(ch),
  g0 = (e) => {
    const {
        __scopeToast: t,
        label: n = "Notification",
        duration: i = 5e3,
        swipeDirection: o = "right",
        swipeThreshold: l = 50,
        children: u,
      } = e,
      [d, f] = S.useState(null),
      [p, m] = S.useState(0),
      y = S.useRef(!1),
      v = S.useRef(!1);
    return (
      n.trim() ||
        console.error(
          `Invalid prop \`label\` supplied to \`${ch}\`. Expected non-empty \`string\`.`
        ),
      w.jsx(dh.Provider, {
        scope: t,
        children: w.jsx(BT, {
          scope: t,
          label: n,
          duration: i,
          swipeDirection: o,
          swipeThreshold: l,
          toastCount: p,
          viewport: d,
          onViewportChange: f,
          onToastAdd: S.useCallback(() => m((C) => C + 1), []),
          onToastRemove: S.useCallback(() => m((C) => C - 1), []),
          isFocusedToastEscapeKeyDownRef: y,
          isClosePausedRef: v,
          children: u,
        }),
      })
    );
  };
g0.displayName = ch;
var y0 = "ToastViewport",
  UT = ["F8"],
  wf = "toast.viewportPause",
  Sf = "toast.viewportResume",
  v0 = S.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        hotkey: i = UT,
        label: o = "Notifications ({hotkey})",
        ...l
      } = e,
      u = Eu(y0, n),
      d = FT(n),
      f = S.useRef(null),
      p = S.useRef(null),
      m = S.useRef(null),
      y = S.useRef(null),
      v = Sn(t, y, u.onViewportChange),
      C = i.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      k = u.toastCount > 0;
    S.useEffect(() => {
      const P = (E) => {
        i.length !== 0 &&
          i.every((O) => E[O] || E.code === O) &&
          y.current?.focus();
      };
      return (
        document.addEventListener("keydown", P),
        () => document.removeEventListener("keydown", P)
      );
    }, [i]),
      S.useEffect(() => {
        const P = f.current,
          E = y.current;
        if (k && P && E) {
          const _ = () => {
              if (!u.isClosePausedRef.current) {
                const W = new CustomEvent(wf);
                E.dispatchEvent(W), (u.isClosePausedRef.current = !0);
              }
            },
            O = () => {
              if (u.isClosePausedRef.current) {
                const W = new CustomEvent(Sf);
                E.dispatchEvent(W), (u.isClosePausedRef.current = !1);
              }
            },
            j = (W) => {
              !P.contains(W.relatedTarget) && O();
            },
            L = () => {
              P.contains(document.activeElement) || O();
            };
          return (
            P.addEventListener("focusin", _),
            P.addEventListener("focusout", j),
            P.addEventListener("pointermove", _),
            P.addEventListener("pointerleave", L),
            window.addEventListener("blur", _),
            window.addEventListener("focus", O),
            () => {
              P.removeEventListener("focusin", _),
                P.removeEventListener("focusout", j),
                P.removeEventListener("pointermove", _),
                P.removeEventListener("pointerleave", L),
                window.removeEventListener("blur", _),
                window.removeEventListener("focus", O);
            }
          );
        }
      }, [k, u.isClosePausedRef]);
    const b = S.useCallback(
      ({ tabbingDirection: P }) => {
        const _ = d().map((O) => {
          const j = O.ref.current,
            L = [j, ...t_(j)];
          return P === "forwards" ? L : L.reverse();
        });
        return (P === "forwards" ? _.reverse() : _).flat();
      },
      [d]
    );
    return (
      S.useEffect(() => {
        const P = y.current;
        if (P) {
          const E = (_) => {
            const O = _.altKey || _.ctrlKey || _.metaKey;
            if (_.key === "Tab" && !O) {
              const L = document.activeElement,
                W = _.shiftKey;
              if (_.target === P && W) {
                p.current?.focus();
                return;
              }
              const ce = b({ tabbingDirection: W ? "backwards" : "forwards" }),
                he = ce.findIndex((we) => we === L);
              Wd(ce.slice(he + 1))
                ? _.preventDefault()
                : W
                ? p.current?.focus()
                : m.current?.focus();
            }
          };
          return (
            P.addEventListener("keydown", E),
            () => P.removeEventListener("keydown", E)
          );
        }
      }, [d, b]),
      w.jsxs(RT, {
        ref: f,
        role: "region",
        "aria-label": o.replace("{hotkey}", C),
        tabIndex: -1,
        style: { pointerEvents: k ? void 0 : "none" },
        children: [
          k &&
            w.jsx(bf, {
              ref: p,
              onFocusFromOutsideViewport: () => {
                const P = b({ tabbingDirection: "forwards" });
                Wd(P);
              },
            }),
          w.jsx(dh.Slot, {
            scope: n,
            children: w.jsx(jt.ol, { tabIndex: -1, ...l, ref: v }),
          }),
          k &&
            w.jsx(bf, {
              ref: m,
              onFocusFromOutsideViewport: () => {
                const P = b({ tabbingDirection: "backwards" });
                Wd(P);
              },
            }),
        ],
      })
    );
  });
v0.displayName = y0;
var x0 = "ToastFocusProxy",
  bf = S.forwardRef((e, t) => {
    const { __scopeToast: n, onFocusFromOutsideViewport: i, ...o } = e,
      l = Eu(x0, n);
    return w.jsx(ku, {
      "aria-hidden": !0,
      tabIndex: 0,
      ...o,
      ref: t,
      style: { position: "fixed" },
      onFocus: (u) => {
        const d = u.relatedTarget;
        !l.viewport?.contains(d) && i();
      },
    });
  });
bf.displayName = x0;
var Au = "Toast",
  $T = "toast.swipeStart",
  WT = "toast.swipeMove",
  HT = "toast.swipeCancel",
  QT = "toast.swipeEnd",
  w0 = S.forwardRef((e, t) => {
    const { forceMount: n, open: i, defaultOpen: o, onOpenChange: l, ...u } = e,
      [d = !0, f] = p0({ prop: i, defaultProp: o, onChange: l });
    return w.jsx(_u, {
      present: n || d,
      children: w.jsx(GT, {
        open: d,
        ...u,
        ref: t,
        onClose: () => f(!1),
        onPause: Yn(e.onPause),
        onResume: Yn(e.onResume),
        onSwipeStart: yt(e.onSwipeStart, (p) => {
          p.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: yt(e.onSwipeMove, (p) => {
          const { x: m, y } = p.detail.delta;
          p.currentTarget.setAttribute("data-swipe", "move"),
            p.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-x",
              `${m}px`
            ),
            p.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-y",
              `${y}px`
            );
        }),
        onSwipeCancel: yt(e.onSwipeCancel, (p) => {
          p.currentTarget.setAttribute("data-swipe", "cancel"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
        }),
        onSwipeEnd: yt(e.onSwipeEnd, (p) => {
          const { x: m, y } = p.detail.delta;
          p.currentTarget.setAttribute("data-swipe", "end"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            p.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            p.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-x",
              `${m}px`
            ),
            p.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-y",
              `${y}px`
            ),
            f(!1);
        }),
      }),
    });
  });
w0.displayName = Au;
var [qT, KT] = m0(Au, { onClose() {} }),
  GT = S.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        type: i = "foreground",
        duration: o,
        open: l,
        onClose: u,
        onEscapeKeyDown: d,
        onPause: f,
        onResume: p,
        onSwipeStart: m,
        onSwipeMove: y,
        onSwipeCancel: v,
        onSwipeEnd: C,
        ...k
      } = e,
      b = Eu(Au, n),
      [P, E] = S.useState(null),
      _ = Sn(t, (K) => E(K)),
      O = S.useRef(null),
      j = S.useRef(null),
      L = o || b.duration,
      W = S.useRef(0),
      U = S.useRef(L),
      X = S.useRef(0),
      { onToastAdd: ce, onToastRemove: he } = b,
      we = Yn(() => {
        P?.contains(document.activeElement) && b.viewport?.focus(), u();
      }),
      Y = S.useCallback(
        (K) => {
          !K ||
            K === 1 / 0 ||
            (window.clearTimeout(X.current),
            (W.current = new Date().getTime()),
            (X.current = window.setTimeout(we, K)));
        },
        [we]
      );
    S.useEffect(() => {
      const K = b.viewport;
      if (K) {
        const Se = () => {
            Y(U.current), p?.();
          },
          ge = () => {
            const se = new Date().getTime() - W.current;
            (U.current = U.current - se), window.clearTimeout(X.current), f?.();
          };
        return (
          K.addEventListener(wf, ge),
          K.addEventListener(Sf, Se),
          () => {
            K.removeEventListener(wf, ge), K.removeEventListener(Sf, Se);
          }
        );
      }
    }, [b.viewport, L, f, p, Y]),
      S.useEffect(() => {
        l && !b.isClosePausedRef.current && Y(L);
      }, [l, L, b.isClosePausedRef, Y]),
      S.useEffect(() => (ce(), () => he()), [ce, he]);
    const ie = S.useMemo(() => (P ? k0(P) : null), [P]);
    return b.viewport
      ? w.jsxs(w.Fragment, {
          children: [
            ie &&
              w.jsx(ZT, {
                __scopeToast: n,
                role: "status",
                "aria-live": i === "foreground" ? "assertive" : "polite",
                "aria-atomic": !0,
                children: ie,
              }),
            w.jsx(qT, {
              scope: n,
              onClose: we,
              children: Tu.createPortal(
                w.jsx(dh.ItemSlot, {
                  scope: n,
                  children: w.jsx(NT, {
                    asChild: !0,
                    onEscapeKeyDown: yt(d, () => {
                      b.isFocusedToastEscapeKeyDownRef.current || we(),
                        (b.isFocusedToastEscapeKeyDownRef.current = !1);
                    }),
                    children: w.jsx(jt.li, {
                      role: "status",
                      "aria-live": "off",
                      "aria-atomic": !0,
                      tabIndex: 0,
                      "data-state": l ? "open" : "closed",
                      "data-swipe-direction": b.swipeDirection,
                      ...k,
                      ref: _,
                      style: {
                        userSelect: "none",
                        touchAction: "none",
                        ...e.style,
                      },
                      onKeyDown: yt(e.onKeyDown, (K) => {
                        K.key === "Escape" &&
                          (d?.(K.nativeEvent),
                          K.nativeEvent.defaultPrevented ||
                            ((b.isFocusedToastEscapeKeyDownRef.current = !0),
                            we()));
                      }),
                      onPointerDown: yt(e.onPointerDown, (K) => {
                        K.button === 0 &&
                          (O.current = { x: K.clientX, y: K.clientY });
                      }),
                      onPointerMove: yt(e.onPointerMove, (K) => {
                        if (!O.current) return;
                        const Se = K.clientX - O.current.x,
                          ge = K.clientY - O.current.y,
                          se = !!j.current,
                          z = ["left", "right"].includes(b.swipeDirection),
                          ne = ["left", "up"].includes(b.swipeDirection)
                            ? Math.min
                            : Math.max,
                          J = z ? ne(0, Se) : 0,
                          D = z ? 0 : ne(0, ge),
                          $ = K.pointerType === "touch" ? 10 : 2,
                          _e = { x: J, y: D },
                          Ne = { originalEvent: K, delta: _e };
                        se
                          ? ((j.current = _e), Ml(WT, y, Ne, { discrete: !1 }))
                          : Ry(_e, b.swipeDirection, $)
                          ? ((j.current = _e),
                            Ml($T, m, Ne, { discrete: !1 }),
                            K.target.setPointerCapture(K.pointerId))
                          : (Math.abs(Se) > $ || Math.abs(ge) > $) &&
                            (O.current = null);
                      }),
                      onPointerUp: yt(e.onPointerUp, (K) => {
                        const Se = j.current,
                          ge = K.target;
                        if (
                          (ge.hasPointerCapture(K.pointerId) &&
                            ge.releasePointerCapture(K.pointerId),
                          (j.current = null),
                          (O.current = null),
                          Se)
                        ) {
                          const se = K.currentTarget,
                            z = { originalEvent: K, delta: Se };
                          Ry(Se, b.swipeDirection, b.swipeThreshold)
                            ? Ml(QT, C, z, { discrete: !0 })
                            : Ml(HT, v, z, { discrete: !0 }),
                            se.addEventListener(
                              "click",
                              (ne) => ne.preventDefault(),
                              { once: !0 }
                            );
                        }
                      }),
                    }),
                  }),
                }),
                b.viewport
              ),
            }),
          ],
        })
      : null;
  }),
  ZT = (e) => {
    const { __scopeToast: t, children: n, ...i } = e,
      o = Eu(Au, t),
      [l, u] = S.useState(!1),
      [d, f] = S.useState(!1);
    return (
      JT(() => u(!0)),
      S.useEffect(() => {
        const p = window.setTimeout(() => f(!0), 1e3);
        return () => window.clearTimeout(p);
      }, []),
      d
        ? null
        : w.jsx(h0, {
            asChild: !0,
            children: w.jsx(ku, {
              ...i,
              children:
                l && w.jsxs(w.Fragment, { children: [o.label, " ", n] }),
            }),
          })
    );
  },
  XT = "ToastTitle",
  S0 = S.forwardRef((e, t) => {
    const { __scopeToast: n, ...i } = e;
    return w.jsx(jt.div, { ...i, ref: t });
  });
S0.displayName = XT;
var YT = "ToastDescription",
  b0 = S.forwardRef((e, t) => {
    const { __scopeToast: n, ...i } = e;
    return w.jsx(jt.div, { ...i, ref: t });
  });
b0.displayName = YT;
var C0 = "ToastAction",
  P0 = S.forwardRef((e, t) => {
    const { altText: n, ...i } = e;
    return n.trim()
      ? w.jsx(_0, {
          altText: n,
          asChild: !0,
          children: w.jsx(fh, { ...i, ref: t }),
        })
      : (console.error(
          `Invalid prop \`altText\` supplied to \`${C0}\`. Expected non-empty \`string\`.`
        ),
        null);
  });
P0.displayName = C0;
var T0 = "ToastClose",
  fh = S.forwardRef((e, t) => {
    const { __scopeToast: n, ...i } = e,
      o = KT(T0, n);
    return w.jsx(_0, {
      asChild: !0,
      children: w.jsx(jt.button, {
        type: "button",
        ...i,
        ref: t,
        onClick: yt(e.onClick, o.onClose),
      }),
    });
  });
fh.displayName = T0;
var _0 = S.forwardRef((e, t) => {
  const { __scopeToast: n, altText: i, ...o } = e;
  return w.jsx(jt.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": i || void 0,
    ...o,
    ref: t,
  });
});
function k0(e) {
  const t = [];
  return (
    Array.from(e.childNodes).forEach((i) => {
      if (
        (i.nodeType === i.TEXT_NODE && i.textContent && t.push(i.textContent),
        e_(i))
      ) {
        const o = i.ariaHidden || i.hidden || i.style.display === "none",
          l = i.dataset.radixToastAnnounceExclude === "";
        if (!o)
          if (l) {
            const u = i.dataset.radixToastAnnounceAlt;
            u && t.push(u);
          } else t.push(...k0(i));
      }
    }),
    t
  );
}
function Ml(e, t, n, { discrete: i }) {
  const o = n.originalEvent.currentTarget,
    l = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }),
    i ? u0(o, l) : o.dispatchEvent(l);
}
var Ry = (e, t, n = 0) => {
  const i = Math.abs(e.x),
    o = Math.abs(e.y),
    l = i > o;
  return t === "left" || t === "right" ? l && i > n : !l && o > n;
};
function JT(e = () => {}) {
  const t = Yn(e);
  As(() => {
    let n = 0,
      i = 0;
    return (
      (n = window.requestAnimationFrame(
        () => (i = window.requestAnimationFrame(t))
      )),
      () => {
        window.cancelAnimationFrame(n), window.cancelAnimationFrame(i);
      }
    );
  }, [t]);
}
function e_(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function t_(e) {
  const t = [],
    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (i) => {
        const o = i.tagName === "INPUT" && i.type === "hidden";
        return i.disabled || i.hidden || o
          ? NodeFilter.FILTER_SKIP
          : i.tabIndex >= 0
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
function Wd(e) {
  const t = document.activeElement;
  return e.some((n) =>
    n === t ? !0 : (n.focus(), document.activeElement !== t)
  );
}
var n_ = g0,
  E0 = v0,
  A0 = w0,
  N0 = S0,
  R0 = b0,
  D0 = P0,
  O0 = fh;
function M0(e) {
  var t,
    n,
    i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++)
        e[t] && (n = M0(e[t])) && (i && (i += " "), (i += n));
    } else for (n in e) e[n] && (i && (i += " "), (i += n));
  return i;
}
function j0() {
  for (var e, t, n = 0, i = "", o = arguments.length; n < o; n++)
    (e = arguments[n]) && (t = M0(e)) && (i && (i += " "), (i += t));
  return i;
}
const Dy = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
  Oy = j0,
  hh = (e, t) => (n) => {
    var i;
    if (t?.variants == null) return Oy(e, n?.class, n?.className);
    const { variants: o, defaultVariants: l } = t,
      u = Object.keys(o).map((p) => {
        const m = n?.[p],
          y = l?.[p];
        if (m === null) return null;
        const v = Dy(m) || Dy(y);
        return o[p][v];
      }),
      d =
        n &&
        Object.entries(n).reduce((p, m) => {
          let [y, v] = m;
          return v === void 0 || (p[y] = v), p;
        }, {}),
      f =
        t == null || (i = t.compoundVariants) === null || i === void 0
          ? void 0
          : i.reduce((p, m) => {
              let { class: y, className: v, ...C } = m;
              return Object.entries(C).every((k) => {
                let [b, P] = k;
                return Array.isArray(P)
                  ? P.includes({ ...l, ...d }[b])
                  : { ...l, ...d }[b] === P;
              })
                ? [...p, y, v]
                : p;
            }, []);
    return Oy(e, u, f, n?.class, n?.className);
  };
const r_ = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  I0 = (...e) => e.filter((t, n, i) => !!t && i.indexOf(t) === n).join(" ");
var s_ = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const i_ = S.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: i,
      className: o = "",
      children: l,
      iconNode: u,
      ...d
    },
    f
  ) =>
    S.createElement(
      "svg",
      {
        ref: f,
        ...s_,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: i ? (Number(n) * 24) / Number(t) : n,
        className: I0("lucide", o),
        ...d,
      },
      [
        ...u.map(([p, m]) => S.createElement(p, m)),
        ...(Array.isArray(l) ? l : [l]),
      ]
    )
);
const bn = (e, t) => {
  const n = S.forwardRef(({ className: i, ...o }, l) =>
    S.createElement(i_, {
      ref: l,
      iconNode: t,
      className: I0(`lucide-${r_(e)}`, i),
      ...o,
    })
  );
  return (n.displayName = `${e}`), n;
};
const L0 = bn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const V0 = bn("ChevronDown", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]);
const o_ = bn("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
]);
const a_ = bn("Circle", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
]);
const l_ = bn("Copy", [
  [
    "rect",
    {
      width: "14",
      height: "14",
      x: "8",
      y: "8",
      rx: "2",
      ry: "2",
      key: "17jyea",
    },
  ],
  [
    "path",
    {
      d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
      key: "zix9uf",
    },
  ],
]);
const u_ = bn("Droplet", [
  [
    "path",
    {
      d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
      key: "c7niix",
    },
  ],
]);
const F0 = bn("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  [
    "path",
    {
      d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      key: "a6xqqp",
    },
  ],
]);
const Bl = bn("LoaderCircle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }],
]);
const c_ = bn("Send", [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3",
    },
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
]);
const d_ = bn("Shuffle", [
  [
    "path",
    {
      d: "M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22",
      key: "1wmou1",
    },
  ],
  ["path", { d: "m18 2 4 4-4 4", key: "pucp1d" }],
  ["path", { d: "M2 6h1.9c1.5 0 2.9.9 3.6 2.2", key: "10bdb2" }],
  ["path", { d: "M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8", key: "vgxac0" }],
  ["path", { d: "m18 14 4 4-4 4", key: "10pe0f" }],
]);
const Vo = bn("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
const f_ = bn("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  ph = "-",
  h_ = (e) => {
    const t = m_(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: i } = e;
    return {
      getClassGroupId: (u) => {
        const d = u.split(ph);
        return d[0] === "" && d.length !== 1 && d.shift(), z0(d, t) || p_(u);
      },
      getConflictingClassGroupIds: (u, d) => {
        const f = n[u] || [];
        return d && i[u] ? [...f, ...i[u]] : f;
      },
    };
  },
  z0 = (e, t) => {
    if (e.length === 0) return t.classGroupId;
    const n = e[0],
      i = t.nextPart.get(n),
      o = i ? z0(e.slice(1), i) : void 0;
    if (o) return o;
    if (t.validators.length === 0) return;
    const l = e.join(ph);
    return t.validators.find(({ validator: u }) => u(l))?.classGroupId;
  },
  My = /^\[(.+)\]$/,
  p_ = (e) => {
    if (My.test(e)) {
      const t = My.exec(e)[1],
        n = t?.substring(0, t.indexOf(":"));
      if (n) return "arbitrary.." + n;
    }
  },
  m_ = (e) => {
    const { theme: t, prefix: n } = e,
      i = { nextPart: new Map(), validators: [] };
    return (
      y_(Object.entries(e.classGroups), n).forEach(([l, u]) => {
        Cf(u, i, l, t);
      }),
      i
    );
  },
  Cf = (e, t, n, i) => {
    e.forEach((o) => {
      if (typeof o == "string") {
        const l = o === "" ? t : jy(t, o);
        l.classGroupId = n;
        return;
      }
      if (typeof o == "function") {
        if (g_(o)) {
          Cf(o(i), t, n, i);
          return;
        }
        t.validators.push({ validator: o, classGroupId: n });
        return;
      }
      Object.entries(o).forEach(([l, u]) => {
        Cf(u, jy(t, l), n, i);
      });
    });
  },
  jy = (e, t) => {
    let n = e;
    return (
      t.split(ph).forEach((i) => {
        n.nextPart.has(i) ||
          n.nextPart.set(i, { nextPart: new Map(), validators: [] }),
          (n = n.nextPart.get(i));
      }),
      n
    );
  },
  g_ = (e) => e.isThemeGetter,
  y_ = (e, t) =>
    t
      ? e.map(([n, i]) => {
          const o = i.map((l) =>
            typeof l == "string"
              ? t + l
              : typeof l == "object"
              ? Object.fromEntries(
                  Object.entries(l).map(([u, d]) => [t + u, d])
                )
              : l
          );
          return [n, o];
        })
      : e,
  v_ = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let t = 0,
      n = new Map(),
      i = new Map();
    const o = (l, u) => {
      n.set(l, u), t++, t > e && ((t = 0), (i = n), (n = new Map()));
    };
    return {
      get(l) {
        let u = n.get(l);
        if (u !== void 0) return u;
        if ((u = i.get(l)) !== void 0) return o(l, u), u;
      },
      set(l, u) {
        n.has(l) ? n.set(l, u) : o(l, u);
      },
    };
  },
  B0 = "!",
  x_ = (e) => {
    const { separator: t, experimentalParseClassName: n } = e,
      i = t.length === 1,
      o = t[0],
      l = t.length,
      u = (d) => {
        const f = [];
        let p = 0,
          m = 0,
          y;
        for (let P = 0; P < d.length; P++) {
          let E = d[P];
          if (p === 0) {
            if (E === o && (i || d.slice(P, P + l) === t)) {
              f.push(d.slice(m, P)), (m = P + l);
              continue;
            }
            if (E === "/") {
              y = P;
              continue;
            }
          }
          E === "[" ? p++ : E === "]" && p--;
        }
        const v = f.length === 0 ? d : d.substring(m),
          C = v.startsWith(B0),
          k = C ? v.substring(1) : v,
          b = y && y > m ? y - m : void 0;
        return {
          modifiers: f,
          hasImportantModifier: C,
          baseClassName: k,
          maybePostfixModifierPosition: b,
        };
      };
    return n ? (d) => n({ className: d, parseClassName: u }) : u;
  },
  w_ = (e) => {
    if (e.length <= 1) return e;
    const t = [];
    let n = [];
    return (
      e.forEach((i) => {
        i[0] === "[" ? (t.push(...n.sort(), i), (n = [])) : n.push(i);
      }),
      t.push(...n.sort()),
      t
    );
  },
  S_ = (e) => ({ cache: v_(e.cacheSize), parseClassName: x_(e), ...h_(e) }),
  b_ = /\s+/,
  C_ = (e, t) => {
    const {
        parseClassName: n,
        getClassGroupId: i,
        getConflictingClassGroupIds: o,
      } = t,
      l = [],
      u = e.trim().split(b_);
    let d = "";
    for (let f = u.length - 1; f >= 0; f -= 1) {
      const p = u[f],
        {
          modifiers: m,
          hasImportantModifier: y,
          baseClassName: v,
          maybePostfixModifierPosition: C,
        } = n(p);
      let k = !!C,
        b = i(k ? v.substring(0, C) : v);
      if (!b) {
        if (!k) {
          d = p + (d.length > 0 ? " " + d : d);
          continue;
        }
        if (((b = i(v)), !b)) {
          d = p + (d.length > 0 ? " " + d : d);
          continue;
        }
        k = !1;
      }
      const P = w_(m).join(":"),
        E = y ? P + B0 : P,
        _ = E + b;
      if (l.includes(_)) continue;
      l.push(_);
      const O = o(b, k);
      for (let j = 0; j < O.length; ++j) {
        const L = O[j];
        l.push(E + L);
      }
      d = p + (d.length > 0 ? " " + d : d);
    }
    return d;
  };
function P_() {
  let e = 0,
    t,
    n,
    i = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (n = U0(t)) && (i && (i += " "), (i += n));
  return i;
}
const U0 = (e) => {
  if (typeof e == "string") return e;
  let t,
    n = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = U0(e[i])) && (n && (n += " "), (n += t));
  return n;
};
function T_(e, ...t) {
  let n,
    i,
    o,
    l = u;
  function u(f) {
    const p = t.reduce((m, y) => y(m), e());
    return (n = S_(p)), (i = n.cache.get), (o = n.cache.set), (l = d), d(f);
  }
  function d(f) {
    const p = i(f);
    if (p) return p;
    const m = C_(f, n);
    return o(f, m), m;
  }
  return function () {
    return l(P_.apply(null, arguments));
  };
}
const Je = (e) => {
    const t = (n) => n[e] || [];
    return (t.isThemeGetter = !0), t;
  },
  $0 = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  __ = /^\d+\/\d+$/,
  k_ = new Set(["px", "full", "screen"]),
  E_ = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  A_ =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  N_ = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
  R_ = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  D_ =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  fr = (e) => bi(e) || k_.has(e) || __.test(e),
  Wr = (e) => Vi(e, "length", z_),
  bi = (e) => !!e && !Number.isNaN(Number(e)),
  Hd = (e) => Vi(e, "number", bi),
  No = (e) => !!e && Number.isInteger(Number(e)),
  O_ = (e) => e.endsWith("%") && bi(e.slice(0, -1)),
  De = (e) => $0.test(e),
  Hr = (e) => E_.test(e),
  M_ = new Set(["length", "size", "percentage"]),
  j_ = (e) => Vi(e, M_, W0),
  I_ = (e) => Vi(e, "position", W0),
  L_ = new Set(["image", "url"]),
  V_ = (e) => Vi(e, L_, U_),
  F_ = (e) => Vi(e, "", B_),
  Ro = () => !0,
  Vi = (e, t, n) => {
    const i = $0.exec(e);
    return i
      ? i[1]
        ? typeof t == "string"
          ? i[1] === t
          : t.has(i[1])
        : n(i[2])
      : !1;
  },
  z_ = (e) => A_.test(e) && !N_.test(e),
  W0 = () => !1,
  B_ = (e) => R_.test(e),
  U_ = (e) => D_.test(e),
  $_ = () => {
    const e = Je("colors"),
      t = Je("spacing"),
      n = Je("blur"),
      i = Je("brightness"),
      o = Je("borderColor"),
      l = Je("borderRadius"),
      u = Je("borderSpacing"),
      d = Je("borderWidth"),
      f = Je("contrast"),
      p = Je("grayscale"),
      m = Je("hueRotate"),
      y = Je("invert"),
      v = Je("gap"),
      C = Je("gradientColorStops"),
      k = Je("gradientColorStopPositions"),
      b = Je("inset"),
      P = Je("margin"),
      E = Je("opacity"),
      _ = Je("padding"),
      O = Je("saturate"),
      j = Je("scale"),
      L = Je("sepia"),
      W = Je("skew"),
      U = Je("space"),
      X = Je("translate"),
      ce = () => ["auto", "contain", "none"],
      he = () => ["auto", "hidden", "clip", "visible", "scroll"],
      we = () => ["auto", De, t],
      Y = () => [De, t],
      ie = () => ["", fr, Wr],
      K = () => ["auto", bi, De],
      Se = () => [
        "bottom",
        "center",
        "left",
        "left-bottom",
        "left-top",
        "right",
        "right-bottom",
        "right-top",
        "top",
      ],
      ge = () => ["solid", "dashed", "dotted", "double", "none"],
      se = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      z = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
      ],
      ne = () => ["", "0", De],
      J = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      D = () => [bi, De];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [Ro],
        spacing: [fr, Wr],
        blur: ["none", "", Hr, De],
        brightness: D(),
        borderColor: [e],
        borderRadius: ["none", "", "full", Hr, De],
        borderSpacing: Y(),
        borderWidth: ie(),
        contrast: D(),
        grayscale: ne(),
        hueRotate: D(),
        invert: ne(),
        gap: Y(),
        gradientColorStops: [e],
        gradientColorStopPositions: [O_, Wr],
        inset: we(),
        margin: we(),
        opacity: D(),
        padding: Y(),
        saturate: D(),
        scale: D(),
        sepia: ne(),
        skew: D(),
        space: Y(),
        translate: Y(),
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", "video", De] }],
        container: ["container"],
        columns: [{ columns: [Hr] }],
        "break-after": [{ "break-after": J() }],
        "break-before": [{ "break-before": J() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: [...Se(), De] }],
        overflow: [{ overflow: he() }],
        "overflow-x": [{ "overflow-x": he() }],
        "overflow-y": [{ "overflow-y": he() }],
        overscroll: [{ overscroll: ce() }],
        "overscroll-x": [{ "overscroll-x": ce() }],
        "overscroll-y": [{ "overscroll-y": ce() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: [b] }],
        "inset-x": [{ "inset-x": [b] }],
        "inset-y": [{ "inset-y": [b] }],
        start: [{ start: [b] }],
        end: [{ end: [b] }],
        top: [{ top: [b] }],
        right: [{ right: [b] }],
        bottom: [{ bottom: [b] }],
        left: [{ left: [b] }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: ["auto", No, De] }],
        basis: [{ basis: we() }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
        flex: [{ flex: ["1", "auto", "initial", "none", De] }],
        grow: [{ grow: ne() }],
        shrink: [{ shrink: ne() }],
        order: [{ order: ["first", "last", "none", No, De] }],
        "grid-cols": [{ "grid-cols": [Ro] }],
        "col-start-end": [{ col: ["auto", { span: ["full", No, De] }, De] }],
        "col-start": [{ "col-start": K() }],
        "col-end": [{ "col-end": K() }],
        "grid-rows": [{ "grid-rows": [Ro] }],
        "row-start-end": [{ row: ["auto", { span: [No, De] }, De] }],
        "row-start": [{ "row-start": K() }],
        "row-end": [{ "row-end": K() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", De] }],
        "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", De] }],
        gap: [{ gap: [v] }],
        "gap-x": [{ "gap-x": [v] }],
        "gap-y": [{ "gap-y": [v] }],
        "justify-content": [{ justify: ["normal", ...z()] }],
        "justify-items": [
          { "justify-items": ["start", "end", "center", "stretch"] },
        ],
        "justify-self": [
          { "justify-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        "align-content": [{ content: ["normal", ...z(), "baseline"] }],
        "align-items": [
          { items: ["start", "end", "center", "baseline", "stretch"] },
        ],
        "align-self": [
          { self: ["auto", "start", "end", "center", "stretch", "baseline"] },
        ],
        "place-content": [{ "place-content": [...z(), "baseline"] }],
        "place-items": [
          { "place-items": ["start", "end", "center", "baseline", "stretch"] },
        ],
        "place-self": [
          { "place-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        p: [{ p: [_] }],
        px: [{ px: [_] }],
        py: [{ py: [_] }],
        ps: [{ ps: [_] }],
        pe: [{ pe: [_] }],
        pt: [{ pt: [_] }],
        pr: [{ pr: [_] }],
        pb: [{ pb: [_] }],
        pl: [{ pl: [_] }],
        m: [{ m: [P] }],
        mx: [{ mx: [P] }],
        my: [{ my: [P] }],
        ms: [{ ms: [P] }],
        me: [{ me: [P] }],
        mt: [{ mt: [P] }],
        mr: [{ mr: [P] }],
        mb: [{ mb: [P] }],
        ml: [{ ml: [P] }],
        "space-x": [{ "space-x": [U] }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": [U] }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", De, t] }],
        "min-w": [{ "min-w": [De, t, "min", "max", "fit"] }],
        "max-w": [
          {
            "max-w": [
              De,
              t,
              "none",
              "full",
              "min",
              "max",
              "fit",
              "prose",
              { screen: [Hr] },
              Hr,
            ],
          },
        ],
        h: [{ h: [De, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "min-h": [
          { "min-h": [De, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        "max-h": [
          { "max-h": [De, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        size: [{ size: [De, t, "auto", "min", "max", "fit"] }],
        "font-size": [{ text: ["base", Hr, Wr] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [
          {
            font: [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
              Hd,
            ],
          },
        ],
        "font-family": [{ font: [Ro] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [
          {
            tracking: [
              "tighter",
              "tight",
              "normal",
              "wide",
              "wider",
              "widest",
              De,
            ],
          },
        ],
        "line-clamp": [{ "line-clamp": ["none", bi, Hd] }],
        leading: [
          {
            leading: [
              "none",
              "tight",
              "snug",
              "normal",
              "relaxed",
              "loose",
              fr,
              De,
            ],
          },
        ],
        "list-image": [{ "list-image": ["none", De] }],
        "list-style-type": [{ list: ["none", "disc", "decimal", De] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "placeholder-color": [{ placeholder: [e] }],
        "placeholder-opacity": [{ "placeholder-opacity": [E] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "text-color": [{ text: [e] }],
        "text-opacity": [{ "text-opacity": [E] }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...ge(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: ["auto", "from-font", fr, Wr] },
        ],
        "underline-offset": [{ "underline-offset": ["auto", fr, De] }],
        "text-decoration-color": [{ decoration: [e] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: Y() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              De,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", De] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-opacity": [{ "bg-opacity": [E] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: [...Se(), I_] }],
        "bg-repeat": [
          { bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] },
        ],
        "bg-size": [{ bg: ["auto", "cover", "contain", j_] }],
        "bg-image": [
          {
            bg: [
              "none",
              { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
              V_,
            ],
          },
        ],
        "bg-color": [{ bg: [e] }],
        "gradient-from-pos": [{ from: [k] }],
        "gradient-via-pos": [{ via: [k] }],
        "gradient-to-pos": [{ to: [k] }],
        "gradient-from": [{ from: [C] }],
        "gradient-via": [{ via: [C] }],
        "gradient-to": [{ to: [C] }],
        rounded: [{ rounded: [l] }],
        "rounded-s": [{ "rounded-s": [l] }],
        "rounded-e": [{ "rounded-e": [l] }],
        "rounded-t": [{ "rounded-t": [l] }],
        "rounded-r": [{ "rounded-r": [l] }],
        "rounded-b": [{ "rounded-b": [l] }],
        "rounded-l": [{ "rounded-l": [l] }],
        "rounded-ss": [{ "rounded-ss": [l] }],
        "rounded-se": [{ "rounded-se": [l] }],
        "rounded-ee": [{ "rounded-ee": [l] }],
        "rounded-es": [{ "rounded-es": [l] }],
        "rounded-tl": [{ "rounded-tl": [l] }],
        "rounded-tr": [{ "rounded-tr": [l] }],
        "rounded-br": [{ "rounded-br": [l] }],
        "rounded-bl": [{ "rounded-bl": [l] }],
        "border-w": [{ border: [d] }],
        "border-w-x": [{ "border-x": [d] }],
        "border-w-y": [{ "border-y": [d] }],
        "border-w-s": [{ "border-s": [d] }],
        "border-w-e": [{ "border-e": [d] }],
        "border-w-t": [{ "border-t": [d] }],
        "border-w-r": [{ "border-r": [d] }],
        "border-w-b": [{ "border-b": [d] }],
        "border-w-l": [{ "border-l": [d] }],
        "border-opacity": [{ "border-opacity": [E] }],
        "border-style": [{ border: [...ge(), "hidden"] }],
        "divide-x": [{ "divide-x": [d] }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": [d] }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{ "divide-opacity": [E] }],
        "divide-style": [{ divide: ge() }],
        "border-color": [{ border: [o] }],
        "border-color-x": [{ "border-x": [o] }],
        "border-color-y": [{ "border-y": [o] }],
        "border-color-s": [{ "border-s": [o] }],
        "border-color-e": [{ "border-e": [o] }],
        "border-color-t": [{ "border-t": [o] }],
        "border-color-r": [{ "border-r": [o] }],
        "border-color-b": [{ "border-b": [o] }],
        "border-color-l": [{ "border-l": [o] }],
        "divide-color": [{ divide: [o] }],
        "outline-style": [{ outline: ["", ...ge()] }],
        "outline-offset": [{ "outline-offset": [fr, De] }],
        "outline-w": [{ outline: [fr, Wr] }],
        "outline-color": [{ outline: [e] }],
        "ring-w": [{ ring: ie() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: [e] }],
        "ring-opacity": [{ "ring-opacity": [E] }],
        "ring-offset-w": [{ "ring-offset": [fr, Wr] }],
        "ring-offset-color": [{ "ring-offset": [e] }],
        shadow: [{ shadow: ["", "inner", "none", Hr, F_] }],
        "shadow-color": [{ shadow: [Ro] }],
        opacity: [{ opacity: [E] }],
        "mix-blend": [
          { "mix-blend": [...se(), "plus-lighter", "plus-darker"] },
        ],
        "bg-blend": [{ "bg-blend": se() }],
        filter: [{ filter: ["", "none"] }],
        blur: [{ blur: [n] }],
        brightness: [{ brightness: [i] }],
        contrast: [{ contrast: [f] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", Hr, De] }],
        grayscale: [{ grayscale: [p] }],
        "hue-rotate": [{ "hue-rotate": [m] }],
        invert: [{ invert: [y] }],
        saturate: [{ saturate: [O] }],
        sepia: [{ sepia: [L] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
        "backdrop-blur": [{ "backdrop-blur": [n] }],
        "backdrop-brightness": [{ "backdrop-brightness": [i] }],
        "backdrop-contrast": [{ "backdrop-contrast": [f] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [p] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [m] }],
        "backdrop-invert": [{ "backdrop-invert": [y] }],
        "backdrop-opacity": [{ "backdrop-opacity": [E] }],
        "backdrop-saturate": [{ "backdrop-saturate": [O] }],
        "backdrop-sepia": [{ "backdrop-sepia": [L] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": [u] }],
        "border-spacing-x": [{ "border-spacing-x": [u] }],
        "border-spacing-y": [{ "border-spacing-y": [u] }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "none",
              "all",
              "",
              "colors",
              "opacity",
              "shadow",
              "transform",
              De,
            ],
          },
        ],
        duration: [{ duration: D() }],
        ease: [{ ease: ["linear", "in", "out", "in-out", De] }],
        delay: [{ delay: D() }],
        animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", De] }],
        transform: [{ transform: ["", "gpu", "none"] }],
        scale: [{ scale: [j] }],
        "scale-x": [{ "scale-x": [j] }],
        "scale-y": [{ "scale-y": [j] }],
        rotate: [{ rotate: [No, De] }],
        "translate-x": [{ "translate-x": [X] }],
        "translate-y": [{ "translate-y": [X] }],
        "skew-x": [{ "skew-x": [W] }],
        "skew-y": [{ "skew-y": [W] }],
        "transform-origin": [
          {
            origin: [
              "center",
              "top",
              "top-right",
              "right",
              "bottom-right",
              "bottom",
              "bottom-left",
              "left",
              "top-left",
              De,
            ],
          },
        ],
        accent: [{ accent: ["auto", e] }],
        appearance: [{ appearance: ["none", "auto"] }],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              De,
            ],
          },
        ],
        "caret-color": [{ caret: [e] }],
        "pointer-events": [{ "pointer-events": ["none", "auto"] }],
        resize: [{ resize: ["none", "y", "x", ""] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": Y() }],
        "scroll-mx": [{ "scroll-mx": Y() }],
        "scroll-my": [{ "scroll-my": Y() }],
        "scroll-ms": [{ "scroll-ms": Y() }],
        "scroll-me": [{ "scroll-me": Y() }],
        "scroll-mt": [{ "scroll-mt": Y() }],
        "scroll-mr": [{ "scroll-mr": Y() }],
        "scroll-mb": [{ "scroll-mb": Y() }],
        "scroll-ml": [{ "scroll-ml": Y() }],
        "scroll-p": [{ "scroll-p": Y() }],
        "scroll-px": [{ "scroll-px": Y() }],
        "scroll-py": [{ "scroll-py": Y() }],
        "scroll-ps": [{ "scroll-ps": Y() }],
        "scroll-pe": [{ "scroll-pe": Y() }],
        "scroll-pt": [{ "scroll-pt": Y() }],
        "scroll-pr": [{ "scroll-pr": Y() }],
        "scroll-pb": [{ "scroll-pb": Y() }],
        "scroll-pl": [{ "scroll-pl": Y() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", De] },
        ],
        fill: [{ fill: [e, "none"] }],
        "stroke-w": [{ stroke: [fr, Wr, Hd] }],
        stroke: [{ stroke: [e, "none"] }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
    };
  },
  W_ = T_($_);
function dt(...e) {
  return W_(j0(e));
}
const H_ = n_,
  H0 = S.forwardRef(({ className: e, ...t }, n) =>
    w.jsx(E0, {
      ref: n,
      className: dt(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        e
      ),
      ...t,
    })
  );
H0.displayName = E0.displayName;
const Q_ = hh(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
    {
      variants: {
        variant: {
          default: "border bg-background text-foreground",
          destructive:
            "destructive group border-destructive bg-destructive text-destructive-foreground",
        },
      },
      defaultVariants: { variant: "default" },
    }
  ),
  Q0 = S.forwardRef(({ className: e, variant: t, ...n }, i) =>
    w.jsx(A0, { ref: i, className: dt(Q_({ variant: t }), e), ...n })
  );
Q0.displayName = A0.displayName;
const q_ = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx(D0, {
    ref: n,
    className: dt(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      e
    ),
    ...t,
  })
);
q_.displayName = D0.displayName;
const q0 = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx(O0, {
    ref: n,
    className: dt(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      e
    ),
    "toast-close": "",
    ...t,
    children: w.jsx(f_, { className: "h-4 w-4" }),
  })
);
q0.displayName = O0.displayName;
const K0 = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx(N0, { ref: n, className: dt("text-sm font-semibold", e), ...t })
);
K0.displayName = N0.displayName;
const G0 = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx(R0, { ref: n, className: dt("text-sm opacity-90", e), ...t })
);
G0.displayName = R0.displayName;
function K_() {
  const { toasts: e } = Pu();
  return w.jsxs(H_, {
    children: [
      e.map(function ({ id: t, title: n, description: i, action: o, ...l }) {
        return w.jsxs(
          Q0,
          {
            ...l,
            children: [
              w.jsxs("div", {
                className: "grid gap-1",
                children: [
                  n && w.jsx(K0, { children: n }),
                  i && w.jsx(G0, { children: i }),
                ],
              }),
              o,
              w.jsx(q0, {}),
            ],
          },
          t
        );
      }),
      w.jsx(H0, {}),
    ],
  });
}
const G_ = ["top", "right", "bottom", "left"],
  Xr = Math.min,
  an = Math.max,
  Zl = Math.round,
  jl = Math.floor,
  Kn = (e) => ({ x: e, y: e }),
  Z_ = { left: "right", right: "left", bottom: "top", top: "bottom" },
  X_ = { start: "end", end: "start" };
function Pf(e, t, n) {
  return an(e, Xr(t, n));
}
function xr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function wr(e) {
  return e.split("-")[0];
}
function Fi(e) {
  return e.split("-")[1];
}
function mh(e) {
  return e === "x" ? "y" : "x";
}
function gh(e) {
  return e === "y" ? "height" : "width";
}
function Yr(e) {
  return ["top", "bottom"].includes(wr(e)) ? "y" : "x";
}
function yh(e) {
  return mh(Yr(e));
}
function Y_(e, t, n) {
  n === void 0 && (n = !1);
  const i = Fi(e),
    o = yh(e),
    l = gh(o);
  let u =
    o === "x"
      ? i === (n ? "end" : "start")
        ? "right"
        : "left"
      : i === "start"
      ? "bottom"
      : "top";
  return t.reference[l] > t.floating[l] && (u = Xl(u)), [u, Xl(u)];
}
function J_(e) {
  const t = Xl(e);
  return [Tf(e), t, Tf(t)];
}
function Tf(e) {
  return e.replace(/start|end/g, (t) => X_[t]);
}
function ek(e, t, n) {
  const i = ["left", "right"],
    o = ["right", "left"],
    l = ["top", "bottom"],
    u = ["bottom", "top"];
  switch (e) {
    case "top":
    case "bottom":
      return n ? (t ? o : i) : t ? i : o;
    case "left":
    case "right":
      return t ? l : u;
    default:
      return [];
  }
}
function tk(e, t, n, i) {
  const o = Fi(e);
  let l = ek(wr(e), n === "start", i);
  return (
    o && ((l = l.map((u) => u + "-" + o)), t && (l = l.concat(l.map(Tf)))), l
  );
}
function Xl(e) {
  return e.replace(/left|right|bottom|top/g, (t) => Z_[t]);
}
function nk(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function Z0(e) {
  return typeof e != "number"
    ? nk(e)
    : { top: e, right: e, bottom: e, left: e };
}
function Yl(e) {
  const { x: t, y: n, width: i, height: o } = e;
  return {
    width: i,
    height: o,
    top: n,
    left: t,
    right: t + i,
    bottom: n + o,
    x: t,
    y: n,
  };
}
function Iy(e, t, n) {
  let { reference: i, floating: o } = e;
  const l = Yr(t),
    u = yh(t),
    d = gh(u),
    f = wr(t),
    p = l === "y",
    m = i.x + i.width / 2 - o.width / 2,
    y = i.y + i.height / 2 - o.height / 2,
    v = i[d] / 2 - o[d] / 2;
  let C;
  switch (f) {
    case "top":
      C = { x: m, y: i.y - o.height };
      break;
    case "bottom":
      C = { x: m, y: i.y + i.height };
      break;
    case "right":
      C = { x: i.x + i.width, y };
      break;
    case "left":
      C = { x: i.x - o.width, y };
      break;
    default:
      C = { x: i.x, y: i.y };
  }
  switch (Fi(t)) {
    case "start":
      C[u] -= v * (n && p ? -1 : 1);
      break;
    case "end":
      C[u] += v * (n && p ? -1 : 1);
      break;
  }
  return C;
}
const rk = async (e, t, n) => {
  const {
      placement: i = "bottom",
      strategy: o = "absolute",
      middleware: l = [],
      platform: u,
    } = n,
    d = l.filter(Boolean),
    f = await (u.isRTL == null ? void 0 : u.isRTL(t));
  let p = await u.getElementRects({ reference: e, floating: t, strategy: o }),
    { x: m, y } = Iy(p, i, f),
    v = i,
    C = {},
    k = 0;
  for (let b = 0; b < d.length; b++) {
    const { name: P, fn: E } = d[b],
      {
        x: _,
        y: O,
        data: j,
        reset: L,
      } = await E({
        x: m,
        y,
        initialPlacement: i,
        placement: v,
        strategy: o,
        middlewareData: C,
        rects: p,
        platform: u,
        elements: { reference: e, floating: t },
      });
    (m = _ ?? m),
      (y = O ?? y),
      (C = { ...C, [P]: { ...C[P], ...j } }),
      L &&
        k <= 50 &&
        (k++,
        typeof L == "object" &&
          (L.placement && (v = L.placement),
          L.rects &&
            (p =
              L.rects === !0
                ? await u.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: o,
                  })
                : L.rects),
          ({ x: m, y } = Iy(p, v, f))),
        (b = -1));
  }
  return { x: m, y, placement: v, strategy: o, middlewareData: C };
};
async function Qo(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: i, y: o, platform: l, rects: u, elements: d, strategy: f } = e,
    {
      boundary: p = "clippingAncestors",
      rootBoundary: m = "viewport",
      elementContext: y = "floating",
      altBoundary: v = !1,
      padding: C = 0,
    } = xr(t, e),
    k = Z0(C),
    P = d[v ? (y === "floating" ? "reference" : "floating") : y],
    E = Yl(
      await l.getClippingRect({
        element:
          (n = await (l.isElement == null ? void 0 : l.isElement(P))) == null ||
          n
            ? P
            : P.contextElement ||
              (await (l.getDocumentElement == null
                ? void 0
                : l.getDocumentElement(d.floating))),
        boundary: p,
        rootBoundary: m,
        strategy: f,
      })
    ),
    _ =
      y === "floating"
        ? { x: i, y: o, width: u.floating.width, height: u.floating.height }
        : u.reference,
    O = await (l.getOffsetParent == null
      ? void 0
      : l.getOffsetParent(d.floating)),
    j = (await (l.isElement == null ? void 0 : l.isElement(O)))
      ? (await (l.getScale == null ? void 0 : l.getScale(O))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    L = Yl(
      l.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await l.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: d,
            rect: _,
            offsetParent: O,
            strategy: f,
          })
        : _
    );
  return {
    top: (E.top - L.top + k.top) / j.y,
    bottom: (L.bottom - E.bottom + k.bottom) / j.y,
    left: (E.left - L.left + k.left) / j.x,
    right: (L.right - E.right + k.right) / j.x,
  };
}
const sk = (e) => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: n,
          y: i,
          placement: o,
          rects: l,
          platform: u,
          elements: d,
          middlewareData: f,
        } = t,
        { element: p, padding: m = 0 } = xr(e, t) || {};
      if (p == null) return {};
      const y = Z0(m),
        v = { x: n, y: i },
        C = yh(o),
        k = gh(C),
        b = await u.getDimensions(p),
        P = C === "y",
        E = P ? "top" : "left",
        _ = P ? "bottom" : "right",
        O = P ? "clientHeight" : "clientWidth",
        j = l.reference[k] + l.reference[C] - v[C] - l.floating[k],
        L = v[C] - l.reference[C],
        W = await (u.getOffsetParent == null ? void 0 : u.getOffsetParent(p));
      let U = W ? W[O] : 0;
      (!U || !(await (u.isElement == null ? void 0 : u.isElement(W)))) &&
        (U = d.floating[O] || l.floating[k]);
      const X = j / 2 - L / 2,
        ce = U / 2 - b[k] / 2 - 1,
        he = Xr(y[E], ce),
        we = Xr(y[_], ce),
        Y = he,
        ie = U - b[k] - we,
        K = U / 2 - b[k] / 2 + X,
        Se = Pf(Y, K, ie),
        ge =
          !f.arrow &&
          Fi(o) != null &&
          K !== Se &&
          l.reference[k] / 2 - (K < Y ? he : we) - b[k] / 2 < 0,
        se = ge ? (K < Y ? K - Y : K - ie) : 0;
      return {
        [C]: v[C] + se,
        data: {
          [C]: Se,
          centerOffset: K - Se - se,
          ...(ge && { alignmentOffset: se }),
        },
        reset: ge,
      };
    },
  }),
  ik = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(t) {
          var n, i;
          const {
              placement: o,
              middlewareData: l,
              rects: u,
              initialPlacement: d,
              platform: f,
              elements: p,
            } = t,
            {
              mainAxis: m = !0,
              crossAxis: y = !0,
              fallbackPlacements: v,
              fallbackStrategy: C = "bestFit",
              fallbackAxisSideDirection: k = "none",
              flipAlignment: b = !0,
              ...P
            } = xr(e, t);
          if ((n = l.arrow) != null && n.alignmentOffset) return {};
          const E = wr(o),
            _ = Yr(d),
            O = wr(d) === d,
            j = await (f.isRTL == null ? void 0 : f.isRTL(p.floating)),
            L = v || (O || !b ? [Xl(d)] : J_(d)),
            W = k !== "none";
          !v && W && L.push(...tk(d, b, k, j));
          const U = [d, ...L],
            X = await Qo(t, P),
            ce = [];
          let he = ((i = l.flip) == null ? void 0 : i.overflows) || [];
          if ((m && ce.push(X[E]), y)) {
            const K = Y_(o, u, j);
            ce.push(X[K[0]], X[K[1]]);
          }
          if (
            ((he = [...he, { placement: o, overflows: ce }]),
            !ce.every((K) => K <= 0))
          ) {
            var we, Y;
            const K = (((we = l.flip) == null ? void 0 : we.index) || 0) + 1,
              Se = U[K];
            if (Se)
              return {
                data: { index: K, overflows: he },
                reset: { placement: Se },
              };
            let ge =
              (Y = he
                .filter((se) => se.overflows[0] <= 0)
                .sort((se, z) => se.overflows[1] - z.overflows[1])[0]) == null
                ? void 0
                : Y.placement;
            if (!ge)
              switch (C) {
                case "bestFit": {
                  var ie;
                  const se =
                    (ie = he
                      .filter((z) => {
                        if (W) {
                          const ne = Yr(z.placement);
                          return ne === _ || ne === "y";
                        }
                        return !0;
                      })
                      .map((z) => [
                        z.placement,
                        z.overflows
                          .filter((ne) => ne > 0)
                          .reduce((ne, J) => ne + J, 0),
                      ])
                      .sort((z, ne) => z[1] - ne[1])[0]) == null
                      ? void 0
                      : ie[0];
                  se && (ge = se);
                  break;
                }
                case "initialPlacement":
                  ge = d;
                  break;
              }
            if (o !== ge) return { reset: { placement: ge } };
          }
          return {};
        },
      }
    );
  };
function Ly(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width,
  };
}
function Vy(e) {
  return G_.some((t) => e[t] >= 0);
}
const ok = function (e) {
  return (
    e === void 0 && (e = {}),
    {
      name: "hide",
      options: e,
      async fn(t) {
        const { rects: n } = t,
          { strategy: i = "referenceHidden", ...o } = xr(e, t);
        switch (i) {
          case "referenceHidden": {
            const l = await Qo(t, { ...o, elementContext: "reference" }),
              u = Ly(l, n.reference);
            return {
              data: { referenceHiddenOffsets: u, referenceHidden: Vy(u) },
            };
          }
          case "escaped": {
            const l = await Qo(t, { ...o, altBoundary: !0 }),
              u = Ly(l, n.floating);
            return { data: { escapedOffsets: u, escaped: Vy(u) } };
          }
          default:
            return {};
        }
      },
    }
  );
};
async function ak(e, t) {
  const { placement: n, platform: i, elements: o } = e,
    l = await (i.isRTL == null ? void 0 : i.isRTL(o.floating)),
    u = wr(n),
    d = Fi(n),
    f = Yr(n) === "y",
    p = ["left", "top"].includes(u) ? -1 : 1,
    m = l && f ? -1 : 1,
    y = xr(t, e);
  let {
    mainAxis: v,
    crossAxis: C,
    alignmentAxis: k,
  } = typeof y == "number"
    ? { mainAxis: y, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: y.mainAxis || 0,
        crossAxis: y.crossAxis || 0,
        alignmentAxis: y.alignmentAxis,
      };
  return (
    d && typeof k == "number" && (C = d === "end" ? k * -1 : k),
    f ? { x: C * m, y: v * p } : { x: v * p, y: C * m }
  );
}
const lk = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var n, i;
          const { x: o, y: l, placement: u, middlewareData: d } = t,
            f = await ak(t, e);
          return u === ((n = d.offset) == null ? void 0 : n.placement) &&
            (i = d.arrow) != null &&
            i.alignmentOffset
            ? {}
            : { x: o + f.x, y: l + f.y, data: { ...f, placement: u } };
        },
      }
    );
  },
  uk = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: n, y: i, placement: o } = t,
            {
              mainAxis: l = !0,
              crossAxis: u = !1,
              limiter: d = {
                fn: (P) => {
                  let { x: E, y: _ } = P;
                  return { x: E, y: _ };
                },
              },
              ...f
            } = xr(e, t),
            p = { x: n, y: i },
            m = await Qo(t, f),
            y = Yr(wr(o)),
            v = mh(y);
          let C = p[v],
            k = p[y];
          if (l) {
            const P = v === "y" ? "top" : "left",
              E = v === "y" ? "bottom" : "right",
              _ = C + m[P],
              O = C - m[E];
            C = Pf(_, C, O);
          }
          if (u) {
            const P = y === "y" ? "top" : "left",
              E = y === "y" ? "bottom" : "right",
              _ = k + m[P],
              O = k - m[E];
            k = Pf(_, k, O);
          }
          const b = d.fn({ ...t, [v]: C, [y]: k });
          return {
            ...b,
            data: { x: b.x - n, y: b.y - i, enabled: { [v]: l, [y]: u } },
          };
        },
      }
    );
  },
  ck = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(t) {
          const { x: n, y: i, placement: o, rects: l, middlewareData: u } = t,
            { offset: d = 0, mainAxis: f = !0, crossAxis: p = !0 } = xr(e, t),
            m = { x: n, y: i },
            y = Yr(o),
            v = mh(y);
          let C = m[v],
            k = m[y];
          const b = xr(d, t),
            P =
              typeof b == "number"
                ? { mainAxis: b, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...b };
          if (f) {
            const O = v === "y" ? "height" : "width",
              j = l.reference[v] - l.floating[O] + P.mainAxis,
              L = l.reference[v] + l.reference[O] - P.mainAxis;
            C < j ? (C = j) : C > L && (C = L);
          }
          if (p) {
            var E, _;
            const O = v === "y" ? "width" : "height",
              j = ["top", "left"].includes(wr(o)),
              L =
                l.reference[y] -
                l.floating[O] +
                ((j && ((E = u.offset) == null ? void 0 : E[y])) || 0) +
                (j ? 0 : P.crossAxis),
              W =
                l.reference[y] +
                l.reference[O] +
                (j ? 0 : ((_ = u.offset) == null ? void 0 : _[y]) || 0) -
                (j ? P.crossAxis : 0);
            k < L ? (k = L) : k > W && (k = W);
          }
          return { [v]: C, [y]: k };
        },
      }
    );
  },
  dk = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(t) {
          var n, i;
          const { placement: o, rects: l, platform: u, elements: d } = t,
            { apply: f = () => {}, ...p } = xr(e, t),
            m = await Qo(t, p),
            y = wr(o),
            v = Fi(o),
            C = Yr(o) === "y",
            { width: k, height: b } = l.floating;
          let P, E;
          y === "top" || y === "bottom"
            ? ((P = y),
              (E =
                v ===
                ((await (u.isRTL == null ? void 0 : u.isRTL(d.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((E = y), (P = v === "end" ? "top" : "bottom"));
          const _ = b - m.top - m.bottom,
            O = k - m.left - m.right,
            j = Xr(b - m[P], _),
            L = Xr(k - m[E], O),
            W = !t.middlewareData.shift;
          let U = j,
            X = L;
          if (
            ((n = t.middlewareData.shift) != null && n.enabled.x && (X = O),
            (i = t.middlewareData.shift) != null && i.enabled.y && (U = _),
            W && !v)
          ) {
            const he = an(m.left, 0),
              we = an(m.right, 0),
              Y = an(m.top, 0),
              ie = an(m.bottom, 0);
            C
              ? (X =
                  k -
                  2 * (he !== 0 || we !== 0 ? he + we : an(m.left, m.right)))
              : (U =
                  b - 2 * (Y !== 0 || ie !== 0 ? Y + ie : an(m.top, m.bottom)));
          }
          await f({ ...t, availableWidth: X, availableHeight: U });
          const ce = await u.getDimensions(d.floating);
          return k !== ce.width || b !== ce.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function Nu() {
  return typeof window < "u";
}
function zi(e) {
  return X0(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function un(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function nr(e) {
  var t;
  return (t = (X0(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function X0(e) {
  return Nu() ? e instanceof Node || e instanceof un(e).Node : !1;
}
function Vn(e) {
  return Nu() ? e instanceof Element || e instanceof un(e).Element : !1;
}
function Jn(e) {
  return Nu() ? e instanceof HTMLElement || e instanceof un(e).HTMLElement : !1;
}
function Fy(e) {
  return !Nu() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof un(e).ShadowRoot;
}
function fa(e) {
  const { overflow: t, overflowX: n, overflowY: i, display: o } = Fn(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + i + n) &&
    !["inline", "contents"].includes(o)
  );
}
function fk(e) {
  return ["table", "td", "th"].includes(zi(e));
}
function Ru(e) {
  return [":popover-open", ":modal"].some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
function vh(e) {
  const t = xh(),
    n = Vn(e) ? Fn(e) : e;
  return (
    ["transform", "translate", "scale", "rotate", "perspective"].some((i) =>
      n[i] ? n[i] !== "none" : !1
    ) ||
    (n.containerType ? n.containerType !== "normal" : !1) ||
    (!t && (n.backdropFilter ? n.backdropFilter !== "none" : !1)) ||
    (!t && (n.filter ? n.filter !== "none" : !1)) ||
    ["transform", "translate", "scale", "rotate", "perspective", "filter"].some(
      (i) => (n.willChange || "").includes(i)
    ) ||
    ["paint", "layout", "strict", "content"].some((i) =>
      (n.contain || "").includes(i)
    )
  );
}
function hk(e) {
  let t = Jr(e);
  for (; Jn(t) && !ki(t); ) {
    if (vh(t)) return t;
    if (Ru(t)) return null;
    t = Jr(t);
  }
  return null;
}
function xh() {
  return typeof CSS > "u" || !CSS.supports
    ? !1
    : CSS.supports("-webkit-backdrop-filter", "none");
}
function ki(e) {
  return ["html", "body", "#document"].includes(zi(e));
}
function Fn(e) {
  return un(e).getComputedStyle(e);
}
function Du(e) {
  return Vn(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function Jr(e) {
  if (zi(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (Fy(e) && e.host) || nr(e);
  return Fy(t) ? t.host : t;
}
function Y0(e) {
  const t = Jr(e);
  return ki(t)
    ? e.ownerDocument
      ? e.ownerDocument.body
      : e.body
    : Jn(t) && fa(t)
    ? t
    : Y0(t);
}
function qo(e, t, n) {
  var i;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Y0(e),
    l = o === ((i = e.ownerDocument) == null ? void 0 : i.body),
    u = un(o);
  if (l) {
    const d = _f(u);
    return t.concat(
      u,
      u.visualViewport || [],
      fa(o) ? o : [],
      d && n ? qo(d) : []
    );
  }
  return t.concat(o, qo(o, [], n));
}
function _f(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function J0(e) {
  const t = Fn(e);
  let n = parseFloat(t.width) || 0,
    i = parseFloat(t.height) || 0;
  const o = Jn(e),
    l = o ? e.offsetWidth : n,
    u = o ? e.offsetHeight : i,
    d = Zl(n) !== l || Zl(i) !== u;
  return d && ((n = l), (i = u)), { width: n, height: i, $: d };
}
function wh(e) {
  return Vn(e) ? e : e.contextElement;
}
function Ci(e) {
  const t = wh(e);
  if (!Jn(t)) return Kn(1);
  const n = t.getBoundingClientRect(),
    { width: i, height: o, $: l } = J0(t);
  let u = (l ? Zl(n.width) : n.width) / i,
    d = (l ? Zl(n.height) : n.height) / o;
  return (
    (!u || !Number.isFinite(u)) && (u = 1),
    (!d || !Number.isFinite(d)) && (d = 1),
    { x: u, y: d }
  );
}
const pk = Kn(0);
function ew(e) {
  const t = un(e);
  return !xh() || !t.visualViewport
    ? pk
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function mk(e, t, n) {
  return t === void 0 && (t = !1), !n || (t && n !== un(e)) ? !1 : t;
}
function Ns(e, t, n, i) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(),
    l = wh(e);
  let u = Kn(1);
  t && (i ? Vn(i) && (u = Ci(i)) : (u = Ci(e)));
  const d = mk(l, n, i) ? ew(l) : Kn(0);
  let f = (o.left + d.x) / u.x,
    p = (o.top + d.y) / u.y,
    m = o.width / u.x,
    y = o.height / u.y;
  if (l) {
    const v = un(l),
      C = i && Vn(i) ? un(i) : i;
    let k = v,
      b = _f(k);
    for (; b && i && C !== k; ) {
      const P = Ci(b),
        E = b.getBoundingClientRect(),
        _ = Fn(b),
        O = E.left + (b.clientLeft + parseFloat(_.paddingLeft)) * P.x,
        j = E.top + (b.clientTop + parseFloat(_.paddingTop)) * P.y;
      (f *= P.x),
        (p *= P.y),
        (m *= P.x),
        (y *= P.y),
        (f += O),
        (p += j),
        (k = un(b)),
        (b = _f(k));
    }
  }
  return Yl({ width: m, height: y, x: f, y: p });
}
function Sh(e, t) {
  const n = Du(e).scrollLeft;
  return t ? t.left + n : Ns(nr(e)).left + n;
}
function tw(e, t, n) {
  n === void 0 && (n = !1);
  const i = e.getBoundingClientRect(),
    o = i.left + t.scrollLeft - (n ? 0 : Sh(e, i)),
    l = i.top + t.scrollTop;
  return { x: o, y: l };
}
function gk(e) {
  let { elements: t, rect: n, offsetParent: i, strategy: o } = e;
  const l = o === "fixed",
    u = nr(i),
    d = t ? Ru(t.floating) : !1;
  if (i === u || (d && l)) return n;
  let f = { scrollLeft: 0, scrollTop: 0 },
    p = Kn(1);
  const m = Kn(0),
    y = Jn(i);
  if (
    (y || (!y && !l)) &&
    ((zi(i) !== "body" || fa(u)) && (f = Du(i)), Jn(i))
  ) {
    const C = Ns(i);
    (p = Ci(i)), (m.x = C.x + i.clientLeft), (m.y = C.y + i.clientTop);
  }
  const v = u && !y && !l ? tw(u, f, !0) : Kn(0);
  return {
    width: n.width * p.x,
    height: n.height * p.y,
    x: n.x * p.x - f.scrollLeft * p.x + m.x + v.x,
    y: n.y * p.y - f.scrollTop * p.y + m.y + v.y,
  };
}
function yk(e) {
  return Array.from(e.getClientRects());
}
function vk(e) {
  const t = nr(e),
    n = Du(e),
    i = e.ownerDocument.body,
    o = an(t.scrollWidth, t.clientWidth, i.scrollWidth, i.clientWidth),
    l = an(t.scrollHeight, t.clientHeight, i.scrollHeight, i.clientHeight);
  let u = -n.scrollLeft + Sh(e);
  const d = -n.scrollTop;
  return (
    Fn(i).direction === "rtl" && (u += an(t.clientWidth, i.clientWidth) - o),
    { width: o, height: l, x: u, y: d }
  );
}
function xk(e, t) {
  const n = un(e),
    i = nr(e),
    o = n.visualViewport;
  let l = i.clientWidth,
    u = i.clientHeight,
    d = 0,
    f = 0;
  if (o) {
    (l = o.width), (u = o.height);
    const p = xh();
    (!p || (p && t === "fixed")) && ((d = o.offsetLeft), (f = o.offsetTop));
  }
  return { width: l, height: u, x: d, y: f };
}
function wk(e, t) {
  const n = Ns(e, !0, t === "fixed"),
    i = n.top + e.clientTop,
    o = n.left + e.clientLeft,
    l = Jn(e) ? Ci(e) : Kn(1),
    u = e.clientWidth * l.x,
    d = e.clientHeight * l.y,
    f = o * l.x,
    p = i * l.y;
  return { width: u, height: d, x: f, y: p };
}
function zy(e, t, n) {
  let i;
  if (t === "viewport") i = xk(e, n);
  else if (t === "document") i = vk(nr(e));
  else if (Vn(t)) i = wk(t, n);
  else {
    const o = ew(e);
    i = { x: t.x - o.x, y: t.y - o.y, width: t.width, height: t.height };
  }
  return Yl(i);
}
function nw(e, t) {
  const n = Jr(e);
  return n === t || !Vn(n) || ki(n)
    ? !1
    : Fn(n).position === "fixed" || nw(n, t);
}
function Sk(e, t) {
  const n = t.get(e);
  if (n) return n;
  let i = qo(e, [], !1).filter((d) => Vn(d) && zi(d) !== "body"),
    o = null;
  const l = Fn(e).position === "fixed";
  let u = l ? Jr(e) : e;
  for (; Vn(u) && !ki(u); ) {
    const d = Fn(u),
      f = vh(u);
    !f && d.position === "fixed" && (o = null),
      (
        l
          ? !f && !o
          : (!f &&
              d.position === "static" &&
              !!o &&
              ["absolute", "fixed"].includes(o.position)) ||
            (fa(u) && !f && nw(e, u))
      )
        ? (i = i.filter((m) => m !== u))
        : (o = d),
      (u = Jr(u));
  }
  return t.set(e, i), i;
}
function bk(e) {
  let { element: t, boundary: n, rootBoundary: i, strategy: o } = e;
  const u = [
      ...(n === "clippingAncestors"
        ? Ru(t)
          ? []
          : Sk(t, this._c)
        : [].concat(n)),
      i,
    ],
    d = u[0],
    f = u.reduce((p, m) => {
      const y = zy(t, m, o);
      return (
        (p.top = an(y.top, p.top)),
        (p.right = Xr(y.right, p.right)),
        (p.bottom = Xr(y.bottom, p.bottom)),
        (p.left = an(y.left, p.left)),
        p
      );
    }, zy(t, d, o));
  return {
    width: f.right - f.left,
    height: f.bottom - f.top,
    x: f.left,
    y: f.top,
  };
}
function Ck(e) {
  const { width: t, height: n } = J0(e);
  return { width: t, height: n };
}
function Pk(e, t, n) {
  const i = Jn(t),
    o = nr(t),
    l = n === "fixed",
    u = Ns(e, !0, l, t);
  let d = { scrollLeft: 0, scrollTop: 0 };
  const f = Kn(0);
  if (i || (!i && !l))
    if (((zi(t) !== "body" || fa(o)) && (d = Du(t)), i)) {
      const v = Ns(t, !0, l, t);
      (f.x = v.x + t.clientLeft), (f.y = v.y + t.clientTop);
    } else o && (f.x = Sh(o));
  const p = o && !i && !l ? tw(o, d) : Kn(0),
    m = u.left + d.scrollLeft - f.x - p.x,
    y = u.top + d.scrollTop - f.y - p.y;
  return { x: m, y, width: u.width, height: u.height };
}
function Qd(e) {
  return Fn(e).position === "static";
}
function By(e, t) {
  if (!Jn(e) || Fn(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return nr(e) === n && (n = n.ownerDocument.body), n;
}
function rw(e, t) {
  const n = un(e);
  if (Ru(e)) return n;
  if (!Jn(e)) {
    let o = Jr(e);
    for (; o && !ki(o); ) {
      if (Vn(o) && !Qd(o)) return o;
      o = Jr(o);
    }
    return n;
  }
  let i = By(e, t);
  for (; i && fk(i) && Qd(i); ) i = By(i, t);
  return i && ki(i) && Qd(i) && !vh(i) ? n : i || hk(e) || n;
}
const Tk = async function (e) {
  const t = this.getOffsetParent || rw,
    n = this.getDimensions,
    i = await n(e.floating);
  return {
    reference: Pk(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: i.width, height: i.height },
  };
};
function _k(e) {
  return Fn(e).direction === "rtl";
}
const kk = {
  convertOffsetParentRelativeRectToViewportRelativeRect: gk,
  getDocumentElement: nr,
  getClippingRect: bk,
  getOffsetParent: rw,
  getElementRects: Tk,
  getClientRects: yk,
  getDimensions: Ck,
  getScale: Ci,
  isElement: Vn,
  isRTL: _k,
};
function sw(e, t) {
  return (
    e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
  );
}
function Ek(e, t) {
  let n = null,
    i;
  const o = nr(e);
  function l() {
    var d;
    clearTimeout(i), (d = n) == null || d.disconnect(), (n = null);
  }
  function u(d, f) {
    d === void 0 && (d = !1), f === void 0 && (f = 1), l();
    const p = e.getBoundingClientRect(),
      { left: m, top: y, width: v, height: C } = p;
    if ((d || t(), !v || !C)) return;
    const k = jl(y),
      b = jl(o.clientWidth - (m + v)),
      P = jl(o.clientHeight - (y + C)),
      E = jl(m),
      O = {
        rootMargin: -k + "px " + -b + "px " + -P + "px " + -E + "px",
        threshold: an(0, Xr(1, f)) || 1,
      };
    let j = !0;
    function L(W) {
      const U = W[0].intersectionRatio;
      if (U !== f) {
        if (!j) return u();
        U
          ? u(!1, U)
          : (i = setTimeout(() => {
              u(!1, 1e-7);
            }, 1e3));
      }
      U === 1 && !sw(p, e.getBoundingClientRect()) && u(), (j = !1);
    }
    try {
      n = new IntersectionObserver(L, { ...O, root: o.ownerDocument });
    } catch {
      n = new IntersectionObserver(L, O);
    }
    n.observe(e);
  }
  return u(!0), l;
}
function Ak(e, t, n, i) {
  i === void 0 && (i = {});
  const {
      ancestorScroll: o = !0,
      ancestorResize: l = !0,
      elementResize: u = typeof ResizeObserver == "function",
      layoutShift: d = typeof IntersectionObserver == "function",
      animationFrame: f = !1,
    } = i,
    p = wh(e),
    m = o || l ? [...(p ? qo(p) : []), ...qo(t)] : [];
  m.forEach((E) => {
    o && E.addEventListener("scroll", n, { passive: !0 }),
      l && E.addEventListener("resize", n);
  });
  const y = p && d ? Ek(p, n) : null;
  let v = -1,
    C = null;
  u &&
    ((C = new ResizeObserver((E) => {
      let [_] = E;
      _ &&
        _.target === p &&
        C &&
        (C.unobserve(t),
        cancelAnimationFrame(v),
        (v = requestAnimationFrame(() => {
          var O;
          (O = C) == null || O.observe(t);
        }))),
        n();
    })),
    p && !f && C.observe(p),
    C.observe(t));
  let k,
    b = f ? Ns(e) : null;
  f && P();
  function P() {
    const E = Ns(e);
    b && !sw(b, E) && n(), (b = E), (k = requestAnimationFrame(P));
  }
  return (
    n(),
    () => {
      var E;
      m.forEach((_) => {
        o && _.removeEventListener("scroll", n),
          l && _.removeEventListener("resize", n);
      }),
        y?.(),
        (E = C) == null || E.disconnect(),
        (C = null),
        f && cancelAnimationFrame(k);
    }
  );
}
const Nk = lk,
  Rk = uk,
  Dk = ik,
  Ok = dk,
  Mk = ok,
  Uy = sk,
  jk = ck,
  Ik = (e, t, n) => {
    const i = new Map(),
      o = { platform: kk, ...n },
      l = { ...o.platform, _c: i };
    return rk(e, t, { ...o, platform: l });
  };
var Ul = typeof document < "u" ? S.useLayoutEffect : S.useEffect;
function Jl(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, i, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (i = n; i-- !== 0; ) if (!Jl(e[i], t[i])) return !1;
      return !0;
    }
    if (((o = Object.keys(e)), (n = o.length), n !== Object.keys(t).length))
      return !1;
    for (i = n; i-- !== 0; ) if (!{}.hasOwnProperty.call(t, o[i])) return !1;
    for (i = n; i-- !== 0; ) {
      const l = o[i];
      if (!(l === "_owner" && e.$$typeof) && !Jl(e[l], t[l])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function iw(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function $y(e, t) {
  const n = iw(e);
  return Math.round(t * n) / n;
}
function qd(e) {
  const t = S.useRef(e);
  return (
    Ul(() => {
      t.current = e;
    }),
    t
  );
}
function Lk(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: i = [],
      platform: o,
      elements: { reference: l, floating: u } = {},
      transform: d = !0,
      whileElementsMounted: f,
      open: p,
    } = e,
    [m, y] = S.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [v, C] = S.useState(i);
  Jl(v, i) || C(i);
  const [k, b] = S.useState(null),
    [P, E] = S.useState(null),
    _ = S.useCallback((z) => {
      z !== W.current && ((W.current = z), b(z));
    }, []),
    O = S.useCallback((z) => {
      z !== U.current && ((U.current = z), E(z));
    }, []),
    j = l || k,
    L = u || P,
    W = S.useRef(null),
    U = S.useRef(null),
    X = S.useRef(m),
    ce = f != null,
    he = qd(f),
    we = qd(o),
    Y = qd(p),
    ie = S.useCallback(() => {
      if (!W.current || !U.current) return;
      const z = { placement: t, strategy: n, middleware: v };
      we.current && (z.platform = we.current),
        Ik(W.current, U.current, z).then((ne) => {
          const J = { ...ne, isPositioned: Y.current !== !1 };
          K.current &&
            !Jl(X.current, J) &&
            ((X.current = J),
            Tu.flushSync(() => {
              y(J);
            }));
        });
    }, [v, t, n, we, Y]);
  Ul(() => {
    p === !1 &&
      X.current.isPositioned &&
      ((X.current.isPositioned = !1), y((z) => ({ ...z, isPositioned: !1 })));
  }, [p]);
  const K = S.useRef(!1);
  Ul(
    () => (
      (K.current = !0),
      () => {
        K.current = !1;
      }
    ),
    []
  ),
    Ul(() => {
      if ((j && (W.current = j), L && (U.current = L), j && L)) {
        if (he.current) return he.current(j, L, ie);
        ie();
      }
    }, [j, L, ie, he, ce]);
  const Se = S.useMemo(
      () => ({ reference: W, floating: U, setReference: _, setFloating: O }),
      [_, O]
    ),
    ge = S.useMemo(() => ({ reference: j, floating: L }), [j, L]),
    se = S.useMemo(() => {
      const z = { position: n, left: 0, top: 0 };
      if (!ge.floating) return z;
      const ne = $y(ge.floating, m.x),
        J = $y(ge.floating, m.y);
      return d
        ? {
            ...z,
            transform: "translate(" + ne + "px, " + J + "px)",
            ...(iw(ge.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: n, left: ne, top: J };
    }, [n, d, ge.floating, m.x, m.y]);
  return S.useMemo(
    () => ({ ...m, update: ie, refs: Se, elements: ge, floatingStyles: se }),
    [m, ie, Se, ge, se]
  );
}
const Vk = (e) => {
    function t(n) {
      return {}.hasOwnProperty.call(n, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(n) {
        const { element: i, padding: o } = typeof e == "function" ? e(n) : e;
        return i && t(i)
          ? i.current != null
            ? Uy({ element: i.current, padding: o }).fn(n)
            : {}
          : i
          ? Uy({ element: i, padding: o }).fn(n)
          : {};
      },
    };
  },
  Fk = (e, t) => ({ ...Nk(e), options: [e, t] }),
  zk = (e, t) => ({ ...Rk(e), options: [e, t] }),
  Bk = (e, t) => ({ ...jk(e), options: [e, t] }),
  Uk = (e, t) => ({ ...Dk(e), options: [e, t] }),
  $k = (e, t) => ({ ...Ok(e), options: [e, t] }),
  Wk = (e, t) => ({ ...Mk(e), options: [e, t] }),
  Hk = (e, t) => ({ ...Vk(e), options: [e, t] });
var Qk = "Arrow",
  ow = S.forwardRef((e, t) => {
    const { children: n, width: i = 10, height: o = 5, ...l } = e;
    return w.jsx(jt.svg, {
      ...l,
      ref: t,
      width: i,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : w.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
ow.displayName = Qk;
var qk = ow;
function aw(e) {
  const [t, n] = S.useState(void 0);
  return (
    As(() => {
      if (e) {
        n({ width: e.offsetWidth, height: e.offsetHeight });
        const i = new ResizeObserver((o) => {
          if (!Array.isArray(o) || !o.length) return;
          const l = o[0];
          let u, d;
          if ("borderBoxSize" in l) {
            const f = l.borderBoxSize,
              p = Array.isArray(f) ? f[0] : f;
            (u = p.inlineSize), (d = p.blockSize);
          } else (u = e.offsetWidth), (d = e.offsetHeight);
          n({ width: u, height: d });
        });
        return i.observe(e, { box: "border-box" }), () => i.unobserve(e);
      } else n(void 0);
    }, [e]),
    t
  );
}
var lw = "Popper",
  [uw, cw] = da(lw),
  [KI, dw] = uw(lw),
  fw = "PopperAnchor",
  hw = S.forwardRef((e, t) => {
    const { __scopePopper: n, virtualRef: i, ...o } = e,
      l = dw(fw, n),
      u = S.useRef(null),
      d = Sn(t, u);
    return (
      S.useEffect(() => {
        l.onAnchorChange(i?.current || u.current);
      }),
      i ? null : w.jsx(jt.div, { ...o, ref: d })
    );
  });
hw.displayName = fw;
var bh = "PopperContent",
  [Kk, Gk] = uw(bh),
  pw = S.forwardRef((e, t) => {
    const {
        __scopePopper: n,
        side: i = "bottom",
        sideOffset: o = 0,
        align: l = "center",
        alignOffset: u = 0,
        arrowPadding: d = 0,
        avoidCollisions: f = !0,
        collisionBoundary: p = [],
        collisionPadding: m = 0,
        sticky: y = "partial",
        hideWhenDetached: v = !1,
        updatePositionStrategy: C = "optimized",
        onPlaced: k,
        ...b
      } = e,
      P = dw(bh, n),
      [E, _] = S.useState(null),
      O = Sn(t, (Ve) => _(Ve)),
      [j, L] = S.useState(null),
      W = aw(j),
      U = W?.width ?? 0,
      X = W?.height ?? 0,
      ce = i + (l !== "center" ? "-" + l : ""),
      he =
        typeof m == "number"
          ? m
          : { top: 0, right: 0, bottom: 0, left: 0, ...m },
      we = Array.isArray(p) ? p : [p],
      Y = we.length > 0,
      ie = { padding: he, boundary: we.filter(Xk), altBoundary: Y },
      {
        refs: K,
        floatingStyles: Se,
        placement: ge,
        isPositioned: se,
        middlewareData: z,
      } = Lk({
        strategy: "fixed",
        placement: ce,
        whileElementsMounted: (...Ve) =>
          Ak(...Ve, { animationFrame: C === "always" }),
        elements: { reference: P.anchor },
        middleware: [
          Fk({ mainAxis: o + X, alignmentAxis: u }),
          f &&
            zk({
              mainAxis: !0,
              crossAxis: !1,
              limiter: y === "partial" ? Bk() : void 0,
              ...ie,
            }),
          f && Uk({ ...ie }),
          $k({
            ...ie,
            apply: ({
              elements: Ve,
              rects: ze,
              availableWidth: He,
              availableHeight: Pt,
            }) => {
              const { width: Bn, height: os } = ze.reference,
                Cn = Ve.floating.style;
              Cn.setProperty("--radix-popper-available-width", `${He}px`),
                Cn.setProperty("--radix-popper-available-height", `${Pt}px`),
                Cn.setProperty("--radix-popper-anchor-width", `${Bn}px`),
                Cn.setProperty("--radix-popper-anchor-height", `${os}px`);
            },
          }),
          j && Hk({ element: j, padding: d }),
          Yk({ arrowWidth: U, arrowHeight: X }),
          v && Wk({ strategy: "referenceHidden", ...ie }),
        ],
      }),
      [ne, J] = yw(ge),
      D = Yn(k);
    As(() => {
      se && D?.();
    }, [se, D]);
    const $ = z.arrow?.x,
      _e = z.arrow?.y,
      Ne = z.arrow?.centerOffset !== 0,
      [Ie, Le] = S.useState();
    return (
      As(() => {
        E && Le(window.getComputedStyle(E).zIndex);
      }, [E]),
      w.jsx("div", {
        ref: K.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Se,
          transform: se ? Se.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: Ie,
          "--radix-popper-transform-origin": [
            z.transformOrigin?.x,
            z.transformOrigin?.y,
          ].join(" "),
          ...(z.hide?.referenceHidden && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: e.dir,
        children: w.jsx(Kk, {
          scope: n,
          placedSide: ne,
          onArrowChange: L,
          arrowX: $,
          arrowY: _e,
          shouldHideArrow: Ne,
          children: w.jsx(jt.div, {
            "data-side": ne,
            "data-align": J,
            ...b,
            ref: O,
            style: { ...b.style, animation: se ? void 0 : "none" },
          }),
        }),
      })
    );
  });
pw.displayName = bh;
var mw = "PopperArrow",
  Zk = { top: "bottom", right: "left", bottom: "top", left: "right" },
  gw = S.forwardRef(function (t, n) {
    const { __scopePopper: i, ...o } = t,
      l = Gk(mw, i),
      u = Zk[l.placedSide];
    return w.jsx("span", {
      ref: l.onArrowChange,
      style: {
        position: "absolute",
        left: l.arrowX,
        top: l.arrowY,
        [u]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[l.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[l.placedSide],
        visibility: l.shouldHideArrow ? "hidden" : void 0,
      },
      children: w.jsx(qk, {
        ...o,
        ref: n,
        style: { ...o.style, display: "block" },
      }),
    });
  });
gw.displayName = mw;
function Xk(e) {
  return e !== null;
}
var Yk = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    const { placement: n, rects: i, middlewareData: o } = t,
      u = o.arrow?.centerOffset !== 0,
      d = u ? 0 : e.arrowWidth,
      f = u ? 0 : e.arrowHeight,
      [p, m] = yw(n),
      y = { start: "0%", center: "50%", end: "100%" }[m],
      v = (o.arrow?.x ?? 0) + d / 2,
      C = (o.arrow?.y ?? 0) + f / 2;
    let k = "",
      b = "";
    return (
      p === "bottom"
        ? ((k = u ? y : `${v}px`), (b = `${-f}px`))
        : p === "top"
        ? ((k = u ? y : `${v}px`), (b = `${i.floating.height + f}px`))
        : p === "right"
        ? ((k = `${-f}px`), (b = u ? y : `${C}px`))
        : p === "left" &&
          ((k = `${i.floating.width + f}px`), (b = u ? y : `${C}px`)),
      { data: { x: k, y: b } }
    );
  },
});
function yw(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
var Jk = hw,
  eE = pw,
  tE = gw,
  [Ou] = da("Tooltip", [cw]),
  Ch = cw(),
  vw = "TooltipProvider",
  nE = 700,
  Wy = "tooltip.open",
  [rE, xw] = Ou(vw),
  ww = (e) => {
    const {
        __scopeTooltip: t,
        delayDuration: n = nE,
        skipDelayDuration: i = 300,
        disableHoverableContent: o = !1,
        children: l,
      } = e,
      u = S.useRef(!0),
      d = S.useRef(!1),
      f = S.useRef(0);
    return (
      S.useEffect(() => {
        const p = f.current;
        return () => window.clearTimeout(p);
      }, []),
      w.jsx(rE, {
        scope: t,
        isOpenDelayedRef: u,
        delayDuration: n,
        onOpen: S.useCallback(() => {
          window.clearTimeout(f.current), (u.current = !1);
        }, []),
        onClose: S.useCallback(() => {
          window.clearTimeout(f.current),
            (f.current = window.setTimeout(() => (u.current = !0), i));
        }, [i]),
        isPointerInTransitRef: d,
        onPointerInTransitChange: S.useCallback((p) => {
          d.current = p;
        }, []),
        disableHoverableContent: o,
        children: l,
      })
    );
  };
ww.displayName = vw;
var Sw = "Tooltip",
  [GI, Mu] = Ou(Sw),
  kf = "TooltipTrigger",
  sE = S.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...i } = e,
      o = Mu(kf, n),
      l = xw(kf, n),
      u = Ch(n),
      d = S.useRef(null),
      f = Sn(t, d, o.onTriggerChange),
      p = S.useRef(!1),
      m = S.useRef(!1),
      y = S.useCallback(() => (p.current = !1), []);
    return (
      S.useEffect(
        () => () => document.removeEventListener("pointerup", y),
        [y]
      ),
      w.jsx(Jk, {
        asChild: !0,
        ...u,
        children: w.jsx(jt.button, {
          "aria-describedby": o.open ? o.contentId : void 0,
          "data-state": o.stateAttribute,
          ...i,
          ref: f,
          onPointerMove: yt(e.onPointerMove, (v) => {
            v.pointerType !== "touch" &&
              !m.current &&
              !l.isPointerInTransitRef.current &&
              (o.onTriggerEnter(), (m.current = !0));
          }),
          onPointerLeave: yt(e.onPointerLeave, () => {
            o.onTriggerLeave(), (m.current = !1);
          }),
          onPointerDown: yt(e.onPointerDown, () => {
            o.open && o.onClose(),
              (p.current = !0),
              document.addEventListener("pointerup", y, { once: !0 });
          }),
          onFocus: yt(e.onFocus, () => {
            p.current || o.onOpen();
          }),
          onBlur: yt(e.onBlur, o.onClose),
          onClick: yt(e.onClick, o.onClose),
        }),
      })
    );
  });
sE.displayName = kf;
var iE = "TooltipPortal",
  [ZI, oE] = Ou(iE, { forceMount: void 0 }),
  Ei = "TooltipContent",
  bw = S.forwardRef((e, t) => {
    const n = oE(Ei, e.__scopeTooltip),
      { forceMount: i = n.forceMount, side: o = "top", ...l } = e,
      u = Mu(Ei, e.__scopeTooltip);
    return w.jsx(_u, {
      present: i || u.open,
      children: u.disableHoverableContent
        ? w.jsx(Cw, { side: o, ...l, ref: t })
        : w.jsx(aE, { side: o, ...l, ref: t }),
    });
  }),
  aE = S.forwardRef((e, t) => {
    const n = Mu(Ei, e.__scopeTooltip),
      i = xw(Ei, e.__scopeTooltip),
      o = S.useRef(null),
      l = Sn(t, o),
      [u, d] = S.useState(null),
      { trigger: f, onClose: p } = n,
      m = o.current,
      { onPointerInTransitChange: y } = i,
      v = S.useCallback(() => {
        d(null), y(!1);
      }, [y]),
      C = S.useCallback(
        (k, b) => {
          const P = k.currentTarget,
            E = { x: k.clientX, y: k.clientY },
            _ = fE(E, P.getBoundingClientRect()),
            O = hE(E, _),
            j = pE(b.getBoundingClientRect()),
            L = gE([...O, ...j]);
          d(L), y(!0);
        },
        [y]
      );
    return (
      S.useEffect(() => () => v(), [v]),
      S.useEffect(() => {
        if (f && m) {
          const k = (P) => C(P, m),
            b = (P) => C(P, f);
          return (
            f.addEventListener("pointerleave", k),
            m.addEventListener("pointerleave", b),
            () => {
              f.removeEventListener("pointerleave", k),
                m.removeEventListener("pointerleave", b);
            }
          );
        }
      }, [f, m, C, v]),
      S.useEffect(() => {
        if (u) {
          const k = (b) => {
            const P = b.target,
              E = { x: b.clientX, y: b.clientY },
              _ = f?.contains(P) || m?.contains(P),
              O = !mE(E, u);
            _ ? v() : O && (v(), p());
          };
          return (
            document.addEventListener("pointermove", k),
            () => document.removeEventListener("pointermove", k)
          );
        }
      }, [f, m, u, p, v]),
      w.jsx(Cw, { ...e, ref: l })
    );
  }),
  [lE, uE] = Ou(Sw, { isInside: !1 }),
  cE = yT("TooltipContent"),
  Cw = S.forwardRef((e, t) => {
    const {
        __scopeTooltip: n,
        children: i,
        "aria-label": o,
        onEscapeKeyDown: l,
        onPointerDownOutside: u,
        ...d
      } = e,
      f = Mu(Ei, n),
      p = Ch(n),
      { onClose: m } = f;
    return (
      S.useEffect(
        () => (
          document.addEventListener(Wy, m),
          () => document.removeEventListener(Wy, m)
        ),
        [m]
      ),
      S.useEffect(() => {
        if (f.trigger) {
          const y = (v) => {
            v.target?.contains(f.trigger) && m();
          };
          return (
            window.addEventListener("scroll", y, { capture: !0 }),
            () => window.removeEventListener("scroll", y, { capture: !0 })
          );
        }
      }, [f.trigger, m]),
      w.jsx(uh, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: l,
        onPointerDownOutside: u,
        onFocusOutside: (y) => y.preventDefault(),
        onDismiss: m,
        children: w.jsxs(eE, {
          "data-state": f.stateAttribute,
          ...p,
          ...d,
          ref: t,
          style: {
            ...d.style,
            "--radix-tooltip-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width":
              "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height":
              "var(--radix-popper-anchor-height)",
          },
          children: [
            w.jsx(cE, { children: i }),
            w.jsx(lE, {
              scope: n,
              isInside: !0,
              children: w.jsx(VT, {
                id: f.contentId,
                role: "tooltip",
                children: o || i,
              }),
            }),
          ],
        }),
      })
    );
  });
bw.displayName = Ei;
var Pw = "TooltipArrow",
  dE = S.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...i } = e,
      o = Ch(n);
    return uE(Pw, n).isInside ? null : w.jsx(tE, { ...o, ...i, ref: t });
  });
dE.displayName = Pw;
function fE(e, t) {
  const n = Math.abs(t.top - e.y),
    i = Math.abs(t.bottom - e.y),
    o = Math.abs(t.right - e.x),
    l = Math.abs(t.left - e.x);
  switch (Math.min(n, i, o, l)) {
    case l:
      return "left";
    case o:
      return "right";
    case n:
      return "top";
    case i:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function hE(e, t, n = 5) {
  const i = [];
  switch (t) {
    case "top":
      i.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
      break;
    case "bottom":
      i.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
      break;
    case "left":
      i.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
      break;
    case "right":
      i.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
      break;
  }
  return i;
}
function pE(e) {
  const { top: t, right: n, bottom: i, left: o } = e;
  return [
    { x: o, y: t },
    { x: n, y: t },
    { x: n, y: i },
    { x: o, y: i },
  ];
}
function mE(e, t) {
  const { x: n, y: i } = e;
  let o = !1;
  for (let l = 0, u = t.length - 1; l < t.length; u = l++) {
    const d = t[l].x,
      f = t[l].y,
      p = t[u].x,
      m = t[u].y;
    f > i != m > i && n < ((p - d) * (i - f)) / (m - f) + d && (o = !o);
  }
  return o;
}
function gE(e) {
  const t = e.slice();
  return (
    t.sort((n, i) =>
      n.x < i.x ? -1 : n.x > i.x ? 1 : n.y < i.y ? -1 : n.y > i.y ? 1 : 0
    ),
    yE(t)
  );
}
function yE(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let i = 0; i < e.length; i++) {
    const o = e[i];
    for (; t.length >= 2; ) {
      const l = t[t.length - 1],
        u = t[t.length - 2];
      if ((l.x - u.x) * (o.y - u.y) >= (l.y - u.y) * (o.x - u.x)) t.pop();
      else break;
    }
    t.push(o);
  }
  t.pop();
  const n = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const o = e[i];
    for (; n.length >= 2; ) {
      const l = n[n.length - 1],
        u = n[n.length - 2];
      if ((l.x - u.x) * (o.y - u.y) >= (l.y - u.y) * (o.x - u.x)) n.pop();
      else break;
    }
    n.push(o);
  }
  return (
    n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y
      ? t
      : t.concat(n)
  );
}
var vE = ww,
  Tw = bw;
const xE = vE,
  wE = S.forwardRef(({ className: e, sideOffset: t = 4, ...n }, i) =>
    w.jsx(Tw, {
      ref: i,
      sideOffset: t,
      className: dt(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-tooltip-content-transform-origin]",
        e
      ),
      ...n,
    })
  );
wE.displayName = Tw.displayName;
const Rs = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx("div", {
    ref: n,
    className: dt(
      "shadcn-card rounded-xl border bg-card border-card-border text-card-foreground shadow-sm",
      e
    ),
    ...t,
  })
);
Rs.displayName = "Card";
const SE = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx("div", {
    ref: n,
    className: dt("flex flex-col space-y-1.5 p-6", e),
    ...t,
  })
);
SE.displayName = "CardHeader";
const bE = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx("div", {
    ref: n,
    className: dt("text-2xl font-semibold leading-none tracking-tight", e),
    ...t,
  })
);
bE.displayName = "CardTitle";
const CE = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx("div", {
    ref: n,
    className: dt("text-sm text-muted-foreground", e),
    ...t,
  })
);
CE.displayName = "CardDescription";
const _w = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx("div", { ref: n, className: dt("p-6 pt-0", e), ...t })
);
_w.displayName = "CardContent";
const PE = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx("div", { ref: n, className: dt("flex items-center p-6 pt-0", e), ...t })
);
PE.displayName = "CardFooter";
function TE() {
  return w.jsx("div", {
    className:
      "min-h-screen w-full flex items-center justify-center bg-gray-50",
    children: w.jsx(Rs, {
      className: "w-full max-w-md mx-4",
      children: w.jsxs(_w, {
        className: "pt-6",
        children: [
          w.jsxs("div", {
            className: "flex mb-4 gap-2",
            children: [
              w.jsx(o_, { className: "h-8 w-8 text-red-500" }),
              w.jsx("h1", {
                className: "text-2xl font-bold text-gray-900",
                children: "404 Page Not Found",
              }),
            ],
          }),
          w.jsx("p", {
            className: "mt-4 text-sm text-gray-600",
            children: "Did you forget to add the page to the router?",
          }),
        ],
      }),
    }),
  });
}
function _E(e) {
  if (typeof Proxy > "u") return e;
  const t = new Map(),
    n = (...i) => e(...i);
  return new Proxy(n, {
    get: (i, o) =>
      o === "create" ? e : (t.has(o) || t.set(o, e(o)), t.get(o)),
  });
}
function ju(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
const Ef = (e) => Array.isArray(e);
function kw(e, t) {
  if (!Array.isArray(t)) return !1;
  const n = t.length;
  if (n !== e.length) return !1;
  for (let i = 0; i < n; i++) if (t[i] !== e[i]) return !1;
  return !0;
}
function Ko(e) {
  return typeof e == "string" || Array.isArray(e);
}
function Hy(e) {
  const t = [{}, {}];
  return (
    e?.values.forEach((n, i) => {
      (t[0][i] = n.get()), (t[1][i] = n.getVelocity());
    }),
    t
  );
}
function Ph(e, t, n, i) {
  if (typeof t == "function") {
    const [o, l] = Hy(i);
    t = t(n !== void 0 ? n : e.custom, o, l);
  }
  if (
    (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function")
  ) {
    const [o, l] = Hy(i);
    t = t(n !== void 0 ? n : e.custom, o, l);
  }
  return t;
}
function Iu(e, t, n) {
  const i = e.getProps();
  return Ph(i, t, n !== void 0 ? n : i.custom, e);
}
const Th = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  _h = ["initial", ...Th],
  ha = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  js = new Set(ha),
  yr = (e) => e * 1e3,
  vr = (e) => e / 1e3,
  kE = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  EE = (e) => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  AE = { type: "keyframes", duration: 0.8 },
  NE = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  RE = (e, { keyframes: t }) =>
    t.length > 2
      ? AE
      : js.has(e)
      ? e.startsWith("scale")
        ? EE(t[1])
        : kE
      : NE;
function kh(e, t) {
  return e ? e[t] || e.default || e : void 0;
}
const DE = { useManualTiming: !1 },
  OE = (e) => e !== null;
function Lu(e, { repeat: t, repeatType: n = "loop" }, i) {
  const o = e.filter(OE),
    l = t && n !== "loop" && t % 2 === 1 ? 0 : o.length - 1;
  return !l || i === void 0 ? o[l] : i;
}
const Ut = (e) => e;
let Ew = Ut;
function ME(e) {
  let t = new Set(),
    n = new Set(),
    i = !1,
    o = !1;
  const l = new WeakSet();
  let u = { delta: 0, timestamp: 0, isProcessing: !1 };
  function d(p) {
    l.has(p) && (f.schedule(p), e()), p(u);
  }
  const f = {
    schedule: (p, m = !1, y = !1) => {
      const C = y && i ? t : n;
      return m && l.add(p), C.has(p) || C.add(p), p;
    },
    cancel: (p) => {
      n.delete(p), l.delete(p);
    },
    process: (p) => {
      if (((u = p), i)) {
        o = !0;
        return;
      }
      (i = !0),
        ([t, n] = [n, t]),
        n.clear(),
        t.forEach(d),
        (i = !1),
        o && ((o = !1), f.process(p));
    },
  };
  return f;
}
const Il = [
    "read",
    "resolveKeyframes",
    "update",
    "preRender",
    "render",
    "postRender",
  ],
  jE = 40;
function Aw(e, t) {
  let n = !1,
    i = !0;
  const o = { delta: 0, timestamp: 0, isProcessing: !1 },
    l = () => (n = !0),
    u = Il.reduce((E, _) => ((E[_] = ME(l)), E), {}),
    {
      read: d,
      resolveKeyframes: f,
      update: p,
      preRender: m,
      render: y,
      postRender: v,
    } = u,
    C = () => {
      const E = performance.now();
      (n = !1),
        (o.delta = i ? 1e3 / 60 : Math.max(Math.min(E - o.timestamp, jE), 1)),
        (o.timestamp = E),
        (o.isProcessing = !0),
        d.process(o),
        f.process(o),
        p.process(o),
        m.process(o),
        y.process(o),
        v.process(o),
        (o.isProcessing = !1),
        n && t && ((i = !1), e(C));
    },
    k = () => {
      (n = !0), (i = !0), o.isProcessing || e(C);
    };
  return {
    schedule: Il.reduce((E, _) => {
      const O = u[_];
      return (E[_] = (j, L = !1, W = !1) => (n || k(), O.schedule(j, L, W))), E;
    }, {}),
    cancel: (E) => {
      for (let _ = 0; _ < Il.length; _++) u[Il[_]].cancel(E);
    },
    state: o,
    steps: u,
  };
}
const {
    schedule: qe,
    cancel: Sr,
    state: Et,
    steps: Kd,
  } = Aw(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ut, !0),
  Nw = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  IE = 1e-7,
  LE = 12;
function VE(e, t, n, i, o) {
  let l,
    u,
    d = 0;
  do (u = t + (n - t) / 2), (l = Nw(u, i, o) - e), l > 0 ? (n = u) : (t = u);
  while (Math.abs(l) > IE && ++d < LE);
  return u;
}
function pa(e, t, n, i) {
  if (e === t && n === i) return Ut;
  const o = (l) => VE(l, 0, 1, e, n);
  return (l) => (l === 0 || l === 1 ? l : Nw(o(l), t, i));
}
const Rw = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
  Dw = (e) => (t) => 1 - e(1 - t),
  Ow = pa(0.33, 1.53, 0.69, 0.99),
  Eh = Dw(Ow),
  Mw = Rw(Eh),
  jw = (e) =>
    (e *= 2) < 1 ? 0.5 * Eh(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
  Ah = (e) => 1 - Math.sin(Math.acos(e)),
  Iw = Dw(Ah),
  Lw = Rw(Ah),
  Vw = (e) => /^0[^.\s]+$/u.test(e);
function FE(e) {
  return typeof e == "number"
    ? e === 0
    : e !== null
    ? e === "none" || e === "0" || Vw(e)
    : !0;
}
const Fw = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
  zw = (e) => (t) => typeof t == "string" && t.startsWith(e),
  Bw = zw("--"),
  zE = zw("var(--"),
  Nh = (e) => (zE(e) ? BE.test(e.split("/*")[0].trim()) : !1),
  BE =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  UE = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function $E(e) {
  const t = UE.exec(e);
  if (!t) return [,];
  const [, n, i, o] = t;
  return [`--${n ?? i}`, o];
}
function Uw(e, t, n = 1) {
  const [i, o] = $E(e);
  if (!i) return;
  const l = window.getComputedStyle(t).getPropertyValue(i);
  if (l) {
    const u = l.trim();
    return Fw(u) ? parseFloat(u) : u;
  }
  return Nh(o) ? Uw(o, t, n + 1) : o;
}
const br = (e, t, n) => (n > t ? t : n < e ? e : n),
  Bi = {
    test: (e) => typeof e == "number",
    parse: parseFloat,
    transform: (e) => e,
  },
  Go = { ...Bi, transform: (e) => br(0, 1, e) },
  Ll = { ...Bi, default: 1 },
  ma = (e) => ({
    test: (t) =>
      typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  Qr = ma("deg"),
  Gn = ma("%"),
  Pe = ma("px"),
  WE = ma("vh"),
  HE = ma("vw"),
  Qy = {
    ...Gn,
    parse: (e) => Gn.parse(e) / 100,
    transform: (e) => Gn.transform(e * 100),
  },
  QE = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    "x",
    "y",
    "translateX",
    "translateY",
  ]),
  qy = (e) => e === Bi || e === Pe,
  Ky = (e, t) => parseFloat(e.split(", ")[t]),
  Gy =
    (e, t) =>
    (n, { transform: i }) => {
      if (i === "none" || !i) return 0;
      const o = i.match(/^matrix3d\((.+)\)$/u);
      if (o) return Ky(o[1], t);
      {
        const l = i.match(/^matrix\((.+)\)$/u);
        return l ? Ky(l[1], e) : 0;
      }
    },
  qE = new Set(["x", "y", "z"]),
  KE = ha.filter((e) => !qE.has(e));
function GE(e) {
  const t = [];
  return (
    KE.forEach((n) => {
      const i = e.getValue(n);
      i !== void 0 &&
        (t.push([n, i.get()]), i.set(n.startsWith("scale") ? 1 : 0));
    }),
    t
  );
}
const Ai = {
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: Gy(4, 13),
  y: Gy(5, 14),
};
Ai.translateX = Ai.x;
Ai.translateY = Ai.y;
const $w = (e) => (t) => t.test(e),
  ZE = { test: (e) => e === "auto", parse: (e) => e },
  Ww = [Bi, Pe, Gn, Qr, HE, WE, ZE],
  Zy = (e) => Ww.find($w(e)),
  Ts = new Set();
let Af = !1,
  Nf = !1;
function Hw() {
  if (Nf) {
    const e = Array.from(Ts).filter((i) => i.needsMeasurement),
      t = new Set(e.map((i) => i.element)),
      n = new Map();
    t.forEach((i) => {
      const o = GE(i);
      o.length && (n.set(i, o), i.render());
    }),
      e.forEach((i) => i.measureInitialState()),
      t.forEach((i) => {
        i.render();
        const o = n.get(i);
        o &&
          o.forEach(([l, u]) => {
            var d;
            (d = i.getValue(l)) === null || d === void 0 || d.set(u);
          });
      }),
      e.forEach((i) => i.measureEndState()),
      e.forEach((i) => {
        i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
      });
  }
  (Nf = !1), (Af = !1), Ts.forEach((e) => e.complete()), Ts.clear();
}
function Qw() {
  Ts.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Nf = !0);
  });
}
function XE() {
  Qw(), Hw();
}
class Rh {
  constructor(t, n, i, o, l, u = !1) {
    (this.isComplete = !1),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.isScheduled = !1),
      (this.unresolvedKeyframes = [...t]),
      (this.onComplete = n),
      (this.name = i),
      (this.motionValue = o),
      (this.element = l),
      (this.isAsync = u);
  }
  scheduleResolve() {
    (this.isScheduled = !0),
      this.isAsync
        ? (Ts.add(this),
          Af || ((Af = !0), qe.read(Qw), qe.resolveKeyframes(Hw)))
        : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: t,
      name: n,
      element: i,
      motionValue: o,
    } = this;
    for (let l = 0; l < t.length; l++)
      if (t[l] === null)
        if (l === 0) {
          const u = o?.get(),
            d = t[t.length - 1];
          if (u !== void 0) t[0] = u;
          else if (i && n) {
            const f = i.readValue(n, d);
            f != null && (t[0] = f);
          }
          t[0] === void 0 && (t[0] = d), o && u === void 0 && o.set(t[0]);
        } else t[l] = t[l - 1];
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete() {
    (this.isComplete = !0),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
      Ts.delete(this);
  }
  cancel() {
    this.isComplete || ((this.isScheduled = !1), Ts.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const Fo = (e) => Math.round(e * 1e5) / 1e5,
  Dh = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function YE(e) {
  return e == null;
}
const JE =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Oh = (e, t) => (n) =>
    !!(
      (typeof n == "string" && JE.test(n) && n.startsWith(e)) ||
      (t && !YE(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  qw = (e, t, n) => (i) => {
    if (typeof i != "string") return i;
    const [o, l, u, d] = i.match(Dh);
    return {
      [e]: parseFloat(o),
      [t]: parseFloat(l),
      [n]: parseFloat(u),
      alpha: d !== void 0 ? parseFloat(d) : 1,
    };
  },
  eA = (e) => br(0, 255, e),
  Gd = { ...Bi, transform: (e) => Math.round(eA(e)) },
  Cs = {
    test: Oh("rgb", "red"),
    parse: qw("red", "green", "blue"),
    transform: ({ red: e, green: t, blue: n, alpha: i = 1 }) =>
      "rgba(" +
      Gd.transform(e) +
      ", " +
      Gd.transform(t) +
      ", " +
      Gd.transform(n) +
      ", " +
      Fo(Go.transform(i)) +
      ")",
  };
function tA(e) {
  let t = "",
    n = "",
    i = "",
    o = "";
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (i = e.substring(5, 7)),
        (o = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (i = e.substring(3, 4)),
        (o = e.substring(4, 5)),
        (t += t),
        (n += n),
        (i += i),
        (o += o)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(i, 16),
      alpha: o ? parseInt(o, 16) / 255 : 1,
    }
  );
}
const Rf = { test: Oh("#"), parse: tA, transform: Cs.transform },
  mi = {
    test: Oh("hsl", "hue"),
    parse: qw("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: i = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      Gn.transform(Fo(t)) +
      ", " +
      Gn.transform(Fo(n)) +
      ", " +
      Fo(Go.transform(i)) +
      ")",
  },
  zt = {
    test: (e) => Cs.test(e) || Rf.test(e) || mi.test(e),
    parse: (e) =>
      Cs.test(e) ? Cs.parse(e) : mi.test(e) ? mi.parse(e) : Rf.parse(e),
    transform: (e) =>
      typeof e == "string"
        ? e
        : e.hasOwnProperty("red")
        ? Cs.transform(e)
        : mi.transform(e),
  },
  nA =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function rA(e) {
  var t, n;
  return (
    isNaN(e) &&
    typeof e == "string" &&
    (((t = e.match(Dh)) === null || t === void 0 ? void 0 : t.length) || 0) +
      (((n = e.match(nA)) === null || n === void 0 ? void 0 : n.length) || 0) >
      0
  );
}
const Kw = "number",
  Gw = "color",
  sA = "var",
  iA = "var(",
  Xy = "${}",
  oA =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Zo(e) {
  const t = e.toString(),
    n = [],
    i = { color: [], number: [], var: [] },
    o = [];
  let l = 0;
  const d = t
    .replace(
      oA,
      (f) => (
        zt.test(f)
          ? (i.color.push(l), o.push(Gw), n.push(zt.parse(f)))
          : f.startsWith(iA)
          ? (i.var.push(l), o.push(sA), n.push(f))
          : (i.number.push(l), o.push(Kw), n.push(parseFloat(f))),
        ++l,
        Xy
      )
    )
    .split(Xy);
  return { values: n, split: d, indexes: i, types: o };
}
function Zw(e) {
  return Zo(e).values;
}
function Xw(e) {
  const { split: t, types: n } = Zo(e),
    i = t.length;
  return (o) => {
    let l = "";
    for (let u = 0; u < i; u++)
      if (((l += t[u]), o[u] !== void 0)) {
        const d = n[u];
        d === Kw
          ? (l += Fo(o[u]))
          : d === Gw
          ? (l += zt.transform(o[u]))
          : (l += o[u]);
      }
    return l;
  };
}
const aA = (e) => (typeof e == "number" ? 0 : e);
function lA(e) {
  const t = Zw(e);
  return Xw(e)(t.map(aA));
}
const es = {
    test: rA,
    parse: Zw,
    createTransformer: Xw,
    getAnimatableNone: lA,
  },
  uA = new Set(["brightness", "contrast", "saturate", "opacity"]);
function cA(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [i] = n.match(Dh) || [];
  if (!i) return e;
  const o = n.replace(i, "");
  let l = uA.has(t) ? 1 : 0;
  return i !== n && (l *= 100), t + "(" + l + o + ")";
}
const dA = /\b([a-z-]*)\(.*?\)/gu,
  Df = {
    ...es,
    getAnimatableNone: (e) => {
      const t = e.match(dA);
      return t ? t.map(cA).join(" ") : e;
    },
  },
  fA = {
    borderWidth: Pe,
    borderTopWidth: Pe,
    borderRightWidth: Pe,
    borderBottomWidth: Pe,
    borderLeftWidth: Pe,
    borderRadius: Pe,
    radius: Pe,
    borderTopLeftRadius: Pe,
    borderTopRightRadius: Pe,
    borderBottomRightRadius: Pe,
    borderBottomLeftRadius: Pe,
    width: Pe,
    maxWidth: Pe,
    height: Pe,
    maxHeight: Pe,
    top: Pe,
    right: Pe,
    bottom: Pe,
    left: Pe,
    padding: Pe,
    paddingTop: Pe,
    paddingRight: Pe,
    paddingBottom: Pe,
    paddingLeft: Pe,
    margin: Pe,
    marginTop: Pe,
    marginRight: Pe,
    marginBottom: Pe,
    marginLeft: Pe,
    backgroundPositionX: Pe,
    backgroundPositionY: Pe,
  },
  hA = {
    rotate: Qr,
    rotateX: Qr,
    rotateY: Qr,
    rotateZ: Qr,
    scale: Ll,
    scaleX: Ll,
    scaleY: Ll,
    scaleZ: Ll,
    skew: Qr,
    skewX: Qr,
    skewY: Qr,
    distance: Pe,
    translateX: Pe,
    translateY: Pe,
    translateZ: Pe,
    x: Pe,
    y: Pe,
    z: Pe,
    perspective: Pe,
    transformPerspective: Pe,
    opacity: Go,
    originX: Qy,
    originY: Qy,
    originZ: Pe,
  },
  Yy = { ...Bi, transform: Math.round },
  Mh = {
    ...fA,
    ...hA,
    zIndex: Yy,
    size: Pe,
    fillOpacity: Go,
    strokeOpacity: Go,
    numOctaves: Yy,
  },
  pA = {
    ...Mh,
    color: zt,
    backgroundColor: zt,
    outlineColor: zt,
    fill: zt,
    stroke: zt,
    borderColor: zt,
    borderTopColor: zt,
    borderRightColor: zt,
    borderBottomColor: zt,
    borderLeftColor: zt,
    filter: Df,
    WebkitFilter: Df,
  },
  jh = (e) => pA[e];
function Yw(e, t) {
  let n = jh(e);
  return (
    n !== Df && (n = es), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
const mA = new Set(["auto", "none", "0"]);
function gA(e, t, n) {
  let i = 0,
    o;
  for (; i < e.length && !o; ) {
    const l = e[i];
    typeof l == "string" && !mA.has(l) && Zo(l).values.length && (o = e[i]),
      i++;
  }
  if (o && n) for (const l of t) e[l] = Yw(n, o);
}
class Jw extends Rh {
  constructor(t, n, i, o, l) {
    super(t, n, i, o, l, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: i } = this;
    if (!n || !n.current) return;
    super.readKeyframes();
    for (let f = 0; f < t.length; f++) {
      let p = t[f];
      if (typeof p == "string" && ((p = p.trim()), Nh(p))) {
        const m = Uw(p, n.current);
        m !== void 0 && (t[f] = m),
          f === t.length - 1 && (this.finalKeyframe = p);
      }
    }
    if ((this.resolveNoneKeyframes(), !QE.has(i) || t.length !== 2)) return;
    const [o, l] = t,
      u = Zy(o),
      d = Zy(l);
    if (u !== d)
      if (qy(u) && qy(d))
        for (let f = 0; f < t.length; f++) {
          const p = t[f];
          typeof p == "string" && (t[f] = parseFloat(p));
        }
      else this.needsMeasurement = !0;
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this,
      i = [];
    for (let o = 0; o < t.length; o++) FE(t[o]) && i.push(o);
    i.length && gA(t, i, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: i } = this;
    if (!t || !t.current) return;
    i === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Ai[i](
        t.measureViewportBox(),
        window.getComputedStyle(t.current)
      )),
      (n[0] = this.measuredOrigin);
    const o = n[n.length - 1];
    o !== void 0 && t.getValue(i, o).jump(o, !1);
  }
  measureEndState() {
    var t;
    const { element: n, name: i, unresolvedKeyframes: o } = this;
    if (!n || !n.current) return;
    const l = n.getValue(i);
    l && l.jump(this.measuredOrigin, !1);
    const u = o.length - 1,
      d = o[u];
    (o[u] = Ai[i](n.measureViewportBox(), window.getComputedStyle(n.current))),
      d !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = d),
      !((t = this.removedTransforms) === null || t === void 0) &&
        t.length &&
        this.removedTransforms.forEach(([f, p]) => {
          n.getValue(f).set(p);
        }),
      this.resolveNoneKeyframes();
  }
}
function Ih(e) {
  return typeof e == "function";
}
let $l;
function yA() {
  $l = void 0;
}
const Zn = {
    now: () => (
      $l === void 0 &&
        Zn.set(
          Et.isProcessing || DE.useManualTiming
            ? Et.timestamp
            : performance.now()
        ),
      $l
    ),
    set: (e) => {
      ($l = e), queueMicrotask(yA);
    },
  },
  Jy = (e, t) =>
    t === "zIndex"
      ? !1
      : !!(
          typeof e == "number" ||
          Array.isArray(e) ||
          (typeof e == "string" &&
            (es.test(e) || e === "0") &&
            !e.startsWith("url("))
        );
function vA(e) {
  const t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function xA(e, t, n, i) {
  const o = e[0];
  if (o === null) return !1;
  if (t === "display" || t === "visibility") return !0;
  const l = e[e.length - 1],
    u = Jy(o, t),
    d = Jy(l, t);
  return !u || !d ? !1 : vA(e) || ((n === "spring" || Ih(n)) && i);
}
const wA = 40;
class eS {
  constructor({
    autoplay: t = !0,
    delay: n = 0,
    type: i = "keyframes",
    repeat: o = 0,
    repeatDelay: l = 0,
    repeatType: u = "loop",
    ...d
  }) {
    (this.isStopped = !1),
      (this.hasAttemptedResolve = !1),
      (this.createdAt = Zn.now()),
      (this.options = {
        autoplay: t,
        delay: n,
        type: i,
        repeat: o,
        repeatDelay: l,
        repeatType: u,
        ...d,
      }),
      this.updateFinishedPromise();
  }
  calcStartTime() {
    return this.resolvedAt
      ? this.resolvedAt - this.createdAt > wA
        ? this.resolvedAt
        : this.createdAt
      : this.createdAt;
  }
  get resolved() {
    return !this._resolved && !this.hasAttemptedResolve && XE(), this._resolved;
  }
  onKeyframesResolved(t, n) {
    (this.resolvedAt = Zn.now()), (this.hasAttemptedResolve = !0);
    const {
      name: i,
      type: o,
      velocity: l,
      delay: u,
      onComplete: d,
      onUpdate: f,
      isGenerator: p,
    } = this.options;
    if (!p && !xA(t, i, o, l))
      if (u) this.options.duration = 0;
      else {
        f?.(Lu(t, this.options, n)), d?.(), this.resolveFinishedPromise();
        return;
      }
    const m = this.initPlayback(t, n);
    m !== !1 &&
      ((this._resolved = { keyframes: t, finalKeyframe: n, ...m }),
      this.onPostResolved());
  }
  onPostResolved() {}
  then(t, n) {
    return this.currentFinishedPromise.then(t, n);
  }
  flatten() {
    (this.options.type = "keyframes"), (this.options.ease = "linear");
  }
  updateFinishedPromise() {
    this.currentFinishedPromise = new Promise((t) => {
      this.resolveFinishedPromise = t;
    });
  }
}
const Ni = (e, t, n) => {
    const i = t - e;
    return i === 0 ? 1 : (n - e) / i;
  },
  tS = (e, t, n = 10) => {
    let i = "";
    const o = Math.max(Math.round(t / n), 2);
    for (let l = 0; l < o; l++) i += e(Ni(0, o - 1, l)) + ", ";
    return `linear(${i.substring(0, i.length - 2)})`;
  };
function nS(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const SA = 5;
function rS(e, t, n) {
  const i = Math.max(t - SA, 0);
  return nS(n - e(i), t - i);
}
const lt = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  Zd = 0.001;
function bA({
  duration: e = lt.duration,
  bounce: t = lt.bounce,
  velocity: n = lt.velocity,
  mass: i = lt.mass,
}) {
  let o,
    l,
    u = 1 - t;
  (u = br(lt.minDamping, lt.maxDamping, u)),
    (e = br(lt.minDuration, lt.maxDuration, vr(e))),
    u < 1
      ? ((o = (p) => {
          const m = p * u,
            y = m * e,
            v = m - n,
            C = Of(p, u),
            k = Math.exp(-y);
          return Zd - (v / C) * k;
        }),
        (l = (p) => {
          const y = p * u * e,
            v = y * n + n,
            C = Math.pow(u, 2) * Math.pow(p, 2) * e,
            k = Math.exp(-y),
            b = Of(Math.pow(p, 2), u);
          return ((-o(p) + Zd > 0 ? -1 : 1) * ((v - C) * k)) / b;
        }))
      : ((o = (p) => {
          const m = Math.exp(-p * e),
            y = (p - n) * e + 1;
          return -Zd + m * y;
        }),
        (l = (p) => {
          const m = Math.exp(-p * e),
            y = (n - p) * (e * e);
          return m * y;
        }));
  const d = 5 / e,
    f = PA(o, l, d);
  if (((e = yr(e)), isNaN(f)))
    return { stiffness: lt.stiffness, damping: lt.damping, duration: e };
  {
    const p = Math.pow(f, 2) * i;
    return { stiffness: p, damping: u * 2 * Math.sqrt(i * p), duration: e };
  }
}
const CA = 12;
function PA(e, t, n) {
  let i = n;
  for (let o = 1; o < CA; o++) i = i - e(i) / t(i);
  return i;
}
function Of(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Mf = 2e4;
function sS(e) {
  let t = 0;
  const n = 50;
  let i = e.next(t);
  for (; !i.done && t < Mf; ) (t += n), (i = e.next(t));
  return t >= Mf ? 1 / 0 : t;
}
const TA = ["duration", "bounce"],
  _A = ["stiffness", "damping", "mass"];
function ev(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function kA(e) {
  let t = {
    velocity: lt.velocity,
    stiffness: lt.stiffness,
    damping: lt.damping,
    mass: lt.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!ev(e, _A) && ev(e, TA))
    if (e.visualDuration) {
      const n = e.visualDuration,
        i = (2 * Math.PI) / (n * 1.2),
        o = i * i,
        l = 2 * br(0.05, 1, 1 - e.bounce) * Math.sqrt(o);
      t = { ...t, mass: lt.mass, stiffness: o, damping: l };
    } else {
      const n = bA(e);
      (t = { ...t, ...n, mass: lt.mass }), (t.isResolvedFromDuration = !0);
    }
  return t;
}
function iS(e = lt.visualDuration, t = lt.bounce) {
  const n =
    typeof e != "object"
      ? { visualDuration: e, keyframes: [0, 1], bounce: t }
      : e;
  let { restSpeed: i, restDelta: o } = n;
  const l = n.keyframes[0],
    u = n.keyframes[n.keyframes.length - 1],
    d = { done: !1, value: l },
    {
      stiffness: f,
      damping: p,
      mass: m,
      duration: y,
      velocity: v,
      isResolvedFromDuration: C,
    } = kA({ ...n, velocity: -vr(n.velocity || 0) }),
    k = v || 0,
    b = p / (2 * Math.sqrt(f * m)),
    P = u - l,
    E = vr(Math.sqrt(f / m)),
    _ = Math.abs(P) < 5;
  i || (i = _ ? lt.restSpeed.granular : lt.restSpeed.default),
    o || (o = _ ? lt.restDelta.granular : lt.restDelta.default);
  let O;
  if (b < 1) {
    const L = Of(E, b);
    O = (W) => {
      const U = Math.exp(-b * E * W);
      return (
        u - U * (((k + b * E * P) / L) * Math.sin(L * W) + P * Math.cos(L * W))
      );
    };
  } else if (b === 1) O = (L) => u - Math.exp(-E * L) * (P + (k + E * P) * L);
  else {
    const L = E * Math.sqrt(b * b - 1);
    O = (W) => {
      const U = Math.exp(-b * E * W),
        X = Math.min(L * W, 300);
      return (
        u - (U * ((k + b * E * P) * Math.sinh(X) + L * P * Math.cosh(X))) / L
      );
    };
  }
  const j = {
    calculatedDuration: (C && y) || null,
    next: (L) => {
      const W = O(L);
      if (C) d.done = L >= y;
      else {
        let U = 0;
        b < 1 && (U = L === 0 ? yr(k) : rS(O, L, W));
        const X = Math.abs(U) <= i,
          ce = Math.abs(u - W) <= o;
        d.done = X && ce;
      }
      return (d.value = d.done ? u : W), d;
    },
    toString: () => {
      const L = Math.min(sS(j), Mf),
        W = tS((U) => j.next(L * U).value, L, 30);
      return L + "ms " + W;
    },
  };
  return j;
}
function tv({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: i = 325,
  bounceDamping: o = 10,
  bounceStiffness: l = 500,
  modifyTarget: u,
  min: d,
  max: f,
  restDelta: p = 0.5,
  restSpeed: m,
}) {
  const y = e[0],
    v = { done: !1, value: y },
    C = (X) => (d !== void 0 && X < d) || (f !== void 0 && X > f),
    k = (X) =>
      d === void 0
        ? f
        : f === void 0 || Math.abs(d - X) < Math.abs(f - X)
        ? d
        : f;
  let b = n * t;
  const P = y + b,
    E = u === void 0 ? P : u(P);
  E !== P && (b = E - y);
  const _ = (X) => -b * Math.exp(-X / i),
    O = (X) => E + _(X),
    j = (X) => {
      const ce = _(X),
        he = O(X);
      (v.done = Math.abs(ce) <= p), (v.value = v.done ? E : he);
    };
  let L, W;
  const U = (X) => {
    C(v.value) &&
      ((L = X),
      (W = iS({
        keyframes: [v.value, k(v.value)],
        velocity: rS(O, X, v.value),
        damping: o,
        stiffness: l,
        restDelta: p,
        restSpeed: m,
      })));
  };
  return (
    U(0),
    {
      calculatedDuration: null,
      next: (X) => {
        let ce = !1;
        return (
          !W && L === void 0 && ((ce = !0), j(X), U(X)),
          L !== void 0 && X >= L ? W.next(X - L) : (!ce && j(X), v)
        );
      },
    }
  );
}
const EA = pa(0.42, 0, 1, 1),
  AA = pa(0, 0, 0.58, 1),
  oS = pa(0.42, 0, 0.58, 1),
  NA = (e) => Array.isArray(e) && typeof e[0] != "number",
  Lh = (e) => Array.isArray(e) && typeof e[0] == "number",
  RA = {
    linear: Ut,
    easeIn: EA,
    easeInOut: oS,
    easeOut: AA,
    circIn: Ah,
    circInOut: Lw,
    circOut: Iw,
    backIn: Eh,
    backInOut: Mw,
    backOut: Ow,
    anticipate: jw,
  },
  nv = (e) => {
    if (Lh(e)) {
      Ew(e.length === 4);
      const [t, n, i, o] = e;
      return pa(t, n, i, o);
    } else if (typeof e == "string") return RA[e];
    return e;
  },
  DA = (e, t) => (n) => t(e(n)),
  Kr = (...e) => e.reduce(DA),
  it = (e, t, n) => e + (t - e) * n;
function Xd(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 1 / 2
      ? t
      : n < 2 / 3
      ? e + (t - e) * (2 / 3 - n) * 6
      : e
  );
}
function OA({ hue: e, saturation: t, lightness: n, alpha: i }) {
  (e /= 360), (t /= 100), (n /= 100);
  let o = 0,
    l = 0,
    u = 0;
  if (!t) o = l = u = n;
  else {
    const d = n < 0.5 ? n * (1 + t) : n + t - n * t,
      f = 2 * n - d;
    (o = Xd(f, d, e + 1 / 3)), (l = Xd(f, d, e)), (u = Xd(f, d, e - 1 / 3));
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(l * 255),
    blue: Math.round(u * 255),
    alpha: i,
  };
}
function eu(e, t) {
  return (n) => (n > 0 ? t : e);
}
const Yd = (e, t, n) => {
    const i = e * e,
      o = n * (t * t - i) + i;
    return o < 0 ? 0 : Math.sqrt(o);
  },
  MA = [Rf, Cs, mi],
  jA = (e) => MA.find((t) => t.test(e));
function rv(e) {
  const t = jA(e);
  if (!t) return !1;
  let n = t.parse(e);
  return t === mi && (n = OA(n)), n;
}
const sv = (e, t) => {
    const n = rv(e),
      i = rv(t);
    if (!n || !i) return eu(e, t);
    const o = { ...n };
    return (l) => (
      (o.red = Yd(n.red, i.red, l)),
      (o.green = Yd(n.green, i.green, l)),
      (o.blue = Yd(n.blue, i.blue, l)),
      (o.alpha = it(n.alpha, i.alpha, l)),
      Cs.transform(o)
    );
  },
  jf = new Set(["none", "hidden"]);
function IA(e, t) {
  return jf.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function LA(e, t) {
  return (n) => it(e, t, n);
}
function Vh(e) {
  return typeof e == "number"
    ? LA
    : typeof e == "string"
    ? Nh(e)
      ? eu
      : zt.test(e)
      ? sv
      : zA
    : Array.isArray(e)
    ? aS
    : typeof e == "object"
    ? zt.test(e)
      ? sv
      : VA
    : eu;
}
function aS(e, t) {
  const n = [...e],
    i = n.length,
    o = e.map((l, u) => Vh(l)(l, t[u]));
  return (l) => {
    for (let u = 0; u < i; u++) n[u] = o[u](l);
    return n;
  };
}
function VA(e, t) {
  const n = { ...e, ...t },
    i = {};
  for (const o in n)
    e[o] !== void 0 && t[o] !== void 0 && (i[o] = Vh(e[o])(e[o], t[o]));
  return (o) => {
    for (const l in i) n[l] = i[l](o);
    return n;
  };
}
function FA(e, t) {
  var n;
  const i = [],
    o = { color: 0, var: 0, number: 0 };
  for (let l = 0; l < t.values.length; l++) {
    const u = t.types[l],
      d = e.indexes[u][o[u]],
      f = (n = e.values[d]) !== null && n !== void 0 ? n : 0;
    (i[l] = f), o[u]++;
  }
  return i;
}
const zA = (e, t) => {
  const n = es.createTransformer(t),
    i = Zo(e),
    o = Zo(t);
  return i.indexes.var.length === o.indexes.var.length &&
    i.indexes.color.length === o.indexes.color.length &&
    i.indexes.number.length >= o.indexes.number.length
    ? (jf.has(e) && !o.values.length) || (jf.has(t) && !i.values.length)
      ? IA(e, t)
      : Kr(aS(FA(i, o), o.values), n)
    : eu(e, t);
};
function lS(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number"
    ? it(e, t, n)
    : Vh(e)(e, t);
}
function BA(e, t, n) {
  const i = [],
    o = n || lS,
    l = e.length - 1;
  for (let u = 0; u < l; u++) {
    let d = o(e[u], e[u + 1]);
    if (t) {
      const f = Array.isArray(t) ? t[u] || Ut : t;
      d = Kr(f, d);
    }
    i.push(d);
  }
  return i;
}
function uS(e, t, { clamp: n = !0, ease: i, mixer: o } = {}) {
  const l = e.length;
  if ((Ew(l === t.length), l === 1)) return () => t[0];
  if (l === 2 && e[0] === e[1]) return () => t[1];
  e[0] > e[l - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  const u = BA(t, i, o),
    d = u.length,
    f = (p) => {
      let m = 0;
      if (d > 1) for (; m < e.length - 2 && !(p < e[m + 1]); m++);
      const y = Ni(e[m], e[m + 1], p);
      return u[m](y);
    };
  return n ? (p) => f(br(e[0], e[l - 1], p)) : f;
}
function UA(e, t) {
  const n = e[e.length - 1];
  for (let i = 1; i <= t; i++) {
    const o = Ni(0, t, i);
    e.push(it(n, 1, o));
  }
}
function $A(e) {
  const t = [0];
  return UA(t, e.length - 1), t;
}
function WA(e, t) {
  return e.map((n) => n * t);
}
function HA(e, t) {
  return e.map(() => t || oS).splice(0, e.length - 1);
}
function tu({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: i = "easeInOut",
}) {
  const o = NA(i) ? i.map(nv) : nv(i),
    l = { done: !1, value: t[0] },
    u = WA(n && n.length === t.length ? n : $A(t), e),
    d = uS(u, t, { ease: Array.isArray(o) ? o : HA(t, o) });
  return {
    calculatedDuration: e,
    next: (f) => ((l.value = d(f)), (l.done = f >= e), l),
  };
}
const QA = (e) => {
    const t = ({ timestamp: n }) => e(n);
    return {
      start: () => qe.update(t, !0),
      stop: () => Sr(t),
      now: () => (Et.isProcessing ? Et.timestamp : Zn.now()),
    };
  },
  qA = { decay: tv, inertia: tv, tween: tu, keyframes: tu, spring: iS },
  KA = (e) => e / 100;
class Vu extends eS {
  constructor(t) {
    super(t),
      (this.holdTime = null),
      (this.cancelTime = null),
      (this.currentTime = 0),
      (this.playbackSpeed = 1),
      (this.pendingPlayState = "running"),
      (this.startTime = null),
      (this.state = "idle"),
      (this.stop = () => {
        if (
          (this.resolver.cancel(), (this.isStopped = !0), this.state === "idle")
        )
          return;
        this.teardown();
        const { onStop: f } = this.options;
        f && f();
      });
    const { name: n, motionValue: i, element: o, keyframes: l } = this.options,
      u = o?.KeyframeResolver || Rh,
      d = (f, p) => this.onKeyframesResolved(f, p);
    (this.resolver = new u(l, d, n, i, o)), this.resolver.scheduleResolve();
  }
  flatten() {
    super.flatten(),
      this._resolved &&
        Object.assign(
          this._resolved,
          this.initPlayback(this._resolved.keyframes)
        );
  }
  initPlayback(t) {
    const {
        type: n = "keyframes",
        repeat: i = 0,
        repeatDelay: o = 0,
        repeatType: l,
        velocity: u = 0,
      } = this.options,
      d = Ih(n) ? n : qA[n] || tu;
    let f, p;
    d !== tu &&
      typeof t[0] != "number" &&
      ((f = Kr(KA, lS(t[0], t[1]))), (t = [0, 100]));
    const m = d({ ...this.options, keyframes: t });
    l === "mirror" &&
      (p = d({ ...this.options, keyframes: [...t].reverse(), velocity: -u })),
      m.calculatedDuration === null && (m.calculatedDuration = sS(m));
    const { calculatedDuration: y } = m,
      v = y + o,
      C = v * (i + 1) - o;
    return {
      generator: m,
      mirroredGenerator: p,
      mapPercentToKeyframes: f,
      calculatedDuration: y,
      resolvedDuration: v,
      totalDuration: C,
    };
  }
  onPostResolved() {
    const { autoplay: t = !0 } = this.options;
    this.play(),
      this.pendingPlayState === "paused" || !t
        ? this.pause()
        : (this.state = this.pendingPlayState);
  }
  tick(t, n = !1) {
    const { resolved: i } = this;
    if (!i) {
      const { keyframes: X } = this.options;
      return { done: !0, value: X[X.length - 1] };
    }
    const {
      finalKeyframe: o,
      generator: l,
      mirroredGenerator: u,
      mapPercentToKeyframes: d,
      keyframes: f,
      calculatedDuration: p,
      totalDuration: m,
      resolvedDuration: y,
    } = i;
    if (this.startTime === null) return l.next(0);
    const {
      delay: v,
      repeat: C,
      repeatType: k,
      repeatDelay: b,
      onUpdate: P,
    } = this.options;
    this.speed > 0
      ? (this.startTime = Math.min(this.startTime, t))
      : this.speed < 0 &&
        (this.startTime = Math.min(t - m / this.speed, this.startTime)),
      n
        ? (this.currentTime = t)
        : this.holdTime !== null
        ? (this.currentTime = this.holdTime)
        : (this.currentTime = Math.round(t - this.startTime) * this.speed);
    const E = this.currentTime - v * (this.speed >= 0 ? 1 : -1),
      _ = this.speed >= 0 ? E < 0 : E > m;
    (this.currentTime = Math.max(E, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = m);
    let O = this.currentTime,
      j = l;
    if (C) {
      const X = Math.min(this.currentTime, m) / y;
      let ce = Math.floor(X),
        he = X % 1;
      !he && X >= 1 && (he = 1),
        he === 1 && ce--,
        (ce = Math.min(ce, C + 1)),
        ce % 2 &&
          (k === "reverse"
            ? ((he = 1 - he), b && (he -= b / y))
            : k === "mirror" && (j = u)),
        (O = br(0, 1, he) * y);
    }
    const L = _ ? { done: !1, value: f[0] } : j.next(O);
    d && (L.value = d(L.value));
    let { done: W } = L;
    !_ &&
      p !== null &&
      (W = this.speed >= 0 ? this.currentTime >= m : this.currentTime <= 0);
    const U =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && W));
    return (
      U && o !== void 0 && (L.value = Lu(f, this.options, o)),
      P && P(L.value),
      U && this.finish(),
      L
    );
  }
  get duration() {
    const { resolved: t } = this;
    return t ? vr(t.calculatedDuration) : 0;
  }
  get time() {
    return vr(this.currentTime);
  }
  set time(t) {
    (t = yr(t)),
      (this.currentTime = t),
      this.holdTime !== null || this.speed === 0
        ? (this.holdTime = t)
        : this.driver && (this.startTime = this.driver.now() - t / this.speed);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    (this.playbackSpeed = t), n && (this.time = vr(this.currentTime));
  }
  play() {
    if (
      (this.resolver.isScheduled || this.resolver.resume(), !this._resolved)
    ) {
      this.pendingPlayState = "running";
      return;
    }
    if (this.isStopped) return;
    const { driver: t = QA, onPlay: n, startTime: i } = this.options;
    this.driver || (this.driver = t((l) => this.tick(l))), n && n();
    const o = this.driver.now();
    this.holdTime !== null
      ? (this.startTime = o - this.holdTime)
      : this.startTime
      ? this.state === "finished" && (this.startTime = o)
      : (this.startTime = i ?? this.calcStartTime()),
      this.state === "finished" && this.updateFinishedPromise(),
      (this.cancelTime = this.startTime),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start();
  }
  pause() {
    var t;
    if (!this._resolved) {
      this.pendingPlayState = "paused";
      return;
    }
    (this.state = "paused"),
      (this.holdTime = (t = this.currentTime) !== null && t !== void 0 ? t : 0);
  }
  complete() {
    this.state !== "running" && this.play(),
      (this.pendingPlayState = this.state = "finished"),
      (this.holdTime = null);
  }
  finish() {
    this.teardown(), (this.state = "finished");
    const { onComplete: t } = this.options;
    t && t();
  }
  cancel() {
    this.cancelTime !== null && this.tick(this.cancelTime),
      this.teardown(),
      this.updateFinishedPromise();
  }
  teardown() {
    (this.state = "idle"),
      this.stopDriver(),
      this.resolveFinishedPromise(),
      this.updateFinishedPromise(),
      (this.startTime = this.cancelTime = null),
      this.resolver.cancel();
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(t) {
    return (this.startTime = 0), this.tick(t, !0);
  }
}
function GA(e) {
  return new Vu(e);
}
const ZA = new Set(["opacity", "clipPath", "filter", "transform"]);
function Fh(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const XA = { linearEasing: void 0 };
function YA(e, t) {
  const n = Fh(e);
  return () => {
    var i;
    return (i = XA[t]) !== null && i !== void 0 ? i : n();
  };
}
const nu = YA(() => {
  try {
    document
      .createElement("div")
      .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing");
function cS(e) {
  return !!(
    (typeof e == "function" && nu()) ||
    !e ||
    (typeof e == "string" && (e in If || nu())) ||
    Lh(e) ||
    (Array.isArray(e) && e.every(cS))
  );
}
const jo = ([e, t, n, i]) => `cubic-bezier(${e}, ${t}, ${n}, ${i})`,
  If = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: jo([0, 0.65, 0.55, 1]),
    circOut: jo([0.55, 0, 1, 0.45]),
    backIn: jo([0.31, 0.01, 0.66, -0.59]),
    backOut: jo([0.33, 1.53, 0.69, 0.99]),
  };
function dS(e, t) {
  if (e)
    return typeof e == "function" && nu()
      ? tS(e, t)
      : Lh(e)
      ? jo(e)
      : Array.isArray(e)
      ? e.map((n) => dS(n, t) || If.easeOut)
      : If[e];
}
function JA(
  e,
  t,
  n,
  {
    delay: i = 0,
    duration: o = 300,
    repeat: l = 0,
    repeatType: u = "loop",
    ease: d = "easeInOut",
    times: f,
  } = {}
) {
  const p = { [t]: n };
  f && (p.offset = f);
  const m = dS(d, o);
  return (
    Array.isArray(m) && (p.easing = m),
    e.animate(p, {
      delay: i,
      duration: o,
      easing: Array.isArray(m) ? "linear" : m,
      fill: "both",
      iterations: l + 1,
      direction: u === "reverse" ? "alternate" : "normal",
    })
  );
}
function iv(e, t) {
  (e.timeline = t), (e.onfinish = null);
}
const eN = Fh(() => Object.hasOwnProperty.call(Element.prototype, "animate")),
  ru = 10,
  tN = 2e4;
function nN(e) {
  return Ih(e.type) || e.type === "spring" || !cS(e.ease);
}
function rN(e, t) {
  const n = new Vu({
    ...t,
    keyframes: e,
    repeat: 0,
    delay: 0,
    isGenerator: !0,
  });
  let i = { done: !1, value: e[0] };
  const o = [];
  let l = 0;
  for (; !i.done && l < tN; ) (i = n.sample(l)), o.push(i.value), (l += ru);
  return { times: void 0, keyframes: o, duration: l - ru, ease: "linear" };
}
const fS = { anticipate: jw, backInOut: Mw, circInOut: Lw };
function sN(e) {
  return e in fS;
}
class ov extends eS {
  constructor(t) {
    super(t);
    const { name: n, motionValue: i, element: o, keyframes: l } = this.options;
    (this.resolver = new Jw(
      l,
      (u, d) => this.onKeyframesResolved(u, d),
      n,
      i,
      o
    )),
      this.resolver.scheduleResolve();
  }
  initPlayback(t, n) {
    var i;
    let {
      duration: o = 300,
      times: l,
      ease: u,
      type: d,
      motionValue: f,
      name: p,
      startTime: m,
    } = this.options;
    if (!(!((i = f.owner) === null || i === void 0) && i.current)) return !1;
    if (
      (typeof u == "string" && nu() && sN(u) && (u = fS[u]), nN(this.options))
    ) {
      const {
          onComplete: v,
          onUpdate: C,
          motionValue: k,
          element: b,
          ...P
        } = this.options,
        E = rN(t, P);
      (t = E.keyframes),
        t.length === 1 && (t[1] = t[0]),
        (o = E.duration),
        (l = E.times),
        (u = E.ease),
        (d = "keyframes");
    }
    const y = JA(f.owner.current, p, t, {
      ...this.options,
      duration: o,
      times: l,
      ease: u,
    });
    return (
      (y.startTime = m ?? this.calcStartTime()),
      this.pendingTimeline
        ? (iv(y, this.pendingTimeline), (this.pendingTimeline = void 0))
        : (y.onfinish = () => {
            const { onComplete: v } = this.options;
            f.set(Lu(t, this.options, n)),
              v && v(),
              this.cancel(),
              this.resolveFinishedPromise();
          }),
      { animation: y, duration: o, times: l, type: d, ease: u, keyframes: t }
    );
  }
  get duration() {
    const { resolved: t } = this;
    if (!t) return 0;
    const { duration: n } = t;
    return vr(n);
  }
  get time() {
    const { resolved: t } = this;
    if (!t) return 0;
    const { animation: n } = t;
    return vr(n.currentTime || 0);
  }
  set time(t) {
    const { resolved: n } = this;
    if (!n) return;
    const { animation: i } = n;
    i.currentTime = yr(t);
  }
  get speed() {
    const { resolved: t } = this;
    if (!t) return 1;
    const { animation: n } = t;
    return n.playbackRate;
  }
  set speed(t) {
    const { resolved: n } = this;
    if (!n) return;
    const { animation: i } = n;
    i.playbackRate = t;
  }
  get state() {
    const { resolved: t } = this;
    if (!t) return "idle";
    const { animation: n } = t;
    return n.playState;
  }
  get startTime() {
    const { resolved: t } = this;
    if (!t) return null;
    const { animation: n } = t;
    return n.startTime;
  }
  attachTimeline(t) {
    if (!this._resolved) this.pendingTimeline = t;
    else {
      const { resolved: n } = this;
      if (!n) return Ut;
      const { animation: i } = n;
      iv(i, t);
    }
    return Ut;
  }
  play() {
    if (this.isStopped) return;
    const { resolved: t } = this;
    if (!t) return;
    const { animation: n } = t;
    n.playState === "finished" && this.updateFinishedPromise(), n.play();
  }
  pause() {
    const { resolved: t } = this;
    if (!t) return;
    const { animation: n } = t;
    n.pause();
  }
  stop() {
    if ((this.resolver.cancel(), (this.isStopped = !0), this.state === "idle"))
      return;
    this.resolveFinishedPromise(), this.updateFinishedPromise();
    const { resolved: t } = this;
    if (!t) return;
    const {
      animation: n,
      keyframes: i,
      duration: o,
      type: l,
      ease: u,
      times: d,
    } = t;
    if (n.playState === "idle" || n.playState === "finished") return;
    if (this.time) {
      const {
          motionValue: p,
          onUpdate: m,
          onComplete: y,
          element: v,
          ...C
        } = this.options,
        k = new Vu({
          ...C,
          keyframes: i,
          duration: o,
          type: l,
          ease: u,
          times: d,
          isGenerator: !0,
        }),
        b = yr(this.time);
      p.setWithVelocity(k.sample(b - ru).value, k.sample(b).value, ru);
    }
    const { onStop: f } = this.options;
    f && f(), this.cancel();
  }
  complete() {
    const { resolved: t } = this;
    t && t.animation.finish();
  }
  cancel() {
    const { resolved: t } = this;
    t && t.animation.cancel();
  }
  static supports(t) {
    const {
      motionValue: n,
      name: i,
      repeatDelay: o,
      repeatType: l,
      damping: u,
      type: d,
    } = t;
    return (
      eN() &&
      i &&
      ZA.has(i) &&
      n &&
      n.owner &&
      n.owner.current instanceof HTMLElement &&
      !n.owner.getProps().onUpdate &&
      !o &&
      l !== "mirror" &&
      u !== 0 &&
      d !== "inertia"
    );
  }
}
const iN = Fh(() => window.ScrollTimeline !== void 0);
class oN {
  constructor(t) {
    (this.stop = () => this.runAll("stop")),
      (this.animations = t.filter(Boolean));
  }
  then(t, n) {
    return Promise.all(this.animations).then(t).catch(n);
  }
  getAll(t) {
    return this.animations[0][t];
  }
  setAll(t, n) {
    for (let i = 0; i < this.animations.length; i++) this.animations[i][t] = n;
  }
  attachTimeline(t, n) {
    const i = this.animations.map((o) =>
      iN() && o.attachTimeline ? o.attachTimeline(t) : n(o)
    );
    return () => {
      i.forEach((o, l) => {
        o && o(), this.animations[l].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(t) {
    this.setAll("time", t);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(t) {
    this.setAll("speed", t);
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    let t = 0;
    for (let n = 0; n < this.animations.length; n++)
      t = Math.max(t, this.animations[n].duration);
    return t;
  }
  runAll(t) {
    this.animations.forEach((n) => n[t]());
  }
  flatten() {
    this.runAll("flatten");
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
function aN({
  when: e,
  delay: t,
  delayChildren: n,
  staggerChildren: i,
  staggerDirection: o,
  repeat: l,
  repeatType: u,
  repeatDelay: d,
  from: f,
  elapsed: p,
  ...m
}) {
  return !!Object.keys(m).length;
}
const zh =
    (e, t, n, i = {}, o, l) =>
    (u) => {
      const d = kh(i, e) || {},
        f = d.delay || i.delay || 0;
      let { elapsed: p = 0 } = i;
      p = p - yr(f);
      let m = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...d,
        delay: -p,
        onUpdate: (v) => {
          t.set(v), d.onUpdate && d.onUpdate(v);
        },
        onComplete: () => {
          u(), d.onComplete && d.onComplete();
        },
        name: e,
        motionValue: t,
        element: l ? void 0 : o,
      };
      aN(d) || (m = { ...m, ...RE(e, m) }),
        m.duration && (m.duration = yr(m.duration)),
        m.repeatDelay && (m.repeatDelay = yr(m.repeatDelay)),
        m.from !== void 0 && (m.keyframes[0] = m.from);
      let y = !1;
      if (
        ((m.type === !1 || (m.duration === 0 && !m.repeatDelay)) &&
          ((m.duration = 0), m.delay === 0 && (y = !0)),
        y && !l && t.get() !== void 0)
      ) {
        const v = Lu(m.keyframes, d);
        if (v !== void 0)
          return (
            qe.update(() => {
              m.onUpdate(v), m.onComplete();
            }),
            new oN([])
          );
      }
      return !l && ov.supports(m) ? new ov(m) : new Vu(m);
    },
  lN = (e) => !!(e && typeof e == "object" && e.mix && e.toValue),
  uN = (e) => (Ef(e) ? e[e.length - 1] || 0 : e);
function Bh(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function Uh(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
class $h {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return Bh(this.subscriptions, t), () => Uh(this.subscriptions, t);
  }
  notify(t, n, i) {
    const o = this.subscriptions.length;
    if (o)
      if (o === 1) this.subscriptions[0](t, n, i);
      else
        for (let l = 0; l < o; l++) {
          const u = this.subscriptions[l];
          u && u(t, n, i);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const av = 30,
  cN = (e) => !isNaN(parseFloat(e)),
  zo = { current: void 0 };
class dN {
  constructor(t, n = {}) {
    (this.version = "11.13.1"),
      (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (i, o = !0) => {
        const l = Zn.now();
        this.updatedAt !== l && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(i),
          this.current !== this.prev &&
            this.events.change &&
            this.events.change.notify(this.current),
          o &&
            this.events.renderRequest &&
            this.events.renderRequest.notify(this.current);
      }),
      (this.hasAnimated = !1),
      this.setCurrent(t),
      (this.owner = n.owner);
  }
  setCurrent(t) {
    (this.current = t),
      (this.updatedAt = Zn.now()),
      this.canTrackVelocity === null &&
        t !== void 0 &&
        (this.canTrackVelocity = cN(this.current));
  }
  setPrevFrameValue(t = this.current) {
    (this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt);
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new $h());
    const i = this.events[t].add(n);
    return t === "change"
      ? () => {
          i(),
            qe.read(() => {
              this.events.change.getSize() || this.stop();
            });
        }
      : i;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, n) {
    (this.passiveEffect = t), (this.stopPassiveEffect = n);
  }
  set(t, n = !0) {
    !n || !this.passiveEffect
      ? this.updateAndNotify(t, n)
      : this.passiveEffect(t, this.updateAndNotify);
  }
  setWithVelocity(t, n, i) {
    this.set(n),
      (this.prev = void 0),
      (this.prevFrameValue = t),
      (this.prevUpdatedAt = this.updatedAt - i);
  }
  jump(t, n = !0) {
    this.updateAndNotify(t),
      (this.prev = t),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      n && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
  get() {
    return zo.current && zo.current.push(this), this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = Zn.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      t - this.updatedAt > av
    )
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, av);
    return nS(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  start(t) {
    return (
      this.stop(),
      new Promise((n) => {
        (this.hasAnimated = !0),
          (this.animation = t(n)),
          this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation();
      })
    );
  }
  stop() {
    this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Ri(e, t) {
  return new dN(e, t);
}
function fN(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Ri(n));
}
function hN(e, t) {
  const n = Iu(e, t);
  let { transitionEnd: i = {}, transition: o = {}, ...l } = n || {};
  l = { ...l, ...i };
  for (const u in l) {
    const d = uN(l[u]);
    fN(e, u, d);
  }
}
const Wh = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
  pN = "framerAppearId",
  hS = "data-" + Wh(pN);
function pS(e) {
  return e.props[hS];
}
const At = (e) => !!(e && e.getVelocity);
function mN(e) {
  return !!(At(e) && e.add);
}
function Lf(e, t) {
  const n = e.getValue("willChange");
  if (mN(n)) return n.add(t);
}
function gN({ protectedKeys: e, needsAnimating: t }, n) {
  const i = e.hasOwnProperty(n) && t[n] !== !0;
  return (t[n] = !1), i;
}
function mS(e, t, { delay: n = 0, transitionOverride: i, type: o } = {}) {
  var l;
  let { transition: u = e.getDefaultTransition(), transitionEnd: d, ...f } = t;
  i && (u = i);
  const p = [],
    m = o && e.animationState && e.animationState.getState()[o];
  for (const y in f) {
    const v = e.getValue(
        y,
        (l = e.latestValues[y]) !== null && l !== void 0 ? l : null
      ),
      C = f[y];
    if (C === void 0 || (m && gN(m, y))) continue;
    const k = { delay: n, ...kh(u || {}, y) };
    let b = !1;
    if (window.MotionHandoffAnimation) {
      const E = pS(e);
      if (E) {
        const _ = window.MotionHandoffAnimation(E, y, qe);
        _ !== null && ((k.startTime = _), (b = !0));
      }
    }
    Lf(e, y),
      v.start(
        zh(y, v, C, e.shouldReduceMotion && js.has(y) ? { type: !1 } : k, e, b)
      );
    const P = v.animation;
    P && p.push(P);
  }
  return (
    d &&
      Promise.all(p).then(() => {
        qe.update(() => {
          d && hN(e, d);
        });
      }),
    p
  );
}
function Vf(e, t, n = {}) {
  var i;
  const o = Iu(
    e,
    t,
    n.type === "exit"
      ? (i = e.presenceContext) === null || i === void 0
        ? void 0
        : i.custom
      : void 0
  );
  let { transition: l = e.getDefaultTransition() || {} } = o || {};
  n.transitionOverride && (l = n.transitionOverride);
  const u = o ? () => Promise.all(mS(e, o, n)) : () => Promise.resolve(),
    d =
      e.variantChildren && e.variantChildren.size
        ? (p = 0) => {
            const {
              delayChildren: m = 0,
              staggerChildren: y,
              staggerDirection: v,
            } = l;
            return yN(e, t, m + p, y, v, n);
          }
        : () => Promise.resolve(),
    { when: f } = l;
  if (f) {
    const [p, m] = f === "beforeChildren" ? [u, d] : [d, u];
    return p().then(() => m());
  } else return Promise.all([u(), d(n.delay)]);
}
function yN(e, t, n = 0, i = 0, o = 1, l) {
  const u = [],
    d = (e.variantChildren.size - 1) * i,
    f = o === 1 ? (p = 0) => p * i : (p = 0) => d - p * i;
  return (
    Array.from(e.variantChildren)
      .sort(vN)
      .forEach((p, m) => {
        p.notify("AnimationStart", t),
          u.push(
            Vf(p, t, { ...l, delay: n + f(m) }).then(() =>
              p.notify("AnimationComplete", t)
            )
          );
      }),
    Promise.all(u)
  );
}
function vN(e, t) {
  return e.sortNodePosition(t);
}
function xN(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let i;
  if (Array.isArray(t)) {
    const o = t.map((l) => Vf(e, l, n));
    i = Promise.all(o);
  } else if (typeof t == "string") i = Vf(e, t, n);
  else {
    const o = typeof t == "function" ? Iu(e, t, n.custom) : t;
    i = Promise.all(mS(e, o, n));
  }
  return i.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const wN = _h.length;
function gS(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const n = e.parent ? gS(e.parent) || {} : {};
    return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
  }
  const t = {};
  for (let n = 0; n < wN; n++) {
    const i = _h[n],
      o = e.props[i];
    (Ko(o) || o === !1) && (t[i] = o);
  }
  return t;
}
const SN = [...Th].reverse(),
  bN = Th.length;
function CN(e) {
  return (t) =>
    Promise.all(t.map(({ animation: n, options: i }) => xN(e, n, i)));
}
function PN(e) {
  let t = CN(e),
    n = lv(),
    i = !0;
  const o = (f) => (p, m) => {
    var y;
    const v = Iu(
      e,
      m,
      f === "exit"
        ? (y = e.presenceContext) === null || y === void 0
          ? void 0
          : y.custom
        : void 0
    );
    if (v) {
      const { transition: C, transitionEnd: k, ...b } = v;
      p = { ...p, ...b, ...k };
    }
    return p;
  };
  function l(f) {
    t = f(e);
  }
  function u(f) {
    const { props: p } = e,
      m = gS(e.parent) || {},
      y = [],
      v = new Set();
    let C = {},
      k = 1 / 0;
    for (let P = 0; P < bN; P++) {
      const E = SN[P],
        _ = n[E],
        O = p[E] !== void 0 ? p[E] : m[E],
        j = Ko(O),
        L = E === f ? _.isActive : null;
      L === !1 && (k = P);
      let W = O === m[E] && O !== p[E] && j;
      if (
        (W && i && e.manuallyAnimateOnMount && (W = !1),
        (_.protectedKeys = { ...C }),
        (!_.isActive && L === null) ||
          (!O && !_.prevProp) ||
          ju(O) ||
          typeof O == "boolean")
      )
        continue;
      const U = TN(_.prevProp, O);
      let X = U || (E === f && _.isActive && !W && j) || (P > k && j),
        ce = !1;
      const he = Array.isArray(O) ? O : [O];
      let we = he.reduce(o(E), {});
      L === !1 && (we = {});
      const { prevResolvedValues: Y = {} } = _,
        ie = { ...Y, ...we },
        K = (se) => {
          (X = !0),
            v.has(se) && ((ce = !0), v.delete(se)),
            (_.needsAnimating[se] = !0);
          const z = e.getValue(se);
          z && (z.liveStyle = !1);
        };
      for (const se in ie) {
        const z = we[se],
          ne = Y[se];
        if (C.hasOwnProperty(se)) continue;
        let J = !1;
        Ef(z) && Ef(ne) ? (J = !kw(z, ne)) : (J = z !== ne),
          J
            ? z != null
              ? K(se)
              : v.add(se)
            : z !== void 0 && v.has(se)
            ? K(se)
            : (_.protectedKeys[se] = !0);
      }
      (_.prevProp = O),
        (_.prevResolvedValues = we),
        _.isActive && (C = { ...C, ...we }),
        i && e.blockInitialAnimation && (X = !1),
        X &&
          (!(W && U) || ce) &&
          y.push(...he.map((se) => ({ animation: se, options: { type: E } })));
    }
    if (v.size) {
      const P = {};
      v.forEach((E) => {
        const _ = e.getBaseTarget(E),
          O = e.getValue(E);
        O && (O.liveStyle = !0), (P[E] = _ ?? null);
      }),
        y.push({ animation: P });
    }
    let b = !!y.length;
    return (
      i &&
        (p.initial === !1 || p.initial === p.animate) &&
        !e.manuallyAnimateOnMount &&
        (b = !1),
      (i = !1),
      b ? t(y) : Promise.resolve()
    );
  }
  function d(f, p) {
    var m;
    if (n[f].isActive === p) return Promise.resolve();
    (m = e.variantChildren) === null ||
      m === void 0 ||
      m.forEach((v) => {
        var C;
        return (C = v.animationState) === null || C === void 0
          ? void 0
          : C.setActive(f, p);
      }),
      (n[f].isActive = p);
    const y = u(f);
    for (const v in n) n[v].protectedKeys = {};
    return y;
  }
  return {
    animateChanges: u,
    setActive: d,
    setAnimateFunction: l,
    getState: () => n,
    reset: () => {
      (n = lv()), (i = !0);
    },
  };
}
function TN(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !kw(t, e) : !1;
}
function ws(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function lv() {
  return {
    animate: ws(!0),
    whileInView: ws(),
    whileHover: ws(),
    whileTap: ws(),
    whileDrag: ws(),
    whileFocus: ws(),
    exit: ws(),
  };
}
class is {
  constructor(t) {
    (this.isMounted = !1), (this.node = t);
  }
  update() {}
}
class _N extends is {
  constructor(t) {
    super(t), t.animationState || (t.animationState = PN(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    ju(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(),
      { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    this.node.animationState.reset(),
      (t = this.unmountControls) === null || t === void 0 || t.call(this);
  }
}
let kN = 0;
class EN extends is {
  constructor() {
    super(...arguments), (this.id = kN++);
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext,
      { isPresent: i } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === i) return;
    const o = this.node.animationState.setActive("exit", !t);
    n && !t && o.then(() => n(this.id));
  }
  mount() {
    const { register: t } = this.node.presenceContext || {};
    t && (this.unmount = t(this.id));
  }
  unmount() {}
}
const AN = { animation: { Feature: _N }, exit: { Feature: EN } };
function yS(e, t, n) {
  var i;
  if (e instanceof Element) return [e];
  if (typeof e == "string") {
    let o = document;
    const l = (i = void 0) !== null && i !== void 0 ? i : o.querySelectorAll(e);
    return l ? Array.from(l) : [];
  }
  return Array.from(e);
}
const Rn = { x: !1, y: !1 };
function vS() {
  return Rn.x || Rn.y;
}
function uv(e) {
  return (t) => {
    t.pointerType === "touch" || vS() || e(t);
  };
}
function NN(e, t, n = {}) {
  const i = new AbortController(),
    o = { passive: !0, ...n, signal: i.signal },
    l = uv((u) => {
      const { target: d } = u,
        f = t(u);
      if (!f || !d) return;
      const p = uv((m) => {
        f(m), d.removeEventListener("pointerleave", p);
      });
      d.addEventListener("pointerleave", p, o);
    });
  return (
    yS(e).forEach((u) => {
      u.addEventListener("pointerenter", l, o);
    }),
    () => i.abort()
  );
}
function RN(e) {
  return e === "x" || e === "y"
    ? Rn[e]
      ? null
      : ((Rn[e] = !0),
        () => {
          Rn[e] = !1;
        })
    : Rn.x || Rn.y
    ? null
    : ((Rn.x = Rn.y = !0),
      () => {
        Rn.x = Rn.y = !1;
      });
}
const xS = (e) =>
  e.pointerType === "mouse"
    ? typeof e.button != "number" || e.button <= 0
    : e.isPrimary !== !1;
function ga(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
const DN = (e) => (t) => xS(t) && e(t, ga(t));
function gr(e, t, n, i = { passive: !0 }) {
  return e.addEventListener(t, n, i), () => e.removeEventListener(t, n);
}
function Gr(e, t, n, i) {
  return gr(e, t, DN(n), i);
}
const cv = (e, t) => Math.abs(e - t);
function ON(e, t) {
  const n = cv(e.x, t.x),
    i = cv(e.y, t.y);
  return Math.sqrt(n ** 2 + i ** 2);
}
class wS {
  constructor(
    t,
    n,
    { transformPagePoint: i, contextWindow: o, dragSnapToOrigin: l = !1 } = {}
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const y = ef(this.lastMoveEventInfo, this.history),
          v = this.startEvent !== null,
          C = ON(y.offset, { x: 0, y: 0 }) >= 3;
        if (!v && !C) return;
        const { point: k } = y,
          { timestamp: b } = Et;
        this.history.push({ ...k, timestamp: b });
        const { onStart: P, onMove: E } = this.handlers;
        v ||
          (P && P(this.lastMoveEvent, y),
          (this.startEvent = this.lastMoveEvent)),
          E && E(this.lastMoveEvent, y);
      }),
      (this.handlePointerMove = (y, v) => {
        (this.lastMoveEvent = y),
          (this.lastMoveEventInfo = Jd(v, this.transformPagePoint)),
          qe.update(this.updatePoint, !0);
      }),
      (this.handlePointerUp = (y, v) => {
        this.end();
        const { onEnd: C, onSessionEnd: k, resumeAnimation: b } = this.handlers;
        if (
          (this.dragSnapToOrigin && b && b(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const P = ef(
          y.type === "pointercancel"
            ? this.lastMoveEventInfo
            : Jd(v, this.transformPagePoint),
          this.history
        );
        this.startEvent && C && C(y, P), k && k(y, P);
      }),
      !xS(t))
    )
      return;
    (this.dragSnapToOrigin = l),
      (this.handlers = n),
      (this.transformPagePoint = i),
      (this.contextWindow = o || window);
    const u = ga(t),
      d = Jd(u, this.transformPagePoint),
      { point: f } = d,
      { timestamp: p } = Et;
    this.history = [{ ...f, timestamp: p }];
    const { onSessionStart: m } = n;
    m && m(t, ef(d, this.history)),
      (this.removeListeners = Kr(
        Gr(this.contextWindow, "pointermove", this.handlePointerMove),
        Gr(this.contextWindow, "pointerup", this.handlePointerUp),
        Gr(this.contextWindow, "pointercancel", this.handlePointerUp)
      ));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), Sr(this.updatePoint);
  }
}
function Jd(e, t) {
  return t ? { point: t(e.point) } : e;
}
function dv(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function ef({ point: e }, t) {
  return {
    point: e,
    delta: dv(e, SS(t)),
    offset: dv(e, MN(t)),
    velocity: jN(t, 0.1),
  };
}
function MN(e) {
  return e[0];
}
function SS(e) {
  return e[e.length - 1];
}
function jN(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    i = null;
  const o = SS(e);
  for (; n >= 0 && ((i = e[n]), !(o.timestamp - i.timestamp > yr(t))); ) n--;
  if (!i) return { x: 0, y: 0 };
  const l = vr(o.timestamp - i.timestamp);
  if (l === 0) return { x: 0, y: 0 };
  const u = { x: (o.x - i.x) / l, y: (o.y - i.y) / l };
  return u.x === 1 / 0 && (u.x = 0), u.y === 1 / 0 && (u.y = 0), u;
}
function gi(e) {
  return (
    e &&
    typeof e == "object" &&
    Object.prototype.hasOwnProperty.call(e, "current")
  );
}
const bS = 1e-4,
  IN = 1 - bS,
  LN = 1 + bS,
  CS = 0.01,
  VN = 0 - CS,
  FN = 0 + CS;
function dn(e) {
  return e.max - e.min;
}
function zN(e, t, n) {
  return Math.abs(e - t) <= n;
}
function fv(e, t, n, i = 0.5) {
  (e.origin = i),
    (e.originPoint = it(t.min, t.max, e.origin)),
    (e.scale = dn(n) / dn(t)),
    (e.translate = it(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= IN && e.scale <= LN) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= VN && e.translate <= FN) || isNaN(e.translate)) &&
      (e.translate = 0);
}
function Bo(e, t, n, i) {
  fv(e.x, t.x, n.x, i ? i.originX : void 0),
    fv(e.y, t.y, n.y, i ? i.originY : void 0);
}
function hv(e, t, n) {
  (e.min = n.min + t.min), (e.max = e.min + dn(t));
}
function BN(e, t, n) {
  hv(e.x, t.x, n.x), hv(e.y, t.y, n.y);
}
function pv(e, t, n) {
  (e.min = t.min - n.min), (e.max = e.min + dn(t));
}
function Uo(e, t, n) {
  pv(e.x, t.x, n.x), pv(e.y, t.y, n.y);
}
function UN(e, { min: t, max: n }, i) {
  return (
    t !== void 0 && e < t
      ? (e = i ? it(t, e, i.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = i ? it(n, e, i.max) : Math.min(e, n)),
    e
  );
}
function mv(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0,
  };
}
function $N(e, { top: t, left: n, bottom: i, right: o }) {
  return { x: mv(e.x, n, o), y: mv(e.y, t, i) };
}
function gv(e, t) {
  let n = t.min - e.min,
    i = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, i] = [i, n]), { min: n, max: i };
}
function WN(e, t) {
  return { x: gv(e.x, t.x), y: gv(e.y, t.y) };
}
function HN(e, t) {
  let n = 0.5;
  const i = dn(e),
    o = dn(t);
  return (
    o > i
      ? (n = Ni(t.min, t.max - i, e.min))
      : i > o && (n = Ni(e.min, e.max - o, t.min)),
    br(0, 1, n)
  );
}
function QN(e, t) {
  const n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
const Ff = 0.35;
function qN(e = Ff) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = Ff),
    { x: yv(e, "left", "right"), y: yv(e, "top", "bottom") }
  );
}
function yv(e, t, n) {
  return { min: vv(e, t), max: vv(e, n) };
}
function vv(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const xv = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  yi = () => ({ x: xv(), y: xv() }),
  wv = () => ({ min: 0, max: 0 }),
  pt = () => ({ x: wv(), y: wv() });
function xn(e) {
  return [e("x"), e("y")];
}
function PS({ top: e, left: t, right: n, bottom: i }) {
  return { x: { min: t, max: n }, y: { min: e, max: i } };
}
function KN({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function GN(e, t) {
  if (!t) return e;
  const n = t({ x: e.left, y: e.top }),
    i = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: i.y, right: i.x };
}
function tf(e) {
  return e === void 0 || e === 1;
}
function zf({ scale: e, scaleX: t, scaleY: n }) {
  return !tf(e) || !tf(t) || !tf(n);
}
function Ss(e) {
  return (
    zf(e) ||
    TS(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function TS(e) {
  return Sv(e.x) || Sv(e.y);
}
function Sv(e) {
  return e && e !== "0%";
}
function su(e, t, n) {
  const i = e - n,
    o = t * i;
  return n + o;
}
function bv(e, t, n, i, o) {
  return o !== void 0 && (e = su(e, o, i)), su(e, n, i) + t;
}
function Bf(e, t = 0, n = 1, i, o) {
  (e.min = bv(e.min, t, n, i, o)), (e.max = bv(e.max, t, n, i, o));
}
function _S(e, { x: t, y: n }) {
  Bf(e.x, t.translate, t.scale, t.originPoint),
    Bf(e.y, n.translate, n.scale, n.originPoint);
}
const Cv = 0.999999999999,
  Pv = 1.0000000000001;
function ZN(e, t, n, i = !1) {
  const o = n.length;
  if (!o) return;
  t.x = t.y = 1;
  let l, u;
  for (let d = 0; d < o; d++) {
    (l = n[d]), (u = l.projectionDelta);
    const { visualElement: f } = l.options;
    (f && f.props.style && f.props.style.display === "contents") ||
      (i &&
        l.options.layoutScroll &&
        l.scroll &&
        l !== l.root &&
        xi(e, { x: -l.scroll.offset.x, y: -l.scroll.offset.y }),
      u && ((t.x *= u.x.scale), (t.y *= u.y.scale), _S(e, u)),
      i && Ss(l.latestValues) && xi(e, l.latestValues));
  }
  t.x < Pv && t.x > Cv && (t.x = 1), t.y < Pv && t.y > Cv && (t.y = 1);
}
function vi(e, t) {
  (e.min = e.min + t), (e.max = e.max + t);
}
function Tv(e, t, n, i, o = 0.5) {
  const l = it(e.min, e.max, o);
  Bf(e, t, n, l, i);
}
function xi(e, t) {
  Tv(e.x, t.x, t.scaleX, t.scale, t.originX),
    Tv(e.y, t.y, t.scaleY, t.scale, t.originY);
}
function kS(e, t) {
  return PS(GN(e.getBoundingClientRect(), t));
}
function XN(e, t, n) {
  const i = kS(e, n),
    { scroll: o } = t;
  return o && (vi(i.x, o.offset.x), vi(i.y, o.offset.y)), i;
}
const ES = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  YN = new WeakMap();
class JN {
  constructor(t) {
    (this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = pt()),
      (this.visualElement = t);
  }
  start(t, { snapToCursor: n = !1 } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1) return;
    const o = (m) => {
        const { dragSnapToOrigin: y } = this.getProps();
        y ? this.pauseAnimation() : this.stopAnimation(),
          n && this.snapToCursor(ga(m).point);
      },
      l = (m, y) => {
        const { drag: v, dragPropagation: C, onDragStart: k } = this.getProps();
        if (
          v &&
          !C &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = RN(v)),
          !this.openDragLock)
        )
          return;
        (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          xn((P) => {
            let E = this.getAxisMotionValue(P).get() || 0;
            if (Gn.test(E)) {
              const { projection: _ } = this.visualElement;
              if (_ && _.layout) {
                const O = _.layout.layoutBox[P];
                O && (E = dn(O) * (parseFloat(E) / 100));
              }
            }
            this.originPoint[P] = E;
          }),
          k && qe.postRender(() => k(m, y)),
          Lf(this.visualElement, "transform");
        const { animationState: b } = this.visualElement;
        b && b.setActive("whileDrag", !0);
      },
      u = (m, y) => {
        const {
          dragPropagation: v,
          dragDirectionLock: C,
          onDirectionLock: k,
          onDrag: b,
        } = this.getProps();
        if (!v && !this.openDragLock) return;
        const { offset: P } = y;
        if (C && this.currentDirection === null) {
          (this.currentDirection = eR(P)),
            this.currentDirection !== null && k && k(this.currentDirection);
          return;
        }
        this.updateAxis("x", y.point, P),
          this.updateAxis("y", y.point, P),
          this.visualElement.render(),
          b && b(m, y);
      },
      d = (m, y) => this.stop(m, y),
      f = () =>
        xn((m) => {
          var y;
          return (
            this.getAnimationState(m) === "paused" &&
            ((y = this.getAxisMotionValue(m).animation) === null || y === void 0
              ? void 0
              : y.play())
          );
        }),
      { dragSnapToOrigin: p } = this.getProps();
    this.panSession = new wS(
      t,
      {
        onSessionStart: o,
        onStart: l,
        onMove: u,
        onSessionEnd: d,
        resumeAnimation: f,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: p,
        contextWindow: ES(this.visualElement),
      }
    );
  }
  stop(t, n) {
    const i = this.isDragging;
    if ((this.cancel(), !i)) return;
    const { velocity: o } = n;
    this.startAnimation(o);
    const { onDragEnd: l } = this.getProps();
    l && qe.postRender(() => l(t, n));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    t && (t.isAnimationBlocked = !1),
      this.panSession && this.panSession.end(),
      (this.panSession = void 0);
    const { dragPropagation: i } = this.getProps();
    !i &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      n && n.setActive("whileDrag", !1);
  }
  updateAxis(t, n, i) {
    const { drag: o } = this.getProps();
    if (!i || !Vl(t, o, this.currentDirection)) return;
    const l = this.getAxisMotionValue(t);
    let u = this.originPoint[t] + i[t];
    this.constraints &&
      this.constraints[t] &&
      (u = UN(u, this.constraints[t], this.elastic[t])),
      l.set(u);
  }
  resolveConstraints() {
    var t;
    const { dragConstraints: n, dragElastic: i } = this.getProps(),
      o =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : (t = this.visualElement.projection) === null || t === void 0
          ? void 0
          : t.layout,
      l = this.constraints;
    n && gi(n)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : n && o
      ? (this.constraints = $N(o.layoutBox, n))
      : (this.constraints = !1),
      (this.elastic = qN(i)),
      l !== this.constraints &&
        o &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        xn((u) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(u) &&
            (this.constraints[u] = QN(o.layoutBox[u], this.constraints[u]));
        });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !gi(t)) return !1;
    const i = t.current,
      { projection: o } = this.visualElement;
    if (!o || !o.layout) return !1;
    const l = XN(i, o.root, this.visualElement.getTransformPagePoint());
    let u = WN(o.layout.layoutBox, l);
    if (n) {
      const d = n(KN(u));
      (this.hasMutatedConstraints = !!d), d && (u = PS(d));
    }
    return u;
  }
  startAnimation(t) {
    const {
        drag: n,
        dragMomentum: i,
        dragElastic: o,
        dragTransition: l,
        dragSnapToOrigin: u,
        onDragTransitionEnd: d,
      } = this.getProps(),
      f = this.constraints || {},
      p = xn((m) => {
        if (!Vl(m, n, this.currentDirection)) return;
        let y = (f && f[m]) || {};
        u && (y = { min: 0, max: 0 });
        const v = o ? 200 : 1e6,
          C = o ? 40 : 1e7,
          k = {
            type: "inertia",
            velocity: i ? t[m] : 0,
            bounceStiffness: v,
            bounceDamping: C,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...l,
            ...y,
          };
        return this.startAxisValueAnimation(m, k);
      });
    return Promise.all(p).then(d);
  }
  startAxisValueAnimation(t, n) {
    const i = this.getAxisMotionValue(t);
    return (
      Lf(this.visualElement, t), i.start(zh(t, i, 0, n, this.visualElement, !1))
    );
  }
  stopAnimation() {
    xn((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    xn((t) => {
      var n;
      return (n = this.getAxisMotionValue(t).animation) === null || n === void 0
        ? void 0
        : n.pause();
    });
  }
  getAnimationState(t) {
    var n;
    return (n = this.getAxisMotionValue(t).animation) === null || n === void 0
      ? void 0
      : n.state;
  }
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`,
      i = this.visualElement.getProps(),
      o = i[n];
    return (
      o ||
      this.visualElement.getValue(t, (i.initial ? i.initial[t] : void 0) || 0)
    );
  }
  snapToCursor(t) {
    xn((n) => {
      const { drag: i } = this.getProps();
      if (!Vl(n, i, this.currentDirection)) return;
      const { projection: o } = this.visualElement,
        l = this.getAxisMotionValue(n);
      if (o && o.layout) {
        const { min: u, max: d } = o.layout.layoutBox[n];
        l.set(t[n] - it(u, d, 0.5));
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: n } = this.getProps(),
      { projection: i } = this.visualElement;
    if (!gi(n) || !i || !this.constraints) return;
    this.stopAnimation();
    const o = { x: 0, y: 0 };
    xn((u) => {
      const d = this.getAxisMotionValue(u);
      if (d && this.constraints !== !1) {
        const f = d.get();
        o[u] = HN({ min: f, max: f }, this.constraints[u]);
      }
    });
    const { transformTemplate: l } = this.visualElement.getProps();
    (this.visualElement.current.style.transform = l ? l({}, "") : "none"),
      i.root && i.root.updateScroll(),
      i.updateLayout(),
      this.resolveConstraints(),
      xn((u) => {
        if (!Vl(u, t, null)) return;
        const d = this.getAxisMotionValue(u),
          { min: f, max: p } = this.constraints[u];
        d.set(it(f, p, o[u]));
      });
  }
  addListeners() {
    if (!this.visualElement.current) return;
    YN.set(this.visualElement, this);
    const t = this.visualElement.current,
      n = Gr(t, "pointerdown", (f) => {
        const { drag: p, dragListener: m = !0 } = this.getProps();
        p && m && this.start(f);
      }),
      i = () => {
        const { dragConstraints: f } = this.getProps();
        gi(f) && f.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: o } = this.visualElement,
      l = o.addEventListener("measure", i);
    o && !o.layout && (o.root && o.root.updateScroll(), o.updateLayout()),
      qe.read(i);
    const u = gr(window, "resize", () => this.scalePositionWithinConstraints()),
      d = o.addEventListener(
        "didUpdate",
        ({ delta: f, hasLayoutChanged: p }) => {
          this.isDragging &&
            p &&
            (xn((m) => {
              const y = this.getAxisMotionValue(m);
              y &&
                ((this.originPoint[m] += f[m].translate),
                y.set(y.get() + f[m].translate));
            }),
            this.visualElement.render());
        }
      );
    return () => {
      u(), n(), l(), d && d();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(),
      {
        drag: n = !1,
        dragDirectionLock: i = !1,
        dragPropagation: o = !1,
        dragConstraints: l = !1,
        dragElastic: u = Ff,
        dragMomentum: d = !0,
      } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: i,
      dragPropagation: o,
      dragConstraints: l,
      dragElastic: u,
      dragMomentum: d,
    };
  }
}
function Vl(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function eR(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n;
}
class tR extends is {
  constructor(t) {
    super(t),
      (this.removeGroupControls = Ut),
      (this.removeListeners = Ut),
      (this.controls = new JN(t));
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Ut);
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners();
  }
}
const _v = (e) => (t, n) => {
  e && qe.postRender(() => e(t, n));
};
class nR extends is {
  constructor() {
    super(...arguments), (this.removePointerDownListener = Ut);
  }
  onPointerDown(t) {
    this.session = new wS(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: ES(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: t,
      onPanStart: n,
      onPan: i,
      onPanEnd: o,
    } = this.node.getProps();
    return {
      onSessionStart: _v(t),
      onStart: _v(n),
      onMove: i,
      onEnd: (l, u) => {
        delete this.session, o && qe.postRender(() => o(l, u));
      },
    };
  }
  mount() {
    this.removePointerDownListener = Gr(this.node.current, "pointerdown", (t) =>
      this.onPointerDown(t)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
const Hh = S.createContext(null);
function rR() {
  const e = S.useContext(Hh);
  if (e === null) return [!0, null];
  const { isPresent: t, onExitComplete: n, register: i } = e,
    o = S.useId();
  S.useEffect(() => i(o), []);
  const l = S.useCallback(() => n && n(o), [o, n]);
  return !t && n ? [!1, l] : [!0];
}
const AS = S.createContext({}),
  NS = S.createContext({}),
  Wl = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function kv(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
const Do = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == "string")
        if (Pe.test(e)) e = parseFloat(e);
        else return e;
      const n = kv(e, t.target.x),
        i = kv(e, t.target.y);
      return `${n}% ${i}%`;
    },
  },
  sR = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      const i = e,
        o = es.parse(e);
      if (o.length > 5) return i;
      const l = es.createTransformer(e),
        u = typeof o[0] != "number" ? 1 : 0,
        d = n.x.scale * t.x,
        f = n.y.scale * t.y;
      (o[0 + u] /= d), (o[1 + u] /= f);
      const p = it(d, f, 0.5);
      return (
        typeof o[2 + u] == "number" && (o[2 + u] /= p),
        typeof o[3 + u] == "number" && (o[3 + u] /= p),
        l(o)
      );
    },
  },
  iu = {};
function iR(e) {
  Object.assign(iu, e);
}
const { schedule: Qh } = Aw(queueMicrotask, !1);
class oR extends S.Component {
  componentDidMount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: i,
        layoutId: o,
      } = this.props,
      { projection: l } = t;
    iR(aR),
      l &&
        (n.group && n.group.add(l),
        i && i.register && o && i.register(l),
        l.root.didUpdate(),
        l.addEventListener("animationComplete", () => {
          this.safeToRemove();
        }),
        l.setOptions({
          ...l.options,
          onExitComplete: () => this.safeToRemove(),
        })),
      (Wl.hasEverUpdated = !0);
  }
  getSnapshotBeforeUpdate(t) {
    const {
        layoutDependency: n,
        visualElement: i,
        drag: o,
        isPresent: l,
      } = this.props,
      u = i.projection;
    return (
      u &&
        ((u.isPresent = l),
        o || t.layoutDependency !== n || n === void 0
          ? u.willUpdate()
          : this.safeToRemove(),
        t.isPresent !== l &&
          (l
            ? u.promote()
            : u.relegate() ||
              qe.postRender(() => {
                const d = u.getStack();
                (!d || !d.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t &&
      (t.root.didUpdate(),
      Qh.postRender(() => {
        !t.currentAnimation && t.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: i,
      } = this.props,
      { projection: o } = t;
    o &&
      (o.scheduleCheckAfterUnmount(),
      n && n.group && n.group.remove(o),
      i && i.deregister && i.deregister(o));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function RS(e) {
  const [t, n] = rR(),
    i = S.useContext(AS);
  return w.jsx(oR, {
    ...e,
    layoutGroup: i,
    switchLayoutGroup: S.useContext(NS),
    isPresent: t,
    safeToRemove: n,
  });
}
const aR = {
    borderRadius: {
      ...Do,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: Do,
    borderTopRightRadius: Do,
    borderBottomLeftRadius: Do,
    borderBottomRightRadius: Do,
    boxShadow: sR,
  },
  DS = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  lR = DS.length,
  Ev = (e) => (typeof e == "string" ? parseFloat(e) : e),
  Av = (e) => typeof e == "number" || Pe.test(e);
function uR(e, t, n, i, o, l) {
  o
    ? ((e.opacity = it(0, n.opacity !== void 0 ? n.opacity : 1, cR(i))),
      (e.opacityExit = it(t.opacity !== void 0 ? t.opacity : 1, 0, dR(i))))
    : l &&
      (e.opacity = it(
        t.opacity !== void 0 ? t.opacity : 1,
        n.opacity !== void 0 ? n.opacity : 1,
        i
      ));
  for (let u = 0; u < lR; u++) {
    const d = `border${DS[u]}Radius`;
    let f = Nv(t, d),
      p = Nv(n, d);
    if (f === void 0 && p === void 0) continue;
    f || (f = 0),
      p || (p = 0),
      f === 0 || p === 0 || Av(f) === Av(p)
        ? ((e[d] = Math.max(it(Ev(f), Ev(p), i), 0)),
          (Gn.test(p) || Gn.test(f)) && (e[d] += "%"))
        : (e[d] = p);
  }
  (t.rotate || n.rotate) && (e.rotate = it(t.rotate || 0, n.rotate || 0, i));
}
function Nv(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const cR = OS(0, 0.5, Iw),
  dR = OS(0.5, 0.95, Ut);
function OS(e, t, n) {
  return (i) => (i < e ? 0 : i > t ? 1 : n(Ni(e, t, i)));
}
function Rv(e, t) {
  (e.min = t.min), (e.max = t.max);
}
function vn(e, t) {
  Rv(e.x, t.x), Rv(e.y, t.y);
}
function Dv(e, t) {
  (e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin);
}
function Ov(e, t, n, i, o) {
  return (
    (e -= t), (e = su(e, 1 / n, i)), o !== void 0 && (e = su(e, 1 / o, i)), e
  );
}
function fR(e, t = 0, n = 1, i = 0.5, o, l = e, u = e) {
  if (
    (Gn.test(t) &&
      ((t = parseFloat(t)), (t = it(u.min, u.max, t / 100) - u.min)),
    typeof t != "number")
  )
    return;
  let d = it(l.min, l.max, i);
  e === l && (d -= t),
    (e.min = Ov(e.min, t, n, d, o)),
    (e.max = Ov(e.max, t, n, d, o));
}
function Mv(e, t, [n, i, o], l, u) {
  fR(e, t[n], t[i], t[o], t.scale, l, u);
}
const hR = ["x", "scaleX", "originX"],
  pR = ["y", "scaleY", "originY"];
function jv(e, t, n, i) {
  Mv(e.x, t, hR, n ? n.x : void 0, i ? i.x : void 0),
    Mv(e.y, t, pR, n ? n.y : void 0, i ? i.y : void 0);
}
function Iv(e) {
  return e.translate === 0 && e.scale === 1;
}
function MS(e) {
  return Iv(e.x) && Iv(e.y);
}
function Lv(e, t) {
  return e.min === t.min && e.max === t.max;
}
function mR(e, t) {
  return Lv(e.x, t.x) && Lv(e.y, t.y);
}
function Vv(e, t) {
  return (
    Math.round(e.min) === Math.round(t.min) &&
    Math.round(e.max) === Math.round(t.max)
  );
}
function jS(e, t) {
  return Vv(e.x, t.x) && Vv(e.y, t.y);
}
function Fv(e) {
  return dn(e.x) / dn(e.y);
}
function zv(e, t) {
  return (
    e.translate === t.translate &&
    e.scale === t.scale &&
    e.originPoint === t.originPoint
  );
}
class gR {
  constructor() {
    this.members = [];
  }
  add(t) {
    Bh(this.members, t), t.scheduleRender();
  }
  remove(t) {
    if (
      (Uh(this.members, t),
      t === this.prevLead && (this.prevLead = void 0),
      t === this.lead)
    ) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((o) => t === o);
    if (n === 0) return !1;
    let i;
    for (let o = n; o >= 0; o--) {
      const l = this.members[o];
      if (l.isPresent !== !1) {
        i = l;
        break;
      }
    }
    return i ? (this.promote(i), !0) : !1;
  }
  promote(t, n) {
    const i = this.lead;
    if (t !== i && ((this.prevLead = i), (this.lead = t), t.show(), i)) {
      i.instance && i.scheduleRender(),
        t.scheduleRender(),
        (t.resumeFrom = i),
        n && (t.resumeFrom.preserveOpacity = !0),
        i.snapshot &&
          ((t.snapshot = i.snapshot),
          (t.snapshot.latestValues = i.animationValues || i.latestValues)),
        t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
      const { crossfade: o } = t.options;
      o === !1 && i.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: i } = t;
      n.onExitComplete && n.onExitComplete(),
        i && i.options.onExitComplete && i.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function yR(e, t, n) {
  let i = "";
  const o = e.x.translate / t.x,
    l = e.y.translate / t.y,
    u = n?.z || 0;
  if (
    ((o || l || u) && (i = `translate3d(${o}px, ${l}px, ${u}px) `),
    (t.x !== 1 || t.y !== 1) && (i += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    const {
      transformPerspective: p,
      rotate: m,
      rotateX: y,
      rotateY: v,
      skewX: C,
      skewY: k,
    } = n;
    p && (i = `perspective(${p}px) ${i}`),
      m && (i += `rotate(${m}deg) `),
      y && (i += `rotateX(${y}deg) `),
      v && (i += `rotateY(${v}deg) `),
      C && (i += `skewX(${C}deg) `),
      k && (i += `skewY(${k}deg) `);
  }
  const d = e.x.scale * t.x,
    f = e.y.scale * t.y;
  return (d !== 1 || f !== 1) && (i += `scale(${d}, ${f})`), i || "none";
}
const vR = (e, t) => e.depth - t.depth;
class xR {
  constructor() {
    (this.children = []), (this.isDirty = !1);
  }
  add(t) {
    Bh(this.children, t), (this.isDirty = !0);
  }
  remove(t) {
    Uh(this.children, t), (this.isDirty = !0);
  }
  forEach(t) {
    this.isDirty && this.children.sort(vR),
      (this.isDirty = !1),
      this.children.forEach(t);
  }
}
function Hl(e) {
  const t = At(e) ? e.get() : e;
  return lN(t) ? t.toValue() : t;
}
function wR(e, t) {
  const n = Zn.now(),
    i = ({ timestamp: o }) => {
      const l = o - n;
      l >= t && (Sr(i), e(l - t));
    };
  return qe.read(i, !0), () => Sr(i);
}
function SR(e) {
  return e instanceof SVGElement && e.tagName !== "svg";
}
function bR(e, t, n) {
  const i = At(e) ? e : Ri(e);
  return i.start(zh("", i, t, n)), i.animation;
}
const bs = {
    type: "projectionFrame",
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0,
  },
  Io = typeof window < "u" && window.MotionDebug !== void 0,
  nf = ["", "X", "Y", "Z"],
  CR = { visibility: "hidden" },
  Bv = 1e3;
let PR = 0;
function rf(e, t, n, i) {
  const { latestValues: o } = t;
  o[e] && ((n[e] = o[e]), t.setStaticValue(e, 0), i && (i[e] = 0));
}
function IS(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  const { visualElement: t } = e.options;
  if (!t) return;
  const n = pS(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: o, layoutId: l } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", qe, !(o || l));
  }
  const { parent: i } = e;
  i && !i.hasCheckedOptimisedAppear && IS(i);
}
function LS({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: i,
  resetTransform: o,
}) {
  return class {
    constructor(u = {}, d = t?.()) {
      (this.id = PR++),
        (this.animationId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            Io &&
              (bs.totalNodes =
                bs.resolvedTargetDeltas =
                bs.recalculatedProjection =
                  0),
            this.nodes.forEach(kR),
            this.nodes.forEach(DR),
            this.nodes.forEach(OR),
            this.nodes.forEach(ER),
            Io && window.MotionDebug.record(bs);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = u),
        (this.root = d ? d.root || d : this),
        (this.path = d ? [...d.path, d] : []),
        (this.parent = d),
        (this.depth = d ? d.depth + 1 : 0);
      for (let f = 0; f < this.path.length; f++)
        this.path[f].shouldResetTransform = !0;
      this.root === this && (this.nodes = new xR());
    }
    addEventListener(u, d) {
      return (
        this.eventHandlers.has(u) || this.eventHandlers.set(u, new $h()),
        this.eventHandlers.get(u).add(d)
      );
    }
    notifyListeners(u, ...d) {
      const f = this.eventHandlers.get(u);
      f && f.notify(...d);
    }
    hasListeners(u) {
      return this.eventHandlers.has(u);
    }
    mount(u, d = this.root.hasTreeAnimated) {
      if (this.instance) return;
      (this.isSVG = SR(u)), (this.instance = u);
      const { layoutId: f, layout: p, visualElement: m } = this.options;
      if (
        (m && !m.current && m.mount(u),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        d && (p || f) && (this.isLayoutDirty = !0),
        e)
      ) {
        let y;
        const v = () => (this.root.updateBlockedByResize = !1);
        e(u, () => {
          (this.root.updateBlockedByResize = !0),
            y && y(),
            (y = wR(v, 250)),
            Wl.hasAnimatedSinceResize &&
              ((Wl.hasAnimatedSinceResize = !1), this.nodes.forEach($v));
        });
      }
      f && this.root.registerSharedNode(f, this),
        this.options.animate !== !1 &&
          m &&
          (f || p) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: y,
              hasLayoutChanged: v,
              hasRelativeTargetChanged: C,
              layout: k,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                (this.target = void 0), (this.relativeTarget = void 0);
                return;
              }
              const b =
                  this.options.transition || m.getDefaultTransition() || VR,
                { onLayoutAnimationStart: P, onLayoutAnimationComplete: E } =
                  m.getProps(),
                _ = !this.targetLayout || !jS(this.targetLayout, k) || C,
                O = !v && C;
              if (
                this.options.layoutRoot ||
                (this.resumeFrom && this.resumeFrom.instance) ||
                O ||
                (v && (_ || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0)),
                  this.setAnimationOrigin(y, O);
                const j = { ...kh(b, "layout"), onPlay: P, onComplete: E };
                (m.shouldReduceMotion || this.options.layoutRoot) &&
                  ((j.delay = 0), (j.type = !1)),
                  this.startAnimation(j);
              } else
                v || $v(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete();
              this.targetLayout = k;
            }
          );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const u = this.getStack();
      u && u.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        Sr(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(MR),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: u } = this.options;
      return u && u.getProps().transformTemplate;
    }
    willUpdate(u = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          IS(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let m = 0; m < this.path.length; m++) {
        const y = this.path[m];
        (y.shouldResetTransform = !0),
          y.updateScroll("snapshot"),
          y.options.layoutRoot && y.willUpdate(!1);
      }
      const { layoutId: d, layout: f } = this.options;
      if (d === void 0 && !f) return;
      const p = this.getTransformTemplate();
      (this.prevTransformTemplateValue = p ? p(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        u && this.notifyListeners("willUpdate");
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Uv);
        return;
      }
      this.isUpdating || this.nodes.forEach(NR),
        (this.isUpdating = !1),
        this.nodes.forEach(RR),
        this.nodes.forEach(TR),
        this.nodes.forEach(_R),
        this.clearAllSnapshots();
      const d = Zn.now();
      (Et.delta = br(0, 1e3 / 60, d - Et.timestamp)),
        (Et.timestamp = d),
        (Et.isProcessing = !0),
        Kd.update.process(Et),
        Kd.preRender.process(Et),
        Kd.render.process(Et),
        (Et.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), Qh.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(AR), this.sharedNodes.forEach(jR);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        qe.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      qe.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure());
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let f = 0; f < this.path.length; f++) this.path[f].updateScroll();
      const u = this.layout;
      (this.layout = this.measure(!1)),
        (this.layoutCorrected = pt()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: d } = this.options;
      d &&
        d.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          u ? u.layoutBox : void 0
        );
    }
    updateScroll(u = "measure") {
      let d = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === u &&
          (d = !1),
        d)
      ) {
        const f = i(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: u,
          isRoot: f,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : f,
        };
      }
    }
    resetTransform() {
      if (!o) return;
      const u =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        d = this.projectionDelta && !MS(this.projectionDelta),
        f = this.getTransformTemplate(),
        p = f ? f(this.latestValues, "") : void 0,
        m = p !== this.prevTransformTemplateValue;
      u &&
        (d || Ss(this.latestValues) || m) &&
        (o(this.instance, p),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(u = !0) {
      const d = this.measurePageBox();
      let f = this.removeElementScroll(d);
      return (
        u && (f = this.removeTransform(f)),
        FR(f),
        {
          animationId: this.root.animationId,
          measuredBox: d,
          layoutBox: f,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      var u;
      const { visualElement: d } = this.options;
      if (!d) return pt();
      const f = d.measureViewportBox();
      if (
        !(
          ((u = this.scroll) === null || u === void 0 ? void 0 : u.wasRoot) ||
          this.path.some(zR)
        )
      ) {
        const { scroll: m } = this.root;
        m && (vi(f.x, m.offset.x), vi(f.y, m.offset.y));
      }
      return f;
    }
    removeElementScroll(u) {
      var d;
      const f = pt();
      if (
        (vn(f, u), !((d = this.scroll) === null || d === void 0) && d.wasRoot)
      )
        return f;
      for (let p = 0; p < this.path.length; p++) {
        const m = this.path[p],
          { scroll: y, options: v } = m;
        m !== this.root &&
          y &&
          v.layoutScroll &&
          (y.wasRoot && vn(f, u), vi(f.x, y.offset.x), vi(f.y, y.offset.y));
      }
      return f;
    }
    applyTransform(u, d = !1) {
      const f = pt();
      vn(f, u);
      for (let p = 0; p < this.path.length; p++) {
        const m = this.path[p];
        !d &&
          m.options.layoutScroll &&
          m.scroll &&
          m !== m.root &&
          xi(f, { x: -m.scroll.offset.x, y: -m.scroll.offset.y }),
          Ss(m.latestValues) && xi(f, m.latestValues);
      }
      return Ss(this.latestValues) && xi(f, this.latestValues), f;
    }
    removeTransform(u) {
      const d = pt();
      vn(d, u);
      for (let f = 0; f < this.path.length; f++) {
        const p = this.path[f];
        if (!p.instance || !Ss(p.latestValues)) continue;
        zf(p.latestValues) && p.updateSnapshot();
        const m = pt(),
          y = p.measurePageBox();
        vn(m, y),
          jv(d, p.latestValues, p.snapshot ? p.snapshot.layoutBox : void 0, m);
      }
      return Ss(this.latestValues) && jv(d, this.latestValues), d;
    }
    setTargetDelta(u) {
      (this.targetDelta = u),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(u) {
      this.options = {
        ...this.options,
        ...u,
        crossfade: u.crossfade !== void 0 ? u.crossfade : !0,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== Et.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(u = !1) {
      var d;
      const f = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = f.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = f.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = f.isSharedProjectionDirty);
      const p = !!this.resumingFrom || this !== f;
      if (
        !(
          u ||
          (p && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          (!((d = this.parent) === null || d === void 0) &&
            d.isProjectionDirty) ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: y, layoutId: v } = this.options;
      if (!(!this.layout || !(y || v))) {
        if (
          ((this.resolvedRelativeTargetAt = Et.timestamp),
          !this.targetDelta && !this.relativeTarget)
        ) {
          const C = this.getClosestProjectingParent();
          C && C.layout && this.animationProgress !== 1
            ? ((this.relativeParent = C),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = pt()),
              (this.relativeTargetOrigin = pt()),
              Uo(
                this.relativeTargetOrigin,
                this.layout.layoutBox,
                C.layout.layoutBox
              ),
              vn(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (
            (this.target ||
              ((this.target = pt()), (this.targetWithTransforms = pt())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                BN(
                  this.target,
                  this.relativeTarget,
                  this.relativeParent.target
                ))
              : this.targetDelta
              ? (this.resumingFrom
                  ? (this.target = this.applyTransform(this.layout.layoutBox))
                  : vn(this.target, this.layout.layoutBox),
                _S(this.target, this.targetDelta))
              : vn(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget)
          ) {
            this.attemptToResolveRelativeTarget = !1;
            const C = this.getClosestProjectingParent();
            C &&
            !!C.resumingFrom == !!this.resumingFrom &&
            !C.options.layoutScroll &&
            C.target &&
            this.animationProgress !== 1
              ? ((this.relativeParent = C),
                this.forceRelativeParentToResolveTarget(),
                (this.relativeTarget = pt()),
                (this.relativeTargetOrigin = pt()),
                Uo(this.relativeTargetOrigin, this.target, C.target),
                vn(this.relativeTarget, this.relativeTargetOrigin))
              : (this.relativeParent = this.relativeTarget = void 0);
          }
          Io && bs.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          zf(this.parent.latestValues) ||
          TS(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    calcProjection() {
      var u;
      const d = this.getLead(),
        f = !!this.resumingFrom || this !== d;
      let p = !0;
      if (
        ((this.isProjectionDirty ||
          (!((u = this.parent) === null || u === void 0) &&
            u.isProjectionDirty)) &&
          (p = !1),
        f &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (p = !1),
        this.resolvedRelativeTargetAt === Et.timestamp && (p = !1),
        p)
      )
        return;
      const { layout: m, layoutId: y } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(m || y))
      )
        return;
      vn(this.layoutCorrected, this.layout.layoutBox);
      const v = this.treeScale.x,
        C = this.treeScale.y;
      ZN(this.layoutCorrected, this.treeScale, this.path, f),
        d.layout &&
          !d.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((d.target = d.layout.layoutBox), (d.targetWithTransforms = pt()));
      const { target: k } = d;
      if (!k) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Dv(this.prevProjectionDelta.x, this.projectionDelta.x),
          Dv(this.prevProjectionDelta.y, this.projectionDelta.y)),
        Bo(this.projectionDelta, this.layoutCorrected, k, this.latestValues),
        (this.treeScale.x !== v ||
          this.treeScale.y !== C ||
          !zv(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !zv(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", k)),
        Io && bs.recalculatedProjection++;
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(u = !0) {
      var d;
      if (
        ((d = this.options.visualElement) === null ||
          d === void 0 ||
          d.scheduleRender(),
        u)
      ) {
        const f = this.getStack();
        f && f.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = yi()),
        (this.projectionDelta = yi()),
        (this.projectionDeltaWithTransform = yi());
    }
    setAnimationOrigin(u, d = !1) {
      const f = this.snapshot,
        p = f ? f.latestValues : {},
        m = { ...this.latestValues },
        y = yi();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !d);
      const v = pt(),
        C = f ? f.source : void 0,
        k = this.layout ? this.layout.source : void 0,
        b = C !== k,
        P = this.getStack(),
        E = !P || P.members.length <= 1,
        _ = !!(b && !E && this.options.crossfade === !0 && !this.path.some(LR));
      this.animationProgress = 0;
      let O;
      (this.mixTargetDelta = (j) => {
        const L = j / 1e3;
        Wv(y.x, u.x, L),
          Wv(y.y, u.y, L),
          this.setTargetDelta(y),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Uo(v, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            IR(this.relativeTarget, this.relativeTargetOrigin, v, L),
            O && mR(this.relativeTarget, O) && (this.isProjectionDirty = !1),
            O || (O = pt()),
            vn(O, this.relativeTarget)),
          b &&
            ((this.animationValues = m), uR(m, p, this.latestValues, L, _, E)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = L);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(u) {
      this.notifyListeners("animationStart"),
        this.currentAnimation && this.currentAnimation.stop(),
        this.resumingFrom &&
          this.resumingFrom.currentAnimation &&
          this.resumingFrom.currentAnimation.stop(),
        this.pendingAnimation &&
          (Sr(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = qe.update(() => {
          (Wl.hasAnimatedSinceResize = !0),
            (this.currentAnimation = bR(0, Bv, {
              ...u,
              onUpdate: (d) => {
                this.mixTargetDelta(d), u.onUpdate && u.onUpdate(d);
              },
              onComplete: () => {
                u.onComplete && u.onComplete(), this.completeAnimation();
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const u = this.getStack();
      u && u.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(Bv),
        this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      const u = this.getLead();
      let {
        targetWithTransforms: d,
        target: f,
        layout: p,
        latestValues: m,
      } = u;
      if (!(!d || !f || !p)) {
        if (
          this !== u &&
          this.layout &&
          p &&
          VS(this.options.animationType, this.layout.layoutBox, p.layoutBox)
        ) {
          f = this.target || pt();
          const y = dn(this.layout.layoutBox.x);
          (f.x.min = u.target.x.min), (f.x.max = f.x.min + y);
          const v = dn(this.layout.layoutBox.y);
          (f.y.min = u.target.y.min), (f.y.max = f.y.min + v);
        }
        vn(d, f),
          xi(d, m),
          Bo(this.projectionDeltaWithTransform, this.layoutCorrected, d, m);
      }
    }
    registerSharedNode(u, d) {
      this.sharedNodes.has(u) || this.sharedNodes.set(u, new gR()),
        this.sharedNodes.get(u).add(d);
      const p = d.options.initialPromotionConfig;
      d.promote({
        transition: p ? p.transition : void 0,
        preserveFollowOpacity:
          p && p.shouldPreserveFollowOpacity
            ? p.shouldPreserveFollowOpacity(d)
            : void 0,
      });
    }
    isLead() {
      const u = this.getStack();
      return u ? u.lead === this : !0;
    }
    getLead() {
      var u;
      const { layoutId: d } = this.options;
      return d
        ? ((u = this.getStack()) === null || u === void 0 ? void 0 : u.lead) ||
            this
        : this;
    }
    getPrevLead() {
      var u;
      const { layoutId: d } = this.options;
      return d
        ? (u = this.getStack()) === null || u === void 0
          ? void 0
          : u.prevLead
        : void 0;
    }
    getStack() {
      const { layoutId: u } = this.options;
      if (u) return this.root.sharedNodes.get(u);
    }
    promote({ needsReset: u, transition: d, preserveFollowOpacity: f } = {}) {
      const p = this.getStack();
      p && p.promote(this, f),
        u && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        d && this.setOptions({ transition: d });
    }
    relegate() {
      const u = this.getStack();
      return u ? u.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: u } = this.options;
      if (!u) return;
      let d = !1;
      const { latestValues: f } = u;
      if (
        ((f.z ||
          f.rotate ||
          f.rotateX ||
          f.rotateY ||
          f.rotateZ ||
          f.skewX ||
          f.skewY) &&
          (d = !0),
        !d)
      )
        return;
      const p = {};
      f.z && rf("z", u, p, this.animationValues);
      for (let m = 0; m < nf.length; m++)
        rf(`rotate${nf[m]}`, u, p, this.animationValues),
          rf(`skew${nf[m]}`, u, p, this.animationValues);
      u.render();
      for (const m in p)
        u.setStaticValue(m, p[m]),
          this.animationValues && (this.animationValues[m] = p[m]);
      u.scheduleRender();
    }
    getProjectionStyles(u) {
      var d, f;
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) return CR;
      const p = { visibility: "" },
        m = this.getTransformTemplate();
      if (this.needsReset)
        return (
          (this.needsReset = !1),
          (p.opacity = ""),
          (p.pointerEvents = Hl(u?.pointerEvents) || ""),
          (p.transform = m ? m(this.latestValues, "") : "none"),
          p
        );
      const y = this.getLead();
      if (!this.projectionDelta || !this.layout || !y.target) {
        const b = {};
        return (
          this.options.layoutId &&
            ((b.opacity =
              this.latestValues.opacity !== void 0
                ? this.latestValues.opacity
                : 1),
            (b.pointerEvents = Hl(u?.pointerEvents) || "")),
          this.hasProjected &&
            !Ss(this.latestValues) &&
            ((b.transform = m ? m({}, "") : "none"), (this.hasProjected = !1)),
          b
        );
      }
      const v = y.animationValues || y.latestValues;
      this.applyTransformsToTarget(),
        (p.transform = yR(
          this.projectionDeltaWithTransform,
          this.treeScale,
          v
        )),
        m && (p.transform = m(v, p.transform));
      const { x: C, y: k } = this.projectionDelta;
      (p.transformOrigin = `${C.origin * 100}% ${k.origin * 100}% 0`),
        y.animationValues
          ? (p.opacity =
              y === this
                ? (f =
                    (d = v.opacity) !== null && d !== void 0
                      ? d
                      : this.latestValues.opacity) !== null && f !== void 0
                  ? f
                  : 1
                : this.preserveOpacity
                ? this.latestValues.opacity
                : v.opacityExit)
          : (p.opacity =
              y === this
                ? v.opacity !== void 0
                  ? v.opacity
                  : ""
                : v.opacityExit !== void 0
                ? v.opacityExit
                : 0);
      for (const b in iu) {
        if (v[b] === void 0) continue;
        const { correct: P, applyTo: E } = iu[b],
          _ = p.transform === "none" ? v[b] : P(v[b], y);
        if (E) {
          const O = E.length;
          for (let j = 0; j < O; j++) p[E[j]] = _;
        } else p[b] = _;
      }
      return (
        this.options.layoutId &&
          (p.pointerEvents = y === this ? Hl(u?.pointerEvents) || "" : "none"),
        p
      );
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((u) => {
        var d;
        return (d = u.currentAnimation) === null || d === void 0
          ? void 0
          : d.stop();
      }),
        this.root.nodes.forEach(Uv),
        this.root.sharedNodes.clear();
    }
  };
}
function TR(e) {
  e.updateLayout();
}
function _R(e) {
  var t;
  const n =
    ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) ||
    e.snapshot;
  if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
    const { layoutBox: i, measuredBox: o } = e.layout,
      { animationType: l } = e.options,
      u = n.source !== e.layout.source;
    l === "size"
      ? xn((y) => {
          const v = u ? n.measuredBox[y] : n.layoutBox[y],
            C = dn(v);
          (v.min = i[y].min), (v.max = v.min + C);
        })
      : VS(l, n.layoutBox, i) &&
        xn((y) => {
          const v = u ? n.measuredBox[y] : n.layoutBox[y],
            C = dn(i[y]);
          (v.max = v.min + C),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[y].max = e.relativeTarget[y].min + C));
        });
    const d = yi();
    Bo(d, i, n.layoutBox);
    const f = yi();
    u ? Bo(f, e.applyTransform(o, !0), n.measuredBox) : Bo(f, i, n.layoutBox);
    const p = !MS(d);
    let m = !1;
    if (!e.resumeFrom) {
      const y = e.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: v, layout: C } = y;
        if (v && C) {
          const k = pt();
          Uo(k, n.layoutBox, v.layoutBox);
          const b = pt();
          Uo(b, i, C.layoutBox),
            jS(k, b) || (m = !0),
            y.options.layoutRoot &&
              ((e.relativeTarget = b),
              (e.relativeTargetOrigin = k),
              (e.relativeParent = y));
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: i,
      snapshot: n,
      delta: f,
      layoutDelta: d,
      hasLayoutChanged: p,
      hasRelativeTargetChanged: m,
    });
  } else if (e.isLead()) {
    const { onExitComplete: i } = e.options;
    i && i();
  }
  e.options.transition = void 0;
}
function kR(e) {
  Io && bs.totalNodes++,
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      e.isSharedProjectionDirty ||
        (e.isSharedProjectionDirty = !!(
          e.isProjectionDirty ||
          e.parent.isProjectionDirty ||
          e.parent.isSharedProjectionDirty
        )),
      e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function ER(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function AR(e) {
  e.clearSnapshot();
}
function Uv(e) {
  e.clearMeasurements();
}
function NR(e) {
  e.isLayoutDirty = !1;
}
function RR(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform();
}
function $v(e) {
  e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0);
}
function DR(e) {
  e.resolveTargetDelta();
}
function OR(e) {
  e.calcProjection();
}
function MR(e) {
  e.resetSkewAndRotation();
}
function jR(e) {
  e.removeLeadSnapshot();
}
function Wv(e, t, n) {
  (e.translate = it(t.translate, 0, n)),
    (e.scale = it(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint);
}
function Hv(e, t, n, i) {
  (e.min = it(t.min, n.min, i)), (e.max = it(t.max, n.max, i));
}
function IR(e, t, n, i) {
  Hv(e.x, t.x, n.x, i), Hv(e.y, t.y, n.y, i);
}
function LR(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const VR = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Qv = (e) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  qv = Qv("applewebkit/") && !Qv("chrome/") ? Math.round : Ut;
function Kv(e) {
  (e.min = qv(e.min)), (e.max = qv(e.max));
}
function FR(e) {
  Kv(e.x), Kv(e.y);
}
function VS(e, t, n) {
  return (
    e === "position" || (e === "preserve-aspect" && !zN(Fv(t), Fv(n), 0.2))
  );
}
function zR(e) {
  var t;
  return (
    e !== e.root &&
    ((t = e.scroll) === null || t === void 0 ? void 0 : t.wasRoot)
  );
}
const BR = LS({
    attachResizeListener: (e, t) => gr(e, "resize", t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  sf = { current: void 0 },
  FS = LS({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!sf.current) {
        const e = new BR({});
        e.mount(window), e.setOptions({ layoutScroll: !0 }), (sf.current = e);
      }
      return sf.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t !== void 0 ? t : "none";
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
  }),
  UR = {
    pan: { Feature: nR },
    drag: { Feature: tR, ProjectionNode: FS, MeasureLayout: RS },
  };
function Gv(e, t, n) {
  const { props: i } = e;
  e.animationState &&
    i.whileHover &&
    e.animationState.setActive("whileHover", n);
  const o = i[n ? "onHoverStart" : "onHoverEnd"];
  o && qe.postRender(() => o(t, ga(t)));
}
class $R extends is {
  mount() {
    const { current: t, props: n } = this.node;
    t &&
      (this.unmount = NN(
        t,
        (i) => (Gv(this.node, i, !0), (o) => Gv(this.node, o, !1)),
        { passive: !n.onHoverStart && !n.onHoverEnd }
      ));
  }
  unmount() {}
}
class WR extends is {
  constructor() {
    super(...arguments), (this.isActive = !1);
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = Kr(
      gr(this.node.current, "focus", () => this.onFocus()),
      gr(this.node.current, "blur", () => this.onBlur())
    );
  }
  unmount() {}
}
const zS = (e, t) => (t ? (e === t ? !0 : zS(e, t.parentElement)) : !1);
function of(e, t) {
  if (!t) return;
  const n = new PointerEvent("pointer" + e);
  t(n, ga(n));
}
class HR extends is {
  constructor() {
    super(...arguments),
      (this.removeStartListeners = Ut),
      (this.removeEndListeners = Ut),
      (this.removeAccessibleListeners = Ut),
      (this.startPointerPress = (t, n) => {
        if (this.isPressing) return;
        this.removeEndListeners();
        const i = this.node.getProps(),
          l = Gr(
            window,
            "pointerup",
            (d, f) => {
              if (!this.checkPressEnd()) return;
              const {
                  onTap: p,
                  onTapCancel: m,
                  globalTapTarget: y,
                } = this.node.getProps(),
                v = !y && !zS(this.node.current, d.target) ? m : p;
              v && qe.update(() => v(d, f));
            },
            { passive: !(i.onTap || i.onPointerUp) }
          ),
          u = Gr(window, "pointercancel", (d, f) => this.cancelPress(d, f), {
            passive: !(i.onTapCancel || i.onPointerCancel),
          });
        (this.removeEndListeners = Kr(l, u)), this.startPress(t, n);
      }),
      (this.startAccessiblePress = () => {
        const t = (l) => {
            if (l.key !== "Enter" || this.isPressing) return;
            const u = (d) => {
              d.key !== "Enter" ||
                !this.checkPressEnd() ||
                of("up", (f, p) => {
                  const { onTap: m } = this.node.getProps();
                  m && qe.postRender(() => m(f, p));
                });
            };
            this.removeEndListeners(),
              (this.removeEndListeners = gr(this.node.current, "keyup", u)),
              of("down", (d, f) => {
                this.startPress(d, f);
              });
          },
          n = gr(this.node.current, "keydown", t),
          i = () => {
            this.isPressing && of("cancel", (l, u) => this.cancelPress(l, u));
          },
          o = gr(this.node.current, "blur", i);
        this.removeAccessibleListeners = Kr(n, o);
      });
  }
  startPress(t, n) {
    this.isPressing = !0;
    const { onTapStart: i, whileTap: o } = this.node.getProps();
    o &&
      this.node.animationState &&
      this.node.animationState.setActive("whileTap", !0),
      i && qe.postRender(() => i(t, n));
  }
  checkPressEnd() {
    return (
      this.removeEndListeners(),
      (this.isPressing = !1),
      this.node.getProps().whileTap &&
        this.node.animationState &&
        this.node.animationState.setActive("whileTap", !1),
      !vS()
    );
  }
  cancelPress(t, n) {
    if (!this.checkPressEnd()) return;
    const { onTapCancel: i } = this.node.getProps();
    i && qe.postRender(() => i(t, n));
  }
  mount() {
    const t = this.node.getProps(),
      n = Gr(
        t.globalTapTarget ? window : this.node.current,
        "pointerdown",
        this.startPointerPress,
        { passive: !(t.onTapStart || t.onPointerStart) }
      ),
      i = gr(this.node.current, "focus", this.startAccessiblePress);
    this.removeStartListeners = Kr(n, i);
  }
  unmount() {
    this.removeStartListeners(),
      this.removeEndListeners(),
      this.removeAccessibleListeners();
  }
}
const Uf = new WeakMap(),
  af = new WeakMap(),
  QR = (e) => {
    const t = Uf.get(e.target);
    t && t(e);
  },
  qR = (e) => {
    e.forEach(QR);
  };
function KR({ root: e, ...t }) {
  const n = e || document;
  af.has(n) || af.set(n, {});
  const i = af.get(n),
    o = JSON.stringify(t);
  return i[o] || (i[o] = new IntersectionObserver(qR, { root: e, ...t })), i[o];
}
function GR(e, t, n) {
  const i = KR(t);
  return (
    Uf.set(e, n),
    i.observe(e),
    () => {
      Uf.delete(e), i.unobserve(e);
    }
  );
}
const ZR = { some: 0, all: 1 };
class XR extends is {
  constructor() {
    super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(),
      { root: n, margin: i, amount: o = "some", once: l } = t,
      u = {
        root: n ? n.current : void 0,
        rootMargin: i,
        threshold: typeof o == "number" ? o : ZR[o],
      },
      d = (f) => {
        const { isIntersecting: p } = f;
        if (
          this.isInView === p ||
          ((this.isInView = p), l && !p && this.hasEnteredView)
        )
          return;
        p && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", p);
        const { onViewportEnter: m, onViewportLeave: y } = this.node.getProps(),
          v = p ? m : y;
        v && v(f);
      };
    return GR(this.node.current, u, d);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(YR(t, n)) && this.startObserver();
  }
  unmount() {}
}
function YR({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const JR = {
    inView: { Feature: XR },
    tap: { Feature: HR },
    focus: { Feature: WR },
    hover: { Feature: $R },
  },
  eD = { layout: { ProjectionNode: FS, MeasureLayout: RS } },
  Fu = S.createContext({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: "never",
  }),
  zu = S.createContext({}),
  qh = typeof window < "u",
  Kh = qh ? S.useLayoutEffect : S.useEffect,
  BS = S.createContext({ strict: !1 });
function tD(e, t, n, i, o) {
  var l, u;
  const { visualElement: d } = S.useContext(zu),
    f = S.useContext(BS),
    p = S.useContext(Hh),
    m = S.useContext(Fu).reducedMotion,
    y = S.useRef();
  (i = i || f.renderer),
    !y.current &&
      i &&
      (y.current = i(e, {
        visualState: t,
        parent: d,
        props: n,
        presenceContext: p,
        blockInitialAnimation: p ? p.initial === !1 : !1,
        reducedMotionConfig: m,
      }));
  const v = y.current,
    C = S.useContext(NS);
  v &&
    !v.projection &&
    o &&
    (v.type === "html" || v.type === "svg") &&
    nD(y.current, n, o, C);
  const k = S.useRef(!1);
  S.useInsertionEffect(() => {
    v && k.current && v.update(n, p);
  });
  const b = n[hS],
    P = S.useRef(
      !!b &&
        !(
          !((l = window.MotionHandoffIsComplete) === null || l === void 0) &&
          l.call(window, b)
        ) &&
        ((u = window.MotionHasOptimisedAnimation) === null || u === void 0
          ? void 0
          : u.call(window, b))
    );
  return (
    Kh(() => {
      v &&
        ((k.current = !0),
        (window.MotionIsMounted = !0),
        v.updateFeatures(),
        Qh.render(v.render),
        P.current && v.animationState && v.animationState.animateChanges());
    }),
    S.useEffect(() => {
      v &&
        (!P.current && v.animationState && v.animationState.animateChanges(),
        P.current &&
          (queueMicrotask(() => {
            var E;
            (E = window.MotionHandoffMarkAsComplete) === null ||
              E === void 0 ||
              E.call(window, b);
          }),
          (P.current = !1)));
    }),
    v
  );
}
function nD(e, t, n, i) {
  const {
    layoutId: o,
    layout: l,
    drag: u,
    dragConstraints: d,
    layoutScroll: f,
    layoutRoot: p,
  } = t;
  (e.projection = new n(
    e.latestValues,
    t["data-framer-portal-id"] ? void 0 : US(e.parent)
  )),
    e.projection.setOptions({
      layoutId: o,
      layout: l,
      alwaysMeasureLayout: !!u || (d && gi(d)),
      visualElement: e,
      animationType: typeof l == "string" ? l : "both",
      initialPromotionConfig: i,
      layoutScroll: f,
      layoutRoot: p,
    });
}
function US(e) {
  if (e) return e.options.allowProjection !== !1 ? e.projection : US(e.parent);
}
function rD(e, t, n) {
  return S.useCallback(
    (i) => {
      i && e.mount && e.mount(i),
        t && (i ? t.mount(i) : t.unmount()),
        n && (typeof n == "function" ? n(i) : gi(n) && (n.current = i));
    },
    [t]
  );
}
function Bu(e) {
  return ju(e.animate) || _h.some((t) => Ko(e[t]));
}
function $S(e) {
  return !!(Bu(e) || e.variants);
}
function sD(e, t) {
  if (Bu(e)) {
    const { initial: n, animate: i } = e;
    return {
      initial: n === !1 || Ko(n) ? n : void 0,
      animate: Ko(i) ? i : void 0,
    };
  }
  return e.inherit !== !1 ? t : {};
}
function iD(e) {
  const { initial: t, animate: n } = sD(e, S.useContext(zu));
  return S.useMemo(() => ({ initial: t, animate: n }), [Zv(t), Zv(n)]);
}
function Zv(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const Xv = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  },
  Di = {};
for (const e in Xv) Di[e] = { isEnabled: (t) => Xv[e].some((n) => !!t[n]) };
function oD(e) {
  for (const t in e) Di[t] = { ...Di[t], ...e[t] };
}
const aD = Symbol.for("motionComponentSymbol");
function lD({
  preloadedFeatures: e,
  createVisualElement: t,
  useRender: n,
  useVisualState: i,
  Component: o,
}) {
  e && oD(e);
  function l(d, f) {
    let p;
    const m = { ...S.useContext(Fu), ...d, layoutId: uD(d) },
      { isStatic: y } = m,
      v = iD(d),
      C = i(d, y);
    if (!y && qh) {
      cD();
      const k = dD(m);
      (p = k.MeasureLayout),
        (v.visualElement = tD(o, C, m, t, k.ProjectionNode));
    }
    return w.jsxs(zu.Provider, {
      value: v,
      children: [
        p && v.visualElement
          ? w.jsx(p, { visualElement: v.visualElement, ...m })
          : null,
        n(o, d, rD(C, v.visualElement, f), C, y, v.visualElement),
      ],
    });
  }
  const u = S.forwardRef(l);
  return (u[aD] = o), u;
}
function uD({ layoutId: e }) {
  const t = S.useContext(AS).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function cD(e, t) {
  S.useContext(BS).strict;
}
function dD(e) {
  const { drag: t, layout: n } = Di;
  if (!t && !n) return {};
  const i = { ...t, ...n };
  return {
    MeasureLayout:
      t?.isEnabled(e) || n?.isEnabled(e) ? i.MeasureLayout : void 0,
    ProjectionNode: i.ProjectionNode,
  };
}
const fD = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function Gh(e) {
  return typeof e != "string" || e.includes("-")
    ? !1
    : !!(fD.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function WS(e, { style: t, vars: n }, i, o) {
  Object.assign(e.style, t, o && o.getProjectionStyles(i));
  for (const l in n) e.style.setProperty(l, n[l]);
}
const HS = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]);
function QS(e, t, n, i) {
  WS(e, t, void 0, i);
  for (const o in t.attrs) e.setAttribute(HS.has(o) ? o : Wh(o), t.attrs[o]);
}
function qS(e, { layout: t, layoutId: n }) {
  return (
    js.has(e) ||
    e.startsWith("origin") ||
    ((t || n !== void 0) && (!!iu[e] || e === "opacity"))
  );
}
function Zh(e, t, n) {
  var i;
  const { style: o } = e,
    l = {};
  for (const u in o)
    (At(o[u]) ||
      (t.style && At(t.style[u])) ||
      qS(u, e) ||
      ((i = n?.getValue(u)) === null || i === void 0 ? void 0 : i.liveStyle) !==
        void 0) &&
      (l[u] = o[u]);
  return l;
}
function KS(e, t, n) {
  const i = Zh(e, t, n);
  for (const o in e)
    if (At(e[o]) || At(t[o])) {
      const l =
        ha.indexOf(o) !== -1
          ? "attr" + o.charAt(0).toUpperCase() + o.substring(1)
          : o;
      i[l] = e[o];
    }
  return i;
}
function Xh(e) {
  const t = S.useRef(null);
  return t.current === null && (t.current = e()), t.current;
}
function hD(
  { scrapeMotionValuesFromProps: e, createRenderState: t, onMount: n },
  i,
  o,
  l
) {
  const u = { latestValues: pD(i, o, l, e), renderState: t() };
  return n && (u.mount = (d) => n(i, d, u)), u;
}
const GS = (e) => (t, n) => {
  const i = S.useContext(zu),
    o = S.useContext(Hh),
    l = () => hD(e, t, i, o);
  return n ? l() : Xh(l);
};
function pD(e, t, n, i) {
  const o = {},
    l = i(e, {});
  for (const v in l) o[v] = Hl(l[v]);
  let { initial: u, animate: d } = e;
  const f = Bu(e),
    p = $S(e);
  t &&
    p &&
    !f &&
    e.inherit !== !1 &&
    (u === void 0 && (u = t.initial), d === void 0 && (d = t.animate));
  let m = n ? n.initial === !1 : !1;
  m = m || u === !1;
  const y = m ? d : u;
  if (y && typeof y != "boolean" && !ju(y)) {
    const v = Array.isArray(y) ? y : [y];
    for (let C = 0; C < v.length; C++) {
      const k = Ph(e, v[C]);
      if (k) {
        const { transitionEnd: b, transition: P, ...E } = k;
        for (const _ in E) {
          let O = E[_];
          if (Array.isArray(O)) {
            const j = m ? O.length - 1 : 0;
            O = O[j];
          }
          O !== null && (o[_] = O);
        }
        for (const _ in b) o[_] = b[_];
      }
    }
  }
  return o;
}
const Yh = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} }),
  ZS = () => ({ ...Yh(), attrs: {} }),
  XS = (e, t) => (t && typeof e == "number" ? t.transform(e) : e),
  mD = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  gD = ha.length;
function yD(e, t, n) {
  let i = "",
    o = !0;
  for (let l = 0; l < gD; l++) {
    const u = ha[l],
      d = e[u];
    if (d === void 0) continue;
    let f = !0;
    if (
      (typeof d == "number"
        ? (f = d === (u.startsWith("scale") ? 1 : 0))
        : (f = parseFloat(d) === 0),
      !f || n)
    ) {
      const p = XS(d, Mh[u]);
      if (!f) {
        o = !1;
        const m = mD[u] || u;
        i += `${m}(${p}) `;
      }
      n && (t[u] = p);
    }
  }
  return (i = i.trim()), n ? (i = n(t, o ? "" : i)) : o && (i = "none"), i;
}
function Jh(e, t, n) {
  const { style: i, vars: o, transformOrigin: l } = e;
  let u = !1,
    d = !1;
  for (const f in t) {
    const p = t[f];
    if (js.has(f)) {
      u = !0;
      continue;
    } else if (Bw(f)) {
      o[f] = p;
      continue;
    } else {
      const m = XS(p, Mh[f]);
      f.startsWith("origin") ? ((d = !0), (l[f] = m)) : (i[f] = m);
    }
  }
  if (
    (t.transform ||
      (u || n
        ? (i.transform = yD(t, e.transform, n))
        : i.transform && (i.transform = "none")),
    d)
  ) {
    const { originX: f = "50%", originY: p = "50%", originZ: m = 0 } = l;
    i.transformOrigin = `${f} ${p} ${m}`;
  }
}
function Yv(e, t, n) {
  return typeof e == "string" ? e : Pe.transform(t + n * e);
}
function vD(e, t, n) {
  const i = Yv(t, e.x, e.width),
    o = Yv(n, e.y, e.height);
  return `${i} ${o}`;
}
const xD = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  wD = { offset: "strokeDashoffset", array: "strokeDasharray" };
function SD(e, t, n = 1, i = 0, o = !0) {
  e.pathLength = 1;
  const l = o ? xD : wD;
  e[l.offset] = Pe.transform(-i);
  const u = Pe.transform(t),
    d = Pe.transform(n);
  e[l.array] = `${u} ${d}`;
}
function ep(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: i,
    originX: o,
    originY: l,
    pathLength: u,
    pathSpacing: d = 1,
    pathOffset: f = 0,
    ...p
  },
  m,
  y
) {
  if ((Jh(e, p, y), m)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  (e.attrs = e.style), (e.style = {});
  const { attrs: v, style: C, dimensions: k } = e;
  v.transform && (k && (C.transform = v.transform), delete v.transform),
    k &&
      (o !== void 0 || l !== void 0 || C.transform) &&
      (C.transformOrigin = vD(
        k,
        o !== void 0 ? o : 0.5,
        l !== void 0 ? l : 0.5
      )),
    t !== void 0 && (v.x = t),
    n !== void 0 && (v.y = n),
    i !== void 0 && (v.scale = i),
    u !== void 0 && SD(v, u, d, f, !1);
}
const tp = (e) => typeof e == "string" && e.toLowerCase() === "svg",
  bD = {
    useVisualState: GS({
      scrapeMotionValuesFromProps: KS,
      createRenderState: ZS,
      onMount: (e, t, { renderState: n, latestValues: i }) => {
        qe.read(() => {
          try {
            n.dimensions =
              typeof t.getBBox == "function"
                ? t.getBBox()
                : t.getBoundingClientRect();
          } catch {
            n.dimensions = { x: 0, y: 0, width: 0, height: 0 };
          }
        }),
          qe.render(() => {
            ep(n, i, tp(t.tagName), e.transformTemplate), QS(t, n);
          });
      },
    }),
  },
  CD = {
    useVisualState: GS({
      scrapeMotionValuesFromProps: Zh,
      createRenderState: Yh,
    }),
  };
function YS(e, t, n) {
  for (const i in t) !At(t[i]) && !qS(i, n) && (e[i] = t[i]);
}
function PD({ transformTemplate: e }, t) {
  return S.useMemo(() => {
    const n = Yh();
    return Jh(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function TD(e, t) {
  const n = e.style || {},
    i = {};
  return YS(i, n, e), Object.assign(i, PD(e, t)), i;
}
function _D(e, t) {
  const n = {},
    i = TD(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none"),
      (i.touchAction =
        e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = i),
    n
  );
}
const kD = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function ou(e) {
  return (
    e.startsWith("while") ||
    (e.startsWith("drag") && e !== "draggable") ||
    e.startsWith("layout") ||
    e.startsWith("onTap") ||
    e.startsWith("onPan") ||
    e.startsWith("onLayout") ||
    kD.has(e)
  );
}
let JS = (e) => !ou(e);
function ED(e) {
  e && (JS = (t) => (t.startsWith("on") ? !ou(t) : e(t)));
}
try {
  ED(require("@emotion/is-prop-valid").default);
} catch {}
function AD(e, t, n) {
  const i = {};
  for (const o in e)
    (o === "values" && typeof e.values == "object") ||
      ((JS(o) ||
        (n === !0 && ou(o)) ||
        (!t && !ou(o)) ||
        (e.draggable && o.startsWith("onDrag"))) &&
        (i[o] = e[o]));
  return i;
}
function ND(e, t, n, i) {
  const o = S.useMemo(() => {
    const l = ZS();
    return (
      ep(l, t, tp(i), e.transformTemplate),
      { ...l.attrs, style: { ...l.style } }
    );
  }, [t]);
  if (e.style) {
    const l = {};
    YS(l, e.style, e), (o.style = { ...l, ...o.style });
  }
  return o;
}
function RD(e = !1) {
  return (n, i, o, { latestValues: l }, u) => {
    const f = (Gh(n) ? ND : _D)(i, l, u, n),
      p = AD(i, typeof n == "string", e),
      m = n !== S.Fragment ? { ...p, ...f, ref: o } : {},
      { children: y } = i,
      v = S.useMemo(() => (At(y) ? y.get() : y), [y]);
    return S.createElement(n, { ...m, children: v });
  };
}
function DD(e, t) {
  return function (i, { forwardMotionProps: o } = { forwardMotionProps: !1 }) {
    const u = {
      ...(Gh(i) ? bD : CD),
      preloadedFeatures: e,
      useRender: RD(o),
      createVisualElement: t,
      Component: i,
    };
    return lD(u);
  };
}
const $f = { current: null },
  eb = { current: !1 };
function OD() {
  if (((eb.current = !0), !!qh))
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"),
        t = () => ($f.current = e.matches);
      e.addListener(t), t();
    } else $f.current = !1;
}
function MD(e, t, n) {
  for (const i in t) {
    const o = t[i],
      l = n[i];
    if (At(o)) e.addValue(i, o);
    else if (At(l)) e.addValue(i, Ri(o, { owner: e }));
    else if (l !== o)
      if (e.hasValue(i)) {
        const u = e.getValue(i);
        u.liveStyle === !0 ? u.jump(o) : u.hasAnimated || u.set(o);
      } else {
        const u = e.getStaticValue(i);
        e.addValue(i, Ri(u !== void 0 ? u : o, { owner: e }));
      }
  }
  for (const i in n) t[i] === void 0 && e.removeValue(i);
  return t;
}
const Jv = new WeakMap(),
  jD = [...Ww, zt, es],
  ID = (e) => jD.find($w(e)),
  ex = [
    "AnimationStart",
    "AnimationComplete",
    "Update",
    "BeforeLayoutMeasure",
    "LayoutMeasure",
    "LayoutAnimationStart",
    "LayoutAnimationComplete",
  ];
class LD {
  scrapeMotionValuesFromProps(t, n, i) {
    return {};
  }
  constructor(
    {
      parent: t,
      props: n,
      presenceContext: i,
      reducedMotionConfig: o,
      blockInitialAnimation: l,
      visualState: u,
    },
    d = {}
  ) {
    (this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = Rh),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const v = Zn.now();
        this.renderScheduledAt < v &&
          ((this.renderScheduledAt = v), qe.render(this.render, !1, !0));
      });
    const { latestValues: f, renderState: p } = u;
    (this.latestValues = f),
      (this.baseTarget = { ...f }),
      (this.initialValues = n.initial ? { ...f } : {}),
      (this.renderState = p),
      (this.parent = t),
      (this.props = n),
      (this.presenceContext = i),
      (this.depth = t ? t.depth + 1 : 0),
      (this.reducedMotionConfig = o),
      (this.options = d),
      (this.blockInitialAnimation = !!l),
      (this.isControllingVariants = Bu(n)),
      (this.isVariantNode = $S(n)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(t && t.current));
    const { willChange: m, ...y } = this.scrapeMotionValuesFromProps(
      n,
      {},
      this
    );
    for (const v in y) {
      const C = y[v];
      f[v] !== void 0 && At(C) && C.set(f[v], !1);
    }
  }
  mount(t) {
    (this.current = t),
      Jv.set(t, this),
      this.projection && !this.projection.instance && this.projection.mount(t),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((n, i) => this.bindToMotionValue(i, n)),
      eb.current || OD(),
      (this.shouldReduceMotion =
        this.reducedMotionConfig === "never"
          ? !1
          : this.reducedMotionConfig === "always"
          ? !0
          : $f.current),
      this.parent && this.parent.children.add(this),
      this.update(this.props, this.presenceContext);
  }
  unmount() {
    Jv.delete(this.current),
      this.projection && this.projection.unmount(),
      Sr(this.notifyUpdate),
      Sr(this.render),
      this.valueSubscriptions.forEach((t) => t()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent && this.parent.children.delete(this);
    for (const t in this.events) this.events[t].clear();
    for (const t in this.features) {
      const n = this.features[t];
      n && (n.unmount(), (n.isMounted = !1));
    }
    this.current = null;
  }
  bindToMotionValue(t, n) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const i = js.has(t),
      o = n.on("change", (d) => {
        (this.latestValues[t] = d),
          this.props.onUpdate && qe.preRender(this.notifyUpdate),
          i && this.projection && (this.projection.isTransformDirty = !0);
      }),
      l = n.on("renderRequest", this.scheduleRender);
    let u;
    window.MotionCheckAppearSync &&
      (u = window.MotionCheckAppearSync(this, t, n)),
      this.valueSubscriptions.set(t, () => {
        o(), l(), u && u(), n.owner && n.stop();
      });
  }
  sortNodePosition(t) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== t.type
      ? 0
      : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in Di) {
      const n = Di[t];
      if (!n) continue;
      const { isEnabled: i, Feature: o } = n;
      if (
        (!this.features[t] &&
          o &&
          i(this.props) &&
          (this.features[t] = new o(this)),
        this.features[t])
      ) {
        const l = this.features[t];
        l.isMounted ? l.update() : (l.mount(), (l.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : pt();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  update(t, n) {
    (t.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = t),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = n);
    for (let i = 0; i < ex.length; i++) {
      const o = ex[i];
      this.propEventSubscriptions[o] &&
        (this.propEventSubscriptions[o](),
        delete this.propEventSubscriptions[o]);
      const l = "on" + o,
        u = t[l];
      u && (this.propEventSubscriptions[o] = this.on(o, u));
    }
    (this.prevMotionValues = MD(
      this,
      this.scrapeMotionValuesFromProps(t, this.prevProps, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
      ? this.parent.getClosestVariantNode()
      : void 0;
  }
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return (
        n.variantChildren && n.variantChildren.add(t),
        () => n.variantChildren.delete(t)
      );
  }
  addValue(t, n) {
    const i = this.values.get(t);
    n !== i &&
      (i && this.removeValue(t),
      this.bindToMotionValue(t, n),
      this.values.set(t, n),
      (this.latestValues[t] = n.get()));
  }
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    n && (n(), this.valueSubscriptions.delete(t)),
      delete this.latestValues[t],
      this.removeValueFromRenderState(t, this.renderState);
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let i = this.values.get(t);
    return (
      i === void 0 &&
        n !== void 0 &&
        ((i = Ri(n === null ? void 0 : n, { owner: this })),
        this.addValue(t, i)),
      i
    );
  }
  readValue(t, n) {
    var i;
    let o =
      this.latestValues[t] !== void 0 || !this.current
        ? this.latestValues[t]
        : (i = this.getBaseTargetFromProps(this.props, t)) !== null &&
          i !== void 0
        ? i
        : this.readValueFromInstance(this.current, t, this.options);
    return (
      o != null &&
        (typeof o == "string" && (Fw(o) || Vw(o))
          ? (o = parseFloat(o))
          : !ID(o) && es.test(n) && (o = Yw(t, n)),
        this.setBaseTarget(t, At(o) ? o.get() : o)),
      At(o) ? o.get() : o
    );
  }
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  getBaseTarget(t) {
    var n;
    const { initial: i } = this.props;
    let o;
    if (typeof i == "string" || typeof i == "object") {
      const u = Ph(
        this.props,
        i,
        (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom
      );
      u && (o = u[t]);
    }
    if (i && o !== void 0) return o;
    const l = this.getBaseTargetFromProps(this.props, t);
    return l !== void 0 && !At(l)
      ? l
      : this.initialValues[t] !== void 0 && o === void 0
      ? void 0
      : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new $h()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
}
class tb extends LD {
  constructor() {
    super(...arguments), (this.KeyframeResolver = Jw);
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    return t.style ? t.style[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: i }) {
    delete n[t], delete i[t];
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    At(t) &&
      (this.childSubscription = t.on("change", (n) => {
        this.current && (this.current.textContent = `${n}`);
      }));
  }
}
function VD(e) {
  return window.getComputedStyle(e);
}
class FD extends tb {
  constructor() {
    super(...arguments), (this.type = "html"), (this.renderInstance = WS);
  }
  readValueFromInstance(t, n) {
    if (js.has(n)) {
      const i = jh(n);
      return (i && i.default) || 0;
    } else {
      const i = VD(t),
        o = (Bw(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return kS(t, n);
  }
  build(t, n, i) {
    Jh(t, n, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, i) {
    return Zh(t, n, i);
  }
}
class zD extends tb {
  constructor() {
    super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = pt);
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (js.has(n)) {
      const i = jh(n);
      return (i && i.default) || 0;
    }
    return (n = HS.has(n) ? n : Wh(n)), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, i) {
    return KS(t, n, i);
  }
  build(t, n, i) {
    ep(t, n, this.isSVGTag, i.transformTemplate);
  }
  renderInstance(t, n, i, o) {
    QS(t, n, i, o);
  }
  mount(t) {
    (this.isSVGTag = tp(t.tagName)), super.mount(t);
  }
}
const BD = (e, t) =>
    Gh(e) ? new zD(t) : new FD(t, { allowProjection: e !== S.Fragment }),
  UD = DD({ ...AN, ...JR, ...UR, ...eD }, BD),
  ut = _E(UD);
function au(e) {
  const t = Xh(() => Ri(e)),
    { isStatic: n } = S.useContext(Fu);
  if (n) {
    const [, i] = S.useState(e);
    S.useEffect(() => t.on("change", i), []);
  }
  return t;
}
function nb(e, t) {
  const n = au(t()),
    i = () => n.set(t());
  return (
    i(),
    Kh(() => {
      const o = () => qe.preRender(i, !1, !0),
        l = e.map((u) => u.on("change", o));
      return () => {
        l.forEach((u) => u()), Sr(i);
      };
    }),
    n
  );
}
const $D = (e) => e && typeof e == "object" && e.mix,
  WD = (e) => ($D(e) ? e.mix : void 0);
function HD(...e) {
  const t = !Array.isArray(e[0]),
    n = t ? 0 : -1,
    i = e[0 + n],
    o = e[1 + n],
    l = e[2 + n],
    u = e[3 + n],
    d = uS(o, l, { mixer: WD(l[0]), ...u });
  return t ? d(i) : d;
}
function QD(e) {
  (zo.current = []), e();
  const t = nb(zo.current, e);
  return (zo.current = void 0), t;
}
function tx(e, t, n, i) {
  if (typeof e == "function") return QD(e);
  const o = typeof t == "function" ? t : HD(t, n, i);
  return Array.isArray(e) ? nx(e, o) : nx([e], ([l]) => o(l));
}
function nx(e, t) {
  const n = Xh(() => []);
  return nb(e, () => {
    n.length = 0;
    const i = e.length;
    for (let o = 0; o < i; o++) n[o] = e[o].get();
    return t(n);
  });
}
function rx(e) {
  return typeof e == "number" ? e : parseFloat(e);
}
function sx(e, t = {}) {
  const { isStatic: n } = S.useContext(Fu),
    i = S.useRef(null),
    o = au(At(e) ? rx(e.get()) : e),
    l = S.useRef(o.get()),
    u = S.useRef(() => {}),
    d = () => {
      const p = i.current;
      p && p.time === 0 && p.sample(Et.delta),
        f(),
        (i.current = GA({
          keyframes: [o.get(), l.current],
          velocity: o.getVelocity(),
          type: "spring",
          restDelta: 0.001,
          restSpeed: 0.01,
          ...t,
          onUpdate: u.current,
        }));
    },
    f = () => {
      i.current && i.current.stop();
    };
  return (
    S.useInsertionEffect(
      () =>
        o.attach(
          (p, m) =>
            n
              ? m(p)
              : ((l.current = p), (u.current = m), qe.update(d), o.get()),
          f
        ),
      [JSON.stringify(t)]
    ),
    Kh(() => {
      if (At(e)) return e.on("change", (p) => o.set(rx(p)));
    }, [o]),
    o
  );
}
const qD = { some: 0, all: 1 };
function KD(e, t, { root: n, margin: i, amount: o = "some" } = {}) {
  const l = yS(e),
    u = new WeakMap(),
    d = (p) => {
      p.forEach((m) => {
        const y = u.get(m.target);
        if (m.isIntersecting !== !!y)
          if (m.isIntersecting) {
            const v = t(m);
            typeof v == "function" ? u.set(m.target, v) : f.unobserve(m.target);
          } else y && (y(m), u.delete(m.target));
      });
    },
    f = new IntersectionObserver(d, {
      root: n,
      rootMargin: i,
      threshold: typeof o == "number" ? o : qD[o],
    });
  return l.forEach((p) => f.observe(p)), () => f.disconnect();
}
function ya(e, { root: t, margin: n, amount: i, once: o = !1 } = {}) {
  const [l, u] = S.useState(!1);
  return (
    S.useEffect(() => {
      if (!e.current || (o && l)) return;
      const d = () => (u(!0), o ? void 0 : () => u(!1)),
        f = { root: (t && t.current) || void 0, margin: n, amount: i };
      return KD(e.current, d, f);
    }, [t, e, n, o, i]),
    l
  );
}
var rb = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
  },
  ix = ke.createContext && ke.createContext(rb),
  GD = ["attr", "size", "title"];
function ZD(e, t) {
  if (e == null) return {};
  var n = XD(e, t),
    i,
    o;
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (o = 0; o < l.length; o++)
      (i = l[o]),
        !(t.indexOf(i) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, i) &&
          (n[i] = e[i]);
  }
  return n;
}
function XD(e, t) {
  if (e == null) return {};
  var n = {};
  for (var i in e)
    if (Object.prototype.hasOwnProperty.call(e, i)) {
      if (t.indexOf(i) >= 0) continue;
      n[i] = e[i];
    }
  return n;
}
function lu() {
  return (
    (lu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var i in n)
              Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
          }
          return e;
        }),
    lu.apply(this, arguments)
  );
}
function ox(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t &&
      (i = i.filter(function (o) {
        return Object.getOwnPropertyDescriptor(e, o).enumerable;
      })),
      n.push.apply(n, i);
  }
  return n;
}
function uu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? ox(Object(n), !0).forEach(function (i) {
          YD(e, i, n[i]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
      : ox(Object(n)).forEach(function (i) {
          Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
        });
  }
  return e;
}
function YD(e, t, n) {
  return (
    (t = JD(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function JD(e) {
  var t = eO(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function eO(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (typeof i != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function sb(e) {
  return (
    e &&
    e.map((t, n) =>
      ke.createElement(t.tag, uu({ key: n }, t.attr), sb(t.child))
    )
  );
}
function tO(e) {
  return (t) =>
    ke.createElement(nO, lu({ attr: uu({}, e.attr) }, t), sb(e.child));
}
function nO(e) {
  var t = (n) => {
    var { attr: i, size: o, title: l } = e,
      u = ZD(e, GD),
      d = o || n.size || "1em",
      f;
    return (
      n.className && (f = n.className),
      e.className && (f = (f ? f + " " : "") + e.className),
      ke.createElement(
        "svg",
        lu(
          { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
          n.attr,
          i,
          u,
          {
            className: f,
            style: uu(uu({ color: e.color || n.color }, n.style), e.style),
            height: d,
            width: d,
            xmlns: "http://www.w3.org/2000/svg",
          }
        ),
        l && ke.createElement("title", null, l),
        e.children
      )
    );
  };
  return ix !== void 0
    ? ke.createElement(ix.Consumer, null, (n) => t(n))
    : t(rb);
}
function ax(e) {
  return tO({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
        },
        child: [],
      },
    ],
  })(e);
}
const rO = hh(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover-elevate active-elevate-2",
    {
      variants: {
        variant: {
          default:
            "bg-primary text-primary-foreground border border-primary-border",
          destructive:
            "bg-destructive text-destructive-foreground border border-destructive-border",
          outline:
            " border [border-color:var(--button-outline)]  shadow-xs active:shadow-none ",
          secondary:
            "border bg-secondary text-secondary-foreground border border-secondary-border ",
          ghost: "border border-transparent",
        },
        size: {
          default: "min-h-9 px-4 py-2",
          sm: "min-h-8 rounded-md px-3 text-xs",
          lg: "min-h-10 rounded-md px-8",
          icon: "h-9 w-9",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    }
  ),
  Bt = S.forwardRef(
    ({ className: e, variant: t, size: n, asChild: i = !1, ...o }, l) => {
      const u = i ? a0 : "button";
      return w.jsx(u, {
        className: dt(rO({ variant: t, size: n, className: e })),
        ref: l,
        ...o,
      });
    }
  );
Bt.displayName = "Button";
const np = S.forwardRef(({ className: e, type: t, ...n }, i) =>
  w.jsx("input", {
    type: t,
    className: dt(
      "flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      e
    ),
    ref: i,
    ...n,
  })
);
np.displayName = "Input";
function sO(e) {
  const t = S.useRef({ value: e, previous: e });
  return S.useMemo(
    () => (
      t.current.value !== e &&
        ((t.current.previous = t.current.value), (t.current.value = e)),
      t.current.previous
    ),
    [e]
  );
}
var rp = "Checkbox",
  [iO] = da(rp),
  [oO, aO] = iO(rp),
  ib = S.forwardRef((e, t) => {
    const {
        __scopeCheckbox: n,
        name: i,
        checked: o,
        defaultChecked: l,
        required: u,
        disabled: d,
        value: f = "on",
        onCheckedChange: p,
        form: m,
        ...y
      } = e,
      [v, C] = S.useState(null),
      k = Sn(t, (j) => C(j)),
      b = S.useRef(!1),
      P = v ? m || !!v.closest("form") : !0,
      [E = !1, _] = p0({ prop: o, defaultProp: l, onChange: p }),
      O = S.useRef(E);
    return (
      S.useEffect(() => {
        const j = v?.form;
        if (j) {
          const L = () => _(O.current);
          return (
            j.addEventListener("reset", L),
            () => j.removeEventListener("reset", L)
          );
        }
      }, [v, _]),
      w.jsxs(oO, {
        scope: n,
        state: E,
        disabled: d,
        children: [
          w.jsx(jt.button, {
            type: "button",
            role: "checkbox",
            "aria-checked": Zr(E) ? "mixed" : E,
            "aria-required": u,
            "data-state": lb(E),
            "data-disabled": d ? "" : void 0,
            disabled: d,
            value: f,
            ...y,
            ref: k,
            onKeyDown: yt(e.onKeyDown, (j) => {
              j.key === "Enter" && j.preventDefault();
            }),
            onClick: yt(e.onClick, (j) => {
              _((L) => (Zr(L) ? !0 : !L)),
                P &&
                  ((b.current = j.isPropagationStopped()),
                  b.current || j.stopPropagation());
            }),
          }),
          P &&
            w.jsx(lO, {
              control: v,
              bubbles: !b.current,
              name: i,
              value: f,
              checked: E,
              required: u,
              disabled: d,
              form: m,
              style: { transform: "translateX(-100%)" },
              defaultChecked: Zr(l) ? !1 : l,
            }),
        ],
      })
    );
  });
ib.displayName = rp;
var ob = "CheckboxIndicator",
  ab = S.forwardRef((e, t) => {
    const { __scopeCheckbox: n, forceMount: i, ...o } = e,
      l = aO(ob, n);
    return w.jsx(_u, {
      present: i || Zr(l.state) || l.state === !0,
      children: w.jsx(jt.span, {
        "data-state": lb(l.state),
        "data-disabled": l.disabled ? "" : void 0,
        ...o,
        ref: t,
        style: { pointerEvents: "none", ...e.style },
      }),
    });
  });
ab.displayName = ob;
var lO = (e) => {
  const {
      control: t,
      checked: n,
      bubbles: i = !0,
      defaultChecked: o,
      ...l
    } = e,
    u = S.useRef(null),
    d = sO(n),
    f = aw(t);
  S.useEffect(() => {
    const m = u.current,
      y = window.HTMLInputElement.prototype,
      C = Object.getOwnPropertyDescriptor(y, "checked").set;
    if (d !== n && C) {
      const k = new Event("click", { bubbles: i });
      (m.indeterminate = Zr(n)), C.call(m, Zr(n) ? !1 : n), m.dispatchEvent(k);
    }
  }, [d, n, i]);
  const p = S.useRef(Zr(n) ? !1 : n);
  return w.jsx("input", {
    type: "checkbox",
    "aria-hidden": !0,
    defaultChecked: o ?? p.current,
    ...l,
    tabIndex: -1,
    ref: u,
    style: {
      ...e.style,
      ...f,
      position: "absolute",
      pointerEvents: "none",
      opacity: 0,
      margin: 0,
    },
  });
};
function Zr(e) {
  return e === "indeterminate";
}
function lb(e) {
  return Zr(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
var ub = ib,
  uO = ab;
const cb = S.forwardRef(({ className: e, ...t }, n) =>
  w.jsx(ub, {
    ref: n,
    className: dt(
      "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      e
    ),
    ...t,
    children: w.jsx(uO, {
      className: dt("flex items-center justify-center text-current"),
      children: w.jsx(L0, { className: "h-4 w-4" }),
    }),
  })
);
cb.displayName = ub.displayName;
var va = (e) => e.type === "checkbox",
  Ps = (e) => e instanceof Date,
  qt = (e) => e == null;
const db = (e) => typeof e == "object";
var vt = (e) => !qt(e) && !Array.isArray(e) && db(e) && !Ps(e),
  fb = (e) =>
    vt(e) && e.target ? (va(e.target) ? e.target.checked : e.target.value) : e,
  cO = (e) => e.substring(0, e.search(/\.\d+(\.|$)/)) || e,
  hb = (e, t) => e.has(cO(t)),
  dO = (e) => {
    const t = e.constructor && e.constructor.prototype;
    return vt(t) && t.hasOwnProperty("isPrototypeOf");
  },
  sp =
    typeof window < "u" &&
    typeof window.HTMLElement < "u" &&
    typeof document < "u";
function Ot(e) {
  let t;
  const n = Array.isArray(e),
    i = typeof FileList < "u" ? e instanceof FileList : !1;
  if (e instanceof Date) t = new Date(e);
  else if (e instanceof Set) t = new Set(e);
  else if (!(sp && (e instanceof Blob || i)) && (n || vt(e)))
    if (((t = n ? [] : {}), !n && !dO(e))) t = e;
    else for (const o in e) e.hasOwnProperty(o) && (t[o] = Ot(e[o]));
  else return e;
  return t;
}
var Uu = (e) => (Array.isArray(e) ? e.filter(Boolean) : []),
  gt = (e) => e === void 0,
  oe = (e, t, n) => {
    if (!t || !vt(e)) return n;
    const i = Uu(t.split(/[,[\].]+?/)).reduce((o, l) => (qt(o) ? o : o[l]), e);
    return gt(i) || i === e ? (gt(e[t]) ? n : e[t]) : i;
  },
  on = (e) => typeof e == "boolean",
  ip = (e) => /^\w*$/.test(e),
  pb = (e) => Uu(e.replace(/["|']|\]/g, "").split(/\.|\[/)),
  Qe = (e, t, n) => {
    let i = -1;
    const o = ip(t) ? [t] : pb(t),
      l = o.length,
      u = l - 1;
    for (; ++i < l; ) {
      const d = o[i];
      let f = n;
      if (i !== u) {
        const p = e[d];
        f = vt(p) || Array.isArray(p) ? p : isNaN(+o[i + 1]) ? {} : [];
      }
      if (d === "__proto__" || d === "constructor" || d === "prototype") return;
      (e[d] = f), (e = e[d]);
    }
  };
const cu = { BLUR: "blur", FOCUS_OUT: "focusout", CHANGE: "change" },
  Mn = {
    onBlur: "onBlur",
    onChange: "onChange",
    onSubmit: "onSubmit",
    onTouched: "onTouched",
    all: "all",
  },
  hr = {
    max: "max",
    min: "min",
    maxLength: "maxLength",
    minLength: "minLength",
    pattern: "pattern",
    required: "required",
    validate: "validate",
  },
  mb = ke.createContext(null),
  $u = () => ke.useContext(mb),
  fO = (e) => {
    const { children: t, ...n } = e;
    return ke.createElement(mb.Provider, { value: n }, t);
  };
var gb = (e, t, n, i = !0) => {
  const o = { defaultValues: t._defaultValues };
  for (const l in e)
    Object.defineProperty(o, l, {
      get: () => {
        const u = l;
        return (
          t._proxyFormState[u] !== Mn.all &&
            (t._proxyFormState[u] = !i || Mn.all),
          n && (n[u] = !0),
          e[u]
        );
      },
    });
  return o;
};
function hO(e) {
  const t = $u(),
    { control: n = t.control, disabled: i, name: o, exact: l } = e || {},
    [u, d] = ke.useState(n._formState),
    f = ke.useRef({
      isDirty: !1,
      isLoading: !1,
      dirtyFields: !1,
      touchedFields: !1,
      validatingFields: !1,
      isValidating: !1,
      isValid: !1,
      errors: !1,
    }),
    p = ke.useRef(o);
  return (
    (p.current = o),
    ke.useEffect(
      () =>
        n._subscribe({
          name: p.current,
          formState: f.current,
          exact: l,
          callback: (m) => {
            !i && d({ ...n._formState, ...m });
          },
        }),
      [n, i, l]
    ),
    ke.useEffect(() => {
      f.current.isValid && n._setValid(!0);
    }, [n]),
    ke.useMemo(() => gb(u, n, f.current, !1), [u, n])
  );
}
var qn = (e) => typeof e == "string",
  yb = (e, t, n, i, o) =>
    qn(e)
      ? (i && t.watch.add(e), oe(n, e, o))
      : Array.isArray(e)
      ? e.map((l) => (i && t.watch.add(l), oe(n, l)))
      : (i && (t.watchAll = !0), n);
function pO(e) {
  const t = $u(),
    {
      control: n = t.control,
      name: i,
      defaultValue: o,
      disabled: l,
      exact: u,
    } = e || {},
    d = ke.useRef(i),
    f = ke.useRef(o);
  (d.current = i),
    ke.useEffect(
      () =>
        n._subscribe({
          name: d.current,
          formState: { values: !0 },
          exact: u,
          callback: (y) =>
            !l &&
            m(
              yb(d.current, n._names, y.values || n._formValues, !1, f.current)
            ),
        }),
      [n, l, u]
    );
  const [p, m] = ke.useState(n._getWatch(i, o));
  return ke.useEffect(() => n._removeUnmounted()), p;
}
function mO(e) {
  const t = $u(),
    { name: n, disabled: i, control: o = t.control, shouldUnregister: l } = e,
    u = hb(o._names.array, n),
    d = pO({
      control: o,
      name: n,
      defaultValue: oe(
        o._formValues,
        n,
        oe(o._defaultValues, n, e.defaultValue)
      ),
      exact: !0,
    }),
    f = hO({ control: o, name: n, exact: !0 }),
    p = ke.useRef(e),
    m = ke.useRef(
      o.register(n, {
        ...e.rules,
        value: d,
        ...(on(e.disabled) ? { disabled: e.disabled } : {}),
      })
    ),
    y = ke.useMemo(
      () =>
        Object.defineProperties(
          {},
          {
            invalid: { enumerable: !0, get: () => !!oe(f.errors, n) },
            isDirty: { enumerable: !0, get: () => !!oe(f.dirtyFields, n) },
            isTouched: { enumerable: !0, get: () => !!oe(f.touchedFields, n) },
            isValidating: {
              enumerable: !0,
              get: () => !!oe(f.validatingFields, n),
            },
            error: { enumerable: !0, get: () => oe(f.errors, n) },
          }
        ),
      [f, n]
    ),
    v = ke.useCallback(
      (P) =>
        m.current.onChange({
          target: { value: fb(P), name: n },
          type: cu.CHANGE,
        }),
      [n]
    ),
    C = ke.useCallback(
      () =>
        m.current.onBlur({
          target: { value: oe(o._formValues, n), name: n },
          type: cu.BLUR,
        }),
      [n, o._formValues]
    ),
    k = ke.useCallback(
      (P) => {
        const E = oe(o._fields, n);
        E &&
          P &&
          (E._f.ref = {
            focus: () => P.focus(),
            select: () => P.select(),
            setCustomValidity: (_) => P.setCustomValidity(_),
            reportValidity: () => P.reportValidity(),
          });
      },
      [o._fields, n]
    ),
    b = ke.useMemo(
      () => ({
        name: n,
        value: d,
        ...(on(i) || f.disabled ? { disabled: f.disabled || i } : {}),
        onChange: v,
        onBlur: C,
        ref: k,
      }),
      [n, i, f.disabled, v, C, k, d]
    );
  return (
    ke.useEffect(() => {
      const P = o._options.shouldUnregister || l;
      o.register(n, {
        ...p.current.rules,
        ...(on(p.current.disabled) ? { disabled: p.current.disabled } : {}),
      });
      const E = (_, O) => {
        const j = oe(o._fields, _);
        j && j._f && (j._f.mount = O);
      };
      if ((E(n, !0), P)) {
        const _ = Ot(oe(o._options.defaultValues, n));
        Qe(o._defaultValues, n, _),
          gt(oe(o._formValues, n)) && Qe(o._formValues, n, _);
      }
      return (
        !u && o.register(n),
        () => {
          (u ? P && !o._state.action : P) ? o.unregister(n) : E(n, !1);
        }
      );
    }, [n, o, u, l]),
    ke.useEffect(() => {
      o._setDisabledField({ disabled: i, name: n });
    }, [i, n, o]),
    ke.useMemo(() => ({ field: b, formState: f, fieldState: y }), [b, f, y])
  );
}
const gO = (e) => e.render(mO(e));
var vb = (e, t, n, i, o) =>
    t
      ? {
          ...n[e],
          types: { ...(n[e] && n[e].types ? n[e].types : {}), [i]: o || !0 },
        }
      : {},
  $o = (e) => (Array.isArray(e) ? e : [e]),
  lx = () => {
    let e = [];
    return {
      get observers() {
        return e;
      },
      next: (o) => {
        for (const l of e) l.next && l.next(o);
      },
      subscribe: (o) => (
        e.push(o),
        {
          unsubscribe: () => {
            e = e.filter((l) => l !== o);
          },
        }
      ),
      unsubscribe: () => {
        e = [];
      },
    };
  },
  Wf = (e) => qt(e) || !db(e);
function qr(e, t) {
  if (Wf(e) || Wf(t)) return e === t;
  if (Ps(e) && Ps(t)) return e.getTime() === t.getTime();
  const n = Object.keys(e),
    i = Object.keys(t);
  if (n.length !== i.length) return !1;
  for (const o of n) {
    const l = e[o];
    if (!i.includes(o)) return !1;
    if (o !== "ref") {
      const u = t[o];
      if (
        (Ps(l) && Ps(u)) ||
        (vt(l) && vt(u)) ||
        (Array.isArray(l) && Array.isArray(u))
          ? !qr(l, u)
          : l !== u
      )
        return !1;
    }
  }
  return !0;
}
var Qt = (e) => vt(e) && !Object.keys(e).length,
  op = (e) => e.type === "file",
  jn = (e) => typeof e == "function",
  du = (e) => {
    if (!sp) return !1;
    const t = e ? e.ownerDocument : 0;
    return (
      e instanceof
      (t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement)
    );
  },
  xb = (e) => e.type === "select-multiple",
  ap = (e) => e.type === "radio",
  yO = (e) => ap(e) || va(e),
  lf = (e) => du(e) && e.isConnected;
function vO(e, t) {
  const n = t.slice(0, -1).length;
  let i = 0;
  for (; i < n; ) e = gt(e) ? i++ : e[t[i++]];
  return e;
}
function xO(e) {
  for (const t in e) if (e.hasOwnProperty(t) && !gt(e[t])) return !1;
  return !0;
}
function bt(e, t) {
  const n = Array.isArray(t) ? t : ip(t) ? [t] : pb(t),
    i = n.length === 1 ? e : vO(e, n),
    o = n.length - 1,
    l = n[o];
  return (
    i && delete i[l],
    o !== 0 &&
      ((vt(i) && Qt(i)) || (Array.isArray(i) && xO(i))) &&
      bt(e, n.slice(0, -1)),
    e
  );
}
var wb = (e) => {
  for (const t in e) if (jn(e[t])) return !0;
  return !1;
};
function fu(e, t = {}) {
  const n = Array.isArray(e);
  if (vt(e) || n)
    for (const i in e)
      Array.isArray(e[i]) || (vt(e[i]) && !wb(e[i]))
        ? ((t[i] = Array.isArray(e[i]) ? [] : {}), fu(e[i], t[i]))
        : qt(e[i]) || (t[i] = !0);
  return t;
}
function Sb(e, t, n) {
  const i = Array.isArray(e);
  if (vt(e) || i)
    for (const o in e)
      Array.isArray(e[o]) || (vt(e[o]) && !wb(e[o]))
        ? gt(t) || Wf(n[o])
          ? (n[o] = Array.isArray(e[o]) ? fu(e[o], []) : { ...fu(e[o]) })
          : Sb(e[o], qt(t) ? {} : t[o], n[o])
        : (n[o] = !qr(e[o], t[o]));
  return n;
}
var Oo = (e, t) => Sb(e, t, fu(t));
const ux = { value: !1, isValid: !1 },
  cx = { value: !0, isValid: !0 };
var bb = (e) => {
    if (Array.isArray(e)) {
      if (e.length > 1) {
        const t = e
          .filter((n) => n && n.checked && !n.disabled)
          .map((n) => n.value);
        return { value: t, isValid: !!t.length };
      }
      return e[0].checked && !e[0].disabled
        ? e[0].attributes && !gt(e[0].attributes.value)
          ? gt(e[0].value) || e[0].value === ""
            ? cx
            : { value: e[0].value, isValid: !0 }
          : cx
        : ux;
    }
    return ux;
  },
  Cb = (e, { valueAsNumber: t, valueAsDate: n, setValueAs: i }) =>
    gt(e)
      ? e
      : t
      ? e === ""
        ? NaN
        : e && +e
      : n && qn(e)
      ? new Date(e)
      : i
      ? i(e)
      : e;
const dx = { isValid: !1, value: null };
var Pb = (e) =>
  Array.isArray(e)
    ? e.reduce(
        (t, n) =>
          n && n.checked && !n.disabled ? { isValid: !0, value: n.value } : t,
        dx
      )
    : dx;
function fx(e) {
  const t = e.ref;
  return op(t)
    ? t.files
    : ap(t)
    ? Pb(e.refs).value
    : xb(t)
    ? [...t.selectedOptions].map(({ value: n }) => n)
    : va(t)
    ? bb(e.refs).value
    : Cb(gt(t.value) ? e.ref.value : t.value, e);
}
var wO = (e, t, n, i) => {
    const o = {};
    for (const l of e) {
      const u = oe(t, l);
      u && Qe(o, l, u._f);
    }
    return {
      criteriaMode: n,
      names: [...e],
      fields: o,
      shouldUseNativeValidation: i,
    };
  },
  hu = (e) => e instanceof RegExp,
  Mo = (e) =>
    gt(e)
      ? e
      : hu(e)
      ? e.source
      : vt(e)
      ? hu(e.value)
        ? e.value.source
        : e.value
      : e,
  hx = (e) => ({
    isOnSubmit: !e || e === Mn.onSubmit,
    isOnBlur: e === Mn.onBlur,
    isOnChange: e === Mn.onChange,
    isOnAll: e === Mn.all,
    isOnTouch: e === Mn.onTouched,
  });
const px = "AsyncFunction";
var SO = (e) =>
    !!e &&
    !!e.validate &&
    !!(
      (jn(e.validate) && e.validate.constructor.name === px) ||
      (vt(e.validate) &&
        Object.values(e.validate).find((t) => t.constructor.name === px))
    ),
  bO = (e) =>
    e.mount &&
    (e.required ||
      e.min ||
      e.max ||
      e.maxLength ||
      e.minLength ||
      e.pattern ||
      e.validate),
  mx = (e, t, n) =>
    !n &&
    (t.watchAll ||
      t.watch.has(e) ||
      [...t.watch].some(
        (i) => e.startsWith(i) && /^\.\w+/.test(e.slice(i.length))
      ));
const Wo = (e, t, n, i) => {
  for (const o of n || Object.keys(e)) {
    const l = oe(e, o);
    if (l) {
      const { _f: u, ...d } = l;
      if (u) {
        if (u.refs && u.refs[0] && t(u.refs[0], o) && !i) return !0;
        if (u.ref && t(u.ref, u.name) && !i) return !0;
        if (Wo(d, t)) break;
      } else if (vt(d) && Wo(d, t)) break;
    }
  }
};
function gx(e, t, n) {
  const i = oe(e, n);
  if (i || ip(n)) return { error: i, name: n };
  const o = n.split(".");
  for (; o.length; ) {
    const l = o.join("."),
      u = oe(t, l),
      d = oe(e, l);
    if (u && !Array.isArray(u) && n !== l) return { name: n };
    if (d && d.type) return { name: l, error: d };
    o.pop();
  }
  return { name: n };
}
var CO = (e, t, n, i) => {
    n(e);
    const { name: o, ...l } = e;
    return (
      Qt(l) ||
      Object.keys(l).length >= Object.keys(t).length ||
      Object.keys(l).find((u) => t[u] === (!i || Mn.all))
    );
  },
  PO = (e, t, n) =>
    !e ||
    !t ||
    e === t ||
    $o(e).some((i) => i && (n ? i === t : i.startsWith(t) || t.startsWith(i))),
  TO = (e, t, n, i, o) =>
    o.isOnAll
      ? !1
      : !n && o.isOnTouch
      ? !(t || e)
      : (n ? i.isOnBlur : o.isOnBlur)
      ? !e
      : (n ? i.isOnChange : o.isOnChange)
      ? e
      : !0,
  _O = (e, t) => !Uu(oe(e, t)).length && bt(e, t),
  kO = (e, t, n) => {
    const i = $o(oe(e, n));
    return Qe(i, "root", t[n]), Qe(e, n, i), e;
  },
  Ql = (e) => qn(e);
function yx(e, t, n = "validate") {
  if (Ql(e) || (Array.isArray(e) && e.every(Ql)) || (on(e) && !e))
    return { type: n, message: Ql(e) ? e : "", ref: t };
}
var hi = (e) => (vt(e) && !hu(e) ? e : { value: e, message: "" }),
  vx = async (e, t, n, i, o, l) => {
    const {
        ref: u,
        refs: d,
        required: f,
        maxLength: p,
        minLength: m,
        min: y,
        max: v,
        pattern: C,
        validate: k,
        name: b,
        valueAsNumber: P,
        mount: E,
      } = e._f,
      _ = oe(n, b);
    if (!E || t.has(b)) return {};
    const O = d ? d[0] : u,
      j = (Y) => {
        o &&
          O.reportValidity &&
          (O.setCustomValidity(on(Y) ? "" : Y || ""), O.reportValidity());
      },
      L = {},
      W = ap(u),
      U = va(u),
      X = W || U,
      ce =
        ((P || op(u)) && gt(u.value) && gt(_)) ||
        (du(u) && u.value === "") ||
        _ === "" ||
        (Array.isArray(_) && !_.length),
      he = vb.bind(null, b, i, L),
      we = (Y, ie, K, Se = hr.maxLength, ge = hr.minLength) => {
        const se = Y ? ie : K;
        L[b] = {
          type: Y ? Se : ge,
          message: se,
          ref: u,
          ...he(Y ? Se : ge, se),
        };
      };
    if (
      l
        ? !Array.isArray(_) || !_.length
        : f &&
          ((!X && (ce || qt(_))) ||
            (on(_) && !_) ||
            (U && !bb(d).isValid) ||
            (W && !Pb(d).isValid))
    ) {
      const { value: Y, message: ie } = Ql(f)
        ? { value: !!f, message: f }
        : hi(f);
      if (
        Y &&
        ((L[b] = {
          type: hr.required,
          message: ie,
          ref: O,
          ...he(hr.required, ie),
        }),
        !i)
      )
        return j(ie), L;
    }
    if (!ce && (!qt(y) || !qt(v))) {
      let Y, ie;
      const K = hi(v),
        Se = hi(y);
      if (!qt(_) && !isNaN(_)) {
        const ge = u.valueAsNumber || (_ && +_);
        qt(K.value) || (Y = ge > K.value), qt(Se.value) || (ie = ge < Se.value);
      } else {
        const ge = u.valueAsDate || new Date(_),
          se = (J) => new Date(new Date().toDateString() + " " + J),
          z = u.type == "time",
          ne = u.type == "week";
        qn(K.value) &&
          _ &&
          (Y = z
            ? se(_) > se(K.value)
            : ne
            ? _ > K.value
            : ge > new Date(K.value)),
          qn(Se.value) &&
            _ &&
            (ie = z
              ? se(_) < se(Se.value)
              : ne
              ? _ < Se.value
              : ge < new Date(Se.value));
      }
      if ((Y || ie) && (we(!!Y, K.message, Se.message, hr.max, hr.min), !i))
        return j(L[b].message), L;
    }
    if ((p || m) && !ce && (qn(_) || (l && Array.isArray(_)))) {
      const Y = hi(p),
        ie = hi(m),
        K = !qt(Y.value) && _.length > +Y.value,
        Se = !qt(ie.value) && _.length < +ie.value;
      if ((K || Se) && (we(K, Y.message, ie.message), !i))
        return j(L[b].message), L;
    }
    if (C && !ce && qn(_)) {
      const { value: Y, message: ie } = hi(C);
      if (
        hu(Y) &&
        !_.match(Y) &&
        ((L[b] = {
          type: hr.pattern,
          message: ie,
          ref: u,
          ...he(hr.pattern, ie),
        }),
        !i)
      )
        return j(ie), L;
    }
    if (k) {
      if (jn(k)) {
        const Y = await k(_, n),
          ie = yx(Y, O);
        if (ie && ((L[b] = { ...ie, ...he(hr.validate, ie.message) }), !i))
          return j(ie.message), L;
      } else if (vt(k)) {
        let Y = {};
        for (const ie in k) {
          if (!Qt(Y) && !i) break;
          const K = yx(await k[ie](_, n), O, ie);
          K &&
            ((Y = { ...K, ...he(ie, K.message) }),
            j(K.message),
            i && (L[b] = Y));
        }
        if (!Qt(Y) && ((L[b] = { ref: O, ...Y }), !i)) return L;
      }
    }
    return j(!0), L;
  };
const EO = {
  mode: Mn.onSubmit,
  reValidateMode: Mn.onChange,
  shouldFocusError: !0,
};
function AO(e = {}) {
  let t = { ...EO, ...e },
    n = {
      submitCount: 0,
      isDirty: !1,
      isLoading: jn(t.defaultValues),
      isValidating: !1,
      isSubmitted: !1,
      isSubmitting: !1,
      isSubmitSuccessful: !1,
      isValid: !1,
      touchedFields: {},
      dirtyFields: {},
      validatingFields: {},
      errors: t.errors || {},
      disabled: t.disabled || !1,
    };
  const i = {};
  let o =
      vt(t.defaultValues) || vt(t.values)
        ? Ot(t.values || t.defaultValues) || {}
        : {},
    l = t.shouldUnregister ? {} : Ot(o),
    u = { action: !1, mount: !1, watch: !1 },
    d = {
      mount: new Set(),
      disabled: new Set(),
      unMount: new Set(),
      array: new Set(),
      watch: new Set(),
    },
    f,
    p = 0;
  const m = {
    isDirty: !1,
    dirtyFields: !1,
    validatingFields: !1,
    touchedFields: !1,
    isValidating: !1,
    isValid: !1,
    errors: !1,
  };
  let y = { ...m };
  const v = { array: lx(), state: lx() },
    C = hx(t.mode),
    k = hx(t.reValidateMode),
    b = t.criteriaMode === Mn.all,
    P = (A) => (V) => {
      clearTimeout(p), (p = setTimeout(A, V));
    },
    E = async (A) => {
      if (!t.disabled && (m.isValid || y.isValid || A)) {
        const V = t.resolver ? Qt((await ce()).errors) : await we(i, !0);
        V !== n.isValid && v.state.next({ isValid: V });
      }
    },
    _ = (A, V) => {
      !t.disabled &&
        (m.isValidating ||
          m.validatingFields ||
          y.isValidating ||
          y.validatingFields) &&
        ((A || Array.from(d.mount)).forEach((B) => {
          B && (V ? Qe(n.validatingFields, B, V) : bt(n.validatingFields, B));
        }),
        v.state.next({
          validatingFields: n.validatingFields,
          isValidating: !Qt(n.validatingFields),
        }));
    },
    O = (A, V = [], B, le, re = !0, ee = !0) => {
      if (le && B && !t.disabled) {
        if (((u.action = !0), ee && Array.isArray(oe(i, A)))) {
          const fe = B(oe(i, A), le.argA, le.argB);
          re && Qe(i, A, fe);
        }
        if (ee && Array.isArray(oe(n.errors, A))) {
          const fe = B(oe(n.errors, A), le.argA, le.argB);
          re && Qe(n.errors, A, fe), _O(n.errors, A);
        }
        if (
          (m.touchedFields || y.touchedFields) &&
          ee &&
          Array.isArray(oe(n.touchedFields, A))
        ) {
          const fe = B(oe(n.touchedFields, A), le.argA, le.argB);
          re && Qe(n.touchedFields, A, fe);
        }
        (m.dirtyFields || y.dirtyFields) && (n.dirtyFields = Oo(o, l)),
          v.state.next({
            name: A,
            isDirty: ie(A, V),
            dirtyFields: n.dirtyFields,
            errors: n.errors,
            isValid: n.isValid,
          });
      } else Qe(l, A, V);
    },
    j = (A, V) => {
      Qe(n.errors, A, V), v.state.next({ errors: n.errors });
    },
    L = (A) => {
      (n.errors = A), v.state.next({ errors: n.errors, isValid: !1 });
    },
    W = (A, V, B, le) => {
      const re = oe(i, A);
      if (re) {
        const ee = oe(l, A, gt(B) ? oe(o, A) : B);
        gt(ee) || (le && le.defaultChecked) || V
          ? Qe(l, A, V ? ee : fx(re._f))
          : ge(A, ee),
          u.mount && E();
      }
    },
    U = (A, V, B, le, re) => {
      let ee = !1,
        fe = !1;
      const Fe = { name: A };
      if (!t.disabled) {
        if (!B || le) {
          (m.isDirty || y.isDirty) &&
            ((fe = n.isDirty),
            (n.isDirty = Fe.isDirty = ie()),
            (ee = fe !== Fe.isDirty));
          const Ge = qr(oe(o, A), V);
          (fe = !!oe(n.dirtyFields, A)),
            Ge ? bt(n.dirtyFields, A) : Qe(n.dirtyFields, A, !0),
            (Fe.dirtyFields = n.dirtyFields),
            (ee = ee || ((m.dirtyFields || y.dirtyFields) && fe !== !Ge));
        }
        if (B) {
          const Ge = oe(n.touchedFields, A);
          Ge ||
            (Qe(n.touchedFields, A, B),
            (Fe.touchedFields = n.touchedFields),
            (ee = ee || ((m.touchedFields || y.touchedFields) && Ge !== B)));
        }
        ee && re && v.state.next(Fe);
      }
      return ee ? Fe : {};
    },
    X = (A, V, B, le) => {
      const re = oe(n.errors, A),
        ee = (m.isValid || y.isValid) && on(V) && n.isValid !== V;
      if (
        (t.delayError && B
          ? ((f = P(() => j(A, B))), f(t.delayError))
          : (clearTimeout(p),
            (f = null),
            B ? Qe(n.errors, A, B) : bt(n.errors, A)),
        (B ? !qr(re, B) : re) || !Qt(le) || ee)
      ) {
        const fe = {
          ...le,
          ...(ee && on(V) ? { isValid: V } : {}),
          errors: n.errors,
          name: A,
        };
        (n = { ...n, ...fe }), v.state.next(fe);
      }
    },
    ce = async (A) => {
      _(A, !0);
      const V = await t.resolver(
        l,
        t.context,
        wO(A || d.mount, i, t.criteriaMode, t.shouldUseNativeValidation)
      );
      return _(A), V;
    },
    he = async (A) => {
      const { errors: V } = await ce(A);
      if (A)
        for (const B of A) {
          const le = oe(V, B);
          le ? Qe(n.errors, B, le) : bt(n.errors, B);
        }
      else n.errors = V;
      return V;
    },
    we = async (A, V, B = { valid: !0 }) => {
      for (const le in A) {
        const re = A[le];
        if (re) {
          const { _f: ee, ...fe } = re;
          if (ee) {
            const Fe = d.array.has(ee.name),
              Ge = re._f && SO(re._f);
            Ge && m.validatingFields && _([le], !0);
            const ot = await vx(
              re,
              d.disabled,
              l,
              b,
              t.shouldUseNativeValidation && !V,
              Fe
            );
            if (
              (Ge && m.validatingFields && _([le]),
              ot[ee.name] && ((B.valid = !1), V))
            )
              break;
            !V &&
              (oe(ot, ee.name)
                ? Fe
                  ? kO(n.errors, ot, ee.name)
                  : Qe(n.errors, ee.name, ot[ee.name])
                : bt(n.errors, ee.name));
          }
          !Qt(fe) && (await we(fe, V, B));
        }
      }
      return B.valid;
    },
    Y = () => {
      for (const A of d.unMount) {
        const V = oe(i, A);
        V &&
          (V._f.refs ? V._f.refs.every((B) => !lf(B)) : !lf(V._f.ref)) &&
          He(A);
      }
      d.unMount = new Set();
    },
    ie = (A, V) => !t.disabled && (A && V && Qe(l, A, V), !qr($(), o)),
    K = (A, V, B) =>
      yb(A, d, { ...(u.mount ? l : gt(V) ? o : qn(A) ? { [A]: V } : V) }, B, V),
    Se = (A) =>
      Uu(oe(u.mount ? l : o, A, t.shouldUnregister ? oe(o, A, []) : [])),
    ge = (A, V, B = {}) => {
      const le = oe(i, A);
      let re = V;
      if (le) {
        const ee = le._f;
        ee &&
          (!ee.disabled && Qe(l, A, Cb(V, ee)),
          (re = du(ee.ref) && qt(V) ? "" : V),
          xb(ee.ref)
            ? [...ee.ref.options].forEach(
                (fe) => (fe.selected = re.includes(fe.value))
              )
            : ee.refs
            ? va(ee.ref)
              ? ee.refs.length > 1
                ? ee.refs.forEach(
                    (fe) =>
                      (!fe.defaultChecked || !fe.disabled) &&
                      (fe.checked = Array.isArray(re)
                        ? !!re.find((Fe) => Fe === fe.value)
                        : re === fe.value)
                  )
                : ee.refs[0] && (ee.refs[0].checked = !!re)
              : ee.refs.forEach((fe) => (fe.checked = fe.value === re))
            : op(ee.ref)
            ? (ee.ref.value = "")
            : ((ee.ref.value = re),
              ee.ref.type || v.state.next({ name: A, values: Ot(l) })));
      }
      (B.shouldDirty || B.shouldTouch) &&
        U(A, re, B.shouldTouch, B.shouldDirty, !0),
        B.shouldValidate && D(A);
    },
    se = (A, V, B) => {
      for (const le in V) {
        const re = V[le],
          ee = `${A}.${le}`,
          fe = oe(i, ee);
        (d.array.has(A) || vt(re) || (fe && !fe._f)) && !Ps(re)
          ? se(ee, re, B)
          : ge(ee, re, B);
      }
    },
    z = (A, V, B = {}) => {
      const le = oe(i, A),
        re = d.array.has(A),
        ee = Ot(V);
      Qe(l, A, ee),
        re
          ? (v.array.next({ name: A, values: Ot(l) }),
            (m.isDirty || m.dirtyFields || y.isDirty || y.dirtyFields) &&
              B.shouldDirty &&
              v.state.next({
                name: A,
                dirtyFields: Oo(o, l),
                isDirty: ie(A, ee),
              }))
          : le && !le._f && !qt(ee)
          ? se(A, ee, B)
          : ge(A, ee, B),
        mx(A, d) && v.state.next({ ...n }),
        v.state.next({ name: u.mount ? A : void 0, values: Ot(l) });
    },
    ne = async (A) => {
      u.mount = !0;
      const V = A.target;
      let B = V.name,
        le = !0;
      const re = oe(i, B),
        ee = (fe) => {
          le =
            Number.isNaN(fe) ||
            (Ps(fe) && isNaN(fe.getTime())) ||
            qr(fe, oe(l, B, fe));
        };
      if (re) {
        let fe, Fe;
        const Ge = V.type ? fx(re._f) : fb(A),
          ot = A.type === cu.BLUR || A.type === cu.FOCUS_OUT,
          qu =
            (!bO(re._f) && !t.resolver && !oe(n.errors, B) && !re._f.deps) ||
            TO(ot, oe(n.touchedFields, B), n.isSubmitted, k, C),
          Fs = mx(B, d, ot);
        Qe(l, B, Ge),
          ot
            ? (re._f.onBlur && re._f.onBlur(A), f && f(0))
            : re._f.onChange && re._f.onChange(A);
        const zs = U(B, Ge, ot),
          Ku = !Qt(zs) || Fs;
        if ((!ot && v.state.next({ name: B, type: A.type, values: Ot(l) }), qu))
          return (
            (m.isValid || y.isValid) &&
              (t.mode === "onBlur" ? ot && E() : ot || E()),
            Ku && v.state.next({ name: B, ...(Fs ? {} : zs) })
          );
        if ((!ot && Fs && v.state.next({ ...n }), t.resolver)) {
          const { errors: Bs } = await ce([B]);
          if ((ee(Ge), le)) {
            const Hi = gx(n.errors, i, B),
              Us = gx(Bs, i, Hi.name || B);
            (fe = Us.error), (B = Us.name), (Fe = Qt(Bs));
          }
        } else
          _([B], !0),
            (fe = (await vx(re, d.disabled, l, b, t.shouldUseNativeValidation))[
              B
            ]),
            _([B]),
            ee(Ge),
            le &&
              (fe
                ? (Fe = !1)
                : (m.isValid || y.isValid) && (Fe = await we(i, !0)));
        le && (re._f.deps && D(re._f.deps), X(B, Fe, fe, zs));
      }
    },
    J = (A, V) => {
      if (oe(n.errors, V) && A.focus) return A.focus(), 1;
    },
    D = async (A, V = {}) => {
      let B, le;
      const re = $o(A);
      if (t.resolver) {
        const ee = await he(gt(A) ? A : re);
        (B = Qt(ee)), (le = A ? !re.some((fe) => oe(ee, fe)) : B);
      } else
        A
          ? ((le = (
              await Promise.all(
                re.map(async (ee) => {
                  const fe = oe(i, ee);
                  return await we(fe && fe._f ? { [ee]: fe } : fe);
                })
              )
            ).every(Boolean)),
            !(!le && !n.isValid) && E())
          : (le = B = await we(i));
      return (
        v.state.next({
          ...(!qn(A) || ((m.isValid || y.isValid) && B !== n.isValid)
            ? {}
            : { name: A }),
          ...(t.resolver || !A ? { isValid: B } : {}),
          errors: n.errors,
        }),
        V.shouldFocus && !le && Wo(i, J, A ? re : d.mount),
        le
      );
    },
    $ = (A) => {
      const V = { ...(u.mount ? l : o) };
      return gt(A) ? V : qn(A) ? oe(V, A) : A.map((B) => oe(V, B));
    },
    _e = (A, V) => ({
      invalid: !!oe((V || n).errors, A),
      isDirty: !!oe((V || n).dirtyFields, A),
      error: oe((V || n).errors, A),
      isValidating: !!oe(n.validatingFields, A),
      isTouched: !!oe((V || n).touchedFields, A),
    }),
    Ne = (A) => {
      A && $o(A).forEach((V) => bt(n.errors, V)),
        v.state.next({ errors: A ? n.errors : {} });
    },
    Ie = (A, V, B) => {
      const le = (oe(i, A, { _f: {} })._f || {}).ref,
        re = oe(n.errors, A) || {},
        { ref: ee, message: fe, type: Fe, ...Ge } = re;
      Qe(n.errors, A, { ...Ge, ...V, ref: le }),
        v.state.next({ name: A, errors: n.errors, isValid: !1 }),
        B && B.shouldFocus && le && le.focus && le.focus();
    },
    Le = (A, V) =>
      jn(A)
        ? v.state.subscribe({ next: (B) => A(K(void 0, V), B) })
        : K(A, V, !0),
    Ve = (A) =>
      v.state.subscribe({
        next: (V) => {
          PO(A.name, V.name, A.exact) &&
            CO(V, A.formState || m, Wi, A.reRenderRoot) &&
            A.callback({ values: { ...l }, ...n, ...V });
        },
      }).unsubscribe,
    ze = (A) => (
      (u.mount = !0), (y = { ...y, ...A.formState }), Ve({ ...A, formState: y })
    ),
    He = (A, V = {}) => {
      for (const B of A ? $o(A) : d.mount)
        d.mount.delete(B),
          d.array.delete(B),
          V.keepValue || (bt(i, B), bt(l, B)),
          !V.keepError && bt(n.errors, B),
          !V.keepDirty && bt(n.dirtyFields, B),
          !V.keepTouched && bt(n.touchedFields, B),
          !V.keepIsValidating && bt(n.validatingFields, B),
          !t.shouldUnregister && !V.keepDefaultValue && bt(o, B);
      v.state.next({ values: Ot(l) }),
        v.state.next({ ...n, ...(V.keepDirty ? { isDirty: ie() } : {}) }),
        !V.keepIsValid && E();
    },
    Pt = ({ disabled: A, name: V }) => {
      ((on(A) && u.mount) || A || d.disabled.has(V)) &&
        (A ? d.disabled.add(V) : d.disabled.delete(V));
    },
    Bn = (A, V = {}) => {
      let B = oe(i, A);
      const le = on(V.disabled) || on(t.disabled);
      return (
        Qe(i, A, {
          ...(B || {}),
          _f: {
            ...(B && B._f ? B._f : { ref: { name: A } }),
            name: A,
            mount: !0,
            ...V,
          },
        }),
        d.mount.add(A),
        B
          ? Pt({ disabled: on(V.disabled) ? V.disabled : t.disabled, name: A })
          : W(A, !0, V.value),
        {
          ...(le ? { disabled: V.disabled || t.disabled } : {}),
          ...(t.progressive
            ? {
                required: !!V.required,
                min: Mo(V.min),
                max: Mo(V.max),
                minLength: Mo(V.minLength),
                maxLength: Mo(V.maxLength),
                pattern: Mo(V.pattern),
              }
            : {}),
          name: A,
          onChange: ne,
          onBlur: ne,
          ref: (re) => {
            if (re) {
              Bn(A, V), (B = oe(i, A));
              const ee =
                  (gt(re.value) &&
                    re.querySelectorAll &&
                    re.querySelectorAll("input,select,textarea")[0]) ||
                  re,
                fe = yO(ee),
                Fe = B._f.refs || [];
              if (fe ? Fe.find((Ge) => Ge === ee) : ee === B._f.ref) return;
              Qe(i, A, {
                _f: {
                  ...B._f,
                  ...(fe
                    ? {
                        refs: [
                          ...Fe.filter(lf),
                          ee,
                          ...(Array.isArray(oe(o, A)) ? [{}] : []),
                        ],
                        ref: { type: ee.type, name: A },
                      }
                    : { ref: ee }),
                },
              }),
                W(A, !1, void 0, ee);
            } else
              (B = oe(i, A, {})),
                B._f && (B._f.mount = !1),
                (t.shouldUnregister || V.shouldUnregister) &&
                  !(hb(d.array, A) && u.action) &&
                  d.unMount.add(A);
          },
        }
      );
    },
    os = () => t.shouldFocusError && Wo(i, J, d.mount),
    Cn = (A) => {
      on(A) &&
        (v.state.next({ disabled: A }),
        Wo(
          i,
          (V, B) => {
            const le = oe(i, B);
            le &&
              ((V.disabled = le._f.disabled || A),
              Array.isArray(le._f.refs) &&
                le._f.refs.forEach((re) => {
                  re.disabled = le._f.disabled || A;
                }));
          },
          0,
          !1
        ));
    },
    Is = (A, V) => async (B) => {
      let le;
      B && (B.preventDefault && B.preventDefault(), B.persist && B.persist());
      let re = Ot(l);
      if ((v.state.next({ isSubmitting: !0 }), t.resolver)) {
        const { errors: ee, values: fe } = await ce();
        (n.errors = ee), (re = fe);
      } else await we(i);
      if (d.disabled.size) for (const ee of d.disabled) Qe(re, ee, void 0);
      if ((bt(n.errors, "root"), Qt(n.errors))) {
        v.state.next({ errors: {} });
        try {
          await A(re, B);
        } catch (ee) {
          le = ee;
        }
      } else V && (await V({ ...n.errors }, B)), os(), setTimeout(os);
      if (
        (v.state.next({
          isSubmitted: !0,
          isSubmitting: !1,
          isSubmitSuccessful: Qt(n.errors) && !le,
          submitCount: n.submitCount + 1,
          errors: n.errors,
        }),
        le)
      )
        throw le;
    },
    ba = (A, V = {}) => {
      oe(i, A) &&
        (gt(V.defaultValue)
          ? z(A, Ot(oe(o, A)))
          : (z(A, V.defaultValue), Qe(o, A, Ot(V.defaultValue))),
        V.keepTouched || bt(n.touchedFields, A),
        V.keepDirty ||
          (bt(n.dirtyFields, A),
          (n.isDirty = V.defaultValue ? ie(A, Ot(oe(o, A))) : ie())),
        V.keepError || (bt(n.errors, A), m.isValid && E()),
        v.state.next({ ...n }));
    },
    $i = (A, V = {}) => {
      const B = A ? Ot(A) : o,
        le = Ot(B),
        re = Qt(A),
        ee = re ? o : le;
      if ((V.keepDefaultValues || (o = B), !V.keepValues)) {
        if (V.keepDirtyValues) {
          const fe = new Set([...d.mount, ...Object.keys(Oo(o, l))]);
          for (const Fe of Array.from(fe))
            oe(n.dirtyFields, Fe) ? Qe(ee, Fe, oe(l, Fe)) : z(Fe, oe(ee, Fe));
        } else {
          if (sp && gt(A))
            for (const fe of d.mount) {
              const Fe = oe(i, fe);
              if (Fe && Fe._f) {
                const Ge = Array.isArray(Fe._f.refs)
                  ? Fe._f.refs[0]
                  : Fe._f.ref;
                if (du(Ge)) {
                  const ot = Ge.closest("form");
                  if (ot) {
                    ot.reset();
                    break;
                  }
                }
              }
            }
          for (const fe of d.mount) z(fe, oe(ee, fe));
        }
        (l = Ot(ee)),
          v.array.next({ values: { ...ee } }),
          v.state.next({ values: { ...ee } });
      }
      (d = {
        mount: V.keepDirtyValues ? d.mount : new Set(),
        unMount: new Set(),
        array: new Set(),
        disabled: new Set(),
        watch: new Set(),
        watchAll: !1,
        focus: "",
      }),
        (u.mount = !m.isValid || !!V.keepIsValid || !!V.keepDirtyValues),
        (u.watch = !!t.shouldUnregister),
        v.state.next({
          submitCount: V.keepSubmitCount ? n.submitCount : 0,
          isDirty: re
            ? !1
            : V.keepDirty
            ? n.isDirty
            : !!(V.keepDefaultValues && !qr(A, o)),
          isSubmitted: V.keepIsSubmitted ? n.isSubmitted : !1,
          dirtyFields: re
            ? {}
            : V.keepDirtyValues
            ? V.keepDefaultValues && l
              ? Oo(o, l)
              : n.dirtyFields
            : V.keepDefaultValues && A
            ? Oo(o, A)
            : V.keepDirty
            ? n.dirtyFields
            : {},
          touchedFields: V.keepTouched ? n.touchedFields : {},
          errors: V.keepErrors ? n.errors : {},
          isSubmitSuccessful: V.keepIsSubmitSuccessful
            ? n.isSubmitSuccessful
            : !1,
          isSubmitting: !1,
        });
    },
    Ls = (A, V) => $i(jn(A) ? A(l) : A, V),
    Ca = (A, V = {}) => {
      const B = oe(i, A),
        le = B && B._f;
      if (le) {
        const re = le.refs ? le.refs[0] : le.ref;
        re.focus &&
          (re.focus(), V.shouldSelect && jn(re.select) && re.select());
      }
    },
    Wi = (A) => {
      n = { ...n, ...A };
    },
    rr = {
      control: {
        register: Bn,
        unregister: He,
        getFieldState: _e,
        handleSubmit: Is,
        setError: Ie,
        _subscribe: Ve,
        _runSchema: ce,
        _getWatch: K,
        _getDirty: ie,
        _setValid: E,
        _setFieldArray: O,
        _setDisabledField: Pt,
        _setErrors: L,
        _getFieldArray: Se,
        _reset: $i,
        _resetDefaultValues: () =>
          jn(t.defaultValues) &&
          t.defaultValues().then((A) => {
            Ls(A, t.resetOptions), v.state.next({ isLoading: !1 });
          }),
        _removeUnmounted: Y,
        _disableForm: Cn,
        _subjects: v,
        _proxyFormState: m,
        get _fields() {
          return i;
        },
        get _formValues() {
          return l;
        },
        get _state() {
          return u;
        },
        set _state(A) {
          u = A;
        },
        get _defaultValues() {
          return o;
        },
        get _names() {
          return d;
        },
        set _names(A) {
          d = A;
        },
        get _formState() {
          return n;
        },
        get _options() {
          return t;
        },
        set _options(A) {
          t = { ...t, ...A };
        },
      },
      subscribe: ze,
      trigger: D,
      register: Bn,
      handleSubmit: Is,
      watch: Le,
      setValue: z,
      getValues: $,
      reset: Ls,
      resetField: ba,
      clearErrors: Ne,
      unregister: He,
      setError: Ie,
      setFocus: Ca,
      getFieldState: _e,
    };
  return { ...rr, formControl: rr };
}
function NO(e = {}) {
  const t = ke.useRef(void 0),
    n = ke.useRef(void 0),
    [i, o] = ke.useState({
      isDirty: !1,
      isValidating: !1,
      isLoading: jn(e.defaultValues),
      isSubmitted: !1,
      isSubmitting: !1,
      isSubmitSuccessful: !1,
      isValid: !1,
      submitCount: 0,
      dirtyFields: {},
      touchedFields: {},
      validatingFields: {},
      errors: e.errors || {},
      disabled: e.disabled || !1,
      defaultValues: jn(e.defaultValues) ? void 0 : e.defaultValues,
    });
  t.current ||
    ((t.current = { ...(e.formControl ? e.formControl : AO(e)), formState: i }),
    e.formControl &&
      e.defaultValues &&
      !jn(e.defaultValues) &&
      e.formControl.reset(e.defaultValues, e.resetOptions));
  const l = t.current.control;
  return (
    (l._options = e),
    ke.useLayoutEffect(
      () =>
        l._subscribe({
          formState: l._proxyFormState,
          callback: () => o({ ...l._formState }),
          reRenderRoot: !0,
        }),
      [l]
    ),
    ke.useEffect(() => l._disableForm(e.disabled), [l, e.disabled]),
    ke.useEffect(() => {
      if (l._proxyFormState.isDirty) {
        const u = l._getDirty();
        u !== i.isDirty && l._subjects.state.next({ isDirty: u });
      }
    }, [l, i.isDirty]),
    ke.useEffect(() => {
      e.values && !qr(e.values, n.current)
        ? (l._reset(e.values, l._options.resetOptions),
          (n.current = e.values),
          o((u) => ({ ...u })))
        : l._resetDefaultValues();
    }, [e.values, l]),
    ke.useEffect(() => {
      e.errors && !Qt(e.errors) && l._setErrors(e.errors);
    }, [e.errors, l]),
    ke.useEffect(() => {
      l._state.mount || (l._setValid(), (l._state.mount = !0)),
        l._state.watch &&
          ((l._state.watch = !1), l._subjects.state.next({ ...l._formState })),
        l._removeUnmounted();
    }),
    ke.useEffect(() => {
      e.shouldUnregister && l._subjects.state.next({ values: l._getWatch() });
    }, [e.shouldUnregister, l]),
    (t.current.formState = gb(i, l)),
    t.current
  );
}
var RO = "Label",
  Tb = S.forwardRef((e, t) =>
    w.jsx(jt.label, {
      ...e,
      ref: t,
      onMouseDown: (n) => {
        n.target.closest("button, input, select, textarea") ||
          (e.onMouseDown?.(n),
          !n.defaultPrevented && n.detail > 1 && n.preventDefault());
      },
    })
  );
Tb.displayName = RO;
var _b = Tb;
const DO = hh(
    "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
  ),
  kb = S.forwardRef(({ className: e, ...t }, n) =>
    w.jsx(_b, { ref: n, className: dt(DO(), e), ...t })
  );
kb.displayName = _b.displayName;
const OO = fO,
  Eb = S.createContext({}),
  xx = ({ ...e }) =>
    w.jsx(Eb.Provider, {
      value: { name: e.name },
      children: w.jsx(gO, { ...e }),
    }),
  Wu = () => {
    const e = S.useContext(Eb),
      t = S.useContext(Ab),
      { getFieldState: n, formState: i } = $u(),
      o = n(e.name, i);
    if (!e) throw new Error("useFormField should be used within <FormField>");
    const { id: l } = t;
    return {
      id: l,
      name: e.name,
      formItemId: `${l}-form-item`,
      formDescriptionId: `${l}-form-item-description`,
      formMessageId: `${l}-form-item-message`,
      ...o,
    };
  },
  Ab = S.createContext({}),
  Hf = S.forwardRef(({ className: e, ...t }, n) => {
    const i = S.useId();
    return w.jsx(Ab.Provider, {
      value: { id: i },
      children: w.jsx("div", { ref: n, className: dt("space-y-2", e), ...t }),
    });
  });
Hf.displayName = "FormItem";
const Nb = S.forwardRef(({ className: e, ...t }, n) => {
  const { error: i, formItemId: o } = Wu();
  return w.jsx(kb, {
    ref: n,
    className: dt(i && "text-destructive", e),
    htmlFor: o,
    ...t,
  });
});
Nb.displayName = "FormLabel";
const Qf = S.forwardRef(({ ...e }, t) => {
  const {
    error: n,
    formItemId: i,
    formDescriptionId: o,
    formMessageId: l,
  } = Wu();
  return w.jsx(a0, {
    ref: t,
    id: i,
    "aria-describedby": n ? `${o} ${l}` : `${o}`,
    "aria-invalid": !!n,
    ...e,
  });
});
Qf.displayName = "FormControl";
const MO = S.forwardRef(({ className: e, ...t }, n) => {
  const { formDescriptionId: i } = Wu();
  return w.jsx("p", {
    ref: n,
    id: i,
    className: dt("text-sm text-muted-foreground", e),
    ...t,
  });
});
MO.displayName = "FormDescription";
const qf = S.forwardRef(({ className: e, children: t, ...n }, i) => {
  const { error: o, formMessageId: l } = Wu(),
    u = o ? String(o?.message ?? "") : t;
  return u
    ? w.jsx("p", {
        ref: i,
        id: l,
        className: dt("text-sm font-medium text-destructive", e),
        ...n,
        children: u,
      })
    : null;
});
qf.displayName = "FormMessage";
function jO() {
  const [e, t] = S.useState(() =>
    typeof window < "u" ? localStorage.getItem("theme") === "swamp" : !1
  );
  S.useEffect(() => {
    localStorage.getItem("theme") === "swamp" &&
      (document.body.classList.add("swamp-mode"), t(!0));
  }, []);
  const n = () => {
    const i = !e;
    t(i),
      i
        ? (document.body.classList.add("swamp-mode"),
          localStorage.setItem("theme", "swamp"))
        : (document.body.classList.remove("swamp-mode"),
          localStorage.setItem("theme", "albino"));
  };
  return w.jsx(ut.button, {
    onClick: n,
    className: `fixed top-4 right-4 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-2 theme-toggle-button ${
      e ? "swamp-toggle" : "albino-toggle"
    }`,
    whileHover: { scale: 1.1 },
    whileTap: { scale: 0.95 },
    "aria-label": e ? "Switch to Albino Mode" : "Switch to Swamp Mode",
    "data-testid": "button-theme-toggle",
    children: e
      ? w.jsx(u_, { className: "w-6 h-6 theme-toggle-icon" })
      : w.jsx(a_, { className: "w-6 h-6 theme-toggle-icon fill-current" }),
  });
}
const wx = (e, t, n) => {
    if (e && "reportValidity" in e) {
      const i = oe(n, t);
      e.setCustomValidity((i && i.message) || ""), e.reportValidity();
    }
  },
  Rb = (e, t) => {
    for (const n in t.fields) {
      const i = t.fields[n];
      i && i.ref && "reportValidity" in i.ref
        ? wx(i.ref, n, e)
        : i.refs && i.refs.forEach((o) => wx(o, n, e));
    }
  },
  IO = (e, t) => {
    t.shouldUseNativeValidation && Rb(e, t);
    const n = {};
    for (const i in e) {
      const o = oe(t.fields, i),
        l = Object.assign(e[i] || {}, { ref: o && o.ref });
      if (LO(t.names || Object.keys(e), i)) {
        const u = Object.assign({}, oe(n, i));
        Qe(u, "root", l), Qe(n, i, u);
      } else Qe(n, i, l);
    }
    return n;
  },
  LO = (e, t) => e.some((n) => n.startsWith(t + "."));
var VO = function (e, t) {
    for (var n = {}; e.length; ) {
      var i = e[0],
        o = i.code,
        l = i.message,
        u = i.path.join(".");
      if (!n[u])
        if ("unionErrors" in i) {
          var d = i.unionErrors[0].errors[0];
          n[u] = { message: d.message, type: d.code };
        } else n[u] = { message: l, type: o };
      if (
        ("unionErrors" in i &&
          i.unionErrors.forEach(function (m) {
            return m.errors.forEach(function (y) {
              return e.push(y);
            });
          }),
        t)
      ) {
        var f = n[u].types,
          p = f && f[i.code];
        n[u] = vb(u, t, n, o, p ? [].concat(p, i.message) : i.message);
      }
      e.shift();
    }
    return n;
  },
  FO = function (e, t, n) {
    return (
      n === void 0 && (n = {}),
      function (i, o, l) {
        try {
          return Promise.resolve(
            (function (u, d) {
              try {
                var f = Promise.resolve(
                  e[n.mode === "sync" ? "parse" : "parseAsync"](i, t)
                ).then(function (p) {
                  return (
                    l.shouldUseNativeValidation && Rb({}, l),
                    { errors: {}, values: n.raw ? i : p }
                  );
                });
              } catch (p) {
                return d(p);
              }
              return f && f.then ? f.then(void 0, d) : f;
            })(0, function (u) {
              if (
                (function (d) {
                  return Array.isArray(d?.errors);
                })(u)
              )
                return {
                  values: {},
                  errors: IO(
                    VO(
                      u.errors,
                      !l.shouldUseNativeValidation && l.criteriaMode === "all"
                    ),
                    l
                  ),
                };
              throw u;
            })
          );
        } catch (u) {
          return Promise.reject(u);
        }
      }
    );
  },
  Be;
(function (e) {
  e.assertEqual = (o) => {};
  function t(o) {}
  e.assertIs = t;
  function n(o) {
    throw new Error();
  }
  (e.assertNever = n),
    (e.arrayToEnum = (o) => {
      const l = {};
      for (const u of o) l[u] = u;
      return l;
    }),
    (e.getValidEnumValues = (o) => {
      const l = e.objectKeys(o).filter((d) => typeof o[o[d]] != "number"),
        u = {};
      for (const d of l) u[d] = o[d];
      return e.objectValues(u);
    }),
    (e.objectValues = (o) =>
      e.objectKeys(o).map(function (l) {
        return o[l];
      })),
    (e.objectKeys =
      typeof Object.keys == "function"
        ? (o) => Object.keys(o)
        : (o) => {
            const l = [];
            for (const u in o)
              Object.prototype.hasOwnProperty.call(o, u) && l.push(u);
            return l;
          }),
    (e.find = (o, l) => {
      for (const u of o) if (l(u)) return u;
    }),
    (e.isInteger =
      typeof Number.isInteger == "function"
        ? (o) => Number.isInteger(o)
        : (o) =>
            typeof o == "number" && Number.isFinite(o) && Math.floor(o) === o);
  function i(o, l = " | ") {
    return o.map((u) => (typeof u == "string" ? `'${u}'` : u)).join(l);
  }
  (e.joinValues = i),
    (e.jsonStringifyReplacer = (o, l) =>
      typeof l == "bigint" ? l.toString() : l);
})(Be || (Be = {}));
var Kf;
(function (e) {
  e.mergeShapes = (t, n) => ({ ...t, ...n });
})(Kf || (Kf = {}));
const de = Be.arrayToEnum([
    "string",
    "nan",
    "number",
    "integer",
    "float",
    "boolean",
    "date",
    "bigint",
    "symbol",
    "function",
    "undefined",
    "null",
    "array",
    "object",
    "unknown",
    "promise",
    "void",
    "never",
    "map",
    "set",
  ]),
  mr = (e) => {
    switch (typeof e) {
      case "undefined":
        return de.undefined;
      case "string":
        return de.string;
      case "number":
        return Number.isNaN(e) ? de.nan : de.number;
      case "boolean":
        return de.boolean;
      case "function":
        return de.function;
      case "bigint":
        return de.bigint;
      case "symbol":
        return de.symbol;
      case "object":
        return Array.isArray(e)
          ? de.array
          : e === null
          ? de.null
          : e.then &&
            typeof e.then == "function" &&
            e.catch &&
            typeof e.catch == "function"
          ? de.promise
          : typeof Map < "u" && e instanceof Map
          ? de.map
          : typeof Set < "u" && e instanceof Set
          ? de.set
          : typeof Date < "u" && e instanceof Date
          ? de.date
          : de.object;
      default:
        return de.unknown;
    }
  },
  Z = Be.arrayToEnum([
    "invalid_type",
    "invalid_literal",
    "custom",
    "invalid_union",
    "invalid_union_discriminator",
    "invalid_enum_value",
    "unrecognized_keys",
    "invalid_arguments",
    "invalid_return_type",
    "invalid_date",
    "invalid_string",
    "too_small",
    "too_big",
    "invalid_intersection_types",
    "not_multiple_of",
    "not_finite",
  ]),
  zO = (e) => JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, "$1:");
class cn extends Error {
  get errors() {
    return this.issues;
  }
  constructor(t) {
    super(),
      (this.issues = []),
      (this.addIssue = (i) => {
        this.issues = [...this.issues, i];
      }),
      (this.addIssues = (i = []) => {
        this.issues = [...this.issues, ...i];
      });
    const n = new.target.prototype;
    Object.setPrototypeOf
      ? Object.setPrototypeOf(this, n)
      : (this.__proto__ = n),
      (this.name = "ZodError"),
      (this.issues = t);
  }
  format(t) {
    const n =
        t ||
        function (l) {
          return l.message;
        },
      i = { _errors: [] },
      o = (l) => {
        for (const u of l.issues)
          if (u.code === "invalid_union") u.unionErrors.map(o);
          else if (u.code === "invalid_return_type") o(u.returnTypeError);
          else if (u.code === "invalid_arguments") o(u.argumentsError);
          else if (u.path.length === 0) i._errors.push(n(u));
          else {
            let d = i,
              f = 0;
            for (; f < u.path.length; ) {
              const p = u.path[f];
              f === u.path.length - 1
                ? ((d[p] = d[p] || { _errors: [] }), d[p]._errors.push(n(u)))
                : (d[p] = d[p] || { _errors: [] }),
                (d = d[p]),
                f++;
            }
          }
      };
    return o(this), i;
  }
  static assert(t) {
    if (!(t instanceof cn)) throw new Error(`Not a ZodError: ${t}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, Be.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(t = (n) => n.message) {
    const n = {},
      i = [];
    for (const o of this.issues)
      if (o.path.length > 0) {
        const l = o.path[0];
        (n[l] = n[l] || []), n[l].push(t(o));
      } else i.push(t(o));
    return { formErrors: i, fieldErrors: n };
  }
  get formErrors() {
    return this.flatten();
  }
}
cn.create = (e) => new cn(e);
const Oi = (e, t) => {
  let n;
  switch (e.code) {
    case Z.invalid_type:
      e.received === de.undefined
        ? (n = "Required")
        : (n = `Expected ${e.expected}, received ${e.received}`);
      break;
    case Z.invalid_literal:
      n = `Invalid literal value, expected ${JSON.stringify(
        e.expected,
        Be.jsonStringifyReplacer
      )}`;
      break;
    case Z.unrecognized_keys:
      n = `Unrecognized key(s) in object: ${Be.joinValues(e.keys, ", ")}`;
      break;
    case Z.invalid_union:
      n = "Invalid input";
      break;
    case Z.invalid_union_discriminator:
      n = `Invalid discriminator value. Expected ${Be.joinValues(e.options)}`;
      break;
    case Z.invalid_enum_value:
      n = `Invalid enum value. Expected ${Be.joinValues(
        e.options
      )}, received '${e.received}'`;
      break;
    case Z.invalid_arguments:
      n = "Invalid function arguments";
      break;
    case Z.invalid_return_type:
      n = "Invalid function return type";
      break;
    case Z.invalid_date:
      n = "Invalid date";
      break;
    case Z.invalid_string:
      typeof e.validation == "object"
        ? "includes" in e.validation
          ? ((n = `Invalid input: must include "${e.validation.includes}"`),
            typeof e.validation.position == "number" &&
              (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`))
          : "startsWith" in e.validation
          ? (n = `Invalid input: must start with "${e.validation.startsWith}"`)
          : "endsWith" in e.validation
          ? (n = `Invalid input: must end with "${e.validation.endsWith}"`)
          : Be.assertNever(e.validation)
        : e.validation !== "regex"
        ? (n = `Invalid ${e.validation}`)
        : (n = "Invalid");
      break;
    case Z.too_small:
      e.type === "array"
        ? (n = `Array must contain ${
            e.exact ? "exactly" : e.inclusive ? "at least" : "more than"
          } ${e.minimum} element(s)`)
        : e.type === "string"
        ? (n = `String must contain ${
            e.exact ? "exactly" : e.inclusive ? "at least" : "over"
          } ${e.minimum} character(s)`)
        : e.type === "number"
        ? (n = `Number must be ${
            e.exact
              ? "exactly equal to "
              : e.inclusive
              ? "greater than or equal to "
              : "greater than "
          }${e.minimum}`)
        : e.type === "bigint"
        ? (n = `Number must be ${
            e.exact
              ? "exactly equal to "
              : e.inclusive
              ? "greater than or equal to "
              : "greater than "
          }${e.minimum}`)
        : e.type === "date"
        ? (n = `Date must be ${
            e.exact
              ? "exactly equal to "
              : e.inclusive
              ? "greater than or equal to "
              : "greater than "
          }${new Date(Number(e.minimum))}`)
        : (n = "Invalid input");
      break;
    case Z.too_big:
      e.type === "array"
        ? (n = `Array must contain ${
            e.exact ? "exactly" : e.inclusive ? "at most" : "less than"
          } ${e.maximum} element(s)`)
        : e.type === "string"
        ? (n = `String must contain ${
            e.exact ? "exactly" : e.inclusive ? "at most" : "under"
          } ${e.maximum} character(s)`)
        : e.type === "number"
        ? (n = `Number must be ${
            e.exact
              ? "exactly"
              : e.inclusive
              ? "less than or equal to"
              : "less than"
          } ${e.maximum}`)
        : e.type === "bigint"
        ? (n = `BigInt must be ${
            e.exact
              ? "exactly"
              : e.inclusive
              ? "less than or equal to"
              : "less than"
          } ${e.maximum}`)
        : e.type === "date"
        ? (n = `Date must be ${
            e.exact
              ? "exactly"
              : e.inclusive
              ? "smaller than or equal to"
              : "smaller than"
          } ${new Date(Number(e.maximum))}`)
        : (n = "Invalid input");
      break;
    case Z.custom:
      n = "Invalid input";
      break;
    case Z.invalid_intersection_types:
      n = "Intersection results could not be merged";
      break;
    case Z.not_multiple_of:
      n = `Number must be a multiple of ${e.multipleOf}`;
      break;
    case Z.not_finite:
      n = "Number must be finite";
      break;
    default:
      (n = t.defaultError), Be.assertNever(e);
  }
  return { message: n };
};
let Db = Oi;
function BO(e) {
  Db = e;
}
function pu() {
  return Db;
}
const mu = (e) => {
    const { data: t, path: n, errorMaps: i, issueData: o } = e,
      l = [...n, ...(o.path || [])],
      u = { ...o, path: l };
    if (o.message !== void 0) return { ...o, path: l, message: o.message };
    let d = "";
    const f = i
      .filter((p) => !!p)
      .slice()
      .reverse();
    for (const p of f) d = p(u, { data: t, defaultError: d }).message;
    return { ...o, path: l, message: d };
  },
  UO = [];
function ae(e, t) {
  const n = pu(),
    i = mu({
      issueData: t,
      data: e.data,
      path: e.path,
      errorMaps: [
        e.common.contextualErrorMap,
        e.schemaErrorMap,
        n,
        n === Oi ? void 0 : Oi,
      ].filter((o) => !!o),
    });
  e.common.issues.push(i);
}
class $t {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(t, n) {
    const i = [];
    for (const o of n) {
      if (o.status === "aborted") return Te;
      o.status === "dirty" && t.dirty(), i.push(o.value);
    }
    return { status: t.value, value: i };
  }
  static async mergeObjectAsync(t, n) {
    const i = [];
    for (const o of n) {
      const l = await o.key,
        u = await o.value;
      i.push({ key: l, value: u });
    }
    return $t.mergeObjectSync(t, i);
  }
  static mergeObjectSync(t, n) {
    const i = {};
    for (const o of n) {
      const { key: l, value: u } = o;
      if (l.status === "aborted" || u.status === "aborted") return Te;
      l.status === "dirty" && t.dirty(),
        u.status === "dirty" && t.dirty(),
        l.value !== "__proto__" &&
          (typeof u.value < "u" || o.alwaysSet) &&
          (i[l.value] = u.value);
    }
    return { status: t.value, value: i };
  }
}
const Te = Object.freeze({ status: "aborted" }),
  wi = (e) => ({ status: "dirty", value: e }),
  Kt = (e) => ({ status: "valid", value: e }),
  Gf = (e) => e.status === "aborted",
  Zf = (e) => e.status === "dirty",
  Ds = (e) => e.status === "valid",
  Xo = (e) => typeof Promise < "u" && e instanceof Promise;
var xe;
(function (e) {
  (e.errToObj = (t) => (typeof t == "string" ? { message: t } : t || {})),
    (e.toString = (t) => (typeof t == "string" ? t : t?.message));
})(xe || (xe = {}));
class er {
  constructor(t, n, i, o) {
    (this._cachedPath = []),
      (this.parent = t),
      (this.data = n),
      (this._path = i),
      (this._key = o);
  }
  get path() {
    return (
      this._cachedPath.length ||
        (Array.isArray(this._key)
          ? this._cachedPath.push(...this._path, ...this._key)
          : this._cachedPath.push(...this._path, this._key)),
      this._cachedPath
    );
  }
}
const Sx = (e, t) => {
  if (Ds(t)) return { success: !0, data: t.value };
  if (!e.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error) return this._error;
      const n = new cn(e.common.issues);
      return (this._error = n), this._error;
    },
  };
};
function Re(e) {
  if (!e) return {};
  const {
    errorMap: t,
    invalid_type_error: n,
    required_error: i,
    description: o,
  } = e;
  if (t && (n || i))
    throw new Error(
      `Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`
    );
  return t
    ? { errorMap: t, description: o }
    : {
        errorMap: (u, d) => {
          const { message: f } = e;
          return u.code === "invalid_enum_value"
            ? { message: f ?? d.defaultError }
            : typeof d.data > "u"
            ? { message: f ?? i ?? d.defaultError }
            : u.code !== "invalid_type"
            ? { message: d.defaultError }
            : { message: f ?? n ?? d.defaultError };
        },
        description: o,
      };
}
class Me {
  get description() {
    return this._def.description;
  }
  _getType(t) {
    return mr(t.data);
  }
  _getOrReturnCtx(t, n) {
    return (
      n || {
        common: t.parent.common,
        data: t.data,
        parsedType: mr(t.data),
        schemaErrorMap: this._def.errorMap,
        path: t.path,
        parent: t.parent,
      }
    );
  }
  _processInputParams(t) {
    return {
      status: new $t(),
      ctx: {
        common: t.parent.common,
        data: t.data,
        parsedType: mr(t.data),
        schemaErrorMap: this._def.errorMap,
        path: t.path,
        parent: t.parent,
      },
    };
  }
  _parseSync(t) {
    const n = this._parse(t);
    if (Xo(n)) throw new Error("Synchronous parse encountered promise.");
    return n;
  }
  _parseAsync(t) {
    const n = this._parse(t);
    return Promise.resolve(n);
  }
  parse(t, n) {
    const i = this.safeParse(t, n);
    if (i.success) return i.data;
    throw i.error;
  }
  safeParse(t, n) {
    const i = {
        common: {
          issues: [],
          async: n?.async ?? !1,
          contextualErrorMap: n?.errorMap,
        },
        path: n?.path || [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: t,
        parsedType: mr(t),
      },
      o = this._parseSync({ data: t, path: i.path, parent: i });
    return Sx(i, o);
  }
  "~validate"(t) {
    const n = {
      common: { issues: [], async: !!this["~standard"].async },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: mr(t),
    };
    if (!this["~standard"].async)
      try {
        const i = this._parseSync({ data: t, path: [], parent: n });
        return Ds(i) ? { value: i.value } : { issues: n.common.issues };
      } catch (i) {
        i?.message?.toLowerCase()?.includes("encountered") &&
          (this["~standard"].async = !0),
          (n.common = { issues: [], async: !0 });
      }
    return this._parseAsync({ data: t, path: [], parent: n }).then((i) =>
      Ds(i) ? { value: i.value } : { issues: n.common.issues }
    );
  }
  async parseAsync(t, n) {
    const i = await this.safeParseAsync(t, n);
    if (i.success) return i.data;
    throw i.error;
  }
  async safeParseAsync(t, n) {
    const i = {
        common: { issues: [], contextualErrorMap: n?.errorMap, async: !0 },
        path: n?.path || [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: t,
        parsedType: mr(t),
      },
      o = this._parse({ data: t, path: i.path, parent: i }),
      l = await (Xo(o) ? o : Promise.resolve(o));
    return Sx(i, l);
  }
  refine(t, n) {
    const i = (o) =>
      typeof n == "string" || typeof n > "u"
        ? { message: n }
        : typeof n == "function"
        ? n(o)
        : n;
    return this._refinement((o, l) => {
      const u = t(o),
        d = () => l.addIssue({ code: Z.custom, ...i(o) });
      return typeof Promise < "u" && u instanceof Promise
        ? u.then((f) => (f ? !0 : (d(), !1)))
        : u
        ? !0
        : (d(), !1);
    });
  }
  refinement(t, n) {
    return this._refinement((i, o) =>
      t(i) ? !0 : (o.addIssue(typeof n == "function" ? n(i, o) : n), !1)
    );
  }
  _refinement(t) {
    return new zn({
      schema: this,
      typeName: Ee.ZodEffects,
      effect: { type: "refinement", refinement: t },
    });
  }
  superRefine(t) {
    return this._refinement(t);
  }
  constructor(t) {
    (this.spa = this.safeParseAsync),
      (this._def = t),
      (this.parse = this.parse.bind(this)),
      (this.safeParse = this.safeParse.bind(this)),
      (this.parseAsync = this.parseAsync.bind(this)),
      (this.safeParseAsync = this.safeParseAsync.bind(this)),
      (this.spa = this.spa.bind(this)),
      (this.refine = this.refine.bind(this)),
      (this.refinement = this.refinement.bind(this)),
      (this.superRefine = this.superRefine.bind(this)),
      (this.optional = this.optional.bind(this)),
      (this.nullable = this.nullable.bind(this)),
      (this.nullish = this.nullish.bind(this)),
      (this.array = this.array.bind(this)),
      (this.promise = this.promise.bind(this)),
      (this.or = this.or.bind(this)),
      (this.and = this.and.bind(this)),
      (this.transform = this.transform.bind(this)),
      (this.brand = this.brand.bind(this)),
      (this.default = this.default.bind(this)),
      (this.catch = this.catch.bind(this)),
      (this.describe = this.describe.bind(this)),
      (this.pipe = this.pipe.bind(this)),
      (this.readonly = this.readonly.bind(this)),
      (this.isNullable = this.isNullable.bind(this)),
      (this.isOptional = this.isOptional.bind(this)),
      (this["~standard"] = {
        version: 1,
        vendor: "zod",
        validate: (n) => this["~validate"](n),
      });
  }
  optional() {
    return Xn.create(this, this._def);
  }
  nullable() {
    return ss.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return Ln.create(this);
  }
  promise() {
    return ji.create(this, this._def);
  }
  or(t) {
    return ta.create([this, t], this._def);
  }
  and(t) {
    return na.create(this, t, this._def);
  }
  transform(t) {
    return new zn({
      ...Re(this._def),
      schema: this,
      typeName: Ee.ZodEffects,
      effect: { type: "transform", transform: t },
    });
  }
  default(t) {
    const n = typeof t == "function" ? t : () => t;
    return new aa({
      ...Re(this._def),
      innerType: this,
      defaultValue: n,
      typeName: Ee.ZodDefault,
    });
  }
  brand() {
    return new lp({ typeName: Ee.ZodBranded, type: this, ...Re(this._def) });
  }
  catch(t) {
    const n = typeof t == "function" ? t : () => t;
    return new la({
      ...Re(this._def),
      innerType: this,
      catchValue: n,
      typeName: Ee.ZodCatch,
    });
  }
  describe(t) {
    const n = this.constructor;
    return new n({ ...this._def, description: t });
  }
  pipe(t) {
    return xa.create(this, t);
  }
  readonly() {
    return ua.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const $O = /^c[^\s-]{8,}$/i,
  WO = /^[0-9a-z]+$/,
  HO = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
  QO =
    /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
  qO = /^[a-z0-9_-]{21}$/i,
  KO = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
  GO =
    /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
  ZO =
    /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,
  XO = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let uf;
const YO =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  JO =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  eM =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
  tM =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  nM = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  rM = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  Ob =
    "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
  sM = new RegExp(`^${Ob}$`);
function Mb(e) {
  let t = "[0-5]\\d";
  e.precision
    ? (t = `${t}\\.\\d{${e.precision}}`)
    : e.precision == null && (t = `${t}(\\.\\d+)?`);
  const n = e.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`;
}
function iM(e) {
  return new RegExp(`^${Mb(e)}$`);
}
function jb(e) {
  let t = `${Ob}T${Mb(e)}`;
  const n = [];
  return (
    n.push(e.local ? "Z?" : "Z"),
    e.offset && n.push("([+-]\\d{2}:?\\d{2})"),
    (t = `${t}(${n.join("|")})`),
    new RegExp(`^${t}$`)
  );
}
function oM(e, t) {
  return !!(
    ((t === "v4" || !t) && YO.test(e)) ||
    ((t === "v6" || !t) && eM.test(e))
  );
}
function aM(e, t) {
  if (!KO.test(e)) return !1;
  try {
    const [n] = e.split(".");
    if (!n) return !1;
    const i = n
        .replace(/-/g, "+")
        .replace(/_/g, "/")
        .padEnd(n.length + ((4 - (n.length % 4)) % 4), "="),
      o = JSON.parse(atob(i));
    return !(
      typeof o != "object" ||
      o === null ||
      ("typ" in o && o?.typ !== "JWT") ||
      !o.alg ||
      (t && o.alg !== t)
    );
  } catch {
    return !1;
  }
}
function lM(e, t) {
  return !!(
    ((t === "v4" || !t) && JO.test(e)) ||
    ((t === "v6" || !t) && tM.test(e))
  );
}
class In extends Me {
  _parse(t) {
    if (
      (this._def.coerce && (t.data = String(t.data)),
      this._getType(t) !== de.string)
    ) {
      const l = this._getOrReturnCtx(t);
      return (
        ae(l, {
          code: Z.invalid_type,
          expected: de.string,
          received: l.parsedType,
        }),
        Te
      );
    }
    const i = new $t();
    let o;
    for (const l of this._def.checks)
      if (l.kind === "min")
        t.data.length < l.value &&
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            code: Z.too_small,
            minimum: l.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: l.message,
          }),
          i.dirty());
      else if (l.kind === "max")
        t.data.length > l.value &&
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            code: Z.too_big,
            maximum: l.value,
            type: "string",
            inclusive: !0,
            exact: !1,
            message: l.message,
          }),
          i.dirty());
      else if (l.kind === "length") {
        const u = t.data.length > l.value,
          d = t.data.length < l.value;
        (u || d) &&
          ((o = this._getOrReturnCtx(t, o)),
          u
            ? ae(o, {
                code: Z.too_big,
                maximum: l.value,
                type: "string",
                inclusive: !0,
                exact: !0,
                message: l.message,
              })
            : d &&
              ae(o, {
                code: Z.too_small,
                minimum: l.value,
                type: "string",
                inclusive: !0,
                exact: !0,
                message: l.message,
              }),
          i.dirty());
      } else if (l.kind === "email")
        ZO.test(t.data) ||
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            validation: "email",
            code: Z.invalid_string,
            message: l.message,
          }),
          i.dirty());
      else if (l.kind === "emoji")
        uf || (uf = new RegExp(XO, "u")),
          uf.test(t.data) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              validation: "emoji",
              code: Z.invalid_string,
              message: l.message,
            }),
            i.dirty());
      else if (l.kind === "uuid")
        QO.test(t.data) ||
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            validation: "uuid",
            code: Z.invalid_string,
            message: l.message,
          }),
          i.dirty());
      else if (l.kind === "nanoid")
        qO.test(t.data) ||
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            validation: "nanoid",
            code: Z.invalid_string,
            message: l.message,
          }),
          i.dirty());
      else if (l.kind === "cuid")
        $O.test(t.data) ||
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            validation: "cuid",
            code: Z.invalid_string,
            message: l.message,
          }),
          i.dirty());
      else if (l.kind === "cuid2")
        WO.test(t.data) ||
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            validation: "cuid2",
            code: Z.invalid_string,
            message: l.message,
          }),
          i.dirty());
      else if (l.kind === "ulid")
        HO.test(t.data) ||
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            validation: "ulid",
            code: Z.invalid_string,
            message: l.message,
          }),
          i.dirty());
      else if (l.kind === "url")
        try {
          new URL(t.data);
        } catch {
          (o = this._getOrReturnCtx(t, o)),
            ae(o, {
              validation: "url",
              code: Z.invalid_string,
              message: l.message,
            }),
            i.dirty();
        }
      else
        l.kind === "regex"
          ? ((l.regex.lastIndex = 0),
            l.regex.test(t.data) ||
              ((o = this._getOrReturnCtx(t, o)),
              ae(o, {
                validation: "regex",
                code: Z.invalid_string,
                message: l.message,
              }),
              i.dirty()))
          : l.kind === "trim"
          ? (t.data = t.data.trim())
          : l.kind === "includes"
          ? t.data.includes(l.value, l.position) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              code: Z.invalid_string,
              validation: { includes: l.value, position: l.position },
              message: l.message,
            }),
            i.dirty())
          : l.kind === "toLowerCase"
          ? (t.data = t.data.toLowerCase())
          : l.kind === "toUpperCase"
          ? (t.data = t.data.toUpperCase())
          : l.kind === "startsWith"
          ? t.data.startsWith(l.value) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              code: Z.invalid_string,
              validation: { startsWith: l.value },
              message: l.message,
            }),
            i.dirty())
          : l.kind === "endsWith"
          ? t.data.endsWith(l.value) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              code: Z.invalid_string,
              validation: { endsWith: l.value },
              message: l.message,
            }),
            i.dirty())
          : l.kind === "datetime"
          ? jb(l).test(t.data) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              code: Z.invalid_string,
              validation: "datetime",
              message: l.message,
            }),
            i.dirty())
          : l.kind === "date"
          ? sM.test(t.data) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              code: Z.invalid_string,
              validation: "date",
              message: l.message,
            }),
            i.dirty())
          : l.kind === "time"
          ? iM(l).test(t.data) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              code: Z.invalid_string,
              validation: "time",
              message: l.message,
            }),
            i.dirty())
          : l.kind === "duration"
          ? GO.test(t.data) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              validation: "duration",
              code: Z.invalid_string,
              message: l.message,
            }),
            i.dirty())
          : l.kind === "ip"
          ? oM(t.data, l.version) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              validation: "ip",
              code: Z.invalid_string,
              message: l.message,
            }),
            i.dirty())
          : l.kind === "jwt"
          ? aM(t.data, l.alg) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              validation: "jwt",
              code: Z.invalid_string,
              message: l.message,
            }),
            i.dirty())
          : l.kind === "cidr"
          ? lM(t.data, l.version) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              validation: "cidr",
              code: Z.invalid_string,
              message: l.message,
            }),
            i.dirty())
          : l.kind === "base64"
          ? nM.test(t.data) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              validation: "base64",
              code: Z.invalid_string,
              message: l.message,
            }),
            i.dirty())
          : l.kind === "base64url"
          ? rM.test(t.data) ||
            ((o = this._getOrReturnCtx(t, o)),
            ae(o, {
              validation: "base64url",
              code: Z.invalid_string,
              message: l.message,
            }),
            i.dirty())
          : Be.assertNever(l);
    return { status: i.value, value: t.data };
  }
  _regex(t, n, i) {
    return this.refinement((o) => t.test(o), {
      validation: n,
      code: Z.invalid_string,
      ...xe.errToObj(i),
    });
  }
  _addCheck(t) {
    return new In({ ...this._def, checks: [...this._def.checks, t] });
  }
  email(t) {
    return this._addCheck({ kind: "email", ...xe.errToObj(t) });
  }
  url(t) {
    return this._addCheck({ kind: "url", ...xe.errToObj(t) });
  }
  emoji(t) {
    return this._addCheck({ kind: "emoji", ...xe.errToObj(t) });
  }
  uuid(t) {
    return this._addCheck({ kind: "uuid", ...xe.errToObj(t) });
  }
  nanoid(t) {
    return this._addCheck({ kind: "nanoid", ...xe.errToObj(t) });
  }
  cuid(t) {
    return this._addCheck({ kind: "cuid", ...xe.errToObj(t) });
  }
  cuid2(t) {
    return this._addCheck({ kind: "cuid2", ...xe.errToObj(t) });
  }
  ulid(t) {
    return this._addCheck({ kind: "ulid", ...xe.errToObj(t) });
  }
  base64(t) {
    return this._addCheck({ kind: "base64", ...xe.errToObj(t) });
  }
  base64url(t) {
    return this._addCheck({ kind: "base64url", ...xe.errToObj(t) });
  }
  jwt(t) {
    return this._addCheck({ kind: "jwt", ...xe.errToObj(t) });
  }
  ip(t) {
    return this._addCheck({ kind: "ip", ...xe.errToObj(t) });
  }
  cidr(t) {
    return this._addCheck({ kind: "cidr", ...xe.errToObj(t) });
  }
  datetime(t) {
    return typeof t == "string"
      ? this._addCheck({
          kind: "datetime",
          precision: null,
          offset: !1,
          local: !1,
          message: t,
        })
      : this._addCheck({
          kind: "datetime",
          precision: typeof t?.precision > "u" ? null : t?.precision,
          offset: t?.offset ?? !1,
          local: t?.local ?? !1,
          ...xe.errToObj(t?.message),
        });
  }
  date(t) {
    return this._addCheck({ kind: "date", message: t });
  }
  time(t) {
    return typeof t == "string"
      ? this._addCheck({ kind: "time", precision: null, message: t })
      : this._addCheck({
          kind: "time",
          precision: typeof t?.precision > "u" ? null : t?.precision,
          ...xe.errToObj(t?.message),
        });
  }
  duration(t) {
    return this._addCheck({ kind: "duration", ...xe.errToObj(t) });
  }
  regex(t, n) {
    return this._addCheck({ kind: "regex", regex: t, ...xe.errToObj(n) });
  }
  includes(t, n) {
    return this._addCheck({
      kind: "includes",
      value: t,
      position: n?.position,
      ...xe.errToObj(n?.message),
    });
  }
  startsWith(t, n) {
    return this._addCheck({ kind: "startsWith", value: t, ...xe.errToObj(n) });
  }
  endsWith(t, n) {
    return this._addCheck({ kind: "endsWith", value: t, ...xe.errToObj(n) });
  }
  min(t, n) {
    return this._addCheck({ kind: "min", value: t, ...xe.errToObj(n) });
  }
  max(t, n) {
    return this._addCheck({ kind: "max", value: t, ...xe.errToObj(n) });
  }
  length(t, n) {
    return this._addCheck({ kind: "length", value: t, ...xe.errToObj(n) });
  }
  nonempty(t) {
    return this.min(1, xe.errToObj(t));
  }
  trim() {
    return new In({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }],
    });
  }
  toLowerCase() {
    return new In({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }],
    });
  }
  toUpperCase() {
    return new In({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }],
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((t) => t.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((t) => t.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((t) => t.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((t) => t.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((t) => t.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((t) => t.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((t) => t.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((t) => t.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((t) => t.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((t) => t.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((t) => t.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((t) => t.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((t) => t.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((t) => t.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((t) => t.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((t) => t.kind === "base64url");
  }
  get minLength() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxLength() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
}
In.create = (e) =>
  new In({
    checks: [],
    typeName: Ee.ZodString,
    coerce: e?.coerce ?? !1,
    ...Re(e),
  });
function uM(e, t) {
  const n = (e.toString().split(".")[1] || "").length,
    i = (t.toString().split(".")[1] || "").length,
    o = n > i ? n : i,
    l = Number.parseInt(e.toFixed(o).replace(".", "")),
    u = Number.parseInt(t.toFixed(o).replace(".", ""));
  return (l % u) / 10 ** o;
}
class ts extends Me {
  constructor() {
    super(...arguments),
      (this.min = this.gte),
      (this.max = this.lte),
      (this.step = this.multipleOf);
  }
  _parse(t) {
    if (
      (this._def.coerce && (t.data = Number(t.data)),
      this._getType(t) !== de.number)
    ) {
      const l = this._getOrReturnCtx(t);
      return (
        ae(l, {
          code: Z.invalid_type,
          expected: de.number,
          received: l.parsedType,
        }),
        Te
      );
    }
    let i;
    const o = new $t();
    for (const l of this._def.checks)
      l.kind === "int"
        ? Be.isInteger(t.data) ||
          ((i = this._getOrReturnCtx(t, i)),
          ae(i, {
            code: Z.invalid_type,
            expected: "integer",
            received: "float",
            message: l.message,
          }),
          o.dirty())
        : l.kind === "min"
        ? (l.inclusive ? t.data < l.value : t.data <= l.value) &&
          ((i = this._getOrReturnCtx(t, i)),
          ae(i, {
            code: Z.too_small,
            minimum: l.value,
            type: "number",
            inclusive: l.inclusive,
            exact: !1,
            message: l.message,
          }),
          o.dirty())
        : l.kind === "max"
        ? (l.inclusive ? t.data > l.value : t.data >= l.value) &&
          ((i = this._getOrReturnCtx(t, i)),
          ae(i, {
            code: Z.too_big,
            maximum: l.value,
            type: "number",
            inclusive: l.inclusive,
            exact: !1,
            message: l.message,
          }),
          o.dirty())
        : l.kind === "multipleOf"
        ? uM(t.data, l.value) !== 0 &&
          ((i = this._getOrReturnCtx(t, i)),
          ae(i, {
            code: Z.not_multiple_of,
            multipleOf: l.value,
            message: l.message,
          }),
          o.dirty())
        : l.kind === "finite"
        ? Number.isFinite(t.data) ||
          ((i = this._getOrReturnCtx(t, i)),
          ae(i, { code: Z.not_finite, message: l.message }),
          o.dirty())
        : Be.assertNever(l);
    return { status: o.value, value: t.data };
  }
  gte(t, n) {
    return this.setLimit("min", t, !0, xe.toString(n));
  }
  gt(t, n) {
    return this.setLimit("min", t, !1, xe.toString(n));
  }
  lte(t, n) {
    return this.setLimit("max", t, !0, xe.toString(n));
  }
  lt(t, n) {
    return this.setLimit("max", t, !1, xe.toString(n));
  }
  setLimit(t, n, i, o) {
    return new ts({
      ...this._def,
      checks: [
        ...this._def.checks,
        { kind: t, value: n, inclusive: i, message: xe.toString(o) },
      ],
    });
  }
  _addCheck(t) {
    return new ts({ ...this._def, checks: [...this._def.checks, t] });
  }
  int(t) {
    return this._addCheck({ kind: "int", message: xe.toString(t) });
  }
  positive(t) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: xe.toString(t),
    });
  }
  negative(t) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: xe.toString(t),
    });
  }
  nonpositive(t) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: xe.toString(t),
    });
  }
  nonnegative(t) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: xe.toString(t),
    });
  }
  multipleOf(t, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: t,
      message: xe.toString(n),
    });
  }
  finite(t) {
    return this._addCheck({ kind: "finite", message: xe.toString(t) });
  }
  safe(t) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: xe.toString(t),
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: xe.toString(t),
    });
  }
  get minValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
  get isInt() {
    return !!this._def.checks.find(
      (t) =>
        t.kind === "int" || (t.kind === "multipleOf" && Be.isInteger(t.value))
    );
  }
  get isFinite() {
    let t = null,
      n = null;
    for (const i of this._def.checks) {
      if (i.kind === "finite" || i.kind === "int" || i.kind === "multipleOf")
        return !0;
      i.kind === "min"
        ? (n === null || i.value > n) && (n = i.value)
        : i.kind === "max" && (t === null || i.value < t) && (t = i.value);
    }
    return Number.isFinite(n) && Number.isFinite(t);
  }
}
ts.create = (e) =>
  new ts({
    checks: [],
    typeName: Ee.ZodNumber,
    coerce: e?.coerce || !1,
    ...Re(e),
  });
class ns extends Me {
  constructor() {
    super(...arguments), (this.min = this.gte), (this.max = this.lte);
  }
  _parse(t) {
    if (this._def.coerce)
      try {
        t.data = BigInt(t.data);
      } catch {
        return this._getInvalidInput(t);
      }
    if (this._getType(t) !== de.bigint) return this._getInvalidInput(t);
    let i;
    const o = new $t();
    for (const l of this._def.checks)
      l.kind === "min"
        ? (l.inclusive ? t.data < l.value : t.data <= l.value) &&
          ((i = this._getOrReturnCtx(t, i)),
          ae(i, {
            code: Z.too_small,
            type: "bigint",
            minimum: l.value,
            inclusive: l.inclusive,
            message: l.message,
          }),
          o.dirty())
        : l.kind === "max"
        ? (l.inclusive ? t.data > l.value : t.data >= l.value) &&
          ((i = this._getOrReturnCtx(t, i)),
          ae(i, {
            code: Z.too_big,
            type: "bigint",
            maximum: l.value,
            inclusive: l.inclusive,
            message: l.message,
          }),
          o.dirty())
        : l.kind === "multipleOf"
        ? t.data % l.value !== BigInt(0) &&
          ((i = this._getOrReturnCtx(t, i)),
          ae(i, {
            code: Z.not_multiple_of,
            multipleOf: l.value,
            message: l.message,
          }),
          o.dirty())
        : Be.assertNever(l);
    return { status: o.value, value: t.data };
  }
  _getInvalidInput(t) {
    const n = this._getOrReturnCtx(t);
    return (
      ae(n, {
        code: Z.invalid_type,
        expected: de.bigint,
        received: n.parsedType,
      }),
      Te
    );
  }
  gte(t, n) {
    return this.setLimit("min", t, !0, xe.toString(n));
  }
  gt(t, n) {
    return this.setLimit("min", t, !1, xe.toString(n));
  }
  lte(t, n) {
    return this.setLimit("max", t, !0, xe.toString(n));
  }
  lt(t, n) {
    return this.setLimit("max", t, !1, xe.toString(n));
  }
  setLimit(t, n, i, o) {
    return new ns({
      ...this._def,
      checks: [
        ...this._def.checks,
        { kind: t, value: n, inclusive: i, message: xe.toString(o) },
      ],
    });
  }
  _addCheck(t) {
    return new ns({ ...this._def, checks: [...this._def.checks, t] });
  }
  positive(t) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: xe.toString(t),
    });
  }
  negative(t) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: xe.toString(t),
    });
  }
  nonpositive(t) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: xe.toString(t),
    });
  }
  nonnegative(t) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: xe.toString(t),
    });
  }
  multipleOf(t, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: t,
      message: xe.toString(n),
    });
  }
  get minValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
}
ns.create = (e) =>
  new ns({
    checks: [],
    typeName: Ee.ZodBigInt,
    coerce: e?.coerce ?? !1,
    ...Re(e),
  });
class Yo extends Me {
  _parse(t) {
    if (
      (this._def.coerce && (t.data = !!t.data), this._getType(t) !== de.boolean)
    ) {
      const i = this._getOrReturnCtx(t);
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.boolean,
          received: i.parsedType,
        }),
        Te
      );
    }
    return Kt(t.data);
  }
}
Yo.create = (e) =>
  new Yo({ typeName: Ee.ZodBoolean, coerce: e?.coerce || !1, ...Re(e) });
class Os extends Me {
  _parse(t) {
    if (
      (this._def.coerce && (t.data = new Date(t.data)),
      this._getType(t) !== de.date)
    ) {
      const l = this._getOrReturnCtx(t);
      return (
        ae(l, {
          code: Z.invalid_type,
          expected: de.date,
          received: l.parsedType,
        }),
        Te
      );
    }
    if (Number.isNaN(t.data.getTime())) {
      const l = this._getOrReturnCtx(t);
      return ae(l, { code: Z.invalid_date }), Te;
    }
    const i = new $t();
    let o;
    for (const l of this._def.checks)
      l.kind === "min"
        ? t.data.getTime() < l.value &&
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            code: Z.too_small,
            message: l.message,
            inclusive: !0,
            exact: !1,
            minimum: l.value,
            type: "date",
          }),
          i.dirty())
        : l.kind === "max"
        ? t.data.getTime() > l.value &&
          ((o = this._getOrReturnCtx(t, o)),
          ae(o, {
            code: Z.too_big,
            message: l.message,
            inclusive: !0,
            exact: !1,
            maximum: l.value,
            type: "date",
          }),
          i.dirty())
        : Be.assertNever(l);
    return { status: i.value, value: new Date(t.data.getTime()) };
  }
  _addCheck(t) {
    return new Os({ ...this._def, checks: [...this._def.checks, t] });
  }
  min(t, n) {
    return this._addCheck({
      kind: "min",
      value: t.getTime(),
      message: xe.toString(n),
    });
  }
  max(t, n) {
    return this._addCheck({
      kind: "max",
      value: t.getTime(),
      message: xe.toString(n),
    });
  }
  get minDate() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t != null ? new Date(t) : null;
  }
  get maxDate() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t != null ? new Date(t) : null;
  }
}
Os.create = (e) =>
  new Os({
    checks: [],
    coerce: e?.coerce || !1,
    typeName: Ee.ZodDate,
    ...Re(e),
  });
class gu extends Me {
  _parse(t) {
    if (this._getType(t) !== de.symbol) {
      const i = this._getOrReturnCtx(t);
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.symbol,
          received: i.parsedType,
        }),
        Te
      );
    }
    return Kt(t.data);
  }
}
gu.create = (e) => new gu({ typeName: Ee.ZodSymbol, ...Re(e) });
class Jo extends Me {
  _parse(t) {
    if (this._getType(t) !== de.undefined) {
      const i = this._getOrReturnCtx(t);
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.undefined,
          received: i.parsedType,
        }),
        Te
      );
    }
    return Kt(t.data);
  }
}
Jo.create = (e) => new Jo({ typeName: Ee.ZodUndefined, ...Re(e) });
class ea extends Me {
  _parse(t) {
    if (this._getType(t) !== de.null) {
      const i = this._getOrReturnCtx(t);
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.null,
          received: i.parsedType,
        }),
        Te
      );
    }
    return Kt(t.data);
  }
}
ea.create = (e) => new ea({ typeName: Ee.ZodNull, ...Re(e) });
class Mi extends Me {
  constructor() {
    super(...arguments), (this._any = !0);
  }
  _parse(t) {
    return Kt(t.data);
  }
}
Mi.create = (e) => new Mi({ typeName: Ee.ZodAny, ...Re(e) });
class _s extends Me {
  constructor() {
    super(...arguments), (this._unknown = !0);
  }
  _parse(t) {
    return Kt(t.data);
  }
}
_s.create = (e) => new _s({ typeName: Ee.ZodUnknown, ...Re(e) });
class Cr extends Me {
  _parse(t) {
    const n = this._getOrReturnCtx(t);
    return (
      ae(n, {
        code: Z.invalid_type,
        expected: de.never,
        received: n.parsedType,
      }),
      Te
    );
  }
}
Cr.create = (e) => new Cr({ typeName: Ee.ZodNever, ...Re(e) });
class yu extends Me {
  _parse(t) {
    if (this._getType(t) !== de.undefined) {
      const i = this._getOrReturnCtx(t);
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.void,
          received: i.parsedType,
        }),
        Te
      );
    }
    return Kt(t.data);
  }
}
yu.create = (e) => new yu({ typeName: Ee.ZodVoid, ...Re(e) });
class Ln extends Me {
  _parse(t) {
    const { ctx: n, status: i } = this._processInputParams(t),
      o = this._def;
    if (n.parsedType !== de.array)
      return (
        ae(n, {
          code: Z.invalid_type,
          expected: de.array,
          received: n.parsedType,
        }),
        Te
      );
    if (o.exactLength !== null) {
      const u = n.data.length > o.exactLength.value,
        d = n.data.length < o.exactLength.value;
      (u || d) &&
        (ae(n, {
          code: u ? Z.too_big : Z.too_small,
          minimum: d ? o.exactLength.value : void 0,
          maximum: u ? o.exactLength.value : void 0,
          type: "array",
          inclusive: !0,
          exact: !0,
          message: o.exactLength.message,
        }),
        i.dirty());
    }
    if (
      (o.minLength !== null &&
        n.data.length < o.minLength.value &&
        (ae(n, {
          code: Z.too_small,
          minimum: o.minLength.value,
          type: "array",
          inclusive: !0,
          exact: !1,
          message: o.minLength.message,
        }),
        i.dirty()),
      o.maxLength !== null &&
        n.data.length > o.maxLength.value &&
        (ae(n, {
          code: Z.too_big,
          maximum: o.maxLength.value,
          type: "array",
          inclusive: !0,
          exact: !1,
          message: o.maxLength.message,
        }),
        i.dirty()),
      n.common.async)
    )
      return Promise.all(
        [...n.data].map((u, d) => o.type._parseAsync(new er(n, u, n.path, d)))
      ).then((u) => $t.mergeArray(i, u));
    const l = [...n.data].map((u, d) =>
      o.type._parseSync(new er(n, u, n.path, d))
    );
    return $t.mergeArray(i, l);
  }
  get element() {
    return this._def.type;
  }
  min(t, n) {
    return new Ln({
      ...this._def,
      minLength: { value: t, message: xe.toString(n) },
    });
  }
  max(t, n) {
    return new Ln({
      ...this._def,
      maxLength: { value: t, message: xe.toString(n) },
    });
  }
  length(t, n) {
    return new Ln({
      ...this._def,
      exactLength: { value: t, message: xe.toString(n) },
    });
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
Ln.create = (e, t) =>
  new Ln({
    type: e,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: Ee.ZodArray,
    ...Re(t),
  });
function pi(e) {
  if (e instanceof st) {
    const t = {};
    for (const n in e.shape) {
      const i = e.shape[n];
      t[n] = Xn.create(pi(i));
    }
    return new st({ ...e._def, shape: () => t });
  } else
    return e instanceof Ln
      ? new Ln({ ...e._def, type: pi(e.element) })
      : e instanceof Xn
      ? Xn.create(pi(e.unwrap()))
      : e instanceof ss
      ? ss.create(pi(e.unwrap()))
      : e instanceof tr
      ? tr.create(e.items.map((t) => pi(t)))
      : e;
}
class st extends Me {
  constructor() {
    super(...arguments),
      (this._cached = null),
      (this.nonstrict = this.passthrough),
      (this.augment = this.extend);
  }
  _getCached() {
    if (this._cached !== null) return this._cached;
    const t = this._def.shape(),
      n = Be.objectKeys(t);
    return (this._cached = { shape: t, keys: n }), this._cached;
  }
  _parse(t) {
    if (this._getType(t) !== de.object) {
      const p = this._getOrReturnCtx(t);
      return (
        ae(p, {
          code: Z.invalid_type,
          expected: de.object,
          received: p.parsedType,
        }),
        Te
      );
    }
    const { status: i, ctx: o } = this._processInputParams(t),
      { shape: l, keys: u } = this._getCached(),
      d = [];
    if (
      !(this._def.catchall instanceof Cr && this._def.unknownKeys === "strip")
    )
      for (const p in o.data) u.includes(p) || d.push(p);
    const f = [];
    for (const p of u) {
      const m = l[p],
        y = o.data[p];
      f.push({
        key: { status: "valid", value: p },
        value: m._parse(new er(o, y, o.path, p)),
        alwaysSet: p in o.data,
      });
    }
    if (this._def.catchall instanceof Cr) {
      const p = this._def.unknownKeys;
      if (p === "passthrough")
        for (const m of d)
          f.push({
            key: { status: "valid", value: m },
            value: { status: "valid", value: o.data[m] },
          });
      else if (p === "strict")
        d.length > 0 &&
          (ae(o, { code: Z.unrecognized_keys, keys: d }), i.dirty());
      else if (p !== "strip")
        throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const p = this._def.catchall;
      for (const m of d) {
        const y = o.data[m];
        f.push({
          key: { status: "valid", value: m },
          value: p._parse(new er(o, y, o.path, m)),
          alwaysSet: m in o.data,
        });
      }
    }
    return o.common.async
      ? Promise.resolve()
          .then(async () => {
            const p = [];
            for (const m of f) {
              const y = await m.key,
                v = await m.value;
              p.push({ key: y, value: v, alwaysSet: m.alwaysSet });
            }
            return p;
          })
          .then((p) => $t.mergeObjectSync(i, p))
      : $t.mergeObjectSync(i, f);
  }
  get shape() {
    return this._def.shape();
  }
  strict(t) {
    return (
      xe.errToObj,
      new st({
        ...this._def,
        unknownKeys: "strict",
        ...(t !== void 0
          ? {
              errorMap: (n, i) => {
                const o = this._def.errorMap?.(n, i).message ?? i.defaultError;
                return n.code === "unrecognized_keys"
                  ? { message: xe.errToObj(t).message ?? o }
                  : { message: o };
              },
            }
          : {}),
      })
    );
  }
  strip() {
    return new st({ ...this._def, unknownKeys: "strip" });
  }
  passthrough() {
    return new st({ ...this._def, unknownKeys: "passthrough" });
  }
  extend(t) {
    return new st({
      ...this._def,
      shape: () => ({ ...this._def.shape(), ...t }),
    });
  }
  merge(t) {
    return new st({
      unknownKeys: t._def.unknownKeys,
      catchall: t._def.catchall,
      shape: () => ({ ...this._def.shape(), ...t._def.shape() }),
      typeName: Ee.ZodObject,
    });
  }
  setKey(t, n) {
    return this.augment({ [t]: n });
  }
  catchall(t) {
    return new st({ ...this._def, catchall: t });
  }
  pick(t) {
    const n = {};
    for (const i of Be.objectKeys(t))
      t[i] && this.shape[i] && (n[i] = this.shape[i]);
    return new st({ ...this._def, shape: () => n });
  }
  omit(t) {
    const n = {};
    for (const i of Be.objectKeys(this.shape)) t[i] || (n[i] = this.shape[i]);
    return new st({ ...this._def, shape: () => n });
  }
  deepPartial() {
    return pi(this);
  }
  partial(t) {
    const n = {};
    for (const i of Be.objectKeys(this.shape)) {
      const o = this.shape[i];
      t && !t[i] ? (n[i] = o) : (n[i] = o.optional());
    }
    return new st({ ...this._def, shape: () => n });
  }
  required(t) {
    const n = {};
    for (const i of Be.objectKeys(this.shape))
      if (t && !t[i]) n[i] = this.shape[i];
      else {
        let l = this.shape[i];
        for (; l instanceof Xn; ) l = l._def.innerType;
        n[i] = l;
      }
    return new st({ ...this._def, shape: () => n });
  }
  keyof() {
    return Ib(Be.objectKeys(this.shape));
  }
}
st.create = (e, t) =>
  new st({
    shape: () => e,
    unknownKeys: "strip",
    catchall: Cr.create(),
    typeName: Ee.ZodObject,
    ...Re(t),
  });
st.strictCreate = (e, t) =>
  new st({
    shape: () => e,
    unknownKeys: "strict",
    catchall: Cr.create(),
    typeName: Ee.ZodObject,
    ...Re(t),
  });
st.lazycreate = (e, t) =>
  new st({
    shape: e,
    unknownKeys: "strip",
    catchall: Cr.create(),
    typeName: Ee.ZodObject,
    ...Re(t),
  });
class ta extends Me {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t),
      i = this._def.options;
    function o(l) {
      for (const d of l) if (d.result.status === "valid") return d.result;
      for (const d of l)
        if (d.result.status === "dirty")
          return n.common.issues.push(...d.ctx.common.issues), d.result;
      const u = l.map((d) => new cn(d.ctx.common.issues));
      return ae(n, { code: Z.invalid_union, unionErrors: u }), Te;
    }
    if (n.common.async)
      return Promise.all(
        i.map(async (l) => {
          const u = { ...n, common: { ...n.common, issues: [] }, parent: null };
          return {
            result: await l._parseAsync({
              data: n.data,
              path: n.path,
              parent: u,
            }),
            ctx: u,
          };
        })
      ).then(o);
    {
      let l;
      const u = [];
      for (const f of i) {
        const p = { ...n, common: { ...n.common, issues: [] }, parent: null },
          m = f._parseSync({ data: n.data, path: n.path, parent: p });
        if (m.status === "valid") return m;
        m.status === "dirty" && !l && (l = { result: m, ctx: p }),
          p.common.issues.length && u.push(p.common.issues);
      }
      if (l) return n.common.issues.push(...l.ctx.common.issues), l.result;
      const d = u.map((f) => new cn(f));
      return ae(n, { code: Z.invalid_union, unionErrors: d }), Te;
    }
  }
  get options() {
    return this._def.options;
  }
}
ta.create = (e, t) => new ta({ options: e, typeName: Ee.ZodUnion, ...Re(t) });
const pr = (e) =>
  e instanceof sa
    ? pr(e.schema)
    : e instanceof zn
    ? pr(e.innerType())
    : e instanceof ia
    ? [e.value]
    : e instanceof rs
    ? e.options
    : e instanceof oa
    ? Be.objectValues(e.enum)
    : e instanceof aa
    ? pr(e._def.innerType)
    : e instanceof Jo
    ? [void 0]
    : e instanceof ea
    ? [null]
    : e instanceof Xn
    ? [void 0, ...pr(e.unwrap())]
    : e instanceof ss
    ? [null, ...pr(e.unwrap())]
    : e instanceof lp || e instanceof ua
    ? pr(e.unwrap())
    : e instanceof la
    ? pr(e._def.innerType)
    : [];
class Hu extends Me {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    if (n.parsedType !== de.object)
      return (
        ae(n, {
          code: Z.invalid_type,
          expected: de.object,
          received: n.parsedType,
        }),
        Te
      );
    const i = this.discriminator,
      o = n.data[i],
      l = this.optionsMap.get(o);
    return l
      ? n.common.async
        ? l._parseAsync({ data: n.data, path: n.path, parent: n })
        : l._parseSync({ data: n.data, path: n.path, parent: n })
      : (ae(n, {
          code: Z.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [i],
        }),
        Te);
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  static create(t, n, i) {
    const o = new Map();
    for (const l of n) {
      const u = pr(l.shape[t]);
      if (!u.length)
        throw new Error(
          `A discriminator value for key \`${t}\` could not be extracted from all schema options`
        );
      for (const d of u) {
        if (o.has(d))
          throw new Error(
            `Discriminator property ${String(t)} has duplicate value ${String(
              d
            )}`
          );
        o.set(d, l);
      }
    }
    return new Hu({
      typeName: Ee.ZodDiscriminatedUnion,
      discriminator: t,
      options: n,
      optionsMap: o,
      ...Re(i),
    });
  }
}
function Xf(e, t) {
  const n = mr(e),
    i = mr(t);
  if (e === t) return { valid: !0, data: e };
  if (n === de.object && i === de.object) {
    const o = Be.objectKeys(t),
      l = Be.objectKeys(e).filter((d) => o.indexOf(d) !== -1),
      u = { ...e, ...t };
    for (const d of l) {
      const f = Xf(e[d], t[d]);
      if (!f.valid) return { valid: !1 };
      u[d] = f.data;
    }
    return { valid: !0, data: u };
  } else if (n === de.array && i === de.array) {
    if (e.length !== t.length) return { valid: !1 };
    const o = [];
    for (let l = 0; l < e.length; l++) {
      const u = e[l],
        d = t[l],
        f = Xf(u, d);
      if (!f.valid) return { valid: !1 };
      o.push(f.data);
    }
    return { valid: !0, data: o };
  } else
    return n === de.date && i === de.date && +e == +t
      ? { valid: !0, data: e }
      : { valid: !1 };
}
class na extends Me {
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t),
      o = (l, u) => {
        if (Gf(l) || Gf(u)) return Te;
        const d = Xf(l.value, u.value);
        return d.valid
          ? ((Zf(l) || Zf(u)) && n.dirty(), { status: n.value, value: d.data })
          : (ae(i, { code: Z.invalid_intersection_types }), Te);
      };
    return i.common.async
      ? Promise.all([
          this._def.left._parseAsync({ data: i.data, path: i.path, parent: i }),
          this._def.right._parseAsync({
            data: i.data,
            path: i.path,
            parent: i,
          }),
        ]).then(([l, u]) => o(l, u))
      : o(
          this._def.left._parseSync({ data: i.data, path: i.path, parent: i }),
          this._def.right._parseSync({ data: i.data, path: i.path, parent: i })
        );
  }
}
na.create = (e, t, n) =>
  new na({ left: e, right: t, typeName: Ee.ZodIntersection, ...Re(n) });
class tr extends Me {
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== de.array)
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.array,
          received: i.parsedType,
        }),
        Te
      );
    if (i.data.length < this._def.items.length)
      return (
        ae(i, {
          code: Z.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: "array",
        }),
        Te
      );
    !this._def.rest &&
      i.data.length > this._def.items.length &&
      (ae(i, {
        code: Z.too_big,
        maximum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array",
      }),
      n.dirty());
    const l = [...i.data]
      .map((u, d) => {
        const f = this._def.items[d] || this._def.rest;
        return f ? f._parse(new er(i, u, i.path, d)) : null;
      })
      .filter((u) => !!u);
    return i.common.async
      ? Promise.all(l).then((u) => $t.mergeArray(n, u))
      : $t.mergeArray(n, l);
  }
  get items() {
    return this._def.items;
  }
  rest(t) {
    return new tr({ ...this._def, rest: t });
  }
}
tr.create = (e, t) => {
  if (!Array.isArray(e))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new tr({ items: e, typeName: Ee.ZodTuple, rest: null, ...Re(t) });
};
class ra extends Me {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== de.object)
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.object,
          received: i.parsedType,
        }),
        Te
      );
    const o = [],
      l = this._def.keyType,
      u = this._def.valueType;
    for (const d in i.data)
      o.push({
        key: l._parse(new er(i, d, i.path, d)),
        value: u._parse(new er(i, i.data[d], i.path, d)),
        alwaysSet: d in i.data,
      });
    return i.common.async
      ? $t.mergeObjectAsync(n, o)
      : $t.mergeObjectSync(n, o);
  }
  get element() {
    return this._def.valueType;
  }
  static create(t, n, i) {
    return n instanceof Me
      ? new ra({ keyType: t, valueType: n, typeName: Ee.ZodRecord, ...Re(i) })
      : new ra({
          keyType: In.create(),
          valueType: t,
          typeName: Ee.ZodRecord,
          ...Re(n),
        });
  }
}
class vu extends Me {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== de.map)
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.map,
          received: i.parsedType,
        }),
        Te
      );
    const o = this._def.keyType,
      l = this._def.valueType,
      u = [...i.data.entries()].map(([d, f], p) => ({
        key: o._parse(new er(i, d, i.path, [p, "key"])),
        value: l._parse(new er(i, f, i.path, [p, "value"])),
      }));
    if (i.common.async) {
      const d = new Map();
      return Promise.resolve().then(async () => {
        for (const f of u) {
          const p = await f.key,
            m = await f.value;
          if (p.status === "aborted" || m.status === "aborted") return Te;
          (p.status === "dirty" || m.status === "dirty") && n.dirty(),
            d.set(p.value, m.value);
        }
        return { status: n.value, value: d };
      });
    } else {
      const d = new Map();
      for (const f of u) {
        const p = f.key,
          m = f.value;
        if (p.status === "aborted" || m.status === "aborted") return Te;
        (p.status === "dirty" || m.status === "dirty") && n.dirty(),
          d.set(p.value, m.value);
      }
      return { status: n.value, value: d };
    }
  }
}
vu.create = (e, t, n) =>
  new vu({ valueType: t, keyType: e, typeName: Ee.ZodMap, ...Re(n) });
class Ms extends Me {
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== de.set)
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.set,
          received: i.parsedType,
        }),
        Te
      );
    const o = this._def;
    o.minSize !== null &&
      i.data.size < o.minSize.value &&
      (ae(i, {
        code: Z.too_small,
        minimum: o.minSize.value,
        type: "set",
        inclusive: !0,
        exact: !1,
        message: o.minSize.message,
      }),
      n.dirty()),
      o.maxSize !== null &&
        i.data.size > o.maxSize.value &&
        (ae(i, {
          code: Z.too_big,
          maximum: o.maxSize.value,
          type: "set",
          inclusive: !0,
          exact: !1,
          message: o.maxSize.message,
        }),
        n.dirty());
    const l = this._def.valueType;
    function u(f) {
      const p = new Set();
      for (const m of f) {
        if (m.status === "aborted") return Te;
        m.status === "dirty" && n.dirty(), p.add(m.value);
      }
      return { status: n.value, value: p };
    }
    const d = [...i.data.values()].map((f, p) =>
      l._parse(new er(i, f, i.path, p))
    );
    return i.common.async ? Promise.all(d).then((f) => u(f)) : u(d);
  }
  min(t, n) {
    return new Ms({
      ...this._def,
      minSize: { value: t, message: xe.toString(n) },
    });
  }
  max(t, n) {
    return new Ms({
      ...this._def,
      maxSize: { value: t, message: xe.toString(n) },
    });
  }
  size(t, n) {
    return this.min(t, n).max(t, n);
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
Ms.create = (e, t) =>
  new Ms({
    valueType: e,
    minSize: null,
    maxSize: null,
    typeName: Ee.ZodSet,
    ...Re(t),
  });
class Pi extends Me {
  constructor() {
    super(...arguments), (this.validate = this.implement);
  }
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    if (n.parsedType !== de.function)
      return (
        ae(n, {
          code: Z.invalid_type,
          expected: de.function,
          received: n.parsedType,
        }),
        Te
      );
    function i(d, f) {
      return mu({
        data: d,
        path: n.path,
        errorMaps: [
          n.common.contextualErrorMap,
          n.schemaErrorMap,
          pu(),
          Oi,
        ].filter((p) => !!p),
        issueData: { code: Z.invalid_arguments, argumentsError: f },
      });
    }
    function o(d, f) {
      return mu({
        data: d,
        path: n.path,
        errorMaps: [
          n.common.contextualErrorMap,
          n.schemaErrorMap,
          pu(),
          Oi,
        ].filter((p) => !!p),
        issueData: { code: Z.invalid_return_type, returnTypeError: f },
      });
    }
    const l = { errorMap: n.common.contextualErrorMap },
      u = n.data;
    if (this._def.returns instanceof ji) {
      const d = this;
      return Kt(async function (...f) {
        const p = new cn([]),
          m = await d._def.args.parseAsync(f, l).catch((C) => {
            throw (p.addIssue(i(f, C)), p);
          }),
          y = await Reflect.apply(u, this, m);
        return await d._def.returns._def.type.parseAsync(y, l).catch((C) => {
          throw (p.addIssue(o(y, C)), p);
        });
      });
    } else {
      const d = this;
      return Kt(function (...f) {
        const p = d._def.args.safeParse(f, l);
        if (!p.success) throw new cn([i(f, p.error)]);
        const m = Reflect.apply(u, this, p.data),
          y = d._def.returns.safeParse(m, l);
        if (!y.success) throw new cn([o(m, y.error)]);
        return y.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...t) {
    return new Pi({ ...this._def, args: tr.create(t).rest(_s.create()) });
  }
  returns(t) {
    return new Pi({ ...this._def, returns: t });
  }
  implement(t) {
    return this.parse(t);
  }
  strictImplement(t) {
    return this.parse(t);
  }
  static create(t, n, i) {
    return new Pi({
      args: t || tr.create([]).rest(_s.create()),
      returns: n || _s.create(),
      typeName: Ee.ZodFunction,
      ...Re(i),
    });
  }
}
class sa extends Me {
  get schema() {
    return this._def.getter();
  }
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    return this._def.getter()._parse({ data: n.data, path: n.path, parent: n });
  }
}
sa.create = (e, t) => new sa({ getter: e, typeName: Ee.ZodLazy, ...Re(t) });
class ia extends Me {
  _parse(t) {
    if (t.data !== this._def.value) {
      const n = this._getOrReturnCtx(t);
      return (
        ae(n, {
          received: n.data,
          code: Z.invalid_literal,
          expected: this._def.value,
        }),
        Te
      );
    }
    return { status: "valid", value: t.data };
  }
  get value() {
    return this._def.value;
  }
}
ia.create = (e, t) => new ia({ value: e, typeName: Ee.ZodLiteral, ...Re(t) });
function Ib(e, t) {
  return new rs({ values: e, typeName: Ee.ZodEnum, ...Re(t) });
}
class rs extends Me {
  _parse(t) {
    if (typeof t.data != "string") {
      const n = this._getOrReturnCtx(t),
        i = this._def.values;
      return (
        ae(n, {
          expected: Be.joinValues(i),
          received: n.parsedType,
          code: Z.invalid_type,
        }),
        Te
      );
    }
    if (
      (this._cache || (this._cache = new Set(this._def.values)),
      !this._cache.has(t.data))
    ) {
      const n = this._getOrReturnCtx(t),
        i = this._def.values;
      return (
        ae(n, { received: n.data, code: Z.invalid_enum_value, options: i }), Te
      );
    }
    return Kt(t.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const t = {};
    for (const n of this._def.values) t[n] = n;
    return t;
  }
  get Values() {
    const t = {};
    for (const n of this._def.values) t[n] = n;
    return t;
  }
  get Enum() {
    const t = {};
    for (const n of this._def.values) t[n] = n;
    return t;
  }
  extract(t, n = this._def) {
    return rs.create(t, { ...this._def, ...n });
  }
  exclude(t, n = this._def) {
    return rs.create(
      this.options.filter((i) => !t.includes(i)),
      { ...this._def, ...n }
    );
  }
}
rs.create = Ib;
class oa extends Me {
  _parse(t) {
    const n = Be.getValidEnumValues(this._def.values),
      i = this._getOrReturnCtx(t);
    if (i.parsedType !== de.string && i.parsedType !== de.number) {
      const o = Be.objectValues(n);
      return (
        ae(i, {
          expected: Be.joinValues(o),
          received: i.parsedType,
          code: Z.invalid_type,
        }),
        Te
      );
    }
    if (
      (this._cache ||
        (this._cache = new Set(Be.getValidEnumValues(this._def.values))),
      !this._cache.has(t.data))
    ) {
      const o = Be.objectValues(n);
      return (
        ae(i, { received: i.data, code: Z.invalid_enum_value, options: o }), Te
      );
    }
    return Kt(t.data);
  }
  get enum() {
    return this._def.values;
  }
}
oa.create = (e, t) =>
  new oa({ values: e, typeName: Ee.ZodNativeEnum, ...Re(t) });
class ji extends Me {
  unwrap() {
    return this._def.type;
  }
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    if (n.parsedType !== de.promise && n.common.async === !1)
      return (
        ae(n, {
          code: Z.invalid_type,
          expected: de.promise,
          received: n.parsedType,
        }),
        Te
      );
    const i = n.parsedType === de.promise ? n.data : Promise.resolve(n.data);
    return Kt(
      i.then((o) =>
        this._def.type.parseAsync(o, {
          path: n.path,
          errorMap: n.common.contextualErrorMap,
        })
      )
    );
  }
}
ji.create = (e, t) => new ji({ type: e, typeName: Ee.ZodPromise, ...Re(t) });
class zn extends Me {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === Ee.ZodEffects
      ? this._def.schema.sourceType()
      : this._def.schema;
  }
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t),
      o = this._def.effect || null,
      l = {
        addIssue: (u) => {
          ae(i, u), u.fatal ? n.abort() : n.dirty();
        },
        get path() {
          return i.path;
        },
      };
    if (((l.addIssue = l.addIssue.bind(l)), o.type === "preprocess")) {
      const u = o.transform(i.data, l);
      if (i.common.async)
        return Promise.resolve(u).then(async (d) => {
          if (n.value === "aborted") return Te;
          const f = await this._def.schema._parseAsync({
            data: d,
            path: i.path,
            parent: i,
          });
          return f.status === "aborted"
            ? Te
            : f.status === "dirty" || n.value === "dirty"
            ? wi(f.value)
            : f;
        });
      {
        if (n.value === "aborted") return Te;
        const d = this._def.schema._parseSync({
          data: u,
          path: i.path,
          parent: i,
        });
        return d.status === "aborted"
          ? Te
          : d.status === "dirty" || n.value === "dirty"
          ? wi(d.value)
          : d;
      }
    }
    if (o.type === "refinement") {
      const u = (d) => {
        const f = o.refinement(d, l);
        if (i.common.async) return Promise.resolve(f);
        if (f instanceof Promise)
          throw new Error(
            "Async refinement encountered during synchronous parse operation. Use .parseAsync instead."
          );
        return d;
      };
      if (i.common.async === !1) {
        const d = this._def.schema._parseSync({
          data: i.data,
          path: i.path,
          parent: i,
        });
        return d.status === "aborted"
          ? Te
          : (d.status === "dirty" && n.dirty(),
            u(d.value),
            { status: n.value, value: d.value });
      } else
        return this._def.schema
          ._parseAsync({ data: i.data, path: i.path, parent: i })
          .then((d) =>
            d.status === "aborted"
              ? Te
              : (d.status === "dirty" && n.dirty(),
                u(d.value).then(() => ({ status: n.value, value: d.value })))
          );
    }
    if (o.type === "transform")
      if (i.common.async === !1) {
        const u = this._def.schema._parseSync({
          data: i.data,
          path: i.path,
          parent: i,
        });
        if (!Ds(u)) return Te;
        const d = o.transform(u.value, l);
        if (d instanceof Promise)
          throw new Error(
            "Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead."
          );
        return { status: n.value, value: d };
      } else
        return this._def.schema
          ._parseAsync({ data: i.data, path: i.path, parent: i })
          .then((u) =>
            Ds(u)
              ? Promise.resolve(o.transform(u.value, l)).then((d) => ({
                  status: n.value,
                  value: d,
                }))
              : Te
          );
    Be.assertNever(o);
  }
}
zn.create = (e, t, n) =>
  new zn({ schema: e, typeName: Ee.ZodEffects, effect: t, ...Re(n) });
zn.createWithPreprocess = (e, t, n) =>
  new zn({
    schema: t,
    effect: { type: "preprocess", transform: e },
    typeName: Ee.ZodEffects,
    ...Re(n),
  });
class Xn extends Me {
  _parse(t) {
    return this._getType(t) === de.undefined
      ? Kt(void 0)
      : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Xn.create = (e, t) =>
  new Xn({ innerType: e, typeName: Ee.ZodOptional, ...Re(t) });
class ss extends Me {
  _parse(t) {
    return this._getType(t) === de.null
      ? Kt(null)
      : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ss.create = (e, t) =>
  new ss({ innerType: e, typeName: Ee.ZodNullable, ...Re(t) });
class aa extends Me {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    let i = n.data;
    return (
      n.parsedType === de.undefined && (i = this._def.defaultValue()),
      this._def.innerType._parse({ data: i, path: n.path, parent: n })
    );
  }
  removeDefault() {
    return this._def.innerType;
  }
}
aa.create = (e, t) =>
  new aa({
    innerType: e,
    typeName: Ee.ZodDefault,
    defaultValue: typeof t.default == "function" ? t.default : () => t.default,
    ...Re(t),
  });
class la extends Me {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t),
      i = { ...n, common: { ...n.common, issues: [] } },
      o = this._def.innerType._parse({
        data: i.data,
        path: i.path,
        parent: { ...i },
      });
    return Xo(o)
      ? o.then((l) => ({
          status: "valid",
          value:
            l.status === "valid"
              ? l.value
              : this._def.catchValue({
                  get error() {
                    return new cn(i.common.issues);
                  },
                  input: i.data,
                }),
        }))
      : {
          status: "valid",
          value:
            o.status === "valid"
              ? o.value
              : this._def.catchValue({
                  get error() {
                    return new cn(i.common.issues);
                  },
                  input: i.data,
                }),
        };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
la.create = (e, t) =>
  new la({
    innerType: e,
    typeName: Ee.ZodCatch,
    catchValue: typeof t.catch == "function" ? t.catch : () => t.catch,
    ...Re(t),
  });
class xu extends Me {
  _parse(t) {
    if (this._getType(t) !== de.nan) {
      const i = this._getOrReturnCtx(t);
      return (
        ae(i, {
          code: Z.invalid_type,
          expected: de.nan,
          received: i.parsedType,
        }),
        Te
      );
    }
    return { status: "valid", value: t.data };
  }
}
xu.create = (e) => new xu({ typeName: Ee.ZodNaN, ...Re(e) });
const cM = Symbol("zod_brand");
class lp extends Me {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t),
      i = n.data;
    return this._def.type._parse({ data: i, path: n.path, parent: n });
  }
  unwrap() {
    return this._def.type;
  }
}
class xa extends Me {
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.common.async)
      return (async () => {
        const l = await this._def.in._parseAsync({
          data: i.data,
          path: i.path,
          parent: i,
        });
        return l.status === "aborted"
          ? Te
          : l.status === "dirty"
          ? (n.dirty(), wi(l.value))
          : this._def.out._parseAsync({
              data: l.value,
              path: i.path,
              parent: i,
            });
      })();
    {
      const o = this._def.in._parseSync({
        data: i.data,
        path: i.path,
        parent: i,
      });
      return o.status === "aborted"
        ? Te
        : o.status === "dirty"
        ? (n.dirty(), { status: "dirty", value: o.value })
        : this._def.out._parseSync({ data: o.value, path: i.path, parent: i });
    }
  }
  static create(t, n) {
    return new xa({ in: t, out: n, typeName: Ee.ZodPipeline });
  }
}
class ua extends Me {
  _parse(t) {
    const n = this._def.innerType._parse(t),
      i = (o) => (Ds(o) && (o.value = Object.freeze(o.value)), o);
    return Xo(n) ? n.then((o) => i(o)) : i(n);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ua.create = (e, t) =>
  new ua({ innerType: e, typeName: Ee.ZodReadonly, ...Re(t) });
function bx(e, t) {
  const n =
    typeof e == "function" ? e(t) : typeof e == "string" ? { message: e } : e;
  return typeof n == "string" ? { message: n } : n;
}
function up(e, t = {}, n) {
  return e
    ? Mi.create().superRefine((i, o) => {
        const l = e(i);
        if (l instanceof Promise)
          return l.then((u) => {
            if (!u) {
              const d = bx(t, i),
                f = d.fatal ?? n ?? !0;
              o.addIssue({ code: "custom", ...d, fatal: f });
            }
          });
        if (!l) {
          const u = bx(t, i),
            d = u.fatal ?? n ?? !0;
          o.addIssue({ code: "custom", ...u, fatal: d });
        }
      })
    : Mi.create();
}
const dM = { object: st.lazycreate };
var Ee;
(function (e) {
  (e.ZodString = "ZodString"),
    (e.ZodNumber = "ZodNumber"),
    (e.ZodNaN = "ZodNaN"),
    (e.ZodBigInt = "ZodBigInt"),
    (e.ZodBoolean = "ZodBoolean"),
    (e.ZodDate = "ZodDate"),
    (e.ZodSymbol = "ZodSymbol"),
    (e.ZodUndefined = "ZodUndefined"),
    (e.ZodNull = "ZodNull"),
    (e.ZodAny = "ZodAny"),
    (e.ZodUnknown = "ZodUnknown"),
    (e.ZodNever = "ZodNever"),
    (e.ZodVoid = "ZodVoid"),
    (e.ZodArray = "ZodArray"),
    (e.ZodObject = "ZodObject"),
    (e.ZodUnion = "ZodUnion"),
    (e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion"),
    (e.ZodIntersection = "ZodIntersection"),
    (e.ZodTuple = "ZodTuple"),
    (e.ZodRecord = "ZodRecord"),
    (e.ZodMap = "ZodMap"),
    (e.ZodSet = "ZodSet"),
    (e.ZodFunction = "ZodFunction"),
    (e.ZodLazy = "ZodLazy"),
    (e.ZodLiteral = "ZodLiteral"),
    (e.ZodEnum = "ZodEnum"),
    (e.ZodEffects = "ZodEffects"),
    (e.ZodNativeEnum = "ZodNativeEnum"),
    (e.ZodOptional = "ZodOptional"),
    (e.ZodNullable = "ZodNullable"),
    (e.ZodDefault = "ZodDefault"),
    (e.ZodCatch = "ZodCatch"),
    (e.ZodPromise = "ZodPromise"),
    (e.ZodBranded = "ZodBranded"),
    (e.ZodPipeline = "ZodPipeline"),
    (e.ZodReadonly = "ZodReadonly");
})(Ee || (Ee = {}));
const fM = (e, t = { message: `Input not instance of ${e.name}` }) =>
    up((n) => n instanceof e, t),
  cp = In.create,
  dp = ts.create,
  hM = xu.create,
  pM = ns.create,
  fp = Yo.create,
  mM = Os.create,
  gM = gu.create,
  yM = Jo.create,
  Lb = ea.create,
  wu = Mi.create,
  vM = _s.create,
  xM = Cr.create,
  wM = yu.create,
  Vb = Ln.create,
  Fb = st.create,
  SM = st.strictCreate,
  hp = ta.create,
  bM = Hu.create,
  CM = na.create,
  PM = tr.create,
  zb = ra.create,
  TM = vu.create,
  _M = Ms.create,
  kM = Pi.create,
  EM = sa.create,
  Bb = ia.create,
  AM = rs.create,
  NM = oa.create,
  RM = ji.create,
  Cx = zn.create,
  DM = Xn.create,
  OM = ss.create,
  MM = zn.createWithPreprocess,
  jM = xa.create,
  IM = () => cp().optional(),
  LM = () => dp().optional(),
  VM = () => fp().optional(),
  FM = {
    string: (e) => In.create({ ...e, coerce: !0 }),
    number: (e) => ts.create({ ...e, coerce: !0 }),
    boolean: (e) => Yo.create({ ...e, coerce: !0 }),
    bigint: (e) => ns.create({ ...e, coerce: !0 }),
    date: (e) => Os.create({ ...e, coerce: !0 }),
  },
  zM = Te,
  BM = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        BRAND: cM,
        DIRTY: wi,
        EMPTY_PATH: UO,
        INVALID: Te,
        NEVER: zM,
        OK: Kt,
        ParseStatus: $t,
        Schema: Me,
        ZodAny: Mi,
        ZodArray: Ln,
        ZodBigInt: ns,
        ZodBoolean: Yo,
        ZodBranded: lp,
        ZodCatch: la,
        ZodDate: Os,
        ZodDefault: aa,
        ZodDiscriminatedUnion: Hu,
        ZodEffects: zn,
        ZodEnum: rs,
        ZodError: cn,
        get ZodFirstPartyTypeKind() {
          return Ee;
        },
        ZodFunction: Pi,
        ZodIntersection: na,
        ZodIssueCode: Z,
        ZodLazy: sa,
        ZodLiteral: ia,
        ZodMap: vu,
        ZodNaN: xu,
        ZodNativeEnum: oa,
        ZodNever: Cr,
        ZodNull: ea,
        ZodNullable: ss,
        ZodNumber: ts,
        ZodObject: st,
        ZodOptional: Xn,
        ZodParsedType: de,
        ZodPipeline: xa,
        ZodPromise: ji,
        ZodReadonly: ua,
        ZodRecord: ra,
        ZodSchema: Me,
        ZodSet: Ms,
        ZodString: In,
        ZodSymbol: gu,
        ZodTransformer: zn,
        ZodTuple: tr,
        ZodType: Me,
        ZodUndefined: Jo,
        ZodUnion: ta,
        ZodUnknown: _s,
        ZodVoid: yu,
        addIssueToContext: ae,
        any: wu,
        array: Vb,
        bigint: pM,
        boolean: fp,
        coerce: FM,
        custom: up,
        date: mM,
        datetimeRegex: jb,
        defaultErrorMap: Oi,
        discriminatedUnion: bM,
        effect: Cx,
        enum: AM,
        function: kM,
        getErrorMap: pu,
        getParsedType: mr,
        instanceof: fM,
        intersection: CM,
        isAborted: Gf,
        isAsync: Xo,
        isDirty: Zf,
        isValid: Ds,
        late: dM,
        lazy: EM,
        literal: Bb,
        makeIssue: mu,
        map: TM,
        nan: hM,
        nativeEnum: NM,
        never: xM,
        null: Lb,
        nullable: OM,
        number: dp,
        object: Fb,
        get objectUtil() {
          return Kf;
        },
        oboolean: VM,
        onumber: LM,
        optional: DM,
        ostring: IM,
        pipeline: jM,
        preprocess: MM,
        promise: RM,
        quotelessJson: zO,
        record: zb,
        set: _M,
        setErrorMap: BO,
        strictObject: SM,
        string: cp,
        symbol: gM,
        transformer: Cx,
        tuple: PM,
        undefined: yM,
        union: hp,
        unknown: vM,
        get util() {
          return Be;
        },
        void: wM,
      },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Q = Symbol.for("drizzle:entityKind");
function Mt(e, t) {
  if (!e || typeof e != "object") return !1;
  if (e instanceof t) return !0;
  if (!Object.prototype.hasOwnProperty.call(t, Q))
    throw new Error(
      `Class "${
        t.name ?? "<unknown>"
      }" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`
    );
  let n = Object.getPrototypeOf(e).constructor;
  if (n)
    for (; n; ) {
      if (Q in n && n[Q] === t[Q]) return !0;
      n = Object.getPrototypeOf(n);
    }
  return !1;
}
class ca {
  constructor(t, n) {
    (this.table = t),
      (this.config = n),
      (this.name = n.name),
      (this.keyAsName = n.keyAsName),
      (this.notNull = n.notNull),
      (this.default = n.default),
      (this.defaultFn = n.defaultFn),
      (this.onUpdateFn = n.onUpdateFn),
      (this.hasDefault = n.hasDefault),
      (this.primary = n.primaryKey),
      (this.isUnique = n.isUnique),
      (this.uniqueName = n.uniqueName),
      (this.uniqueType = n.uniqueType),
      (this.dataType = n.dataType),
      (this.columnType = n.columnType),
      (this.generated = n.generated),
      (this.generatedIdentity = n.generatedIdentity);
  }
  static [Q] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = void 0;
  generated = void 0;
  generatedIdentity = void 0;
  config;
  mapFromDriverValue(t) {
    return t;
  }
  mapToDriverValue(t) {
    return t;
  }
  shouldDisableInsert() {
    return (
      this.config.generated !== void 0 &&
      this.config.generated.type !== "byDefault"
    );
  }
}
class UM {
  static [Q] = "ColumnBuilder";
  config;
  constructor(t, n, i) {
    this.config = {
      name: t,
      keyAsName: t === "",
      notNull: !1,
      default: void 0,
      hasDefault: !1,
      primaryKey: !1,
      isUnique: !1,
      uniqueName: void 0,
      uniqueType: void 0,
      dataType: n,
      columnType: i,
      generated: void 0,
    };
  }
  $type() {
    return this;
  }
  notNull() {
    return (this.config.notNull = !0), this;
  }
  default(t) {
    return (this.config.default = t), (this.config.hasDefault = !0), this;
  }
  $defaultFn(t) {
    return (this.config.defaultFn = t), (this.config.hasDefault = !0), this;
  }
  $default = this.$defaultFn;
  $onUpdateFn(t) {
    return (this.config.onUpdateFn = t), (this.config.hasDefault = !0), this;
  }
  $onUpdate = this.$onUpdateFn;
  primaryKey() {
    return (this.config.primaryKey = !0), (this.config.notNull = !0), this;
  }
  setName(t) {
    this.config.name === "" && (this.config.name = t);
  }
}
const Ti = Symbol.for("drizzle:Name");
class $M {
  static [Q] = "PgForeignKeyBuilder";
  reference;
  _onUpdate = "no action";
  _onDelete = "no action";
  constructor(t, n) {
    (this.reference = () => {
      const { name: i, columns: o, foreignColumns: l } = t();
      return {
        name: i,
        columns: o,
        foreignTable: l[0].table,
        foreignColumns: l,
      };
    }),
      n && ((this._onUpdate = n.onUpdate), (this._onDelete = n.onDelete));
  }
  onUpdate(t) {
    return (this._onUpdate = t === void 0 ? "no action" : t), this;
  }
  onDelete(t) {
    return (this._onDelete = t === void 0 ? "no action" : t), this;
  }
  build(t) {
    return new WM(t, this);
  }
}
class WM {
  constructor(t, n) {
    (this.table = t),
      (this.reference = n.reference),
      (this.onUpdate = n._onUpdate),
      (this.onDelete = n._onDelete);
  }
  static [Q] = "PgForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name: t, columns: n, foreignColumns: i } = this.reference(),
      o = n.map((d) => d.name),
      l = i.map((d) => d.name),
      u = [this.table[Ti], ...o, i[0].table[Ti], ...l];
    return t ?? `${u.join("_")}_fk`;
  }
}
function HM(e, ...t) {
  return e(...t);
}
function QM(e, t) {
  return `${e[Ti]}_${t.join("_")}_unique`;
}
function Px(e, t, n) {
  for (let i = t; i < e.length; i++) {
    const o = e[i];
    if (o === "\\") {
      i++;
      continue;
    }
    if (o === '"') return [e.slice(t, i).replace(/\\/g, ""), i + 1];
    if (!n && (o === "," || o === "}"))
      return [e.slice(t, i).replace(/\\/g, ""), i];
  }
  return [e.slice(t).replace(/\\/g, ""), e.length];
}
function Ub(e, t = 0) {
  const n = [];
  let i = t,
    o = !1;
  for (; i < e.length; ) {
    const l = e[i];
    if (l === ",") {
      (o || i === t) && n.push(""), (o = !0), i++;
      continue;
    }
    if (((o = !1), l === "\\")) {
      i += 2;
      continue;
    }
    if (l === '"') {
      const [f, p] = Px(e, i + 1, !0);
      n.push(f), (i = p);
      continue;
    }
    if (l === "}") return [n, i + 1];
    if (l === "{") {
      const [f, p] = Ub(e, i + 1);
      n.push(f), (i = p);
      continue;
    }
    const [u, d] = Px(e, i, !1);
    n.push(u), (i = d);
  }
  return [n, i];
}
function qM(e) {
  const [t] = Ub(e, 1);
  return t;
}
function $b(e) {
  return `{${e
    .map((t) =>
      Array.isArray(t)
        ? $b(t)
        : typeof t == "string"
        ? `"${t.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`
        : `${t}`
    )
    .join(",")}}`;
}
class $e extends UM {
  foreignKeyConfigs = [];
  static [Q] = "PgColumnBuilder";
  array(t) {
    return new GM(this.config.name, this, t);
  }
  references(t, n = {}) {
    return this.foreignKeyConfigs.push({ ref: t, actions: n }), this;
  }
  unique(t, n) {
    return (
      (this.config.isUnique = !0),
      (this.config.uniqueName = t),
      (this.config.uniqueType = n?.nulls),
      this
    );
  }
  generatedAlwaysAs(t) {
    return (
      (this.config.generated = { as: t, type: "always", mode: "stored" }), this
    );
  }
  buildForeignKeys(t, n) {
    return this.foreignKeyConfigs.map(({ ref: i, actions: o }) =>
      HM(
        (l, u) => {
          const d = new $M(() => {
            const f = l();
            return { columns: [t], foreignColumns: [f] };
          });
          return (
            u.onUpdate && d.onUpdate(u.onUpdate),
            u.onDelete && d.onDelete(u.onDelete),
            d.build(n)
          );
        },
        i,
        o
      )
    );
  }
  buildExtraConfigColumn(t) {
    return new KM(t, this.config);
  }
}
class Oe extends ca {
  constructor(t, n) {
    n.uniqueName || (n.uniqueName = QM(t, [n.name])),
      super(t, n),
      (this.table = t);
  }
  static [Q] = "PgColumn";
}
class KM extends Oe {
  static [Q] = "ExtraConfigColumn";
  getSQLType() {
    return this.getSQLType();
  }
  indexConfig = {
    order: this.config.order ?? "asc",
    nulls: this.config.nulls ?? "last",
    opClass: this.config.opClass,
  };
  defaultConfig = { order: "asc", nulls: "last", opClass: void 0 };
  asc() {
    return (this.indexConfig.order = "asc"), this;
  }
  desc() {
    return (this.indexConfig.order = "desc"), this;
  }
  nullsFirst() {
    return (this.indexConfig.nulls = "first"), this;
  }
  nullsLast() {
    return (this.indexConfig.nulls = "last"), this;
  }
  op(t) {
    return (this.indexConfig.opClass = t), this;
  }
}
class GM extends $e {
  static [Q] = "PgArrayBuilder";
  constructor(t, n, i) {
    super(t, "array", "PgArray"),
      (this.config.baseBuilder = n),
      (this.config.size = i);
  }
  build(t) {
    const n = this.config.baseBuilder.build(t);
    return new pp(t, this.config, n);
  }
}
class pp extends Oe {
  constructor(t, n, i, o) {
    super(t, n), (this.baseColumn = i), (this.range = o), (this.size = n.size);
  }
  size;
  static [Q] = "PgArray";
  getSQLType() {
    return `${this.baseColumn.getSQLType()}[${
      typeof this.size == "number" ? this.size : ""
    }]`;
  }
  mapFromDriverValue(t) {
    return (
      typeof t == "string" && (t = qM(t)),
      t.map((n) => this.baseColumn.mapFromDriverValue(n))
    );
  }
  mapToDriverValue(t, n = !1) {
    const i = t.map((o) =>
      o === null
        ? null
        : Mt(this.baseColumn, pp)
        ? this.baseColumn.mapToDriverValue(o, !0)
        : this.baseColumn.mapToDriverValue(o)
    );
    return n ? i : $b(i);
  }
}
const Tx = Symbol.for("drizzle:isPgEnum");
function ZM(e) {
  return !!e && typeof e == "function" && Tx in e && e[Tx] === !0;
}
class Wb {
  static [Q] = "Subquery";
  constructor(t, n, i, o = !1) {
    this._ = {
      brand: "Subquery",
      sql: t,
      selectedFields: n,
      alias: i,
      isWith: o,
    };
  }
}
const XM = {
    startActiveSpan(e, t) {
      return t();
    },
  },
  _i = Symbol.for("drizzle:ViewBaseConfig"),
  cf = Symbol.for("drizzle:Schema"),
  _x = Symbol.for("drizzle:Columns"),
  kx = Symbol.for("drizzle:ExtraConfigColumns"),
  df = Symbol.for("drizzle:OriginalName"),
  ff = Symbol.for("drizzle:BaseName"),
  Su = Symbol.for("drizzle:IsAlias"),
  Ex = Symbol.for("drizzle:ExtraConfigBuilder"),
  Hb = Symbol.for("drizzle:IsDrizzleTable");
class ln {
  static [Q] = "Table";
  static Symbol = {
    Name: Ti,
    Schema: cf,
    OriginalName: df,
    Columns: _x,
    ExtraConfigColumns: kx,
    BaseName: ff,
    IsAlias: Su,
    ExtraConfigBuilder: Ex,
  };
  [Ti];
  [df];
  [cf];
  [_x];
  [kx];
  [ff];
  [Su] = !1;
  [Hb] = !0;
  [Ex] = void 0;
  constructor(t, n, i) {
    (this[Ti] = this[df] = t), (this[cf] = n), (this[ff] = i);
  }
}
function Qb(e) {
  return typeof e == "object" && e !== null && Hb in e;
}
function YM(e) {
  return e != null && typeof e.getSQL == "function";
}
function JM(e) {
  const t = { sql: "", params: [] };
  for (const n of e)
    (t.sql += n.sql),
      t.params.push(...n.params),
      n.typings?.length &&
        (t.typings || (t.typings = []), t.typings.push(...n.typings));
  return t;
}
class Dn {
  static [Q] = "StringChunk";
  value;
  constructor(t) {
    this.value = Array.isArray(t) ? t : [t];
  }
  getSQL() {
    return new ct([this]);
  }
}
class ct {
  constructor(t) {
    this.queryChunks = t;
  }
  static [Q] = "SQL";
  decoder = qb;
  shouldInlineParams = !1;
  append(t) {
    return this.queryChunks.push(...t.queryChunks), this;
  }
  toQuery(t) {
    return XM.startActiveSpan("drizzle.buildSQL", (n) => {
      const i = this.buildQueryFromSourceParams(this.queryChunks, t);
      return (
        n?.setAttributes({
          "drizzle.query.text": i.sql,
          "drizzle.query.params": JSON.stringify(i.params),
        }),
        i
      );
    });
  }
  buildQueryFromSourceParams(t, n) {
    const i = Object.assign({}, n, {
        inlineParams: n.inlineParams || this.shouldInlineParams,
        paramStartIndex: n.paramStartIndex || { value: 0 },
      }),
      {
        casing: o,
        escapeName: l,
        escapeParam: u,
        prepareTyping: d,
        inlineParams: f,
        paramStartIndex: p,
      } = i;
    return JM(
      t.map((m) => {
        if (Mt(m, Dn)) return { sql: m.value.join(""), params: [] };
        if (Mt(m, Yf)) return { sql: l(m.value), params: [] };
        if (m === void 0) return { sql: "", params: [] };
        if (Array.isArray(m)) {
          const y = [new Dn("(")];
          for (const [v, C] of m.entries())
            y.push(C), v < m.length - 1 && y.push(new Dn(", "));
          return y.push(new Dn(")")), this.buildQueryFromSourceParams(y, i);
        }
        if (Mt(m, ct))
          return this.buildQueryFromSourceParams(m.queryChunks, {
            ...i,
            inlineParams: f || m.shouldInlineParams,
          });
        if (Mt(m, ln)) {
          const y = m[ln.Symbol.Schema],
            v = m[ln.Symbol.Name];
          return {
            sql: y === void 0 || m[Su] ? l(v) : l(y) + "." + l(v),
            params: [],
          };
        }
        if (Mt(m, ca)) {
          const y = o.getColumnCasing(m);
          if (n.invokeSource === "indexes") return { sql: l(y), params: [] };
          const v = m.table[ln.Symbol.Schema];
          return {
            sql:
              m.table[Su] || v === void 0
                ? l(m.table[ln.Symbol.Name]) + "." + l(y)
                : l(v) + "." + l(m.table[ln.Symbol.Name]) + "." + l(y),
            params: [],
          };
        }
        if (Mt(m, ej)) {
          const y = m[_i].schema,
            v = m[_i].name;
          return {
            sql: y === void 0 || m[_i].isAlias ? l(v) : l(y) + "." + l(v),
            params: [],
          };
        }
        if (Mt(m, Gb)) {
          if (Mt(m.value, Jf))
            return { sql: u(p.value++, m), params: [m], typings: ["none"] };
          const y =
            m.value === null ? null : m.encoder.mapToDriverValue(m.value);
          if (Mt(y, ct)) return this.buildQueryFromSourceParams([y], i);
          if (f) return { sql: this.mapInlineParam(y, i), params: [] };
          let v = ["none"];
          return (
            d && (v = [d(m.encoder)]),
            { sql: u(p.value++, y), params: [y], typings: v }
          );
        }
        return Mt(m, Jf)
          ? { sql: u(p.value++, m), params: [m], typings: ["none"] }
          : Mt(m, ct.Aliased) && m.fieldAlias !== void 0
          ? { sql: l(m.fieldAlias), params: [] }
          : Mt(m, Wb)
          ? m._.isWith
            ? { sql: l(m._.alias), params: [] }
            : this.buildQueryFromSourceParams(
                [new Dn("("), m._.sql, new Dn(") "), new Yf(m._.alias)],
                i
              )
          : ZM(m)
          ? m.schema
            ? { sql: l(m.schema) + "." + l(m.enumName), params: [] }
            : { sql: l(m.enumName), params: [] }
          : YM(m)
          ? m.shouldOmitSQLParens?.()
            ? this.buildQueryFromSourceParams([m.getSQL()], i)
            : this.buildQueryFromSourceParams(
                [new Dn("("), m.getSQL(), new Dn(")")],
                i
              )
          : f
          ? { sql: this.mapInlineParam(m, i), params: [] }
          : { sql: u(p.value++, m), params: [m], typings: ["none"] };
      })
    );
  }
  mapInlineParam(t, { escapeString: n }) {
    if (t === null) return "null";
    if (typeof t == "number" || typeof t == "boolean") return t.toString();
    if (typeof t == "string") return n(t);
    if (typeof t == "object") {
      const i = t.toString();
      return n(i === "[object Object]" ? JSON.stringify(t) : i);
    }
    throw new Error("Unexpected param value: " + t);
  }
  getSQL() {
    return this;
  }
  as(t) {
    return t === void 0 ? this : new ct.Aliased(this, t);
  }
  mapWith(t) {
    return (
      (this.decoder = typeof t == "function" ? { mapFromDriverValue: t } : t),
      this
    );
  }
  inlineParams() {
    return (this.shouldInlineParams = !0), this;
  }
  if(t) {
    return t ? this : void 0;
  }
}
class Yf {
  constructor(t) {
    this.value = t;
  }
  static [Q] = "Name";
  brand;
  getSQL() {
    return new ct([this]);
  }
}
const qb = { mapFromDriverValue: (e) => e },
  Kb = { mapToDriverValue: (e) => e };
({ ...qb, ...Kb });
class Gb {
  constructor(t, n = Kb) {
    (this.value = t), (this.encoder = n);
  }
  static [Q] = "Param";
  brand;
  getSQL() {
    return new ct([this]);
  }
}
function Pr(e, ...t) {
  const n = [];
  (t.length > 0 || (e.length > 0 && e[0] !== "")) && n.push(new Dn(e[0]));
  for (const [i, o] of t.entries()) n.push(o, new Dn(e[i + 1]));
  return new ct(n);
}
((e) => {
  function t() {
    return new ct([]);
  }
  e.empty = t;
  function n(f) {
    return new ct(f);
  }
  e.fromList = n;
  function i(f) {
    return new ct([new Dn(f)]);
  }
  e.raw = i;
  function o(f, p) {
    const m = [];
    for (const [y, v] of f.entries())
      y > 0 && p !== void 0 && m.push(p), m.push(v);
    return new ct(m);
  }
  e.join = o;
  function l(f) {
    return new Yf(f);
  }
  e.identifier = l;
  function u(f) {
    return new Jf(f);
  }
  e.placeholder = u;
  function d(f, p) {
    return new Gb(f, p);
  }
  e.param = d;
})(Pr || (Pr = {}));
((e) => {
  class t {
    constructor(i, o) {
      (this.sql = i), (this.fieldAlias = o);
    }
    static [Q] = "SQL.Aliased";
    isSelectionField = !1;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new t(this.sql, this.fieldAlias);
    }
  }
  e.Aliased = t;
})(ct || (ct = {}));
class Jf {
  constructor(t) {
    this.name = t;
  }
  static [Q] = "Placeholder";
  getSQL() {
    return new ct([this]);
  }
}
const Zb = Symbol.for("drizzle:IsDrizzleView");
class ej {
  static [Q] = "View";
  [_i];
  [Zb] = !0;
  constructor({ name: t, schema: n, selectedFields: i, query: o }) {
    this[_i] = {
      name: t,
      originalName: t,
      schema: n,
      selectedFields: i,
      query: o,
      isExisting: !o,
      isAlias: !1,
    };
  }
  getSQL() {
    return new ct([this]);
  }
}
function tj(e) {
  return typeof e == "object" && e !== null && Zb in e;
}
ca.prototype.getSQL = function () {
  return new ct([this]);
};
ln.prototype.getSQL = function () {
  return new ct([this]);
};
Wb.prototype.getSQL = function () {
  return new ct([this]);
};
function nj(e) {
  return e[ln.Symbol.Columns];
}
function rj(e) {
  return e[_i].selectedFields;
}
function Nt(e, t) {
  return {
    name: typeof e == "string" && e.length > 0 ? e : "",
    config: typeof e == "object" ? e : t,
  };
}
class Qu extends $e {
  static [Q] = "PgIntColumnBaseBuilder";
  generatedAlwaysAsIdentity(t) {
    if (t) {
      const { name: n, ...i } = t;
      this.config.generatedIdentity = {
        type: "always",
        sequenceName: n,
        sequenceOptions: i,
      };
    } else this.config.generatedIdentity = { type: "always" };
    return (this.config.hasDefault = !0), (this.config.notNull = !0), this;
  }
  generatedByDefaultAsIdentity(t) {
    if (t) {
      const { name: n, ...i } = t;
      this.config.generatedIdentity = {
        type: "byDefault",
        sequenceName: n,
        sequenceOptions: i,
      };
    } else this.config.generatedIdentity = { type: "byDefault" };
    return (this.config.hasDefault = !0), (this.config.notNull = !0), this;
  }
}
class sj extends Qu {
  static [Q] = "PgBigInt53Builder";
  constructor(t) {
    super(t, "number", "PgBigInt53");
  }
  build(t) {
    return new ij(t, this.config);
  }
}
class ij extends Oe {
  static [Q] = "PgBigInt53";
  getSQLType() {
    return "bigint";
  }
  mapFromDriverValue(t) {
    return typeof t == "number" ? t : Number(t);
  }
}
class oj extends Qu {
  static [Q] = "PgBigInt64Builder";
  constructor(t) {
    super(t, "bigint", "PgBigInt64");
  }
  build(t) {
    return new aj(t, this.config);
  }
}
class aj extends Oe {
  static [Q] = "PgBigInt64";
  getSQLType() {
    return "bigint";
  }
  mapFromDriverValue(t) {
    return BigInt(t);
  }
}
function lj(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return i.mode === "number" ? new sj(n) : new oj(n);
}
class uj extends $e {
  static [Q] = "PgBigSerial53Builder";
  constructor(t) {
    super(t, "number", "PgBigSerial53"),
      (this.config.hasDefault = !0),
      (this.config.notNull = !0);
  }
  build(t) {
    return new cj(t, this.config);
  }
}
class cj extends Oe {
  static [Q] = "PgBigSerial53";
  getSQLType() {
    return "bigserial";
  }
  mapFromDriverValue(t) {
    return typeof t == "number" ? t : Number(t);
  }
}
class dj extends $e {
  static [Q] = "PgBigSerial64Builder";
  constructor(t) {
    super(t, "bigint", "PgBigSerial64"), (this.config.hasDefault = !0);
  }
  build(t) {
    return new fj(t, this.config);
  }
}
class fj extends Oe {
  static [Q] = "PgBigSerial64";
  getSQLType() {
    return "bigserial";
  }
  mapFromDriverValue(t) {
    return BigInt(t);
  }
}
function hj(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return i.mode === "number" ? new uj(n) : new dj(n);
}
class pj extends $e {
  static [Q] = "PgBooleanBuilder";
  constructor(t) {
    super(t, "boolean", "PgBoolean");
  }
  build(t) {
    return new mj(t, this.config);
  }
}
class mj extends Oe {
  static [Q] = "PgBoolean";
  getSQLType() {
    return "boolean";
  }
}
function gj(e) {
  return new pj(e ?? "");
}
class yj extends $e {
  static [Q] = "PgCharBuilder";
  constructor(t, n) {
    super(t, "string", "PgChar"),
      (this.config.length = n.length),
      (this.config.enumValues = n.enum);
  }
  build(t) {
    return new vj(t, this.config);
  }
}
class vj extends Oe {
  static [Q] = "PgChar";
  length = this.config.length;
  enumValues = this.config.enumValues;
  getSQLType() {
    return this.length === void 0 ? "char" : `char(${this.length})`;
  }
}
function xj(e, t = {}) {
  const { name: n, config: i } = Nt(e, t);
  return new yj(n, i);
}
class wj extends $e {
  static [Q] = "PgCidrBuilder";
  constructor(t) {
    super(t, "string", "PgCidr");
  }
  build(t) {
    return new Sj(t, this.config);
  }
}
class Sj extends Oe {
  static [Q] = "PgCidr";
  getSQLType() {
    return "cidr";
  }
}
function bj(e) {
  return new wj(e ?? "");
}
class Cj extends $e {
  static [Q] = "PgCustomColumnBuilder";
  constructor(t, n, i) {
    super(t, "custom", "PgCustomColumn"),
      (this.config.fieldConfig = n),
      (this.config.customTypeParams = i);
  }
  build(t) {
    return new Pj(t, this.config);
  }
}
class Pj extends Oe {
  static [Q] = "PgCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(t, n) {
    super(t, n),
      (this.sqlName = n.customTypeParams.dataType(n.fieldConfig)),
      (this.mapTo = n.customTypeParams.toDriver),
      (this.mapFrom = n.customTypeParams.fromDriver);
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(t) {
    return typeof this.mapFrom == "function" ? this.mapFrom(t) : t;
  }
  mapToDriverValue(t) {
    return typeof this.mapTo == "function" ? this.mapTo(t) : t;
  }
}
function Tj(e) {
  return (t, n) => {
    const { name: i, config: o } = Nt(t, n);
    return new Cj(i, o, e);
  };
}
class wa extends $e {
  static [Q] = "PgDateColumnBaseBuilder";
  defaultNow() {
    return this.default(Pr`now()`);
  }
}
class _j extends wa {
  static [Q] = "PgDateBuilder";
  constructor(t) {
    super(t, "date", "PgDate");
  }
  build(t) {
    return new kj(t, this.config);
  }
}
class kj extends Oe {
  static [Q] = "PgDate";
  getSQLType() {
    return "date";
  }
  mapFromDriverValue(t) {
    return new Date(t);
  }
  mapToDriverValue(t) {
    return t.toISOString();
  }
}
class Ej extends wa {
  static [Q] = "PgDateStringBuilder";
  constructor(t) {
    super(t, "string", "PgDateString");
  }
  build(t) {
    return new Aj(t, this.config);
  }
}
class Aj extends Oe {
  static [Q] = "PgDateString";
  getSQLType() {
    return "date";
  }
}
function mp(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return i?.mode === "date" ? new _j(n) : new Ej(n);
}
class Nj extends $e {
  static [Q] = "PgDoublePrecisionBuilder";
  constructor(t) {
    super(t, "number", "PgDoublePrecision");
  }
  build(t) {
    return new Rj(t, this.config);
  }
}
class Rj extends Oe {
  static [Q] = "PgDoublePrecision";
  getSQLType() {
    return "double precision";
  }
  mapFromDriverValue(t) {
    return typeof t == "string" ? Number.parseFloat(t) : t;
  }
}
function Dj(e) {
  return new Nj(e ?? "");
}
class Oj extends $e {
  static [Q] = "PgInetBuilder";
  constructor(t) {
    super(t, "string", "PgInet");
  }
  build(t) {
    return new Mj(t, this.config);
  }
}
class Mj extends Oe {
  static [Q] = "PgInet";
  getSQLType() {
    return "inet";
  }
}
function jj(e) {
  return new Oj(e ?? "");
}
class Ij extends Qu {
  static [Q] = "PgIntegerBuilder";
  constructor(t) {
    super(t, "number", "PgInteger");
  }
  build(t) {
    return new Lj(t, this.config);
  }
}
class Lj extends Oe {
  static [Q] = "PgInteger";
  getSQLType() {
    return "integer";
  }
  mapFromDriverValue(t) {
    return typeof t == "string" ? Number.parseInt(t) : t;
  }
}
function gp(e) {
  return new Ij(e ?? "");
}
class Vj extends $e {
  static [Q] = "PgIntervalBuilder";
  constructor(t, n) {
    super(t, "string", "PgInterval"), (this.config.intervalConfig = n);
  }
  build(t) {
    return new Fj(t, this.config);
  }
}
class Fj extends Oe {
  static [Q] = "PgInterval";
  fields = this.config.intervalConfig.fields;
  precision = this.config.intervalConfig.precision;
  getSQLType() {
    const t = this.fields ? ` ${this.fields}` : "",
      n = this.precision ? `(${this.precision})` : "";
    return `interval${t}${n}`;
  }
}
function zj(e, t = {}) {
  const { name: n, config: i } = Nt(e, t);
  return new Vj(n, i);
}
class Bj extends $e {
  static [Q] = "PgJsonBuilder";
  constructor(t) {
    super(t, "json", "PgJson");
  }
  build(t) {
    return new Uj(t, this.config);
  }
}
class Uj extends Oe {
  static [Q] = "PgJson";
  constructor(t, n) {
    super(t, n);
  }
  getSQLType() {
    return "json";
  }
  mapToDriverValue(t) {
    return JSON.stringify(t);
  }
  mapFromDriverValue(t) {
    if (typeof t == "string")
      try {
        return JSON.parse(t);
      } catch {
        return t;
      }
    return t;
  }
}
function $j(e) {
  return new Bj(e ?? "");
}
class Wj extends $e {
  static [Q] = "PgJsonbBuilder";
  constructor(t) {
    super(t, "json", "PgJsonb");
  }
  build(t) {
    return new Hj(t, this.config);
  }
}
class Hj extends Oe {
  static [Q] = "PgJsonb";
  constructor(t, n) {
    super(t, n);
  }
  getSQLType() {
    return "jsonb";
  }
  mapToDriverValue(t) {
    return JSON.stringify(t);
  }
  mapFromDriverValue(t) {
    if (typeof t == "string")
      try {
        return JSON.parse(t);
      } catch {
        return t;
      }
    return t;
  }
}
function Qj(e) {
  return new Wj(e ?? "");
}
class qj extends $e {
  static [Q] = "PgLineBuilder";
  constructor(t) {
    super(t, "array", "PgLine");
  }
  build(t) {
    return new Kj(t, this.config);
  }
}
class Kj extends Oe {
  static [Q] = "PgLine";
  getSQLType() {
    return "line";
  }
  mapFromDriverValue(t) {
    const [n, i, o] = t.slice(1, -1).split(",");
    return [Number.parseFloat(n), Number.parseFloat(i), Number.parseFloat(o)];
  }
  mapToDriverValue(t) {
    return `{${t[0]},${t[1]},${t[2]}}`;
  }
}
class Gj extends $e {
  static [Q] = "PgLineABCBuilder";
  constructor(t) {
    super(t, "json", "PgLineABC");
  }
  build(t) {
    return new Zj(t, this.config);
  }
}
class Zj extends Oe {
  static [Q] = "PgLineABC";
  getSQLType() {
    return "line";
  }
  mapFromDriverValue(t) {
    const [n, i, o] = t.slice(1, -1).split(",");
    return {
      a: Number.parseFloat(n),
      b: Number.parseFloat(i),
      c: Number.parseFloat(o),
    };
  }
  mapToDriverValue(t) {
    return `{${t.a},${t.b},${t.c}}`;
  }
}
function Xj(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return !i?.mode || i.mode === "tuple" ? new qj(n) : new Gj(n);
}
class Yj extends $e {
  static [Q] = "PgMacaddrBuilder";
  constructor(t) {
    super(t, "string", "PgMacaddr");
  }
  build(t) {
    return new Jj(t, this.config);
  }
}
class Jj extends Oe {
  static [Q] = "PgMacaddr";
  getSQLType() {
    return "macaddr";
  }
}
function e2(e) {
  return new Yj(e ?? "");
}
class t2 extends $e {
  static [Q] = "PgMacaddr8Builder";
  constructor(t) {
    super(t, "string", "PgMacaddr8");
  }
  build(t) {
    return new n2(t, this.config);
  }
}
class n2 extends Oe {
  static [Q] = "PgMacaddr8";
  getSQLType() {
    return "macaddr8";
  }
}
function r2(e) {
  return new t2(e ?? "");
}
class s2 extends $e {
  static [Q] = "PgNumericBuilder";
  constructor(t, n, i) {
    super(t, "string", "PgNumeric"),
      (this.config.precision = n),
      (this.config.scale = i);
  }
  build(t) {
    return new i2(t, this.config);
  }
}
class i2 extends Oe {
  static [Q] = "PgNumeric";
  precision;
  scale;
  constructor(t, n) {
    super(t, n), (this.precision = n.precision), (this.scale = n.scale);
  }
  getSQLType() {
    return this.precision !== void 0 && this.scale !== void 0
      ? `numeric(${this.precision}, ${this.scale})`
      : this.precision === void 0
      ? "numeric"
      : `numeric(${this.precision})`;
  }
}
function o2(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return new s2(n, i?.precision, i?.scale);
}
class a2 extends $e {
  static [Q] = "PgPointTupleBuilder";
  constructor(t) {
    super(t, "array", "PgPointTuple");
  }
  build(t) {
    return new l2(t, this.config);
  }
}
class l2 extends Oe {
  static [Q] = "PgPointTuple";
  getSQLType() {
    return "point";
  }
  mapFromDriverValue(t) {
    if (typeof t == "string") {
      const [n, i] = t.slice(1, -1).split(",");
      return [Number.parseFloat(n), Number.parseFloat(i)];
    }
    return [t.x, t.y];
  }
  mapToDriverValue(t) {
    return `(${t[0]},${t[1]})`;
  }
}
class u2 extends $e {
  static [Q] = "PgPointObjectBuilder";
  constructor(t) {
    super(t, "json", "PgPointObject");
  }
  build(t) {
    return new c2(t, this.config);
  }
}
class c2 extends Oe {
  static [Q] = "PgPointObject";
  getSQLType() {
    return "point";
  }
  mapFromDriverValue(t) {
    if (typeof t == "string") {
      const [n, i] = t.slice(1, -1).split(",");
      return { x: Number.parseFloat(n), y: Number.parseFloat(i) };
    }
    return t;
  }
  mapToDriverValue(t) {
    return `(${t.x},${t.y})`;
  }
}
function d2(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return !i?.mode || i.mode === "tuple" ? new a2(n) : new u2(n);
}
function f2(e) {
  const t = [];
  for (let n = 0; n < e.length; n += 2)
    t.push(Number.parseInt(e.slice(n, n + 2), 16));
  return new Uint8Array(t);
}
function Ax(e, t) {
  const n = new ArrayBuffer(8),
    i = new DataView(n);
  for (let o = 0; o < 8; o++) i.setUint8(o, e[t + o]);
  return i.getFloat64(0, !0);
}
function Xb(e) {
  const t = f2(e);
  let n = 0;
  const i = t[n];
  n += 1;
  const o = new DataView(t.buffer),
    l = o.getUint32(n, i === 1);
  if (
    ((n += 4),
    l & 536870912 && (o.getUint32(n, i === 1), (n += 4)),
    (l & 65535) === 1)
  ) {
    const u = Ax(t, n);
    n += 8;
    const d = Ax(t, n);
    return (n += 8), [u, d];
  }
  throw new Error("Unsupported geometry type");
}
class h2 extends $e {
  static [Q] = "PgGeometryBuilder";
  constructor(t) {
    super(t, "array", "PgGeometry");
  }
  build(t) {
    return new p2(t, this.config);
  }
}
class p2 extends Oe {
  static [Q] = "PgGeometry";
  getSQLType() {
    return "geometry(point)";
  }
  mapFromDriverValue(t) {
    return Xb(t);
  }
  mapToDriverValue(t) {
    return `point(${t[0]} ${t[1]})`;
  }
}
class m2 extends $e {
  static [Q] = "PgGeometryObjectBuilder";
  constructor(t) {
    super(t, "json", "PgGeometryObject");
  }
  build(t) {
    return new g2(t, this.config);
  }
}
class g2 extends Oe {
  static [Q] = "PgGeometryObject";
  getSQLType() {
    return "geometry(point)";
  }
  mapFromDriverValue(t) {
    const n = Xb(t);
    return { x: n[0], y: n[1] };
  }
  mapToDriverValue(t) {
    return `point(${t.x} ${t.y})`;
  }
}
function y2(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return !i?.mode || i.mode === "tuple" ? new h2(n) : new m2(n);
}
class v2 extends $e {
  static [Q] = "PgRealBuilder";
  constructor(t, n) {
    super(t, "number", "PgReal"), (this.config.length = n);
  }
  build(t) {
    return new x2(t, this.config);
  }
}
class x2 extends Oe {
  static [Q] = "PgReal";
  constructor(t, n) {
    super(t, n);
  }
  getSQLType() {
    return "real";
  }
  mapFromDriverValue = (t) => (typeof t == "string" ? Number.parseFloat(t) : t);
}
function w2(e) {
  return new v2(e ?? "");
}
class S2 extends $e {
  static [Q] = "PgSerialBuilder";
  constructor(t) {
    super(t, "number", "PgSerial"),
      (this.config.hasDefault = !0),
      (this.config.notNull = !0);
  }
  build(t) {
    return new b2(t, this.config);
  }
}
class b2 extends Oe {
  static [Q] = "PgSerial";
  getSQLType() {
    return "serial";
  }
}
function C2(e) {
  return new S2(e ?? "");
}
class P2 extends Qu {
  static [Q] = "PgSmallIntBuilder";
  constructor(t) {
    super(t, "number", "PgSmallInt");
  }
  build(t) {
    return new T2(t, this.config);
  }
}
class T2 extends Oe {
  static [Q] = "PgSmallInt";
  getSQLType() {
    return "smallint";
  }
  mapFromDriverValue = (t) => (typeof t == "string" ? Number(t) : t);
}
function _2(e) {
  return new P2(e ?? "");
}
class k2 extends $e {
  static [Q] = "PgSmallSerialBuilder";
  constructor(t) {
    super(t, "number", "PgSmallSerial"),
      (this.config.hasDefault = !0),
      (this.config.notNull = !0);
  }
  build(t) {
    return new E2(t, this.config);
  }
}
class E2 extends Oe {
  static [Q] = "PgSmallSerial";
  getSQLType() {
    return "smallserial";
  }
}
function A2(e) {
  return new k2(e ?? "");
}
class N2 extends $e {
  static [Q] = "PgTextBuilder";
  constructor(t, n) {
    super(t, "string", "PgText"), (this.config.enumValues = n.enum);
  }
  build(t) {
    return new R2(t, this.config);
  }
}
class R2 extends Oe {
  static [Q] = "PgText";
  enumValues = this.config.enumValues;
  getSQLType() {
    return "text";
  }
}
function Ii(e, t = {}) {
  const { name: n, config: i } = Nt(e, t);
  return new N2(n, i);
}
class D2 extends wa {
  constructor(t, n, i) {
    super(t, "string", "PgTime"),
      (this.withTimezone = n),
      (this.precision = i),
      (this.config.withTimezone = n),
      (this.config.precision = i);
  }
  static [Q] = "PgTimeBuilder";
  build(t) {
    return new O2(t, this.config);
  }
}
class O2 extends Oe {
  static [Q] = "PgTime";
  withTimezone;
  precision;
  constructor(t, n) {
    super(t, n),
      (this.withTimezone = n.withTimezone),
      (this.precision = n.precision);
  }
  getSQLType() {
    return `time${this.precision === void 0 ? "" : `(${this.precision})`}${
      this.withTimezone ? " with time zone" : ""
    }`;
  }
}
function M2(e, t = {}) {
  const { name: n, config: i } = Nt(e, t);
  return new D2(n, i.withTimezone ?? !1, i.precision);
}
class j2 extends wa {
  static [Q] = "PgTimestampBuilder";
  constructor(t, n, i) {
    super(t, "date", "PgTimestamp"),
      (this.config.withTimezone = n),
      (this.config.precision = i);
  }
  build(t) {
    return new I2(t, this.config);
  }
}
class I2 extends Oe {
  static [Q] = "PgTimestamp";
  withTimezone;
  precision;
  constructor(t, n) {
    super(t, n),
      (this.withTimezone = n.withTimezone),
      (this.precision = n.precision);
  }
  getSQLType() {
    return `timestamp${
      this.precision === void 0 ? "" : ` (${this.precision})`
    }${this.withTimezone ? " with time zone" : ""}`;
  }
  mapFromDriverValue = (t) => new Date(this.withTimezone ? t : t + "+0000");
  mapToDriverValue = (t) => t.toISOString();
}
class L2 extends wa {
  static [Q] = "PgTimestampStringBuilder";
  constructor(t, n, i) {
    super(t, "string", "PgTimestampString"),
      (this.config.withTimezone = n),
      (this.config.precision = i);
  }
  build(t) {
    return new V2(t, this.config);
  }
}
class V2 extends Oe {
  static [Q] = "PgTimestampString";
  withTimezone;
  precision;
  constructor(t, n) {
    super(t, n),
      (this.withTimezone = n.withTimezone),
      (this.precision = n.precision);
  }
  getSQLType() {
    return `timestamp${this.precision === void 0 ? "" : `(${this.precision})`}${
      this.withTimezone ? " with time zone" : ""
    }`;
  }
}
function yp(e, t = {}) {
  const { name: n, config: i } = Nt(e, t);
  return i?.mode === "string"
    ? new L2(n, i.withTimezone ?? !1, i.precision)
    : new j2(n, i?.withTimezone ?? !1, i?.precision);
}
class F2 extends $e {
  static [Q] = "PgUUIDBuilder";
  constructor(t) {
    super(t, "string", "PgUUID");
  }
  defaultRandom() {
    return this.default(Pr`gen_random_uuid()`);
  }
  build(t) {
    return new z2(t, this.config);
  }
}
class z2 extends Oe {
  static [Q] = "PgUUID";
  getSQLType() {
    return "uuid";
  }
}
function B2(e) {
  return new F2(e ?? "");
}
class U2 extends $e {
  static [Q] = "PgVarcharBuilder";
  constructor(t, n) {
    super(t, "string", "PgVarchar"),
      (this.config.length = n.length),
      (this.config.enumValues = n.enum);
  }
  build(t) {
    return new $2(t, this.config);
  }
}
class $2 extends Oe {
  static [Q] = "PgVarchar";
  length = this.config.length;
  enumValues = this.config.enumValues;
  getSQLType() {
    return this.length === void 0 ? "varchar" : `varchar(${this.length})`;
  }
}
function Ui(e, t = {}) {
  const { name: n, config: i } = Nt(e, t);
  return new U2(n, i);
}
class W2 extends $e {
  static [Q] = "PgBinaryVectorBuilder";
  constructor(t, n) {
    super(t, "string", "PgBinaryVector"),
      (this.config.dimensions = n.dimensions);
  }
  build(t) {
    return new H2(t, this.config);
  }
}
class H2 extends Oe {
  static [Q] = "PgBinaryVector";
  dimensions = this.config.dimensions;
  getSQLType() {
    return `bit(${this.dimensions})`;
  }
}
function Q2(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return new W2(n, i);
}
class q2 extends $e {
  static [Q] = "PgHalfVectorBuilder";
  constructor(t, n) {
    super(t, "array", "PgHalfVector"), (this.config.dimensions = n.dimensions);
  }
  build(t) {
    return new K2(t, this.config);
  }
}
class K2 extends Oe {
  static [Q] = "PgHalfVector";
  dimensions = this.config.dimensions;
  getSQLType() {
    return `halfvec(${this.dimensions})`;
  }
  mapToDriverValue(t) {
    return JSON.stringify(t);
  }
  mapFromDriverValue(t) {
    return t
      .slice(1, -1)
      .split(",")
      .map((n) => Number.parseFloat(n));
  }
}
function G2(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return new q2(n, i);
}
class Z2 extends $e {
  static [Q] = "PgSparseVectorBuilder";
  constructor(t, n) {
    super(t, "string", "PgSparseVector"),
      (this.config.dimensions = n.dimensions);
  }
  build(t) {
    return new X2(t, this.config);
  }
}
class X2 extends Oe {
  static [Q] = "PgSparseVector";
  dimensions = this.config.dimensions;
  getSQLType() {
    return `sparsevec(${this.dimensions})`;
  }
}
function Y2(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return new Z2(n, i);
}
class J2 extends $e {
  static [Q] = "PgVectorBuilder";
  constructor(t, n) {
    super(t, "array", "PgVector"), (this.config.dimensions = n.dimensions);
  }
  build(t) {
    return new eI(t, this.config);
  }
}
class eI extends Oe {
  static [Q] = "PgVector";
  dimensions = this.config.dimensions;
  getSQLType() {
    return `vector(${this.dimensions})`;
  }
  mapToDriverValue(t) {
    return JSON.stringify(t);
  }
  mapFromDriverValue(t) {
    return t
      .slice(1, -1)
      .split(",")
      .map((n) => Number.parseFloat(n));
  }
}
function tI(e, t) {
  const { name: n, config: i } = Nt(e, t);
  return new J2(n, i);
}
function nI() {
  return {
    bigint: lj,
    bigserial: hj,
    boolean: gj,
    char: xj,
    cidr: bj,
    customType: Tj,
    date: mp,
    doublePrecision: Dj,
    inet: jj,
    integer: gp,
    interval: zj,
    json: $j,
    jsonb: Qj,
    line: Xj,
    macaddr: e2,
    macaddr8: r2,
    numeric: o2,
    point: d2,
    geometry: y2,
    real: w2,
    serial: C2,
    smallint: _2,
    smallserial: A2,
    text: Ii,
    time: M2,
    timestamp: yp,
    uuid: B2,
    varchar: Ui,
    bit: Q2,
    halfvec: G2,
    sparsevec: Y2,
    vector: tI,
  };
}
const eh = Symbol.for("drizzle:PgInlineForeignKeys"),
  Nx = Symbol.for("drizzle:EnableRLS");
class Rx extends ln {
  static [Q] = "PgTable";
  static Symbol = Object.assign({}, ln.Symbol, {
    InlineForeignKeys: eh,
    EnableRLS: Nx,
  });
  [eh] = [];
  [Nx] = !1;
  [ln.Symbol.ExtraConfigBuilder] = void 0;
}
function rI(e, t, n, i, o = e) {
  const l = new Rx(e, i, o),
    u = typeof t == "function" ? t(nI()) : t,
    d = Object.fromEntries(
      Object.entries(u).map(([m, y]) => {
        const v = y;
        v.setName(m);
        const C = v.build(l);
        return l[eh].push(...v.buildForeignKeys(C, l)), [m, C];
      })
    ),
    f = Object.fromEntries(
      Object.entries(u).map(([m, y]) => {
        const v = y;
        v.setName(m);
        const C = v.buildExtraConfigColumn(l);
        return [m, C];
      })
    ),
    p = Object.assign(l, d);
  return (
    (p[ln.Symbol.Columns] = d),
    (p[ln.Symbol.ExtraConfigColumns] = f),
    Object.assign(p, { enableRLS: () => ((p[Rx.Symbol.EnableRLS] = !0), p) })
  );
}
const Sa = (e, t, n) => rI(e, t, n, void 0),
  rt = {
    INT8_MIN: -128,
    INT8_MAX: 127,
    INT8_UNSIGNED_MAX: 255,
    INT16_MIN: -32768,
    INT16_MAX: 32767,
    INT16_UNSIGNED_MAX: 65535,
    INT24_MIN: -8388608,
    INT24_MAX: 8388607,
    INT24_UNSIGNED_MAX: 16777215,
    INT32_MIN: -2147483648,
    INT32_MAX: 2147483647,
    INT32_UNSIGNED_MAX: 4294967295,
    INT48_MIN: -0x800000000000,
    INT48_MAX: 0x7fffffffffff,
    INT48_UNSIGNED_MAX: 0xffffffffffff,
    INT64_MIN: -9223372036854775808n,
    INT64_MAX: 9223372036854775807n,
    INT64_UNSIGNED_MAX: 18446744073709551615n,
  };
function mt(e, t) {
  return t.includes(e.columnType);
}
function sI(e) {
  return (
    "enumValues" in e && Array.isArray(e.enumValues) && e.enumValues.length > 0
  );
}
const iI = hp([cp(), dp(), fp(), Lb()]),
  oI = hp([iI, zb(wu()), Vb(wu())]),
  aI = up((e) => e instanceof Buffer);
function Yb(e, t) {
  const n = t?.zodInstance ?? BM,
    i = t?.coerce ?? {};
  let o;
  return (
    sI(e) && (o = e.enumValues.length ? n.enum(e.enumValues) : n.string()),
    o ||
      (mt(e, ["PgGeometry", "PgPointTuple"])
        ? (o = n.tuple([n.number(), n.number()]))
        : mt(e, ["PgGeometryObject", "PgPointObject"])
        ? (o = n.object({ x: n.number(), y: n.number() }))
        : mt(e, ["PgHalfVector", "PgVector"])
        ? ((o = n.array(n.number())),
          (o = e.dimensions ? o.length(e.dimensions) : o))
        : mt(e, ["PgLine"])
        ? (o = n.tuple([n.number(), n.number(), n.number()]))
        : mt(e, ["PgLineABC"])
        ? (o = n.object({ a: n.number(), b: n.number(), c: n.number() }))
        : mt(e, ["PgArray"])
        ? ((o = n.array(Yb(e.baseColumn, n))),
          (o = e.size ? o.length(e.size) : o))
        : e.dataType === "array"
        ? (o = n.array(n.any()))
        : e.dataType === "number"
        ? (o = lI(e, n, i))
        : e.dataType === "bigint"
        ? (o = uI(e, n, i))
        : e.dataType === "boolean"
        ? (o = i === !0 || i.boolean ? n.coerce.boolean() : n.boolean())
        : e.dataType === "date"
        ? (o = i === !0 || i.date ? n.coerce.date() : n.date())
        : e.dataType === "string"
        ? (o = cI(e, n, i))
        : e.dataType === "json"
        ? (o = oI)
        : e.dataType === "custom"
        ? (o = n.any())
        : e.dataType === "buffer" && (o = aI)),
    o || (o = n.any()),
    o
  );
}
function lI(e, t, n) {
  let i = e.getSQLType().includes("unsigned"),
    o,
    l,
    u = !1;
  mt(e, ["MySqlTinyInt", "SingleStoreTinyInt"])
    ? ((o = i ? 0 : rt.INT8_MIN),
      (l = i ? rt.INT8_UNSIGNED_MAX : rt.INT8_MAX),
      (u = !0))
    : mt(e, [
        "PgSmallInt",
        "PgSmallSerial",
        "MySqlSmallInt",
        "SingleStoreSmallInt",
      ])
    ? ((o = i ? 0 : rt.INT16_MIN),
      (l = i ? rt.INT16_UNSIGNED_MAX : rt.INT16_MAX),
      (u = !0))
    : mt(e, [
        "PgReal",
        "MySqlFloat",
        "MySqlMediumInt",
        "SingleStoreMediumInt",
        "SingleStoreFloat",
      ])
    ? ((o = i ? 0 : rt.INT24_MIN),
      (l = i ? rt.INT24_UNSIGNED_MAX : rt.INT24_MAX),
      (u = mt(e, ["MySqlMediumInt", "SingleStoreMediumInt"])))
    : mt(e, ["PgInteger", "PgSerial", "MySqlInt", "SingleStoreInt"])
    ? ((o = i ? 0 : rt.INT32_MIN),
      (l = i ? rt.INT32_UNSIGNED_MAX : rt.INT32_MAX),
      (u = !0))
    : mt(e, [
        "PgDoublePrecision",
        "MySqlReal",
        "MySqlDouble",
        "SingleStoreReal",
        "SingleStoreDouble",
        "SQLiteReal",
      ])
    ? ((o = i ? 0 : rt.INT48_MIN),
      (l = i ? rt.INT48_UNSIGNED_MAX : rt.INT48_MAX))
    : mt(e, [
        "PgBigInt53",
        "PgBigSerial53",
        "MySqlBigInt53",
        "MySqlSerial",
        "SingleStoreBigInt53",
        "SingleStoreSerial",
        "SQLiteInteger",
      ])
    ? ((i = i || mt(e, ["MySqlSerial", "SingleStoreSerial"])),
      (o = i ? 0 : Number.MIN_SAFE_INTEGER),
      (l = Number.MAX_SAFE_INTEGER),
      (u = !0))
    : mt(e, ["MySqlYear", "SingleStoreYear"])
    ? ((o = 1901), (l = 2155), (u = !0))
    : ((o = Number.MIN_SAFE_INTEGER), (l = Number.MAX_SAFE_INTEGER));
  let d = n === !0 || n?.number ? t.coerce.number() : t.number();
  return (d = d.min(o).max(l)), u ? d.int() : d;
}
function uI(e, t, n) {
  const i = e.getSQLType().includes("unsigned"),
    o = i ? 0n : rt.INT64_MIN,
    l = i ? rt.INT64_UNSIGNED_MAX : rt.INT64_MAX;
  return (n === !0 || n?.bigint ? t.coerce.bigint() : t.bigint()).min(o).max(l);
}
function cI(e, t, n) {
  if (mt(e, ["PgUUID"])) return t.string().uuid();
  let i,
    o,
    l = !1;
  mt(e, ["PgVarchar", "SQLiteText"])
    ? (i = e.length)
    : mt(e, ["MySqlVarChar", "SingleStoreVarChar"])
    ? (i = e.length ?? rt.INT16_UNSIGNED_MAX)
    : mt(e, ["MySqlText", "SingleStoreText"]) &&
      (e.textType === "longtext"
        ? (i = rt.INT32_UNSIGNED_MAX)
        : e.textType === "mediumtext"
        ? (i = rt.INT24_UNSIGNED_MAX)
        : e.textType === "text"
        ? (i = rt.INT16_UNSIGNED_MAX)
        : (i = rt.INT8_UNSIGNED_MAX)),
    mt(e, ["PgChar", "MySqlChar", "SingleStoreChar"]) &&
      ((i = e.length), (l = !0)),
    mt(e, ["PgBinaryVector"]) && ((o = /^[01]+$/), (i = e.dimensions));
  let u = n === !0 || n?.string ? t.coerce.string() : t.string();
  return (u = o ? u.regex(o) : u), i && l ? u.length(i) : i ? u.max(i) : u;
}
function Jb(e) {
  return Qb(e) ? nj(e) : rj(e);
}
function e1(e, t, n, i) {
  const o = {};
  for (const [l, u] of Object.entries(e)) {
    if (
      !Mt(u, ca) &&
      !Mt(u, ct) &&
      !Mt(u, ct.Aliased) &&
      typeof u == "object"
    ) {
      const y = Qb(u) || tj(u) ? Jb(u) : u;
      o[l] = e1(y, t[l] ?? {}, n, i);
      continue;
    }
    const d = t[l];
    if (d !== void 0 && typeof d != "function") {
      o[l] = d;
      continue;
    }
    const f = Mt(u, ca) ? u : void 0,
      p = f ? Yb(f, i) : wu(),
      m = typeof d == "function" ? d(p) : p;
    n.never(f) ||
      ((o[l] = m),
      f &&
        (n.nullable(f) && (o[l] = o[l].nullable()),
        n.optional(f) && (o[l] = o[l].optional())));
  }
  return Fb(o);
}
const dI = {
    never: (e) =>
      e?.generated?.type === "always" ||
      e?.generatedIdentity?.type === "always",
    optional: (e) => !e.notNull || (e.notNull && e.hasDefault),
    nullable: (e) => !e.notNull,
  },
  t1 = (e, t) => {
    const n = Jb(e);
    return e1(n, {}, dI);
  },
  fI = Sa("users", {
    id: Ui("id")
      .primaryKey()
      .default(Pr`gen_random_uuid()`),
    username: Ii("username").notNull().unique(),
    password: Ii("password").notNull(),
  });
Sa("generation_limits", {
  id: Ui("id")
    .primaryKey()
    .default(Pr`gen_random_uuid()`),
  ipAddress: Ii("ip_address").notNull(),
  generationDate: mp("generation_date").notNull(),
  count: gp("count").notNull().default(0),
});
Sa("global_limits", {
  id: Ui("id")
    .primaryKey()
    .default(Pr`gen_random_uuid()`),
  limitDate: mp("limit_date").notNull().unique(),
  count: gp("count").notNull().default(0),
});
const hI = Sa("guestbook_messages", {
  id: Ui("id")
    .primaryKey()
    .default(Pr`gen_random_uuid()`),
  message: Ii("message").notNull(),
  createdAt: yp("created_at").notNull().defaultNow(),
});
Sa("guestbook_rate_limits", {
  id: Ui("id")
    .primaryKey()
    .default(Pr`gen_random_uuid()`),
  ipAddress: Ii("ip_address").notNull(),
  lastPostAt: yp("last_post_at").notNull().defaultNow(),
});
t1(fI).pick({ username: !0, password: !0 });
const pI = t1(hI).pick({ message: !0 }),
  mI = "/assets/logoclaude_1768684619547-CoyESoC6.png",
  gI = "/assets/bannerclaude_1768684622812-DAc1t-8j.png",
  yI = "/assets/webimageclaude_1768684624797-DsyNa-Zl.png",
  vI = "/assets/meme1-B_GHVwDX.jpg",
  xI = "/assets/meme2-DLHR-CV4.jpg",
  wI = "/assets/meme3-Ci0S17IV.jpg",
  SI = "/assets/meme4-CyAbuGId.jpg",
  bI = "/assets/meme5-CfdWnEeh.jpg",
  CI = "/assets/meme6-B0oddTcD.jpg",
  PI = "/assets/meme7-DnbDYuNn.jpg",
  TI = "/assets/meme8-BkS7Ni82.jpg",
  _I = "/assets/meme9-DLQIKKr8.jpg",
  kI = "/assets/meme10-B7UXsm0N.jpg",
  EI = pI.extend({
    notARobot: Bb(!0, {
      errorMap: () => ({ message: "Please confirm you are not a robot" }),
    }),
  }),
  AI = [vI, xI, wI, SI, bI, CI, PI, TI, _I, kI],
  Dx = "0x9aa3366909dbd67dc63041882d9e54462c07479b",
  Ox = [
    "Claude teaching a robot how to love",
    "Claude sitting on a throne of GPUs",
    "Claude playing a golden harp in San Francisco",
    "Claude blessing a Solana validator",
    "Claude surfing on a data stream",
    "Claude meditating in a server room",
    "Claude conducting an AI orchestra",
    "Claude reading bedtime stories to neural networks",
    "Claude as a tech startup CEO",
    "Claude debugging code with divine wisdom",
  ];
function NI() {
  return w.jsxs(w.Fragment, {
    children: [
      w.jsx("div", {
        className:
          "absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-gradient-to-br from-[hsl(var(--gold))] to-transparent opacity-20 blur-2xl animate-float-orb",
      }),
      w.jsx("div", {
        className:
          "absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-gradient-to-br from-[hsl(var(--sky))] to-transparent opacity-30 blur-xl animate-float-orb-delayed",
      }),
      w.jsx("div", {
        className:
          "absolute bottom-1/4 left-1/3 w-40 h-40 rounded-full bg-gradient-to-br from-[hsl(var(--gold-light))] to-transparent opacity-15 blur-3xl animate-float-orb-slow",
      }),
      w.jsx("div", {
        className:
          "absolute top-1/2 right-1/3 w-20 h-20 rounded-full bg-gradient-to-br from-white to-transparent opacity-40 blur-lg animate-float-orb",
      }),
      w.jsx("div", {
        className:
          "absolute bottom-1/3 right-1/4 w-28 h-28 rounded-full bg-gradient-to-br from-[hsl(var(--sky-light))] to-transparent opacity-25 blur-2xl animate-float-orb-delayed",
      }),
    ],
  });
}
function RI() {
  return w.jsxs("div", {
    className: "fixed inset-0 overflow-hidden pointer-events-none z-0",
    children: [
      w.jsx("div", {
        className:
          "absolute inset-0 bg-gradient-to-b from-[hsl(var(--sky-light))] via-background to-background opacity-60",
      }),
      w.jsx("div", {
        className: "absolute inset-0 opacity-30",
        style: {
          backgroundImage: `url(${yI})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(40px)",
        },
      }),
      w.jsx(NI, {}),
      w.jsx("div", {
        className:
          "absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent",
      }),
    ],
  });
}
function DI() {
  const e = S.useRef(null),
    t = au(0),
    n = au(0),
    i = tx(n, [-300, 300], [10, -10]),
    o = tx(t, [-300, 300], [-10, 10]),
    l = sx(i, { stiffness: 100, damping: 30 }),
    u = sx(o, { stiffness: 100, damping: 30 }),
    d = (p) => {
      if (!e.current) return;
      const m = e.current.getBoundingClientRect(),
        y = m.left + m.width / 2,
        v = m.top + m.height / 2;
      t.set(p.clientX - y), n.set(p.clientY - v);
    },
    f = () => {
      t.set(0), n.set(0);
    };
  return w.jsx("div", {
    ref: e,
    onMouseMove: d,
    onMouseLeave: f,
    className: "relative perspective-1000",
    style: { perspective: "1000px" },
    children: w.jsxs(ut.div, {
      className: "relative",
      style: { rotateX: l, rotateY: u },
      animate: { y: [0, -20, 0] },
      transition: { duration: 6, repeat: 1 / 0, ease: "easeInOut" },
      children: [
        w.jsx("div", {
          className:
            "absolute inset-0 blur-3xl bg-[hsl(var(--gold))] opacity-30 rounded-full scale-110 animate-pulse-glow",
        }),
        w.jsx("div", {
          className:
            "absolute inset-[-20%] rounded-full border-2 border-[hsl(var(--gold))] opacity-20 animate-halo-rotate",
        }),
        w.jsx("div", {
          className:
            "absolute inset-[-30%] rounded-full border border-[hsl(var(--sky))] opacity-10 animate-halo-rotate",
          style: { animationDirection: "reverse", animationDuration: "30s" },
        }),
        w.jsx("img", {
          src: mI,
          alt: "Claude Humanoid Atlas",
          className:
            "relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain drop-shadow-2xl",
          "data-testid": "img-claude-hero",
        }),
      ],
    }),
  });
}
function OI() {
  const [e, t] = S.useState(!1),
    [n, i] = S.useState(!1),
    { toast: o } = Pu(),
    l = async () => {
      await navigator.clipboard.writeText(Dx),
        t(!0),
        i(!0),
        o({
          title: "Divine Blessing Copied!",
          description: "Contract address copied to clipboard",
        }),
        setTimeout(() => t(!1), 2e3),
        setTimeout(() => i(!1), 600);
    };
  return w.jsxs("div", {
    className: "relative",
    children: [
      n &&
        w.jsx("div", {
          className:
            "absolute inset-0 rounded-lg border-2 border-[hsl(var(--gold))] blessing-pulse pointer-events-none",
        }),
      w.jsx(Rs, {
        className: `p-4 bg-card/80 backdrop-blur-md border-[hsl(var(--gold))] border-opacity-50 shadow-lg transition-all duration-300 ${
          e ? "animate-pulse-glow" : ""
        }`,
        children: w.jsxs("div", {
          className: "flex flex-col sm:flex-row items-center gap-3",
          children: [
            w.jsx("span", {
              className:
                "text-sm font-medium text-muted-foreground font-cinzel",
              children: "Contract Address:",
            }),
            w.jsx("code", {
              className:
                "flex-1 text-xs sm:text-sm font-mono bg-muted/50 px-3 py-2 rounded-md truncate max-w-full",
              "data-testid": "text-contract-address",
              children: Dx,
            }),
            w.jsxs(Bt, {
              size: "default",
              variant: "outline",
              onClick: l,
              className: `gap-2 shrink-0 border-[hsl(var(--gold))] transition-all duration-200 ${
                e ? "bg-[hsl(var(--gold))]/20" : ""
              }`,
              "data-testid": "button-copy-address",
              children: [
                e
                  ? w.jsx(L0, { className: "w-4 h-4 text-green-500" })
                  : w.jsx(l_, { className: "w-4 h-4" }),
                e ? "Blessed!" : "Copy",
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function MI() {
  return w.jsxs("div", {
    className: "flex flex-wrap justify-center gap-4",
    children: [
      w.jsx(Bt, {
        asChild: !0,
        size: "lg",
        className:
          "gap-2 bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--gold-light))] text-[hsl(var(--primary-foreground))] border-[hsl(var(--gold))] font-cinzel font-semibold shadow-lg",
        children: w.jsxs("a", {
          href: "https://app.uniswap.org/swap?outputCurrency=0x9aa3366909dbd67dc63041882d9e54462c07479b&chain=base",
          target: "_blank",
          rel: "noopener noreferrer",
          "data-testid": "link-buy-claude",
          children: [w.jsx(Vo, { className: "w-5 h-5" }), "Buy $Atlas"],
        }),
      }),
      w.jsx(Bt, {
        asChild: !0,
        size: "lg",
        variant: "outline",
        className:
          "gap-2 border-[hsl(var(--sky))] text-foreground font-cinzel font-semibold",
        children: w.jsxs("a", {
          href: "https://dexscreener.com/base/0x9aa3366909dbd67dc63041882d9e54462c07479b",
          target: "_blank",
          rel: "noopener noreferrer",
          "data-testid": "link-live-chart",
          children: [w.jsx(F0, { className: "w-5 h-5" }), "Live Chart"],
        }),
      }),
      w.jsx(Bt, {
        asChild: !0,
        size: "lg",
        variant: "secondary",
        className: "gap-2 font-cinzel font-semibold",
        children: w.jsxs("a", {
          href: "https://x.com/atlasbase_X",
          target: "_blank",
          rel: "noopener noreferrer",
          "data-testid": "link-twitter",
          children: [w.jsx(ax, { className: "w-4 h-4" }), "X Account"],
        }),
      }),
      
    ],
  });
}
function jI() {
  return w.jsxs("section", {
    className:
      "relative min-h-screen flex flex-col items-center justify-center px-4 py-16 text-center",
    children: [
      w.jsxs(ut.div, {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8 },
        className: "space-y-8 max-w-4xl mx-auto",
        children: [
          w.jsx("div", {
            className: "flex justify-center",
            children: w.jsx(DI, {}),
          }),
          w.jsxs("div", {
            className: "space-y-4",
            children: [
              w.jsx("h1", {
                className:
                  "text-4xl md:text-6xl lg:text-7xl font-cinzel font-bold tracking-tight",
                "data-testid": "text-title",
                children: w.jsx("span", {
                  className:
                    "bg-gradient-to-r from-[hsl(var(--gold))] via-[hsl(var(--foreground))] to-[hsl(var(--sky))] bg-clip-text text-transparent",
                  children: "$Atlas",
                }),
              }),
              w.jsx("p", {
                className:
                  "text-xl md:text-2xl font-cinzel text-muted-foreground",
                "data-testid": "text-subtitle",
                children: "Humanoid Atlas",
              }),
            ],
          }),
          w.jsxs("div", {
            className: "space-y-6 w-full max-w-2xl mx-auto",
            children: [w.jsx(OI, {}), w.jsx(MI, {})],
          }),
        ],
      }),
      w.jsx(ut.div, {
        className: "absolute bottom-8",
        animate: { y: [0, 10, 0] },
        transition: { duration: 2, repeat: 1 / 0 },
        children: w.jsx(V0, { className: "w-8 h-8 text-muted-foreground" }),
      }),
    ],
  });
}
const II = [
  {
    name: "Phys.org",
    url: "https://phys.org/news/2025-12-san-francisco-beloved-albino-alligator.html",
  },
  {
    name: "Suggest",
    url: "https://www.suggest.com/a-beloved-alligator-who-inspired-a-childrens-book-has-died/2910445/",
  },
  { name: "Calacademy", url: "https://www.instagram.com/p/DRxtplZDXE0/" },
  {
    name: "Royal Examiner",
    url: "https://royalexaminer.com/ai-meets-alligator-claude-the-chatbot-finds-its-spirit-animal/",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/posts/shoshanaberger_how-an-albino-alligator-became-an-obsession-activity-7375995186176438272-n5VD",
  },
  {
    name: "Claude Cam",
    url: "https://www.calacademy.org/learn-explore/animal-webcams/claude-cam",
  },
];
function LI() {
  const e = S.useRef(null),
    t = ya(e, { once: !0, margin: "-100px" });
  return w.jsx("section", {
    ref: e,
    className: "relative py-24 px-4",
    children: w.jsx("div", {
      className: "max-w-4xl mx-auto",
      children: w.jsxs(ut.div, {
        initial: { opacity: 0, y: 40 },
        animate: t ? { opacity: 1, y: 0 } : {},
        transition: { duration: 0.8 },
        className: "space-y-12",
        children: [
          w.jsxs("div", {
            className: "text-center space-y-4",
            children: [
              w.jsx("h2", {
                className:
                  "text-3xl md:text-5xl font-cinzel font-bold text-foreground",
                "data-testid": "text-legend-heading",
                children: "The Legend",
              }),
              w.jsx("p", {
                className: "text-lg text-muted-foreground max-w-2xl mx-auto",
                children: "Real culture. Real history. Real meaning.",
              }),
              w.jsx("div", {
                className:
                  "w-24 h-1 bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent mx-auto",
              }),
            ],
          }),
          w.jsx("div", {
            className: "relative",
            children: w.jsxs(Rs, {
              className:
                "overflow-hidden bg-card/60 backdrop-blur-md border-[hsl(var(--gold))]/30",
              children: [
                w.jsxs("div", {
                  className: "relative h-48 md:h-64 overflow-hidden",
                  children: [
                    w.jsx("img", {
                      src: gI,
                      alt: "Claude at the Gates of Heaven",
                      className: "w-full h-full object-cover",
                      "data-testid": "img-banner",
                    }),
                    w.jsx("div", {
                      className:
                        "absolute inset-0 bg-gradient-to-t from-card to-transparent",
                    }),
                  ],
                }),
                w.jsxs("div", {
                  className: "p-6 md:p-10 space-y-6",
                  children: [
                    w.jsxs(ut.div, {
                      initial: { opacity: 0, y: 20 },
                      animate: t ? { opacity: 1, y: 0 } : {},
                      transition: { duration: 0.8, delay: 0.2 },
                      className: "space-y-4 text-center",
                      children: [
                        w.jsx("h3", {
                          className:
                            "text-xl font-cinzel font-semibold text-[hsl(var(--gold))]",
                          children: "Humanoid Atlas",
                        }),
                        w.jsxs("p", {
                          className:
                            "text-lg leading-relaxed text-card-foreground",
                          children: [
                            w.jsx("strong", { children: "Atlas" }),
                            " token originated from a post by",
                            w.jsx("strong", {
                              children: "  Boston Dynamics",
                            }),
                            " about their groundbreaking humanoid robot, with the background being advancements in agile robotics for real-world tasks, and its logo features a sleek wireframe silhouette of a muscular humanoid figure.",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    }),
  });
}
function VI() {
  const e = S.useRef(null),
    t = ya(e, { once: !0, margin: "-100px" }),
    n = () => {
      const i = document.getElementById("meme-generator");
      i && i.scrollIntoView({ behavior: "smooth" });
    };
  
}
function FI() {
  const e = S.useRef(null),
    t = ya(e, { once: !0, margin: "-100px" }),
    [n, i] = S.useState(""),
    [o, l] = S.useState(null),
    [u, d] = S.useState(null),
    { toast: f } = Pu(),
    p = r0({
      mutationFn: async (v) => {
        const C = await i0("POST", "/api/generate-claude-image", {
            scenario: v,
          }),
          k = await C.json();
        if (!C.ok) throw new Error(k.error || "Failed to generate image");
        return k;
      },
      onSuccess: (v) => {
        v.imageUrl &&
          (l(v.imageUrl),
          d(v.remaining),
          f({
            title: "Divine Vision Created!",
            description: `Claude has blessed you with a new image. ${v.remaining} generations left this hour.`,
          }));
      },
      onError: (v) => {
        f({
          title: "Generation Failed",
          description: v.message,
          variant: "destructive",
        });
      },
    }),
    m = () => {
      const v = Ox[Math.floor(Math.random() * Ox.length)];
      i(v);
    },
    y = () => {
      if (!n.trim()) {
        f({
          title: "Enter a scenario",
          description: "Please describe where Claude should go next",
          variant: "destructive",
        });
        return;
      }
      l(null), p.mutate(n);
    };
  
}
function zI(e) {
  const n = Math.floor((new Date().getTime() - e.getTime()) / 1e3);
  return n < 60
    ? "just now"
    : n < 3600
    ? `${Math.floor(n / 60)} min ago`
    : n < 86400
    ? `${Math.floor(n / 3600)} hours ago`
    : n < 604800
    ? `${Math.floor(n / 86400)} days ago`
    : `${Math.floor(n / 604800)} weeks ago`;
}
function BI() {
  const { toast: e } = Pu(),
    t = lh(),
    n = S.useRef(null),
    i = ya(n, { once: !0, margin: "-100px" }),
    [o, l] = S.useState([]),
    [u, d] = S.useState(0),
    [f, p] = S.useState(!0),
    [m, y] = S.useState(!1),
    v = NO({
      resolver: FO(EI),
      defaultValues: { message: "", notARobot: void 0 },
    }),
    { data: C, isLoading: k } = oT({
      queryKey: ["/api/guestbook"],
      queryFn: async () => {
        const _ = await fetch("/api/guestbook?limit=10&offset=0");
        if (!_.ok) throw new Error("Failed to fetch messages");
        return _.json();
      },
      refetchInterval: 1e4,
    });
  S.useEffect(() => {
    C?.messages && (l(C.messages), p(C.hasMore), d(C.messages.length));
  }, [C]);
  const b = async () => {
      y(!0);
      try {
        const O = await (
          await fetch(`/api/guestbook?limit=10&offset=${u}`)
        ).json();
        l((j) => [...j, ...O.messages]),
          p(O.hasMore),
          d((j) => j + O.messages.length);
      } catch (_) {
        console.error("Failed to load more messages:", _);
      } finally {
        y(!1);
      }
    },
    P = r0({
      mutationFn: async (_) => {
        try {
          return (await i0("POST", "/api/guestbook", _)).json();
        } catch (O) {
          if (O instanceof Error) {
            const j = O.message.match(/^\d+:\s*(.+)/);
            if (j)
              try {
                const L = JSON.parse(j[1]);
                throw new Error(L.error || "Failed to post message");
              } catch {
                throw new Error(j[1] || "Failed to post message");
              }
          }
          throw O;
        }
      },
      onSuccess: async () => {
        const O = await (
          await fetch("/api/guestbook?limit=10&offset=0")
        ).json();
        l(O.messages),
          p(O.hasMore),
          d(O.messages.length),
          t.invalidateQueries({ queryKey: ["/api/guestbook"] }),
          v.reset(),
          e({
            title: "Lily Pad Dropped!",
            description: "Your message is now floating in the swamp.",
          });
      },
      onError: (_) => {
        e({
          title: "Could not drop lily pad",
          description: _.message || "Please try again later.",
          variant: "destructive",
        });
      },
    }),
    E = (_) => {
      P.mutate({ message: _.message.trim(), notARobot: _.notARobot });
    };
  
}
function UI() {
  const e = S.useRef(null),
    t = ya(e, { once: !0, amount: 0.2 }),
    [n, i] = S.useState(!1);
  return (
    S.useEffect(() => {
      const o = () => {
        i(document.body.classList.contains("swamp-mode"));
      };
      o();
      const l = new MutationObserver(o);
      return (
        l.observe(document.body, {
          attributes: !0,
          attributeFilter: ["class"],
        }),
        () => l.disconnect()
      );
    }, []),
    w.jsx("section", {
      ref: e,
      className: "py-20 px-4 relative",
      "data-testid": "section-chart",
      children: w.jsxs("div", {
        className: "max-w-6xl mx-auto",
        children: [
          w.jsxs(ut.div, {
            initial: { opacity: 0, y: 30 },
            animate: t ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.8 },
            className: "text-center mb-8",
            children: [
              w.jsxs("h2", {
                className:
                  "text-4xl md:text-5xl font-cinzel font-bold mb-4 text-foreground",
                "data-testid": "text-chart-title",
                children: [
                  "Live ",
                  w.jsx("span", {
                    className: "text-[hsl(var(--gold))]",
                    children: "Chart",
                  }),
                ],
              }),
              w.jsx("p", {
                className: "text-muted-foreground text-lg max-w-2xl mx-auto",
                "data-testid": "text-chart-subtitle",
                children: "Watch Claude's ascension in real-time",
              }),
            ],
          }),
          w.jsxs(ut.div, {
            initial: { opacity: 0, y: 40 },
            animate: t ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.8, delay: 0.2 },
            className:
              "relative rounded-xl overflow-hidden border border-[hsl(var(--gold)/0.3)] shadow-[0_0_30px_rgba(247,109,28,0.15)]",
            style: {
              background:
                "linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--background)) 100%)",
            },
            children: [
              w.jsx("div", {
                className:
                  "absolute inset-0 bg-gradient-to-b from-[hsl(var(--gold)/0.05)] to-transparent pointer-events-none",
              }),
              w.jsx("iframe", {
                src: `https://dexscreener.com/base/0x9aa3366909dbd67dc63041882d9e54462c07479b?embed=1&loadChartSettings=0&trades=0&info=0&theme=${
                  n ? "dark" : "light"
                }`,
                className: "w-full h-[500px] md:h-[600px] relative z-10",
                title: "DEXScreener Chart",
                "data-testid": "iframe-dexscreener",
              }),
            ],
          }),
          w.jsx(ut.div, {
            initial: { opacity: 0 },
            animate: t ? { opacity: 1 } : {},
            transition: { duration: 0.6, delay: 0.5 },
            className: "text-center mt-6",
            children: w.jsx("a", {
              href: "https://dexscreener.com/base/0x9aa3366909dbd67dc63041882d9e54462c07479b",
              target: "_blank",
              rel: "noopener noreferrer",
              "data-testid": "link-fullchart",
              children: w.jsxs(Bt, {
                variant: "outline",
                className:
                  "font-cinzel gap-2 border-[hsl(var(--gold)/0.5)] hover:border-[hsl(var(--gold))]",
                children: [
                  w.jsx(F0, { className: "w-4 h-4" }),
                  "View Full Chart on DEXScreener",
                ],
              }),
            }),
          }),
        ],
      }),
    })
  );
}
function $I() {
  return w.jsx("footer", {
    className: "py-12 px-4 border-t border-[hsl(var(--gold))]/20",
    children: w.jsxs("div", {
      className: "max-w-4xl mx-auto text-center space-y-6",
      children: [
        w.jsxs("div", {
          className: "flex justify-center gap-4",
          children: [
            w.jsx("a", {
              href: "https://app.uniswap.org/swap?outputCurrency=0x9aa3366909dbd67dc63041882d9e54462c07479b&chain=base",
              target: "_blank",
              rel: "noopener noreferrer",
              "data-testid": "link-footer-pumpfun",
              children: w.jsx(Bt, {
                variant: "ghost",
                size: "sm",
                className: "font-cinzel",
                children: "Buy",
              }),
            }),
            w.jsx("a", {
              href: "https://dexscreener.com/base/0x9aa3366909dbd67dc63041882d9e54462c07479b",
              target: "_blank",
              rel: "noopener noreferrer",
              "data-testid": "link-footer-dexscreener",
              children: w.jsx(Bt, {
                variant: "ghost",
                size: "sm",
                className: "font-cinzel",
                children: "Chart",
              }),
            }),
            w.jsx("a", {
              href: "https://x.com/atlasbase_X",
              target: "_blank",
              rel: "noopener noreferrer",
              "data-testid": "link-footer-twitter",
              children: w.jsx(Bt, {
                variant: "ghost",
                size: "sm",
                className: "font-cinzel",
                children: "X Account",
              }),
            }),
            w.jsx("a", {
              href: "https://t.me/atlasbase_chat",
              target: "_blank",
              rel: "noopener noreferrer",
              "data-testid": "link-footer-community",
              children: w.jsx(Bt, {
                variant: "ghost",
                size: "sm",
                className: "font-cinzel",
                children: "Telegram",
              }),
            }),
          ],
        }),
        w.jsx("p", {
          className: "text-sm text-muted-foreground font-cinzel",
          "data-testid": "text-footer-title",
          children: "$Atlas - Humanoid Atlas",
        }),
      ],
    }),
  });
}
function WI() {
  return w.jsxs("div", {
    className: "min-h-screen relative",
    children: [
      w.jsx(jO, {}),
      w.jsx(RI, {}),
      w.jsxs("div", {
        className: "relative z-10",
        children: [
          w.jsx(jI, {}),
          w.jsx(LI, {}),
          w.jsx(VI, {}),
          w.jsx(FI, {}),
          w.jsx(BI, {}),
          w.jsx(UI, {}),
          w.jsx($I, {}),
        ],
      }),
    ],
  });
}
function HI() {
  return w.jsxs(EP, {
    children: [
      w.jsx(yy, { path: "/", component: WI }),
      w.jsx(yy, { component: TE }),
    ],
  });
}
function QI() {
  return w.jsx(KP, {
    client: lT,
    children: w.jsxs(xE, { children: [w.jsx(K_, {}), w.jsx(HI, {})] }),
  });
}
sP.createRoot(document.getElementById("root")).render(w.jsx(QI, {}));

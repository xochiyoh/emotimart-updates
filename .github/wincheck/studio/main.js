var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// node_modules/fflate/lib/node.cjs
var require_node = __commonJS({
  "node_modules/fflate/lib/node.cjs"(exports2) {
    "use strict";
    exports2.deflate = deflate;
    exports2.deflateSync = deflateSync;
    exports2.inflate = inflate;
    exports2.inflateSync = inflateSync;
    exports2.gzip = gzip;
    exports2.compress = gzip;
    exports2.gzipSync = gzipSync;
    exports2.compressSync = gzipSync;
    exports2.gunzip = gunzip;
    exports2.gunzipSync = gunzipSync;
    exports2.zlib = zlib;
    exports2.zlibSync = zlibSync;
    exports2.unzlib = unzlib;
    exports2.unzlibSync = unzlibSync;
    exports2.gzip = gzip;
    exports2.compress = gzip;
    exports2.decompress = decompress;
    exports2.decompressSync = decompressSync;
    exports2.strToU8 = strToU8;
    exports2.strFromU8 = strFromU8;
    exports2.zip = zip;
    exports2.zipSync = zipSync2;
    exports2.unzip = unzip;
    exports2.unzipSync = unzipSync2;
    var _a;
    var Worker;
    var isMarkedAsUntransferable;
    var workerAdd = ";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";
    try {
      _a = require("worker_threads"), Worker = _a.Worker, isMarkedAsUntransferable = _a.isMarkedAsUntransferable;
    } catch (e) {
    }
    var node_worker_1 = {};
    node_worker_1["default"] = Worker ? function(c, _, msg, cb) {
      var done = false;
      var w = new Worker(c + workerAdd, { eval: true }).on("error", function(e) {
        return cb(e, null);
      }).on("message", function(m) {
        return cb(null, m);
      }).on("exit", function(c2) {
        if (c2 && !done)
          cb(new Error("exited with code " + c2), null);
      });
      w.postMessage(msg);
      w.postMessage = function(msg2, transfer) {
        if (isMarkedAsUntransferable && transfer)
          transfer = transfer.filter(function(t) {
            return !isMarkedAsUntransferable(t);
          });
        Worker.prototype.postMessage.call(w, msg2, transfer);
      };
      w.terminate = function() {
        done = true;
        return Worker.prototype.terminate.call(w);
      };
      return w;
    } : function(_, __, ___, cb) {
      setImmediate(function() {
        return cb(new Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"), null);
      });
      var NOP = function() {
      };
      return {
        terminate: NOP,
        postMessage: NOP
      };
    };
    var u8 = Uint8Array;
    var u16 = Uint16Array;
    var i32 = Int32Array;
    var fleb = new u8([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      3,
      3,
      3,
      3,
      4,
      4,
      4,
      4,
      5,
      5,
      5,
      5,
      0,
      /* unused */
      0,
      0,
      /* impossible */
      0
    ]);
    var fdeb = new u8([
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      2,
      3,
      3,
      4,
      4,
      5,
      5,
      6,
      6,
      7,
      7,
      8,
      8,
      9,
      9,
      10,
      10,
      11,
      11,
      12,
      12,
      13,
      13,
      /* unused */
      0,
      0
    ]);
    var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
    var freb = function(eb, start) {
      var b = new u16(31);
      for (var i2 = 0; i2 < 31; ++i2) {
        b[i2] = start += 1 << eb[i2 - 1];
      }
      var r = new i32(b[30]);
      for (var i2 = 1; i2 < 30; ++i2) {
        for (var j = b[i2]; j < b[i2 + 1]; ++j) {
          r[j] = j - b[i2] << 5 | i2;
        }
      }
      return { b, r };
    };
    var _a = freb(fleb, 2);
    var fl = _a.b;
    var revfl = _a.r;
    fl[28] = 258, revfl[258] = 28;
    var _b = freb(fdeb, 0);
    var fd = _b.b;
    var revfd = _b.r;
    var rev = new u16(32768);
    for (i = 0; i < 32768; ++i) {
      x = (i & 43690) >> 1 | (i & 21845) << 1;
      x = (x & 52428) >> 2 | (x & 13107) << 2;
      x = (x & 61680) >> 4 | (x & 3855) << 4;
      rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
    }
    var x;
    var i;
    var hMap = (function(cd, mb, r) {
      var s = cd.length;
      var i2 = 0;
      var l = new u16(mb);
      for (; i2 < s; ++i2) {
        if (cd[i2])
          ++l[cd[i2] - 1];
      }
      var le = new u16(mb);
      for (i2 = 1; i2 < mb; ++i2) {
        le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
      }
      var co;
      if (r) {
        co = new u16(1 << mb);
        var rvb = 15 - mb;
        for (i2 = 0; i2 < s; ++i2) {
          if (cd[i2]) {
            var sv = i2 << 4 | cd[i2];
            var r_1 = mb - cd[i2];
            var v = le[cd[i2] - 1]++ << r_1;
            for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
              co[rev[v] >> rvb] = sv;
            }
          }
        }
      } else {
        co = new u16(s);
        for (i2 = 0; i2 < s; ++i2) {
          if (cd[i2]) {
            co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
          }
        }
      }
      return co;
    });
    var flt = new u8(288);
    for (i = 0; i < 144; ++i)
      flt[i] = 8;
    var i;
    for (i = 144; i < 256; ++i)
      flt[i] = 9;
    var i;
    for (i = 256; i < 280; ++i)
      flt[i] = 7;
    var i;
    for (i = 280; i < 288; ++i)
      flt[i] = 8;
    var i;
    var fdt = new u8(32);
    for (i = 0; i < 32; ++i)
      fdt[i] = 5;
    var i;
    var flm = /* @__PURE__ */ hMap(flt, 9, 0);
    var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
    var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
    var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
    var max = function(a) {
      var m = a[0];
      for (var i2 = 1; i2 < a.length; ++i2) {
        if (a[i2] > m)
          m = a[i2];
      }
      return m;
    };
    var bits = function(d, p, m) {
      var o = p / 8 | 0;
      return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
    };
    var bits16 = function(d, p) {
      var o = p / 8 | 0;
      return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
    };
    var shft = function(p) {
      return (p + 7) / 8 | 0;
    };
    var slc = function(v, s, e) {
      if (s == null || s < 0)
        s = 0;
      if (e == null || e > v.length)
        e = v.length;
      return new u8(v.subarray(s, e));
    };
    exports2.FlateErrorCode = {
      UnexpectedEOF: 0,
      InvalidBlockType: 1,
      InvalidLengthLiteral: 2,
      InvalidDistance: 3,
      StreamFinished: 4,
      NoStreamHandler: 5,
      InvalidHeader: 6,
      NoCallback: 7,
      InvalidUTF8: 8,
      InvalidExtraField: 9,
      InvalidDate: 10,
      FilenameTooLong: 11,
      StreamFinishing: 12,
      InvalidZipData: 13,
      UnknownCompressionMethod: 14,
      CommentTooLong: 15
    };
    var ec = [
      "unexpected EOF",
      "invalid block type",
      "invalid length/literal",
      "invalid distance",
      "stream finished",
      "no stream handler",
      ,
      // determined by compression function
      "no callback",
      "invalid UTF-8 data",
      "invalid extra field",
      "date not in range 1980-2099",
      "filename too long",
      "stream finishing",
      "invalid zip data",
      // determined by unknown compression method
      "comment too long"
    ];
    var err = function(ind, msg, nt) {
      var e = new Error(msg || ec[ind]);
      e.code = ind;
      if (Error.captureStackTrace)
        Error.captureStackTrace(e, err);
      if (!nt)
        throw e;
      return e;
    };
    var inflt = function(dat, st, buf, dict) {
      var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
      var noBuf = !buf, fst = st.i;
      var resize = noBuf || fst != 2;
      var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
      if (!sl || final && !lm)
        return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
      if (noBuf)
        buf = new u8(sl * 3);
      var cbuf = function(l2) {
        var bl = buf.length;
        if (l2 > bl) {
          var nbuf = new u8(Math.max(bl * 2, l2));
          nbuf.set(buf);
          buf = nbuf;
        }
      };
      do {
        if (!lm) {
          final = bits(dat, pos, 1);
          var type = bits(dat, pos + 1, 3);
          pos += 3;
          if (!type) {
            var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
            if (t > sl) {
              if (fst)
                err(0);
              break;
            }
            if (resize)
              cbuf(bt + l);
            buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
            st.b = bt += l, st.p = pos = t * 8, st.f = final;
            continue;
          } else if (type == 1)
            lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
          else if (type == 2) {
            var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
            var tl = hLit + bits(dat, pos + 5, 31) + 1;
            pos += 14;
            var ldt = new u8(tl);
            var clt = new u8(19);
            for (var i2 = 0; i2 < hcLen; ++i2) {
              clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
            }
            pos += hcLen * 3;
            var clb = max(clt), clbmsk = (1 << clb) - 1;
            var clm = hMap(clt, clb, 1);
            for (var i2 = 0; i2 < tl; ) {
              var r = clm[bits(dat, pos, clbmsk)];
              pos += r & 15;
              var s = r >> 4;
              if (s < 16) {
                ldt[i2++] = s;
              } else {
                var c = 0, n = 0;
                if (s == 16)
                  n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
                else if (s == 17)
                  n = 3 + bits(dat, pos, 7), pos += 3;
                else if (s == 18)
                  n = 11 + bits(dat, pos, 127), pos += 7;
                while (n--)
                  ldt[i2++] = c;
              }
            }
            var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
            lbt = max(lt);
            dbt = max(dt);
            lm = hMap(lt, lbt, 1);
            dm = hMap(dt, dbt, 1);
          } else
            err(1);
          if (pos > tbts) {
            if (fst)
              err(0);
            break;
          }
        }
        if (resize)
          cbuf(bt + 131072);
        var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
        var lpos = pos;
        for (; ; lpos = pos) {
          var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
          pos += c & 15;
          if (pos > tbts) {
            if (fst)
              err(0);
            break;
          }
          if (!c)
            err(2);
          if (sym < 256)
            buf[bt++] = sym;
          else if (sym == 256) {
            lpos = pos, lm = null;
            break;
          } else {
            var add = sym - 254;
            if (sym > 264) {
              var i2 = sym - 257, b = fleb[i2];
              add = bits(dat, pos, (1 << b) - 1) + fl[i2];
              pos += b;
            }
            var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
            if (!d)
              err(3);
            pos += d & 15;
            var dt = fd[dsym];
            if (dsym > 3) {
              var b = fdeb[dsym];
              dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
            }
            if (pos > tbts) {
              if (fst)
                err(0);
              break;
            }
            if (resize)
              cbuf(bt + 131072);
            var end = bt + add;
            if (bt < dt) {
              var shift = dl - dt, dend = Math.min(dt, end);
              if (shift + bt < 0)
                err(3);
              for (; bt < dend; ++bt)
                buf[bt] = dict[shift + bt];
            }
            for (; bt < end; ++bt)
              buf[bt] = buf[bt - dt];
          }
        }
        st.l = lm, st.p = lpos, st.b = bt, st.f = final;
        if (lm)
          final = 1, st.m = lbt, st.d = dm, st.n = dbt;
      } while (!final && (resize || bt < buf.length));
      return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
    };
    var wbits = function(d, p, v) {
      v <<= p & 7;
      var o = p / 8 | 0;
      d[o] |= v;
      d[o + 1] |= v >> 8;
    };
    var wbits16 = function(d, p, v) {
      v <<= p & 7;
      var o = p / 8 | 0;
      d[o] |= v;
      d[o + 1] |= v >> 8;
      d[o + 2] |= v >> 16;
    };
    var hTree = function(d, mb) {
      var t = [];
      for (var i2 = 0; i2 < d.length; ++i2) {
        if (d[i2])
          t.push({ s: i2, f: d[i2] });
      }
      var s = t.length;
      var t2 = t.slice();
      if (s <= 1) {
        var c = s && t[0].s;
        var v = new u8(c + 1);
        v[c] = 1;
        return { t: v, l: 1 };
      }
      t.sort(function(a, b) {
        return a.f - b.f;
      });
      t.push({ s: -1, f: 25001 });
      var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
      t[0] = { s: -1, f: l.f + r.f, l, r };
      while (i1 != s - 1) {
        l = t[t[i0].f < t[i22].f ? i0++ : i22++];
        r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
        t[i1++] = { s: -1, f: l.f + r.f, l, r };
      }
      var maxSym = t2[0].s;
      for (var i2 = 1; i2 < s; ++i2) {
        if (t2[i2].s > maxSym)
          maxSym = t2[i2].s;
      }
      var tr = new u16(maxSym + 1);
      var mbt = ln(t[i1 - 1], tr, 0);
      if (mbt > mb) {
        var i2 = 0, dt = 0;
        var lft = mbt - mb, cst = 1 << lft;
        t2.sort(function(a, b) {
          return tr[b.s] - tr[a.s] || a.f - b.f;
        });
        for (; i2 < s; ++i2) {
          var i2_1 = t2[i2].s;
          if (tr[i2_1] > mb) {
            dt += cst - (1 << mbt - tr[i2_1]);
            tr[i2_1] = mb;
          } else
            break;
        }
        dt >>= lft;
        while (dt > 0) {
          var i2_2 = t2[i2].s;
          if (tr[i2_2] < mb)
            dt -= 1 << mb - tr[i2_2]++ - 1;
          else
            ++i2;
        }
        for (; i2 >= 0 && dt; --i2) {
          var i2_3 = t2[i2].s;
          if (tr[i2_3] == mb) {
            --tr[i2_3];
            ++dt;
          }
        }
        mbt = mb;
      }
      return { t: new u8(tr), l: mbt };
    };
    var ln = function(n, l, d) {
      return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
    };
    var lc = function(c) {
      var s = c.length;
      while (s && !c[--s])
        ;
      var cl = new u16(++s);
      var cli = 0, cln = c[0], cls = 1;
      var w = function(v) {
        cl[cli++] = v;
      };
      for (var i2 = 1; i2 <= s; ++i2) {
        if (c[i2] == cln && i2 != s)
          ++cls;
        else {
          if (!cln && cls > 2) {
            for (; cls > 138; cls -= 138)
              w(32754);
            if (cls > 2) {
              w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
              cls = 0;
            }
          } else if (cls > 3) {
            w(cln), --cls;
            for (; cls > 6; cls -= 6)
              w(8304);
            if (cls > 2)
              w(cls - 3 << 5 | 8208), cls = 0;
          }
          while (cls--)
            w(cln);
          cls = 1;
          cln = c[i2];
        }
      }
      return { c: cl.subarray(0, cli), n: s };
    };
    var clen = function(cf, cl) {
      var l = 0;
      for (var i2 = 0; i2 < cl.length; ++i2)
        l += cf[i2] * cl[i2];
      return l;
    };
    var wfblk = function(out, pos, dat) {
      var s = dat.length;
      var o = shft(pos + 2);
      out[o] = s;
      out[o + 1] = s >> 8;
      out[o + 2] = out[o] ^ 255;
      out[o + 3] = out[o + 1] ^ 255;
      for (var i2 = 0; i2 < s; ++i2)
        out[o + i2 + 4] = dat[i2];
      return (o + 4 + s) * 8;
    };
    var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
      wbits(out, p++, final);
      ++lf[256];
      var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
      var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
      var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
      var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
      var lcfreq = new u16(19);
      for (var i2 = 0; i2 < lclt.length; ++i2)
        ++lcfreq[lclt[i2] & 31];
      for (var i2 = 0; i2 < lcdt.length; ++i2)
        ++lcfreq[lcdt[i2] & 31];
      var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
      var nlcc = 19;
      for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
        ;
      var flen = bl + 5 << 3;
      var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
      var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
      if (bs >= 0 && flen <= ftlen && flen <= dtlen)
        return wfblk(out, p, dat.subarray(bs, bs + bl));
      var lm, ll, dm, dl;
      wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
      if (dtlen < ftlen) {
        lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
        var llm = hMap(lct, mlcb, 0);
        wbits(out, p, nlc - 257);
        wbits(out, p + 5, ndc - 1);
        wbits(out, p + 10, nlcc - 4);
        p += 14;
        for (var i2 = 0; i2 < nlcc; ++i2)
          wbits(out, p + 3 * i2, lct[clim[i2]]);
        p += 3 * nlcc;
        var lcts = [lclt, lcdt];
        for (var it = 0; it < 2; ++it) {
          var clct = lcts[it];
          for (var i2 = 0; i2 < clct.length; ++i2) {
            var len = clct[i2] & 31;
            wbits(out, p, llm[len]), p += lct[len];
            if (len > 15)
              wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
          }
        }
      } else {
        lm = flm, ll = flt, dm = fdm, dl = fdt;
      }
      for (var i2 = 0; i2 < li; ++i2) {
        var sym = syms[i2];
        if (sym > 255) {
          var len = sym >> 18 & 31;
          wbits16(out, p, lm[len + 257]), p += ll[len + 257];
          if (len > 7)
            wbits(out, p, sym >> 23 & 31), p += fleb[len];
          var dst = sym & 31;
          wbits16(out, p, dm[dst]), p += dl[dst];
          if (dst > 3)
            wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
        } else {
          wbits16(out, p, lm[sym]), p += ll[sym];
        }
      }
      wbits16(out, p, lm[256]);
      return p + ll[256];
    };
    var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
    var et = /* @__PURE__ */ new u8(0);
    var dflt = function(dat, lvl, plvl, pre, post, st) {
      var s = st.z == null ? dat.length : st.z;
      var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
      var w = o.subarray(pre, o.length - post);
      var lst = st.l;
      var pos = (st.r || 0) & 7, wi = st.w || 0;
      if (lvl) {
        if (pos)
          w[0] = st.r >> 3;
        var opt = deo[lvl - 1];
        var n = opt >> 13, c = opt & 8191;
        var msk_1 = (1 << plvl) - 1;
        var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
        var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
        var hsh = function(i3) {
          return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
        };
        var syms = new i32(25e3);
        var lf = new u16(288), df = new u16(32);
        var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
        for (; i2 + 2 < s; ++i2) {
          var hv = hsh(i2);
          var imod = i2 & 32767, pimod = head[hv];
          prev[imod] = pimod;
          head[hv] = imod;
          if (wi <= i2) {
            var rem = s - i2;
            if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
              pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
              li = lc_1 = eb = 0, bs = i2;
              for (var j = 0; j < 286; ++j)
                lf[j] = 0;
              for (var j = 0; j < 30; ++j)
                df[j] = 0;
            }
            var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
            if (rem > 2 && hv == hsh(i2 - dif)) {
              var maxn = Math.min(n, rem) - 1;
              var maxd = Math.min(32767, i2);
              var ml = Math.min(258, rem);
              while (dif <= maxd && --ch_1 && imod != pimod) {
                if (dat[i2 + l] == dat[i2 + l - dif]) {
                  var nl = 0;
                  for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                    ;
                  if (nl > l) {
                    l = nl, d = dif;
                    if (nl > maxn)
                      break;
                    var mmd = Math.min(dif, nl - 2);
                    var md = 0;
                    for (var j = 0; j < mmd; ++j) {
                      var ti = i2 - dif + j & 32767;
                      var pti = prev[ti];
                      var cd = ti - pti & 32767;
                      if (cd > md)
                        md = cd, pimod = ti;
                    }
                  }
                }
                imod = pimod, pimod = prev[imod];
                dif += imod - pimod & 32767;
              }
            }
            if (d) {
              syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
              var lin = revfl[l] & 31, din = revfd[d] & 31;
              eb += fleb[lin] + fdeb[din];
              ++lf[257 + lin];
              ++df[din];
              wi = i2 + l;
              ++lc_1;
            } else {
              syms[li++] = dat[i2];
              ++lf[dat[i2]];
            }
          }
        }
        for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
          syms[li++] = dat[i2];
          ++lf[dat[i2]];
        }
        pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
        if (!lst) {
          st.r = pos & 7 | w[pos / 8 | 0] << 3;
          pos -= 7;
          st.h = head, st.p = prev, st.i = i2;
        }
      } else {
        var z = Math.max(s, wi + lst);
        for (var i2 = wi; i2 < z; i2 += 65535) {
          var e = i2 + 65535;
          if (e >= s) {
            w[pos / 8 | 0] = lst;
            e = s;
          }
          pos = wfblk(w, pos + 1, dat.subarray(i2, e));
        }
        st.i = s;
      }
      return slc(o, 0, pre + shft(pos) + post);
    };
    var crct = /* @__PURE__ */ (function() {
      var t = new Int32Array(256);
      for (var i2 = 0; i2 < 256; ++i2) {
        var c = i2, k = 9;
        while (--k)
          c = (c & 1 && -306674912) ^ c >>> 1;
        t[i2] = c;
      }
      return t;
    })();
    var crc = function() {
      var c = -1;
      return {
        p: function(d) {
          var cr = c;
          for (var i2 = 0; i2 < d.length; ++i2)
            cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
          c = cr;
        },
        d: function() {
          return ~c;
        }
      };
    };
    var adler = function() {
      var a = 1, b = 0;
      return {
        p: function(d) {
          var n = a, m = b;
          var l = d.length | 0;
          for (var i2 = 0; i2 != l; ) {
            var e = Math.min(i2 + 2655, l);
            for (; i2 < e; ++i2)
              m += n += d[i2];
            n = (n & 65535) + 15 * (n >> 16), m = (m & 65535) + 15 * (m >> 16);
          }
          a = n, b = m;
        },
        d: function() {
          a %= 65521, b %= 65521;
          return (a & 255) << 24 | (a & 65280) << 8 | (b & 255) << 8 | b >> 8;
        }
      };
    };
    var dopt = function(dat, opt, pre, post, st) {
      if (!st) {
        st = { l: 1 };
        if (opt.dictionary) {
          var dict = opt.dictionary.subarray(-32768);
          var newDat = new u8(dict.length + dat.length);
          newDat.set(dict);
          newDat.set(dat, dict.length);
          dat = newDat;
          st.w = dict.length;
        }
      }
      return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
    };
    var mrg = function(a, b) {
      var o = {};
      for (var k in a)
        o[k] = a[k];
      for (var k in b)
        o[k] = b[k];
      return o;
    };
    var wcln = function(fn, fnStr, td2) {
      var dt = fn();
      var st = fn.toString();
      var ks = st.slice(st.indexOf("[") + 1, st.lastIndexOf("]")).replace(/\s+/g, "").split(",");
      for (var i2 = 0; i2 < dt.length; ++i2) {
        var v = dt[i2], k = ks[i2];
        if (typeof v == "function") {
          fnStr += ";" + k + "=";
          var st_1 = v.toString();
          if (v.prototype) {
            if (st_1.indexOf("[native code]") != -1) {
              var spInd = st_1.indexOf(" ", 8) + 1;
              fnStr += st_1.slice(spInd, st_1.indexOf("(", spInd));
            } else {
              fnStr += st_1;
              for (var t in v.prototype)
                fnStr += ";" + k + ".prototype." + t + "=" + v.prototype[t].toString();
            }
          } else
            fnStr += st_1;
        } else
          td2[k] = v;
      }
      return fnStr;
    };
    var ch = [];
    var wrkr = function(fns, init, exec, id, cb) {
      if (!ch[id]) {
        var fnStr = "", td_1 = {};
        for (var i2 = 0; i2 < fns.length; ++i2)
          fnStr = wcln(fns[i2], fnStr, td_1);
        ch[id] = { c: fnStr, e: td_1 };
      }
      var td2 = mrg({}, ch[id].e);
      return (0, node_worker_1.default)(ch[id].c + ";$x$=" + exec.toString() + ";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];" + init + "}", id, td2, cb);
    };
    var bInflt = function() {
      return [u8, u16, i32, fleb, fdeb, clim, fl, fd, flrm, fdrm, rev, ec, hMap, max, bits, bits16, shft, slc, err, inflt, inflateSync, pbf, gopt];
    };
    var bDflt = function() {
      return [u8, u16, i32, fleb, fdeb, clim, revfl, revfd, flm, flt, fdm, fdt, rev, deo, et, hMap, wbits, wbits16, hTree, ln, lc, clen, wfblk, wblk, shft, slc, dflt, dopt, deflateSync, pbf];
    };
    var gze = function() {
      return [gzh, gzhl, wbytes, crc, crct];
    };
    var guze = function() {
      return [gzs, gzl];
    };
    var zle = function() {
      return [zlh, wbytes, adler];
    };
    var zule = function() {
      return [zls];
    };
    var pbf = function(msg) {
      return postMessage(msg, [msg.buffer]);
    };
    var gopt = function(o) {
      return o && {
        out: o.size && new u8(o.size),
        dictionary: o.dictionary
      };
    };
    var cbify = function(dat, opts, fns, exec, id, cb) {
      var w = wrkr(fns, "onmessage=$x$", exec, id, function(err2, dat2) {
        w.terminate();
        cb(err2, dat2);
      });
      w.postMessage([dat, opts], opts.consume ? [dat.buffer] : []);
      return function() {
        w.terminate();
      };
    };
    var astrmify = function(fns, strm, opts, mkstrm, id, flush, ext) {
      var t = 0;
      var w = wrkr(
        fns,
        // unfortunately necessary to avoid minifier mangling $x$
        "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",
        mkstrm,
        id,
        function(e, dat) {
          if (!strm.ondata)
            err(5);
          if (e)
            w.terminate(), strm.ondata(e, null, null);
          else if (!Array.isArray(dat))
            ext(dat);
          else if (dat.length == 1) {
            strm.queuedSize -= dat[0];
            if (strm.ondrain)
              strm.ondrain(dat[0]);
            if (t == 3 && !strm.queuedSize)
              w.terminate();
          } else {
            if (dat[1])
              t |= 2;
            strm.ondata(e, dat[0], dat[1]);
          }
        }
      );
      w.postMessage(opts);
      strm.queuedSize = 0;
      strm.push = function(d, f) {
        if (!strm.ondata)
          err(5);
        if (t)
          strm.ondata(err(4, 0, 1), null, null);
        strm.queuedSize += d.length;
        if (f)
          t |= 1;
        w.postMessage([d, f], Object.prototype.toString.call(d.buffer) == "[object ArrayBuffer]" ? [d.buffer] : []);
      };
      strm.terminate = function() {
        w.terminate();
      };
      if (flush) {
        strm.flush = function(sync) {
          w.postMessage([0, sync]);
        };
      }
    };
    var b2 = function(d, b) {
      return d[b] | d[b + 1] << 8;
    };
    var b4 = function(d, b) {
      return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
    };
    var b8 = function(d, b) {
      return b4(d, b) + b4(d, b + 4) * 4294967296;
    };
    var wbytes = function(d, b, v) {
      for (; v; ++b)
        d[b] = v, v >>>= 8;
    };
    var wbytes8 = function(d, b, v) {
      for (; v; ++b)
        v -= d[b] = v % 256, v /= 256;
    };
    var gzh = function(c, o) {
      var fn = o.filename;
      c[0] = 31, c[1] = 139, c[2] = 8, c[8] = o.level < 2 ? 4 : o.level == 9 ? 2 : 0, c[9] = 3;
      if (o.mtime != 0)
        wbytes(c, 4, Math.floor(new Date(o.mtime || Date.now()) / 1e3));
      if (fn) {
        c[3] = 8;
        for (var i2 = 0; i2 <= fn.length; ++i2)
          c[i2 + 10] = fn.charCodeAt(i2);
      }
    };
    var gzs = function(d) {
      if (d[0] != 31 || d[1] != 139 || d[2] != 8)
        err(6, "invalid gzip data");
      var flg = d[3];
      var st = 10;
      if (flg & 4)
        st += (d[10] | d[11] << 8) + 2;
      for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
        ;
      return st + (flg & 2);
    };
    var gzl = function(d) {
      var l = d.length;
      return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
    };
    var gzhl = function(o) {
      return 10 + (o.filename ? o.filename.length + 1 : 0);
    };
    var zlh = function(c, o) {
      var lv = o.level, fl2 = lv == 0 ? 0 : lv < 6 ? 1 : lv == 9 ? 3 : 2;
      c[0] = 120, c[1] = fl2 << 6 | (o.dictionary && 32);
      c[1] |= 31 - (c[0] << 8 | c[1]) % 31;
      if (o.dictionary) {
        var h = adler();
        h.p(o.dictionary);
        wbytes(c, 2, h.d());
      }
    };
    var zls = function(d, dict) {
      if ((d[0] & 15) != 8 || d[0] >> 4 > 7 || (d[0] << 8 | d[1]) % 31)
        err(6, "invalid zlib data");
      if ((d[1] >> 5 & 1) == +!dict)
        err(6, "invalid zlib data: " + (d[1] & 32 ? "need" : "unexpected") + " dictionary");
      return (d[1] >> 3 & 4) + 2;
    };
    function StrmOpt(opts, cb) {
      if (typeof opts == "function")
        cb = opts, opts = {};
      this.ondata = cb;
      return opts;
    }
    var Deflate = /* @__PURE__ */ (function() {
      function Deflate2(opts, cb) {
        if (typeof opts == "function")
          cb = opts, opts = {};
        this.ondata = cb;
        this.o = opts || {};
        this.s = { l: 0, z: 0 };
        this.b = new u8(98304);
        if (this.o.dictionary) {
          var dict = this.o.dictionary.subarray(-32768);
          this.b.set(dict);
          this.s.z = this.s.w = dict.length;
        }
      }
      Deflate2.prototype.p = function(c, f) {
        this.ondata(dopt(c, this.o, 0, 0, this.s), f);
      };
      Deflate2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (this.s.l)
          err(4);
        var endLen = chunk.length + this.s.z;
        if (endLen > this.b.length) {
          if (endLen > 2 * this.b.length - 32768) {
            var newBuf = new u8(endLen & -32768);
            newBuf.set(this.b.subarray(0, this.s.z));
            this.b = newBuf;
          }
          var split = this.b.length - this.s.z;
          this.b.set(chunk.subarray(0, split), this.s.z);
          this.s.z = this.b.length;
          this.p(this.b, false);
          this.b.set(this.b.subarray(-32768));
          this.b.set(chunk.subarray(split), 32768);
          this.s.z = chunk.length - split + 32768;
          this.s.i = 32766, this.s.w = 32768;
        } else {
          this.b.set(chunk, this.s.z);
          this.s.z += chunk.length;
        }
        this.s.l = final & 1;
        if (this.s.z > this.s.w + 8191 || final) {
          this.p(this.b, final || false);
          this.s.w = this.s.i, this.s.i -= 2;
        }
        if (final) {
          this.s = this.o = { l: 1 };
          this.b = et;
        }
      };
      Deflate2.prototype.flush = function(sync) {
        if (!this.ondata)
          err(5);
        if (this.s.l)
          err(4);
        this.p(this.b, false);
        this.s.w = this.s.i, this.s.i -= 2;
        if (sync) {
          var c = new u8(6);
          c[0] = this.s.r >> 3;
          var ep = wfblk(c, (this.s.r & 7) + 1, et);
          this.s.r = 0;
          this.ondata(c.subarray(0, ep >> 3), false);
        }
      };
      return Deflate2;
    })();
    exports2.Deflate = Deflate;
    var AsyncDeflate = /* @__PURE__ */ (function() {
      function AsyncDeflate2(opts, cb) {
        astrmify([
          bDflt,
          function() {
            return [Deflate];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Deflate(o);
        }, 6, 1);
      }
      return AsyncDeflate2;
    })();
    exports2.AsyncDeflate = AsyncDeflate;
    function deflate(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt
      ], function(ev) {
        return pbf(deflateSync(ev.data[0], ev.data[1]));
      }, 0, cb);
    }
    function deflateSync(data, opts) {
      return dopt(data, opts || {}, 0, 0);
    }
    var Inflate = /* @__PURE__ */ (function() {
      function Inflate2(opts, cb) {
        if (typeof opts == "function")
          cb = opts, opts = {};
        this.ondata = cb;
        var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
        this.s = { i: 0, b: dict ? dict.length : 0 };
        this.o = new u8(32768);
        this.p = new u8(0);
        if (dict)
          this.o.set(dict);
      }
      Inflate2.prototype.e = function(c) {
        if (!this.ondata)
          err(5);
        if (this.d)
          err(4);
        if (!this.p.length)
          this.p = c;
        else if (c.length) {
          var n = new u8(this.p.length + c.length);
          n.set(this.p), n.set(c, this.p.length), this.p = n;
        }
      };
      Inflate2.prototype.c = function(final) {
        this.s.i = +(this.d = final || false);
        var bts = this.s.b;
        var dt = inflt(this.p, this.s, this.o);
        this.ondata(slc(dt, bts, this.s.b), this.d);
        this.o = new u8(dt.buffer, dt.byteOffset);
        if (this.s.b > 262144) {
          var w = this.o.subarray(this.s.b - 32768, this.s.b);
          if (this.o.length > 1048575)
            this.o = new u8(524288);
          this.o.set(w), this.s.b = 32768;
        }
        this.p = slc(this.p, this.s.p / 8 | 0), this.s.p &= 7;
      };
      Inflate2.prototype.push = function(chunk, final) {
        this.e(chunk), this.c(final);
      };
      return Inflate2;
    })();
    exports2.Inflate = Inflate;
    var AsyncInflate = /* @__PURE__ */ (function() {
      function AsyncInflate2(opts, cb) {
        astrmify([
          bInflt,
          function() {
            return [Inflate];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Inflate(o);
        }, 7, 0);
      }
      return AsyncInflate2;
    })();
    exports2.AsyncInflate = AsyncInflate;
    function inflate(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt
      ], function(ev) {
        return pbf(inflateSync(ev.data[0], gopt(ev.data[1])));
      }, 1, cb);
    }
    function inflateSync(data, opts) {
      return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
    }
    var Gzip = /* @__PURE__ */ (function() {
      function Gzip2(opts, cb) {
        this.c = crc();
        this.l = 0;
        this.v = 1;
        Deflate.call(this, opts, cb);
      }
      Gzip2.prototype.push = function(chunk, final) {
        this.c.p(chunk);
        this.l += chunk.length;
        Deflate.prototype.push.call(this, chunk, final);
      };
      Gzip2.prototype.p = function(c, f) {
        var raw = dopt(c, this.o, this.v && gzhl(this.o), f && 8, this.s);
        if (this.v)
          gzh(raw, this.o), this.v = 0;
        if (f)
          wbytes(raw, raw.length - 8, this.c.d()), wbytes(raw, raw.length - 4, this.l);
        this.ondata(raw, f);
      };
      Gzip2.prototype.flush = function(sync) {
        Deflate.prototype.flush.call(this, sync);
      };
      return Gzip2;
    })();
    exports2.Gzip = Gzip;
    exports2.Compress = Gzip;
    var AsyncGzip = /* @__PURE__ */ (function() {
      function AsyncGzip2(opts, cb) {
        astrmify([
          bDflt,
          gze,
          function() {
            return [Deflate, Gzip];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Gzip(o);
        }, 8, 1);
      }
      return AsyncGzip2;
    })();
    exports2.AsyncGzip = AsyncGzip;
    exports2.AsyncCompress = AsyncGzip;
    function gzip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt,
        gze,
        function() {
          return [gzipSync];
        }
      ], function(ev) {
        return pbf(gzipSync(ev.data[0], ev.data[1]));
      }, 2, cb);
    }
    function gzipSync(data, opts) {
      if (!opts)
        opts = {};
      var c = crc(), l = data.length;
      c.p(data);
      var d = dopt(data, opts, gzhl(opts), 8), s = d.length;
      return gzh(d, opts), wbytes(d, s - 8, c.d()), wbytes(d, s - 4, l), d;
    }
    var Gunzip = /* @__PURE__ */ (function() {
      function Gunzip2(opts, cb) {
        this.v = 1;
        this.r = 0;
        Inflate.call(this, opts, cb);
      }
      Gunzip2.prototype.push = function(chunk, final) {
        for (; ; ) {
          Inflate.prototype.e.call(this, chunk);
          this.r += chunk.length;
          if (this.v) {
            var p = this.p.subarray(this.v - 1);
            var s = p.length > 3 ? gzs(p) : 4;
            if (s > p.length) {
              if (!final)
                return;
            } else if (this.v > 1 && this.onmember) {
              this.onmember(this.r - p.length);
            }
            this.p = p.subarray(s), this.v = 0;
          }
          Inflate.prototype.c.call(this, 0);
          if (!this.s.f || this.s.l)
            break;
          this.v = shft(this.s.p) + 9;
          this.s = { i: 0 };
          this.o = new u8(0);
          chunk = new u8(0);
        }
        if (final) {
          Inflate.prototype.c.call(this, final);
        }
      };
      return Gunzip2;
    })();
    exports2.Gunzip = Gunzip;
    var AsyncGunzip = /* @__PURE__ */ (function() {
      function AsyncGunzip2(opts, cb) {
        var _this = this;
        astrmify([
          bInflt,
          guze,
          function() {
            return [Inflate, Gunzip];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          var strm = new Gunzip(o);
          strm.onmember = function(offset) {
            return postMessage(offset);
          };
          return strm;
        }, 9, 0, function(offset) {
          return _this.onmember && _this.onmember(offset);
        });
      }
      return AsyncGunzip2;
    })();
    exports2.AsyncGunzip = AsyncGunzip;
    function gunzip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt,
        guze,
        function() {
          return [gunzipSync];
        }
      ], function(ev) {
        return pbf(gunzipSync(ev.data[0], ev.data[1]));
      }, 3, cb);
    }
    function gunzipSync(data, opts) {
      var st = gzs(data), sc = data.length - st - 8, su = gzl(data);
      if (sc < 0 || su > sc * 1032)
        err(6, "invalid gzip data");
      return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(su), opts && opts.dictionary);
    }
    var Zlib = /* @__PURE__ */ (function() {
      function Zlib2(opts, cb) {
        this.c = adler();
        this.v = 1;
        Deflate.call(this, opts, cb);
      }
      Zlib2.prototype.push = function(chunk, final) {
        this.c.p(chunk);
        Deflate.prototype.push.call(this, chunk, final);
      };
      Zlib2.prototype.p = function(c, f) {
        var raw = dopt(c, this.o, this.v && (this.o.dictionary ? 6 : 2), f && 4, this.s);
        if (this.v)
          zlh(raw, this.o), this.v = 0;
        if (f)
          wbytes(raw, raw.length - 4, this.c.d());
        this.ondata(raw, f);
      };
      Zlib2.prototype.flush = function(sync) {
        Deflate.prototype.flush.call(this, sync);
      };
      return Zlib2;
    })();
    exports2.Zlib = Zlib;
    var AsyncZlib = /* @__PURE__ */ (function() {
      function AsyncZlib2(opts, cb) {
        astrmify([
          bDflt,
          zle,
          function() {
            return [Deflate, Zlib];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Zlib(o);
        }, 10, 1);
      }
      return AsyncZlib2;
    })();
    exports2.AsyncZlib = AsyncZlib;
    function zlib(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bDflt,
        zle,
        function() {
          return [zlibSync];
        }
      ], function(ev) {
        return pbf(zlibSync(ev.data[0], ev.data[1]));
      }, 4, cb);
    }
    function zlibSync(data, opts) {
      if (!opts)
        opts = {};
      var a = adler();
      a.p(data);
      var d = dopt(data, opts, opts.dictionary ? 6 : 2, 4);
      return zlh(d, opts), wbytes(d, d.length - 4, a.d()), d;
    }
    var Unzlib = /* @__PURE__ */ (function() {
      function Unzlib2(opts, cb) {
        Inflate.call(this, opts, cb);
        this.v = opts && opts.dictionary ? 2 : 1;
      }
      Unzlib2.prototype.push = function(chunk, final) {
        Inflate.prototype.e.call(this, chunk);
        if (this.v) {
          if (this.p.length < 6 && !final)
            return;
          this.p = this.p.subarray(zls(this.p, this.v - 1)), this.v = 0;
        }
        if (final) {
          if (this.p.length < 4)
            err(6, "invalid zlib data");
          this.p = this.p.subarray(0, -4);
        }
        Inflate.prototype.c.call(this, final);
      };
      return Unzlib2;
    })();
    exports2.Unzlib = Unzlib;
    var AsyncUnzlib = /* @__PURE__ */ (function() {
      function AsyncUnzlib2(opts, cb) {
        astrmify([
          bInflt,
          zule,
          function() {
            return [Inflate, Unzlib];
          }
        ], this, StrmOpt.call(this, opts, cb), function(o) {
          return new Unzlib(o);
        }, 11, 0);
      }
      return AsyncUnzlib2;
    })();
    exports2.AsyncUnzlib = AsyncUnzlib;
    function unzlib(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return cbify(data, opts, [
        bInflt,
        zule,
        function() {
          return [unzlibSync];
        }
      ], function(ev) {
        return pbf(unzlibSync(ev.data[0], gopt(ev.data[1])));
      }, 5, cb);
    }
    function unzlibSync(data, opts) {
      return inflt(data.subarray(zls(data, opts && opts.dictionary), -4), { i: 2 }, opts && opts.out, opts && opts.dictionary);
    }
    var Decompress = /* @__PURE__ */ (function() {
      function Decompress2(opts, cb) {
        this.o = StrmOpt.call(this, opts, cb) || {};
        this.G = Gunzip;
        this.I = Inflate;
        this.Z = Unzlib;
      }
      Decompress2.prototype.i = function() {
        var _this = this;
        this.s.ondata = function(dat, final) {
          _this.ondata(dat, final);
        };
      };
      Decompress2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (!this.s) {
          if (this.p && this.p.length) {
            var n = new u8(this.p.length + chunk.length);
            n.set(this.p), n.set(chunk, this.p.length);
            this.p = n;
          } else
            this.p = chunk;
          if (this.p.length > 2 || final) {
            this.s = this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8 ? new this.G(this.o) : (this.p[0] & 15) != 8 || this.p[0] >> 4 > 7 || (this.p[0] << 8 | this.p[1]) % 31 ? new this.I(this.o) : new this.Z(this.o);
            this.i();
            this.s.push(this.p, final);
            this.p = null;
          }
        } else
          this.s.push(chunk, final);
      };
      return Decompress2;
    })();
    exports2.Decompress = Decompress;
    var AsyncDecompress = /* @__PURE__ */ (function() {
      function AsyncDecompress2(opts, cb) {
        Decompress.call(this, opts, cb);
        this.queuedSize = 0;
        this.G = AsyncGunzip;
        this.I = AsyncInflate;
        this.Z = AsyncUnzlib;
      }
      AsyncDecompress2.prototype.i = function() {
        var _this = this;
        this.s.ondata = function(err2, dat, final) {
          _this.ondata(err2, dat, final);
        };
        this.s.ondrain = function(size) {
          _this.queuedSize -= size;
          if (_this.ondrain)
            _this.ondrain(size);
        };
      };
      AsyncDecompress2.prototype.push = function(chunk, final) {
        this.queuedSize += chunk.length;
        Decompress.prototype.push.call(this, chunk, final);
      };
      return AsyncDecompress2;
    })();
    exports2.AsyncDecompress = AsyncDecompress;
    function decompress(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      return data[0] == 31 && data[1] == 139 && data[2] == 8 ? gunzip(data, opts, cb) : (data[0] & 15) != 8 || data[0] >> 4 > 7 || (data[0] << 8 | data[1]) % 31 ? inflate(data, opts, cb) : unzlib(data, opts, cb);
    }
    function decompressSync(data, opts) {
      return data[0] == 31 && data[1] == 139 && data[2] == 8 ? gunzipSync(data, opts) : (data[0] & 15) != 8 || data[0] >> 4 > 7 || (data[0] << 8 | data[1]) % 31 ? inflateSync(data, opts) : unzlibSync(data, opts);
    }
    var fltn = function(d, p, t, o) {
      for (var k in d) {
        var val = d[k], n = p + k, op = o;
        if (Array.isArray(val))
          op = mrg(o, val[1]), val = val[0];
        if (ArrayBuffer.isView(val))
          t[n] = [val, op];
        else {
          t[n += "/"] = [new u8(0), op];
          fltn(val, n, t, o);
        }
      }
    };
    var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
    var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
    var tds = 0;
    try {
      td.decode(et, { stream: true });
      tds = 1;
    } catch (e) {
    }
    var dutf8 = function(d) {
      for (var r = "", i2 = 0; ; ) {
        var c = d[i2++];
        var eb = (c > 127) + (c > 223) + (c > 239);
        if (i2 + eb > d.length)
          return { s: r, r: slc(d, i2 - 1) };
        if (!eb)
          r += String.fromCharCode(c);
        else if (eb == 3) {
          c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
        } else if (eb & 1)
          r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
        else
          r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
      }
    };
    var DecodeUTF8 = /* @__PURE__ */ (function() {
      function DecodeUTF82(cb) {
        this.ondata = cb;
        if (tds)
          this.t = new TextDecoder();
        else
          this.p = et;
      }
      DecodeUTF82.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        final = !!final;
        if (this.t) {
          this.ondata(this.t.decode(chunk, { stream: true }), final);
          if (final) {
            if (this.t.decode().length)
              err(8);
            this.t = null;
          }
          return;
        }
        if (!this.p)
          err(4);
        var dat = new u8(this.p.length + chunk.length);
        dat.set(this.p);
        dat.set(chunk, this.p.length);
        var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
        if (final) {
          if (r.length)
            err(8);
          this.p = null;
        } else
          this.p = r;
        this.ondata(s, final);
      };
      return DecodeUTF82;
    })();
    exports2.DecodeUTF8 = DecodeUTF8;
    var EncodeUTF8 = /* @__PURE__ */ (function() {
      function EncodeUTF82(cb) {
        this.ondata = cb;
        this.p = "";
      }
      EncodeUTF82.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        if (this.d)
          err(4);
        chunk = this.p + chunk;
        if (chunk && !final) {
          var end = chunk.length - ((chunk.charCodeAt(chunk.length - 1) & 64512) == 55296);
          this.p = chunk.slice(end);
          chunk = chunk.slice(0, end);
        }
        this.ondata(strToU8(chunk), this.d = final || false);
      };
      return EncodeUTF82;
    })();
    exports2.EncodeUTF8 = EncodeUTF8;
    function strToU8(str, latin1) {
      if (latin1) {
        var ar_1 = new u8(str.length);
        for (var i2 = 0; i2 < str.length; ++i2)
          ar_1[i2] = str.charCodeAt(i2);
        return ar_1;
      }
      if (te)
        return te.encode(str);
      var l = str.length;
      var ar = new u8(str.length + (str.length >> 1));
      var ai = 0;
      var w = function(v) {
        ar[ai++] = v;
      };
      for (var i2 = 0; i2 < l; ++i2) {
        if (ai + 5 > ar.length) {
          var n = new u8(ai + 8 + (l - i2 << 1));
          n.set(ar);
          ar = n;
        }
        var c = str.charCodeAt(i2);
        if (c < 128 || latin1)
          w(c);
        else if (c < 2048)
          w(192 | c >> 6), w(128 | c & 63);
        else if (c > 55295 && c < 57344)
          c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
        else
          w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
      }
      return slc(ar, 0, ai);
    }
    function strFromU8(dat, latin1) {
      if (latin1) {
        var r = "";
        for (var i2 = 0; i2 < dat.length; i2 += 16384)
          r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
        return r;
      } else if (td) {
        return td.decode(dat);
      } else {
        var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
        if (r.length)
          err(8);
        return s;
      }
    }
    var dbf = function(l) {
      return l == 1 ? 3 : l < 6 ? 2 : l == 9 ? 1 : 0;
    };
    var slzh = function(d, b) {
      return b + 30 + b2(d, b + 26) + b2(d, b + 28);
    };
    var dzs = function(d, u, c) {
      return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
    };
    var rzd = function(e) {
      return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
    };
    var zh = function(d, b, c) {
      var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es = b + 46 + fnl;
      var _a2 = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
      return [b2(d, b + 10), rzd(b4(d, b + 12)), sc, su, fn, es + efl + b2(d, b + 32), b4(d, b + 38), off];
    };
    var z64hs = function(d, b, l, sc, su, off) {
      var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
      var nf = nsc + nsu + noff;
      if (nf) {
        for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
          if (b2(d, b) == 1) {
            return [
              nsc ? b8(d, b + 4 + 8 * nsu) : sc,
              nsu ? b8(d, b + 4) : su,
              noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
              1
            ];
          }
        }
      }
      return [sc, su, off, 0];
    };
    var exfl = function(ex) {
      var le = 0;
      if (ex) {
        for (var k in ex) {
          var l = ex[k].length;
          le += l + 4;
        }
      }
      if (le > 65535)
        err(9);
      return le;
    };
    var z64es = function(su, sc, lh) {
      return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
    };
    var wzh = function(d, b, f, fn, u, c, ce, co) {
      var fl2 = fn.length, col = co && co.length;
      var ex = f.extra, su = f.size;
      if (ex && ex[1])
        err(9);
      wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
      if (ce >= 0)
        d[b++] = 20, d[b++] = f.os;
      d[b] = 20, b += 2;
      d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
      d[b++] = f.compression, d[b++] = f.compression >> 8;
      var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
      if (y < 0 || y > 119)
        err(10);
      wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
      if (c >= 0) {
        var z64s = z64es(su, c, ce);
        if (z64s) {
          var z64e = new u8(z64s - 4);
          ex = mrg(ex || {}, { 1: z64e });
          wbytes8(z64e, 0, su);
          wbytes8(z64e, 8, c);
          if (ce >= 0) {
            wbytes8(z64e, 16, ce);
            ce = 4294967295;
          }
          su = c = 4294967295;
        }
        wbytes(d, b, f.crc);
        wbytes(d, b + 4, c);
        wbytes(d, b + 8, su);
      }
      wbytes(d, b + 12, fl2);
      wbytes(d, b + 14, exfl(ex)), b += 16;
      if (ce >= 0) {
        wbytes(d, b, col);
        wbytes(d, b + 6, f.attrs);
        wbytes(d, b + 10, ce), b += 14;
      }
      d.set(fn, b);
      b += fl2;
      for (var k in ex) {
        var exf = ex[k], l = exf.length;
        wbytes(d, b, +k);
        wbytes(d, b + 2, l);
        d.set(exf, b + 4), b += 4 + l;
      }
      if (col)
        d.set(co, b), b += col;
      return b;
    };
    var zfl = function(c, e) {
      return c > 65535 || e > 4294967295 ? 98 : 22;
    };
    var wzf = function(o, b, p, c, d, e) {
      if (c > 65535 || e > 4294967295) {
        wbytes(o, b, 101075792);
        o[b + 4] = 44;
        o[b + 12] = o[b + 14] = 45;
        wbytes8(o, b + 24, c);
        wbytes8(o, b + 32, c);
        wbytes8(o, b + 40, d);
        wbytes8(o, b + 48, e);
        wbytes(o, b + 56, 117853008);
        wbytes8(o, b + 64, b + p);
        o[b + 72] = 1;
        c = 65535, d = e = 4294967295, b += 76;
      }
      wbytes(o, b, 101010256);
      wbytes(o, b + 8, c);
      wbytes(o, b + 10, c);
      wbytes(o, b + 12, d);
      wbytes(o, b + 16, e);
    };
    var ZipPassThrough = /* @__PURE__ */ (function() {
      function ZipPassThrough2(filename) {
        this.filename = filename;
        this.c = crc();
        this.size = 0;
        this.compression = 0;
      }
      ZipPassThrough2.prototype.process = function(chunk, final) {
        this.ondata(null, chunk, final);
      };
      ZipPassThrough2.prototype.push = function(chunk, final) {
        if (!this.ondata)
          err(5);
        this.c.p(chunk);
        this.size += chunk.length;
        if (final)
          this.crc = this.c.d();
        this.process(chunk, final || false);
      };
      return ZipPassThrough2;
    })();
    exports2.ZipPassThrough = ZipPassThrough;
    var ZipDeflate = /* @__PURE__ */ (function() {
      function ZipDeflate2(filename, opts) {
        var _this = this;
        if (!opts)
          opts = {};
        ZipPassThrough.call(this, filename);
        this.d = new Deflate(opts, function(dat, final) {
          _this.ondata(null, dat, final);
        });
        this.compression = 8;
        this.flag = dbf(opts.level);
      }
      ZipDeflate2.prototype.process = function(chunk, final) {
        try {
          this.d.push(chunk, final);
        } catch (e) {
          this.ondata(e, null, null);
        }
      };
      ZipDeflate2.prototype.push = function(chunk, final) {
        ZipPassThrough.prototype.push.call(this, chunk, final);
      };
      return ZipDeflate2;
    })();
    exports2.ZipDeflate = ZipDeflate;
    var AsyncZipDeflate = /* @__PURE__ */ (function() {
      function AsyncZipDeflate2(filename, opts) {
        var _this = this;
        if (!opts)
          opts = {};
        ZipPassThrough.call(this, filename);
        this.d = new AsyncDeflate(opts, function(err2, dat, final) {
          _this.ondata(err2, dat, final);
        });
        this.compression = 8;
        this.flag = dbf(opts.level);
        this.terminate = this.d.terminate;
      }
      AsyncZipDeflate2.prototype.process = function(chunk, final) {
        this.d.push(chunk, final);
      };
      AsyncZipDeflate2.prototype.push = function(chunk, final) {
        ZipPassThrough.prototype.push.call(this, chunk, final);
      };
      return AsyncZipDeflate2;
    })();
    exports2.AsyncZipDeflate = AsyncZipDeflate;
    var Zip = /* @__PURE__ */ (function() {
      function Zip2(cb) {
        this.ondata = cb;
        this.u = [];
        this.d = 1;
      }
      Zip2.prototype.add = function(file) {
        var _this = this;
        if (!this.ondata)
          err(5);
        try {
          if (this.d & 2)
            err(4 + (this.d & 1) * 8);
          var f = strToU8(file.filename), fl_1 = f.length;
          var com = file.comment, o = com && strToU8(com), ol = o ? o.length : 0;
          var u = fl_1 != file.filename.length || o && com.length != ol;
          var hl_1 = fl_1 + exfl(file.extra) + 30;
          if (fl_1 > 65535)
            err(11);
          if (ol > 65535)
            err(15);
          var header = new u8(hl_1);
          wzh(header, 0, file, f, u, -1, -1);
          var chks_1 = [header];
          var pAll_1 = function() {
            for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
              var chk = chks_2[_i];
              _this.ondata(null, chk, false);
            }
            chks_1 = [];
          };
          var tr_1 = this.d;
          this.d = 0;
          var ind_1 = this.u.length;
          var uf_1 = mrg(file, {
            f,
            u,
            o,
            t: function() {
              if (file.terminate)
                file.terminate();
            },
            r: function() {
              pAll_1();
              if (tr_1) {
                var nxt = _this.u[ind_1 + 1];
                if (nxt)
                  mt(nxt.r);
                else
                  _this.d = 1;
              }
              tr_1 = 1;
            }
          });
          var cl_1 = 0;
          file.ondata = function(err2, dat, final) {
            if (err2) {
              _this.ondata(err2, dat, final);
              _this.terminate();
            } else {
              cl_1 += dat.length;
              chks_1.push(dat);
              if (final) {
                var z64 = Math.max(cl_1, file.size) > 4294967295;
                var dd = new u8(z64 ? 24 : 16);
                wbytes(dd, 0, 134695760);
                wbytes(dd, 4, file.crc);
                wbytes8(dd, 8, cl_1);
                wbytes8(dd, z64 ? 16 : 12, file.size);
                chks_1.push(dd);
                uf_1.c = cl_1, uf_1.b = hl_1 + cl_1 + dd.length, uf_1.crc = file.crc, uf_1.size = file.size;
                if (tr_1)
                  uf_1.r();
                tr_1 = 1;
              } else if (tr_1)
                pAll_1();
            }
          };
          this.u.push(uf_1);
        } catch (e) {
          this.ondata(e, null, null);
        }
      };
      Zip2.prototype.end = function() {
        var _this = this;
        if (this.d & 2) {
          this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, null);
          return;
        }
        if (this.d)
          this.e();
        else
          this.u.push({
            r: function() {
              if (!(_this.d & 1))
                return;
              _this.u.splice(-1, 1);
              _this.e();
            },
            t: function() {
            }
          });
        this.d = 3;
      };
      Zip2.prototype.e = function() {
        var bt = 0, l = 0, tl = 0, p = 0;
        for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
          var f = _a2[_i];
          tl += 46 + f.f.length + exfl(f.extra) + z64es(f.size, f.c, p) + (f.o ? f.o.length : 0), p += f.b;
        }
        var out = new u8(tl + zfl(this.u.length, p));
        for (var _b2 = 0, _c = this.u; _b2 < _c.length; _b2++) {
          var f = _c[_b2];
          bt = wzh(out, bt, f, f.f, f.u, f.c, l, f.o), l += f.b;
        }
        wzf(out, bt, p, this.u.length, tl, l);
        this.ondata(null, out, true);
        this.d = 2;
      };
      Zip2.prototype.terminate = function() {
        for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
          var f = _a2[_i];
          f.t();
        }
        this.d = 2;
      };
      return Zip2;
    })();
    exports2.Zip = Zip;
    function zip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      var r = /* @__PURE__ */ Object.create(null);
      fltn(data, "", r, opts);
      var k = Object.keys(r);
      var lft = k.length, o = 0, tot = 0;
      var slft = lft, files = new Array(lft);
      var term = [];
      var tAll = function() {
        for (var i3 = 0; i3 < term.length; ++i3)
          term[i3]();
      };
      var cbd = function(a, b) {
        mt(function() {
          cb(a, b);
        });
      };
      mt(function() {
        cbd = cb;
      });
      var cbf = function() {
        var out = new u8(tot + zfl(slft, o)), oe = o, cdl = tot - o;
        for (var i3 = 0; i3 < slft; ++i3) {
          var f = files[i3];
          try {
            out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
            o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
          } catch (e) {
            return cbd(e, null);
          }
        }
        wzf(out, o, 0, files.length, cdl, oe);
        cbd(null, out);
      };
      if (!lft)
        cbf();
      var _loop_1 = function(i3) {
        var fn = k[i3];
        var _a2 = r[fn], file = _a2[0], p = _a2[1];
        var c = crc(), size = file.length;
        c.p(file);
        var f = strToU8(fn), s = f.length;
        var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
        var exl;
        var compression = p.level == 0 ? 0 : 8;
        var cbl = function(e, d) {
          if (e) {
            i3 = slft;
            tAll();
            cbd(e, null);
          } else {
            var l = d.length;
            files[i3] = mrg(p, {
              size,
              crc: c.d(),
              c: d,
              f,
              m,
              u: s != fn.length || m && com.length != ms,
              o,
              compression
            });
            var linc = 30 + s + exl + z64es(size, l, -1) + l;
            tot += linc + 46 + s + exl + z64es(size, l, o) + ms;
            o += linc;
            if (!--lft)
              cbf();
          }
        };
        try {
          exl = exfl(p.extra);
          if (s > 65535)
            err(11);
          if (ms > 65535)
            err(15);
          if (!compression)
            cbl(null, file);
          else if (size < 16e4)
            mt(function() {
              try {
                cbl(null, deflateSync(file, p));
              } catch (e) {
                cbl(e, null);
              }
            });
          else
            term.push(deflate(file, p, cbl));
        } catch (e) {
          cbl(e, null);
        }
        out_i_1 = i3;
      };
      var out_i_1;
      for (var i2 = 0; i2 < slft; ++i2) {
        _loop_1(i2);
        i2 = out_i_1;
      }
      return tAll;
    }
    function zipSync2(data, opts) {
      if (!opts)
        opts = {};
      var r = /* @__PURE__ */ Object.create(null);
      var files = [];
      fltn(data, "", r, opts);
      var o = 0;
      var tot = 0;
      for (var fn in r) {
        var _a2 = r[fn], file = _a2[0], p = _a2[1];
        var compression = p.level == 0 ? 0 : 8;
        var f = strToU8(fn), s = f.length;
        var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
        var exl = exfl(p.extra);
        if (s > 65535)
          err(11);
        if (ms > 65535)
          err(15);
        var d = compression ? deflateSync(file, p) : file, l = d.length;
        var c = crc();
        c.p(file);
        files.push(mrg(p, {
          size: file.length,
          crc: c.d(),
          c: d,
          f,
          m,
          u: s != fn.length || m && com.length != ms,
          o,
          compression
        }));
        var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
        tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
        o += linc;
      }
      var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
      for (var i2 = 0; i2 < files.length; ++i2) {
        var f = files[i2];
        out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
        o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
      }
      wzf(out, o, 0, files.length, cdl, oe);
      return out;
    }
    var UnzipPassThrough = /* @__PURE__ */ (function() {
      function UnzipPassThrough2() {
      }
      UnzipPassThrough2.prototype.push = function(chunk, final) {
        this.ondata(null, chunk, final);
      };
      UnzipPassThrough2.compression = 0;
      return UnzipPassThrough2;
    })();
    exports2.UnzipPassThrough = UnzipPassThrough;
    var UnzipInflate = /* @__PURE__ */ (function() {
      function UnzipInflate2() {
        var _this = this;
        this.i = new Inflate(function(dat, final) {
          _this.ondata(null, dat, final);
        });
      }
      UnzipInflate2.prototype.push = function(chunk, final) {
        try {
          this.i.push(chunk, final);
        } catch (e) {
          this.ondata(e, null, null);
        }
      };
      UnzipInflate2.compression = 8;
      return UnzipInflate2;
    })();
    exports2.UnzipInflate = UnzipInflate;
    var AsyncUnzipInflate = /* @__PURE__ */ (function() {
      function AsyncUnzipInflate2(_, sz) {
        var _this = this;
        if (sz < 32e4) {
          this.i = new Inflate(function(dat, final) {
            _this.ondata(null, dat, final);
          });
        } else {
          this.i = new AsyncInflate(function(err2, dat, final) {
            _this.ondata(err2, dat, final);
          });
          this.terminate = this.i.terminate;
        }
      }
      AsyncUnzipInflate2.prototype.push = function(chunk, final) {
        if (this.i.terminate)
          chunk = slc(chunk, 0);
        try {
          this.i.push(chunk, final);
        } catch (e) {
          this.ondata(e, null, null);
        }
      };
      AsyncUnzipInflate2.compression = 8;
      return AsyncUnzipInflate2;
    })();
    exports2.AsyncUnzipInflate = AsyncUnzipInflate;
    var Unzip = /* @__PURE__ */ (function() {
      function Unzip2(cb) {
        this.onfile = cb;
        this.k = [[]];
        this.o = {
          0: UnzipPassThrough
        };
        this.c = 0;
        this.p = et;
      }
      Unzip2.prototype.push = function(chunk, final) {
        var _this = this;
        if (!this.onfile)
          err(5);
        if (!this.p)
          err(4);
        for (; ; ) {
          if (this.c > 0) {
            var len = Math.min(this.c, chunk.length);
            var toAdd = chunk.subarray(0, len);
            this.c -= len;
            if (this.d)
              this.d.push(toAdd, !this.c);
            else
              this.k[0].push(toAdd);
            chunk = chunk.subarray(len);
            if (!chunk.length)
              break;
          } else {
            var f = 0, i2 = 0, is = void 0, buf = void 0;
            if (!this.p.length)
              buf = chunk;
            else if (!chunk.length)
              buf = this.p;
            else {
              buf = new u8(this.p.length + chunk.length);
              buf.set(this.p), buf.set(chunk, this.p.length);
            }
            var l = buf.length, oc = this.c, add = oc && this.d;
            var _loop_2 = function() {
              var sig = b4(buf, i2);
              if (sig == 67324752) {
                f = 1, is = i2;
                this_1.d = null;
                this_1.c = 0;
                var bf = b2(buf, i2 + 6), cmp_1 = b2(buf, i2 + 8), u = bf & 2048, dd = bf & 8, fnl = b2(buf, i2 + 26), es = b2(buf, i2 + 28);
                if (l > i2 + 30 + fnl + es) {
                  var chks_3 = [];
                  this_1.k[1] = this_1.k[0];
                  this_1.k[0] = chks_3;
                  f = 2;
                  var mtm = rzd(b4(buf, i2 + 10)), lsc = b4(buf, i2 + 18), lsu = b4(buf, i2 + 22);
                  var fn_1 = dzs(buf.subarray(i2 + 30, i2 += 30 + fnl), u, this_1.filenameDecoder);
                  var _a2 = z64hs(buf, i2, es, lsc, lsu, 0), sc_1 = _a2[0], su_1 = _a2[1], z64 = _a2[3];
                  if (dd)
                    sc_1 = -1 - z64;
                  i2 += es;
                  this_1.c = sc_1;
                  var d_1;
                  var file_1 = {
                    name: fn_1,
                    compression: cmp_1,
                    mtime: mtm,
                    start: function() {
                      if (!file_1.ondata)
                        err(5);
                      if (!sc_1)
                        file_1.ondata(null, et, true);
                      else {
                        var ctr = _this.o[cmp_1];
                        if (!ctr)
                          file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, null);
                        d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1);
                        d_1.ondata = function(err2, dat3, final2) {
                          file_1.ondata(err2, dat3, final2);
                        };
                        for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
                          var dat2 = chks_4[_i];
                          d_1.push(dat2, false);
                        }
                        if (_this.k[0] == chks_3 && _this.c)
                          _this.d = d_1;
                        else
                          d_1.push(et, true);
                      }
                    },
                    terminate: function() {
                      if (d_1 && d_1.terminate)
                        d_1.terminate();
                    }
                  };
                  if (sc_1 >= 0)
                    file_1.size = sc_1, file_1.originalSize = su_1;
                  this_1.onfile(file_1);
                }
                return "break";
              } else if (oc) {
                if (sig == 134695760) {
                  is = i2 += 12 + (oc == -2 && 8), f = 3, this_1.c = 0;
                  return "break";
                } else if (sig == 33639248) {
                  is = i2, f = 3, this_1.c = 0;
                  return "break";
                }
              }
            };
            var this_1 = this;
            for (; i2 < l - 4; ++i2) {
              var state_1 = _loop_2();
              if (state_1 === "break")
                break;
            }
            this.p = et;
            if (oc < 0) {
              var dat = f ? buf.subarray(0, is - 12 - (oc == -2 && 8) - (b4(buf, is - 16) == 134695760 && 4)) : buf.subarray(0, i2);
              if (add)
                add.push(dat, !!f);
              else
                this.k[+(f == 2)].push(dat);
            }
            chunk = buf.subarray(i2);
            if (f < 2) {
              this.p = chunk;
              break;
            }
          }
        }
        if (final) {
          if (this.c)
            err(13);
          this.p = null;
        }
      };
      Unzip2.prototype.register = function(decoder) {
        this.o[decoder.compression] = decoder;
      };
      return Unzip2;
    })();
    exports2.Unzip = Unzip;
    var mt = typeof queueMicrotask == "function" ? queueMicrotask : typeof setTimeout == "function" ? setTimeout : function(fn) {
      fn();
    };
    function unzip(data, opts, cb) {
      if (!cb)
        cb = opts, opts = {};
      if (typeof cb != "function")
        err(7);
      var term = [];
      var tAll = function() {
        for (var i3 = 0; i3 < term.length; ++i3)
          term[i3]();
      };
      var files = /* @__PURE__ */ Object.create(null);
      var cbd = function(a, b) {
        mt(function() {
          cb(a, b);
        });
      };
      mt(function() {
        cbd = cb;
      });
      var l = data.length;
      var e = l - 22;
      for (; b4(data, e) != 101010256; --e) {
        if (e < 0 || l - e > 65558) {
          cbd(err(13, 0, 1), null);
          return tAll;
        }
      }
      ;
      var lft = b2(data, e + 8);
      var o = b4(data, e + 16);
      if (b4(data, e - 20) == 117853008) {
        var ze = b8(data, e - 12);
        if (b4(data, ze) == 101075792) {
          lft = b4(data, ze + 32);
          o = b8(data, ze + 48);
        }
      }
      if (lft) {
        var slft_1 = lft;
        var fltr = opts && opts.filter;
        var fnd = opts && opts.filenameDecoder;
        var _loop_3 = function(i3) {
          var fn;
          var cbl = function(e2, d) {
            if (e2) {
              i3 = slft_1;
              tAll();
              cbd(e2, null);
            } else {
              if (d)
                files[fn] = d;
              if (!--lft)
                cbd(null, files);
            }
          };
          try {
            var _a2 = zh(data, o, fnd), c = _a2[0], mtm = _a2[1], sc_2 = _a2[2], su_2 = _a2[3], tfn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b_1 = slzh(data, off);
            fn = tfn;
            o = no;
            if (o > l || b_1 + sc_2 > l || c == 8 && su_2 > sc_2 * 1032)
              err(13);
            if (!fltr || fltr({
              name: fn,
              compression: c,
              mtime: mtm,
              attrs: ea,
              size: sc_2,
              originalSize: su_2
            })) {
              if (!c)
                cbl(null, slc(data, b_1, b_1 + sc_2));
              else if (c == 8) {
                if (su_2 < 524288 || sc_2 > 0.8 * su_2)
                  mt(function() {
                    try {
                      cbl(null, inflateSync(data.subarray(b_1, b_1 + sc_2), { out: new u8(su_2) }));
                    } catch (e2) {
                      cbl(e2, null);
                    }
                  });
                else
                  term.push(inflate(slc(data, b_1, b_1 + sc_2), { size: su_2, consume: true }, cbl));
              } else
                err(14, "unknown compression type " + c);
            } else
              cbl(null, null);
          } catch (e2) {
            cbl(e2, null);
          }
          out_i_2 = i3;
        };
        var out_i_2;
        for (var i2 = 0; i2 < slft_1; ++i2) {
          _loop_3(i2);
          i2 = out_i_2;
        }
      } else
        cbd(null, files);
      return tAll;
    }
    function unzipSync2(data, opts) {
      var files = /* @__PURE__ */ Object.create(null);
      var l = data.length;
      var e = l - 22;
      for (; b4(data, e) != 101010256; --e) {
        if (e < 0 || l - e > 65558)
          err(13);
      }
      ;
      var c = b2(data, e + 8);
      var o = b4(data, e + 16);
      if (b4(data, e - 20) == 117853008) {
        var ze = b8(data, e - 12);
        if (b4(data, ze) == 101075792) {
          c = b4(data, ze + 32);
          o = b8(data, ze + 48);
        }
      }
      if (!c)
        return files;
      var fltr = opts && opts.filter;
      var fnd = opts && opts.filenameDecoder;
      for (var i2 = 0; i2 < c; ++i2) {
        var _a2 = zh(data, o, fnd), c_1 = _a2[0], mtm = _a2[1], sc = _a2[2], su = _a2[3], fn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b = slzh(data, off);
        o = no;
        if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
          err(13);
        if (!fltr || fltr({
          name: fn,
          compression: c_1,
          mtime: mtm,
          attrs: ea,
          size: sc,
          originalSize: su
        })) {
          if (!c_1)
            files[fn] = slc(data, b, b + sc);
          else if (c_1 == 8)
            files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
          else
            err(14, "unknown compression type " + c_1);
        }
      }
      return files;
    }
  }
});

// shell/package.json
var require_package = __commonJS({
  "shell/package.json"(exports2, module2) {
    module2.exports = {
      name: "pathos-studio",
      productName: "Pathos Studio",
      version: "1.2.0",
      description: "A workshop for changing Pathos without touching the game.",
      main: "main.js",
      author: "Pathos",
      license: "UNLICENSED"
    };
  }
});

// shell/main.js
var { app, BrowserWindow, Menu, shell, protocol, net, ipcMain, dialog, safeStorage, screen } = require("electron");
var fs = require("fs");
var path = require("path");
var crypto = require("crypto");
var { pathToFileURL } = require("url");
var { zipSync, unzipSync } = require_node();
app.setName("Pathos Studio");
if (process.env.STUDIO_HOME) {
  app.setPath("appData", process.env.STUDIO_HOME);
  app.setPath("userData", path.join(process.env.STUDIO_HOME, "Pathos Studio"));
}
var ROOT = __dirname;
var VERSION = require_package().version;
var REPO = "xochiyoh/emotimart-updates";
var RAW = process.env.STUDIO_RAW || `https://raw.githubusercontent.com/${REPO}/main/`;
var API = process.env.STUDIO_API || "https://api.github.com";
var U = (...p) => path.join(app.getPath("userData"), ...p);
var GAME = () => path.join(app.getPath("appData"), "Emotimart");
protocol.registerSchemesAsPrivileged([{ scheme: "studio", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }, { scheme: "play", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
var newer = (a, b) => {
  const x = String(a || 0).split(".").map(Number), y = String(b || 0).split(".").map(Number);
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
};
var sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
var readJ = (f, d = null) => {
  try {
    return JSON.parse(fs.readFileSync(f, "utf8"));
  } catch {
    return d;
  }
};
var write = (f, b) => {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const t = f + ".tmp" + process.pid;
  fs.writeFileSync(t, b);
  for (let i = 0; ; i++) try {
    fs.renameSync(t, f);
    return;
  } catch (e) {
    if (i > 5) {
      fs.rmSync(t, { force: true });
      throw e;
    }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60);
  }
};
var safe = (s) => String(s).replace(/[^\w-]/g, "_").slice(0, 80);
var walk = (d, rel = "") => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name), rel + e.name + "/") : [rel + e.name]) : [];
var inside = (root, rel) => {
  const p = path.resolve(root, rel);
  return p === root || p.startsWith(path.resolve(root) + path.sep) ? p : null;
};
var uiDir = () => {
  const v = readJ(U("tool", "version.json"));
  return v && newer(v.version, VERSION) && fs.existsSync(U("tool", "index.html")) ? U("tool") : path.join(ROOT, "app");
};
var baseDir = () => {
  const a = readJ(U("base", "base.json")), b = readJ(path.join(ROOT, "base", "base.json"));
  return a && (!b || a.made > b.made) && fs.existsSync(U("base", "index.html")) ? U("base") : path.join(ROOT, "base");
};
var toolVersion = () => uiDir() === U("tool") ? readJ(U("tool", "version.json")).version : VERSION;
var asset = (rel) => {
  for (const d of [baseDir(), path.join(ROOT, "base")]) {
    const p = inside(d, rel);
    if (p && fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  }
  return null;
};
var ASSETS = () => [...new Set([path.join(ROOT, "base"), baseDir()].flatMap((d) => ["fonts", "voice", "sprites", "people", "city"].flatMap((s) => walk(path.join(d, s)).map((f) => s + "/" + f))))];
var games = /* @__PURE__ */ new Map();
var gameN = 0;
function serve() {
  protocol.handle("studio", (req) => {
    const rel = decodeURIComponent(new URL(req.url).pathname).replace(/^\/+/, "") || "index.html", p = inside(uiDir(), rel);
    if (!p || !fs.existsSync(p)) {
      const q = inside(path.join(ROOT, "app"), rel);
      return q && fs.existsSync(q) ? net.fetch(pathToFileURL(q).toString()) : new Response("Not here", { status: 404 });
    }
    return net.fetch(pathToFileURL(p).toString());
  });
  protocol.handle("play", (req) => {
    const u = new URL(req.url), rel = decodeURIComponent(u.pathname).replace(/^\/+/, "") || "index.html";
    if (rel === "index.html") {
      const h = games.get(u.host);
      return h ? new Response(h, { headers: { "content-type": "text/html; charset=utf-8" } }) : new Response("Gone", { status: 404 });
    }
    const p = asset(rel);
    return p ? net.fetch(pathToFileURL(p).toString()) : new Response("Not here", { status: 404 });
  });
}
var live = () => path.join(GAME(), "live");
var liveV = () => (readJ(path.join(live(), "version.json")) || {}).version || null;
var backs = () => readJ(U("here.json"), []);
function pushHere(html, info) {
  if (!fs.existsSync(GAME())) throw new Error("I can\u2019t find an installed copy of Pathos. Open the game once, then try again.");
  const stage = path.join(GAME(), "live-studio"), id = String(Date.now()), keep = U("before", id);
  fs.rmSync(stage, { recursive: true, force: true });
  if (fs.existsSync(live())) {
    fs.cpSync(live(), stage, { recursive: true });
    fs.cpSync(live(), keep, { recursive: true });
  } else {
    fs.mkdirSync(stage, { recursive: true });
    fs.mkdirSync(keep, { recursive: true });
    fs.writeFileSync(path.join(keep, ".none"), "");
  }
  for (const f of ASSETS()) {
    const from = asset(f), to = path.join(stage, f);
    if (!fs.existsSync(to) || fs.statSync(to).size !== fs.statSync(from).size || sha(fs.readFileSync(to)) !== sha(fs.readFileSync(from))) {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
    }
  }
  fs.writeFileSync(path.join(stage, "index.html"), html);
  fs.writeFileSync(path.join(stage, "version.json"), JSON.stringify({ version: info.version, notes: info.notes || "", studio: true }));
  swap(stage, live());
  const L = [{ id, at: Date.now(), version: info.version, before: (readJ(path.join(keep, "version.json")) || {}).version || null }, ...backs()];
  for (const x of L.splice(6)) fs.rmSync(U("before", x.id), { recursive: true, force: true });
  write(U("here.json"), JSON.stringify(L));
  return { version: info.version };
}
function swap(from, to) {
  const old = to + "-old";
  fs.rmSync(old, { recursive: true, force: true });
  try {
    if (fs.existsSync(to)) fs.renameSync(to, old);
    fs.renameSync(from, to);
  } catch (e) {
    if (!fs.existsSync(to) && fs.existsSync(old)) fs.renameSync(old, to);
    throw new Error("The game\u2019s files are in use. Close Pathos and try again.");
  }
  fs.rmSync(old, { recursive: true, force: true });
}
function undoHere() {
  const L = backs(), x = L.shift();
  if (!x) throw new Error("There\u2019s nothing to undo here.");
  const keep = U("before", x.id);
  if (fs.existsSync(path.join(keep, ".none"))) fs.rmSync(live(), { recursive: true, force: true });
  else {
    const stage = path.join(GAME(), "live-studio");
    fs.rmSync(stage, { recursive: true, force: true });
    fs.cpSync(keep, stage, { recursive: true });
    swap(stage, live());
  }
  fs.rmSync(keep, { recursive: true, force: true });
  write(U("here.json"), JSON.stringify(L));
  return { version: liveV() };
}
var exeName = process.platform === "win32" ? "Pathos.exe" : "Pathos";
function findGame() {
  const s = settings(), known = s.game;
  if (known && fs.existsSync(known)) return known;
  const homes = ["desktop", "downloads", "documents", "home"].map((k) => {
    try {
      return app.getPath(k);
    } catch {
      return null;
    }
  }).filter(Boolean);
  if (process.env.LOCALAPPDATA) homes.push(path.join(process.env.LOCALAPPDATA, "Programs"));
  if (process.env.ProgramFiles) homes.push(process.env.ProgramFiles);
  let n = 0;
  const look = (d, k) => {
    if (n++ > 4e3) return null;
    let L;
    try {
      L = fs.readdirSync(d, { withFileTypes: true });
    } catch {
      return null;
    }
    if (L.some((e) => e.isFile() && e.name === exeName)) return path.join(d, exeName);
    if (k) {
      for (const e of L) if (e.isDirectory() && !/^(\.|node_modules|AppData|Windows)/.test(e.name) && (k > 1 || /pathos|emotimart|game/i.test(e.name))) {
        const r = look(path.join(d, e.name), k - 1);
        if (r) return r;
      }
    }
    return null;
  };
  for (const h of homes) {
    const r = look(h, 2);
    if (r) {
      set("game", r);
      return r;
    }
  }
  return null;
}
async function launch(win) {
  let g = findGame();
  if (!g) {
    const r = await dialog.showOpenDialog(win, { title: "Where is Pathos?", message: "Choose Pathos.exe", properties: ["openFile"], filters: process.platform === "win32" ? [{ name: "Pathos", extensions: ["exe"] }] : [] });
    if (r.canceled || !r.filePaths[0]) return false;
    g = r.filePaths[0];
    set("game", g);
  }
  const e = await shell.openPath(g);
  if (e) {
    set("game", null);
    throw new Error("Windows couldn\u2019t open the game: " + e);
  }
  return true;
}
var S = null;
var settings = () => S || (S = readJ(U("settings.json"), {}));
var set = (k, v) => {
  const s = settings();
  if (v == null) delete s[k];
  else s[k] = v;
  write(U("settings.json"), JSON.stringify(s));
};
var session = null;
var keyFile = () => U("key.bin");
var theKey = () => {
  if (session) return session;
  try {
    return safeStorage.isEncryptionAvailable() ? safeStorage.decryptString(fs.readFileSync(keyFile())) : null;
  } catch {
    return null;
  }
};
async function gh(url, o = {}, key = theKey()) {
  if (!key) throw new Error("Connect the update channel first.");
  let r;
  try {
    r = await net.fetch(API + url, { method: o.method || "GET", headers: { accept: o.raw ? "application/vnd.github.raw" : "application/vnd.github+json", authorization: "Bearer " + key, "x-github-api-version": "2022-11-28", "user-agent": "Pathos-Studio", ...o.body ? { "content-type": "application/json" } : {} }, body: o.body ? JSON.stringify(o.body) : void 0, cache: "no-store" });
  } catch (e) {
    throw new Error("I couldn\u2019t reach GitHub. Check your connection and try again.");
  }
  if (r.status === 401) throw new Error("GitHub didn\u2019t accept the key. It may have expired. Disconnect, then connect again with a new one.");
  if (r.status === 403 || r.status === 404) throw new Error(o.method ? await whyNot(key, { j: await r.json().catch(() => ({})) }) : "GitHub wouldn\u2019t show me the updates with that key. Disconnect, then connect again with a new one.");
  if (r.status === 409 || r.status === 422) {
    const j = await r.json().catch(() => ({}));
    throw new Error("GitHub turned that down: " + (j.message || r.status));
  }
  if (!r.ok) throw new Error(`GitHub answered ${r.status}. Try again in a minute.`);
  return o.raw ? Buffer.from(await r.arrayBuffer()) : r.json();
}
var LOGIN = REPO.split("/")[0];
var NAME = REPO.split("/")[1];
var ghRaw = async (k, url, o = {}) => {
  let r;
  try {
    r = await net.fetch(API + url, { method: o.method || "GET", headers: { accept: "application/vnd.github+json", authorization: "Bearer " + k, "x-github-api-version": "2022-11-28", "user-agent": "Pathos-Studio", ...o.body ? { "content-type": "application/json" } : {} }, body: o.body ? JSON.stringify(o.body) : void 0, cache: "no-store" });
  } catch (e) {
    throw new Error("I couldn\u2019t reach GitHub. Check your connection and try again.");
  }
  return { ok: r.ok, s: r.status, h: (n) => r.headers.get(n), j: await r.json().catch(() => ({})) };
};
async function whyNot(k, w) {
  const me = await ghRaw(k, "/user"), who = me.ok && me.j.login, old = !/^github_pat_/.test(k), scopes = me.h("x-oauth-scopes") || "", repo = await ghRaw(k, `/repos/${REPO}`), said = w.j && w.j.message ? ` (GitHub said: ${w.j.message})` : "";
  if (who && who.toLowerCase() !== LOGIN.toLowerCase() && !(repo.ok && repo.j.permissions && repo.j.permissions.push)) return `That key belongs to the GitHub account \u201C${who}\u201D, but the updates belong to \u201C${LOGIN}\u201D. Sign out of GitHub, sign in as ${LOGIN}, and make the key there.`;
  if (repo.ok && repo.j.archived) return `The ${NAME} repository is archived, which locks it. Open it on GitHub, go to Settings, and choose Unarchive.`;
  if (old) return /\b(public_)?repo\b/.test(scopes) ? `GitHub won\u2019t let that key write to ${NAME}${said}.` : "That key was made without the \u201Cpublic_repo\u201D box ticked, so it can only look. Use the button in step 1: it ticks the box for you.";
  return `That key can see ${NAME} but not write to it. It\u2019s one of two things on the key\u2019s page: \u201CRepository access\u201D is still on \u201CPublic repositories\u201D, which is always look-only, or \u201CContents\u201D is still on \u201CRead-only\u201D. The quick key avoids both.`;
}
async function setKey(k0) {
  if (!k0) {
    session = null;
    fs.rmSync(keyFile(), { force: true });
    return null;
  }
  const m = /(github_pat_[A-Za-z0-9_]+|gh[a-z]_[A-Za-z0-9]+)/.exec(String(k0).replace(/\s+/g, "")), k = m && m[1];
  if (!k) throw new Error("That doesn\u2019t look like a GitHub key. It starts with ghp_ or github_pat_. Copy the whole thing with the copy button next to it.");
  const w = await ghRaw(k, `/repos/${REPO}/git/blobs`, { method: "POST", body: { content: "Pathos Studio checked that it can write here.", encoding: "utf-8" } });
  if (!w.ok) {
    if (w.s === 401) throw new Error("GitHub doesn\u2019t know that key. Part of it may be missing, or it\u2019s been deleted or run out. Make a new one and use the copy button next to it.");
    if (w.s === 429 || w.h("x-ratelimit-remaining") === "0") throw new Error("GitHub is asking us to slow down. Wait a few minutes and try again.");
    if (w.s === 403 || w.s === 404) throw new Error(await whyNot(k, w));
    throw new Error(`GitHub answered ${w.s}${w.j.message ? ": " + w.j.message : ""}. Try again in a minute.`);
  }
  session = k;
  if (safeStorage.isEncryptionAvailable()) write(keyFile(), safeStorage.encryptString(k));
  return true;
}
var feed = async () => {
  const r = await net.fetch(RAW + "update.json?t=" + Date.now(), { cache: "no-store" });
  if (!r.ok) throw new Error("No update list");
  const j = await r.json();
  return { version: j.version, notes: j.notes, date: j.date };
};
var readme = (v, n) => `# Pathos updates
Live update files for the installed Pathos app. The game checks \`update.json\` here and downloads changed files.
Current version: **${v}**. ${n || ""}
`;
async function commit(files, baseTree, parent, message, on) {
  const tree = [];
  let i = 0;
  for (const [p, b] of files) {
    on(files.length > 3 ? `Sending file ${++i} of ${files.length}` : "Sending the game");
    const x = await gh(`/repos/${REPO}/git/blobs`, { method: "POST", body: { content: Buffer.from(b).toString("base64"), encoding: "base64" } });
    tree.push({ path: p, mode: "100644", type: "blob", sha: x.sha });
  }
  on("Finishing");
  const t = await gh(`/repos/${REPO}/git/trees`, { method: "POST", body: { base_tree: baseTree, tree } }), c = await gh(`/repos/${REPO}/git/commits`, { method: "POST", body: { message, tree: t.sha, parents: [parent] } });
  await gh(`/repos/${REPO}/git/refs/heads/main`, { method: "PATCH", body: { sha: c.sha } });
  return c.sha;
}
var headOf = async () => {
  const h = await gh(`/repos/${REPO}/git/ref/heads/main`), c = await gh(`/repos/${REPO}/git/commits/${h.object.sha}`);
  return { head: h.object.sha, tree: c.tree.sha };
};
var manifest = async (ref) => JSON.parse((await gh(`/repos/${REPO}/contents/update.json?ref=${ref}`, { raw: 1 })).toString("utf8"));
async function pushAll(html, info, on) {
  on("Checking what\u2019s live now");
  const { head, tree } = await headOf(), old = await manifest(head);
  if (!newer(info.version, old.version)) throw new Error(`Version ${old.version} is already live. Pick a higher number.`);
  const body = Buffer.from(html, "utf8"), have = new Map((old.files || []).map((f) => [f.path, f])), send = [["index.html", body]];
  have.set("index.html", { path: "index.html", sha256: sha(body), size: body.length });
  for (const f of ASSETS()) {
    const b = fs.readFileSync(asset(f)), h = sha(b);
    if (!have.has(f) || have.get(f).sha256 !== h) {
      send.push([f, b]);
      have.set(f, { path: f, sha256: h, size: b.length });
    }
  }
  send.push(["update.json", JSON.stringify({ version: info.version, notes: info.notes || "", date: (/* @__PURE__ */ new Date()).toISOString(), files: [...have.values()], studio: toolVersion() }, null, 1)], ["README.md", readme(info.version, info.notes)]);
  const c = await commit(send, tree, head, `Pathos ${info.version}${info.notes ? ": " + info.notes : ""}`, on);
  const L = readJ(U("sent.json"), []);
  L.unshift({ version: info.version, commit: c, before: head, beforeVersion: old.version, at: Date.now() });
  write(U("sent.json"), JSON.stringify(L.slice(0, 40)));
  return { version: info.version };
}
async function undoAll(version, on) {
  const L = readJ(U("sent.json"), []), x = L.find((p) => !p.undone);
  if (!x) throw new Error("I don\u2019t have a record of a push to take back.");
  on("Fetching the earlier version");
  const { head } = await headOf(), c = await gh(`/repos/${REPO}/git/commits/${x.before}`), m = await manifest(x.before), now = await manifest(head), v = newer(version, now.version) ? version : now.version.split(".").map((n, i) => i === 2 ? +n + 1 : n).join("."), notes = `Back to how it was in ${m.version}.`;
  m.version = v;
  m.notes = notes;
  m.date = (/* @__PURE__ */ new Date()).toISOString();
  await commit([["update.json", JSON.stringify(m, null, 1)], ["README.md", readme(v, notes)]], c.tree.sha, head, `Pathos ${v}: ${notes}`, on);
  x.undone = v;
  write(U("sent.json"), JSON.stringify(L));
  return { version: v, notes };
}
var pull = async (f, t) => {
  const r = await net.fetch(RAW + f + "?t=" + Date.now(), { cache: "no-store" });
  if (!r.ok) return null;
  return t === "json" ? r.json() : Buffer.from(await r.arrayBuffer());
};
async function newBase() {
  const j = await pull("studio/base.json", "json").catch(() => null), have = readJ(path.join(baseDir(), "base.json"));
  return j && have && j.sha !== have.sha && j.made > have.made ? j : null;
}
async function getBase() {
  const j = await newBase();
  if (!j) return null;
  const b = await pull("studio/base.html");
  if (!b || sha(b) !== j.sha) throw new Error("The new version didn\u2019t download properly. Try again.");
  const s = U("base-new");
  fs.rmSync(s, { recursive: true, force: true });
  fs.mkdirSync(s, { recursive: true });
  fs.writeFileSync(path.join(s, "index.html"), b);
  for (const f of j.files || []) {
    const h = asset(f.path);
    if (h && sha(fs.readFileSync(h)) === f.sha256) continue;
    const x = await pull(f.path);
    if (!x || sha(x) !== f.sha256) throw new Error("The new version didn\u2019t download properly. Try again.");
    fs.mkdirSync(path.dirname(path.join(s, f.path)), { recursive: true });
    fs.writeFileSync(path.join(s, f.path), x);
  }
  if (fs.existsSync(U("base"))) fs.cpSync(U("base"), s, { recursive: true, force: false, errorOnExist: false });
  fs.writeFileSync(path.join(s, "base.json"), JSON.stringify(j));
  swapDir(s, U("base"));
  return j;
}
var swapDir = (a, b) => {
  fs.rmSync(b, { recursive: true, force: true });
  fs.renameSync(a, b);
};
async function newTool(win) {
  const j = await pull("studio/tool.json", "json").catch(() => null);
  if (!j || !newer(j.version, toolVersion())) return;
  const s = U("tool-new");
  fs.rmSync(s, { recursive: true, force: true });
  for (const f of j.files) {
    if (!inside(s, f.path)) return;
    const b = await pull("studio/app/" + f.path);
    if (!b || sha(b) !== f.sha256) return;
    const p = path.join(s, f.path);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, b);
  }
  fs.writeFileSync(path.join(s, "version.json"), JSON.stringify({ version: j.version }));
  swapDir(s, U("tool"));
  if (!win.isDestroyed()) win.webContents.send("ev", "updated", j.version);
}
function toolFile(bytes) {
  let z;
  try {
    z = unzipSync(new Uint8Array(bytes));
  } catch {
    throw new Error("That isn\u2019t a studio update.");
  }
  const m = z["tool.json"] && JSON.parse(Buffer.from(z["tool.json"]).toString("utf8"));
  if (!m || m.kind !== "pathos-studio") throw new Error("That isn\u2019t a studio update.");
  if (!newer(m.version, toolVersion())) throw new Error(`You already have ${toolVersion()}.`);
  const s = U("tool-new");
  fs.rmSync(s, { recursive: true, force: true });
  for (const f of m.files) {
    const p = inside(s, f.path), b = z["app/" + f.path];
    if (!p || !b || sha(b) !== f.sha256) throw new Error("That update file is damaged.");
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, b);
  }
  fs.writeFileSync(path.join(s, "version.json"), JSON.stringify({ version: m.version }));
  swapDir(s, U("tool"));
  return m.version;
}
var PF = (id) => U("projects", safe(id) + ".json");
var SD = (id) => U("kept", safe(id));
var API_ = {
  projects: () => walk(U("projects")).filter((f) => /\.json$/.test(f)).map((f) => readJ(U("projects", f))).filter(Boolean),
  save: (p) => {
    write(PF(p.id), JSON.stringify(p));
  },
  remove: (id) => {
    const t = U("removed");
    fs.mkdirSync(t, { recursive: true });
    if (fs.existsSync(PF(id))) fs.renameSync(PF(id), path.join(t, `${safe(id)}-${Date.now()}.json`));
  },
  snaps: (id) => walk(SD(id)).filter((f) => /\.json$/.test(f)).map((f) => readJ(path.join(SD(id), f))).filter(Boolean).sort((a, b) => b.at - a.at),
  snap: (s) => {
    write(path.join(SD(s.of), s.at + ".json"), JSON.stringify(s));
  },
  dropSnap: (s) => {
    fs.rmSync(path.join(SD(s.of), s.at + ".json"), { force: true });
  },
  get: (k) => settings()["ui." + k] ?? null,
  set: (k, v) => set("ui." + k, v),
  base: () => ({ html: fs.readFileSync(path.join(baseDir(), "index.html"), "utf8"), info: readJ(path.join(baseDir(), "base.json")) }),
  setBase: (b) => {
    const s = U("base-new");
    fs.rmSync(s, { recursive: true, force: true });
    fs.mkdirSync(s, { recursive: true });
    if (fs.existsSync(U("base"))) fs.cpSync(U("base"), s, { recursive: true });
    fs.writeFileSync(path.join(s, "index.html"), b.html);
    fs.writeFileSync(path.join(s, "base.json"), JSON.stringify({ ...b.info, sha: sha(Buffer.from(b.html, "utf8")), size: Buffer.byteLength(b.html), made: b.info.made || (/* @__PURE__ */ new Date()).toISOString() }));
    swapDir(s, U("base"));
    return readJ(U("base", "base.json"));
  },
  pack: () => {
    const p = path.join(uiDir(), "people.pack");
    return fs.readFileSync(fs.existsSync(p) ? p : path.join(ROOT, "app", "people.pack"));
  },
  play: (html) => {
    const id = "g" + ++gameN;
    games.set(id, html);
    for (const k of [...games.keys()].slice(0, -4)) games.delete(k);
    return `play://${id}/index.html`;
  },
  saveFile: async (win, name, data) => {
    const r = await dialog.showSaveDialog(win, { defaultPath: path.join(settings().last || app.getPath("documents"), name) });
    if (r.canceled || !r.filePath) return null;
    fs.writeFileSync(r.filePath, typeof data === "string" ? data : Buffer.from(data));
    set("last", path.dirname(r.filePath));
    return path.basename(r.filePath);
  },
  exportZip: async (win, html, info) => {
    const files = { "index.html": new Uint8Array(Buffer.from(html, "utf8")) };
    for (const f of ASSETS()) files[f] = [new Uint8Array(fs.readFileSync(asset(f))), { level: 0 }];
    return API_.saveFile(win, `Pathos ${info.version} for itch.zip`, zipSync(files, { level: 6 }));
  },
  file: (rel) => {
    const p = asset(rel);
    return p ? fs.readFileSync(p) : null;
  },
  open: (u) => {
    if (/^https:\/\//.test(u)) shell.openExternal(u);
  },
  target: () => ({ found: fs.existsSync(GAME()), version: liveV(), undo: backs().length > 0 }),
  pushHere,
  undoHere,
  feed,
  key: () => theKey() ? true : null,
  setKey,
  pushAll,
  undoAll,
  launch,
  newBase,
  getBase,
  toolFile,
  tool: () => ({ version: toolVersion(), shell: VERSION })
};
var WIN = /* @__PURE__ */ new Set(["saveFile", "exportZip", "launch"]);
var STEP = { pushAll: 2, undoAll: 1 };
function wire(win) {
  const ok = (e) => e.senderFrame && e.senderFrame.url.startsWith("studio://app/") && e.sender === win.webContents;
  ipcMain.handle("api", async (e, name, args) => {
    if (!ok(e) || !Object.hasOwn(API_, name)) return { error: "Not allowed" };
    const on = (t) => {
      if (!win.isDestroyed()) win.webContents.send("ev", "step", t);
    };
    try {
      const a = WIN.has(name) ? [win, ...args] : name in STEP ? [...args.slice(0, STEP[name]), on] : args;
      return { v: await API_[name](...a) };
    } catch (x) {
      return { error: x.message || String(x) };
    }
  });
}
function open() {
  const b = settings().win || {}, fits = b.width && screen.getAllDisplays().some((d) => b.x < d.bounds.x + d.bounds.width - 100 && b.x + b.width > d.bounds.x + 100 && b.y >= d.bounds.y - 10 && b.y < d.bounds.y + d.bounds.height - 60), win = new BrowserWindow({ width: 1480, height: 920, ...fits ? b : {}, minWidth: 900, minHeight: 600, backgroundColor: "#17111a", title: "Pathos Studio", autoHideMenuBar: true, show: false, icon: path.join(ROOT, "icon.png"), webPreferences: { preload: path.join(ROOT, "preload.js"), additionalArguments: ["--studio=" + toolVersion()], contextIsolation: true, sandbox: true, nodeIntegration: false, autoplayPolicy: "no-user-gesture-required", backgroundThrottling: false } });
  Menu.setApplicationMenu(null);
  wire(win);
  win.once("ready-to-show", () => {
    if (b.max) win.maximize();
    win.show();
  });
  win.loadURL("studio://app/index.html");
  win.webContents.setWindowOpenHandler(({ url }) => {
    API_.open(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (e, u) => {
    if (!u.startsWith("studio://app/")) e.preventDefault();
  });
  win.webContents.on("before-input-event", (e, i) => {
    if (i.type !== "keyDown") return;
    if (i.key === "F11") win.setFullScreen(!win.isFullScreen());
    if (i.key === "F12" && i.control && i.shift) win.webContents.toggleDevTools();
    if (i.control && (i.key === "=" || i.key === "+" || i.key === "-" || i.key === "0")) {
      const z = i.key === "0" ? 0 : win.webContents.getZoomLevel() + (i.key === "-" ? -0.5 : 0.5);
      win.webContents.setZoomLevel(Math.max(-3, Math.min(3, z)));
      e.preventDefault();
    }
  });
  let done = false;
  win.on("close", (e) => {
    if (!win.isMinimized()) set("win", { ...win.getNormalBounds(), max: win.isMaximized() });
    if (done) return;
    e.preventDefault();
    win.webContents.send("ev", "flush");
    const end = () => {
      if (!done) {
        done = true;
        if (!win.isDestroyed()) win.close();
      }
    };
    ipcMain.once("flushed", end);
    setTimeout(end, 1500);
  });
  setTimeout(() => newTool(win).catch(() => {
  }), 6e3);
  return win;
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  let W = null;
  app.on("second-instance", () => {
    if (W) {
      if (W.isMinimized()) W.restore();
      W.focus();
    }
  });
  app.whenReady().then(() => {
    serve();
    W = open();
  });
  app.on("window-all-closed", () => app.quit());
}

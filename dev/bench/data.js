window.BENCHMARK_DATA = {
  "lastUpdate": 1798282014422,
  "repoUrl": "https://github.com/hkust-taco/mlscript",
  "entries": {
    "Time": [
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea0f8030f31959b9fe446cc4b89587e7ea05ba08",
          "message": "Track compiler performance on a self-hosted runner (#659)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-11T09:47:53+08:00",
          "tree_id": "d43e659d7d54df0544d543af40241c4e2819fadb",
          "url": "https://github.com/hkust-taco/mlscript/commit/ea0f8030f31959b9fe446cc4b89587e7ea05ba08"
        },
        "date": 1796954004199,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5962.98,
            "range": "5949.49 .. 5981.74",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5824.65,
            "range": "5796.13 .. 5841.96",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1556.05,
            "range": "1493.08 .. 1762.22",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7228.95,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6020.29,
            "range": "5975.94 .. 6109.26",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.11,
            "range": "161.96 .. 171.26",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5666.88,
            "range": "5656.97 .. 5737.0",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5517.44,
            "range": "5508.96 .. 5588.85",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1397.89,
            "range": "1315.3 .. 1606.55",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6495.18,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5439.08,
            "range": "5345.22 .. 5461.51",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 374.46,
            "range": "373.67 .. 383.72",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2732.79,
            "range": "2709.26 .. 2742.9",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1731.45,
            "range": "1717.8 .. 1741.99",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "266da4b18480f260637f38c04ce99983dbfcbe2e",
          "message": "Publish a dashboard page and a new comment for every PR performance run (#660)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-12T11:26:15+08:00",
          "tree_id": "f8cd5a89d1e0a46ea7133b2fec54ce1616325bcb",
          "url": "https://github.com/hkust-taco/mlscript/commit/266da4b18480f260637f38c04ce99983dbfcbe2e"
        },
        "date": 1797046247107,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6039.52,
            "range": "6001.31 .. 6042.07",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5887.32,
            "range": "5806.48 .. 5895.4",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1572.05,
            "range": "1498.26 .. 1766.91",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7359.33,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6100.01,
            "range": "6074.29 .. 6209.87",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 165.74,
            "range": "163.33 .. 171.94",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5720.36,
            "range": "5645.64 .. 5745.53",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5575.13,
            "range": "5496.22 .. 5591.48",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1443.91,
            "range": "1359.69 .. 1628.76",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6648.84,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5560.59,
            "range": "5484.63 .. 5593.07",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 382.44,
            "range": "375.81 .. 388.13",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2752,
            "range": "2730.06 .. 2765.23",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1766.21,
            "range": "1762.72 .. 1777.68",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b10020325599044f8985155687a96fa342390a27",
          "message": "Preserve call annotations on captured local getters (#666)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-12T12:41:35+08:00",
          "tree_id": "07424f031a75b1bb1f055f7b77bb48bea8ab1e4d",
          "url": "https://github.com/hkust-taco/mlscript/commit/b10020325599044f8985155687a96fa342390a27"
        },
        "date": 1797051544215,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5903.06,
            "range": "5900.55 .. 5937.39",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5749.69,
            "range": "5747.35 .. 5794.21",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1568.27,
            "range": "1518.69 .. 1744.73",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7121.51,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5995.76,
            "range": "5962.08 .. 6231.22",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.38,
            "range": "163.12 .. 172.94",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5590.42,
            "range": "5575.38 .. 5664.47",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5450.91,
            "range": "5434.99 .. 5524.03",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1419.28,
            "range": "1338.99 .. 1610.82",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6467.7,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5441.59,
            "range": "5321.89 .. 5461.01",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 374.17,
            "range": "372.84 .. 375.59",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2708.73,
            "range": "2692.79 .. 2717.51",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1715.34,
            "range": "1712.49 .. 1748.7",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8041c7ada123e3c94aa8df2a2505993d3d0776a",
          "message": "Cover source-level try and finally unwinding in MLscript 0.3.x (#678)\n\nExercise source cleanup directly on normal and abrupt exits, including nested exceptions.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-12T16:57:41+08:00",
          "tree_id": "639881543dd867b6f0232e6edae4bcd0f3c66e39",
          "url": "https://github.com/hkust-taco/mlscript/commit/a8041c7ada123e3c94aa8df2a2505993d3d0776a"
        },
        "date": 1797067197394,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6029.04,
            "range": "6004.1 .. 6030.42",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5875.94,
            "range": "5842.07 .. 5886.74",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1572.08,
            "range": "1505.54 .. 1729.2",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7378.12,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6252.37,
            "range": "6109.71 .. 6270.05",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 166.61,
            "range": "165.24 .. 175.03",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5757.56,
            "range": "5718.22 .. 5769.05",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5591.97,
            "range": "5564.58 .. 5619.59",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1441.86,
            "range": "1371.84 .. 1632.51",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6596.7,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5549.35,
            "range": "5539.16 .. 5591.06",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 376.38,
            "range": "375.2 .. 378.13",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2768.68,
            "range": "2749.41 .. 2797.29",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1768.29,
            "range": "1755.0 .. 1772.23",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ddfe6efa8cb283150afb26f2c9bb8c4d5800183",
          "message": "Preserve JavaScript module initializer effects without top-level returns (#674)\n\nAdapt the compiler work from hkust-taco/mlscript#367 by Luyu Cheng and contributors.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-12T17:02:17+08:00",
          "tree_id": "2420f39764736f8ca0f404bffa95b314d865625b",
          "url": "https://github.com/hkust-taco/mlscript/commit/3ddfe6efa8cb283150afb26f2c9bb8c4d5800183"
        },
        "date": 1797067917095,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5952.52,
            "range": "5935.14 .. 5974.57",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5813.55,
            "range": "5769.5 .. 5829.34",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1552.54,
            "range": "1456.47 .. 1772.78",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7209.1,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6140.08,
            "range": "5991.47 .. 6354.23",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.44,
            "range": "161.82 .. 171.56",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5667.15,
            "range": "5626.6 .. 5667.66",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5524.61,
            "range": "5486.72 .. 5526.78",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1416.87,
            "range": "1355.3 .. 1586.45",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6482.38,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5428.33,
            "range": "5325.83 .. 5476.78",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 374.41,
            "range": "373.76 .. 376.28",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2712.85,
            "range": "2709.34 .. 2754.71",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1730.59,
            "range": "1721.74 .. 1734.48",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b05ded875764c687968263e6fafdd47e25dd462d",
          "message": "Keep cross-file calls when the inliner cannot link a captured local (#686)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-12T19:27:23+08:00",
          "tree_id": "d3e7047f8b588e59e1ec2d931775f1efacacf831",
          "url": "https://github.com/hkust-taco/mlscript/commit/b05ded875764c687968263e6fafdd47e25dd462d"
        },
        "date": 1797075120535,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5994.35,
            "range": "5949.3 .. 6155.81",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5853.63,
            "range": "5803.95 .. 6004.52",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1583.96,
            "range": "1503.04 .. 1787.19",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7230.65,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6200.35,
            "range": "6148.42 .. 6224.89",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.29,
            "range": "162.81 .. 172.71",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5685.63,
            "range": "5672.67 .. 5725.57",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5544.14,
            "range": "5521.18 .. 5577.54",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1418.38,
            "range": "1364.48 .. 1641.94",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6567.86,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5551.79,
            "range": "5407.92 .. 5590.65",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 380.51,
            "range": "374.53 .. 383.16",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2743.46,
            "range": "2734.61 .. 2768.39",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1760.5,
            "range": "1756.74 .. 1765.27",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "OpenAI Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "OpenAI Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "e6aac97ecdcf13b57329c89f63d7511b25d6be3d",
          "message": "Use the shared Prelude module for Wasm intrinsic paths\n\nLower the wasm namespace to a member reference that both backends recognize across compilation units. This keeps inlined instructions independent of file-local temporaries and lets the cross-file inliner reject all captured temporaries without a Wasm exception.\n\nGive the worksheet host its own JavaScript binding for the support library and refresh debug output affected by the removed symbol allocation.",
          "timestamp": "2026-12-12T20:06:18+08:00",
          "tree_id": "7dafe7237bbb684f3935f1e7b05c8e9f98d8363b",
          "url": "https://github.com/hkust-taco/mlscript/commit/e6aac97ecdcf13b57329c89f63d7511b25d6be3d"
        },
        "date": 1797077490145,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5938.41,
            "range": "5923.78 .. 6004.93",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5792.13,
            "range": "5770.17 .. 5834.51",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1577.22,
            "range": "1502.99 .. 1780.82",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7163.07,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6048.26,
            "range": "5989.55 .. 6207.68",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.76,
            "range": "162.63 .. 172.87",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5699.16,
            "range": "5692.12 .. 5736.46",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5556.89,
            "range": "5548.96 .. 5595.27",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1436.32,
            "range": "1380.86 .. 1626.95",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6545.12,
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5508.63,
            "range": "5404.24 .. 5533.53",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 375.18,
            "range": "374.06 .. 380.51",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2758.38,
            "range": "2742.5 .. 2775.21",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1752.65,
            "range": "1748.2 .. 1840.21",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19f379d29fd8529cccf08e867bcba31d01cc6983",
          "message": "Reduce noise in the performance measurements (#687)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-12T21:01:40+08:00",
          "tree_id": "919e7e024d63989b4e7e1ca2d874db70dfd3be7f",
          "url": "https://github.com/hkust-taco/mlscript/commit/19f379d29fd8529cccf08e867bcba31d01cc6983"
        },
        "date": 1797081083699,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5933.25,
            "range": "5836.36 .. 5960.85",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5777.5,
            "range": "5683.72 .. 5802.47",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1563.24,
            "range": "1500.17 .. 1774.11",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7276.12,
            "range": "7152.06 .. 7432.2",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6079.25,
            "range": "5990.51 .. 6204.67",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.8,
            "range": "161.93 .. 174.57",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5674.93,
            "range": "5634.89 .. 5753.43",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5514.41,
            "range": "5480.38 .. 5586.11",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1423.29,
            "range": "1346.56 .. 1646.21",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6577.57,
            "range": "6541.15 .. 6665.28",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5519.47,
            "range": "5399.31 .. 5587.16",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.26,
            "range": "375.17 .. 381.21",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2733.37,
            "range": "2722.21 .. 2780.37",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1757.41,
            "range": "1745.5 .. 1757.65",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae08dbd1306400cc9e0992e229da9c803631a3ab",
          "message": "Defer Node builtin loading in the quotation library (#677)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-12T22:33:18+08:00",
          "tree_id": "be2152733cd08a070cb6f744b33a081e29ba23f7",
          "url": "https://github.com/hkust-taco/mlscript/commit/ae08dbd1306400cc9e0992e229da9c803631a3ab"
        },
        "date": 1797086812870,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5975.52,
            "range": "5964.91 .. 5985.27",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5815.45,
            "range": "5790.0 .. 5818.12",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1578.99,
            "range": "1508.13 .. 1816.77",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7283.26,
            "range": "7206.27 .. 7301.06",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6098.58,
            "range": "6005.29 .. 6234.46",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.86,
            "range": "161.36 .. 176.35",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5633,
            "range": "5615.34 .. 5679.73",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5480.36,
            "range": "5442.33 .. 5529.47",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1435.9,
            "range": "1358.26 .. 1638.29",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6622.8,
            "range": "6614.5 .. 6711.4",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5545.1,
            "range": "5404.29 .. 5680.4",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.54,
            "range": "374.95 .. 386.42",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2748.9,
            "range": "2720.89 .. 2756.52",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1755.15,
            "range": "1732.37 .. 1765.55",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "352f73ab8bc46de25879fb1bf372ea94804f6741",
          "message": "Resolve module sources and output paths per compiler session (#679)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-14T22:02:00+08:00",
          "tree_id": "008e8a4762d10d0f6ba0f98987f2a38c251f1c4e",
          "url": "https://github.com/hkust-taco/mlscript/commit/352f73ab8bc46de25879fb1bf372ea94804f6741"
        },
        "date": 1797257505679,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5942.31,
            "range": "5938.37 .. 5962.16",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5789.21,
            "range": "5788.94 .. 5791.16",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1597.88,
            "range": "1494.08 .. 1806.82",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7344.12,
            "range": "7241.2 .. 7358.14",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6148.57,
            "range": "6058.54 .. 6231.99",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 165.73,
            "range": "163.58 .. 176.09",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5713.1,
            "range": "5709.05 .. 5729.59",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5557,
            "range": "5552.97 .. 5570.03",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1449.57,
            "range": "1368.62 .. 1649.91",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6649.03,
            "range": "6595.64 .. 6979.94",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5587.61,
            "range": "5425.78 .. 5824.63",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.28,
            "range": "376.09 .. 380.76",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2785.24,
            "range": "2756.24 .. 2811.33",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1767.38,
            "range": "1736.89 .. 1798.73",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e74d32b2728f9479726a716a69e6c83e9c798c8c",
          "message": "Resolve host packages, Node builtins and HTTP imports (#680)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-15T10:34:59+08:00",
          "tree_id": "f2689f4e08ecdf65b11ecbca848fd68bde98c78d",
          "url": "https://github.com/hkust-taco/mlscript/commit/e74d32b2728f9479726a716a69e6c83e9c798c8c"
        },
        "date": 1797302692114,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5944.78,
            "range": "5892.16 .. 6019.11",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5790.33,
            "range": "5740.71 .. 5853.35",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1603.92,
            "range": "1516.36 .. 1773.27",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7229.44,
            "range": "7134.28 .. 7331.38",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6098.94,
            "range": "6010.54 .. 6305.14",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 165.25,
            "range": "162.71 .. 175.21",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5693.84,
            "range": "5679.42 .. 5733.11",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5516.7,
            "range": "5516.63 .. 5559.79",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1454.72,
            "range": "1364.33 .. 1627.58",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6651.18,
            "range": "6597.66 .. 6684.0",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5546.06,
            "range": "5428.28 .. 5695.49",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.73,
            "range": "375.9 .. 385.9",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2734.34,
            "range": "2721.14 .. 2734.44",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1756.97,
            "range": "1755.99 .. 1775.14",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18a5cf2e132473640b881a4660f0630ae9ad6ba1",
          "message": "Measure warm JVM compilation after 40 warm-ups and streamline regression checks (#689)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-15T14:21:50+08:00",
          "tree_id": "693f5f4862c379913a1a3b4b6cb06227e9c0aed1",
          "url": "https://github.com/hkust-taco/mlscript/commit/18a5cf2e132473640b881a4660f0630ae9ad6ba1"
        },
        "date": 1797316467582,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6000.13,
            "range": "5972.47 .. 6012.93",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5835.95,
            "range": "5816.09 .. 5849.69",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1597.47,
            "range": "1505.4 .. 1790.76",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1411.21,
            "range": "1378.07 .. 1443.82",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7302.63,
            "range": "7157.52 .. 7577.56",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6114.39,
            "range": "5996.56 .. 6351.73",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.08,
            "range": "162.27 .. 177.14",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5708.21,
            "range": "5682.94 .. 5771.22",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5558.26,
            "range": "5515.88 .. 5612.45",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1465.18,
            "range": "1373.28 .. 1688.88",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1321.38,
            "range": "1268.11 .. 1373.9",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6596.26,
            "range": "6576.29 .. 6677.63",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5533.31,
            "range": "5421.85 .. 5546.2",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 376.58,
            "range": "374.91 .. 381.07",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2752.94,
            "range": "2715.64 .. 2756.71",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1750.66,
            "range": "1740.92 .. 1762.42",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d0374f57714bda4b6a8bf7bcc40fb7e66d62654",
          "message": "Preserve named and namespace imports through code generation (#681)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-15T20:58:22+08:00",
          "tree_id": "e6ded1798c7516ccc8c527d4abec2c8efe3e243e",
          "url": "https://github.com/hkust-taco/mlscript/commit/7d0374f57714bda4b6a8bf7bcc40fb7e66d62654"
        },
        "date": 1797340273518,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6010.28,
            "range": "5947.92 .. 6141.37",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5857.24,
            "range": "5784.74 .. 5965.63",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1585.73,
            "range": "1538.48 .. 1799.01",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1435.15,
            "range": "1399.93 .. 1462.1",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7262.66,
            "range": "7228.08 .. 7385.67",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6189.64,
            "range": "6107.43 .. 6343.7",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 166.07,
            "range": "163.02 .. 177.28",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5663.25,
            "range": "5647.07 .. 5712.46",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5502.84,
            "range": "5495.35 .. 5558.98",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1462.53,
            "range": "1382.66 .. 1663.4",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1314.41,
            "range": "1278.3 .. 1376.04",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6664.33,
            "range": "6622.91 .. 6675.29",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5592.33,
            "range": "5488.54 .. 5710.34",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.23,
            "range": "376.32 .. 387.84",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2759.56,
            "range": "2753.4 .. 2772.51",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1747.76,
            "range": "1746.82 .. 1753.41",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56c8bc23a7ac1d5cf700214deb1627d865bfc8fa",
          "message": "Connect each dashboard series to its first measured PR commit (#690)\n\nSkip leading gaps between the recorded baseline and the first PR sample of each metric. Preserve later breaks and the original positions of all markers.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-15T20:59:13+08:00",
          "tree_id": "e814e80f8eea67c3d7b01d9d3caff83d122d5df5",
          "url": "https://github.com/hkust-taco/mlscript/commit/56c8bc23a7ac1d5cf700214deb1627d865bfc8fa"
        },
        "date": 1797341036805,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6003.79,
            "range": "6003.57 .. 6018.04",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5852.65,
            "range": "5849.73 .. 5853.24",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1581.42,
            "range": "1509.51 .. 1792.25",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1422.21,
            "range": "1388.32 .. 1467.18",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7384.47,
            "range": "7353.96 .. 7463.18",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6179.04,
            "range": "6101.78 .. 6336.91",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 166.65,
            "range": "162.91 .. 177.94",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5636.43,
            "range": "5604.8 .. 5718.55",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5484.42,
            "range": "5447.19 .. 5569.89",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1465.46,
            "range": "1371.05 .. 1654.46",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1298.18,
            "range": "1265.23 .. 1332.34",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6650.54,
            "range": "6649.17 .. 6679.2",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5617.78,
            "range": "5503.11 .. 5705.58",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.05,
            "range": "376.95 .. 386.7",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2727.68,
            "range": "2722.35 .. 2789.26",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1758.31,
            "range": "1748.85 .. 1767.48",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91f5a2b7748e640de5b53459f3ff3d1c1b3ded24",
          "message": "Expose a Scala.js compiler backed by host filesystem callbacks (#683)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-16T14:42:00+08:00",
          "tree_id": "68ba3b680994b12d42e01a4b3c52f5fae8d226ab",
          "url": "https://github.com/hkust-taco/mlscript/commit/91f5a2b7748e640de5b53459f3ff3d1c1b3ded24"
        },
        "date": 1797404081824,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5925,
            "range": "5861.93 .. 5964.28",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5774.03,
            "range": "5705.91 .. 5791.6",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1579.26,
            "range": "1515.68 .. 1782.82",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1430.73,
            "range": "1387.57 .. 1507.82",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7367.96,
            "range": "7245.2 .. 7430.14",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6150.29,
            "range": "6055.6 .. 6360.11",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.57,
            "range": "162.08 .. 174.16",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5706.71,
            "range": "5686.11 .. 5738.97",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5525.77,
            "range": "5519.8 .. 5580.48",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1438.17,
            "range": "1402.28 .. 1633.27",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1312.83,
            "range": "1286.46 .. 1342.27",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6607.57,
            "range": "6596.18 .. 6638.17",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5556.35,
            "range": "5427.41 .. 5703.07",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.09,
            "range": "375.62 .. 397.77",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2766.59,
            "range": "2748.31 .. 2848.4",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1756.9,
            "range": "1745.57 .. 1758.14",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f20e9c6191ecbb8f3f4ea139e9b65adf2f149c17",
          "message": "Add an analysis API returning a source file's outline, imports and diagnostics (#684)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-16T22:57:25+08:00",
          "tree_id": "a8a4a53fb9b98783cc243899314aeb1615b9e3f2",
          "url": "https://github.com/hkust-taco/mlscript/commit/f20e9c6191ecbb8f3f4ea139e9b65adf2f149c17"
        },
        "date": 1797434279738,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5937.93,
            "range": "5929.29 .. 6064.99",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5785.67,
            "range": "5771.85 .. 5889.32",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1590.02,
            "range": "1501.02 .. 1797.38",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1425.97,
            "range": "1385.44 .. 1460.09",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7419.26,
            "range": "7172.86 .. 7530.2",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6065.62,
            "range": "5988.67 .. 6266.32",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 167.11,
            "range": "162.5 .. 178.72",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5712.32,
            "range": "5660.53 .. 5799.03",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5554.69,
            "range": "5505.45 .. 5643.26",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1449.52,
            "range": "1371.73 .. 1635.4",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1303.64,
            "range": "1271.72 .. 1358.9",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6602.58,
            "range": "6558.74 .. 6628.08",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5534.68,
            "range": "5417.3 .. 5580.68",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.5,
            "range": "376.19 .. 388.24",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2737.08,
            "range": "2724.78 .. 2759.64",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1759.69,
            "range": "1749.19 .. 1769.13",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e131f778ae173626cc513f3d4f91efa9a6b0c97",
          "message": "Report the diagnostics of reused artifacts on every request (#692)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-17T09:14:27+08:00",
          "tree_id": "19092bd57772d90c6c71f8971509fd15b5a22403",
          "url": "https://github.com/hkust-taco/mlscript/commit/9e131f778ae173626cc513f3d4f91efa9a6b0c97"
        },
        "date": 1797470826446,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5944.6,
            "range": "5943.38 .. 6119.56",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5779.93,
            "range": "5770.83 .. 5958.26",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1567.31,
            "range": "1504.82 .. 1803.52",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1411.15,
            "range": "1360.56 .. 1434.6",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7252.84,
            "range": "7171.62 .. 7400.28",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6087.71,
            "range": "5998.42 .. 6345.0",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 164.63,
            "range": "162.32 .. 178.14",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5687.49,
            "range": "5648.91 .. 5789.54",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5498.91,
            "range": "5482.78 .. 5550.47",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1451.66,
            "range": "1347.49 .. 1653.13",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1303.78,
            "range": "1248.03 .. 1335.89",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6590.04,
            "range": "6558.27 .. 6629.03",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5528.57,
            "range": "5457.55 .. 5551.23",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.21,
            "range": "375.94 .. 389.76",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2761.44,
            "range": "2727.8 .. 2773.71",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1763.74,
            "range": "1762.24 .. 1766.34",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude Opus 5.5",
            "username": "claude"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "6dfc7a48b67d6b77f8541eb67d69aed22462b02d",
          "message": "Pin stale literal facts in switch fallthrough analysis\n\nPostCondAnalysis keeps an earlier literal fact about a variable when a\nlater write may have replaced it, in two cases that #673 leaves open:\n\n- Joining branches drops a variable written in only one branch, so the\n  fact from before the match survives.\n- Label bodies are not traversed, so a write inside a loop leaves the\n  earlier fact in place.\n\nIn both, SpecializedSwitch lets case 0 fall through into case 1 although\nthe scrutinee no longer holds 1. Pin both with :fixme probes.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T10:25:26+08:00",
          "tree_id": "e56c218556449b59b0a9f5dbde761c8cd793b2b3",
          "url": "https://github.com/hkust-taco/mlscript/commit/6dfc7a48b67d6b77f8541eb67d69aed22462b02d"
        },
        "date": 1797476114798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5951.6,
            "range": "5930.11 .. 5960.93",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5783.95,
            "range": "5781.56 .. 5801.46",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1691.14,
            "range": "1619.35 .. 1910.73",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1530.85,
            "range": "1492.8 .. 1569.03",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 8028.39,
            "range": "7800.06 .. 8047.5",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6626.23,
            "range": "6516.36 .. 6940.57",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 173.29,
            "range": "169.35 .. 190.27",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5993.73,
            "range": "5974.3 .. 6027.74",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5826.37,
            "range": "5800.03 .. 5859.33",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1558.78,
            "range": "1500.8 .. 1740.0",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1421.22,
            "range": "1394.14 .. 1452.07",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 7188.39,
            "range": "7152.73 .. 7190.67",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 6032.94,
            "range": "5898.21 .. 6105.08",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 388.21,
            "range": "379.23 .. 398.18",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2734.69,
            "range": "2731.61 .. 2742.43",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1767.02,
            "range": "1757.19 .. 1773.17",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walkin_danger@hotmail.com",
            "name": "Beehtrix",
            "username": "Beehtrix"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81a4f10f3e4af46d8c46edc0378b3531cfb306bd",
          "message": "fix(codegen): forget a stale literal when a variable is reassigned (#661) (#673)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-17T12:25:20+08:00",
          "tree_id": "37a104dfabe54d5ccffd37f0b31faee38bbdd88f",
          "url": "https://github.com/hkust-taco/mlscript/commit/81a4f10f3e4af46d8c46edc0378b3531cfb306bd"
        },
        "date": 1797484491298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5861.01,
            "range": "5848.86 .. 5929.85",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5713.66,
            "range": "5704.51 .. 5779.37",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1538.5,
            "range": "1478.22 .. 1763.92",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1412.01,
            "range": "1372.35 .. 1446.82",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7041.98,
            "range": "7030.91 .. 7286.6",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6007.1,
            "range": "5930.13 .. 6270.15",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 162.88,
            "range": "160.91 .. 178.68",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5595.95,
            "range": "5565.68 .. 5605.85",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5446.18,
            "range": "5412.92 .. 5459.31",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1423.06,
            "range": "1363.23 .. 1612.32",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1280.27,
            "range": "1237.78 .. 1306.77",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6446.68,
            "range": "6446.66 .. 6512.3",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5428.1,
            "range": "5323.08 .. 5491.52",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 376.16,
            "range": "374.34 .. 379.43",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2702.75,
            "range": "2699.42 .. 2710.46",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1720.22,
            "range": "1716.34 .. 1721.32",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "17b83820a4b14caba1f51e13230b76ba3b144cd0",
          "message": "Preserve pattern outputs and align ordinary and compiled matching (#693)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:54:11+08:00",
          "tree_id": "7e1d039aeec25afbfb0c42221db4762d35654271",
          "url": "https://github.com/hkust-taco/mlscript/commit/17b83820a4b14caba1f51e13230b76ba3b144cd0"
        },
        "date": 1797485254564,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5978.48,
            "range": "5881.16 .. 5982.85",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5822.16,
            "range": "5735.05 .. 5832.65",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1590.8,
            "range": "1519.92 .. 1816.47",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1434.7,
            "range": "1401.66 .. 1485.4",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7186.94,
            "range": "7177.63 .. 7230.29",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6137.45,
            "range": "6032.75 .. 6187.39",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 198.43,
            "range": "195.08 .. 210.97",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5635.01,
            "range": "5611.99 .. 5644.33",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5487.59,
            "range": "5434.41 .. 5493.13",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1468.1,
            "range": "1333.06 .. 1653.05",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1327.68,
            "range": "1298.53 .. 1362.26",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6592.75,
            "range": "6577.27 .. 6599.27",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5557.02,
            "range": "5469.15 .. 5582.04",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 376.06,
            "range": "374.23 .. 379.34",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2726.51,
            "range": "2704.21 .. 2726.98",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1717.13,
            "range": "1708.83 .. 1727.75",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b91d7efb04381e6c9984900012e0d1776879997d",
          "message": "Give pattern bindings distinct symbols and join common names across alternatives (#694)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T16:37:59+08:00",
          "tree_id": "8f6b5eea01426b81c051c6c502cd5dc30839545c",
          "url": "https://github.com/hkust-taco/mlscript/commit/b91d7efb04381e6c9984900012e0d1776879997d"
        },
        "date": 1797498652572,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5960.58,
            "range": "5937.57 .. 6045.2",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5801.98,
            "range": "5789.2 .. 5883.35",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1605.12,
            "range": "1533.89 .. 1806.32",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1430.43,
            "range": "1402.38 .. 1479.1",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7317.62,
            "range": "7296.46 .. 7445.03",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6215.21,
            "range": "6070.28 .. 6323.28",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 199.97,
            "range": "196.81 .. 213.38",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5689.82,
            "range": "5614.8 .. 5718.12",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5503.87,
            "range": "5468.08 .. 5570.23",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1452.64,
            "range": "1355.88 .. 1680.47",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1328.42,
            "range": "1265.95 .. 1380.19",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6715.58,
            "range": "6707.94 .. 6737.45",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5651.58,
            "range": "5535.07 .. 5770.78",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.09,
            "range": "375.66 .. 404.31",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2731.88,
            "range": "2704.95 .. 2735.97",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1765.65,
            "range": "1746.55 .. 1771.66",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "chmakac@connect.ust.hk",
            "name": "David Mak",
            "username": "Derppening"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f97e69bc18559aff1804de58c45e0952736ea4d7",
          "message": "Restore switch specialization for member-reference scrutinees (#658)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Lionel Parreaux <lionel.parreaux@gmail.com>",
          "timestamp": "2026-12-17T18:33:44+08:00",
          "tree_id": "e9fc2d90049c07e03e0ee3ffd53a1c967ac45b41",
          "url": "https://github.com/hkust-taco/mlscript/commit/f97e69bc18559aff1804de58c45e0952736ea4d7"
        },
        "date": 1797507297614,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5959.27,
            "range": "5957.91 .. 5981.44",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5796.36,
            "range": "5795.76 .. 5806.02",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1627.2,
            "range": "1508.05 .. 1818.23",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1438.63,
            "range": "1412.0 .. 1471.0",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7253.66,
            "range": "7242.32 .. 7378.36",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6194.33,
            "range": "6065.93 .. 6340.99",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 199.45,
            "range": "196.44 .. 213.4",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5760.48,
            "range": "5689.22 .. 5771.45",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5541.5,
            "range": "5537.42 .. 5579.46",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1471.52,
            "range": "1380.0 .. 1652.65",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1317.22,
            "range": "1282.71 .. 1357.55",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6653.65,
            "range": "6633.97 .. 6673.61",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5598.82,
            "range": "5506.44 .. 5755.87",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 376.78,
            "range": "374.98 .. 388.84",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2744.67,
            "range": "2716.13 .. 2747.59",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1743.4,
            "range": "1741.09 .. 1755.79",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0eb0389cfab38e1960ae40ef2f7714214f4ace2e",
          "message": "Report confirmed performance regressions on hkmc2 pushes (#700)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-17T19:59:42+08:00",
          "tree_id": "6d02d1440ef306d5fc2d22ea44562acabff86b89",
          "url": "https://github.com/hkust-taco/mlscript/commit/0eb0389cfab38e1960ae40ef2f7714214f4ace2e"
        },
        "date": 1797512113661,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5991.84,
            "range": "5903.52 .. 6016.54",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5831.31,
            "range": "5747.69 .. 5853.93",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1568.41,
            "range": "1489.22 .. 1843.84",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1427.32,
            "range": "1387.02 .. 1496.55",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7274.34,
            "range": "7263.89 .. 7352.2",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6147.47,
            "range": "6054.41 .. 6274.16",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 200.02,
            "range": "196.17 .. 213.17",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5749.11,
            "range": "5700.06 .. 5752.87",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5567.32,
            "range": "5546.01 .. 5602.14",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1508.7,
            "range": "1382.1 .. 1667.9",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1339.22,
            "range": "1288.98 .. 1383.32",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6679.11,
            "range": "6634.85 .. 6718.66",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5635.1,
            "range": "5522.75 .. 5739.13",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.31,
            "range": "375.51 .. 386.65",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2699.06,
            "range": "2696.5 .. 2732.61",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1747.22,
            "range": "1741.75 .. 1754.65",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6359359d5721682274811411aee120bf1665dff2",
          "message": "Reduce repeated shape propagation through tuple patterns and spreads (#705)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-17T23:39:23+08:00",
          "tree_id": "1e1f5cbd822bf5ba11a6dc68a3b511b869ae6784",
          "url": "https://github.com/hkust-taco/mlscript/commit/6359359d5721682274811411aee120bf1665dff2"
        },
        "date": 1797522737587,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5997.66,
            "range": "5911.96 .. 6040.18",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5834.65,
            "range": "5764.51 .. 5846.31",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1608.7,
            "range": "1539.49 .. 1793.95",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1439.37,
            "range": "1385.64 .. 1481.85",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7242.96,
            "range": "7242.6 .. 7244.37",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6145.65,
            "range": "6030.75 .. 6291.86",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 198.87,
            "range": "194.87 .. 209.64",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5653.01,
            "range": "5650.06 .. 5677.81",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5506.28,
            "range": "5498.96 .. 5526.14",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1482.65,
            "range": "1370.21 .. 1662.04",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1343.42,
            "range": "1320.38 .. 1383.38",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6660.52,
            "range": "6627.21 .. 6720.59",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5621.77,
            "range": "5501.86 .. 5671.11",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.77,
            "range": "375.12 .. 386.51",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2732.43,
            "range": "2716.62 .. 2753.97",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1737.87,
            "range": "1734.0 .. 1743.97",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab98ff0d9fdf05d5a16063d23f963016c7e38629",
          "message": "Resolve the results of named patterns and rebuilt values (#696)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T02:06:22+08:00",
          "tree_id": "b6263ce1b0113ed26a2d402df7f07ff11a37e8c3",
          "url": "https://github.com/hkust-taco/mlscript/commit/ab98ff0d9fdf05d5a16063d23f963016c7e38629"
        },
        "date": 1797531556657,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6016.44,
            "range": "6001.49 .. 6033.74",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5854.52,
            "range": "5853.4 .. 5877.49",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1624.47,
            "range": "1508.66 .. 1820.29",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1436.02,
            "range": "1367.89 .. 1474.14",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7250.95,
            "range": "7250.08 .. 7259.92",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6205.7,
            "range": "6108.05 .. 6270.22",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 199.06,
            "range": "196.44 .. 211.35",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5719.49,
            "range": "5704.3 .. 5757.81",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5564.82,
            "range": "5556.97 .. 5596.3",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1464.5,
            "range": "1382.56 .. 1657.22",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1322.65,
            "range": "1272.21 .. 1363.3",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6635,
            "range": "6626.88 .. 6638.57",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5584.66,
            "range": "5478.52 .. 5732.9",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 376.83,
            "range": "374.93 .. 384.02",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2749.36,
            "range": "2742.15 .. 2752.52",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1760.36,
            "range": "1743.73 .. 1762.91",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "OpenAI Codex",
            "username": "codex"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "d15eaf7c461981606d0417a241d9605443e18264",
          "message": "Skip message formatting when TreeTracer is disabled",
          "timestamp": "2026-12-18T13:01:56+08:00",
          "tree_id": "837a89b4d015bbd03c2902e0d665b271a47c3815",
          "url": "https://github.com/hkust-taco/mlscript/commit/d15eaf7c461981606d0417a241d9605443e18264"
        },
        "date": 1797571231842,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5994.3,
            "range": "5982.37 .. 5997.1",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5839.52,
            "range": "5810.93 .. 5846.68",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1621.96,
            "range": "1530.09 .. 1837.83",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1445.52,
            "range": "1414.59 .. 1476.03",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7295.18,
            "range": "7257.8 .. 7342.45",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6143.57,
            "range": "6095.09 .. 6555.21",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.42,
            "range": "111.62 .. 123.76",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5770.09,
            "range": "5686.66 .. 5774.24",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5609.82,
            "range": "5534.78 .. 5614.06",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1458.55,
            "range": "1386.4 .. 1702.14",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1343.96,
            "range": "1282.81 .. 1406.82",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6626.35,
            "range": "6614.09 .. 6661.29",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5589.16,
            "range": "5477.62 .. 5628.03",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.26,
            "range": "374.92 .. 396.46",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2766.22,
            "range": "2762.79 .. 2779.88",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1755.91,
            "range": "1751.67 .. 1770.39",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "OpenAI Codex",
            "username": "codex"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "a5b1f28c682489c1d98d35b05f86dd9f8aab7fc8",
          "message": "Count repeated parser stack visits in ordinary and compiled matching",
          "timestamp": "2026-12-18T13:07:20+08:00",
          "tree_id": "3401b423cd7ce55498bf9f302f8f40376331ae06",
          "url": "https://github.com/hkust-taco/mlscript/commit/a5b1f28c682489c1d98d35b05f86dd9f8aab7fc8"
        },
        "date": 1797572020113,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6041.22,
            "range": "6003.4 .. 6067.07",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5887.43,
            "range": "5833.94 .. 5910.0",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1621.85,
            "range": "1487.86 .. 1793.05",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1438.08,
            "range": "1389.38 .. 1483.45",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7283.59,
            "range": "7262.15 .. 7306.12",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6133.65,
            "range": "6053.27 .. 6401.51",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.4,
            "range": "111.12 .. 121.9",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5749.02,
            "range": "5691.03 .. 5763.86",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5584.39,
            "range": "5532.93 .. 5592.34",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1458.1,
            "range": "1380.9 .. 1672.33",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1325.54,
            "range": "1288.67 .. 1392.04",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6618.14,
            "range": "6610.21 .. 6645.95",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5578.78,
            "range": "5450.47 .. 5705.02",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.2,
            "range": "375.58 .. 383.62",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2779.66,
            "range": "2749.69 .. 2791.84",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1764.55,
            "range": "1764.45 .. 1768.44",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8eae83927bdb70992e410c930274ae1e69d769d",
          "message": "Benchmark ordinary and compiled recursive patterns in CI (#709)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-18T14:07:57+08:00",
          "tree_id": "990b9be8778e8adf5de8cf77ce301273d9f349fb",
          "url": "https://github.com/hkust-taco/mlscript/commit/f8eae83927bdb70992e410c930274ae1e69d769d"
        },
        "date": 1797575980439,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6022.88,
            "range": "5950.15 .. 6086.41",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5865.46,
            "range": "5802.93 .. 5927.6",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1593.82,
            "range": "1512.98 .. 1911.01",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1439.8,
            "range": "1404.42 .. 1508.38",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7302.45,
            "range": "7283.78 .. 7339.33",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6205.18,
            "range": "6110.25 .. 6423.13",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.92,
            "range": "112.28 .. 122.99",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5778.17,
            "range": "5767.06 .. 5887.07",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5628.4,
            "range": "5609.63 .. 5731.01",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1475.72,
            "range": "1407.01 .. 1673.62",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1313.21,
            "range": "1258.98 .. 1358.9",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6656.41,
            "range": "6653.83 .. 6677.63",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5615.99,
            "range": "5492.03 .. 5747.52",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.01,
            "range": "374.98 .. 381.34",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2756.66,
            "range": "2752.47 .. 2853.58",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1772.65,
            "range": "1770.99 .. 1776.81",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 214.99,
            "range": "207.64 .. 236.9",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 95.28,
            "range": "94.75 .. 95.6",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 318.78,
            "range": "310.63 .. 335.48",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 46.67,
            "range": "46.65 .. 46.85",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 12608.53,
            "range": "12526.47 .. 12611.91",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3cd73efaf5a4a6f48edd592cf9471f9c65c000e9",
          "message": "Snapshot tuple slices with native arrays and persistent finger trees (#701)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T14:28:54+08:00",
          "tree_id": "6c7d67a34aec86b3c6c95149ae792b13a9e8669a",
          "url": "https://github.com/hkust-taco/mlscript/commit/3cd73efaf5a4a6f48edd592cf9471f9c65c000e9"
        },
        "date": 1797577614059,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6179.65,
            "range": "6174.1 .. 6203.23",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6019.84,
            "range": "6010.12 .. 6049.25",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1626.83,
            "range": "1545.36 .. 1819.28",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1446.98,
            "range": "1385.01 .. 1487.17",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7372.4,
            "range": "7362.52 .. 7394.47",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6221.39,
            "range": "6139.17 .. 6350.67",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.31,
            "range": "111.48 .. 121.57",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5872.46,
            "range": "5852.23 .. 5979.33",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5719.37,
            "range": "5702.47 .. 5829.85",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1484.76,
            "range": "1394.07 .. 1699.66",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1345.08,
            "range": "1321.34 .. 1397.84",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6723.37,
            "range": "6720.61 .. 6731.53",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5657.18,
            "range": "5537.23 .. 5703.79",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 376.87,
            "range": "375.48 .. 380.35",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2764.64,
            "range": "2734.37 .. 2773.07",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1819.1,
            "range": "1739.69 .. 1827.79",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 218.21,
            "range": "211.39 .. 229.93",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 95.1,
            "range": "94.99 .. 95.15",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 320.65,
            "range": "310.81 .. 342.5",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 46.66,
            "range": "46.55 .. 46.78",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 12469.81,
            "range": "12462.23 .. 12503.3",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be260c68d6ec029f0837c0c3b8c22a4fb82c9782",
          "message": "Track warm JVM compilation of the unannotated finger tree in perf CI (#711)\n\nCompile FingerTreeList_StressTest.mls directly to exercise recursive tuple inference. Report time and allocation from the same warm samples and recheck both together. Keep the fixture separate from application charts and execution benchmarks.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-18T16:26:22+08:00",
          "tree_id": "efa6a3d105e46dab42870e38d34bab5dfde6f884",
          "url": "https://github.com/hkust-taco/mlscript/commit/be260c68d6ec029f0837c0c3b8c22a4fb82c9782"
        },
        "date": 1797584713446,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6190.22,
            "range": "6157.29 .. 6207.91",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6030.87,
            "range": "6000.94 .. 6058.04",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1639.04,
            "range": "1533.82 .. 1850.65",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1467.75,
            "range": "1450.67 .. 1504.52",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7374.98,
            "range": "7358.83 .. 7517.12",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6200.33,
            "range": "6170.53 .. 6538.68",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.81,
            "range": "111.62 .. 124.4",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5979.68,
            "range": "5881.33 .. 5992.65",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5818.05,
            "range": "5720.31 .. 5840.19",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1468.83,
            "range": "1395.24 .. 1672.97",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1348.09,
            "range": "1307.37 .. 1391.02",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6719.05,
            "range": "6666.43 .. 6853.38",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5650.69,
            "range": "5515.63 .. 5710.17",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.43,
            "range": "375.22 .. 389.17",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2729.59,
            "range": "2729.58 .. 2764.59",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1746.21,
            "range": "1742.79 .. 1747.1",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 1055.87,
            "range": "1020.77 .. 1099.28",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 222.14,
            "range": "212.48 .. 236.77",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 95.18,
            "range": "94.8 .. 95.26",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 321.58,
            "range": "315.92 .. 345.57",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 46.63,
            "range": "46.5 .. 46.77",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 12551.14,
            "range": "12537.32 .. 12583.81",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "101095686+auht@users.noreply.github.com",
            "name": "auht",
            "username": "auht"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2c80208fea7a527622e90551969f9177b8c8eb0",
          "message": "Add Logic Subtyping Implementation (#567)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Lionel Parreaux <lionel.parreaux@gmail.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-18T17:28:22+08:00",
          "tree_id": "a67c2e71a903fb0de982cb2c194cf2b04fa871b8",
          "url": "https://github.com/hkust-taco/mlscript/commit/a2c80208fea7a527622e90551969f9177b8c8eb0"
        },
        "date": 1797588777399,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6145.88,
            "range": "6129.54 .. 6251.67",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5987.75,
            "range": "5962.68 .. 6092.07",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1635.96,
            "range": "1564.18 .. 1834.71",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1478.16,
            "range": "1414.35 .. 1557.78",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7357.51,
            "range": "7328.04 .. 7389.82",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6308.08,
            "range": "6115.09 .. 6480.86",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.86,
            "range": "111.61 .. 127.11",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5920.34,
            "range": "5872.21 .. 5945.89",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5768.67,
            "range": "5724.76 .. 5789.66",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1494.42,
            "range": "1409.31 .. 1708.21",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1350.43,
            "range": "1284.99 .. 1399.86",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6691.69,
            "range": "6674.12 .. 6706.42",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5627.6,
            "range": "5506.75 .. 5811.77",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.22,
            "range": "375.5 .. 382.77",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2771.8,
            "range": "2745.87 .. 2807.81",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1751.28,
            "range": "1747.56 .. 1767.36",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 1070.04,
            "range": "1049.76 .. 1086.51",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 214.17,
            "range": "208.7 .. 225.94",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 95.32,
            "range": "95.09 .. 95.38",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 319.78,
            "range": "313.36 .. 330.35",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 46.54,
            "range": "46.5 .. 46.67",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 12653.54,
            "range": "12491.73 .. 12747.04",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb2f6d89a84fb4eeaf89f6a3016a7952da125654",
          "message": "Bound recursive parser spreads and share equivalent tuple suffixes (#712)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-18T21:24:43+08:00",
          "tree_id": "2f0b512184ae6ca2b62893f87b527ead033a7ea6",
          "url": "https://github.com/hkust-taco/mlscript/commit/fb2f6d89a84fb4eeaf89f6a3016a7952da125654"
        },
        "date": 1797601385257,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6232.53,
            "range": "6175.27 .. 6331.67",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6076.43,
            "range": "6028.24 .. 6171.5",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1657.01,
            "range": "1582.35 .. 1834.71",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1455.91,
            "range": "1433.95 .. 1487.04",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7424.45,
            "range": "7395.74 .. 7546.23",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6220.57,
            "range": "6139.18 .. 6393.15",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.17,
            "range": "111.58 .. 125.83",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5964.14,
            "range": "5918.77 .. 6054.63",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5810.23,
            "range": "5752.75 .. 5897.92",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1498.57,
            "range": "1416.88 .. 1713.76",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1373.13,
            "range": "1313.01 .. 1391.59",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6704.82,
            "range": "6691.47 .. 6833.19",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5584.01,
            "range": "5478.15 .. 5684.6",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.03,
            "range": "376.21 .. 398.69",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2739.12,
            "range": "2732.32 .. 2770.09",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1754.75,
            "range": "1750.93 .. 1767.89",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 1004.1,
            "range": "984.91 .. 1026.4",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 207.75,
            "range": "199.06 .. 250.82",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 95.2,
            "range": "94.89 .. 96.48",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 307.13,
            "range": "299.79 .. 322.48",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 46.83,
            "range": "46.65 .. 47.31",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 12563.48,
            "range": "12457.89 .. 12604.93",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1268c476215d24b3c8b029d4de12e5250eb8dd1a",
          "message": "Validate type applications during resolution and simplify resolver state (#716)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-18T22:00:02+08:00",
          "tree_id": "e4e85896bbce5fe30a66182d9c0e9286c92629a0",
          "url": "https://github.com/hkust-taco/mlscript/commit/1268c476215d24b3c8b029d4de12e5250eb8dd1a"
        },
        "date": 1797603842047,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6296.95,
            "range": "6232.11 .. 6315.21",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6147.17,
            "range": "6068.52 .. 6150.25",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1659.88,
            "range": "1544.56 .. 1825.45",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1460.95,
            "range": "1399.63 .. 1531.8",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7220.72,
            "range": "7217.23 .. 7226.77",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6008.82,
            "range": "5962.25 .. 6335.38",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.96,
            "range": "111.08 .. 124.16",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5924.96,
            "range": "5903.79 .. 5964.16",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5772.53,
            "range": "5754.3 .. 5814.09",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1485.21,
            "range": "1386.92 .. 1723.03",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1335.79,
            "range": "1284.94 .. 1401.72",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6543.59,
            "range": "6518.2 .. 6544.82",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5453.59,
            "range": "5300.83 .. 5584.73",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.19,
            "range": "375.31 .. 382.47",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2730.96,
            "range": "2714.39 .. 2790.72",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1738.69,
            "range": "1737.45 .. 1738.7",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 970.06,
            "range": "943.06 .. 1018.44",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 207.76,
            "range": "193.1 .. 214.77",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 94.95,
            "range": "94.89 .. 95.05",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 310.67,
            "range": "305.19 .. 322.96",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 46.64,
            "range": "46.58 .. 46.9",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 12504.28,
            "range": "12478.95 .. 12568.37",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba64cb445725ddb05936bf88b05a6f96de0c17ef",
          "message": "Bound member lookup caching and memoize type resolution nodes (#717)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-18T23:00:42+08:00",
          "tree_id": "b9fc8f22a730f741acab87e30e4ebcc25f3b677d",
          "url": "https://github.com/hkust-taco/mlscript/commit/ba64cb445725ddb05936bf88b05a6f96de0c17ef"
        },
        "date": 1797607039513,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6219.47,
            "range": "6182.25 .. 6294.1",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6068.72,
            "range": "6003.83 .. 6135.97",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1586.33,
            "range": "1504.79 .. 1833.12",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1458.25,
            "range": "1405.47 .. 1476.68",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7177.43,
            "range": "7119.51 .. 7188.52",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 6019.67,
            "range": "5880.78 .. 6184.48",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.92,
            "range": "111.73 .. 121.22",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5902.04,
            "range": "5894.56 .. 5943.1",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5751.58,
            "range": "5745.75 .. 5787.04",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1467.51,
            "range": "1353.28 .. 1701.59",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1321.77,
            "range": "1281.92 .. 1382.53",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6563.49,
            "range": "6514.65 .. 6640.01",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5440.41,
            "range": "5310.87 .. 5670.82",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.24,
            "range": "375.34 .. 380.28",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2775.81,
            "range": "2766.06 .. 2785.68",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1728.15,
            "range": "1723.09 .. 1735.2",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 957,
            "range": "916.22 .. 983.85",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 208.99,
            "range": "198.44 .. 219.16",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 95.05,
            "range": "94.97 .. 95.17",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 304.48,
            "range": "298.22 .. 316.98",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 46.61,
            "range": "46.39 .. 46.71",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 12515.55,
            "range": "12456.2 .. 12602.23",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ace427ef6271ba775a68af8160d7287780df4f3",
          "message": "Defer pattern transformations until their results are needed (#708)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T14:00:01+08:00",
          "tree_id": "34eeb57b225abc0f5f671ab556a115f56d50c46e",
          "url": "https://github.com/hkust-taco/mlscript/commit/5ace427ef6271ba775a68af8160d7287780df4f3"
        },
        "date": 1797662749830,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6212.36,
            "range": "6152.69 .. 6305.41",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6024.79,
            "range": "6001.86 .. 6154.53",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1545.97,
            "range": "1440.2 .. 1801.19",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1377.99,
            "range": "1337.67 .. 1410.35",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6853.73,
            "range": "6823.11 .. 6974.11",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5744.18,
            "range": "5503.48 .. 5876.07",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 114.19,
            "range": "112.28 .. 120.88",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5939.87,
            "range": "5900.63 .. 6067.73",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5757.79,
            "range": "5746.12 .. 5904.98",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1464.58,
            "range": "1362.55 .. 1651.92",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1308.35,
            "range": "1259.0 .. 1341.45",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6418.66,
            "range": "6415.86 .. 6438.74",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5384.26,
            "range": "5174.6 .. 5484.71",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.39,
            "range": "376.92 .. 387.27",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2794.22,
            "range": "2762.49 .. 2826.82",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1723.99,
            "range": "1718.04 .. 1726.06",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 957.38,
            "range": "912.69 .. 1073.72",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 221.78,
            "range": "210.94 .. 230.02",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.68,
            "range": "103.57 .. 103.69",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 325.47,
            "range": "315.51 .. 356.12",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.07,
            "range": "37.92 .. 38.19",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10543.44,
            "range": "10443.87 .. 10597.68",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb57d28541232b81359dc090787277515d8a25e4",
          "message": "Bound mutually recursive pattern spreads and reduce resolver allocations (#719)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T17:03:20+08:00",
          "tree_id": "fd66b9f8948b5e301b20053a3a24de8225b446ad",
          "url": "https://github.com/hkust-taco/mlscript/commit/cb57d28541232b81359dc090787277515d8a25e4"
        },
        "date": 1797671959476,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6151.7,
            "range": "6147.76 .. 6171.75",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5997.71,
            "range": "5996.68 .. 6022.68",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1549.37,
            "range": "1433.99 .. 1727.6",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1355.36,
            "range": "1309.91 .. 1401.91",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6736.92,
            "range": "6722.9 .. 6845.57",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5609.45,
            "range": "5444.39 .. 5696.71",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 114.42,
            "range": "112.28 .. 123.34",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5909.7,
            "range": "5894.78 .. 5933.04",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5754.46,
            "range": "5748.91 .. 5769.95",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1407.09,
            "range": "1324.97 .. 1622.37",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1265.06,
            "range": "1235.15 .. 1295.18",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6357.59,
            "range": "6353.96 .. 6374.36",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5283.59,
            "range": "5072.31 .. 5354.84",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.04,
            "range": "374.64 .. 381.86",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2772.14,
            "range": "2744.69 .. 2780.08",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1771.44,
            "range": "1744.36 .. 1838.16",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 904.39,
            "range": "856.49 .. 934.74",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 224.58,
            "range": "213.04 .. 238.88",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.57,
            "range": "103.42 .. 104.29",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 317.43,
            "range": "310.56 .. 335.09",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.13,
            "range": "38.09 .. 38.25",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10546.59,
            "range": "10395.05 .. 10699.71",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a97b9678fc15fda087f4a11b07df6db8d566f8f",
          "message": "Report changes confirmed alongside flagged performance metrics (#723)\n\nKeep the top five flags in charge of the benchmark schedule and early stops. Collect other eligible measurements from those steps and report only changes that pass every pair in the original direction. Keep the extra rows separate so the PR flag count and post-merge deduplication remain accurate.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-19T17:39:24+08:00",
          "tree_id": "30f87d2aca1a83683a76fffac18c02b8f1a074f3",
          "url": "https://github.com/hkust-taco/mlscript/commit/6a97b9678fc15fda087f4a11b07df6db8d566f8f"
        },
        "date": 1797674930840,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6129.25,
            "range": "6032.99 .. 6168.87",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5970.46,
            "range": "5883.88 .. 5983.96",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1532.69,
            "range": "1444.14 .. 1735.75",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1351.43,
            "range": "1317.26 .. 1416.41",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6746.39,
            "range": "6742.63 .. 6746.64",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5516.94,
            "range": "5471.04 .. 5669.68",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 114.14,
            "range": "111.81 .. 124.32",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5905.62,
            "range": "5858.7 .. 5918.38",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5730.69,
            "range": "5709.68 .. 5768.03",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1420.37,
            "range": "1360.1 .. 1630.93",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1279.99,
            "range": "1244.81 .. 1311.58",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6366.06,
            "range": "6349.78 .. 6466.32",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5259.66,
            "range": "5045.19 .. 5310.98",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.25,
            "range": "376.89 .. 398.06",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2761.76,
            "range": "2758.06 .. 2776.91",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1722.35,
            "range": "1714.98 .. 1771.8",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 912.3,
            "range": "851.33 .. 969.47",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 221.75,
            "range": "214.14 .. 233.04",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.56,
            "range": "103.37 .. 103.92",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 314.86,
            "range": "307.02 .. 328.96",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.05,
            "range": "37.97 .. 38.45",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10644.26,
            "range": "10477.07 .. 10650.42",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf3beb653fe9312db9805b4028ec94a0f5b26d78",
          "message": "Port Logic Subtyping to the new resolver and type builtin operators (#715)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T17:49:33+08:00",
          "tree_id": "bea1b11edf4fd473e4daa7fff3679d1784acd9f4",
          "url": "https://github.com/hkust-taco/mlscript/commit/bf3beb653fe9312db9805b4028ec94a0f5b26d78"
        },
        "date": 1797677318370,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6125.47,
            "range": "6076.49 .. 6191.81",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5972.9,
            "range": "5920.17 .. 6016.8",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1515.96,
            "range": "1437.29 .. 1739.92",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1353.52,
            "range": "1307.8 .. 1401.35",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6726.02,
            "range": "6705.24 .. 6745.15",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5516.29,
            "range": "5382.79 .. 5676.68",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.9,
            "range": "112.42 .. 136.97",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5891.13,
            "range": "5883.59 .. 5972.26",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5738.46,
            "range": "5735.64 .. 5811.54",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1412.92,
            "range": "1346.52 .. 1619.32",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1270.41,
            "range": "1229.97 .. 1320.59",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6338.62,
            "range": "6301.31 .. 6415.38",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5247.53,
            "range": "5049.29 .. 5443.93",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.83,
            "range": "376.93 .. 395.27",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2778.24,
            "range": "2755.78 .. 2821.44",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1760.74,
            "range": "1710.12 .. 1843.57",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 901.21,
            "range": "877.54 .. 968.0",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 221.59,
            "range": "211.32 .. 227.58",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.43,
            "range": "103.38 .. 103.64",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 314.52,
            "range": "308.87 .. 337.74",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.09,
            "range": "38.05 .. 38.14",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10370.84,
            "range": "10365.33 .. 10678.52",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2725cb24ed4c8d6fd58f404f09d0fe6c4a849cd3",
          "message": "Compare PR performance against the tested base and fix JS retained heap measurements (#726)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-19T18:34:22+08:00",
          "tree_id": "0e65c7b327be9c2e580efa72a0b2c8cb9ef06f68",
          "url": "https://github.com/hkust-taco/mlscript/commit/2725cb24ed4c8d6fd58f404f09d0fe6c4a849cd3"
        },
        "date": 1797678284761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6106.76,
            "range": "6104.8 .. 6194.1",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5954.2,
            "range": "5952.04 .. 6020.75",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1540.53,
            "range": "1435.0 .. 1867.11",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1358.58,
            "range": "1308.94 .. 1450.35",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6716.7,
            "range": "6696.2 .. 6721.67",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5487.59,
            "range": "5438.65 .. 5812.61",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.71,
            "range": "111.51 .. 121.41",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5878.27,
            "range": "5845.1 .. 5888.44",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5714.98,
            "range": "5695.3 .. 5721.97",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1446.11,
            "range": "1332.42 .. 1636.49",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1267.35,
            "range": "1229.67 .. 1312.64",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6332.71,
            "range": "6321.57 .. 6464.1",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5239.7,
            "range": "5063.1 .. 5285.33",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.56,
            "range": "376.98 .. 389.02",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2773.99,
            "range": "2738.4 .. 2808.5",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1817.52,
            "range": "1703.59 .. 1820.22",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 861.93,
            "range": "838.67 .. 917.05",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 218.32,
            "range": "210.02 .. 226.37",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.83,
            "range": "103.64 .. 103.96",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 314.34,
            "range": "306.09 .. 329.07",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.08,
            "range": "37.99 .. 38.13",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10435.93,
            "range": "10307.94 .. 10853.43",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "169a663ed066dabb4510aaafca918abe83021526",
          "message": "Bound tuple spread alternatives before expanding their combinations (#722)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T19:45:09+08:00",
          "tree_id": "d0fec6acceb929c66e469c890740d87b47ec9e06",
          "url": "https://github.com/hkust-taco/mlscript/commit/169a663ed066dabb4510aaafca918abe83021526"
        },
        "date": 1797681667995,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6143.94,
            "range": "6058.45 .. 6159.54",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5978.86,
            "range": "5908.6 .. 5994.48",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1564.05,
            "range": "1441.86 .. 1729.22",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1366.46,
            "range": "1314.71 .. 1397.13",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6718.82,
            "range": "6664.4 .. 6720.09",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5509.11,
            "range": "5442.68 .. 5767.97",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.42,
            "range": "111.99 .. 121.51",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5877.84,
            "range": "5868.07 .. 5936.16",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5728.62,
            "range": "5716.31 .. 5778.7",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1402.14,
            "range": "1356.11 .. 1617.87",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1296.66,
            "range": "1236.32 .. 1344.47",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6335.15,
            "range": "6317.33 .. 6337.8",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5240.18,
            "range": "5035.22 .. 5255.91",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.53,
            "range": "376.71 .. 381.64",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2761.75,
            "range": "2756.03 .. 2778.66",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1747.2,
            "range": "1719.35 .. 1773.97",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 731.71,
            "range": "693.16 .. 781.24",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 219.81,
            "range": "210.64 .. 230.99",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.43,
            "range": "103.28 .. 103.49",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 318.41,
            "range": "307.93 .. 338.5",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.11,
            "range": "38.04 .. 38.12",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10414.54,
            "range": "10337.54 .. 10745.26",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1348ea9c4de10b872be30d15f3c6c9427597ece",
          "message": "Narrow the fields that a selection reads by the class of its receiver in Logic Subtyping (#727)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-20T00:00:28+08:00",
          "tree_id": "8542f33df00e3af94850b5a388bb83b2cf5fd9a6",
          "url": "https://github.com/hkust-taco/mlscript/commit/c1348ea9c4de10b872be30d15f3c6c9427597ece"
        },
        "date": 1797696975264,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6120.22,
            "range": "6070.7 .. 6126.46",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5925.11,
            "range": "5909.88 .. 5961.81",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1497.28,
            "range": "1438.9 .. 1738.41",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1353.99,
            "range": "1320.87 .. 1379.4",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6703.24,
            "range": "6664.34 .. 6821.72",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5457.2,
            "range": "5417.69 .. 5655.84",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.23,
            "range": "111.87 .. 122.05",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5906.79,
            "range": "5881.75 .. 5985.85",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5758.43,
            "range": "5733.07 .. 5835.23",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1411.98,
            "range": "1341.8 .. 1615.66",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1267.41,
            "range": "1220.59 .. 1305.12",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6333.4,
            "range": "6312.88 .. 6461.17",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5230.77,
            "range": "5036.07 .. 5261.88",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.49,
            "range": "377.21 .. 398.56",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2763.8,
            "range": "2753.05 .. 2799.94",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1777.04,
            "range": "1712.31 .. 1821.4",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 716.6,
            "range": "707.01 .. 739.95",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 224.76,
            "range": "213.1 .. 237.13",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.41,
            "range": "103.35 .. 103.41",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 315.42,
            "range": "307.23 .. 341.79",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.02,
            "range": "38.02 .. 38.29",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10468.31,
            "range": "10438.18 .. 10544.75",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bb10fe0b3dccf48777906b7cdec690349858e79",
          "message": "Resolve overloaded calls by argument count (#728)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-20T16:08:45+08:00",
          "tree_id": "c818328424e692f3ad77befa5e84a548dd1ba8e3",
          "url": "https://github.com/hkust-taco/mlscript/commit/8bb10fe0b3dccf48777906b7cdec690349858e79"
        },
        "date": 1797755073931,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6142.84,
            "range": "6094.15 .. 6147.21",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5979.72,
            "range": "5942.4 .. 5989.63",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1539.22,
            "range": "1435.04 .. 1734.66",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1355.34,
            "range": "1306.94 .. 1409.95",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6700.21,
            "range": "6699.03 .. 6700.8",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5485.09,
            "range": "5453.91 .. 5762.19",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.64,
            "range": "111.93 .. 122.03",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5869.53,
            "range": "5836.35 .. 5907.77",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5720.92,
            "range": "5657.36 .. 5753.0",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1440.96,
            "range": "1336.89 .. 1610.7",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1276.29,
            "range": "1232.45 .. 1324.02",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6324.38,
            "range": "6291.88 .. 6369.44",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5227.86,
            "range": "5035.85 .. 5284.77",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.84,
            "range": "376.69 .. 401.13",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2756.6,
            "range": "2748.47 .. 2766.66",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1726.74,
            "range": "1712.71 .. 1821.75",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 756.51,
            "range": "727.41 .. 803.38",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 220.55,
            "range": "208.22 .. 228.76",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.31,
            "range": "103.25 .. 103.65",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 320.03,
            "range": "305.48 .. 338.03",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.17,
            "range": "37.95 .. 38.58",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10533.88,
            "range": "10384.01 .. 10636.94",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bc80ae9810b534022854ebf7a19d1d78ad48337",
          "message": "Support input and output signatures on named patterns (#720)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-20T18:57:58+08:00",
          "tree_id": "acc042550d71ae2a1c64c7fa4635aac15487c976",
          "url": "https://github.com/hkust-taco/mlscript/commit/8bc80ae9810b534022854ebf7a19d1d78ad48337"
        },
        "date": 1797765786200,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6171.64,
            "range": "6100.46 .. 6172.42",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6013.79,
            "range": "5937.07 .. 6015.15",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1516.26,
            "range": "1441.02 .. 1749.58",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1325.98,
            "range": "1286.68 .. 1385.13",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6705.13,
            "range": "6655.67 .. 6705.28",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5433.62,
            "range": "5409.75 .. 5686.08",
            "unit": "ms"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.74,
            "range": "111.48 .. 122.41",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5827.44,
            "range": "5779.53 .. 5929.31",
            "unit": "ms",
            "extra": "fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5676.72,
            "range": "5630.77 .. 5779.92",
            "unit": "ms",
            "extra": "first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1401.46,
            "range": "1351.1 .. 1622.45",
            "unit": "ms",
            "extra": "after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1242.3,
            "range": "1199.99 .. 1292.59",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6259.53,
            "range": "6239.08 .. 6328.92",
            "unit": "ms",
            "extra": "first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5225.93,
            "range": "5010.77 .. 5335.4",
            "unit": "ms"
          },
          {
            "name": "nofib / run / JS",
            "value": 376.74,
            "range": "374.52 .. 384.08",
            "unit": "ms",
            "extra": "after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2754.34,
            "range": "2752.69 .. 2825.03",
            "unit": "ms"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1692.31,
            "range": "1689.63 .. 1694.93",
            "unit": "ms",
            "extra": "loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 699.02,
            "range": "684.11 .. 722.2",
            "unit": "ms",
            "extra": "after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 222.72,
            "range": "209.49 .. 231.99",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.53,
            "range": "103.38 .. 103.64",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 317.52,
            "range": "304.74 .. 338.79",
            "unit": "ms",
            "extra": "all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 37.98,
            "range": "37.9 .. 38.33",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10597.78,
            "range": "10325.11 .. 10713.23",
            "unit": "us",
            "extra": "geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e1f3567b6e497c1c6db9598286ccc985112d037",
          "message": "Track JS output size and compare perf metrics on matching inputs (#730)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T09:37:11+08:00",
          "tree_id": "bd9f62c9863a9f8f22dfce5e77a51ada43cc253d",
          "url": "https://github.com/hkust-taco/mlscript/commit/6e1f3567b6e497c1c6db9598286ccc985112d037"
        },
        "date": 1797818868425,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6063.33,
            "range": "6044.66 .. 6110.53",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:6107.53 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5913.71,
            "range": "5886.46 .. 5959.53",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:5943.42 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1509.73,
            "range": "1402.63 .. 1725.36",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:1515.44 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1337.67,
            "range": "1280.44 .. 1385.66",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:1342.92 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6660.9,
            "range": "6656.71 .. 6928.51",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 8bc80ae9810b534022854ebf7a19d1d78ad48337:6697.3 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5525.27,
            "range": "5396.16 .. 5692.06",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 8bc80ae9810b534022854ebf7a19d1d78ad48337:5435.47"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.61,
            "range": "112.14 .. 123.68",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 8bc80ae9810b534022854ebf7a19d1d78ad48337:113.64 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5832.87,
            "range": "5815.89 .. 5939.08",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:5836.42 fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5682.15,
            "range": "5667.52 .. 5788.41",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:5680.54 first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1394.6,
            "range": "1301.76 .. 1616.65",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:1432.78 after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1257.73,
            "range": "1215.28 .. 1325.04",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:1285.12 after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6251.96,
            "range": "6230.99 .. 6382.87",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 8bc80ae9810b534022854ebf7a19d1d78ad48337:6245.96 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5195.72,
            "range": "5009.7 .. 5230.24",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 8bc80ae9810b534022854ebf7a19d1d78ad48337:5199.73"
          },
          {
            "name": "nofib / run / JS",
            "value": 377.89,
            "range": "376.2 .. 382.87",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 8bc80ae9810b534022854ebf7a19d1d78ad48337:377.8 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2761.1,
            "range": "2758.2 .. 2762.84",
            "unit": "ms",
            "extra": "sha256:b83b88cc60c1aa0231fbdee81b052597da79e05ba2807e0ccd827f4c177b2069 8bc80ae9810b534022854ebf7a19d1d78ad48337:2786.44"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1686.77,
            "range": "1680.94 .. 1702.43",
            "unit": "ms",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f 8bc80ae9810b534022854ebf7a19d1d78ad48337:1699.06 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 693.86,
            "range": "685.73 .. 702.56",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea 8bc80ae9810b534022854ebf7a19d1d78ad48337:712.12 after 40 warm-up compilations"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 216.45,
            "range": "207.77 .. 228.69",
            "unit": "ms",
            "extra": "sha256:c9ae1aaeb359fbd9c4a0c2083714be1baac79db7c117bbbfb9ace6f83c2f446e 8bc80ae9810b534022854ebf7a19d1d78ad48337:217.46 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 103.37,
            "range": "103.19 .. 103.61",
            "unit": "us",
            "extra": "sha256:32857bf370878df3c0da9d9276549475e2cbe9088e782b53f4be8fd2ebd0a18f 8bc80ae9810b534022854ebf7a19d1d78ad48337:103.51 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 308.44,
            "range": "302.92 .. 322.91",
            "unit": "ms",
            "extra": "sha256:e7e4c8c3c89a00a0ab4e5f8e323735d93671855c49db85c315b3edba9f84c1d9 8bc80ae9810b534022854ebf7a19d1d78ad48337:312.19 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 38.03,
            "range": "38.01 .. 38.36",
            "unit": "us",
            "extra": "sha256:64cf543d1766dfbf0fe0baca1c2badb7fbd80ca40cae8b71cba6c18ba1495b87 8bc80ae9810b534022854ebf7a19d1d78ad48337:38.12 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 10406.94,
            "range": "10341.5 .. 10476.3",
            "unit": "us",
            "extra": "sha256:67566e9513de7a4a54c28db232efe9dfcb1d08f637ab81f537b46006254ad8fc 8bc80ae9810b534022854ebf7a19d1d78ad48337:10620.34 geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93ba7bf6ae8a88c47ade8dffe400d74634742de9",
          "message": "Compile named patterns by default and reduce matcher allocations (#729)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-21T12:51:01+08:00",
          "tree_id": "d94201c58a2d3bb89eedaba5c5a589f3ec9eb52d",
          "url": "https://github.com/hkust-taco/mlscript/commit/93ba7bf6ae8a88c47ade8dffe400d74634742de9"
        },
        "date": 1797829870042,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6118.1,
            "range": "6102.29 .. 6120.9",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5947.71,
            "range": "5942.91 .. 5956.98",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1509.55,
            "range": "1393.1 .. 1714.52",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1343.62,
            "range": "1279.11 .. 1446.47",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6666.84,
            "range": "6632.99 .. 6728.84",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5516.2,
            "range": "5388.14 .. 5611.45",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.22,
            "range": "111.26 .. 122.82",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5859.42,
            "range": "5857.19 .. 5870.45",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5706.8,
            "range": "5691.65 .. 5707.26",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1404.21,
            "range": "1346.34 .. 1631.62",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1249.24,
            "range": "1206.06 .. 1358.43",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6238.05,
            "range": "6229.91 .. 6288.95",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5186.89,
            "range": "5001.38 .. 5300.17",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.22,
            "range": "376.35 .. 382.53",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2745.42,
            "range": "2735.68 .. 2811.5",
            "unit": "ms",
            "extra": "sha256:b83b88cc60c1aa0231fbdee81b052597da79e05ba2807e0ccd827f4c177b2069"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1717.38,
            "range": "1688.83 .. 1718.3",
            "unit": "ms",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 670.76,
            "range": "656.16 .. 728.68",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 151.3,
            "range": "143.98 .. 165.59",
            "unit": "ms",
            "extra": "sha256:8ff2dfa73d1fdd4fcb4694561103ab350f0b779da333673972c01de04e254007 6e1f3567b6e497c1c6db9598286ccc985112d037:154.53 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.39,
            "range": "2.37 .. 2.4",
            "unit": "us",
            "extra": "sha256:1e2a74151b040cc2ec59e35e5e11ea4ea24f3cf6c8008a0228da966324910104 6e1f3567b6e497c1c6db9598286ccc985112d037:2.37 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 553.45,
            "range": "551.88 .. 556.9",
            "unit": "us",
            "extra": "sha256:3eafd0c6412bdfae6fd253db64a65dcdf044cdc7580f982236d9932c63b2e334 6e1f3567b6e497c1c6db9598286ccc985112d037:552.82 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 280.36,
            "range": "271.46 .. 288.58",
            "unit": "ms",
            "extra": "sha256:f47ac0ce1f60f84434930cebb2ee214ee9d92bdf9a08400afa5b48f8ac86a77f 6e1f3567b6e497c1c6db9598286ccc985112d037:281.12 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 22.54,
            "range": "22.4 .. 22.58",
            "unit": "us",
            "extra": "sha256:6972717c112a30f6d5f0f148503e1ae3988092b375e64ce5cff89af58347a0d9 6e1f3567b6e497c1c6db9598286ccc985112d037:29.08 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 516.18,
            "range": "508.9 .. 527.65",
            "unit": "ms",
            "extra": "sha256:e499ad59d211b1c07bd7a28622becd958b275418f57d909db08a65ad4ae342f1 6e1f3567b6e497c1c6db9598286ccc985112d037:569.55 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.92,
            "range": "3.9 .. 3.95",
            "unit": "us",
            "extra": "sha256:e13ce20d86429d80688b2ec6518582ee76751d74efe870c8a49f12f79ed41102 6e1f3567b6e497c1c6db9598286ccc985112d037:24.13 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 922.33,
            "range": "922.17 .. 926.96",
            "unit": "us",
            "extra": "sha256:95f1f1b7110628583b76b72d32eaf56dd26942a48b03c4521cf7ff3cde99cffe 6e1f3567b6e497c1c6db9598286ccc985112d037:6461.8 geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "705aafde88b8ea7135de2c1473d43f77c35bc893",
          "message": "Type compiled matcher results, test pattern benchmarks and use >> for chains (#731)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-21T14:49:06+08:00",
          "tree_id": "7d095f5f7a772bc78fe02f2a19d6d369579df660",
          "url": "https://github.com/hkust-taco/mlscript/commit/705aafde88b8ea7135de2c1473d43f77c35bc893"
        },
        "date": 1797837311025,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6097.06,
            "range": "6047.97 .. 6164.01",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5944.48,
            "range": "5898.56 .. 6002.85",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1504.78,
            "range": "1409.39 .. 1703.41",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1310.51,
            "range": "1260.98 .. 1392.44",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6659.83,
            "range": "6649.5 .. 6703.9",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5457.77,
            "range": "5377.22 .. 5642.06",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.26,
            "range": "111.58 .. 122.47",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5858.73,
            "range": "5839.65 .. 5895.73",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5703.92,
            "range": "5687.77 .. 5736.49",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1417.67,
            "range": "1295.79 .. 1629.35",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1271.35,
            "range": "1210.58 .. 1343.84",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6275.19,
            "range": "6247.23 .. 6294.18",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5191.26,
            "range": "4997.19 .. 5304.28",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.24,
            "range": "375.91 .. 382.33",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2749.48,
            "range": "2742.41 .. 2850.87",
            "unit": "ms",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 93ba7bf6ae8a88c47ade8dffe400d74634742de9:2771.11"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1705.08,
            "range": "1689.14 .. 1711.89",
            "unit": "ms",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e 93ba7bf6ae8a88c47ade8dffe400d74634742de9:1692.08 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 694.41,
            "range": "680.22 .. 769.99",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 180.61,
            "range": "171.38 .. 187.68",
            "unit": "ms",
            "extra": "sha256:ef94e67f098998e7dffec54ff3e4f128a5684da312a4e23f9b9b74f2d6f01b0f 93ba7bf6ae8a88c47ade8dffe400d74634742de9:177.45 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.39,
            "range": "2.38 .. 2.39",
            "unit": "us",
            "extra": "sha256:b29f4c71db9355b9bbbb942cf8ff03a0f6c69763bc4cbc063c35f33844ee755c 93ba7bf6ae8a88c47ade8dffe400d74634742de9:2.4 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 555.01,
            "range": "554.99 .. 558.42",
            "unit": "us",
            "extra": "sha256:2beb46216015ffb50edd3e663a8fdbde7291443635cda09a99b8f9689c95468b 93ba7bf6ae8a88c47ade8dffe400d74634742de9:555.88 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 308.76,
            "range": "301.83 .. 326.08",
            "unit": "ms",
            "extra": "sha256:1fcfaf32a4f3fa3705493a57e74f354d7a0563b46429a144dee018afb61a3424 93ba7bf6ae8a88c47ade8dffe400d74634742de9:308.97 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 22.5,
            "range": "22.36 .. 22.77",
            "unit": "us",
            "extra": "sha256:40d8f033eb8ed5d9102f45acdf6a297b87fc60236c5ac03955d680dc9b2f40e6 93ba7bf6ae8a88c47ade8dffe400d74634742de9:22.4 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 539.46,
            "range": "531.39 .. 552.61",
            "unit": "ms",
            "extra": "sha256:f3d55cf2360b9f93fb3429c082bf809d7b43f3ba830f397b7b29f0f4f3b1fdc2 93ba7bf6ae8a88c47ade8dffe400d74634742de9:538.13 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.93,
            "range": "3.92 .. 3.98",
            "unit": "us",
            "extra": "sha256:fda3f8bb68afbbf6c764afa247ecceb8655648906dceb0357ef87a57fb94fdab 93ba7bf6ae8a88c47ade8dffe400d74634742de9:3.93 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 926.87,
            "range": "925.05 .. 932.44",
            "unit": "us",
            "extra": "sha256:78db7e8e061ca417bb9979d973e8a566da8828494dfc09fc40067f250c468504 93ba7bf6ae8a88c47ade8dffe400d74634742de9:931.61 geometric mean of per-workload times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "3c4982f42c036e1fe766ad8fb933876370e78b45",
          "message": "Keep arguments live through reassigned function fields\n\nField writes bypass the initializer flow. Treat reads as opaque unless the member kind guarantees immutable storage, including for lifted captures omitted from the class field lists. Use the same immutability check for positional constructor reads and stable paths.\n\nExercise tuple arguments passed through both a reassigned captured function and a mutable constructor field.",
          "timestamp": "2026-12-21T14:58:35+08:00",
          "tree_id": "db6142fa9cdc5ec8eb2f066cd2f3a8d7ae33e774",
          "url": "https://github.com/hkust-taco/mlscript/commit/3c4982f42c036e1fe766ad8fb933876370e78b45"
        },
        "date": 1797840252039,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6115.02,
            "range": "6070.52 .. 6252.65",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5963.13,
            "range": "5922.86 .. 6061.8",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1496.07,
            "range": "1415.6 .. 1705.73",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1324.29,
            "range": "1268.36 .. 1368.74",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6670.19,
            "range": "6634.39 .. 6806.44",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5427.96,
            "range": "5392.44 .. 5627.48",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.95,
            "range": "111.83 .. 122.15",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5859.18,
            "range": "5824.07 .. 5920.9",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5705.6,
            "range": "5674.97 .. 5725.56",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1420.12,
            "range": "1323.28 .. 1593.62",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1261.95,
            "range": "1217.48 .. 1299.42",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6262.05,
            "range": "6252.8 .. 6280.97",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5181.48,
            "range": "4998.25 .. 5272.93",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.24,
            "range": "375.9 .. 383.71",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2773.15,
            "range": "2736.34 .. 2841.47",
            "unit": "ms",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1704.98,
            "range": "1696.47 .. 1722.2",
            "unit": "ms",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 696.99,
            "range": "686.87 .. 712.84",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 182.68,
            "range": "173.59 .. 195.45",
            "unit": "ms",
            "extra": "sha256:ef94e67f098998e7dffec54ff3e4f128a5684da312a4e23f9b9b74f2d6f01b0f all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.382,
            "range": "2.376 .. 2.389",
            "unit": "us",
            "extra": "sha256:b29f4c71db9355b9bbbb942cf8ff03a0f6c69763bc4cbc063c35f33844ee755c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 556.259,
            "range": "554.085 .. 558.713",
            "unit": "us",
            "extra": "sha256:2beb46216015ffb50edd3e663a8fdbde7291443635cda09a99b8f9689c95468b geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 304.8,
            "range": "296.65 .. 314.37",
            "unit": "ms",
            "extra": "sha256:1fcfaf32a4f3fa3705493a57e74f354d7a0563b46429a144dee018afb61a3424 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 22.45,
            "range": "22.446 .. 22.493",
            "unit": "us",
            "extra": "sha256:40d8f033eb8ed5d9102f45acdf6a297b87fc60236c5ac03955d680dc9b2f40e6 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 541.12,
            "range": "531.66 .. 575.02",
            "unit": "ms",
            "extra": "sha256:f3d55cf2360b9f93fb3429c082bf809d7b43f3ba830f397b7b29f0f4f3b1fdc2 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.934,
            "range": "3.918 .. 3.937",
            "unit": "us",
            "extra": "sha256:fda3f8bb68afbbf6c764afa247ecceb8655648906dceb0357ef87a57fb94fdab geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 924.979,
            "range": "922.42 .. 930.024",
            "unit": "us",
            "extra": "sha256:78db7e8e061ca417bb9979d973e8a566da8828494dfc09fc40067f250c468504 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 290.15,
            "range": "278.26 .. 307.72",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 705aafde88b8ea7135de2c1473d43f77c35bc893:284.1 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 3.922,
            "range": "3.887 .. 3.954",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 705aafde88b8ea7135de2c1473d43f77c35bc893:3.856 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.98,
            "range": "0.975 .. 0.982",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 705aafde88b8ea7135de2c1473d43f77c35bc893:0.982 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 1.319,
            "range": "1.311 .. 1.335",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 705aafde88b8ea7135de2c1473d43f77c35bc893:1.314 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 157.16,
            "range": "150.83 .. 176.32",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d 705aafde88b8ea7135de2c1473d43f77c35bc893:156.81 after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 38.903,
            "range": "38.767 .. 38.929",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca 705aafde88b8ea7135de2c1473d43f77c35bc893:38.861 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.193,
            "range": "0.192 .. 0.194",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca 705aafde88b8ea7135de2c1473d43f77c35bc893:0.193 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 3.858,
            "range": "3.819 .. 5.084",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca 705aafde88b8ea7135de2c1473d43f77c35bc893:3.846 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 15.814,
            "range": "15.646 .. 15.835",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca 705aafde88b8ea7135de2c1473d43f77c35bc893:15.611 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46ff9a550dc51712c954eecb950a4b2ff3b92681",
          "message": "Reduce allocation in resolver shape delivery and replay (#735)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-21T16:54:22+08:00",
          "tree_id": "d2f91f93a5564e4c2d0b1e9eaa2f9b20a180c60e",
          "url": "https://github.com/hkust-taco/mlscript/commit/46ff9a550dc51712c954eecb950a4b2ff3b92681"
        },
        "date": 1797844322391,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5960.12,
            "range": "5943.01 .. 6096.41",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5806.84,
            "range": "5782.43 .. 5942.86",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1478.3,
            "range": "1387.48 .. 1697.58",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1311.32,
            "range": "1271.65 .. 1353.05",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6551.49,
            "range": "6500.03 .. 6682.87",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5457.54,
            "range": "5249.93 .. 5482.26",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.58,
            "range": "111.23 .. 124.72",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5788.87,
            "range": "5688.19 .. 5854.42",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5635.84,
            "range": "5533.68 .. 5697.08",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1387.1,
            "range": "1307.2 .. 1582.14",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1237.4,
            "range": "1198.56 .. 1303.44",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6145.49,
            "range": "6145.18 .. 6156.5",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5038.09,
            "range": "4876.28 .. 5078.23",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.91,
            "range": "376.43 .. 387.11",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2730.51,
            "range": "2715.42 .. 2752.57",
            "unit": "ms",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1692.62,
            "range": "1663.7 .. 1694.85",
            "unit": "ms",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 698.24,
            "range": "654.37 .. 747.79",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 177.5,
            "range": "168.67 .. 216.35",
            "unit": "ms",
            "extra": "sha256:ef94e67f098998e7dffec54ff3e4f128a5684da312a4e23f9b9b74f2d6f01b0f all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.385,
            "range": "2.379 .. 2.388",
            "unit": "us",
            "extra": "sha256:b29f4c71db9355b9bbbb942cf8ff03a0f6c69763bc4cbc063c35f33844ee755c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 553.33,
            "range": "552.898 .. 556.612",
            "unit": "us",
            "extra": "sha256:2beb46216015ffb50edd3e663a8fdbde7291443635cda09a99b8f9689c95468b geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 297.48,
            "range": "288.06 .. 307.87",
            "unit": "ms",
            "extra": "sha256:1fcfaf32a4f3fa3705493a57e74f354d7a0563b46429a144dee018afb61a3424 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 22.426,
            "range": "22.399 .. 22.448",
            "unit": "us",
            "extra": "sha256:40d8f033eb8ed5d9102f45acdf6a297b87fc60236c5ac03955d680dc9b2f40e6 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 529.87,
            "range": "523.83 .. 539.65",
            "unit": "ms",
            "extra": "sha256:f3d55cf2360b9f93fb3429c082bf809d7b43f3ba830f397b7b29f0f4f3b1fdc2 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.913,
            "range": "3.901 .. 3.926",
            "unit": "us",
            "extra": "sha256:fda3f8bb68afbbf6c764afa247ecceb8655648906dceb0357ef87a57fb94fdab geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 926.267,
            "range": "920.512 .. 931.969",
            "unit": "us",
            "extra": "sha256:78db7e8e061ca417bb9979d973e8a566da8828494dfc09fc40067f250c468504 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 290.26,
            "range": "281.56 .. 310.55",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 3.863,
            "range": "3.826 .. 3.869",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.986,
            "range": "0.978 .. 0.987",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 1.316,
            "range": "1.316 .. 1.323",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 153.64,
            "range": "145.38 .. 168.19",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 38.946,
            "range": "38.663 .. 39.143",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.193,
            "range": "0.192 .. 0.193",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 3.83,
            "range": "3.819 .. 3.846",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 15.595,
            "range": "15.55 .. 15.615",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "a4b6d015483448acf7b1c7e267f5729e086b572a",
          "message": "Queue performance runs for successive hkmc2 pushes",
          "timestamp": "2026-12-21T17:01:03+08:00",
          "tree_id": "16e6bb17e84721d3d283f80ada28c1d1dbf01caa",
          "url": "https://github.com/hkust-taco/mlscript/commit/a4b6d015483448acf7b1c7e267f5729e086b572a"
        },
        "date": 1797846290732,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 5983.82,
            "range": "5891.3 .. 6043.47",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5828.62,
            "range": "5736.0 .. 5888.48",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1477.85,
            "range": "1367.95 .. 1680.18",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1302.87,
            "range": "1264.03 .. 1341.69",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6536.6,
            "range": "6513.3 .. 6667.61",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5432.96,
            "range": "5215.02 .. 5490.83",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.32,
            "range": "111.22 .. 121.0",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5780.84,
            "range": "5716.36 .. 5788.56",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5618.73,
            "range": "5535.93 .. 5625.07",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1382.47,
            "range": "1291.2 .. 1565.12",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1218.98,
            "range": "1187.53 .. 1264.47",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6130.95,
            "range": "6126.62 .. 6169.57",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5049.85,
            "range": "4873.11 .. 5090.83",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.69,
            "range": "376.39 .. 388.56",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2739.5,
            "range": "2717.84 .. 2790.53",
            "unit": "ms",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1690.37,
            "range": "1690.19 .. 1697.54",
            "unit": "ms",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 707.78,
            "range": "667.45 .. 752.8",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 181.12,
            "range": "169.34 .. 200.25",
            "unit": "ms",
            "extra": "sha256:ef94e67f098998e7dffec54ff3e4f128a5684da312a4e23f9b9b74f2d6f01b0f all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.394,
            "range": "2.388 .. 2.398",
            "unit": "us",
            "extra": "sha256:b29f4c71db9355b9bbbb942cf8ff03a0f6c69763bc4cbc063c35f33844ee755c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 553.787,
            "range": "553.135 .. 556.245",
            "unit": "us",
            "extra": "sha256:2beb46216015ffb50edd3e663a8fdbde7291443635cda09a99b8f9689c95468b geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 297.34,
            "range": "287.9 .. 320.25",
            "unit": "ms",
            "extra": "sha256:1fcfaf32a4f3fa3705493a57e74f354d7a0563b46429a144dee018afb61a3424 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 22.505,
            "range": "22.377 .. 22.565",
            "unit": "us",
            "extra": "sha256:40d8f033eb8ed5d9102f45acdf6a297b87fc60236c5ac03955d680dc9b2f40e6 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 531.55,
            "range": "520.54 .. 550.51",
            "unit": "ms",
            "extra": "sha256:f3d55cf2360b9f93fb3429c082bf809d7b43f3ba830f397b7b29f0f4f3b1fdc2 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.929,
            "range": "3.908 .. 3.988",
            "unit": "us",
            "extra": "sha256:fda3f8bb68afbbf6c764afa247ecceb8655648906dceb0357ef87a57fb94fdab geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 923.72,
            "range": "923.602 .. 938.915",
            "unit": "us",
            "extra": "sha256:78db7e8e061ca417bb9979d973e8a566da8828494dfc09fc40067f250c468504 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 285.37,
            "range": "274.4 .. 310.33",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 3.838,
            "range": "3.829 .. 3.845",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.981,
            "range": "0.979 .. 0.99",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 1.317,
            "range": "1.313 .. 1.321",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 153.75,
            "range": "146.67 .. 164.84",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 38.992,
            "range": "38.932 .. 39.161",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.193,
            "range": "0.192 .. 0.196",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 3.834,
            "range": "3.826 .. 3.864",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 15.597,
            "range": "15.527 .. 15.716",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81ec8e24cb6c883fe92870e0305d464b28e3287b",
          "message": "Benchmark nested pattern bindings on balanced invoices in performance CI (#736)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-21T18:01:28+08:00",
          "tree_id": "d3ee894d84f5935307a028e06c97a301819a0cef",
          "url": "https://github.com/hkust-taco/mlscript/commit/81ec8e24cb6c883fe92870e0305d464b28e3287b"
        },
        "date": 1797848535987,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6032.12,
            "range": "5987.69 .. 6061.28",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5876.39,
            "range": "5840.99 .. 5891.19",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1480.81,
            "range": "1372.79 .. 1655.76",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1281.57,
            "range": "1221.04 .. 1329.12",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6515.99,
            "range": "6497.22 .. 6541.87",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5433.35,
            "range": "5224.63 .. 5551.42",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.83,
            "range": "111.85 .. 123.09",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5778.76,
            "range": "5729.4 .. 5804.28",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5621.37,
            "range": "5573.15 .. 5633.98",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1371.86,
            "range": "1273.14 .. 1573.16",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1229.79,
            "range": "1187.78 .. 1259.05",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6132.99,
            "range": "6112.06 .. 6151.14",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5047.47,
            "range": "4872.65 .. 5066.99",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.79,
            "range": "375.98 .. 388.47",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2732.7,
            "range": "2729.15 .. 2748.0",
            "unit": "ms",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1680.36,
            "range": "1669.4 .. 1688.54",
            "unit": "ms",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 692.92,
            "range": "672.94 .. 737.5",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 180.69,
            "range": "173.1 .. 193.35",
            "unit": "ms",
            "extra": "sha256:6806913f6d78348539254ade0ae1b322c03bc6f21e75a72a7e80987656b050c7 a4b6d015483448acf7b1c7e267f5729e086b572a:181.33 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.156,
            "range": "2.149 .. 2.158",
            "unit": "us",
            "extra": "sha256:9d41cdadb7c23126355e481c3fc75a674a8db6d56b477f4e94d1aa16f6563930 a4b6d015483448acf7b1c7e267f5729e086b572a:2.167 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 506.554,
            "range": "504.154 .. 508.787",
            "unit": "us",
            "extra": "sha256:c569df83c636f7a48321bde1f4249b69fd9c604381e25fe01d1f995cd4afd664 a4b6d015483448acf7b1c7e267f5729e086b572a:508.666 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 305.88,
            "range": "298.2 .. 328.76",
            "unit": "ms",
            "extra": "sha256:19e73106585e4a46ef24b35dadb56bd0cdf2bd9329f1e215c06d60b67930cef8 a4b6d015483448acf7b1c7e267f5729e086b572a:305.1 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 17.914,
            "range": "17.907 .. 18.0",
            "unit": "us",
            "extra": "sha256:8ed0d1ccad2f80e12a7659ae9674a81691d2cf4b3271962471ffcd6a3bfb5588 a4b6d015483448acf7b1c7e267f5729e086b572a:17.929 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 553.38,
            "range": "544.34 .. 587.5",
            "unit": "ms",
            "extra": "sha256:01fca67ce1c54fc6409fe7ef51dfd35f5e01a6c82185570837adf73466e53c65 a4b6d015483448acf7b1c7e267f5729e086b572a:550.19 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 4.088,
            "range": "4.079 .. 4.093",
            "unit": "us",
            "extra": "sha256:0df0b096cb7dcba9683c546b2c51f24adf02255d6386701a5ede60d5e23ba256 a4b6d015483448acf7b1c7e267f5729e086b572a:4.098 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 977.245,
            "range": "973.5 .. 992.477",
            "unit": "us",
            "extra": "sha256:e3efee19628a03a8a609763dc714b68d0643e935dcd5257871e95e53e4925fef a4b6d015483448acf7b1c7e267f5729e086b572a:983.896 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 282.02,
            "range": "276.23 .. 291.3",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 3.837,
            "range": "3.815 .. 3.864",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.982,
            "range": "0.981 .. 0.988",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 1.318,
            "range": "1.315 .. 1.318",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 160.4,
            "range": "148.95 .. 174.96",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 39.062,
            "range": "38.905 .. 39.218",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.193,
            "range": "0.192 .. 0.193",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 3.844,
            "range": "3.838 .. 3.85",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 15.633,
            "range": "15.53 .. 15.642",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd4c652d96bdda4b2f7c04cd5119d71614b33db8",
          "message": "Preserve root-first rewrites and add checked @refocus for fixed-point patterns (#733)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-22T01:24:43+08:00",
          "tree_id": "f702e1aede4dd8550deecaa18b5ec79a4af1cd47",
          "url": "https://github.com/hkust-taco/mlscript/commit/fd4c652d96bdda4b2f7c04cd5119d71614b33db8"
        },
        "date": 1797876217135,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6023.35,
            "range": "5997.22 .. 6076.86",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5865.66,
            "range": "5840.72 .. 5924.82",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1492.78,
            "range": "1395.07 .. 1707.87",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1304.97,
            "range": "1269.61 .. 1351.23",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6591.85,
            "range": "6589.78 .. 6596.47",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5479.08,
            "range": "5257.43 .. 5630.44",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / run / JS",
            "value": 113.45,
            "range": "111.55 .. 121.75",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5839.81,
            "range": "5801.54 .. 5878.04",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5692.85,
            "range": "5639.33 .. 5719.42",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1367.27,
            "range": "1276.75 .. 1589.59",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1216.5,
            "range": "1149.36 .. 1253.53",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6137.71,
            "range": "6119.45 .. 6163.62",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5068.07,
            "range": "4857.87 .. 5174.39",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.26,
            "range": "376.68 .. 390.14",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2752.21,
            "range": "2730.89 .. 2783.82",
            "unit": "ms",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1714.09,
            "range": "1712.84 .. 1719.05",
            "unit": "ms",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 655.98,
            "range": "639.68 .. 672.93",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 181.99,
            "range": "175.0 .. 202.39",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 81ec8e24cb6c883fe92870e0305d464b28e3287b:191.24 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.163,
            "range": "2.142 .. 2.169",
            "unit": "us",
            "extra": "sha256:920a7ab4fc608aa4d7d65de085cdb74a0851f370b37b6ed2acb20983930c65b9 81ec8e24cb6c883fe92870e0305d464b28e3287b:2.16 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 504.952,
            "range": "502.679 .. 509.216",
            "unit": "us",
            "extra": "sha256:fed8420e19a28aa38d2d226c67fb2aaf96ac4f71d094046a1be8ae3a0fbdf13c 81ec8e24cb6c883fe92870e0305d464b28e3287b:507.392 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 298.35,
            "range": "290.0 .. 311.79",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c 81ec8e24cb6c883fe92870e0305d464b28e3287b:299.35 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 17.317,
            "range": "17.247 .. 17.323",
            "unit": "us",
            "extra": "sha256:3e0834038124a7959d34c91c8d35ac8d002c8ba04353c26623bdbbfec2751719 81ec8e24cb6c883fe92870e0305d464b28e3287b:17.333 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 541.31,
            "range": "532.18 .. 558.63",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 81ec8e24cb6c883fe92870e0305d464b28e3287b:545.16 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 4.314,
            "range": "4.302 .. 4.364",
            "unit": "us",
            "extra": "sha256:77038c5ee4d376a915552d58728126f2f24f42e130cac3748b43708fe4f05aa4 81ec8e24cb6c883fe92870e0305d464b28e3287b:4.293 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 1076.024,
            "range": "1059.873 .. 1082.201",
            "unit": "us",
            "extra": "sha256:f0bed41177689b1c236dbc70ad359dea989b719650fb480c3c6e8252ce5af1c7 81ec8e24cb6c883fe92870e0305d464b28e3287b:1083.451 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 286.51,
            "range": "279.0 .. 314.97",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 3.815,
            "range": "3.813 .. 3.906",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.976,
            "range": "0.976 .. 1.006",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 1.311,
            "range": "1.31 .. 1.312",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 155.46,
            "range": "149.73 .. 168.58",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 38.942,
            "range": "38.822 .. 39.108",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.193,
            "range": "0.193 .. 0.196",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 3.823,
            "range": "3.818 .. 3.858",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 15.615,
            "range": "15.526 .. 15.698",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1e3510303ed78efc0d31b4b3d2c8af5cf584789",
          "message": "Reduce binding copies and boxed predicate results in compiled matchers (#737)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-22T02:22:53+08:00",
          "tree_id": "c17053b8f91ef9e79bac671db075a599aa67e2a5",
          "url": "https://github.com/hkust-taco/mlscript/commit/f1e3510303ed78efc0d31b4b3d2c8af5cf584789"
        },
        "date": 1797879885412,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6031.89,
            "range": "6010.51 .. 6093.96",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 5885.45,
            "range": "5843.46 .. 5933.83",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1492.09,
            "range": "1381.55 .. 1681.75",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1299.74,
            "range": "1246.58 .. 1386.97",
            "unit": "ms",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6584.46,
            "range": "6565.35 .. 6594.54",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5483.83,
            "range": "5252.38 .. 5593.16",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.03,
            "range": "110.02 .. 123.0",
            "unit": "ms",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5779.63,
            "range": "5734.99 .. 5781.41",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5617.87,
            "range": "5569.5 .. 5631.71",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1361.33,
            "range": "1286.62 .. 1585.89",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1237.47,
            "range": "1185.6 .. 1289.17",
            "unit": "ms",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6115.8,
            "range": "6098.35 .. 6191.14",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 4993.7,
            "range": "4906.78 .. 5114.13",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.81,
            "range": "375.85 .. 386.09",
            "unit": "ms",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 2733.6,
            "range": "2710.34 .. 2739.14",
            "unit": "ms",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / load / JS",
            "value": 1701.91,
            "range": "1701.65 .. 1713.26",
            "unit": "ms",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 697.43,
            "range": "673.8 .. 771.67",
            "unit": "ms",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 181.34,
            "range": "173.28 .. 190.3",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.149,
            "range": "2.145 .. 2.167",
            "unit": "us",
            "extra": "sha256:920a7ab4fc608aa4d7d65de085cdb74a0851f370b37b6ed2acb20983930c65b9 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 503.74,
            "range": "503.68 .. 507.095",
            "unit": "us",
            "extra": "sha256:fed8420e19a28aa38d2d226c67fb2aaf96ac4f71d094046a1be8ae3a0fbdf13c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 296.14,
            "range": "287.92 .. 305.17",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 15.552,
            "range": "15.543 .. 15.638",
            "unit": "us",
            "extra": "sha256:3e0834038124a7959d34c91c8d35ac8d002c8ba04353c26623bdbbfec2751719 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 535.32,
            "range": "528.09 .. 570.15",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.577,
            "range": "3.565 .. 3.581",
            "unit": "us",
            "extra": "sha256:77038c5ee4d376a915552d58728126f2f24f42e130cac3748b43708fe4f05aa4 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 857.6,
            "range": "853.608 .. 870.102",
            "unit": "us",
            "extra": "sha256:f0bed41177689b1c236dbc70ad359dea989b719650fb480c3c6e8252ce5af1c7 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 292.25,
            "range": "277.66 .. 307.79",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 3.835,
            "range": "3.829 .. 3.845",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.913,
            "range": "0.91 .. 0.92",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 1.265,
            "range": "1.261 .. 1.266",
            "unit": "us",
            "extra": "sha256:d28aaba9da55ab0a02a2d6ea648d854003803c46b024e0c05dc7ce20a86b2bc3 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 156.28,
            "range": "147.03 .. 170.37",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 38.959,
            "range": "38.863 .. 39.024",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.193,
            "range": "0.192 .. 0.197",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 3.824,
            "range": "3.823 .. 3.839",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 15.594,
            "range": "15.538 .. 15.645",
            "unit": "us",
            "extra": "sha256:a443dfd3709adac628caf12b3f44c9f8c9f416fe329bb67b8d3301ee96f263ca geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2239547+chengluyu@users.noreply.github.com",
            "name": "Luyu Cheng",
            "username": "chengluyu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a14a3aa888cd474f26c712d18e7dc283f538bfe",
          "message": "Optimized compilation of string patterns (#540)\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>\nCo-authored-by: Lionel Parreaux <lionel.parreaux@gmail.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-22T18:50:58+08:00",
          "tree_id": "4d015d42257a22410906c70a6538e032eb86ef21",
          "url": "https://github.com/hkust-taco/mlscript/commit/5a14a3aa888cd474f26c712d18e7dc283f538bfe"
        },
        "date": 1797938971600,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6287.13,
            "range": "6248.55 .. 6321.46",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:6234.52 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6134.44,
            "range": "6093.12 .. 6161.99",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:6078.6 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1593.93,
            "range": "1494.48 .. 1797.55",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1623.08 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1393,
            "range": "1350.64 .. 1483.67",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1409.9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6995.22,
            "range": "6982.31 .. 7006.87",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:7054.89 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5742.53,
            "range": "5658.34 .. 5931.4",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:5807.59"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.12,
            "range": "110.0 .. 121.08",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:112.33 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5948.67,
            "range": "5923.92 .. 6023.42",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:5961.77 fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5800.44,
            "range": "5773.45 .. 5860.96",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:5808.0 first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1447.23,
            "range": "1359.11 .. 1686.46",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1490.31 after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1328.11,
            "range": "1242.66 .. 1392.34",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1314.43 after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6485.77,
            "range": "6456.8 .. 6627.83",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b f1e3510303ed78efc0d31b4b3d2c8af5cf584789:6541.33 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5404.44,
            "range": "5239.81 .. 5494.7",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b f1e3510303ed78efc0d31b4b3d2c8af5cf584789:5359.19"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.6,
            "range": "376.33 .. 395.0",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b f1e3510303ed78efc0d31b4b3d2c8af5cf584789:377.61 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3108.68,
            "range": "3089.17 .. 3126.52",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:3075.93"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2127.71,
            "range": "2111.55 .. 2244.29",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:2108.33 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 742.56,
            "range": "704.51 .. 788.63",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d f1e3510303ed78efc0d31b4b3d2c8af5cf584789:744.1 after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 249.4,
            "range": "236.93 .. 259.41",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.155,
            "range": "2.155 .. 2.16",
            "unit": "us",
            "extra": "sha256:7b34ef9644800fb8cf036c34dc96eac90508b726e51076d153fba2d3b1a2432c f1e3510303ed78efc0d31b4b3d2c8af5cf584789:2.162 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 506.592,
            "range": "504.465 .. 506.782",
            "unit": "us",
            "extra": "sha256:c2c5704435e9fc76d07467813d2917e42078aae6f71739d5165d6d4fce9f0a06 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:504.666 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 364.39,
            "range": "359.3 .. 386.63",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 15.613,
            "range": "15.549 .. 15.767",
            "unit": "us",
            "extra": "sha256:4cca7236c03372e338a3dd4f6d610d84a4596cf3f615a08e3b383379ec0743fd f1e3510303ed78efc0d31b4b3d2c8af5cf584789:15.694 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 602.39,
            "range": "592.55 .. 645.25",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.544,
            "range": "3.522 .. 3.569",
            "unit": "us",
            "extra": "sha256:6377a506bcfa9d5fec4d9aa39b64e8f354305b91c83f8f6acf5f7b4f5acc290e f1e3510303ed78efc0d31b4b3d2c8af5cf584789:3.583 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 856.624,
            "range": "852.723 .. 862.362",
            "unit": "us",
            "extra": "sha256:3d658391adb409be7e018373c4d1fa105cbf04d528e57d5c168d65bfff2b8683 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:856.394 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 203.83,
            "range": "189.6 .. 247.48",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.096,
            "range": "0.096 .. 0.096",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f f1e3510303ed78efc0d31b4b3d2c8af5cf584789:3.894 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.47,
            "range": "0.467 .. 0.485",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f f1e3510303ed78efc0d31b4b3d2c8af5cf584789:0.907 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.286,
            "range": "0.283 .. 0.287",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1.262 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 196.88,
            "range": "188.33 .. 212.62",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.065 .. 0.066",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:38.954 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.137,
            "range": "0.137 .. 0.137",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:0.193 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.486,
            "range": "2.483 .. 2.501",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:3.843 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.478,
            "range": "0.478 .. 0.479",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:15.562 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e37003cb8129f9907ffab6b21f7edb115f3e20c",
          "message": "Generalize refocusing and let compiled patterns call ordinary matchers (#739)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-23T10:06:12+08:00",
          "tree_id": "6fafd16f8b644163f157a2a8da2b15d8ff2fe2be",
          "url": "https://github.com/hkust-taco/mlscript/commit/4e37003cb8129f9907ffab6b21f7edb115f3e20c"
        },
        "date": 1797992704542,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6282.36,
            "range": "6260.13 .. 6432.01",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6123.51,
            "range": "6096.4 .. 6272.86",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1563.65,
            "range": "1471.4 .. 1781.0",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1378.46,
            "range": "1332.8 .. 1459.94",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7041.85,
            "range": "7036.46 .. 7105.5",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5791.75,
            "range": "5643.56 .. 6004.94",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.42,
            "range": "110.24 .. 124.52",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 6027.87,
            "range": "5953.63 .. 6102.89",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5859.33,
            "range": "5802.86 .. 5951.14",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1478.71,
            "range": "1365.48 .. 1653.38",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1318.83,
            "range": "1273.0 .. 1398.93",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6522.1,
            "range": "6521.26 .. 6568.9",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5401.47,
            "range": "5261.51 .. 5450.06",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.24,
            "range": "377.2 .. 385.66",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3086.4,
            "range": "3059.31 .. 3098.59",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2128.04,
            "range": "2125.68 .. 2139.04",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 769.23,
            "range": "739.76 .. 841.21",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 252.94,
            "range": "245.31 .. 264.9",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.161,
            "range": "2.151 .. 2.19",
            "unit": "us",
            "extra": "sha256:7b34ef9644800fb8cf036c34dc96eac90508b726e51076d153fba2d3b1a2432c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 508.136,
            "range": "502.723 .. 509.334",
            "unit": "us",
            "extra": "sha256:c2c5704435e9fc76d07467813d2917e42078aae6f71739d5165d6d4fce9f0a06 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 377.33,
            "range": "361.09 .. 392.64",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 15.551,
            "range": "15.487 .. 15.684",
            "unit": "us",
            "extra": "sha256:4cca7236c03372e338a3dd4f6d610d84a4596cf3f615a08e3b383379ec0743fd geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 606.58,
            "range": "598.75 .. 627.79",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.552,
            "range": "3.539 .. 3.615",
            "unit": "us",
            "extra": "sha256:6377a506bcfa9d5fec4d9aa39b64e8f354305b91c83f8f6acf5f7b4f5acc290e geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 858.298,
            "range": "856.879 .. 864.797",
            "unit": "us",
            "extra": "sha256:3d658391adb409be7e018373c4d1fa105cbf04d528e57d5c168d65bfff2b8683 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 196.13,
            "range": "183.69 .. 212.32",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.096,
            "range": "0.096 .. 0.097",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.486,
            "range": "0.47 .. 0.5",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.28,
            "range": "0.275 .. 0.29",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 196.1,
            "range": "185.59 .. 217.65",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.065 .. 0.065",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.137,
            "range": "0.136 .. 0.138",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.542,
            "range": "2.519 .. 2.551",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.479,
            "range": "0.479 .. 0.485",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9527e6cfd46a2e46ce4fb941c06173df0bf0e6c",
          "message": "Fix compiled patterns that read values from enclosing classes, objects and functions (#744)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-23T19:01:31+08:00",
          "tree_id": "89f40762c324a8f1d8278a17628687082532d4ab",
          "url": "https://github.com/hkust-taco/mlscript/commit/f9527e6cfd46a2e46ce4fb941c06173df0bf0e6c"
        },
        "date": 1798024811012,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6257.92,
            "range": "6257.11 .. 6438.21",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6106.77,
            "range": "6095.03 .. 6262.84",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1574.77,
            "range": "1477.18 .. 1767.0",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1400.09,
            "range": "1323.83 .. 1441.88",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 7001.55,
            "range": "6986.92 .. 7002.04",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5754.27,
            "range": "5661.55 .. 5941.48",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.34,
            "range": "109.63 .. 122.54",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5958.99,
            "range": "5911.84 .. 5982.14",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5805.31,
            "range": "5764.63 .. 5831.24",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1453.23,
            "range": "1371.37 .. 1639.02",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1279.2,
            "range": "1244.08 .. 1312.02",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6552.06,
            "range": "6507.63 .. 6640.37",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5325.86,
            "range": "5242.62 .. 5499.11",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.63,
            "range": "375.78 .. 386.15",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3083.31,
            "range": "3060.02 .. 3091.17",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2115.07,
            "range": "2105.94 .. 2123.34",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 733.73,
            "range": "701.38 .. 789.58",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 252.98,
            "range": "242.23 .. 265.51",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.158,
            "range": "2.143 .. 2.172",
            "unit": "us",
            "extra": "sha256:7b34ef9644800fb8cf036c34dc96eac90508b726e51076d153fba2d3b1a2432c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 507.075,
            "range": "504.086 .. 508.156",
            "unit": "us",
            "extra": "sha256:c2c5704435e9fc76d07467813d2917e42078aae6f71739d5165d6d4fce9f0a06 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 369.71,
            "range": "354.27 .. 403.81",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 15.637,
            "range": "15.495 .. 15.713",
            "unit": "us",
            "extra": "sha256:4cca7236c03372e338a3dd4f6d610d84a4596cf3f615a08e3b383379ec0743fd geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 589.47,
            "range": "577.66 .. 625.18",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.619,
            "range": "3.615 .. 3.62",
            "unit": "us",
            "extra": "sha256:6377a506bcfa9d5fec4d9aa39b64e8f354305b91c83f8f6acf5f7b4f5acc290e geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 877.956,
            "range": "876.288 .. 881.86",
            "unit": "us",
            "extra": "sha256:3d658391adb409be7e018373c4d1fa105cbf04d528e57d5c168d65bfff2b8683 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 194.58,
            "range": "182.52 .. 216.81",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.097,
            "range": "0.096 .. 0.101",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.476,
            "range": "0.471 .. 0.526",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.286,
            "range": "0.282 .. 0.291",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 198.25,
            "range": "180.4 .. 222.18",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.064,
            "range": "0.064 .. 0.065",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.137,
            "range": "0.137 .. 0.139",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.492,
            "range": "2.483 .. 2.55",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.477,
            "range": "0.477 .. 0.478",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a342140e264b89884d191972a1771e9e6cb6859",
          "message": "Separate reusable resolver graphs from temporary compilation state (#718)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-23T22:14:48+08:00",
          "tree_id": "3ea14d8adcb748a07c712babfd33e7e4a6196fa9",
          "url": "https://github.com/hkust-taco/mlscript/commit/9a342140e264b89884d191972a1771e9e6cb6859"
        },
        "date": 1798036647259,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6326.64,
            "range": "6309.99 .. 6339.46",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6167.73,
            "range": "6155.59 .. 6172.59",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1572.21,
            "range": "1450.94 .. 1798.88",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1342.15,
            "range": "1304.05 .. 1453.33",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6964.24,
            "range": "6959.24 .. 7036.95",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5644.96,
            "range": "5572.15 .. 5804.75",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.86,
            "range": "109.5 .. 125.68",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5949.01,
            "range": "5944.82 .. 5979.24",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5798.98,
            "range": "5788.7 .. 5820.1",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1451.5,
            "range": "1354.68 .. 1655.42",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1269.59,
            "range": "1230.12 .. 1364.6",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6497.66,
            "range": "6487.59 .. 6530.29",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5403.07,
            "range": "5203.42 .. 5509.03",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.75,
            "range": "376.18 .. 385.16",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3073.93,
            "range": "3067.03 .. 3086.06",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2186.17,
            "range": "2126.53 .. 2202.91",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 778.21,
            "range": "744.24 .. 839.86",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 250.68,
            "range": "238.46 .. 263.91",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.16,
            "range": "2.138 .. 2.161",
            "unit": "us",
            "extra": "sha256:7b34ef9644800fb8cf036c34dc96eac90508b726e51076d153fba2d3b1a2432c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 511.065,
            "range": "504.699 .. 517.936",
            "unit": "us",
            "extra": "sha256:c2c5704435e9fc76d07467813d2917e42078aae6f71739d5165d6d4fce9f0a06 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 365.64,
            "range": "350.69 .. 376.11",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 15.649,
            "range": "15.569 .. 15.728",
            "unit": "us",
            "extra": "sha256:4cca7236c03372e338a3dd4f6d610d84a4596cf3f615a08e3b383379ec0743fd geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 585.42,
            "range": "571.26 .. 599.4",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.627,
            "range": "3.608 .. 3.636",
            "unit": "us",
            "extra": "sha256:6377a506bcfa9d5fec4d9aa39b64e8f354305b91c83f8f6acf5f7b4f5acc290e geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 881.388,
            "range": "871.767 .. 881.686",
            "unit": "us",
            "extra": "sha256:3d658391adb409be7e018373c4d1fa105cbf04d528e57d5c168d65bfff2b8683 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 194.1,
            "range": "181.22 .. 206.88",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.096,
            "range": "0.096 .. 0.097",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.472,
            "range": "0.466 .. 0.487",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.287,
            "range": "0.274 .. 0.291",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 196.57,
            "range": "182.34 .. 206.63",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.065 .. 0.066",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.137,
            "range": "0.137 .. 0.143",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.493,
            "range": "2.486 .. 2.535",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.478,
            "range": "0.478 .. 0.483",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "4ab60ce3f40de00ead7ae74de5af7b8bbfc48b0b",
          "message": "Reject noOpt: false without changing the active optimizer",
          "timestamp": "2026-12-23T23:54:48+08:00",
          "tree_id": "220e8cb9ce6d89f46f852cd9db2dd409d56ae4ba",
          "url": "https://github.com/hkust-taco/mlscript/commit/4ab60ce3f40de00ead7ae74de5af7b8bbfc48b0b"
        },
        "date": 1798042975491,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6282.65,
            "range": "6260.1 .. 6372.72",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6122.87,
            "range": "6101.54 .. 6217.93",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1573.73,
            "range": "1461.73 .. 1788.94",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1379.31,
            "range": "1326.56 .. 1440.54",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6988.27,
            "range": "6966.23 .. 7045.36",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5655.04,
            "range": "5594.99 .. 5826.06",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / run / JS",
            "value": 111.99,
            "range": "109.74 .. 125.19",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 6010.27,
            "range": "5948.21 .. 6021.46",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5861.22,
            "range": "5797.33 .. 5865.44",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1454.24,
            "range": "1368.88 .. 1693.84",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1283.8,
            "range": "1220.7 .. 1359.9",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6498.87,
            "range": "6485.76 .. 6541.83",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5398.6,
            "range": "5186.1 .. 5567.45",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / run / JS",
            "value": 380.2,
            "range": "376.58 .. 386.88",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3058.65,
            "range": "3037.31 .. 3064.3",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2198.01,
            "range": "2194.83 .. 2198.29",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 782.82,
            "range": "719.88 .. 843.8",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 247.35,
            "range": "236.61 .. 261.15",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.163,
            "range": "2.148 .. 2.176",
            "unit": "us",
            "extra": "sha256:7b34ef9644800fb8cf036c34dc96eac90508b726e51076d153fba2d3b1a2432c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 511.152,
            "range": "511.122 .. 512.126",
            "unit": "us",
            "extra": "sha256:c2c5704435e9fc76d07467813d2917e42078aae6f71739d5165d6d4fce9f0a06 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 362.61,
            "range": "352.3 .. 399.45",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 15.564,
            "range": "15.516 .. 15.604",
            "unit": "us",
            "extra": "sha256:4cca7236c03372e338a3dd4f6d610d84a4596cf3f615a08e3b383379ec0743fd geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 591.97,
            "range": "572.63 .. 621.99",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.625,
            "range": "3.611 .. 3.635",
            "unit": "us",
            "extra": "sha256:6377a506bcfa9d5fec4d9aa39b64e8f354305b91c83f8f6acf5f7b4f5acc290e geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 885.205,
            "range": "867.425 .. 887.899",
            "unit": "us",
            "extra": "sha256:3d658391adb409be7e018373c4d1fa105cbf04d528e57d5c168d65bfff2b8683 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 194.29,
            "range": "184.06 .. 202.73",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.096,
            "range": "0.096 .. 0.097",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.475,
            "range": "0.471 .. 0.479",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.282,
            "range": "0.275 .. 0.282",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 197.8,
            "range": "183.59 .. 209.04",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.067,
            "range": "0.066 .. 0.068",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.139,
            "range": "0.138 .. 0.145",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.531,
            "range": "2.524 .. 2.532",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.484,
            "range": "0.481 .. 0.487",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66778187683dcdbfc483717f001fef6b28f2daa3",
          "message": "Prototype bounded return for refocusing stack parsers (#740)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T00:12:08+08:00",
          "tree_id": "634d6309bf840dbcf9b9ba303e9c1135a9a178a3",
          "url": "https://github.com/hkust-taco/mlscript/commit/66778187683dcdbfc483717f001fef6b28f2daa3"
        },
        "date": 1798129846998,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6310.75,
            "range": "6267.19 .. 6314.86",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6154.55,
            "range": "6112.98 .. 6164.69",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1549.81,
            "range": "1459.32 .. 1744.08",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1334.6,
            "range": "1299.46 .. 1406.86",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6914.9,
            "range": "6902.37 .. 7041.75",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5629.93,
            "range": "5571.0 .. 5969.97",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.47,
            "range": "110.18 .. 121.64",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 6006.83,
            "range": "6000.68 .. 6055.94",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5857.4,
            "range": "5852.47 .. 5894.38",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1445.54,
            "range": "1358.13 .. 1670.26",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1255.87,
            "range": "1226.78 .. 1282.04",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6462.8,
            "range": "6443.99 .. 6466.81",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5372.18,
            "range": "5172.15 .. 5517.97",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.43,
            "range": "375.45 .. 383.76",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3053.32,
            "range": "3040.84 .. 3113.29",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2093.97,
            "range": "2087.59 .. 2098.3",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 750.88,
            "range": "706.48 .. 770.65",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 245.47,
            "range": "235.26 .. 276.0",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.151,
            "range": "2.142 .. 2.163",
            "unit": "us",
            "extra": "sha256:7b34ef9644800fb8cf036c34dc96eac90508b726e51076d153fba2d3b1a2432c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 506.972,
            "range": "505.909 .. 510.955",
            "unit": "us",
            "extra": "sha256:c2c5704435e9fc76d07467813d2917e42078aae6f71739d5165d6d4fce9f0a06 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 358.17,
            "range": "351.73 .. 365.88",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 15.6,
            "range": "15.527 .. 15.656",
            "unit": "us",
            "extra": "sha256:4cca7236c03372e338a3dd4f6d610d84a4596cf3f615a08e3b383379ec0743fd geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 586.25,
            "range": "570.71 .. 649.46",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.615,
            "range": "3.594 .. 3.617",
            "unit": "us",
            "extra": "sha256:6377a506bcfa9d5fec4d9aa39b64e8f354305b91c83f8f6acf5f7b4f5acc290e geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 882.126,
            "range": "881.563 .. 886.364",
            "unit": "us",
            "extra": "sha256:3d658391adb409be7e018373c4d1fa105cbf04d528e57d5c168d65bfff2b8683 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 189.95,
            "range": "178.66 .. 199.19",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.097,
            "range": "0.096 .. 0.098",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.472,
            "range": "0.471 .. 0.478",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.284,
            "range": "0.282 .. 0.287",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 193.96,
            "range": "185.73 .. 208.64",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.065 .. 0.065",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.137,
            "range": "0.136 .. 0.137",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.496,
            "range": "2.472 .. 2.516",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.479,
            "range": "0.476 .. 0.482",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0c31f55317e366cafbc5f63f989da25c0e5a13c",
          "message": "Diagnose assignments to receiver references and unsupported staged mutable construction (#668)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T00:50:46+08:00",
          "tree_id": "9d8f035497b2d3d4b4c721ff5082936a8f3e6355",
          "url": "https://github.com/hkust-taco/mlscript/commit/e0c31f55317e366cafbc5f63f989da25c0e5a13c"
        },
        "date": 1798132641876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6320.01,
            "range": "6255.71 .. 6353.28",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6158.13,
            "range": "6107.29 .. 6201.05",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1548.47,
            "range": "1410.3 .. 1807.26",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1357.68,
            "range": "1313.92 .. 1429.87",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6872.24,
            "range": "6871.25 .. 6893.25",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5598.56,
            "range": "5540.71 .. 5871.46",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.22,
            "range": "110.05 .. 121.25",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5997.12,
            "range": "5922.88 .. 6019.57",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5833.36,
            "range": "5768.38 .. 5857.09",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1424.85,
            "range": "1370.99 .. 1682.11",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1258.43,
            "range": "1187.04 .. 1396.18",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6435.79,
            "range": "6434.2 .. 6473.4",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5363.76,
            "range": "5174.95 .. 5387.77",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / run / JS",
            "value": 379.28,
            "range": "376.37 .. 390.47",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3046.53,
            "range": "3029.8 .. 3061.39",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2095.18,
            "range": "2091.13 .. 2190.99",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 752.55,
            "range": "704.86 .. 769.91",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 246.15,
            "range": "239.58 .. 259.25",
            "unit": "ms",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.158,
            "range": "2.153 .. 2.163",
            "unit": "us",
            "extra": "sha256:7b34ef9644800fb8cf036c34dc96eac90508b726e51076d153fba2d3b1a2432c geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 509.953,
            "range": "505.829 .. 516.619",
            "unit": "us",
            "extra": "sha256:c2c5704435e9fc76d07467813d2917e42078aae6f71739d5165d6d4fce9f0a06 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 362,
            "range": "352.17 .. 393.35",
            "unit": "ms",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 15.69,
            "range": "15.658 .. 15.77",
            "unit": "us",
            "extra": "sha256:4cca7236c03372e338a3dd4f6d610d84a4596cf3f615a08e3b383379ec0743fd geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 581.91,
            "range": "576.05 .. 593.64",
            "unit": "ms",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 3.622,
            "range": "3.608 .. 3.629",
            "unit": "us",
            "extra": "sha256:6377a506bcfa9d5fec4d9aa39b64e8f354305b91c83f8f6acf5f7b4f5acc290e geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 876.334,
            "range": "871.259 .. 881.562",
            "unit": "us",
            "extra": "sha256:3d658391adb409be7e018373c4d1fa105cbf04d528e57d5c168d65bfff2b8683 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 193.03,
            "range": "181.9 .. 203.12",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.096,
            "range": "0.096 .. 0.096",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.472,
            "range": "0.471 .. 0.478",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.282,
            "range": "0.276 .. 0.285",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 193.87,
            "range": "179.19 .. 202.15",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.065 .. 0.065",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.138,
            "range": "0.137 .. 0.138",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.505,
            "range": "2.496 .. 2.526",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.48,
            "range": "0.478 .. 0.484",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97486a4a952fbcf908d3519c185bc67a1742ffe4",
          "message": "Benchmark refocused NIER and precedence-aware shift-reduce parsing in perf CI (#741)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T01:01:36+08:00",
          "tree_id": "6b3423b4ec2386050315c7c6f033925cd9470b84",
          "url": "https://github.com/hkust-taco/mlscript/commit/97486a4a952fbcf908d3519c185bc67a1742ffe4"
        },
        "date": 1798138791337,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6282.28,
            "range": "6254.75 .. 6355.46",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6130.79,
            "range": "6091.2 .. 6192.66",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1570.52,
            "range": "1448.27 .. 1807.37",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1409.88,
            "range": "1332.93 .. 1448.49",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6917.2,
            "range": "6887.27 .. 6919.73",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5630.49,
            "range": "5580.5 .. 5915.21",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.56,
            "range": "110.08 .. 121.91",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5966.08,
            "range": "5937.18 .. 6001.62",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5817.48,
            "range": "5781.37 .. 5838.34",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1434.97,
            "range": "1345.49 .. 1629.15",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1297.47,
            "range": "1234.42 .. 1375.31",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6460.69,
            "range": "6424.02 .. 6576.48",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5356.99,
            "range": "5152.23 .. 5414.09",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.67,
            "range": "376.94 .. 384.36",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3026.3,
            "range": "3021.59 .. 3064.24",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2092.42,
            "range": "2088.72 .. 2202.93",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 779.32,
            "range": "741.64 .. 819.36",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 278.47,
            "range": "266.95 .. 288.31",
            "unit": "ms",
            "extra": "sha256:d5414f833494dcdf79a2298da40cda7f6a6cf69576f7f9938cda8758699b7980 e0c31f55317e366cafbc5f63f989da25c0e5a13c:281.45 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.475,
            "range": "2.461 .. 2.489",
            "unit": "us",
            "extra": "sha256:e2665afb1aeefff07bbb5a4dc10bb1fe5ad27dab24dbbf9d47267b17b9976ae6 e0c31f55317e366cafbc5f63f989da25c0e5a13c:2.48 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 586.154,
            "range": "584.271 .. 589.514",
            "unit": "us",
            "extra": "sha256:efdc624131a35c38e2b812e52e525ed09cbd4c128ed3cb96d941b1a34eea81d6 e0c31f55317e366cafbc5f63f989da25c0e5a13c:586.665 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 572.06,
            "range": "559.41 .. 584.53",
            "unit": "ms",
            "extra": "sha256:1b799bb72781acb387ddfe128424c42e780eb0ab1d4014a3180fb7bf0ff32154 e0c31f55317e366cafbc5f63f989da25c0e5a13c:575.12 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 18.338,
            "range": "18.249 .. 18.364",
            "unit": "us",
            "extra": "sha256:b03dcec4abfb04690fc8e39a4be6ab316043761f566359f63c39f195cf217bd4 e0c31f55317e366cafbc5f63f989da25c0e5a13c:18.328 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 1020.22,
            "range": "1005.37 .. 1068.1",
            "unit": "ms",
            "extra": "sha256:97315ab8a46db674a73be5dd4dcd3045eefce686330c5971f3f7802c1422d673 e0c31f55317e366cafbc5f63f989da25c0e5a13c:1007.0 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 4.526,
            "range": "4.499 .. 4.549",
            "unit": "us",
            "extra": "sha256:63b7cb8efdf07139aa39a2faae62c07e3331dcbf6420306cba4c2c658554cf46 e0c31f55317e366cafbc5f63f989da25c0e5a13c:4.533 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 1114.355,
            "range": "1110.705 .. 1125.47",
            "unit": "us",
            "extra": "sha256:2a6f00d3477354d8467fcd8648c542d8de6303111987b07926ddd3ff54883c8f e0c31f55317e366cafbc5f63f989da25c0e5a13c:1116.13 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 193.46,
            "range": "178.8 .. 200.09",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.097,
            "range": "0.096 .. 0.098",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.488,
            "range": "0.481 .. 0.495",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.284,
            "range": "0.278 .. 0.285",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 193.1,
            "range": "179.98 .. 204.95",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.064 .. 0.065",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.137,
            "range": "0.137 .. 0.137",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.489,
            "range": "2.473 .. 2.495",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.477,
            "range": "0.475 .. 0.478",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30528d53979163b13cb66792e87b41f766874be6",
          "message": "Expand standard JavaScript declarations in the base Prelude (#675)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-25T01:03:51+08:00",
          "tree_id": "a6df62e49162b6ed961d952499b2f96c6fe03cd9",
          "url": "https://github.com/hkust-taco/mlscript/commit/30528d53979163b13cb66792e87b41f766874be6"
        },
        "date": 1798142125659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6317.09,
            "range": "6277.29 .. 6341.02",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6164.59,
            "range": "6116.67 .. 6183.2",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1548.15,
            "range": "1429.98 .. 1765.32",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1335.42,
            "range": "1308.63 .. 1406.87",
            "unit": "ms",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6927.83,
            "range": "6857.37 .. 6929.96",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5632.99,
            "range": "5587.39 .. 5864.33",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.16,
            "range": "109.83 .. 119.58",
            "unit": "ms",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 5987.32,
            "range": "5940.87 .. 6043.29",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5839.33,
            "range": "5794.09 .. 5859.34",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1441.7,
            "range": "1340.28 .. 1656.65",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1277.04,
            "range": "1237.14 .. 1328.64",
            "unit": "ms",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6469.12,
            "range": "6441.24 .. 6474.51",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5408.04,
            "range": "5178.21 .. 5511.38",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / run / JS",
            "value": 378.54,
            "range": "376.97 .. 383.21",
            "unit": "ms",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3038.44,
            "range": "3032.35 .. 3108.55",
            "unit": "ms",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2078.3,
            "range": "2075.05 .. 2083.06",
            "unit": "ms",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 744.08,
            "range": "699.39 .. 794.69",
            "unit": "ms",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 278.87,
            "range": "268.65 .. 303.97",
            "unit": "ms",
            "extra": "sha256:d5414f833494dcdf79a2298da40cda7f6a6cf69576f7f9938cda8758699b7980 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.472,
            "range": "2.459 .. 2.472",
            "unit": "us",
            "extra": "sha256:e2665afb1aeefff07bbb5a4dc10bb1fe5ad27dab24dbbf9d47267b17b9976ae6 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 588.276,
            "range": "588.098 .. 588.851",
            "unit": "us",
            "extra": "sha256:efdc624131a35c38e2b812e52e525ed09cbd4c128ed3cb96d941b1a34eea81d6 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 575.14,
            "range": "562.82 .. 605.32",
            "unit": "ms",
            "extra": "sha256:1b799bb72781acb387ddfe128424c42e780eb0ab1d4014a3180fb7bf0ff32154 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 18.36,
            "range": "18.278 .. 18.445",
            "unit": "us",
            "extra": "sha256:b03dcec4abfb04690fc8e39a4be6ab316043761f566359f63c39f195cf217bd4 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 1003.16,
            "range": "983.69 .. 1017.25",
            "unit": "ms",
            "extra": "sha256:97315ab8a46db674a73be5dd4dcd3045eefce686330c5971f3f7802c1422d673 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 4.54,
            "range": "4.519 .. 4.572",
            "unit": "us",
            "extra": "sha256:63b7cb8efdf07139aa39a2faae62c07e3331dcbf6420306cba4c2c658554cf46 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 1109.096,
            "range": "1108.626 .. 1111.182",
            "unit": "us",
            "extra": "sha256:2a6f00d3477354d8467fcd8648c542d8de6303111987b07926ddd3ff54883c8f geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 192.21,
            "range": "179.97 .. 206.4",
            "unit": "ms",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.096,
            "range": "0.096 .. 0.097",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.471,
            "range": "0.469 .. 0.479",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.278,
            "range": "0.274 .. 0.284",
            "unit": "us",
            "extra": "sha256:5fe4478ad7d44bf14350bcdabda4ff13b7c75466cd9bea17cf3f1f65b1cba42f geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 195.35,
            "range": "178.9 .. 202.47",
            "unit": "ms",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.065 .. 0.066",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.138,
            "range": "0.138 .. 0.139",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.503,
            "range": "2.478 .. 2.553",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.481,
            "range": "0.476 .. 0.5",
            "unit": "us",
            "extra": "sha256:a19b4020acd0efd1dfe3cb11b4fe38ec528aaa68d396caa71ad669047afe2909 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "5eea7e90bcfc0c8feb9740e8a6af0cfe37a10340",
          "message": "Verify complete CI reports against samples, input fingerprints and output modules",
          "timestamp": "2026-12-26T11:58:26+08:00",
          "tree_id": "9a6f5682e4a242341020ddacd1cde3102488e067",
          "url": "https://github.com/hkust-taco/mlscript/commit/5eea7e90bcfc0c8feb9740e8a6af0cfe37a10340"
        },
        "date": 1798260515649,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6248.72,
            "range": "6220.05 .. 6308.47",
            "unit": "ms",
            "extra": "sha256:60d07835e20d9ab7124c27d3a6a3654b7fed5100ad9a297663017ba0aefdf42b 30528d53979163b13cb66792e87b41f766874be6:6337.25 fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6097.56,
            "range": "6070.71 .. 6145.12",
            "unit": "ms",
            "extra": "sha256:60d07835e20d9ab7124c27d3a6a3654b7fed5100ad9a297663017ba0aefdf42b 30528d53979163b13cb66792e87b41f766874be6:6184.52 first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1559.15,
            "range": "1440.36 .. 1753.34",
            "unit": "ms",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac 30528d53979163b13cb66792e87b41f766874be6:1553.32 after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1369.57,
            "range": "1316.8 .. 1410.6",
            "unit": "ms",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac 30528d53979163b13cb66792e87b41f766874be6:1351.34 after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6882.65,
            "range": "6862.36 .. 6997.34",
            "unit": "ms",
            "extra": "sha256:490bbf24cea38fb8a2249b0256302a704b5fdeea3258c3d9fcddc9fb39d84409 30528d53979163b13cb66792e87b41f766874be6:6987.73 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5619.86,
            "range": "5573.05 .. 5763.74",
            "unit": "ms",
            "extra": "sha256:490bbf24cea38fb8a2249b0256302a704b5fdeea3258c3d9fcddc9fb39d84409 30528d53979163b13cb66792e87b41f766874be6:5668.34"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.27,
            "range": "110.27 .. 122.68",
            "unit": "ms",
            "extra": "sha256:cc5de7878a7038c8693dd73c80bb86c2dc157cac87af7ff11a42aed83c539d9f 30528d53979163b13cb66792e87b41f766874be6:112.26 after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 6022.3,
            "range": "6005.49 .. 6046.57",
            "unit": "ms",
            "extra": "sha256:91505be33e269d41c64ebb507f2e8bb44a77b66bc522268666ee3bb34bc090a0 30528d53979163b13cb66792e87b41f766874be6:6091.35 fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5858.74,
            "range": "5854.89 .. 5898.37",
            "unit": "ms",
            "extra": "sha256:91505be33e269d41c64ebb507f2e8bb44a77b66bc522268666ee3bb34bc090a0 30528d53979163b13cb66792e87b41f766874be6:5924.83 first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1425.52,
            "range": "1360.75 .. 1667.78",
            "unit": "ms",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 30528d53979163b13cb66792e87b41f766874be6:1470.91 after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1288.25,
            "range": "1232.86 .. 1346.03",
            "unit": "ms",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 30528d53979163b13cb66792e87b41f766874be6:1291.79 after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6471.23,
            "range": "6452.82 .. 6592.21",
            "unit": "ms",
            "extra": "sha256:8bbee3bd27a0af0131581fb33d7f3581f2563519e5bd38d38fa109f9532c4b28 30528d53979163b13cb66792e87b41f766874be6:6523.5 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5371.16,
            "range": "5172.16 .. 5394.52",
            "unit": "ms",
            "extra": "sha256:8bbee3bd27a0af0131581fb33d7f3581f2563519e5bd38d38fa109f9532c4b28 30528d53979163b13cb66792e87b41f766874be6:5436.96"
          },
          {
            "name": "nofib / run / JS",
            "value": 383.23,
            "range": "375.88 .. 390.79",
            "unit": "ms",
            "extra": "sha256:0c4cae1461d01cb82c7357e7b9dba457ca0dad872de8c3f7f7e3695ed5dca8ca 30528d53979163b13cb66792e87b41f766874be6:382.04 after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3039.86,
            "range": "3029.56 .. 3050.4",
            "unit": "ms",
            "extra": "sha256:82a9978ce33f892176fcfd16edc81ec91a9e351cefede38612edc6b0034939d5 30528d53979163b13cb66792e87b41f766874be6:3115.64"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2090.45,
            "range": "2087.95 .. 2092.07",
            "unit": "ms",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 30528d53979163b13cb66792e87b41f766874be6:2115.33 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 762.99,
            "range": "701.16 .. 818.03",
            "unit": "ms",
            "extra": "sha256:03dd00d49e617056bf337d76e9237b84eb69f6d4a7aa846a866c498a6b2836ce 30528d53979163b13cb66792e87b41f766874be6:735.26 after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 284.52,
            "range": "274.17 .. 296.0",
            "unit": "ms",
            "extra": "sha256:5170a57e549141588e840f9fce8b805818b017d21ce9295e6b13459e3010c49f 30528d53979163b13cb66792e87b41f766874be6:278.48 all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.473,
            "range": "2.467 .. 2.495",
            "unit": "us",
            "extra": "sha256:bff20d2585eec1a8617f23a4eee542a2d1f24512bc6dec119a3c2ab0054e196d 30528d53979163b13cb66792e87b41f766874be6:2.481 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 590.673,
            "range": "586.361 .. 592.727",
            "unit": "us",
            "extra": "sha256:904b3fa78f2f868714532e80f661abfd6ee6ec83af0c995f4c0cdb3645d296be 30528d53979163b13cb66792e87b41f766874be6:590.601 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 569.23,
            "range": "555.01 .. 642.77",
            "unit": "ms",
            "extra": "sha256:df3e85d36b4e40ee8107914b9d9680443b87af9cfa21b7a57c579321b651d2f2 30528d53979163b13cb66792e87b41f766874be6:572.9 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 18.332,
            "range": "18.299 .. 18.449",
            "unit": "us",
            "extra": "sha256:cd72bf3a9c81a3fd7bd8db395b2c3e0018bbdae8298279eb67f09f0a5e819721 30528d53979163b13cb66792e87b41f766874be6:18.417 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 998.54,
            "range": "972.65 .. 1054.35",
            "unit": "ms",
            "extra": "sha256:36b841f8df9363f7c422c89c7b616f97efd17f9d826f58dae81dde574ab75064 30528d53979163b13cb66792e87b41f766874be6:994.1 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 4.522,
            "range": "4.513 .. 4.543",
            "unit": "us",
            "extra": "sha256:1c54c26d6b41215a366171ca9edffed1d72beac829023b52f60c911ed6b0c7db 30528d53979163b13cb66792e87b41f766874be6:4.494 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 1111.828,
            "range": "1108.787 .. 1119.445",
            "unit": "us",
            "extra": "sha256:4cc3722623e767389da21e68878141c04d8db3f0e93db5627208541cc396565f 30528d53979163b13cb66792e87b41f766874be6:1115.635 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 190.37,
            "range": "182.12 .. 206.7",
            "unit": "ms",
            "extra": "sha256:fd871c89339498f9ebcb9da95c2353e8e971391942952716de7a4094c6f5a17a 30528d53979163b13cb66792e87b41f766874be6:194.17 after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.096,
            "range": "0.096 .. 0.097",
            "unit": "us",
            "extra": "sha256:b91c7985fc4050ac51958ec8876e41cedee2784543d6fcd6cd098a90390bd497 30528d53979163b13cb66792e87b41f766874be6:0.097 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.476,
            "range": "0.47 .. 0.492",
            "unit": "us",
            "extra": "sha256:b91c7985fc4050ac51958ec8876e41cedee2784543d6fcd6cd098a90390bd497 30528d53979163b13cb66792e87b41f766874be6:0.478 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.282,
            "range": "0.28 .. 0.286",
            "unit": "us",
            "extra": "sha256:b91c7985fc4050ac51958ec8876e41cedee2784543d6fcd6cd098a90390bd497 30528d53979163b13cb66792e87b41f766874be6:0.281 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 194.04,
            "range": "180.39 .. 224.31",
            "unit": "ms",
            "extra": "sha256:83f7a8fe6bb112032f237bb7aa0533be62336e285807c34de40ee1b9114077b8 30528d53979163b13cb66792e87b41f766874be6:195.21 after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.064 .. 0.066",
            "unit": "us",
            "extra": "sha256:1b02c2c7831dcd4b6b2ca79061fcc357cf8ff53fe2699ee88dc74ae9f8fbe13a 30528d53979163b13cb66792e87b41f766874be6:0.065 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.137,
            "range": "0.136 .. 0.138",
            "unit": "us",
            "extra": "sha256:1b02c2c7831dcd4b6b2ca79061fcc357cf8ff53fe2699ee88dc74ae9f8fbe13a 30528d53979163b13cb66792e87b41f766874be6:0.138 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.483,
            "range": "2.482 .. 2.519",
            "unit": "us",
            "extra": "sha256:1b02c2c7831dcd4b6b2ca79061fcc357cf8ff53fe2699ee88dc74ae9f8fbe13a 30528d53979163b13cb66792e87b41f766874be6:2.495 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.479,
            "range": "0.475 .. 0.487",
            "unit": "us",
            "extra": "sha256:1b02c2c7831dcd4b6b2ca79061fcc357cf8ff53fe2699ee88dc74ae9f8fbe13a 30528d53979163b13cb66792e87b41f766874be6:0.479 geometric mean of per-case times in microseconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75f57f3c22388d864aee4db8aa321835e14e19e8",
          "message": "Build MLscript test packages with transitive vendoring (#682)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-26T18:14:28+08:00",
          "tree_id": "09ed5d09883adb013381e2669268a3cdfc768c5a",
          "url": "https://github.com/hkust-taco/mlscript/commit/75f57f3c22388d864aee4db8aa321835e14e19e8"
        },
        "date": 1798282009323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold (process)",
            "value": 6380.97,
            "range": "6285.71 .. 6388.55",
            "unit": "ms",
            "extra": "sha256:60d07835e20d9ab7124c27d3a6a3654b7fed5100ad9a297663017ba0aefdf42b fresh JVM, including startup"
          },
          {
            "name": "parsing / compile / JVM cold",
            "value": 6212.24,
            "range": "6131.09 .. 6220.49",
            "unit": "ms",
            "extra": "sha256:60d07835e20d9ab7124c27d3a6a3654b7fed5100ad9a297663017ba0aefdf42b first compilation in a fresh JVM"
          },
          {
            "name": "parsing / compile / JVM warm",
            "value": 1550.87,
            "range": "1456.48 .. 1792.83",
            "unit": "ms",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm (40 warm-ups)",
            "value": 1329.03,
            "range": "1281.78 .. 1440.99",
            "unit": "ms",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JS cold",
            "value": 6999.33,
            "range": "6991.11 .. 7028.77",
            "unit": "ms",
            "extra": "sha256:490bbf24cea38fb8a2249b0256302a704b5fdeea3258c3d9fcddc9fb39d84409 first compilation after loading the compiler"
          },
          {
            "name": "parsing / compile / JS warm",
            "value": 5822.8,
            "range": "5591.33 .. 5930.1",
            "unit": "ms",
            "extra": "sha256:490bbf24cea38fb8a2249b0256302a704b5fdeea3258c3d9fcddc9fb39d84409"
          },
          {
            "name": "parsing / run / JS",
            "value": 112.92,
            "range": "110.46 .. 124.01",
            "unit": "ms",
            "extra": "sha256:cc5de7878a7038c8693dd73c80bb86c2dc157cac87af7ff11a42aed83c539d9f after 3 warm-up runs"
          },
          {
            "name": "nofib / compile / JVM cold (process)",
            "value": 6025.99,
            "range": "5978.71 .. 6130.51",
            "unit": "ms",
            "extra": "sha256:91505be33e269d41c64ebb507f2e8bb44a77b66bc522268666ee3bb34bc090a0 fresh JVM, including startup"
          },
          {
            "name": "nofib / compile / JVM cold",
            "value": 5877.09,
            "range": "5825.65 .. 5976.59",
            "unit": "ms",
            "extra": "sha256:91505be33e269d41c64ebb507f2e8bb44a77b66bc522268666ee3bb34bc090a0 first compilation in a fresh JVM"
          },
          {
            "name": "nofib / compile / JVM warm",
            "value": 1448.94,
            "range": "1363.84 .. 1657.98",
            "unit": "ms",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm (40 warm-ups)",
            "value": 1270.7,
            "range": "1231.7 .. 1358.47",
            "unit": "ms",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JS cold",
            "value": 6562.97,
            "range": "6552.29 .. 6634.15",
            "unit": "ms",
            "extra": "sha256:8bbee3bd27a0af0131581fb33d7f3581f2563519e5bd38d38fa109f9532c4b28 first compilation after loading the compiler"
          },
          {
            "name": "nofib / compile / JS warm",
            "value": 5452.29,
            "range": "5221.91 .. 5493.43",
            "unit": "ms",
            "extra": "sha256:8bbee3bd27a0af0131581fb33d7f3581f2563519e5bd38d38fa109f9532c4b28"
          },
          {
            "name": "nofib / run / JS",
            "value": 380.82,
            "range": "375.81 .. 388.74",
            "unit": "ms",
            "extra": "sha256:0c4cae1461d01cb82c7357e7b9dba457ca0dad872de8c3f7f7e3695ed5dca8ca after 3 warm-up runs"
          },
          {
            "name": "worksheet / load / JVM",
            "value": 3106.74,
            "range": "3101.11 .. 3161.82",
            "unit": "ms",
            "extra": "sha256:82a9978ce33f892176fcfd16edc81ec91a9e351cefede38612edc6b0034939d5"
          },
          {
            "name": "worksheet / load / JS",
            "value": 2113.01,
            "range": "2108.44 .. 2131.46",
            "unit": "ms",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 loading the compiler and the session"
          },
          {
            "name": "finger-tree-stress / compile / JVM warm (40 warm-ups)",
            "value": 753.8,
            "range": "708.77 .. 897.07",
            "unit": "ms",
            "extra": "sha256:03dd00d49e617056bf337d76e9237b84eb69f6d4a7aa846a866c498a6b2836ce after 40 warm-up compilations"
          },
          {
            "name": "recursive / patterns / compile / JVM warm (40 warm-ups)",
            "value": 281.88,
            "range": "269.03 .. 317.42",
            "unit": "ms",
            "extra": "sha256:5170a57e549141588e840f9fce8b805818b017d21ce9295e6b13459e3010c49f all recursive pattern modules"
          },
          {
            "name": "recursive / patterns / run / JS (4 to 256)",
            "value": 2.482,
            "range": "2.48 .. 2.491",
            "unit": "us",
            "extra": "sha256:bff20d2585eec1a8617f23a4eee542a2d1f24512bc6dec119a3c2ab0054e196d geometric mean of per-workload times in microseconds"
          },
          {
            "name": "recursive / patterns / run / JS (8192)",
            "value": 589.031,
            "range": "588.846 .. 592.013",
            "unit": "us",
            "extra": "sha256:904b3fa78f2f868714532e80f661abfd6ee6ec83af0c995f4c0cdb3645d296be geometric mean of per-workload times in microseconds"
          },
          {
            "name": "ordinary / patterns / compile / JVM warm (40 warm-ups)",
            "value": 573.8,
            "range": "563.86 .. 592.32",
            "unit": "ms",
            "extra": "sha256:df3e85d36b4e40ee8107914b9d9680443b87af9cfa21b7a57c579321b651d2f2 all recursive pattern modules"
          },
          {
            "name": "ordinary / patterns / run / JS (4 to 256)",
            "value": 18.364,
            "range": "18.244 .. 18.421",
            "unit": "us",
            "extra": "sha256:cd72bf3a9c81a3fd7bd8db395b2c3e0018bbdae8298279eb67f09f0a5e819721 geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / compile / JVM warm (40 warm-ups)",
            "value": 1012.83,
            "range": "980.38 .. 1084.94",
            "unit": "ms",
            "extra": "sha256:36b841f8df9363f7c422c89c7b616f97efd17f9d826f58dae81dde574ab75064 all recursive pattern modules"
          },
          {
            "name": "compiled / patterns / run / JS (4 to 256)",
            "value": 4.532,
            "range": "4.531 .. 4.568",
            "unit": "us",
            "extra": "sha256:1c54c26d6b41215a366171ca9edffed1d72beac829023b52f60c911ed6b0c7db geometric mean of per-workload times in microseconds"
          },
          {
            "name": "compiled / patterns / run / JS (8192)",
            "value": 1111.358,
            "range": "1094.265 .. 1116.985",
            "unit": "us",
            "extra": "sha256:4cc3722623e767389da21e68878141c04d8db3f0e93db5627208541cc396565f geometric mean of per-workload times in microseconds"
          },
          {
            "name": "typical / strings / compile / JVM warm (40 warm-ups)",
            "value": 195.19,
            "range": "185.24 .. 203.08",
            "unit": "ms",
            "extra": "sha256:fd871c89339498f9ebcb9da95c2353e8e971391942952716de7a4094c6f5a17a after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / run / JS (recognition)",
            "value": 0.097,
            "range": "0.096 .. 0.097",
            "unit": "us",
            "extra": "sha256:b91c7985fc4050ac51958ec8876e41cedee2784543d6fcd6cd098a90390bd497 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (values)",
            "value": 0.482,
            "range": "0.473 .. 0.492",
            "unit": "us",
            "extra": "sha256:b91c7985fc4050ac51958ec8876e41cedee2784543d6fcd6cd098a90390bd497 geometric mean of per-case times in microseconds"
          },
          {
            "name": "typical / strings / run / JS (prefix)",
            "value": 0.277,
            "range": "0.275 .. 0.281",
            "unit": "us",
            "extra": "sha256:b91c7985fc4050ac51958ec8876e41cedee2784543d6fcd6cd098a90390bd497 geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / compile / JVM warm (40 warm-ups)",
            "value": 198.9,
            "range": "179.53 .. 230.0",
            "unit": "ms",
            "extra": "sha256:83f7a8fe6bb112032f237bb7aa0533be62336e285807c34de40ee1b9114077b8 after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / run / JS (ambiguous rejection)",
            "value": 0.065,
            "range": "0.065 .. 0.066",
            "unit": "us",
            "extra": "sha256:1b02c2c7831dcd4b6b2ca79061fcc357cf8ff53fe2699ee88dc74ae9f8fbe13a geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (long remainder)",
            "value": 0.137,
            "range": "0.137 .. 0.137",
            "unit": "us",
            "extra": "sha256:1b02c2c7831dcd4b6b2ca79061fcc357cf8ff53fe2699ee88dc74ae9f8fbe13a geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (recursive values)",
            "value": 2.489,
            "range": "2.477 .. 2.493",
            "unit": "us",
            "extra": "sha256:1b02c2c7831dcd4b6b2ca79061fcc357cf8ff53fe2699ee88dc74ae9f8fbe13a geometric mean of per-case times in microseconds"
          },
          {
            "name": "stress / strings / run / JS (lookahead)",
            "value": 0.477,
            "range": "0.475 .. 0.477",
            "unit": "us",
            "extra": "sha256:1b02c2c7831dcd4b6b2ca79061fcc357cf8ff53fe2699ee88dc74ae9f8fbe13a geometric mean of per-case times in microseconds"
          }
        ]
      }
    ],
    "Memory": [
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "266da4b18480f260637f38c04ce99983dbfcbe2e",
          "message": "Publish a dashboard page and a new comment for every PR performance run (#660)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-12T11:26:15+08:00",
          "tree_id": "f8cd5a89d1e0a46ea7133b2fec54ce1616325bcb",
          "url": "https://github.com/hkust-taco/mlscript/commit/266da4b18480f260637f38c04ce99983dbfcbe2e"
        },
        "date": 1797046249029,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 784.92,
            "range": "773.31 .. 805.19",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1541.38,
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2201.5,
            "unit": "MB"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 257.95,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 750.3,
            "range": "747.62 .. 751.31",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1476.62,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1175.34,
            "unit": "MB"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 218.56,
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.36,
            "range": "39.24 .. 39.49",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 380.78,
            "range": "374.22 .. 385.05",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.78,
            "range": "125.77 .. 125.8",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.02,
            "range": "107.01 .. 107.03",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.33,
            "range": "395.5 .. 397.42",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 448.41,
            "range": "448.03 .. 449.38",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b10020325599044f8985155687a96fa342390a27",
          "message": "Preserve call annotations on captured local getters (#666)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-12T12:41:35+08:00",
          "tree_id": "07424f031a75b1bb1f055f7b77bb48bea8ab1e4d",
          "url": "https://github.com/hkust-taco/mlscript/commit/b10020325599044f8985155687a96fa342390a27"
        },
        "date": 1797051546069,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 773.78,
            "range": "763.77 .. 777.19",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1636.86,
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2156.05,
            "unit": "MB"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 257.81,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 771.06,
            "range": "769.94 .. 778.17",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1558.56,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1222.8,
            "unit": "MB"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 218.62,
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.36,
            "range": "39.23 .. 39.41",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 365.86,
            "range": "361.83 .. 380.61",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.8,
            "range": "125.79 .. 125.81",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.03,
            "range": "107.02 .. 107.03",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.97,
            "range": "394.7 .. 397.84",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 450.81,
            "range": "446.14 .. 451.0",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8041c7ada123e3c94aa8df2a2505993d3d0776a",
          "message": "Cover source-level try and finally unwinding in MLscript 0.3.x (#678)\n\nExercise source cleanup directly on normal and abrupt exits, including nested exceptions.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-12T16:57:41+08:00",
          "tree_id": "639881543dd867b6f0232e6edae4bcd0f3c66e39",
          "url": "https://github.com/hkust-taco/mlscript/commit/a8041c7ada123e3c94aa8df2a2505993d3d0776a"
        },
        "date": 1797067199283,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 759.17,
            "range": "757.92 .. 771.64",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1484.95,
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2199.14,
            "unit": "MB"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 257.78,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 770.98,
            "range": "733.59 .. 795.84",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1583.55,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1078.52,
            "unit": "MB"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 218.39,
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.44,
            "range": "39.41 .. 39.54",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 377.22,
            "range": "372.34 .. 382.86",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.78,
            "range": "125.78 .. 125.79",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.01,
            "range": "107.01 .. 107.01",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.73,
            "range": "395.97 .. 398.81",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 448.75,
            "range": "446.83 .. 449.89",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ddfe6efa8cb283150afb26f2c9bb8c4d5800183",
          "message": "Preserve JavaScript module initializer effects without top-level returns (#674)\n\nAdapt the compiler work from hkust-taco/mlscript#367 by Luyu Cheng and contributors.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-12T17:02:17+08:00",
          "tree_id": "2420f39764736f8ca0f404bffa95b314d865625b",
          "url": "https://github.com/hkust-taco/mlscript/commit/3ddfe6efa8cb283150afb26f2c9bb8c4d5800183"
        },
        "date": 1797067918681,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 760.62,
            "range": "756.19 .. 788.58",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1585.98,
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2051.94,
            "unit": "MB"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 259.22,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 781.84,
            "range": "743.88 .. 789.16",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1436.53,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1221.06,
            "unit": "MB"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 218.73,
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.4,
            "range": "39.3 .. 39.5",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 376.28,
            "range": "373.31 .. 380.41",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.81,
            "range": "125.79 .. 125.81",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.03,
            "range": "107.01 .. 107.04",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.03,
            "range": "395.78 .. 396.91",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 448.55,
            "range": "446.28 .. 449.48",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b05ded875764c687968263e6fafdd47e25dd462d",
          "message": "Keep cross-file calls when the inliner cannot link a captured local (#686)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-12T19:27:23+08:00",
          "tree_id": "d3e7047f8b588e59e1ec2d931775f1efacacf831",
          "url": "https://github.com/hkust-taco/mlscript/commit/b05ded875764c687968263e6fafdd47e25dd462d"
        },
        "date": 1797075122253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 760.44,
            "range": "753.88 .. 779.14",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1564.12,
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1233.67,
            "unit": "MB"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 257.09,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 774.64,
            "range": "741.67 .. 775.86",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1723.84,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1231.45,
            "unit": "MB"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 312.84,
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.43,
            "range": "39.42 .. 39.45",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 377.67,
            "range": "377.52 .. 387.47",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.8,
            "range": "125.78 .. 125.8",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.03,
            "range": "107.01 .. 107.03",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 395.91,
            "range": "395.48 .. 397.03",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 448.19,
            "range": "446.45 .. 448.94",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "OpenAI Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "OpenAI Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "e6aac97ecdcf13b57329c89f63d7511b25d6be3d",
          "message": "Use the shared Prelude module for Wasm intrinsic paths\n\nLower the wasm namespace to a member reference that both backends recognize across compilation units. This keeps inlined instructions independent of file-local temporaries and lets the cross-file inliner reject all captured temporaries without a Wasm exception.\n\nGive the worksheet host its own JavaScript binding for the support library and refresh debug output affected by the removed symbol allocation.",
          "timestamp": "2026-12-12T20:06:18+08:00",
          "tree_id": "7dafe7237bbb684f3935f1e7b05c8e9f98d8363b",
          "url": "https://github.com/hkust-taco/mlscript/commit/e6aac97ecdcf13b57329c89f63d7511b25d6be3d"
        },
        "date": 1797077491866,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 753.88,
            "range": "750.58 .. 777.02",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1484.25,
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1725.17,
            "unit": "MB"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 257.12,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 764.31,
            "range": "754.84 .. 765.36",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1506.22,
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1222.08,
            "unit": "MB"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 218.42,
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.29,
            "range": "39.24 .. 39.55",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 379.8,
            "range": "375.94 .. 380.41",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.69,
            "range": "125.67 .. 125.73",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 106.91,
            "range": "106.9 .. 106.95",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 394.42,
            "range": "393.64 .. 395.03",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 445.52,
            "range": "444.7 .. 447.44",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19f379d29fd8529cccf08e867bcba31d01cc6983",
          "message": "Reduce noise in the performance measurements (#687)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-12T21:01:40+08:00",
          "tree_id": "919e7e024d63989b4e7e1ca2d874db70dfd3be7f",
          "url": "https://github.com/hkust-taco/mlscript/commit/19f379d29fd8529cccf08e867bcba31d01cc6983"
        },
        "date": 1797081085412,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 769.05,
            "range": "764.52 .. 773.41",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2129.82,
            "range": "2123.44 .. 2143.34",
            "unit": "MB",
            "extra": "bytes allocated by a warm compilation"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1512.58,
            "range": "1465.38 .. 1592.81",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 141.03,
            "range": "140.78 .. 141.27",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2198.77,
            "range": "1222.02 .. 2206.39",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.54,
            "range": "361.54 .. 361.54",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 257.94,
            "range": "257.23 .. 259.25",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 760.91,
            "range": "750.19 .. 774.0",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1861.13,
            "range": "1845.82 .. 1880.25",
            "unit": "MB",
            "extra": "bytes allocated by a warm compilation"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1421.02,
            "range": "1403.55 .. 1508.16",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.28,
            "range": "144.27 .. 144.29",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1221.98,
            "range": "1176.5 .. 1224.02",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.41,
            "range": "366.4 .. 366.41",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 218.58,
            "range": "218.08 .. 218.73",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.29,
            "range": "39.29 .. 39.36",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 380.77,
            "range": "380.11 .. 389.23",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.7,
            "range": "125.66 .. 125.7",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 106.92,
            "range": "106.88 .. 106.92",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 394.59,
            "range": "393.08 .. 395.58",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 445.53,
            "range": "445.11 .. 448.88",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae08dbd1306400cc9e0992e229da9c803631a3ab",
          "message": "Defer Node builtin loading in the quotation library (#677)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-12T22:33:18+08:00",
          "tree_id": "be2152733cd08a070cb6f744b33a081e29ba23f7",
          "url": "https://github.com/hkust-taco/mlscript/commit/ae08dbd1306400cc9e0992e229da9c803631a3ab"
        },
        "date": 1797086814673,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 747.47,
            "range": "746.16 .. 776.25",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2129.96,
            "range": "2119.98 .. 2140.22",
            "unit": "MB",
            "extra": "bytes allocated by a warm compilation"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1540.05,
            "range": "1530.34 .. 1625.92",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.93,
            "range": "140.8 .. 141.07",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2190.03,
            "range": "1718.89 .. 2203.47",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.75,
            "range": "361.72 .. 361.77",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.81,
            "range": "255.36 .. 256.33",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 767.44,
            "range": "741.67 .. 774.98",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1861.85,
            "range": "1850.18 .. 1875.99",
            "unit": "MB",
            "extra": "bytes allocated by a warm compilation"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1550.56,
            "range": "1491.48 .. 1595.53",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.43,
            "range": "144.4 .. 144.45",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1218.95,
            "range": "1218.78 .. 1220.72",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.58,
            "range": "366.58 .. 366.58",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.17,
            "range": "216.98 .. 217.33",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.35,
            "range": "39.32 .. 39.44",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 387.89,
            "range": "382.3 .. 395.12",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.69,
            "range": "125.68 .. 125.72",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 106.91,
            "range": "106.91 .. 106.95",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.59,
            "range": "394.56 .. 397.03",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 448.09,
            "range": "445.42 .. 449.0",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "352f73ab8bc46de25879fb1bf372ea94804f6741",
          "message": "Resolve module sources and output paths per compiler session (#679)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-14T22:02:00+08:00",
          "tree_id": "008e8a4762d10d0f6ba0f98987f2a38c251f1c4e",
          "url": "https://github.com/hkust-taco/mlscript/commit/352f73ab8bc46de25879fb1bf372ea94804f6741"
        },
        "date": 1797257508850,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 763.34,
            "range": "753.48 .. 764.98",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2128.7,
            "range": "2121.46 .. 2140.68",
            "unit": "MB",
            "extra": "bytes allocated by a warm compilation"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1492.92,
            "range": "1423.89 .. 1624.62",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.84,
            "range": "140.79 .. 140.89",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2186.69,
            "range": "1221.92 .. 2199.55",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.73,
            "range": "361.71 .. 361.74",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.58,
            "range": "255.23 .. 257.25",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 773.97,
            "range": "744.19 .. 775.06",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1868.3,
            "range": "1864.9 .. 1876.95",
            "unit": "MB",
            "extra": "bytes allocated by a warm compilation"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1498.3,
            "range": "1481.09 .. 1563.47",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.32,
            "range": "144.29 .. 144.36",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1218.7,
            "range": "1173.77 .. 1219.7",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.59,
            "range": "366.59 .. 366.6",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.27,
            "range": "217.17 .. 217.55",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.35,
            "range": "39.3 .. 39.4",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 387.53,
            "range": "374.41 .. 390.73",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.78,
            "range": "125.76 .. 125.8",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 106.96,
            "range": "106.94 .. 106.98",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 395.89,
            "range": "395.42 .. 398.81",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 448.67,
            "range": "446.3 .. 452.17",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e74d32b2728f9479726a716a69e6c83e9c798c8c",
          "message": "Resolve host packages, Node builtins and HTTP imports (#680)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-15T10:34:59+08:00",
          "tree_id": "f2689f4e08ecdf65b11ecbca848fd68bde98c78d",
          "url": "https://github.com/hkust-taco/mlscript/commit/e74d32b2728f9479726a716a69e6c83e9c798c8c"
        },
        "date": 1797302693729,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 775.53,
            "range": "755.84 .. 803.78",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2132,
            "range": "2121.79 .. 2153.16",
            "unit": "MB",
            "extra": "bytes allocated by a warm compilation"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1556.89,
            "range": "1462.28 .. 1623.42",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.95,
            "range": "140.78 .. 141.13",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1679.16,
            "range": "896.83 .. 2189.06",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.78,
            "range": "361.78 .. 361.79",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.66,
            "range": "251.09 .. 257.45",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 757.31,
            "range": "733.05 .. 760.33",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1871.57,
            "range": "1863.25 .. 1881.51",
            "unit": "MB",
            "extra": "bytes allocated by a warm compilation"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1567.78,
            "range": "1497.8 .. 1628.78",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.34,
            "range": "144.18 .. 144.49",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1220.25,
            "range": "1219.27 .. 1239.02",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.63,
            "range": "366.63 .. 366.63",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.2,
            "range": "216.94 .. 217.33",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.34,
            "range": "39.3 .. 39.39",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 383.77,
            "range": "375.38 .. 389.45",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.8,
            "range": "125.79 .. 125.82",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 106.97,
            "range": "106.96 .. 106.99",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.17,
            "range": "395.28 .. 397.67",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 446.97,
            "range": "445.62 .. 450.06",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18a5cf2e132473640b881a4660f0630ae9ad6ba1",
          "message": "Measure warm JVM compilation after 40 warm-ups and streamline regression checks (#689)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-15T14:21:50+08:00",
          "tree_id": "693f5f4862c379913a1a3b4b6cb06227e9c0aed1",
          "url": "https://github.com/hkust-taco/mlscript/commit/18a5cf2e132473640b881a4660f0630ae9ad6ba1"
        },
        "date": 1797316470119,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 763.09,
            "range": "743.92 .. 767.33",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2136.22,
            "range": "2127.98 .. 2145.85",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2128.84,
            "range": "2124.83 .. 2132.87",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1695.36,
            "range": "1652.2 .. 1738.52",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.81,
            "range": "140.78 .. 140.84",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1712.8,
            "range": "1704.34 .. 2192.95",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.82,
            "range": "361.81 .. 361.82",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.77,
            "range": "255.19 .. 256.09",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 761.88,
            "range": "749.86 .. 778.0",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1865.5,
            "range": "1862.02 .. 1874.01",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1860.03,
            "range": "1858.28 .. 1861.8",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1760.88,
            "range": "1674.53 .. 1847.22",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.25,
            "range": "144.24 .. 144.26",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1206.75,
            "range": "1170.61 .. 1210.31",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.65,
            "range": "366.64 .. 366.66",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.28,
            "range": "217.02 .. 217.48",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.28,
            "range": "39.27 .. 39.36",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 383.67,
            "range": "378.58 .. 388.97",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.84,
            "range": "125.81 .. 125.84",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.01,
            "range": "106.98 .. 107.01",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 397.88,
            "range": "396.52 .. 398.2",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 449.22,
            "range": "449.03 .. 449.66",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d0374f57714bda4b6a8bf7bcc40fb7e66d62654",
          "message": "Preserve named and namespace imports through code generation (#681)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-15T20:58:22+08:00",
          "tree_id": "e6ded1798c7516ccc8c527d4abec2c8efe3e243e",
          "url": "https://github.com/hkust-taco/mlscript/commit/7d0374f57714bda4b6a8bf7bcc40fb7e66d62654"
        },
        "date": 1797340275667,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 783.03,
            "range": "751.09 .. 890.69",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2127.38,
            "range": "2118.88 .. 2148.64",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2129.43,
            "range": "2115.15 .. 2143.82",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1733.71,
            "range": "1718.88 .. 1748.55",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 141,
            "range": "140.9 .. 141.09",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2163.22,
            "range": "1222.27 .. 2203.7",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.39,
            "range": "361.37 .. 361.41",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.45,
            "range": "254.94 .. 255.8",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 758.41,
            "range": "746.58 .. 768.19",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1864.36,
            "range": "1857.46 .. 1875.33",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1858.3,
            "range": "1855.07 .. 1861.52",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1819.88,
            "range": "1803.48 .. 1836.28",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.56,
            "range": "144.32 .. 144.8",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1156.08,
            "range": "1137.25 .. 1220.06",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.67,
            "range": "366.67 .. 366.67",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.84,
            "range": "216.52 .. 217.12",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.37,
            "range": "39.31 .. 39.48",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 378.19,
            "range": "375.58 .. 386.89",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.95,
            "range": "125.95 .. 125.99",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.08,
            "range": "107.07 .. 107.12",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 398.33,
            "range": "396.31 .. 398.72",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 449.33,
            "range": "447.59 .. 449.52",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56c8bc23a7ac1d5cf700214deb1627d865bfc8fa",
          "message": "Connect each dashboard series to its first measured PR commit (#690)\n\nSkip leading gaps between the recorded baseline and the first PR sample of each metric. Preserve later breaks and the original positions of all markers.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-15T20:59:13+08:00",
          "tree_id": "e814e80f8eea67c3d7b01d9d3caff83d122d5df5",
          "url": "https://github.com/hkust-taco/mlscript/commit/56c8bc23a7ac1d5cf700214deb1627d865bfc8fa"
        },
        "date": 1797341038957,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 781.53,
            "range": "761.61 .. 908.64",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2129.34,
            "range": "2119.28 .. 2139.76",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2120.99,
            "range": "2115.43 .. 2126.53",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1720.27,
            "range": "1596.89 .. 1843.64",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.93,
            "range": "140.87 .. 140.99",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2189.23,
            "range": "2184.56 .. 2198.06",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.4,
            "range": "361.37 .. 361.43",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 256.33,
            "range": "255.31 .. 257.42",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 740.17,
            "range": "735.31 .. 769.83",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1869.16,
            "range": "1864.82 .. 1877.75",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1864.12,
            "range": "1862.16 .. 1866.04",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1678.37,
            "range": "1666.36 .. 1690.38",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.36,
            "range": "144.25 .. 144.46",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1175.14,
            "range": "1161.17 .. 1249.67",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.68,
            "range": "366.67 .. 366.68",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.7,
            "range": "216.3 .. 217.05",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.27,
            "range": "39.24 .. 39.34",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 380,
            "range": "375.2 .. 385.91",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.98,
            "range": "125.97 .. 125.99",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.11,
            "range": "107.09 .. 107.11",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 395.8,
            "range": "395.48 .. 400.08",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 449.03,
            "range": "446.92 .. 450.8",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91f5a2b7748e640de5b53459f3ff3d1c1b3ded24",
          "message": "Expose a Scala.js compiler backed by host filesystem callbacks (#683)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-16T14:42:00+08:00",
          "tree_id": "68ba3b680994b12d42e01a4b3c52f5fae8d226ab",
          "url": "https://github.com/hkust-taco/mlscript/commit/91f5a2b7748e640de5b53459f3ff3d1c1b3ded24"
        },
        "date": 1797404083697,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 778.92,
            "range": "773.12 .. 802.0",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2130.47,
            "range": "2119.8 .. 2154.09",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2132.57,
            "range": "2115.99 .. 2149.16",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1656.92,
            "range": "1643.83 .. 1670.02",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.88,
            "range": "140.85 .. 140.91",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1717.44,
            "range": "1233.47 .. 2205.36",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.39,
            "range": "361.37 .. 361.41",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.81,
            "range": "255.53 .. 256.59",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 750.06,
            "range": "742.12 .. 777.31",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1868.74,
            "range": "1866.46 .. 1876.47",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1864.26,
            "range": "1863.84 .. 1864.66",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1698.82,
            "range": "1636.48 .. 1761.16",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.52,
            "range": "144.5 .. 144.55",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1208.03,
            "range": "1207.28 .. 1238.59",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.67,
            "range": "366.66 .. 366.67",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.02,
            "range": "216.56 .. 217.34",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.38,
            "range": "39.34 .. 39.54",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 385.12,
            "range": "382.42 .. 387.38",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 125.95,
            "range": "125.94 .. 125.99",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.06,
            "range": "107.06 .. 107.11",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 397.27,
            "range": "395.73 .. 397.88",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 446.98,
            "range": "446.22 .. 450.22",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f20e9c6191ecbb8f3f4ea139e9b65adf2f149c17",
          "message": "Add an analysis API returning a source file's outline, imports and diagnostics (#684)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-16T22:57:25+08:00",
          "tree_id": "a8a4a53fb9b98783cc243899314aeb1615b9e3f2",
          "url": "https://github.com/hkust-taco/mlscript/commit/f20e9c6191ecbb8f3f4ea139e9b65adf2f149c17"
        },
        "date": 1797434282521,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 765.48,
            "range": "729.77 .. 774.42",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2123.97,
            "range": "2118.75 .. 2132.14",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2141.85,
            "range": "2139.63 .. 2144.18",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1678.96,
            "range": "1662.64 .. 1695.28",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.97,
            "range": "140.78 .. 141.15",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1666.34,
            "range": "889.52 .. 1699.86",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.4,
            "range": "361.37 .. 361.42",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.62,
            "range": "255.22 .. 256.8",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 762.77,
            "range": "751.27 .. 766.94",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1868.87,
            "range": "1859.07 .. 1878.67",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1860.46,
            "range": "1855.27 .. 1865.65",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1757.98,
            "range": "1734.02 .. 1781.95",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.7,
            "range": "144.58 .. 144.82",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1164.5,
            "range": "1164.05 .. 1164.81",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.72,
            "range": "366.67 .. 366.76",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.67,
            "range": "216.48 .. 216.92",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.33,
            "range": "39.32 .. 39.4",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 396.98,
            "range": "378.8 .. 399.73",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.18,
            "range": "126.17 .. 126.22",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.07,
            "range": "107.06 .. 107.11",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.03,
            "range": "395.92 .. 397.3",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 447.25,
            "range": "447.02 .. 449.31",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e131f778ae173626cc513f3d4f91efa9a6b0c97",
          "message": "Report the diagnostics of reused artifacts on every request (#692)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-17T09:14:27+08:00",
          "tree_id": "19092bd57772d90c6c71f8971509fd15b5a22403",
          "url": "https://github.com/hkust-taco/mlscript/commit/9e131f778ae173626cc513f3d4f91efa9a6b0c97"
        },
        "date": 1797470828300,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 762.19,
            "range": "747.23 .. 770.8",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2125.82,
            "range": "2122.68 .. 2134.18",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2120.51,
            "range": "2119.59 .. 2121.55",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1777.05,
            "range": "1764.41 .. 1789.69",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.71,
            "range": "140.62 .. 140.79",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1712.67,
            "range": "1252.52 .. 2140.83",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.41,
            "range": "361.4 .. 361.41",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.28,
            "range": "255.14 .. 256.94",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 755.97,
            "range": "736.75 .. 768.33",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1866.65,
            "range": "1854.24 .. 1879.64",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1860.27,
            "range": "1851.69 .. 1868.08",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1787.98,
            "range": "1752.2 .. 1823.77",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.32,
            "range": "144.25 .. 144.38",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1183.77,
            "range": "1168.55 .. 1232.5",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.71,
            "range": "366.7 .. 366.73",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.89,
            "range": "216.59 .. 217.12",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.35,
            "range": "39.27 .. 39.56",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 368.38,
            "range": "368.25 .. 368.98",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.25,
            "range": "126.25 .. 126.27",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.11,
            "range": "107.1 .. 107.12",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 397.84,
            "range": "396.72 .. 400.7",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 449.69,
            "range": "447.31 .. 451.56",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "noreply@anthropic.com",
            "name": "Claude Opus 5.5",
            "username": "claude"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "6dfc7a48b67d6b77f8541eb67d69aed22462b02d",
          "message": "Pin stale literal facts in switch fallthrough analysis\n\nPostCondAnalysis keeps an earlier literal fact about a variable when a\nlater write may have replaced it, in two cases that #673 leaves open:\n\n- Joining branches drops a variable written in only one branch, so the\n  fact from before the match survives.\n- Label bodies are not traversed, so a write inside a loop leaves the\n  earlier fact in place.\n\nIn both, SpecializedSwitch lets case 0 fall through into case 1 although\nthe scrutinee no longer holds 1. Pin both with :fixme probes.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T10:25:26+08:00",
          "tree_id": "e56c218556449b59b0a9f5dbde761c8cd793b2b3",
          "url": "https://github.com/hkust-taco/mlscript/commit/6dfc7a48b67d6b77f8541eb67d69aed22462b02d"
        },
        "date": 1797476116730,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 772.58,
            "range": "749.59 .. 775.8",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2128.95,
            "range": "2125.67 .. 2138.75",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2123.73,
            "range": "2122.69 .. 2124.75",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1681.35,
            "range": "1634.67 .. 1728.03",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.93,
            "range": "140.92 .. 140.94",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1694.84,
            "range": "1672.44 .. 2133.28",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.43,
            "range": "361.4 .. 361.46",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 256.95,
            "range": "255.55 .. 257.48",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 757.52,
            "range": "756.67 .. 767.41",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1874.88,
            "range": "1871.07 .. 1883.18",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1870.57,
            "range": "1868.39 .. 1872.73",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1794.19,
            "range": "1751.67 .. 1836.7",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.27,
            "range": "144.19 .. 144.34",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1170.39,
            "range": "1165.92 .. 1238.16",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.7,
            "range": "366.7 .. 366.71",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.92,
            "range": "216.8 .. 217.67",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.34,
            "range": "39.29 .. 39.37",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 367.3,
            "range": "366.7 .. 371.77",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.27,
            "range": "126.26 .. 126.28",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.12,
            "range": "107.12 .. 107.13",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.5,
            "range": "395.91 .. 399.61",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 447.27,
            "range": "446.73 .. 451.64",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "walkin_danger@hotmail.com",
            "name": "Beehtrix",
            "username": "Beehtrix"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81a4f10f3e4af46d8c46edc0378b3531cfb306bd",
          "message": "fix(codegen): forget a stale literal when a variable is reassigned (#661) (#673)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-17T12:25:20+08:00",
          "tree_id": "37a104dfabe54d5ccffd37f0b31faee38bbdd88f",
          "url": "https://github.com/hkust-taco/mlscript/commit/81a4f10f3e4af46d8c46edc0378b3531cfb306bd"
        },
        "date": 1797484493164,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 751.12,
            "range": "749.83 .. 758.92",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2133.19,
            "range": "2119.19 .. 2159.84",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2136.28,
            "range": "2116.26 .. 2156.16",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1669.55,
            "range": "1565.33 .. 1773.78",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 140.75,
            "range": "140.75 .. 140.76",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1710.61,
            "range": "1231.2 .. 2132.28",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 361.42,
            "range": "361.41 .. 361.44",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 254.83,
            "range": "254.77 .. 255.19",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 768.53,
            "range": "731.8 .. 776.77",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1871.64,
            "range": "1869.18 .. 1879.27",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1866.95,
            "range": "1866.57 .. 1867.35",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1794.01,
            "range": "1732.75 .. 1855.27",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 144.34,
            "range": "144.2 .. 144.47",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1217.59,
            "range": "1167.72 .. 1233.16",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 366.71,
            "range": "366.71 .. 366.71",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.59,
            "range": "216.25 .. 217.25",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.29,
            "range": "39.27 .. 39.43",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 366.75,
            "range": "363.94 .. 380.81",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.24,
            "range": "126.24 .. 126.25",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.1,
            "range": "107.1 .. 107.1",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.86,
            "range": "395.3 .. 398.36",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 447.28,
            "range": "446.0 .. 449.64",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "17b83820a4b14caba1f51e13230b76ba3b144cd0",
          "message": "Preserve pattern outputs and align ordinary and compiled matching (#693)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:54:11+08:00",
          "tree_id": "7e1d039aeec25afbfb0c42221db4762d35654271",
          "url": "https://github.com/hkust-taco/mlscript/commit/17b83820a4b14caba1f51e13230b76ba3b144cd0"
        },
        "date": 1797485256302,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 759.75,
            "range": "735.2 .. 888.03",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2153.87,
            "range": "2149.0 .. 2162.5",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2147.95,
            "range": "2145.91 .. 2150.01",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1619.99,
            "range": "1617.61 .. 1622.38",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 143.41,
            "range": "143.34 .. 143.48",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1235.34,
            "range": "1232.27 .. 1244.42",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 367.91,
            "range": "367.9 .. 367.92",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 254.7,
            "range": "254.14 .. 255.44",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 753.44,
            "range": "746.72 .. 761.92",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1869.4,
            "range": "1853.0 .. 1886.62",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1861.59,
            "range": "1850.48 .. 1872.68",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1602.23,
            "range": "1600.91 .. 1603.55",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 146.9,
            "range": "146.78 .. 147.03",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1189.55,
            "range": "1147.48 .. 1250.47",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 373.21,
            "range": "373.21 .. 373.21",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.81,
            "range": "216.61 .. 217.23",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.33,
            "range": "39.29 .. 39.43",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 371.08,
            "range": "364.94 .. 372.11",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.22,
            "range": "126.22 .. 126.22",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.11,
            "range": "107.11 .. 107.11",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 397.08,
            "range": "396.27 .. 397.62",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 447.67,
            "range": "447.41 .. 449.7",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b91d7efb04381e6c9984900012e0d1776879997d",
          "message": "Give pattern bindings distinct symbols and join common names across alternatives (#694)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T16:37:59+08:00",
          "tree_id": "8f6b5eea01426b81c051c6c502cd5dc30839545c",
          "url": "https://github.com/hkust-taco/mlscript/commit/b91d7efb04381e6c9984900012e0d1776879997d"
        },
        "date": 1797498654860,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 755.25,
            "range": "754.83 .. 815.52",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2152.01,
            "range": "2142.1 .. 2162.04",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2144.63,
            "range": "2138.97 .. 2150.08",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1706.3,
            "range": "1627.7 .. 1784.89",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 143.38,
            "range": "143.28 .. 143.48",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1233.52,
            "range": "887.86 .. 1234.67",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 367.89,
            "range": "367.89 .. 367.89",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 254.77,
            "range": "254.36 .. 256.09",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 762.7,
            "range": "748.38 .. 767.39",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1886.89,
            "range": "1884.16 .. 1896.33",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1881.04,
            "range": "1880.3 .. 1881.72",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1667.68,
            "range": "1611.48 .. 1723.88",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 146.82,
            "range": "146.8 .. 146.84",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1144.33,
            "range": "1101.98 .. 1253.92",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 373.16,
            "range": "373.16 .. 373.16",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.81,
            "range": "216.58 .. 217.09",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.38,
            "range": "39.33 .. 39.38",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 366.94,
            "range": "363.98 .. 377.14",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.2,
            "range": "126.19 .. 126.21",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.11,
            "range": "107.1 .. 107.12",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 399.94,
            "range": "394.62 .. 399.95",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 451.53,
            "range": "448.3 .. 451.73",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "chmakac@connect.ust.hk",
            "name": "David Mak",
            "username": "Derppening"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f97e69bc18559aff1804de58c45e0952736ea4d7",
          "message": "Restore switch specialization for member-reference scrutinees (#658)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Lionel Parreaux <lionel.parreaux@gmail.com>",
          "timestamp": "2026-12-17T18:33:44+08:00",
          "tree_id": "e9fc2d90049c07e03e0ee3ffd53a1c967ac45b41",
          "url": "https://github.com/hkust-taco/mlscript/commit/f97e69bc18559aff1804de58c45e0952736ea4d7"
        },
        "date": 1797507299527,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 843.22,
            "range": "739.47 .. 876.55",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2131.17,
            "range": "2127.24 .. 2137.84",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2137.62,
            "range": "2123.45 .. 2151.81",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1537.53,
            "range": "1406.86 .. 1668.2",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 143.29,
            "range": "143.19 .. 143.4",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1232.48,
            "range": "1232.09 .. 1709.42",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 367.72,
            "range": "367.71 .. 367.72",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 254.59,
            "range": "254.17 .. 254.86",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 757.92,
            "range": "755.98 .. 762.73",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1887.13,
            "range": "1884.03 .. 1895.86",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1882.35,
            "range": "1881.37 .. 1883.32",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1678.39,
            "range": "1636.69 .. 1720.09",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 146.96,
            "range": "146.94 .. 146.98",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1143.94,
            "range": "1096.06 .. 1260.31",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 373.14,
            "range": "373.14 .. 373.14",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.59,
            "range": "216.47 .. 216.95",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.41,
            "range": "39.39 .. 39.41",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 373.55,
            "range": "369.27 .. 380.28",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.18,
            "range": "126.17 .. 126.26",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.09,
            "range": "107.08 .. 107.17",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 397.62,
            "range": "396.78 .. 400.36",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 449.69,
            "range": "447.08 .. 449.94",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0eb0389cfab38e1960ae40ef2f7714214f4ace2e",
          "message": "Report confirmed performance regressions on hkmc2 pushes (#700)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-17T19:59:42+08:00",
          "tree_id": "6d02d1440ef306d5fc2d22ea44562acabff86b89",
          "url": "https://github.com/hkust-taco/mlscript/commit/0eb0389cfab38e1960ae40ef2f7714214f4ace2e"
        },
        "date": 1797512115526,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 775.36,
            "range": "741.88 .. 786.39",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2136.01,
            "range": "2132.51 .. 2142.99",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2129.53,
            "range": "2128.38 .. 2130.68",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1632.15,
            "range": "1564.56 .. 1699.73",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 143.25,
            "range": "143.17 .. 143.33",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1231.97,
            "range": "1228.69 .. 1717.92",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 367.71,
            "range": "367.71 .. 367.72",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 254.81,
            "range": "254.23 .. 255.62",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 771.17,
            "range": "770.25 .. 774.45",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1895.38,
            "range": "1882.81 .. 1916.72",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1893.75,
            "range": "1880.06 .. 1907.4",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1696.18,
            "range": "1690.89 .. 1701.47",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 147.12,
            "range": "146.81 .. 147.42",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1094.94,
            "range": "1094.17 .. 1118.27",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 373.14,
            "range": "373.14 .. 373.15",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.62,
            "range": "216.48 .. 216.67",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.4,
            "range": "39.38 .. 39.61",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 368.92,
            "range": "363.12 .. 376.41",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.19,
            "range": "126.17 .. 126.2",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.1,
            "range": "107.08 .. 107.11",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.78,
            "range": "396.03 .. 396.89",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 447.42,
            "range": "446.41 .. 449.5",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6359359d5721682274811411aee120bf1665dff2",
          "message": "Reduce repeated shape propagation through tuple patterns and spreads (#705)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-17T23:39:23+08:00",
          "tree_id": "1e1f5cbd822bf5ba11a6dc68a3b511b869ae6784",
          "url": "https://github.com/hkust-taco/mlscript/commit/6359359d5721682274811411aee120bf1665dff2"
        },
        "date": 1797522739818,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 775.83,
            "range": "766.09 .. 781.91",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2147.29,
            "range": "2142.79 .. 2154.66",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2141.37,
            "range": "2139.54 .. 2143.14",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1592.76,
            "range": "1562.72 .. 1622.8",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 143.16,
            "range": "143.16 .. 143.16",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1703.66,
            "range": "1232.78 .. 1708.09",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 367.55,
            "range": "367.55 .. 367.55",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.2,
            "range": "254.39 .. 256.16",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 752.31,
            "range": "736.2 .. 792.7",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1884.91,
            "range": "1876.07 .. 1894.9",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1876.81,
            "range": "1872.53 .. 1881.12",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1673.41,
            "range": "1658.39 .. 1688.44",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 147.07,
            "range": "146.83 .. 147.31",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1249.59,
            "range": "1087.3 .. 1257.59",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 372.91,
            "range": "372.9 .. 372.92",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.95,
            "range": "216.05 .. 217.06",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.39,
            "range": "39.35 .. 39.43",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 371.55,
            "range": "370.64 .. 384.89",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 126.18,
            "range": "126.17 .. 126.18",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 107.09,
            "range": "107.09 .. 107.1",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 396.16,
            "range": "395.75 .. 398.5",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 447.92,
            "range": "446.58 .. 448.97",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab98ff0d9fdf05d5a16063d23f963016c7e38629",
          "message": "Resolve the results of named patterns and rebuilt values (#696)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T02:06:22+08:00",
          "tree_id": "b6263ce1b0113ed26a2d402df7f07ff11a37e8c3",
          "url": "https://github.com/hkust-taco/mlscript/commit/ab98ff0d9fdf05d5a16063d23f963016c7e38629"
        },
        "date": 1797531558809,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 754.67,
            "range": "732.66 .. 763.03",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2138.46,
            "range": "2128.62 .. 2147.69",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2130.88,
            "range": "2125.48 .. 2136.29",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1753.35,
            "range": "1735.25 .. 1771.45",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 144.27,
            "range": "144.11 .. 144.44",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1246.98,
            "range": "891.14 .. 1247.12",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 369.53,
            "range": "369.51 .. 369.55",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 255.48,
            "range": "254.69 .. 255.84",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 747.27,
            "range": "730.56 .. 772.36",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1881.21,
            "range": "1878.32 .. 1889.13",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1876.39,
            "range": "1875.72 .. 1877.02",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1737.49,
            "range": "1652.36 .. 1822.62",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 147.22,
            "range": "147.21 .. 147.23",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1246.05,
            "range": "1193.89 .. 1256.66",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 371.32,
            "range": "371.32 .. 371.33",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.86,
            "range": "216.44 .. 217.23",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 40.07,
            "range": "40.03 .. 40.27",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 390.7,
            "range": "383.0 .. 395.7",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 128.18,
            "range": "128.17 .. 128.18",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 108.95,
            "range": "108.95 .. 108.96",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 400.61,
            "range": "399.45 .. 400.91",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 451.47,
            "range": "450.45 .. 451.7",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "OpenAI Codex",
            "username": "codex"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "d15eaf7c461981606d0417a241d9605443e18264",
          "message": "Skip message formatting when TreeTracer is disabled",
          "timestamp": "2026-12-18T13:01:56+08:00",
          "tree_id": "837a89b4d015bbd03c2902e0d665b271a47c3815",
          "url": "https://github.com/hkust-taco/mlscript/commit/d15eaf7c461981606d0417a241d9605443e18264"
        },
        "date": 1797571233736,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 746.64,
            "range": "746.11 .. 758.3",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2136.67,
            "range": "2133.6 .. 2143.75",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2130.79,
            "range": "2130.48 .. 2131.1",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1532.56,
            "range": "1527.12 .. 1538.0",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 143.99,
            "range": "143.86 .. 144.11",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1692.78,
            "range": "893.88 .. 1773.0",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 369.64,
            "range": "369.63 .. 369.65",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.05,
            "range": "251.52 .. 252.45",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 745.05,
            "range": "727.17 .. 762.7",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1886.8,
            "range": "1878.0 .. 1896.94",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1879.74,
            "range": "1875.46 .. 1884.07",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1719.03,
            "range": "1663.59 .. 1774.47",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 147.33,
            "range": "147.09 .. 147.56",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1245.91,
            "range": "1089.34 .. 1257.66",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 371.32,
            "range": "371.32 .. 371.32",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.64,
            "range": "216.45 .. 217.14",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 40.09,
            "range": "40.09 .. 40.1",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 382.2,
            "range": "368.81 .. 385.42",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 128.18,
            "range": "128.17 .. 128.19",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 108.95,
            "range": "108.95 .. 108.96",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 400.38,
            "range": "399.53 .. 400.69",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 450.92,
            "range": "450.44 .. 451.27",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "OpenAI Codex",
            "username": "codex"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "a5b1f28c682489c1d98d35b05f86dd9f8aab7fc8",
          "message": "Count repeated parser stack visits in ordinary and compiled matching",
          "timestamp": "2026-12-18T13:07:20+08:00",
          "tree_id": "3401b423cd7ce55498bf9f302f8f40376331ae06",
          "url": "https://github.com/hkust-taco/mlscript/commit/a5b1f28c682489c1d98d35b05f86dd9f8aab7fc8"
        },
        "date": 1797572022357,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 752.16,
            "range": "746.61 .. 789.2",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2139.82,
            "range": "2133.69 .. 2148.41",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2133.23,
            "range": "2130.61 .. 2135.86",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1645.89,
            "range": "1603.58 .. 1688.2",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 144.1,
            "range": "144.08 .. 144.11",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1686.66,
            "range": "895.7 .. 1689.41",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 369.65,
            "range": "369.63 .. 369.67",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.48,
            "range": "251.36 .. 252.92",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 755.84,
            "range": "747.12 .. 757.06",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1882.57,
            "range": "1877.38 .. 1890.69",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1877.01,
            "range": "1874.95 .. 1879.06",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1647.34,
            "range": "1643.86 .. 1650.81",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 147.3,
            "range": "147.27 .. 147.33",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1249.53,
            "range": "1246.95 .. 1257.67",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 371.31,
            "range": "371.3 .. 371.32",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.61,
            "range": "216.5 .. 217.03",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 40.23,
            "range": "40.19 .. 40.24",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 383.53,
            "range": "368.81 .. 386.41",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 128.17,
            "range": "128.16 .. 128.18",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 108.95,
            "range": "108.93 .. 108.96",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 400.5,
            "range": "400.36 .. 400.59",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 451.16,
            "range": "450.52 .. 451.59",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8eae83927bdb70992e410c930274ae1e69d769d",
          "message": "Benchmark ordinary and compiled recursive patterns in CI (#709)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-18T14:07:57+08:00",
          "tree_id": "990b9be8778e8adf5de8cf77ce301273d9f349fb",
          "url": "https://github.com/hkust-taco/mlscript/commit/f8eae83927bdb70992e410c930274ae1e69d769d"
        },
        "date": 1797575982809,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 780.78,
            "range": "777.12 .. 844.92",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2140.11,
            "range": "2134.73 .. 2147.81",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2133.64,
            "range": "2131.61 .. 2135.7",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1556.79,
            "range": "1506.75 .. 1606.83",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 144.22,
            "range": "144.0 .. 144.44",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1773.08,
            "range": "1239.39 .. 2194.45",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 369.64,
            "range": "369.63 .. 369.65",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.97,
            "range": "251.22 .. 253.28",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 760.72,
            "range": "749.11 .. 773.92",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1870.21,
            "range": "1855.41 .. 1884.7",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1862.78,
            "range": "1852.98 .. 1872.58",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1690.45,
            "range": "1620.47 .. 1760.42",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 147.41,
            "range": "147.3 .. 147.52",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1248.34,
            "range": "1246.3 .. 1258.7",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 371.33,
            "range": "371.32 .. 371.33",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.69,
            "range": "216.23 .. 217.02",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 40.06,
            "range": "39.97 .. 40.3",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 381.8,
            "range": "379.38 .. 383.44",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 128.19,
            "range": "128.16 .. 128.19",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 108.96,
            "range": "108.94 .. 108.97",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 400.02,
            "range": "397.89 .. 400.22",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 451.36,
            "range": "450.23 .. 451.62",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3cd73efaf5a4a6f48edd592cf9471f9c65c000e9",
          "message": "Snapshot tuple slices with native arrays and persistent finger trees (#701)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T14:28:54+08:00",
          "tree_id": "6c7d67a34aec86b3c6c95149ae792b13a9e8669a",
          "url": "https://github.com/hkust-taco/mlscript/commit/3cd73efaf5a4a6f48edd592cf9471f9c65c000e9"
        },
        "date": 1797577616349,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 735.98,
            "range": "731.66 .. 741.53",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2237.68,
            "range": "2233.12 .. 2246.39",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2231.75,
            "range": "2229.92 .. 2233.58",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1711.23,
            "range": "1620.28 .. 1802.17",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 133.24,
            "range": "133.06 .. 133.42",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1197.44,
            "range": "1196.39 .. 1678.69",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 351.21,
            "range": "351.2 .. 351.21",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.5,
            "range": "251.11 .. 252.44",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 756.91,
            "range": "717.39 .. 767.69",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1971.65,
            "range": "1956.2 .. 1987.56",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1964.16,
            "range": "1953.54 .. 1974.74",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1562.16,
            "range": "1475.53 .. 1648.78",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 137.52,
            "range": "137.5 .. 137.53",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1171.27,
            "range": "1149.39 .. 1174.0",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 355.43,
            "range": "355.42 .. 355.45",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.86,
            "range": "216.64 .. 217.27",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 34.48,
            "range": "34.4 .. 34.51",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 377.95,
            "range": "373.8 .. 382.91",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 116.85,
            "range": "116.83 .. 116.88",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 97.61,
            "range": "97.59 .. 97.64",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 382.31,
            "range": "377.64 .. 385.64",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 433.69,
            "range": "429.3 .. 438.11",
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be260c68d6ec029f0837c0c3b8c22a4fb82c9782",
          "message": "Track warm JVM compilation of the unannotated finger tree in perf CI (#711)\n\nCompile FingerTreeList_StressTest.mls directly to exercise recursive tuple inference. Report time and allocation from the same warm samples and recheck both together. Keep the fixture separate from application charts and execution benchmarks.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-18T16:26:22+08:00",
          "tree_id": "efa6a3d105e46dab42870e38d34bab5dfde6f884",
          "url": "https://github.com/hkust-taco/mlscript/commit/be260c68d6ec029f0837c0c3b8c22a4fb82c9782"
        },
        "date": 1797584715729,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 777.36,
            "range": "762.2 .. 824.08",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2239.71,
            "range": "2234.84 .. 2248.13",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2233.6,
            "range": "2231.33 .. 2235.79",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1655.55,
            "range": "1638.83 .. 1672.27",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 133.31,
            "range": "133.25 .. 133.37",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2087.77,
            "range": "1198.69 .. 2091.25",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 351.22,
            "range": "351.22 .. 351.22",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.48,
            "range": "251.36 .. 253.17",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 886.25,
            "range": "715.94 .. 927.78",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1984.93,
            "range": "1975.51 .. 1994.12",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1976.73,
            "range": "1971.65 .. 1981.81",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1746.25,
            "range": "1734.77 .. 1757.73",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 137.51,
            "range": "137.44 .. 137.58",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1168.91,
            "range": "1166.12 .. 1174.64",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 355.46,
            "range": "355.43 .. 355.5",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.88,
            "range": "216.38 .. 217.06",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 34.49,
            "range": "34.34 .. 34.61",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 387.53,
            "range": "381.55 .. 388.84",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 116.86,
            "range": "116.83 .. 116.87",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 97.62,
            "range": "97.59 .. 97.63",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 383.31,
            "range": "379.5 .. 384.31",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 436.19,
            "range": "430.52 .. 436.8",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 1034.97,
            "range": "1021.98 .. 1047.96",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "101095686+auht@users.noreply.github.com",
            "name": "auht",
            "username": "auht"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2c80208fea7a527622e90551969f9177b8c8eb0",
          "message": "Add Logic Subtyping Implementation (#567)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Lionel Parreaux <lionel.parreaux@gmail.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-18T17:28:22+08:00",
          "tree_id": "a67c2e71a903fb0de982cb2c194cf2b04fa871b8",
          "url": "https://github.com/hkust-taco/mlscript/commit/a2c80208fea7a527622e90551969f9177b8c8eb0"
        },
        "date": 1797588779496,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 732.22,
            "range": "729.45 .. 868.67",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2240.7,
            "range": "2230.5 .. 2251.16",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2233.31,
            "range": "2227.81 .. 2238.82",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1584.7,
            "range": "1577.08 .. 1592.33",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 133.11,
            "range": "133.06 .. 133.15",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1681.61,
            "range": "1197.05 .. 2085.28",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 351.22,
            "range": "351.22 .. 351.22",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.64,
            "range": "250.94 .. 252.59",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 761.19,
            "range": "736.83 .. 802.22",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1958.62,
            "range": "1941.11 .. 1977.83",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1950.64,
            "range": "1937.23 .. 1964.07",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1639.75,
            "range": "1622.98 .. 1656.52",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 137.44,
            "range": "137.38 .. 137.51",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1165.55,
            "range": "1164.47 .. 1170.2",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 355.43,
            "range": "355.42 .. 355.44",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.78,
            "range": "216.55 .. 217.23",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 34.4,
            "range": "34.39 .. 34.48",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 393.73,
            "range": "393.39 .. 400.98",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 116.86,
            "range": "116.84 .. 116.88",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 97.62,
            "range": "97.59 .. 97.63",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 380.61,
            "range": "379.62 .. 383.94",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 432.98,
            "range": "430.75 .. 436.28",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 1052.07,
            "range": "1036.41 .. 1067.74",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb2f6d89a84fb4eeaf89f6a3016a7952da125654",
          "message": "Bound recursive parser spreads and share equivalent tuple suffixes (#712)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-18T21:24:43+08:00",
          "tree_id": "2f0b512184ae6ca2b62893f87b527ead033a7ea6",
          "url": "https://github.com/hkust-taco/mlscript/commit/fb2f6d89a84fb4eeaf89f6a3016a7952da125654"
        },
        "date": 1797601387705,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 749.72,
            "range": "733.17 .. 842.27",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2231.12,
            "range": "2228.22 .. 2239.27",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2225.92,
            "range": "2225.15 .. 2226.66",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1662.08,
            "range": "1601.67 .. 1722.48",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 133.17,
            "range": "133.09 .. 133.26",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1203.97,
            "range": "1198.42 .. 1207.16",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 351.26,
            "range": "351.25 .. 351.27",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.53,
            "range": "251.17 .. 251.73",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 758.27,
            "range": "732.58 .. 952.38",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1985.5,
            "range": "1979.27 .. 1994.27",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1979.67,
            "range": "1976.61 .. 1982.74",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1714.17,
            "range": "1608.62 .. 1819.72",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 137.63,
            "range": "137.56 .. 137.69",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1219.48,
            "range": "1205.5 .. 1221.47",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 355.79,
            "range": "355.79 .. 355.79",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.66,
            "range": "216.02 .. 216.78",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 34.48,
            "range": "34.42 .. 34.48",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 388.09,
            "range": "382.91 .. 389.14",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 117.06,
            "range": "117.03 .. 117.06",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 97.72,
            "range": "97.69 .. 97.73",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 380.53,
            "range": "379.75 .. 382.48",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 432.23,
            "range": "431.67 .. 435.73",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 938.51,
            "range": "936.48 .. 940.57",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1268c476215d24b3c8b029d4de12e5250eb8dd1a",
          "message": "Validate type applications during resolution and simplify resolver state (#716)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-18T22:00:02+08:00",
          "tree_id": "e4e85896bbce5fe30a66182d9c0e9286c92629a0",
          "url": "https://github.com/hkust-taco/mlscript/commit/1268c476215d24b3c8b029d4de12e5250eb8dd1a"
        },
        "date": 1797603844299,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 738.56,
            "range": "726.91 .. 812.2",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2244.69,
            "range": "2234.52 .. 2255.09",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2235.44,
            "range": "2230.35 .. 2240.51",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1809.37,
            "range": "1744.11 .. 1874.62",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 129.82,
            "range": "129.61 .. 130.02",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 2082.03,
            "range": "878.53 .. 2082.98",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 345.18,
            "range": "345.17 .. 345.18",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.23,
            "range": "251.23 .. 252.7",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 782.31,
            "range": "719.56 .. 861.8",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1989.44,
            "range": "1986.53 .. 1996.74",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1983.65,
            "range": "1982.96 .. 1984.31",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1680.54,
            "range": "1610.75 .. 1750.33",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 134.24,
            "range": "134.15 .. 134.34",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1212.62,
            "range": "1209.66 .. 1218.83",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 349.76,
            "range": "349.75 .. 349.76",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.77,
            "range": "216.73 .. 217.19",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.42,
            "range": "33.4 .. 33.43",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 384.45,
            "range": "381.8 .. 400.17",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 115.38,
            "range": "115.35 .. 115.41",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 96.05,
            "range": "96.02 .. 96.08",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 384.98,
            "range": "384.41 .. 385.91",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 436.84,
            "range": "435.84 .. 437.42",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 944.13,
            "range": "941.03 .. 947.19",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba64cb445725ddb05936bf88b05a6f96de0c17ef",
          "message": "Bound member lookup caching and memoize type resolution nodes (#717)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-18T23:00:42+08:00",
          "tree_id": "b9fc8f22a730f741acab87e30e4ebcc25f3b677d",
          "url": "https://github.com/hkust-taco/mlscript/commit/ba64cb445725ddb05936bf88b05a6f96de0c17ef"
        },
        "date": 1797607041907,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 757.86,
            "range": "737.72 .. 763.72",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2233.47,
            "range": "2223.39 .. 2240.1",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2232.73,
            "range": "2224.94 .. 2240.53",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1588.72,
            "range": "1581.41 .. 1596.03",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 127.29,
            "range": "127.24 .. 127.35",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1038.48,
            "range": "875.94 .. 2072.2",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 340.21,
            "range": "340.2 .. 340.22",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.34,
            "range": "251.09 .. 252.22",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 744.7,
            "range": "720.73 .. 750.86",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1952.26,
            "range": "1932.91 .. 1971.47",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1943.67,
            "range": "1929.11 .. 1958.26",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1698.1,
            "range": "1655.91 .. 1740.3",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 132.48,
            "range": "132.35 .. 132.62",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1216,
            "range": "1209.14 .. 1216.59",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 346.62,
            "range": "346.6 .. 346.64",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.88,
            "range": "216.7 .. 216.89",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.49,
            "range": "33.4 .. 33.6",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 394.7,
            "range": "383.17 .. 404.38",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 115.39,
            "range": "115.35 .. 115.39",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 96.04,
            "range": "96.0 .. 96.04",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 385.19,
            "range": "384.73 .. 385.3",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 436.86,
            "range": "436.42 .. 437.34",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 931.62,
            "range": "924.32 .. 938.94",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ace427ef6271ba775a68af8160d7287780df4f3",
          "message": "Defer pattern transformations until their results are needed (#708)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T14:00:01+08:00",
          "tree_id": "34eeb57b225abc0f5f671ab556a115f56d50c46e",
          "url": "https://github.com/hkust-taco/mlscript/commit/5ace427ef6271ba775a68af8160d7287780df4f3"
        },
        "date": 1797662751878,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 732.41,
            "range": "731.72 .. 780.84",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2050.39,
            "range": "2047.4 .. 2058.77",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2044.75,
            "range": "2044.19 .. 2045.34",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1683.21,
            "range": "1681.78 .. 1684.64",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 124.69,
            "range": "124.38 .. 125.0",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1127.41,
            "range": "1126.89 .. 1127.7",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 329.31,
            "range": "329.31 .. 329.31",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.16,
            "range": "251.41 .. 253.47",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 730.23,
            "range": "702.86 .. 748.7",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1912.35,
            "range": "1898.75 .. 1925.5",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1904.16,
            "range": "1895.83 .. 1912.38",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1802.04,
            "range": "1761.56 .. 1842.52",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 131.19,
            "range": "131.17 .. 131.21",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1171.31,
            "range": "1169.11 .. 1173.09",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 341.3,
            "range": "341.3 .. 341.31",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.7,
            "range": "216.39 .. 216.97",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.38,
            "range": "33.33 .. 33.39",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 382.11,
            "range": "381.5 .. 390.28",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 115.1,
            "range": "115.1 .. 115.11",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 95.57,
            "range": "95.57 .. 95.59",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 380.89,
            "range": "380.27 .. 382.3",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 433.47,
            "range": "432.84 .. 434.23",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 920.41,
            "range": "909.43 .. 931.41",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb57d28541232b81359dc090787277515d8a25e4",
          "message": "Bound mutually recursive pattern spreads and reduce resolver allocations (#719)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T17:03:20+08:00",
          "tree_id": "fd66b9f8948b5e301b20053a3a24de8225b446ad",
          "url": "https://github.com/hkust-taco/mlscript/commit/cb57d28541232b81359dc090787277515d8a25e4"
        },
        "date": 1797671961316,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 772.61,
            "range": "734.98 .. 806.69",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2025.04,
            "range": "2020.54 .. 2034.35",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2018.68,
            "range": "2017.18 .. 2020.19",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1623.71,
            "range": "1616.83 .. 1630.59",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.48,
            "range": "123.38 .. 123.59",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1167.75,
            "range": "1136.77 .. 1167.95",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 327.19,
            "range": "327.18 .. 327.19",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.58,
            "range": "251.27 .. 252.44",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 745.38,
            "range": "725.36 .. 773.97",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1879.33,
            "range": "1875.97 .. 1888.61",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1873.99,
            "range": "1872.32 .. 1875.72",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1682.98,
            "range": "1674.34 .. 1691.61",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.36,
            "range": "130.28 .. 130.45",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1164.78,
            "range": "1145.72 .. 1169.94",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 339.23,
            "range": "339.23 .. 339.23",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.77,
            "range": "216.44 .. 216.88",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.24,
            "range": "33.15 .. 33.26",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 377.81,
            "range": "368.8 .. 383.53",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.63,
            "range": "114.62 .. 114.72",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 95.08,
            "range": "95.08 .. 95.18",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 377.73,
            "range": "375.83 .. 383.62",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 427.12,
            "range": "425.11 .. 435.42",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 826.78,
            "range": "821.24 .. 832.3",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a97b9678fc15fda087f4a11b07df6db8d566f8f",
          "message": "Report changes confirmed alongside flagged performance metrics (#723)\n\nKeep the top five flags in charge of the benchmark schedule and early stops. Collect other eligible measurements from those steps and report only changes that pass every pair in the original direction. Keep the extra rows separate so the PR flag count and post-merge deduplication remain accurate.\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-19T17:39:24+08:00",
          "tree_id": "30f87d2aca1a83683a76fffac18c02b8f1a074f3",
          "url": "https://github.com/hkust-taco/mlscript/commit/6a97b9678fc15fda087f4a11b07df6db8d566f8f"
        },
        "date": 1797674933040,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 735.05,
            "range": "725.44 .. 737.55",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2032.19,
            "range": "2025.41 .. 2041.01",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2024.37,
            "range": "2021.01 .. 2027.77",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1650.07,
            "range": "1627.52 .. 1672.62",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.58,
            "range": "123.53 .. 123.63",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1165.8,
            "range": "1164.5 .. 1167.48",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 327.19,
            "range": "327.19 .. 327.2",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.67,
            "range": "251.12 .. 252.36",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 713.14,
            "range": "701.53 .. 727.78",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1877.3,
            "range": "1869.93 .. 1887.68",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1871,
            "range": "1867.26 .. 1874.88",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1664.23,
            "range": "1660.53 .. 1667.94",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.26,
            "range": "130.01 .. 130.51",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1168.72,
            "range": "1152.72 .. 1173.61",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 339.22,
            "range": "339.2 .. 339.24",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.8,
            "range": "216.28 .. 216.94",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.24,
            "range": "33.13 .. 33.39",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 372.34,
            "range": "366.02 .. 381.08",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.67,
            "range": "114.6 .. 114.72",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 95.13,
            "range": "95.06 .. 95.17",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 384.2,
            "range": "375.16 .. 385.06",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 436.05,
            "range": "425.89 .. 437.08",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 830.57,
            "range": "829.03 .. 832.15",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf3beb653fe9312db9805b4028ec94a0f5b26d78",
          "message": "Port Logic Subtyping to the new resolver and type builtin operators (#715)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T17:49:33+08:00",
          "tree_id": "bea1b11edf4fd473e4daa7fff3679d1784acd9f4",
          "url": "https://github.com/hkust-taco/mlscript/commit/bf3beb653fe9312db9805b4028ec94a0f5b26d78"
        },
        "date": 1797677320188,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 739.59,
            "range": "733.48 .. 749.97",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2029.35,
            "range": "2026.44 .. 2038.92",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2023.29,
            "range": "2022.57 .. 2023.97",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1659.71,
            "range": "1625.08 .. 1694.34",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.38,
            "range": "123.24 .. 123.53",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1169.27,
            "range": "1121.22 .. 1202.14",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 327.22,
            "range": "327.21 .. 327.22",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.17,
            "range": "251.47 .. 253.44",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 707.08,
            "range": "706.03 .. 727.73",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1880.91,
            "range": "1877.14 .. 1889.05",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1876.18,
            "range": "1874.33 .. 1877.85",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1622.02,
            "range": "1598.02 .. 1646.03",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.23,
            "range": "130.08 .. 130.37",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1157.3,
            "range": "1149.19 .. 1168.17",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 339.2,
            "range": "339.19 .. 339.22",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.8,
            "range": "216.19 .. 217.17",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.13,
            "range": "33.08 .. 33.16",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 377.88,
            "range": "373.47 .. 387.77",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.62,
            "range": "114.35 .. 114.72",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 95.07,
            "range": "94.8 .. 95.18",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 376.58,
            "range": "376.31 .. 383.08",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 426.7,
            "range": "426.3 .. 435.41",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 828.55,
            "range": "825.77 .. 831.25",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2725cb24ed4c8d6fd58f404f09d0fe6c4a849cd3",
          "message": "Compare PR performance against the tested base and fix JS retained heap measurements (#726)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-19T18:34:22+08:00",
          "tree_id": "0e65c7b327be9c2e580efa72a0b2c8cb9ef06f68",
          "url": "https://github.com/hkust-taco/mlscript/commit/2725cb24ed4c8d6fd58f404f09d0fe6c4a849cd3"
        },
        "date": 1797678286713,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 741.52,
            "range": "732.42 .. 762.92",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2024.97,
            "range": "2021.39 .. 2034.35",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2018.41,
            "range": "2017.11 .. 2019.71",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1679.55,
            "range": "1673.28 .. 1685.83",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.48,
            "range": "123.29 .. 123.66",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1172.14,
            "range": "1168.36 .. 1212.58",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 327.38,
            "range": "327.37 .. 327.39",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.31,
            "range": "251.56 .. 252.69",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 730.98,
            "range": "730.02 .. 816.2",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1864.49,
            "range": "1862.48 .. 1871.9",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1859.85,
            "range": "1859.53 .. 1860.18",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1654.22,
            "range": "1618.44 .. 1690.0",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.52,
            "range": "130.43 .. 130.61",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1170.39,
            "range": "1166.66 .. 1171.44",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 339.26,
            "range": "339.26 .. 339.27",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.44,
            "range": "216.19 .. 216.77",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.21,
            "range": "33.09 .. 33.35",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 373.66,
            "range": "369.94 .. 379.34",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.64,
            "range": "114.34 .. 114.71",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 95.1,
            "range": "94.8 .. 95.16",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 375.88,
            "range": "375.81 .. 383.25",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 425.47,
            "range": "424.78 .. 435.61",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 827.92,
            "range": "822.28 .. 833.54",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "169a663ed066dabb4510aaafca918abe83021526",
          "message": "Bound tuple spread alternatives before expanding their combinations (#722)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T19:45:09+08:00",
          "tree_id": "d0fec6acceb929c66e469c890740d87b47ec9e06",
          "url": "https://github.com/hkust-taco/mlscript/commit/169a663ed066dabb4510aaafca918abe83021526"
        },
        "date": 1797681670254,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 745.83,
            "range": "741.33 .. 746.28",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2025.13,
            "range": "2021.14 .. 2033.73",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2018.55,
            "range": "2016.99 .. 2019.97",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1604.96,
            "range": "1501.77 .. 1708.16",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.38,
            "range": "123.34 .. 123.42",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1212.77,
            "range": "1166.59 .. 1213.69",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 327.4,
            "range": "327.4 .. 327.4",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.78,
            "range": "251.69 .. 253.11",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 757.78,
            "range": "733.36 .. 761.47",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1881.36,
            "range": "1877.33 .. 1889.48",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1876.15,
            "range": "1874.68 .. 1877.67",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1641.06,
            "range": "1625.5 .. 1656.62",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.25,
            "range": "130.21 .. 130.28",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1163.83,
            "range": "1134.59 .. 1170.67",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 339.27,
            "range": "339.25 .. 339.28",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.75,
            "range": "216.55 .. 216.92",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.2,
            "range": "33.17 .. 33.24",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 381.14,
            "range": "380.27 .. 385.61",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.74,
            "range": "114.7 .. 114.82",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 95.12,
            "range": "95.08 .. 95.2",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 377.72,
            "range": "375.75 .. 382.7",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 427.64,
            "range": "425.98 .. 435.52",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 695.53,
            "range": "694.07 .. 697.02",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1348ea9c4de10b872be30d15f3c6c9427597ece",
          "message": "Narrow the fields that a selection reads by the class of its receiver in Logic Subtyping (#727)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-20T00:00:28+08:00",
          "tree_id": "8542f33df00e3af94850b5a388bb83b2cf5fd9a6",
          "url": "https://github.com/hkust-taco/mlscript/commit/c1348ea9c4de10b872be30d15f3c6c9427597ece"
        },
        "date": 1797696978056,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 735.64,
            "range": "726.67 .. 738.12",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2028.33,
            "range": "2023.98 .. 2036.57",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2021.51,
            "range": "2019.9 .. 2023.12",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1729.38,
            "range": "1714.09 .. 1744.67",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.22,
            "range": "123.19 .. 123.25",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1211.89,
            "range": "1169.8 .. 1215.16",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 327.42,
            "range": "327.41 .. 327.43",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.89,
            "range": "251.5 .. 252.81",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 722.58,
            "range": "718.09 .. 751.45",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1844.75,
            "range": "1840.73 .. 1853.94",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1839.63,
            "range": "1837.98 .. 1841.05",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1811.48,
            "range": "1743.06 .. 1879.89",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.16,
            "range": "130.1 .. 130.22",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1154.28,
            "range": "1147.89 .. 1170.0",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 339.26,
            "range": "339.24 .. 339.28",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.88,
            "range": "216.61 .. 217.0",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.2,
            "range": "33.17 .. 33.23",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 378.56,
            "range": "374.14 .. 388.64",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.72,
            "range": "114.71 .. 114.79",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 95.1,
            "range": "95.1 .. 95.17",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 377.91,
            "range": "376.03 .. 382.95",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 427.78,
            "range": "425.11 .. 432.73",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 697.01,
            "range": "694.29 .. 697.24",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bb10fe0b3dccf48777906b7cdec690349858e79",
          "message": "Resolve overloaded calls by argument count (#728)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-20T16:08:45+08:00",
          "tree_id": "c818328424e692f3ad77befa5e84a548dd1ba8e3",
          "url": "https://github.com/hkust-taco/mlscript/commit/8bb10fe0b3dccf48777906b7cdec690349858e79"
        },
        "date": 1797755076303,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 771.66,
            "range": "747.0 .. 771.86",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2031.9,
            "range": "2020.04 .. 2043.27",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2024.03,
            "range": "2017.11 .. 2030.96",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1619.59,
            "range": "1598.86 .. 1640.33",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.57,
            "range": "123.44 .. 123.7",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1210.72,
            "range": "1203.05 .. 1215.28",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 327.55,
            "range": "327.55 .. 327.55",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.75,
            "range": "251.19 .. 252.44",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 722.19,
            "range": "708.52 .. 757.31",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1879.83,
            "range": "1875.66 .. 1887.87",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1873.6,
            "range": "1872.13 .. 1875.03",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1659.82,
            "range": "1573.72 .. 1745.92",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.22,
            "range": "130.15 .. 130.28",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1168.92,
            "range": "1145.73 .. 1173.53",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 339.46,
            "range": "339.46 .. 339.47",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.66,
            "range": "216.5 .. 216.78",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.25,
            "range": "33.22 .. 33.28",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 376.44,
            "range": "365.97 .. 389.66",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.83,
            "range": "114.76 .. 114.84",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 95.2,
            "range": "95.13 .. 95.21",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 380.17,
            "range": "375.61 .. 383.58",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 431.77,
            "range": "425.62 .. 435.56",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 697.93,
            "range": "697.12 .. 698.74",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bc80ae9810b534022854ebf7a19d1d78ad48337",
          "message": "Support input and output signatures on named patterns (#720)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-20T18:57:58+08:00",
          "tree_id": "acc042550d71ae2a1c64c7fa4635aac15487c976",
          "url": "https://github.com/hkust-taco/mlscript/commit/8bc80ae9810b534022854ebf7a19d1d78ad48337"
        },
        "date": 1797765788357,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 736.59,
            "range": "727.06 .. 748.56",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2024.36,
            "range": "2011.91 .. 2035.85",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2015.41,
            "range": "2008.8 .. 2022.06",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1662.33,
            "range": "1656.22 .. 1668.44",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.11,
            "range": "123.09 .. 123.14",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1175.66,
            "range": "1174.75 .. 1178.72",
            "unit": "MB"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 326.51,
            "range": "326.5 .. 326.53",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.14,
            "range": "251.55 .. 252.69",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 728.2,
            "range": "685.66 .. 772.02",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1873.65,
            "range": "1860.35 .. 1887.55",
            "unit": "MB",
            "extra": "bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1866.63,
            "range": "1857.77 .. 1875.48",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1729.7,
            "range": "1617.33 .. 1842.06",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 129.81,
            "range": "129.8 .. 129.82",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1168.31,
            "range": "1151.17 .. 1178.44",
            "unit": "MB"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 338.3,
            "range": "338.29 .. 338.31",
            "unit": "MB",
            "extra": "heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.72,
            "range": "216.09 .. 216.97",
            "unit": "MB"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.05,
            "range": "33.02 .. 33.07",
            "unit": "MB",
            "extra": "heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 381.08,
            "range": "371.52 .. 386.97",
            "unit": "MB"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.59,
            "range": "114.58 .. 114.6",
            "unit": "MB",
            "extra": "compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 94.95,
            "range": "94.93 .. 94.96",
            "unit": "MB",
            "extra": "session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 384,
            "range": "383.25 .. 385.17",
            "unit": "MB",
            "extra": "RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 435.59,
            "range": "435.56 .. 437.09",
            "unit": "MB"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 679.64,
            "range": "677.42 .. 681.86",
            "unit": "MB",
            "extra": "bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e1f3567b6e497c1c6db9598286ccc985112d037",
          "message": "Track JS output size and compare perf metrics on matching inputs (#730)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T09:37:11+08:00",
          "tree_id": "bd9f62c9863a9f8f22dfce5e77a51ada43cc253d",
          "url": "https://github.com/hkust-taco/mlscript/commit/6e1f3567b6e497c1c6db9598286ccc985112d037"
        },
        "date": 1797818870348,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 740.42,
            "range": "733.48 .. 748.69",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:733.97"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2022.25,
            "range": "2019.07 .. 2030.51",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:2022.27 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2016.26,
            "range": "2014.82 .. 2017.7",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:2016.46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1655.66,
            "range": "1625.45 .. 1685.88",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:1649.45"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.13,
            "range": "123.08 .. 123.18",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:123.05 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1152.52,
            "range": "1131.94 .. 1178.52",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 8bc80ae9810b534022854ebf7a19d1d78ad48337:1175.08"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 326.51,
            "range": "326.51 .. 326.52",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 8bc80ae9810b534022854ebf7a19d1d78ad48337:326.52 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.98,
            "range": "251.62 .. 252.31",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 8bc80ae9810b534022854ebf7a19d1d78ad48337:251.33"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 713.94,
            "range": "712.94 .. 734.23",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:715.83"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1871.97,
            "range": "1867.01 .. 1881.21",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:1869.45 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1866.07,
            "range": "1864.26 .. 1867.86",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:1863.96 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1691.48,
            "range": "1688.95 .. 1694.0",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:1569.27"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.1,
            "range": "129.98 .. 130.23",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:129.75 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1177.3,
            "range": "1155.31 .. 1178.16",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 8bc80ae9810b534022854ebf7a19d1d78ad48337:1175.53"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 338.31,
            "range": "338.3 .. 338.33",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 8bc80ae9810b534022854ebf7a19d1d78ad48337:338.31 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.78,
            "range": "216.67 .. 216.92",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 8bc80ae9810b534022854ebf7a19d1d78ad48337:216.61"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.17,
            "range": "33.15 .. 33.22",
            "unit": "MB",
            "extra": "sha256:b83b88cc60c1aa0231fbdee81b052597da79e05ba2807e0ccd827f4c177b2069 8bc80ae9810b534022854ebf7a19d1d78ad48337:33.16 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 381.03,
            "range": "378.45 .. 388.34",
            "unit": "MB",
            "extra": "sha256:b83b88cc60c1aa0231fbdee81b052597da79e05ba2807e0ccd827f4c177b2069 8bc80ae9810b534022854ebf7a19d1d78ad48337:372.41"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.58,
            "range": "114.57 .. 114.59",
            "unit": "MB",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f 8bc80ae9810b534022854ebf7a19d1d78ad48337:114.58 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 94.93,
            "range": "94.93 .. 94.95",
            "unit": "MB",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f 8bc80ae9810b534022854ebf7a19d1d78ad48337:94.94 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 382.45,
            "range": "381.59 .. 383.16",
            "unit": "MB",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f 8bc80ae9810b534022854ebf7a19d1d78ad48337:382.47 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 435.16,
            "range": "434.55 .. 435.22",
            "unit": "MB",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f 8bc80ae9810b534022854ebf7a19d1d78ad48337:434.83"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 680.35,
            "range": "679.5 .. 681.25",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea 8bc80ae9810b534022854ebf7a19d1d78ad48337:682.26 bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93ba7bf6ae8a88c47ade8dffe400d74634742de9",
          "message": "Compile named patterns by default and reduce matcher allocations (#729)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-21T12:51:01+08:00",
          "tree_id": "d94201c58a2d3bb89eedaba5c5a589f3ec9eb52d",
          "url": "https://github.com/hkust-taco/mlscript/commit/93ba7bf6ae8a88c47ade8dffe400d74634742de9"
        },
        "date": 1797829872301,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 725.77,
            "range": "720.84 .. 754.38",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2006.81,
            "range": "2001.24 .. 2016.28",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2000.56,
            "range": "1997.99 .. 2003.03",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1646.88,
            "range": "1645.0 .. 1648.75",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.21,
            "range": "123.13 .. 123.28",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1182.72,
            "range": "1182.23 .. 1183.03",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 326.71,
            "range": "326.71 .. 326.72",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.42,
            "range": "251.31 .. 251.73",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 703.38,
            "range": "689.17 .. 728.77",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1857.77,
            "range": "1851.02 .. 1867.1",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1851.28,
            "range": "1847.81 .. 1854.73",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1718.22,
            "range": "1597.34 .. 1839.09",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 129.82,
            "range": "129.78 .. 129.86",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1166.75,
            "range": "1160.62 .. 1169.59",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 338.46,
            "range": "338.46 .. 338.47",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.64,
            "range": "216.44 .. 217.23",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.12,
            "range": "33.01 .. 33.17",
            "unit": "MB",
            "extra": "sha256:b83b88cc60c1aa0231fbdee81b052597da79e05ba2807e0ccd827f4c177b2069 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 388.66,
            "range": "382.02 .. 398.38",
            "unit": "MB",
            "extra": "sha256:b83b88cc60c1aa0231fbdee81b052597da79e05ba2807e0ccd827f4c177b2069"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.65,
            "range": "114.62 .. 114.66",
            "unit": "MB",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 94.94,
            "range": "94.91 .. 94.94",
            "unit": "MB",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 382.75,
            "range": "381.06 .. 383.86",
            "unit": "MB",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 435.09,
            "range": "430.36 .. 436.02",
            "unit": "MB",
            "extra": "sha256:9591482ae6d16f52d448e5e4bc1e29b9b4e483e59b389d4f17b3c32f8b8d0e7f"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 681.9,
            "range": "681.57 .. 682.18",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "705aafde88b8ea7135de2c1473d43f77c35bc893",
          "message": "Type compiled matcher results, test pattern benchmarks and use >> for chains (#731)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-21T14:49:06+08:00",
          "tree_id": "7d095f5f7a772bc78fe02f2a19d6d369579df660",
          "url": "https://github.com/hkust-taco/mlscript/commit/705aafde88b8ea7135de2c1473d43f77c35bc893"
        },
        "date": 1797837313391,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 741.72,
            "range": "737.06 .. 787.25",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2011.88,
            "range": "2008.81 .. 2019.76",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2005.76,
            "range": "2005.45 .. 2006.87",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1706.7,
            "range": "1650.56 .. 1762.84",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 122.96,
            "range": "122.95 .. 122.97",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1161.03,
            "range": "1151.16 .. 1182.97",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 326.69,
            "range": "326.68 .. 326.71",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.81,
            "range": "251.5 .. 252.12",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 721.02,
            "range": "704.41 .. 948.02",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1844.79,
            "range": "1836.02 .. 1854.22",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1837.66,
            "range": "1833.13 .. 1842.15",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1663.1,
            "range": "1653.91 .. 1672.3",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 129.79,
            "range": "129.78 .. 129.79",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1169.23,
            "range": "1164.72 .. 1169.44",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 338.49,
            "range": "338.47 .. 338.51",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.89,
            "range": "216.86 .. 217.02",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.24,
            "range": "33.16 .. 33.3",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 93ba7bf6ae8a88c47ade8dffe400d74634742de9:33.12 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 378.59,
            "range": "375.84 .. 385.05",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 93ba7bf6ae8a88c47ade8dffe400d74634742de9:377.89"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.66,
            "range": "114.61 .. 114.68",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e 93ba7bf6ae8a88c47ade8dffe400d74634742de9:114.67 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 94.95,
            "range": "94.89 .. 94.96",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e 93ba7bf6ae8a88c47ade8dffe400d74634742de9:94.95 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 383.28,
            "range": "381.52 .. 384.8",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e 93ba7bf6ae8a88c47ade8dffe400d74634742de9:384.12 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 435.39,
            "range": "430.98 .. 435.84",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e 93ba7bf6ae8a88c47ade8dffe400d74634742de9:436.47"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 679.79,
            "range": "678.83 .. 680.77",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "3c4982f42c036e1fe766ad8fb933876370e78b45",
          "message": "Keep arguments live through reassigned function fields\n\nField writes bypass the initializer flow. Treat reads as opaque unless the member kind guarantees immutable storage, including for lifted captures omitted from the class field lists. Use the same immutability check for positional constructor reads and stable paths.\n\nExercise tuple arguments passed through both a reassigned captured function and a mutable constructor field.",
          "timestamp": "2026-12-21T14:58:35+08:00",
          "tree_id": "db6142fa9cdc5ec8eb2f066cd2f3a8d7ae33e774",
          "url": "https://github.com/hkust-taco/mlscript/commit/3c4982f42c036e1fe766ad8fb933876370e78b45"
        },
        "date": 1797840254428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 742.22,
            "range": "728.23 .. 748.38",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2012.81,
            "range": "2008.24 .. 2021.47",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2007.42,
            "range": "2005.74 .. 2009.09",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1756.72,
            "range": "1728.17 .. 1785.27",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.07,
            "range": "122.89 .. 123.26",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1153.84,
            "range": "1151.11 .. 1183.5",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 326.89,
            "range": "326.83 .. 326.94",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.42,
            "range": "251.11 .. 251.64",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 725.36,
            "range": "718.48 .. 957.62",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1853.1,
            "range": "1845.7 .. 1864.35",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1845.53,
            "range": "1841.69 .. 1849.21",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1762.55,
            "range": "1628.23 .. 1896.86",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 129.98,
            "range": "129.84 .. 130.12",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1168.2,
            "range": "1168.02 .. 1170.14",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 338.6,
            "range": "338.59 .. 338.6",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.8,
            "range": "216.58 .. 216.86",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.11,
            "range": "33.05 .. 33.18",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 380.09,
            "range": "371.31 .. 384.67",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 114.68,
            "range": "114.64 .. 114.69",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 94.96,
            "range": "94.92 .. 94.97",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 382.2,
            "range": "380.84 .. 383.88",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 434.88,
            "range": "430.42 .. 435.91",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 683.65,
            "range": "681.41 .. 685.89",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 521.15,
            "range": "520.4 .. 521.92",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 705aafde88b8ea7135de2c1473d43f77c35bc893:515.49 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 229.91,
            "range": "229.38 .. 230.45",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d 705aafde88b8ea7135de2c1473d43f77c35bc893:230.01 bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46ff9a550dc51712c954eecb950a4b2ff3b92681",
          "message": "Reduce allocation in resolver shape delivery and replay (#735)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-21T16:54:22+08:00",
          "tree_id": "d2f91f93a5564e4c2d0b1e9eaa2f9b20a180c60e",
          "url": "https://github.com/hkust-taco/mlscript/commit/46ff9a550dc51712c954eecb950a4b2ff3b92681"
        },
        "date": 1797844324526,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 736.94,
            "range": "725.19 .. 748.11",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 1972.22,
            "range": "1965.7 .. 1980.72",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 1965.67,
            "range": "1962.46 .. 1968.91",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1664.1,
            "range": "1622.69 .. 1705.52",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.48,
            "range": "123.43 .. 123.53",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1133.5,
            "range": "1130.56 .. 1279.08",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 332.75,
            "range": "332.75 .. 332.75",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.45,
            "range": "252.17 .. 253.59",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 751.36,
            "range": "703.72 .. 799.11",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1809.45,
            "range": "1806.6 .. 1818.08",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1804.87,
            "range": "1803.64 .. 1806.04",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1755.25,
            "range": "1720.48 .. 1790.02",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 129.98,
            "range": "129.86 .. 130.1",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1161.83,
            "range": "1161.78 .. 1249.28",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 344.72,
            "range": "344.72 .. 344.72",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.52,
            "range": "216.42 .. 216.66",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.24,
            "range": "33.09 .. 33.26",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 375.88,
            "range": "375.34 .. 380.83",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 115.96,
            "range": "115.95 .. 115.97",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 96.25,
            "range": "96.24 .. 96.26",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 380.34,
            "range": "380.22 .. 383.48",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 431.39,
            "range": "431.17 .. 437.06",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 616.52,
            "range": "616.34 .. 616.66",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 518.08,
            "range": "516.15 .. 520.04",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 226.89,
            "range": "225.28 .. 228.5",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "a4b6d015483448acf7b1c7e267f5729e086b572a",
          "message": "Queue performance runs for successive hkmc2 pushes",
          "timestamp": "2026-12-21T17:01:03+08:00",
          "tree_id": "16e6bb17e84721d3d283f80ada28c1d1dbf01caa",
          "url": "https://github.com/hkust-taco/mlscript/commit/a4b6d015483448acf7b1c7e267f5729e086b572a"
        },
        "date": 1797846293160,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 740.47,
            "range": "739.03 .. 743.42",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 1973,
            "range": "1965.9 .. 1981.46",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 1966.34,
            "range": "1962.91 .. 1969.77",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1627.64,
            "range": "1608.75 .. 1646.53",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.54,
            "range": "123.42 .. 123.66",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1134.47,
            "range": "1130.77 .. 1236.56",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 332.74,
            "range": "332.74 .. 332.75",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.72,
            "range": "251.09 .. 252.56",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 780.77,
            "range": "716.77 .. 873.94",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1804.26,
            "range": "1795.35 .. 1813.49",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1797.25,
            "range": "1792.43 .. 1802.06",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1692.62,
            "range": "1685.3 .. 1699.94",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 129.96,
            "range": "129.91 .. 130.0",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1161.95,
            "range": "1160.75 .. 1226.36",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 344.74,
            "range": "344.71 .. 344.76",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.73,
            "range": "216.47 .. 216.97",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.15,
            "range": "33.02 .. 33.16",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 377.97,
            "range": "376.52 .. 378.8",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 115.97,
            "range": "115.94 .. 115.97",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 96.26,
            "range": "96.23 .. 96.26",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 382.47,
            "range": "381.58 .. 384.25",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 433.73,
            "range": "430.91 .. 435.08",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 618.37,
            "range": "617.59 .. 619.13",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 517.75,
            "range": "516.62 .. 518.9",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 228.27,
            "range": "227.94 .. 228.55",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81ec8e24cb6c883fe92870e0305d464b28e3287b",
          "message": "Benchmark nested pattern bindings on balanced invoices in performance CI (#736)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-21T18:01:28+08:00",
          "tree_id": "d3ee894d84f5935307a028e06c97a301819a0cef",
          "url": "https://github.com/hkust-taco/mlscript/commit/81ec8e24cb6c883fe92870e0305d464b28e3287b"
        },
        "date": 1797848538586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 730.2,
            "range": "726.06 .. 746.75",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 1976.64,
            "range": "1969.3 .. 1985.88",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 1969.82,
            "range": "1966.39 .. 1973.25",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1648.46,
            "range": "1637.42 .. 1659.5",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.57,
            "range": "123.55 .. 123.59",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1133.56,
            "range": "1132.36 .. 1235.27",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 332.74,
            "range": "332.73 .. 332.74",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.91,
            "range": "251.34 .. 252.89",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 755.02,
            "range": "736.02 .. 787.23",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1798.22,
            "range": "1782.5 .. 1814.1",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1791.27,
            "range": "1780.01 .. 1802.52",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1647.99,
            "range": "1635.77 .. 1660.22",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.06,
            "range": "129.98 .. 130.15",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1195.48,
            "range": "1177.02 .. 1272.28",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 344.74,
            "range": "344.72 .. 344.76",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.73,
            "range": "216.52 .. 216.91",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.14,
            "range": "33.1 .. 33.22",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 380.06,
            "range": "372.69 .. 389.02",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 115.97,
            "range": "115.95 .. 115.98",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 96.26,
            "range": "96.25 .. 96.27",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 381.45,
            "range": "381.06 .. 381.91",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 432.25,
            "range": "431.7 .. 432.5",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 618.94,
            "range": "618.83 .. 619.07",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 513.84,
            "range": "508.85 .. 518.84",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 227.92,
            "range": "227.58 .. 228.31",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd4c652d96bdda4b2f7c04cd5119d71614b33db8",
          "message": "Preserve root-first rewrites and add checked @refocus for fixed-point patterns (#733)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-22T01:24:43+08:00",
          "tree_id": "f702e1aede4dd8550deecaa18b5ec79a4af1cd47",
          "url": "https://github.com/hkust-taco/mlscript/commit/fd4c652d96bdda4b2f7c04cd5119d71614b33db8"
        },
        "date": 1797876219905,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 716.42,
            "range": "688.17 .. 746.53",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 1974.79,
            "range": "1968.93 .. 1984.43",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 1968.51,
            "range": "1965.67 .. 1971.35",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1726.66,
            "range": "1707.0 .. 1746.31",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.41,
            "range": "123.3 .. 123.53",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1135.62,
            "range": "1132.52 .. 1137.75",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 332.84,
            "range": "332.83 .. 332.84",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.45,
            "range": "250.94 .. 252.62",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 719.84,
            "range": "715.72 .. 732.05",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1799.57,
            "range": "1795.21 .. 1808.24",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1793.41,
            "range": "1791.64 .. 1795.18",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1815.93,
            "range": "1768.55 .. 1863.31",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 129.99,
            "range": "129.95 .. 130.03",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1194.38,
            "range": "1156.47 .. 1262.92",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 344.86,
            "range": "344.82 .. 344.89",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.78,
            "range": "216.7 .. 217.02",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.2,
            "range": "33.16 .. 33.26",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 374.52,
            "range": "371.28 .. 383.56",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 116.18,
            "range": "116.16 .. 116.18",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 96.38,
            "range": "96.36 .. 96.39",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 381.86,
            "range": "381.22 .. 382.02",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 432.7,
            "range": "432.19 .. 433.02",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 619.45,
            "range": "619.26 .. 619.54",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 519.64,
            "range": "519.52 .. 519.79",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 228.72,
            "range": "228.66 .. 228.86",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1e3510303ed78efc0d31b4b3d2c8af5cf584789",
          "message": "Reduce binding copies and boxed predicate results in compiled matchers (#737)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-22T02:22:53+08:00",
          "tree_id": "c17053b8f91ef9e79bac671db075a599aa67e2a5",
          "url": "https://github.com/hkust-taco/mlscript/commit/f1e3510303ed78efc0d31b4b3d2c8af5cf584789"
        },
        "date": 1797879887838,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 739.2,
            "range": "736.56 .. 831.5",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 1976.28,
            "range": "1965.7 .. 1986.83",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 1968.37,
            "range": "1962.62 .. 1974.14",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1735.09,
            "range": "1650.19 .. 1819.98",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 123.46,
            "range": "123.41 .. 123.51",
            "unit": "MB",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1132.55,
            "range": "1130.61 .. 1135.27",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 332.85,
            "range": "332.85 .. 332.85",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.92,
            "range": "251.55 .. 252.55",
            "unit": "MB",
            "extra": "sha256:c74e4b0487652c72d3a795bc7de4b50a49e957ed771e2722a27728412f690e54"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 733.89,
            "range": "722.22 .. 946.41",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1812.3,
            "range": "1801.5 .. 1822.57",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1804.76,
            "range": "1798.77 .. 1810.74",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1591.98,
            "range": "1544.27 .. 1639.7",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 130.09,
            "range": "130.06 .. 130.12",
            "unit": "MB",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1227.66,
            "range": "1178.3 .. 1272.48",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 344.85,
            "range": "344.82 .. 344.89",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.78,
            "range": "216.61 .. 216.8",
            "unit": "MB",
            "extra": "sha256:0cdb01333dcf4c5ecd6a550d8f03118e3ed1a02a01daf43713192d471c84d8d1"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 33.21,
            "range": "33.15 .. 33.23",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 370.67,
            "range": "370.39 .. 385.7",
            "unit": "MB",
            "extra": "sha256:ec9962d5add4e38e06bcf16fccfa04cf63a0c7414f5ee2c0b575cb9860395a80"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 116.2,
            "range": "116.19 .. 116.21",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 96.4,
            "range": "96.38 .. 96.4",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 385.66,
            "range": "384.36 .. 385.72",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 436.39,
            "range": "434.86 .. 436.91",
            "unit": "MB",
            "extra": "sha256:51f88e6f9093ea39bfbdb4ff2fbdee0ecd55a0b149870caabd29617efe986a8e"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 619.6,
            "range": "618.96 .. 620.32",
            "unit": "MB",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 510.58,
            "range": "505.3 .. 515.82",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 226.46,
            "range": "226.06 .. 226.86",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2239547+chengluyu@users.noreply.github.com",
            "name": "Luyu Cheng",
            "username": "chengluyu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a14a3aa888cd474f26c712d18e7dc283f538bfe",
          "message": "Optimized compilation of string patterns (#540)\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>\nCo-authored-by: Lionel Parreaux <lionel.parreaux@gmail.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-22T18:50:58+08:00",
          "tree_id": "4d015d42257a22410906c70a6538e032eb86ef21",
          "url": "https://github.com/hkust-taco/mlscript/commit/5a14a3aa888cd474f26c712d18e7dc283f538bfe"
        },
        "date": 1797938974478,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 761.39,
            "range": "754.81 .. 781.98",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:751.14"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2117,
            "range": "2105.84 .. 2129.14",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:2124.35 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2109.12,
            "range": "2102.61 .. 2115.57",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:2118.32 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1788.27,
            "range": "1752.88 .. 1823.66",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1874.52"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 129.85,
            "range": "129.79 .. 129.9",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:129.99 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1619.53,
            "range": "1175.38 .. 1620.56",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1863.27"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 350.04,
            "range": "350.02 .. 350.06",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:349.93 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.28,
            "range": "251.47 .. 253.52",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:251.47"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 712.61,
            "range": "693.84 .. 720.38",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:754.47"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1950.52,
            "range": "1948.38 .. 1958.68",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1948.2 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1945.42,
            "range": "1944.66 .. 1946.16",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1940.53 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1734.7,
            "range": "1620.58 .. 1848.83",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1604.22"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 136.4,
            "range": "136.37 .. 136.44",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:136.48 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1607.94,
            "range": "1606.66 .. 2071.23",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b f1e3510303ed78efc0d31b4b3d2c8af5cf584789:1607.7"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 362.22,
            "range": "362.21 .. 362.24",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b f1e3510303ed78efc0d31b4b3d2c8af5cf584789:362.19 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.55,
            "range": "216.34 .. 217.16",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b f1e3510303ed78efc0d31b4b3d2c8af5cf584789:216.98"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.64,
            "range": "39.62 .. 39.72",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:39.62 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 422.25,
            "range": "410.89 .. 438.08",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:420.92"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 134.85,
            "range": "134.8 .. 134.87",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:134.38 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 114.58,
            "range": "114.53 .. 114.6",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:114.58 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 411.44,
            "range": "410.77 .. 419.22",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:418.48 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 476.77,
            "range": "471.5 .. 477.19",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:473.52"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 707.91,
            "range": "706.05 .. 709.77",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d f1e3510303ed78efc0d31b4b3d2c8af5cf584789:708.73 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 244.04,
            "range": "243.67 .. 244.44",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 229.9,
            "range": "229.59 .. 230.22",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e37003cb8129f9907ffab6b21f7edb115f3e20c",
          "message": "Generalize refocusing and let compiled patterns call ordinary matchers (#739)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-23T10:06:12+08:00",
          "tree_id": "6fafd16f8b644163f157a2a8da2b15d8ff2fe2be",
          "url": "https://github.com/hkust-taco/mlscript/commit/4e37003cb8129f9907ffab6b21f7edb115f3e20c"
        },
        "date": 1797992706979,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 752.88,
            "range": "748.27 .. 757.12",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2115.55,
            "range": "2110.58 .. 2124.24",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2108.6,
            "range": "2105.94 .. 2111.29",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1813.65,
            "range": "1741.14 .. 1886.16",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 130,
            "range": "129.98 .. 130.03",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1618.52,
            "range": "1601.05 .. 1621.48",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 350.02,
            "range": "350.01 .. 350.04",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.34,
            "range": "251.58 .. 252.95",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 701.47,
            "range": "697.09 .. 813.56",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1951.65,
            "range": "1925.5 .. 1977.54",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1944.31,
            "range": "1922.91 .. 1965.45",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1651.83,
            "range": "1603.45 .. 1700.2",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 136.49,
            "range": "136.46 .. 136.52",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 973.73,
            "range": "958.59 .. 1644.42",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 362.23,
            "range": "362.21 .. 362.25",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.95,
            "range": "216.48 .. 217.23",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.66,
            "range": "39.66 .. 39.75",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 421.64,
            "range": "414.66 .. 423.36",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 134.87,
            "range": "134.8 .. 134.88",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 114.59,
            "range": "114.52 .. 114.6",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 419.12,
            "range": "413.86 .. 421.75",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 476.36,
            "range": "471.05 .. 480.03",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 706.64,
            "range": "705.91 .. 707.4",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 243.84,
            "range": "243.69 .. 244.07",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 229.02,
            "range": "228.5 .. 229.6",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9527e6cfd46a2e46ce4fb941c06173df0bf0e6c",
          "message": "Fix compiled patterns that read values from enclosing classes, objects and functions (#744)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-23T19:01:31+08:00",
          "tree_id": "89f40762c324a8f1d8278a17628687082532d4ab",
          "url": "https://github.com/hkust-taco/mlscript/commit/f9527e6cfd46a2e46ce4fb941c06173df0bf0e6c"
        },
        "date": 1798024813395,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 763.52,
            "range": "757.59 .. 795.42",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2122.37,
            "range": "2118.16 .. 2130.28",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2116.33,
            "range": "2114.9 .. 2117.99",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1799.73,
            "range": "1692.47 .. 1907.0",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 129.93,
            "range": "129.91 .. 129.95",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1603.03,
            "range": "1598.64 .. 1620.06",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 350.02,
            "range": "350.0 .. 350.05",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.64,
            "range": "251.44 .. 252.92",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 746.27,
            "range": "696.73 .. 763.92",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1949.32,
            "range": "1939.58 .. 1959.4",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1941.97,
            "range": "1936.7 .. 1947.44",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1852.99,
            "range": "1733.89 .. 1972.09",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 136.41,
            "range": "136.29 .. 136.53",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1607.92,
            "range": "1606.95 .. 2092.06",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 362.21,
            "range": "362.19 .. 362.24",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.25,
            "range": "216.62 .. 217.44",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 39.71,
            "range": "39.69 .. 39.72",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 424.42,
            "range": "423.09 .. 432.91",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 134.99,
            "range": "134.97 .. 134.99",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 114.59,
            "range": "114.58 .. 114.59",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 422.95,
            "range": "412.55 .. 424.86",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 478.42,
            "range": "477.83 .. 478.84",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 706.61,
            "range": "705.12 .. 708.11",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 244.05,
            "range": "243.39 .. 244.7",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 229.79,
            "range": "229.15 .. 230.51",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a342140e264b89884d191972a1771e9e6cb6859",
          "message": "Separate reusable resolver graphs from temporary compilation state (#718)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-23T22:14:48+08:00",
          "tree_id": "3ea14d8adcb748a07c712babfd33e7e4a6196fa9",
          "url": "https://github.com/hkust-taco/mlscript/commit/9a342140e264b89884d191972a1771e9e6cb6859"
        },
        "date": 1798036650048,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 717.02,
            "range": "696.36 .. 738.62",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2093.14,
            "range": "2085.63 .. 2102.55",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2086.06,
            "range": "2082.9 .. 2089.27",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1628.02,
            "range": "1557.08 .. 1698.95",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 95.76,
            "range": "95.73 .. 95.8",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1077.7,
            "range": "1077.5 .. 1084.83",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 264.13,
            "range": "264.12 .. 264.14",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.47,
            "range": "252.0 .. 253.38",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 729.7,
            "range": "704.89 .. 750.78",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1934.53,
            "range": "1931.86 .. 1943.76",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1928.64,
            "range": "1928.08 .. 1929.37",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1566.41,
            "range": "1563.77 .. 1569.05",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 103.45,
            "range": "103.36 .. 103.53",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1069.78,
            "range": "1068.73 .. 1070.2",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 281.14,
            "range": "281.13 .. 281.14",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.95,
            "range": "216.62 .. 217.58",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 28.81,
            "range": "28.75 .. 28.84",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 455.47,
            "range": "446.08 .. 460.36",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 107.76,
            "range": "107.73 .. 107.76",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 87.3,
            "range": "87.27 .. 87.3",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 390.2,
            "range": "385.08 .. 390.41",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 442.5,
            "range": "442.2 .. 449.08",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 711.16,
            "range": "710.65 .. 711.69",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 237.56,
            "range": "237.13 .. 238.0",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 224.11,
            "range": "223.53 .. 224.74",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "4ab60ce3f40de00ead7ae74de5af7b8bbfc48b0b",
          "message": "Reject noOpt: false without changing the active optimizer",
          "timestamp": "2026-12-23T23:54:48+08:00",
          "tree_id": "220e8cb9ce6d89f46f852cd9db2dd409d56ae4ba",
          "url": "https://github.com/hkust-taco/mlscript/commit/4ab60ce3f40de00ead7ae74de5af7b8bbfc48b0b"
        },
        "date": 1798042978006,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 725.56,
            "range": "705.39 .. 754.81",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2095.86,
            "range": "2091.72 .. 2103.85",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2089.91,
            "range": "2088.37 .. 2091.43",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1683.92,
            "range": "1633.3 .. 1734.55",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 95.77,
            "range": "95.67 .. 95.88",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1077.62,
            "range": "1049.39 .. 1078.19",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 264.14,
            "range": "264.14 .. 264.14",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.91,
            "range": "251.06 .. 252.48",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 716.56,
            "range": "697.89 .. 722.59",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1939.61,
            "range": "1934.86 .. 1948.89",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1933.67,
            "range": "1930.92 .. 1936.43",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1599.59,
            "range": "1567.84 .. 1631.34",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 103.55,
            "range": "103.51 .. 103.6",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1071.28,
            "range": "1067.56 .. 1080.61",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 281.14,
            "range": "281.14 .. 281.15",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.14,
            "range": "217.09 .. 217.31",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 28.79,
            "range": "28.79 .. 28.85",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 455,
            "range": "449.17 .. 460.14",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 107.74,
            "range": "107.73 .. 107.75",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 87.28,
            "range": "87.27 .. 87.29",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 390.02,
            "range": "389.81 .. 392.69",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 442.11,
            "range": "442.06 .. 445.86",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 707.54,
            "range": "707.14 .. 707.92",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 237.76,
            "range": "236.95 .. 238.6",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 224.77,
            "range": "224.38 .. 225.15",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66778187683dcdbfc483717f001fef6b28f2daa3",
          "message": "Prototype bounded return for refocusing stack parsers (#740)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T00:12:08+08:00",
          "tree_id": "634d6309bf840dbcf9b9ba303e9c1135a9a178a3",
          "url": "https://github.com/hkust-taco/mlscript/commit/66778187683dcdbfc483717f001fef6b28f2daa3"
        },
        "date": 1798129849598,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 742.41,
            "range": "724.47 .. 748.55",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2099.5,
            "range": "2085.07 .. 2113.06",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2091.19,
            "range": "2082.17 .. 2100.21",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1689.82,
            "range": "1669.89 .. 1709.75",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 95.75,
            "range": "95.61 .. 95.89",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1075.27,
            "range": "1044.22 .. 1081.91",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 264.12,
            "range": "264.12 .. 264.12",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.58,
            "range": "251.09 .. 253.27",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 712.06,
            "range": "709.69 .. 716.5",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1942.8,
            "range": "1940.46 .. 1951.03",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1936.77,
            "range": "1936.51 .. 1937.02",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1550.57,
            "range": "1524.77 .. 1576.38",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 103.43,
            "range": "103.4 .. 103.45",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1062.47,
            "range": "1059.62 .. 1068.69",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 281.11,
            "range": "281.1 .. 281.12",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.12,
            "range": "216.02 .. 217.3",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 28.78,
            "range": "28.74 .. 28.86",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 453.77,
            "range": "452.53 .. 463.7",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 107.78,
            "range": "107.76 .. 107.78",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 87.28,
            "range": "87.26 .. 87.28",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 385.89,
            "range": "383.95 .. 397.42",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 449.64,
            "range": "448.19 .. 449.88",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 708.23,
            "range": "707.61 .. 708.87",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 237.56,
            "range": "236.56 .. 238.56",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 224.41,
            "range": "223.84 .. 224.95",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0c31f55317e366cafbc5f63f989da25c0e5a13c",
          "message": "Diagnose assignments to receiver references and unsupported staged mutable construction (#668)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T00:50:46+08:00",
          "tree_id": "9d8f035497b2d3d4b4c721ff5082936a8f3e6355",
          "url": "https://github.com/hkust-taco/mlscript/commit/e0c31f55317e366cafbc5f63f989da25c0e5a13c"
        },
        "date": 1798132644601,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 728.08,
            "range": "706.59 .. 758.95",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2100.9,
            "range": "2088.19 .. 2113.55",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2092.81,
            "range": "2085.19 .. 2100.41",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1706.25,
            "range": "1672.05 .. 1740.45",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 95.88,
            "range": "95.87 .. 95.89",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1076.94,
            "range": "1072.17 .. 1077.41",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 264.13,
            "range": "264.12 .. 264.14",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.69,
            "range": "251.41 .. 253.0",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 711.34,
            "range": "706.03 .. 727.22",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1945.36,
            "range": "1939.62 .. 1954.44",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1938.49,
            "range": "1935.7 .. 1941.05",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1751.46,
            "range": "1518.61 .. 1984.31",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 103.53,
            "range": "103.48 .. 103.59",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1071.77,
            "range": "1070.61 .. 1084.89",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 281.13,
            "range": "281.12 .. 281.14",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.91,
            "range": "216.58 .. 217.3",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 28.77,
            "range": "28.69 .. 28.84",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 457.44,
            "range": "450.03 .. 463.25",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 107.8,
            "range": "107.78 .. 107.82",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 87.29,
            "range": "87.28 .. 87.31",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 390,
            "range": "384.09 .. 398.64",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 449,
            "range": "444.14 .. 450.27",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 709.38,
            "range": "708.67 .. 710.05",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 237.98,
            "range": "237.81 .. 238.19",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 223.91,
            "range": "223.44 .. 224.32",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97486a4a952fbcf908d3519c185bc67a1742ffe4",
          "message": "Benchmark refocused NIER and precedence-aware shift-reduce parsing in perf CI (#741)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T01:01:36+08:00",
          "tree_id": "6b3423b4ec2386050315c7c6f033925cd9470b84",
          "url": "https://github.com/hkust-taco/mlscript/commit/97486a4a952fbcf908d3519c185bc67a1742ffe4"
        },
        "date": 1798138793971,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 719.81,
            "range": "694.81 .. 804.38",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2085.69,
            "range": "2082.8 .. 2093.5",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2080.21,
            "range": "2079.9 .. 2080.55",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1688.05,
            "range": "1594.25 .. 1781.84",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 95.82,
            "range": "95.75 .. 95.89",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1078.55,
            "range": "1049.08 .. 1097.86",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 264.13,
            "range": "264.13 .. 264.14",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.78,
            "range": "251.34 .. 252.48",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 712.16,
            "range": "705.11 .. 751.61",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1930.67,
            "range": "1916.51 .. 1944.34",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1921.97,
            "range": "1912.9 .. 1931.01",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1680.17,
            "range": "1614.86 .. 1745.48",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 103.45,
            "range": "103.37 .. 103.54",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1069.28,
            "range": "1061.45 .. 1084.42",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 281.11,
            "range": "281.09 .. 281.13",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 217.08,
            "range": "216.27 .. 217.17",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 28.79,
            "range": "28.75 .. 28.85",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 455.91,
            "range": "448.2 .. 457.05",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 107.75,
            "range": "107.74 .. 107.75",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 87.25,
            "range": "87.24 .. 87.25",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 384.62,
            "range": "384.19 .. 389.3",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 448.78,
            "range": "440.52 .. 449.12",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 710.1,
            "range": "710.01 .. 710.18",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 237.13,
            "range": "237.03 .. 237.33",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 224.78,
            "range": "224.38 .. 225.24",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30528d53979163b13cb66792e87b41f766874be6",
          "message": "Expand standard JavaScript declarations in the base Prelude (#675)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-25T01:03:51+08:00",
          "tree_id": "a6df62e49162b6ed961d952499b2f96c6fe03cd9",
          "url": "https://github.com/hkust-taco/mlscript/commit/30528d53979163b13cb66792e87b41f766874be6"
        },
        "date": 1798142127911,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 722.59,
            "range": "715.53 .. 747.8",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2100.73,
            "range": "2093.77 .. 2109.68",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2093.8,
            "range": "2090.65 .. 2096.89",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1691.38,
            "range": "1675.47 .. 1707.28",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 95.78,
            "range": "95.64 .. 95.92",
            "unit": "MB",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1087.83,
            "range": "1078.56 .. 1120.53",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 264.39,
            "range": "264.38 .. 264.39",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 251.72,
            "range": "251.59 .. 252.67",
            "unit": "MB",
            "extra": "sha256:435e39c5fff9c8a31b5424eaf8788d9e82a2c1f4dc5e64ce5b26b6814978cc63"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 709.19,
            "range": "661.88 .. 712.16",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1937.45,
            "range": "1924.29 .. 1950.17",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1929.84,
            "range": "1921.47 .. 1938.18",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1574.59,
            "range": "1565.28 .. 1583.91",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 103.68,
            "range": "103.63 .. 103.73",
            "unit": "MB",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1070.38,
            "range": "1066.69 .. 1086.75",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 281.37,
            "range": "281.36 .. 281.37",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 216.88,
            "range": "216.53 .. 217.34",
            "unit": "MB",
            "extra": "sha256:8a1c6a4596aa57a3041dc597c95df337d800992f84f5428ac32dfd65ea484c8b"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 28.95,
            "range": "28.93 .. 29.02",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 438.84,
            "range": "433.92 .. 443.41",
            "unit": "MB",
            "extra": "sha256:67dcb5cf0678994160572bafd81584e35d51806c68e7c4005df07223a0277502"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 108.02,
            "range": "108.0 .. 108.04",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 87.52,
            "range": "87.5 .. 87.54",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 394.22,
            "range": "381.28 .. 394.38",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 445.47,
            "range": "445.23 .. 445.59",
            "unit": "MB",
            "extra": "sha256:01f43b3791ff7570f6efe9730e4c908f04e12eb5cbf165ddad85ec112d3e1722"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 708.89,
            "range": "707.73 .. 710.05",
            "unit": "MB",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 238.58,
            "range": "237.44 .. 239.67",
            "unit": "MB",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 225,
            "range": "224.19 .. 225.79",
            "unit": "MB",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "5eea7e90bcfc0c8feb9740e8a6af0cfe37a10340",
          "message": "Verify complete CI reports against samples, input fingerprints and output modules",
          "timestamp": "2026-12-26T11:58:26+08:00",
          "tree_id": "9a6f5682e4a242341020ddacd1cde3102488e067",
          "url": "https://github.com/hkust-taco/mlscript/commit/5eea7e90bcfc0c8feb9740e8a6af0cfe37a10340"
        },
        "date": 1798260518283,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 718,
            "range": "702.03 .. 748.84",
            "unit": "MB",
            "extra": "sha256:60d07835e20d9ab7124c27d3a6a3654b7fed5100ad9a297663017ba0aefdf42b 30528d53979163b13cb66792e87b41f766874be6:725.84"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2098.33,
            "range": "2093.74 .. 2106.72",
            "unit": "MB",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac 30528d53979163b13cb66792e87b41f766874be6:2101.76 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2092.17,
            "range": "2090.53 .. 2093.79",
            "unit": "MB",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac 30528d53979163b13cb66792e87b41f766874be6:2093.72 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1687.87,
            "range": "1681.66 .. 1694.08",
            "unit": "MB",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac 30528d53979163b13cb66792e87b41f766874be6:1718.75"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 95.92,
            "range": "95.9 .. 95.93",
            "unit": "MB",
            "extra": "sha256:1fa330315dfa99a6f42fb9f36e98cf690676fb81c5d82688882341bb2e0bcbcb 30528d53979163b13cb66792e87b41f766874be6:95.81 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1095,
            "range": "1050.5 .. 1154.75",
            "unit": "MB",
            "extra": "sha256:490bbf24cea38fb8a2249b0256302a704b5fdeea3258c3d9fcddc9fb39d84409 30528d53979163b13cb66792e87b41f766874be6:1082.55"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 264.39,
            "range": "264.39 .. 264.39",
            "unit": "MB",
            "extra": "sha256:c3f22a031e45b31f5321678e9632fe4a03f9da706fb8ced8100455bfb2a0cb28 30528d53979163b13cb66792e87b41f766874be6:264.38 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.38,
            "range": "251.56 .. 253.09",
            "unit": "MB",
            "extra": "sha256:cc5de7878a7038c8693dd73c80bb86c2dc157cac87af7ff11a42aed83c539d9f 30528d53979163b13cb66792e87b41f766874be6:252.55"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 685.66,
            "range": "655.53 .. 717.47",
            "unit": "MB",
            "extra": "sha256:91505be33e269d41c64ebb507f2e8bb44a77b66bc522268666ee3bb34bc090a0 30528d53979163b13cb66792e87b41f766874be6:680.88"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1942.26,
            "range": "1929.24 .. 1954.77",
            "unit": "MB",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 30528d53979163b13cb66792e87b41f766874be6:1945.73 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1933.85,
            "range": "1925.3 .. 1942.37",
            "unit": "MB",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 30528d53979163b13cb66792e87b41f766874be6:1937.95 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1619.78,
            "range": "1572.47 .. 1667.09",
            "unit": "MB",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 30528d53979163b13cb66792e87b41f766874be6:1561.11"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 103.61,
            "range": "103.56 .. 103.66",
            "unit": "MB",
            "extra": "sha256:be93f9615bf8cbb1318e5ea32c29803189828fbdf90b61af149c33bf3c5f7f5a 30528d53979163b13cb66792e87b41f766874be6:103.77 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1070.95,
            "range": "1070.84 .. 1133.69",
            "unit": "MB",
            "extra": "sha256:8bbee3bd27a0af0131581fb33d7f3581f2563519e5bd38d38fa109f9532c4b28 30528d53979163b13cb66792e87b41f766874be6:1082.33"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 281.37,
            "range": "281.37 .. 281.37",
            "unit": "MB",
            "extra": "sha256:85782a2b0e96cf855fb26d01d1792a854625f9a3dd3fa677048cab3c95f9369e 30528d53979163b13cb66792e87b41f766874be6:281.37 heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 312.64,
            "range": "312.16 .. 312.84",
            "unit": "MB",
            "extra": "sha256:0c4cae1461d01cb82c7357e7b9dba457ca0dad872de8c3f7f7e3695ed5dca8ca 30528d53979163b13cb66792e87b41f766874be6:312.55"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 28.92,
            "range": "28.91 .. 29.0",
            "unit": "MB",
            "extra": "sha256:82a9978ce33f892176fcfd16edc81ec91a9e351cefede38612edc6b0034939d5 30528d53979163b13cb66792e87b41f766874be6:28.96 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 454.19,
            "range": "449.17 .. 458.2",
            "unit": "MB",
            "extra": "sha256:82a9978ce33f892176fcfd16edc81ec91a9e351cefede38612edc6b0034939d5 30528d53979163b13cb66792e87b41f766874be6:444.88"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 108.02,
            "range": "108.01 .. 108.05",
            "unit": "MB",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 30528d53979163b13cb66792e87b41f766874be6:108.03 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 87.51,
            "range": "87.51 .. 87.54",
            "unit": "MB",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 30528d53979163b13cb66792e87b41f766874be6:87.53 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 393.66,
            "range": "391.98 .. 394.94",
            "unit": "MB",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 30528d53979163b13cb66792e87b41f766874be6:393.66 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 445.28,
            "range": "443.41 .. 445.98",
            "unit": "MB",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 30528d53979163b13cb66792e87b41f766874be6:444.59"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 709.51,
            "range": "708.89 .. 710.12",
            "unit": "MB",
            "extra": "sha256:03dd00d49e617056bf337d76e9237b84eb69f6d4a7aa846a866c498a6b2836ce 30528d53979163b13cb66792e87b41f766874be6:712.0 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 238.22,
            "range": "237.79 .. 238.66",
            "unit": "MB",
            "extra": "sha256:fd871c89339498f9ebcb9da95c2353e8e971391942952716de7a4094c6f5a17a 30528d53979163b13cb66792e87b41f766874be6:238.29 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 225.2,
            "range": "224.8 .. 225.61",
            "unit": "MB",
            "extra": "sha256:83f7a8fe6bb112032f237bb7aa0533be62336e285807c34de40ee1b9114077b8 30528d53979163b13cb66792e87b41f766874be6:225.11 bytes allocated after 40 warm-up compilations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75f57f3c22388d864aee4db8aa321835e14e19e8",
          "message": "Build MLscript test packages with transitive vendoring (#682)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-26T18:14:28+08:00",
          "tree_id": "09ed5d09883adb013381e2669268a3cdfc768c5a",
          "url": "https://github.com/hkust-taco/mlscript/commit/75f57f3c22388d864aee4db8aa321835e14e19e8"
        },
        "date": 1798282011741,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / compile / JVM cold peak RSS",
            "value": 695.39,
            "range": "669.05 .. 709.25",
            "unit": "MB",
            "extra": "sha256:60d07835e20d9ab7124c27d3a6a3654b7fed5100ad9a297663017ba0aefdf42b"
          },
          {
            "name": "parsing / compile / JVM allocated",
            "value": 2102.08,
            "range": "2093.4 .. 2111.9",
            "unit": "MB",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM allocated (40 warm-ups)",
            "value": 2094.28,
            "range": "2090.04 .. 2098.54",
            "unit": "MB",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "parsing / compile / JVM warm peak RSS",
            "value": 1778.77,
            "range": "1674.19 .. 1883.34",
            "unit": "MB",
            "extra": "sha256:f174766247bec942cc4be364940d2e13cff95cdc10ad11fcf02cef97221a44ac"
          },
          {
            "name": "parsing / compile / JVM retained heap",
            "value": 95.89,
            "range": "95.84 .. 95.93",
            "unit": "MB",
            "extra": "sha256:1fa330315dfa99a6f42fb9f36e98cf690676fb81c5d82688882341bb2e0bcbcb heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / compile / JS peak RSS",
            "value": 1056.75,
            "range": "1048.44 .. 1066.62",
            "unit": "MB",
            "extra": "sha256:490bbf24cea38fb8a2249b0256302a704b5fdeea3258c3d9fcddc9fb39d84409"
          },
          {
            "name": "parsing / compile / JS retained heap",
            "value": 264.38,
            "range": "264.36 .. 264.39",
            "unit": "MB",
            "extra": "sha256:c3f22a031e45b31f5321678e9632fe4a03f9da706fb8ced8100455bfb2a0cb28 heap held by a compilation's context, after GC"
          },
          {
            "name": "parsing / run / peak RSS",
            "value": 252.67,
            "range": "251.84 .. 253.09",
            "unit": "MB",
            "extra": "sha256:cc5de7878a7038c8693dd73c80bb86c2dc157cac87af7ff11a42aed83c539d9f"
          },
          {
            "name": "nofib / compile / JVM cold peak RSS",
            "value": 714.48,
            "range": "670.67 .. 718.69",
            "unit": "MB",
            "extra": "sha256:91505be33e269d41c64ebb507f2e8bb44a77b66bc522268666ee3bb34bc090a0"
          },
          {
            "name": "nofib / compile / JVM allocated",
            "value": 1942.61,
            "range": "1940.03 .. 1950.75",
            "unit": "MB",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 bytes allocated after 3 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM allocated (40 warm-ups)",
            "value": 1937.66,
            "range": "1937.01 .. 1938.31",
            "unit": "MB",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428 bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "nofib / compile / JVM warm peak RSS",
            "value": 1579.39,
            "range": "1562.19 .. 1596.59",
            "unit": "MB",
            "extra": "sha256:6e129937fa93da76b3ce4f8139e342f90b1da8cdb12e8b74f16a214e11e7c428"
          },
          {
            "name": "nofib / compile / JVM retained heap",
            "value": 103.77,
            "range": "103.6 .. 103.95",
            "unit": "MB",
            "extra": "sha256:be93f9615bf8cbb1318e5ea32c29803189828fbdf90b61af149c33bf3c5f7f5a heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / compile / JS peak RSS",
            "value": 1079.05,
            "range": "1074.94 .. 1083.58",
            "unit": "MB",
            "extra": "sha256:8bbee3bd27a0af0131581fb33d7f3581f2563519e5bd38d38fa109f9532c4b28"
          },
          {
            "name": "nofib / compile / JS retained heap",
            "value": 281.35,
            "range": "281.34 .. 281.37",
            "unit": "MB",
            "extra": "sha256:85782a2b0e96cf855fb26d01d1792a854625f9a3dd3fa677048cab3c95f9369e heap held by a compilation's context, after GC"
          },
          {
            "name": "nofib / run / peak RSS",
            "value": 312.34,
            "range": "217.97 .. 313.12",
            "unit": "MB",
            "extra": "sha256:0c4cae1461d01cb82c7357e7b9dba457ca0dad872de8c3f7f7e3695ed5dca8ca"
          },
          {
            "name": "worksheet / JVM retained heap",
            "value": 29,
            "range": "28.99 .. 29.01",
            "unit": "MB",
            "extra": "sha256:82a9978ce33f892176fcfd16edc81ec91a9e351cefede38612edc6b0034939d5 heap after GC, minus the heap before loading"
          },
          {
            "name": "worksheet / JVM peak RSS",
            "value": 451.59,
            "range": "438.42 .. 459.98",
            "unit": "MB",
            "extra": "sha256:82a9978ce33f892176fcfd16edc81ec91a9e351cefede38612edc6b0034939d5"
          },
          {
            "name": "worksheet / JS retained heap",
            "value": 108.02,
            "range": "108.01 .. 108.03",
            "unit": "MB",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 compiler code and session, heap after GC"
          },
          {
            "name": "worksheet / JS session heap",
            "value": 87.51,
            "range": "87.5 .. 87.53",
            "unit": "MB",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 session only, excluding the compiler's code"
          },
          {
            "name": "worksheet / JS retained RSS",
            "value": 393.52,
            "range": "381.92 .. 394.7",
            "unit": "MB",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032 RSS increase over an empty Node.js process"
          },
          {
            "name": "worksheet / JS peak RSS",
            "value": 446.06,
            "range": "445.47 .. 447.05",
            "unit": "MB",
            "extra": "sha256:8647ae04d02db6745cea388e00e6635c010f9a74cca15693d21f9f7eba455032"
          },
          {
            "name": "finger-tree-stress / compile / JVM allocated (40 warm-ups)",
            "value": 710.11,
            "range": "709.76 .. 710.39",
            "unit": "MB",
            "extra": "sha256:03dd00d49e617056bf337d76e9237b84eb69f6d4a7aa846a866c498a6b2836ce bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "typical / strings / compile / JVM allocated (40 warm-ups)",
            "value": 238.55,
            "range": "237.86 .. 239.27",
            "unit": "MB",
            "extra": "sha256:fd871c89339498f9ebcb9da95c2353e8e971391942952716de7a4094c6f5a17a bytes allocated after 40 warm-up compilations"
          },
          {
            "name": "stress / strings / compile / JVM allocated (40 warm-ups)",
            "value": 225.83,
            "range": "225.7 .. 226.04",
            "unit": "MB",
            "extra": "sha256:83f7a8fe6bb112032f237bb7aa0533be62336e285807c34de40ee1b9114077b8 bytes allocated after 40 warm-up compilations"
          }
        ]
      }
    ],
    "Size": [
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e1f3567b6e497c1c6db9598286ccc985112d037",
          "message": "Track JS output size and compare perf metrics on matching inputs (#730)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T09:37:11+08:00",
          "tree_id": "bd9f62c9863a9f8f22dfce5e77a51ada43cc253d",
          "url": "https://github.com/hkust-taco/mlscript/commit/6e1f3567b6e497c1c6db9598286ccc985112d037"
        },
        "date": 1797818872607,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 626716,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68 8bc80ae9810b534022854ebf7a19d1d78ad48337:626716"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b 8bc80ae9810b534022854ebf7a19d1d78ad48337:526929"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea 8bc80ae9810b534022854ebf7a19d1d78ad48337:54507"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 121409,
            "unit": "B",
            "extra": "sha256:c9ae1aaeb359fbd9c4a0c2083714be1baac79db7c117bbbfb9ace6f83c2f446e 8bc80ae9810b534022854ebf7a19d1d78ad48337:121409"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 225309,
            "unit": "B",
            "extra": "sha256:e7e4c8c3c89a00a0ab4e5f8e323735d93671855c49db85c315b3edba9f84c1d9 8bc80ae9810b534022854ebf7a19d1d78ad48337:225309"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93ba7bf6ae8a88c47ade8dffe400d74634742de9",
          "message": "Compile named patterns by default and reduce matcher allocations (#729)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-21T12:51:01+08:00",
          "tree_id": "d94201c58a2d3bb89eedaba5c5a589f3ec9eb52d",
          "url": "https://github.com/hkust-taco/mlscript/commit/93ba7bf6ae8a88c47ade8dffe400d74634742de9"
        },
        "date": 1797829874416,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 625878,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 38028,
            "unit": "B",
            "extra": "sha256:8ff2dfa73d1fdd4fcb4694561103ab350f0b779da333673972c01de04e254007 6e1f3567b6e497c1c6db9598286ccc985112d037:38028"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 187698,
            "unit": "B",
            "extra": "sha256:f47ac0ce1f60f84434930cebb2ee214ee9d92bdf9a08400afa5b48f8ac86a77f"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 358050,
            "unit": "B",
            "extra": "sha256:e499ad59d211b1c07bd7a28622becd958b275418f57d909db08a65ad4ae342f1 6e1f3567b6e497c1c6db9598286ccc985112d037:519735"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "705aafde88b8ea7135de2c1473d43f77c35bc893",
          "message": "Type compiled matcher results, test pattern benchmarks and use >> for chains (#731)\n\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-21T14:49:06+08:00",
          "tree_id": "7d095f5f7a772bc78fe02f2a19d6d369579df660",
          "url": "https://github.com/hkust-taco/mlscript/commit/705aafde88b8ea7135de2c1473d43f77c35bc893"
        },
        "date": 1797837315488,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 625878,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 38343,
            "unit": "B",
            "extra": "sha256:ef94e67f098998e7dffec54ff3e4f128a5684da312a4e23f9b9b74f2d6f01b0f 93ba7bf6ae8a88c47ade8dffe400d74634742de9:38343"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 187989,
            "unit": "B",
            "extra": "sha256:1fcfaf32a4f3fa3705493a57e74f354d7a0563b46429a144dee018afb61a3424 93ba7bf6ae8a88c47ade8dffe400d74634742de9:187989"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 357941,
            "unit": "B",
            "extra": "sha256:f3d55cf2360b9f93fb3429c082bf809d7b43f3ba830f397b7b29f0f4f3b1fdc2 93ba7bf6ae8a88c47ade8dffe400d74634742de9:358145"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "distinct": true,
          "id": "3c4982f42c036e1fe766ad8fb933876370e78b45",
          "message": "Keep arguments live through reassigned function fields\n\nField writes bypass the initializer flow. Treat reads as opaque unless the member kind guarantees immutable storage, including for lifted captures omitted from the class field lists. Use the same immutability check for positional constructor reads and stable paths.\n\nExercise tuple arguments passed through both a reassigned captured function and a mutable constructor field.",
          "timestamp": "2026-12-21T14:58:35+08:00",
          "tree_id": "db6142fa9cdc5ec8eb2f066cd2f3a8d7ae33e774",
          "url": "https://github.com/hkust-taco/mlscript/commit/3c4982f42c036e1fe766ad8fb933876370e78b45"
        },
        "date": 1797840256353,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 625878,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 38343,
            "unit": "B",
            "extra": "sha256:ef94e67f098998e7dffec54ff3e4f128a5684da312a4e23f9b9b74f2d6f01b0f"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 187989,
            "unit": "B",
            "extra": "sha256:1fcfaf32a4f3fa3705493a57e74f354d7a0563b46429a144dee018afb61a3424"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 357941,
            "unit": "B",
            "extra": "sha256:f3d55cf2360b9f93fb3429c082bf809d7b43f3ba830f397b7b29f0f4f3b1fdc2"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 241456,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46 705aafde88b8ea7135de2c1473d43f77c35bc893:241456"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 71846,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d 705aafde88b8ea7135de2c1473d43f77c35bc893:71846"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46ff9a550dc51712c954eecb950a4b2ff3b92681",
          "message": "Reduce allocation in resolver shape delivery and replay (#735)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-21T16:54:22+08:00",
          "tree_id": "d2f91f93a5564e4c2d0b1e9eaa2f9b20a180c60e",
          "url": "https://github.com/hkust-taco/mlscript/commit/46ff9a550dc51712c954eecb950a4b2ff3b92681"
        },
        "date": 1797844326461,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 625878,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 38343,
            "unit": "B",
            "extra": "sha256:ef94e67f098998e7dffec54ff3e4f128a5684da312a4e23f9b9b74f2d6f01b0f"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 187989,
            "unit": "B",
            "extra": "sha256:1fcfaf32a4f3fa3705493a57e74f354d7a0563b46429a144dee018afb61a3424"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 357941,
            "unit": "B",
            "extra": "sha256:f3d55cf2360b9f93fb3429c082bf809d7b43f3ba830f397b7b29f0f4f3b1fdc2"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 241456,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 71846,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "a4b6d015483448acf7b1c7e267f5729e086b572a",
          "message": "Queue performance runs for successive hkmc2 pushes",
          "timestamp": "2026-12-21T17:01:03+08:00",
          "tree_id": "16e6bb17e84721d3d283f80ada28c1d1dbf01caa",
          "url": "https://github.com/hkust-taco/mlscript/commit/a4b6d015483448acf7b1c7e267f5729e086b572a"
        },
        "date": 1797846294990,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 625878,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 38343,
            "unit": "B",
            "extra": "sha256:ef94e67f098998e7dffec54ff3e4f128a5684da312a4e23f9b9b74f2d6f01b0f"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 187989,
            "unit": "B",
            "extra": "sha256:1fcfaf32a4f3fa3705493a57e74f354d7a0563b46429a144dee018afb61a3424"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 357941,
            "unit": "B",
            "extra": "sha256:f3d55cf2360b9f93fb3429c082bf809d7b43f3ba830f397b7b29f0f4f3b1fdc2"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 241456,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 71846,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81ec8e24cb6c883fe92870e0305d464b28e3287b",
          "message": "Benchmark nested pattern bindings on balanced invoices in performance CI (#736)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-21T18:01:28+08:00",
          "tree_id": "d3ee894d84f5935307a028e06c97a301819a0cef",
          "url": "https://github.com/hkust-taco/mlscript/commit/81ec8e24cb6c883fe92870e0305d464b28e3287b"
        },
        "date": 1797848541044,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 625878,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:6806913f6d78348539254ade0ae1b322c03bc6f21e75a72a7e80987656b050c7 a4b6d015483448acf7b1c7e267f5729e086b572a:41493"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 194766,
            "unit": "B",
            "extra": "sha256:19e73106585e4a46ef24b35dadb56bd0cdf2bd9329f1e215c06d60b67930cef8 a4b6d015483448acf7b1c7e267f5729e086b572a:194766"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 370064,
            "unit": "B",
            "extra": "sha256:01fca67ce1c54fc6409fe7ef51dfd35f5e01a6c82185570837adf73466e53c65 a4b6d015483448acf7b1c7e267f5729e086b572a:370064"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 241456,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 71846,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd4c652d96bdda4b2f7c04cd5119d71614b33db8",
          "message": "Preserve root-first rewrites and add checked @refocus for fixed-point patterns (#733)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-22T01:24:43+08:00",
          "tree_id": "f702e1aede4dd8550deecaa18b5ec79a4af1cd47",
          "url": "https://github.com/hkust-taco/mlscript/commit/fd4c652d96bdda4b2f7c04cd5119d71614b33db8"
        },
        "date": 1797876222189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 625878,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0 81ec8e24cb6c883fe92870e0305d464b28e3287b:41493"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 187866,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c 81ec8e24cb6c883fe92870e0305d464b28e3287b:187866"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 360723,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 241456,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 71846,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1e3510303ed78efc0d31b4b3d2c8af5cf584789",
          "message": "Reduce binding copies and boxed predicate results in compiled matchers (#737)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-22T02:22:53+08:00",
          "tree_id": "c17053b8f91ef9e79bac671db075a599aa67e2a5",
          "url": "https://github.com/hkust-taco/mlscript/commit/f1e3510303ed78efc0d31b4b3d2c8af5cf584789"
        },
        "date": 1797879890032,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 626453,
            "unit": "B",
            "extra": "sha256:13a11b9709bf7bd77662c9d72ff10f09aca992b4b0f03f9a6790f2afcd7f1c68"
          },
          {
            "name": "nofib / JS output size",
            "value": 526929,
            "unit": "B",
            "extra": "sha256:261489cff28fa6d1db673e1fc5a433c2acfddfaa8dc7e746038e545e97855a1b"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:70344d71488f6c642d165e05970c889758a8ef811b3169276d4101e461b7ccea"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 185673,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 354197,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 239510,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 70698,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2239547+chengluyu@users.noreply.github.com",
            "name": "Luyu Cheng",
            "username": "chengluyu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a14a3aa888cd474f26c712d18e7dc283f538bfe",
          "message": "Optimized compilation of string patterns (#540)\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>\nCo-authored-by: Lionel Parreaux <lionel.parreaux@gmail.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-22T18:50:58+08:00",
          "tree_id": "4d015d42257a22410906c70a6538e032eb86ef21",
          "url": "https://github.com/hkust-taco/mlscript/commit/5a14a3aa888cd474f26c712d18e7dc283f538bfe"
        },
        "date": 1797938976611,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9 f1e3510303ed78efc0d31b4b3d2c8af5cf584789:663749"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec f1e3510303ed78efc0d31b4b3d2c8af5cf584789:565354"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d f1e3510303ed78efc0d31b4b3d2c8af5cf584789:54507"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 184997,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 353521,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e37003cb8129f9907ffab6b21f7edb115f3e20c",
          "message": "Generalize refocusing and let compiled patterns call ordinary matchers (#739)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-23T10:06:12+08:00",
          "tree_id": "6fafd16f8b644163f157a2a8da2b15d8ff2fe2be",
          "url": "https://github.com/hkust-taco/mlscript/commit/4e37003cb8129f9907ffab6b21f7edb115f3e20c"
        },
        "date": 1797992709066,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 184997,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 353521,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9527e6cfd46a2e46ce4fb941c06173df0bf0e6c",
          "message": "Fix compiled patterns that read values from enclosing classes, objects and functions (#744)\n\nCo-authored-by: Claude <noreply@anthropic.com>\nCo-authored-by: Codex <codex@openai.com>",
          "timestamp": "2026-12-23T19:01:31+08:00",
          "tree_id": "89f40762c324a8f1d8278a17628687082532d4ab",
          "url": "https://github.com/hkust-taco/mlscript/commit/f9527e6cfd46a2e46ce4fb941c06173df0bf0e6c"
        },
        "date": 1798024815475,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 184997,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 338388,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a342140e264b89884d191972a1771e9e6cb6859",
          "message": "Separate reusable resolver graphs from temporary compilation state (#718)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-23T22:14:48+08:00",
          "tree_id": "3ea14d8adcb748a07c712babfd33e7e4a6196fa9",
          "url": "https://github.com/hkust-taco/mlscript/commit/9a342140e264b89884d191972a1771e9e6cb6859"
        },
        "date": 1798036652262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 184997,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 338388,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "4ab60ce3f40de00ead7ae74de5af7b8bbfc48b0b",
          "message": "Reject noOpt: false without changing the active optimizer",
          "timestamp": "2026-12-23T23:54:48+08:00",
          "tree_id": "220e8cb9ce6d89f46f852cd9db2dd409d56ae4ba",
          "url": "https://github.com/hkust-taco/mlscript/commit/4ab60ce3f40de00ead7ae74de5af7b8bbfc48b0b"
        },
        "date": 1798042980373,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 184997,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 338388,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66778187683dcdbfc483717f001fef6b28f2daa3",
          "message": "Prototype bounded return for refocusing stack parsers (#740)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T00:12:08+08:00",
          "tree_id": "634d6309bf840dbcf9b9ba303e9c1135a9a178a3",
          "url": "https://github.com/hkust-taco/mlscript/commit/66778187683dcdbfc483717f001fef6b28f2daa3"
        },
        "date": 1798129852013,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 184997,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 338540,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0c31f55317e366cafbc5f63f989da25c0e5a13c",
          "message": "Diagnose assignments to receiver references and unsupported staged mutable construction (#668)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T00:50:46+08:00",
          "tree_id": "9d8f035497b2d3d4b4c721ff5082936a8f3e6355",
          "url": "https://github.com/hkust-taco/mlscript/commit/e0c31f55317e366cafbc5f63f989da25c0e5a13c"
        },
        "date": 1798132646685,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 41493,
            "unit": "B",
            "extra": "sha256:beb7038de092dca59d68be5774be68b220edf55c1c812ce275334e8aa5b3e0b0"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 184997,
            "unit": "B",
            "extra": "sha256:d9dbd4c8001eab7c632c7b73092b93b45a2e71f5d118885032dd79746510a46c"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 338540,
            "unit": "B",
            "extra": "sha256:74e388f79e477aa69f02bf14ebf4b119535e96191b5240b72ed9da7fdc768ce8"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97486a4a952fbcf908d3519c185bc67a1742ffe4",
          "message": "Benchmark refocused NIER and precedence-aware shift-reduce parsing in perf CI (#741)\n\nCo-authored-by: Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-25T01:01:36+08:00",
          "tree_id": "6b3423b4ec2386050315c7c6f033925cd9470b84",
          "url": "https://github.com/hkust-taco/mlscript/commit/97486a4a952fbcf908d3519c185bc67a1742ffe4"
        },
        "date": 1798138796238,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 57989,
            "unit": "B",
            "extra": "sha256:d5414f833494dcdf79a2298da40cda7f6a6cf69576f7f9938cda8758699b7980 e0c31f55317e366cafbc5f63f989da25c0e5a13c:57989"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 291012,
            "unit": "B",
            "extra": "sha256:1b799bb72781acb387ddfe128424c42e780eb0ab1d4014a3180fb7bf0ff32154 e0c31f55317e366cafbc5f63f989da25c0e5a13c:291012"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 574752,
            "unit": "B",
            "extra": "sha256:97315ab8a46db674a73be5dd4dcd3045eefce686330c5971f3f7802c1422d673 e0c31f55317e366cafbc5f63f989da25c0e5a13c:574752"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30528d53979163b13cb66792e87b41f766874be6",
          "message": "Expand standard JavaScript declarations in the base Prelude (#675)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>",
          "timestamp": "2026-12-25T01:03:51+08:00",
          "tree_id": "a6df62e49162b6ed961d952499b2f96c6fe03cd9",
          "url": "https://github.com/hkust-taco/mlscript/commit/30528d53979163b13cb66792e87b41f766874be6"
        },
        "date": 1798142130161,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565354,
            "unit": "B",
            "extra": "sha256:08e547ccd818142e31a67886d3c8aa7fd044a7ab484e74d5e52bdf3fb507a7ec"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 57989,
            "unit": "B",
            "extra": "sha256:d5414f833494dcdf79a2298da40cda7f6a6cf69576f7f9938cda8758699b7980"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 291012,
            "unit": "B",
            "extra": "sha256:1b799bb72781acb387ddfe128424c42e780eb0ab1d4014a3180fb7bf0ff32154"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 574752,
            "unit": "B",
            "extra": "sha256:97315ab8a46db674a73be5dd4dcd3045eefce686330c5971f3f7802c1422d673"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "committer": {
            "email": "codex@openai.com",
            "name": "Codex",
            "username": "codex"
          },
          "distinct": true,
          "id": "5eea7e90bcfc0c8feb9740e8a6af0cfe37a10340",
          "message": "Verify complete CI reports against samples, input fingerprints and output modules",
          "timestamp": "2026-12-26T11:58:26+08:00",
          "tree_id": "9a6f5682e4a242341020ddacd1cde3102488e067",
          "url": "https://github.com/hkust-taco/mlscript/commit/5eea7e90bcfc0c8feb9740e8a6af0cfe37a10340"
        },
        "date": 1798260520732,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565654,
            "unit": "B",
            "extra": "sha256:12078f5c4d77550e7994f5f601cd14e89e33e5251c758aa3c750da64100191a5 30528d53979163b13cb66792e87b41f766874be6:565654"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 57989,
            "unit": "B",
            "extra": "sha256:d5414f833494dcdf79a2298da40cda7f6a6cf69576f7f9938cda8758699b7980"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 291012,
            "unit": "B",
            "extra": "sha256:1b799bb72781acb387ddfe128424c42e780eb0ab1d4014a3180fb7bf0ff32154"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 574752,
            "unit": "B",
            "extra": "sha256:97315ab8a46db674a73be5dd4dcd3045eefce686330c5971f3f7802c1422d673"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "lionel.parreaux@gmail.com",
            "name": "Lionel Parreaux",
            "username": "LPTK"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75f57f3c22388d864aee4db8aa321835e14e19e8",
          "message": "Build MLscript test packages with transitive vendoring (#682)\n\nCo-authored-by: OpenAI Codex <codex@openai.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-26T18:14:28+08:00",
          "tree_id": "09ed5d09883adb013381e2669268a3cdfc768c5a",
          "url": "https://github.com/hkust-taco/mlscript/commit/75f57f3c22388d864aee4db8aa321835e14e19e8"
        },
        "date": 1798282013882,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "parsing / JS output size",
            "value": 667961,
            "unit": "B",
            "extra": "sha256:4b46f290708b49ea05bfe090ff1e57c65b004b14cb6c48ca97d4775ec196f2e9"
          },
          {
            "name": "nofib / JS output size",
            "value": 565654,
            "unit": "B",
            "extra": "sha256:12078f5c4d77550e7994f5f601cd14e89e33e5251c758aa3c750da64100191a5"
          },
          {
            "name": "finger-tree-stress / JS output size",
            "value": 54507,
            "unit": "B",
            "extra": "sha256:f72818f86ccd0141997a5940e8de2febd22584a61e5a56edd724e45785e9c27d"
          },
          {
            "name": "recursive / patterns / JS output size",
            "value": 57989,
            "unit": "B",
            "extra": "sha256:d5414f833494dcdf79a2298da40cda7f6a6cf69576f7f9938cda8758699b7980"
          },
          {
            "name": "ordinary / patterns / JS output size",
            "value": 291012,
            "unit": "B",
            "extra": "sha256:1b799bb72781acb387ddfe128424c42e780eb0ab1d4014a3180fb7bf0ff32154"
          },
          {
            "name": "compiled / patterns / JS output size",
            "value": 574752,
            "unit": "B",
            "extra": "sha256:97315ab8a46db674a73be5dd4dcd3045eefce686330c5971f3f7802c1422d673"
          },
          {
            "name": "typical / strings / JS output size",
            "value": 51467,
            "unit": "B",
            "extra": "sha256:4aa4cb3a9292da78db2a3407e144e19d3aaabb86cdae0e834364dc283283ba46"
          },
          {
            "name": "stress / strings / JS output size",
            "value": 32766,
            "unit": "B",
            "extra": "sha256:0207f798bafa88a7ce5e91784f1f7c5319d24cd10b41f9d435262f85a26ecb8d"
          }
        ]
      }
    ]
  }
}
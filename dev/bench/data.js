window.BENCHMARK_DATA = {
  "lastUpdate": 1796954004513,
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
      }
    ]
  }
}
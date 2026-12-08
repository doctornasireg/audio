#!/usr/bin/env python3
"""Bump the service worker cache name of both apps before every push.

Run this from the repo root as the last step before committing:
    python3 scripts/bump_sw.py            # bumps both apps
    python3 scripts/bump_sw.py icu        # only ICU for Study
    python3 scripts/bump_sw.py tutor      # only the kids' tutor app

A new cache name is what makes an installed app replace its own files in place:
the browser sees a changed service worker, installs it, pre-caches the new
shell, claims the page, and drops the old cache. Never ship a change without it.
"""
import re, sys

TARGETS = {
    'icu':   ('icu/sw.js',  r"const CACHE = 'icu-v(\d+)';",          "const CACHE = 'icu-v%d';"),
    'tutor': ('app/sw.js',  r"const CACHE = 'tutor-v(\d+)';",        "const CACHE = 'tutor-v%d';"),
}

def bump(key):
    path, pat, fmt = TARGETS[key]
    s = open(path, encoding='utf-8').read()
    m = re.search(pat, s)
    if not m:
        sys.exit('no cache version found in ' + path)
    old = int(m.group(1)); new = old + 1
    s = s.replace(m.group(0), fmt % new)
    open(path, 'w', encoding='utf-8').write(s)
    print('%s: %s v%d -> v%d' % (key, path, old, new))

if __name__ == '__main__':
    want = sys.argv[1:] or ['icu', 'tutor']
    for k in want:
        if k not in TARGETS:
            sys.exit('unknown target %r (use icu or tutor)' % k)
        bump(k)

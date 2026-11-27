#!/usr/bin/env python3
"""Fast audio self-test for the render pipeline.

Two failure modes cost a full 13-minute render before they were caught:
  * the stem renderer scheduled every cue for every audio chunk, so a long
    video's mix slowed to a crawl (and the CI step timed out);
  * a cue exactly at a chunk boundary was scheduled at a negative time and
    Web Audio threw (RangeError: setValueAtTime ... negative).

This renders two seconds of music and of sfx at the start and across a
120-second chunk boundary. A regression shows up in seconds, not hours.
"""
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)
import kit  # noqa: E402


def run(project='examples/pastor'):
    P = kit.Project(project)
    T = P.timing()
    dur = float(T['duration'])
    html = os.path.join(P.work, 'selftest.html')
    kit.build_html(P, False, html)
    edge = 120.0 if dur > 124 else max(2.0, dur - 2.0)

    async def go(pg):
        rows = []
        for which in ('music', 'sfx'):
            for a in (0.0, edge):
                b = min(a + 2.0, dur)
                if b - a < .5:
                    continue
                t0 = time.time()
                n = await pg.evaluate(
                    '(async()=>{const f=await renderStemRange("%s",%f,%f);return f.length})()'
                    % (which, a, b))
                rows.append((which, a, b, int(n), time.time() - t0))
        return rows

    kit.say('Audio self-test: %s (%.0f s of audio per stem, 2 s samples)' % (project, dur))
    rows = kit.with_page(html, go)
    ok = True
    for which, a, b, n, dt in rows:
        want = int(round((b - a) * 48000))
        if n != want:
            kit.say('  FAIL  %-5s %6.1f-%6.1fs  got %d samples, expected %d' % (which, a, b, n, want))
            ok = False
        elif dt > 8:
            kit.say('  FAIL  %-5s %6.1f-%6.1fs  took %.1fs for 2 s of audio'
                    ' (chunk scheduling regressed?)' % (which, a, b, dt))
            ok = False
        else:
            kit.say('  ok    %-5s %6.1f-%6.1fs  %d samples in %.1f s' % (which, a, b, n, dt))
    kit.say('Audio self-test: %s' % ('OK' if ok else 'FAILED'))
    return 0 if ok else 1


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    project = argv[0] if argv else 'examples/pastor'
    return run(project)


if __name__ == '__main__':
    sys.exit(main())

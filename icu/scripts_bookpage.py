#!/usr/bin/env python3
"""Book page -> (chunk file, PDF page). Part 1: pages 1-281. Part 2: pages 1-271 (printed 283-556)."""
import sys
CHUNKS = [
 (1,'c01-244429c1.pdf',1,35),(1,'c02-206056cc.pdf',36,70),(1,'c03-a25c0337.pdf',71,105),(1,'c04-142866a4.pdf',106,140),
 (1,'c05-57a34387.pdf',141,175),(1,'c06-494c2958.pdf',176,210),(1,'c07-23ab00da.pdf',211,245),(1,'c08-8300f423.pdf',246,281),
 (2,'c09-ffc24168.pdf',1,35),(2,'c10-c64cedd4.pdf',36,70),(2,'c11-fbaaa398.pdf',71,105),(2,'c12-c6e45c7b.pdf',106,140),
 (2,'c13-238096ac.pdf',141,173),(2,'c14-0b08f10c.pdf',174,206),(2,'c15-61a23216.pdf',207,238),(2,'c16-47b6fcc4.pdf',239,271),
]
def locate(part, page):
    for p,f,a,b in CHUNKS:
        if p==part and a<=page<=b:
            return f, page-a+1
    raise SystemExit('page out of range')
if __name__=='__main__':
    print(locate(int(sys.argv[1]),int(sys.argv[2])))

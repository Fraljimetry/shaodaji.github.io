"""Current touch and auto-Move regression (adapted from archived Cut15): synthetic PointerEvents + wheel, single-finger commitment and keyboard modal.
Browser engine event dispatch is real; physical multitouch and deployed origin NOT tested.
"""
from browser_cut15 import center, count, pointer, test

if __name__=='__main__':test()

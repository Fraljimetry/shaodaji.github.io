"""Compile the maintained semantic tikz-cd export with actual pdfLaTeX.
The general geometry TikZ / PGF export is retired (see the six-format contract).
Missing compiler dependencies are explicitly blocked, never counted as PASS.
"""
from pathlib import Path
import shutil, subprocess, sys, tempfile


def compile_tex(fragment, packages):
 with tempfile.TemporaryDirectory() as directory:
  root=Path(directory)
  text='\\documentclass{article}\n'+''.join('\\usepackage{'+name+'}\n' for name in packages)+'\\pagestyle{empty}\n\\begin{document}\n'+fragment+'\n\\end{document}\n'
  (root/'test.tex').write_text(text)
  out=subprocess.run(['pdflatex','-halt-on-error','-interaction=nonstopmode','test.tex'],cwd=root,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,timeout=35)
  assert out.returncode==0,out.stdout[-2200:]
  assert (root/'test.pdf').is_file() and (root/'test.pdf').stat().st_size>1000
  return (root/'test.pdf').stat().st_size



def run():
 if not shutil.which('pdflatex'):
  print('LATEX_UNVERIFIED: pdflatex absent, compilation not executed')
  return 2
 if not shutil.which('kpsewhich') or subprocess.run(['kpsewhich','tikz-cd.sty'],capture_output=True).returncode!=0:
  print('LATEX_UNVERIFIED: tikz-cd package absent, compilation not executed')
  return 2
 script=Path(__file__).resolve().with_name('browser_round187_tikzcd_export.py')
 return subprocess.run([sys.executable,str(script),'--compile']).returncode

if __name__=='__main__':sys.exit(run())

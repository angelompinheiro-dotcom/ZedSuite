"""Optional offline inspection adapter. Requires separately installed OpenRemap (MIT).
Upstream: https://github.com/v-arapidis/openremap-core
No firmware writing or checksum correction.
"""
import argparse
import pathlib
import subprocess
import shutil
import sys

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("file", type=pathlib.Path)
    parser.add_argument("--health", action="store_true")
    args = parser.parse_args()
    if not args.file.is_file():
        parser.error("Input file does not exist")
    executable = shutil.which("openremap")
    if not executable:
        parser.error("Install OpenRemap separately: pip install openremap")
    return subprocess.run([executable, "health" if args.health else "identify", str(args.file.resolve())], shell=False, timeout=180).returncode

if __name__ == "__main__":
    sys.exit(main())

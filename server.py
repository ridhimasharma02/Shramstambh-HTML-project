"""Local web server for the Shram Stambh website.

How to run (in this folder):
    python3 server.py
Then open http://localhost:8000 in a browser. Press Ctrl+C to stop.

Why not "python3 -m http.server"?
Python's built-in server ignores "Range" requests. Safari needs them to play
audio and video at all, and every browser needs them to skip forward in a
video. This small server is the same as the built-in one, plus Range support.
"""
import os
import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class RangeHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".m4a": "audio/mp4",
        ".mp4": "video/mp4",
        ".vtt": "text/vtt",
        ".svg": "image/svg+xml",
    }

    def send_head(self):
        self._remaining = None
        range_header = self.headers.get("Range")
        path = self.translate_path(self.path)
        if not range_header or not os.path.isfile(path):
            return super().send_head()

        match = re.fullmatch(r"bytes=(\d*)-(\d*)", range_header.strip())
        if not match:
            return super().send_head()

        size = os.path.getsize(path)
        first, last = match.groups()
        if first == "":                      # "bytes=-500" means the last 500 bytes
            start, end = max(size - int(last or 0), 0), size - 1
        else:
            start = int(first)
            end = min(int(last), size - 1) if last else size - 1

        if start >= size or start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.end_headers()
            return None

        f = open(path, "rb")
        f.seek(start)
        self.send_response(206)              # 206 = Partial Content
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        self._remaining = end - start + 1
        return f

    def copyfile(self, source, outputfile):
        if self._remaining is None:
            return super().copyfile(source, outputfile)
        while self._remaining > 0:
            chunk = source.read(min(64 * 1024, self._remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            self._remaining -= len(chunk)

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, format, *args):
        pass                                 # keep the terminal quiet


class QuietServer(ThreadingHTTPServer):
    def handle_error(self, request, client_address):
        # Browsers often cancel audio/video downloads half-way; that is normal.
        if isinstance(sys.exc_info()[1], (BrokenPipeError, ConnectionResetError)):
            return
        super().handle_error(request, client_address)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    folder = os.path.dirname(os.path.abspath(__file__))
    handler = partial(RangeHandler, directory=folder)
    with QuietServer(("", port), handler) as httpd:
        print(f"Shram Stambh is running at http://localhost:{port}  (press Ctrl+C to stop)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")

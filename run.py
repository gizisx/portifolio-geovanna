import http.server, socketserver, webbrowser, threading

PORT=8000

def open_browser():
    webbrowser.open(f"http://127.0.0.1:{PORT}/")

threading.Timer(1.0,open_browser).start()
Handler=http.server.SimpleHTTPRequestHandler
with socketserver.TCPServer(("",PORT),Handler) as httpd:
    print(f"✅ Portfólio rodando em http://127.0.0.1:{PORT}/")
    httpd.serve_forever()
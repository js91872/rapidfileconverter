"""Check shared conversion admission and recovery through Nginx."""
import http.client, socket, time, json
HOST="127.0.0.1"
PORT=3172
def request(method,path,body=None):
    c=http.client.HTTPConnection(HOST,PORT,timeout=10)
    try:
        c.request(method,path,body=body,headers={"Content-Type":"application/octet-stream"})
        r=c.getresponse()
        return r.status,r.getheaders(),r.read()
    finally:c.close()
# Hold one incomplete upload, without invoking a conversion engine.
with socket.create_connection((HOST,PORT),timeout=10) as hold:
    hold.sendall(b"POST /api/cad/step-to-stl HTTP/1.1\r\nHost: localhost\r\nContent-Length: 10000\r\nContent-Type: application/octet-stream\r\n\r\nx")
    time.sleep(1)
    for path in ("/api/cad/step-to-stl","/api/corel/cdr-to-pdf","/api/files/eml-to-pdf","/api/color/test"):
        status,headers,data=request("POST",path,b"x")
        assert status==429,(path,status,data)
        assert dict((k.lower(),v) for k,v in headers).get("retry-after")=="10"
        assert json.loads(data)["error"]
    assert request("GET","/")[0]==200
    assert request("GET","/api/cad/status")[0]==200
# The slot must be released after disconnect.
for _ in range(20):
    status,_,_=request("POST","/api/cad/step-to-stl",b"")
    if status!=429:break
    time.sleep(.25)
else:raise AssertionError("Conversion slot not released")
assert status in (400,411,413,422),status
print("PASS: global overload rejection, homepage availability and slot recovery")

import requests
import json

print("Testing wandbox...")
try:
    r = requests.post("https://wandbox.org/api/compile.json", json={
        "compiler": "gcc-13.2.0-c",
        "code": "#include <iostream>\nint main(){std::cout<<\"hello\";return 0;}"
    }, timeout=10)
    print("Wandbox:", r.status_code, r.text)
except Exception as e:
    print(e)

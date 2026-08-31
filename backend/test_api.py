import requests
import json

print("Testing paiza.io...")
try:
    r1 = requests.post("http://api.paiza.io/runners/create", data={
        "source_code": "#include <iostream>\nint main(){std::cout<<\"hello\";return 0;}",
        "language": "cpp",
        "api_key": "guest"
    })
    print("Paiza create:", r1.status_code, r1.text)
except Exception as e:
    print(e)

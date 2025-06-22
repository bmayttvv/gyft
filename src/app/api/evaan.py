import requests
topic = "rust"

response = requests.post('https://gyft-ai-ten.vercel.app/gc', json={'prompt': topic}, timeout=30).json()
print(response)
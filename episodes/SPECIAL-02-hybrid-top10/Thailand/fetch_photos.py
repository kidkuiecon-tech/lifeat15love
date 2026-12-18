from pathlib import Path
import json, hashlib, subprocess
root = Path(__file__).resolve().parent
hashes = {"1.png":"503b978151ea5f3c512b89752de5fad658cac08b798aaf214003d6e755814693","2.png":"9480044d3d4268f87e45a5c95dd0a6697a5b41f61c1ffd084d62c92c651fd0d1","9.jpg":"a640badf5632767a2a4bfc6dcde37f8e0688159638cdd605fba2e0bebd0077a9","7.jpg":"3fcdc5e0359767570cebea1386789312c26c4ed3b61aac5bb7d7693c5805f378","8.jpg":"ae91287c0c6d76e127ed575f02ac8ccf0bffe081a95c4441b260a7dc428ac538","3.jpg":"6f5397552a56cea5feb9a74ed2bc68841c598fa82d8380428f18c14df121e6b5","10.jpg":"5934ee3f2505ad528cc4908657e0511928836d38ea1fd58dd2170f7d5249e398","4.png":"9164ce240a30da24151131d6d64e58d007e780f2d408dc28102857b6860aaeb7","5.jpg":"08ac16a97bd8e1b908c37cb942112dc2731fad70044559d65340ac56dc7c9bbb","6.png":"59c65901ca529219f22887474befdb19ee3f00b5fdfcd564c3fe049fdc12d37b"}
(root/'photos').mkdir(exist_ok=True)
for pair in json.loads((root/'products.json').read_text(encoding='utf8')):
    for item in pair['products']:
        dest = root/'photos'/Path(item['file']).name
        data = dest.read_bytes() if dest.exists() else subprocess.check_output(['curl','-fsSL','--proto','=https','--retry','1','--max-time','35',item['url']])
        if hashlib.sha256(data).hexdigest() != hashes[dest.name]:
            raise ValueError('Check changed image: '+item['shop'])
        if not dest.exists(): dest.write_bytes(data)
print('Verified 10 pairings')

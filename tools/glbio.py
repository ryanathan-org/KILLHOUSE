import json,struct,io
import numpy as np
from PIL import Image
CT={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'}; W={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
class Glb:
    def __init__(s,path):
        b=open(path,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; s.j=json.loads(b[20:20+n]); s.bin=b[28+n:]
    def acc(s,i):
        a=s.j['accessors'][i]; v=s.j['bufferViews'][a['bufferView']]; d=np.dtype(CT[a['componentType']]); w=W[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0) or d.itemsize*w
        r=np.ndarray((a['count'],w),d,s.bin,o,(st,d.itemsize)); r=r.astype('f8' if d.kind=='f' or a.get('normalized') else 'i8')
        if a.get('normalized'): r=r/np.iinfo(d).max
        return r
    def img(s,tex):
        t=s.j['textures'][tex]; src=t.get('source',t.get('extensions',{}).get('EXT_texture_webp',{}).get('source')); v=s.j['bufferViews'][s.j['images'][src]['bufferView']]; o=v.get('byteOffset',0)
        return Image.open(io.BytesIO(s.bin[o:o+v['byteLength']]))
    def parts(s):
        out=[]
        def m(n):
            if 'matrix' in n: return np.array(n['matrix'],float).reshape(4,4).T
            M=np.eye(4); x,y,z,w=n.get('rotation',[0,0,0,1]); R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
            M[:3,:3]=R@np.diag(n.get('scale',[1,1,1])); M[:3,3]=n.get('translation',[0,0,0]); return M
        def walk(i,P,names):
            n=s.j['nodes'][i]; M=P@m(n); nm=names+[n.get('name','')]
            if 'mesh' in n:
                for p in s.j['meshes'][n['mesh']]['primitives']:
                    v=s.acc(p['attributes']['POSITION']); v=(M[:3,:3]@v.T).T+M[:3,3]; q=np.linalg.inv(M[:3,:3]).T; nn=(q@s.acc(p['attributes']['NORMAL']).T).T; nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9)
                    uv=s.acc(p['attributes']['TEXCOORD_0']) if 'TEXCOORD_0' in p['attributes'] else np.zeros((len(v),2)); ix=(s.acc(p['indices'])[:,0] if 'indices' in p else np.arange(len(v))).reshape(-1,3)
                    if np.linalg.det(M[:3,:3])<0: ix=ix[:,::-1]
                    out.append(dict(name=nm[-1] or nm[-2],path=nm,v=v,n=nn,uv=uv,ix=ix,mat=p.get('material')))
            for c in n.get('children',[]): walk(c,M,nm)
        for r in s.j['scenes'][s.j.get('scene',0)]['nodes']: walk(r,np.eye(4),[])
        return out

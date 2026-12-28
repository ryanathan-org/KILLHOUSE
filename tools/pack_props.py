"""Real-size props in one GLB sharing one texture sheet.  python -I pack.py <N> <out.glb>"""
import sys,os,glob,json,struct,io; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from glbio import *
N,OUT=sys.argv[1:3]
def path(k):
    for d in ('sfthin','sfraw2','sfraw'):
        g=glob.glob(f'{N}/{d}/{k}*.glb')
        if g: return g[0]
    raise KeyError(k)
# name: file, item in the pack (None = all), size along (w,h,d) in metres after turning, 0 = in proportion, turn, tile size
P={
'bookcase':('antique_wooden_bookcase',None,(0,2.1,0),0,1024),'wardrobe':('antique_wooden_wardrobe',None,(0,1.95,0),0,512),
'bed':('bed_and',None,(2.02,0,0),0,512),'bulkhead':('bulkhead',None,(.26,0,0),0,256),'boxes':('cardboard_box',None,(1.15,0,0),0,512),
'cctv':('cctv',None,(0,0,.36),0,256),'skip':('dumpster',0,(1.95,0,0),0,512),'skip2':('dumpster',1,(1.95,0,0),0,512),
'panel':('electrical',None,(0,1.5,0),0,256),'car':('fairheaven',None,(4.95,0,0),0,512),'files':('file_cab',None,(0,1.15,0),-90,512),
'extinguisher':('fire_ext',None,(0,.52,0),0,256),'fridge':('fridge',None,(0,1.72,0),0,512),'bags':('garbage',None,(0,.72,0),90,256),
'stove':('gas_stove',None,(0,.92,0),0,512),'table':('large_dining',None,(1.9,.76,.92),0,512),
'cabinet':('metal_cabinet',None,(0,1.8,0),0,512),'bicycle':('low-poly',None,(0,0,1.7),0,256),'officechair':('office_chair',None,(0,.98,0),0,512),
'barrels':('oil_barrel',None,(0,.9,0),0,512),'bath':('old_bathtube',None,(1.65,0,0),90,512),'boiler':('old_industrial_boiler',None,(0,2.7,0),0,512),
'pipe':('old_industrial_pipe',2,(2.2,0,0),0,512),'pipebend':('old_industrial_pipe',4,(1.25,0,0),0,512),
'counter':('old_kitchen_cab',None,(0,.9,.62),90,512),'desk':('old_metal_table',None,(1.6,0,0),90,512),'rubbish':('old_paper',None,(1.5,0,0),0,512),
'radiator':('old_radiator',None,(0,.62,0),0,512),'closet':('old_shelves',0,(0,1.95,0),0,512),'sideboard':('old_shelves',1,(1.2,0,0),0,512),
'tvstand':('old_shelves',2,(1.5,0,0),0,512),'drawers':('old_shelves',4,(1.1,0,0),0,512),'dresser':('old_shelves',5,(0,1.9,0),0,512),'shelves':('old_shelves',7,(0,1.9,0),0,512),
'armchair':('old_sofas',0,(.92,0,0),0,1024),'sofa':('old_sofas',1,(2.15,0,0),0,1024),'loveseat':('old_sofas',2,(1.55,0,0),0,1024),
'armchair2':('old_sofas',5,(.92,0,0),0,1024),'sofa2':('old_sofas',6,(2.15,0,0),0,1024),
'tv':('old_television',None,(0,.5,0),0,512),'chair':('old_wooden_chair',None,(0,.93,0),0,512),
'plant':('optimized',4,(0,1.1,0),0,512),'flowers':('optimized',8,(.55,0,0),0,512),'carpet':('persian',None,(0,0,2.7),0,1024),
'pictures':('pictures',None,(.95,0,0),0,256),'generator':('power_gen',None,(2.0,0,0),0,512),'computer':('retro_crt',None,(.62,0,0),0,256),
'basin':('sink',None,(0,.95,0),0,256),'sink':('kitchen_sink',None,(0,0,.62),0,256),'streetlamp':('street_lamp',None,(0,4.6,0),0,256),'toilet':('toilet',None,(0,.8,0),-90,512),
'washer':('washing',None,(0,1.0,0),90,512),'crate':('wooden_crate',1,(.58,0,0),0,256),'window':('wooden_double',None,(1.2,1.35,0),0,512),
'pallet':('wooden_pallet',None,(1.1,0,0),0,256),'barrier':('lowpoly_concrete',0,(1.9,0,0),0,256),
}
DOORS={'frame':0,'leaf':1,'frame2':2,'leaf2':3}
CUT=('optimized','low-poly','old_paper','persian')
def items(parts):
    """Loose pieces that overlap from above belong together."""
    G=[]
    for pi,p in enumerate(parts):
        v,ix=p['v'],p['ix']; ext=np.ptp(np.vstack([q['v'] for q in parts]),axis=0).max(); key=np.round(v/(ext*1e-4)).astype('i8'); _,w=np.unique(key,axis=0,return_inverse=True); w=w.ravel(); root=np.arange(w.max()+1)
        e=np.vstack([w[ix][:,[0,1]],w[ix][:,[1,2]]]); 
        while True:
            a,b=root[e[:,0]],root[e[:,1]]; lo=np.minimum(a,b); r=root.copy(); np.minimum.at(r,a,lo); np.minimum.at(r,b,lo); r=r[r]
            if (r==root).all(): break
            root=r
        lab=root[w[ix[:,0]]]
        for l in np.unique(lab):
            t=ix[lab==l]; q=v[t.ravel()]; G.append([[q[:,0].min(),q[:,0].max(),-q[:,2].max(),-q[:,2].min()],[(pi,t)]])
    done=[]
    while G:
        b,g=G.pop(); again=True
        while again:
            again=False
            for o in G[:]:
                c=o[0]
                if not(b[1]<c[0] or c[1]<b[0] or b[3]<c[2] or c[3]<b[2]): b=[min(b[0],c[0]),max(b[1],c[1]),min(b[2],c[2]),max(b[3],c[3])]; g=g+o[1]; G.remove(o); again=True
            for o in done[:]:
                c=o[0]
                if not(b[1]<c[0] or c[1]<b[0] or b[3]<c[2] or c[3]<b[2]): b=[min(b[0],c[0]),max(b[1],c[1]),min(b[2],c[2]),max(b[3],c[3])]; g=g+o[1]; done.remove(o); again=True
        done.append([b,g])
    done.sort(key=lambda g:(round(g[0][2],3),g[0][0])); return [g[1] for g in done]
tiles={}  # (file,mat) -> size, images
cache={}
def load(f):
    if f not in cache: g=Glb(f); cache[f]=(g,g.parts())
    return cache[f]
def sub(p,t): u,i=np.unique(t.ravel(),return_inverse=True); return dict(p,v=p['v'][u],n=p['n'][u],uv=p['uv'][u],ix=i.reshape(-1,3))
props={}
def add(name,f,parts,size,turn,tile,keep=None):
    a=np.radians(turn); R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); parts=[dict(p,v=p['v']@R.T,n=p['n']@R.T) for p in parts]
    V=np.vstack([p['v'] for p in parts]); lo,hi=V.min(0),V.max(0); 
    k=[s/(h-l) if s else 0 for s,h,l in zip(size,hi,lo)] if keep is None else [keep]*3; one=next(x for x in k if x); k=np.array([x or one for x in k]); o=np.array([(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2])
    big=max(sum(len(p['ix']) for p in parts),1)
    for p in parts:
        p['v']=(p['v']-o)*k; p['n']=p['n']/k; p['n']/=np.linalg.norm(p['n'],axis=1,keepdims=True); uv=p['uv']; t=uv[p['ix']]; sh=np.floor(t.mean(1)+1e-6)
        # Whole tiles off come back; what still sticks out is clamped.
        if (np.abs(sh)>0).any(): q=p['ix'].ravel(); p.update(v=p['v'][q],n=p['n'][q],uv=(t-sh[:,None]).reshape(-1,2),ix=np.arange(len(q)).reshape(-1,3))
        out=((p['uv']<-.03)|(p['uv']>1.03)).any(1).mean()
        if out>.02: print('  WRAPS',name,p['name'][:20],round(out,2),p['uv'].min(0).round(1),p['uv'].max(0).round(1))
        p['uv']=np.clip(p['uv'],0,1); key=(f,p['mat']); share=len(p['ix'])/big; m=load(f)[0].j['materials'][p['mat']]; tex=any('Texture' in x for x in list(m)+list(m.get('pbrMetallicRoughness',{}))+list(m.get('extensions',{}).get('KHR_materials_pbrSpecularGlossiness',{})))
        tiles[key]=max(tiles.get(key,0),(tile if share>.2 else 256 if share>.05 else 128) if tex else 16); p['key']=key
    props[name]=parts; V=np.vstack([p['v'] for p in parts]); print(f"{name:12} {np.ptp(V,axis=0).round(2)} tris {sum(len(p['ix']) for p in parts)}")
for n,(k,item,size,turn,tile) in P.items():
    f=path(k); g,parts=load(f)
    if k=='fairheaven': parts=[p for p in parts if not any(s in p['name'] for s in ('Interior','Steering','Bottom','inn','Badges','Suspension','Numberplate'))]
    if item is not None:
        it=items(parts)[item]; parts=[sub(parts[i],np.vstack([t for j,t in it if j==i])) for i in sorted({j for j,_ in it})]
    add(n,f,[dict(p) for p in parts],size,turn,tile)
f=path('interior_wood')
for n,i in DOORS.items(): add(n,f,[dict(load(f)[1][i])],(0,0,0),90,512,keep=2.16/5.3)
# --- one sheet: squares of powers of two, largest first, fill it without gaps
S=4096; order=sorted(tiles,key=lambda k:-tiles[k]); print('area',sum(v*v for v in tiles.values())/S/S,len(tiles))
free=[(0,0,S)]; at={}
for k in order:
    s=tiles[k]; free.sort(key=lambda q:q[2]); i=next(i for i,q in enumerate(free) if q[2]>=s); x,y,z=free.pop(i)
    while z>s: z//=2; free+=[(x+z,y,z),(x,y+z,z),(x+z,y+z,z)]
    at[k]=(x,y)
used=max(y+tiles[k] for k,(x,y) in at.items()); H=S if used>S*3//4 else S*3//4 if used>S//2 else S//2; print('used',used,'H',H)
C=np.zeros((H,S,4),'u1'); C[...,3]=255; Nm=np.full((H//2,S//2,3),(128,128,255),'u1'); O=np.full((H//4,S//4,3),(255,200,0),'u1'); 
def paint(A,img,x,y,s,pad):
    # The picture sits a little inside its tile and its edge runs on outward, so small mips stay clean.
    i=max(1,s-2*pad); im=np.asarray(img.resize((i,i),Image.LANCZOS)); im=np.pad(im,((pad,s-i-pad),(pad,s-i-pad),(0,0)),'edge'); A[y:y+s,x:x+s,:im.shape[2]]=im
box={}
for k in order:
    f,mi=k; g=load(f)[0]; m=g.j['materials'][mi]; pb=m.get('pbrMetallicRoughness',{}); sg=m.get('extensions',{}).get('KHR_materials_pbrSpecularGlossiness'); s=tiles[k]; x,y=at[k]; pad=max(2,s//64)
    base=(pb if sg is None else sg); t=base.get('baseColorTexture',base.get('diffuseTexture')); fac=np.array(base.get('baseColorFactor',base.get('diffuseFactor',[1,1,1,1])),float); srgb=np.append(np.clip(fac[:3],0,1)**(1/2.2),1)
    im=g.img(t['index']).convert('RGBA') if t else Image.new('RGBA',(8,8),(255,)*4); a=np.asarray(im).astype(float)*srgb
    if not any(c in f for c in CUT): a[...,3]=255
    paint(C,Image.fromarray(a.clip(0,255).astype('u1')),x,y,s,pad)
    if 'normalTexture' in m and s>=32: paint(Nm,g.img(m['normalTexture']['index']).convert('RGB'),x//2,y//2,s//2,max(1,pad//2))
    r,me=(pb.get('roughnessFactor',1),pb.get('metallicFactor',1)) if sg is None else (1-sg.get('glossinessFactor',1)*(.35 if 'specularGlossinessTexture' in sg else 1),0)
    t=pb.get('metallicRoughnessTexture'); q=np.asarray(g.img(t['index']).convert('RGB').resize((256,256))).astype(float) if t else np.full((8,8,3),255.); q=q*[0,r,me]; q[...,0]=255
    paint(O,Image.fromarray(q.clip(0,255).astype('u1')),x//4,y//4,max(1,s//4),0 if s<64 else 1)
    box[k]=((x+pad)/S,(y+pad)/H,(s-2*pad)/S,(s-2*pad)/H)
# --- write
J=dict(asset=dict(version='2.0',generator='killhouse pack'),scene=0,scenes=[dict(nodes=[])],nodes=[],meshes=[],accessors=[],bufferViews=[],buffers=[{}],extensionsUsed=['EXT_texture_webp','KHR_mesh_quantization'],extensionsRequired=['EXT_texture_webp','KHR_mesh_quantization'],
 materials=[dict(name='props',normalTexture=dict(index=1),pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),metallicRoughnessTexture=dict(index=2))),dict(name='leaves',alphaMode='MASK',alphaCutoff=.5,doubleSided=True,normalTexture=dict(index=1),pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),metallicRoughnessTexture=dict(index=2)))],
 samplers=[dict(magFilter=9729,minFilter=9987,wrapS=33071,wrapT=33071)],textures=[dict(sampler=0,extensions=dict(EXT_texture_webp=dict(source=i))) for i in range(3)],images=[])
B=bytearray()
def view(raw,**x):
    while len(B)%4: B.append(0)
    J['bufferViews'].append(dict(buffer=0,byteOffset=len(B),byteLength=len(raw),**x)); B.extend(raw); return len(J['bufferViews'])-1
def acc(a,ct,ty,**x): J['accessors'].append(dict(bufferView=view(a.tobytes(),**({'byteStride':x.pop('stride')} if 'stride' in x else {})),componentType=ct,count=len(a),type=ty,**x)); return len(J['accessors'])-1
for n,parts in props.items():
    V=[];NN=[];U=[];I=[];c=0
    for p in parts:
        x,y,w,h=box[p['key']]; V.append(p['v']);NN.append(p['n']);U.append(np.stack([x+p['uv'][:,0]*w,y+p['uv'][:,1]*h],1));I.append(p['ix']+c);c+=len(p['v'])
    V=np.vstack(V).astype('<f4'); I=np.vstack(I).astype('<u4'); n8=np.zeros((len(V),4),'i1'); n8[:,:3]=(np.vstack(NN)*127).round(); U=(np.vstack(U)*65535).round().astype('<u2')
    J['meshes'].append(dict(name=n,primitives=[dict(attributes=dict(POSITION=acc(V,5126,'VEC3',min=V.min(0).tolist(),max=V.max(0).tolist()),NORMAL=acc(n8,5120,'VEC3',normalized=True,stride=4),TEXCOORD_0=acc(U,5123,'VEC2',normalized=True)),indices=acc(I.ravel() if len(V)>65535 else I.ravel().astype('<u2'),5125 if len(V)>65535 else 5123,'SCALAR'),material=int(n in('plant','flowers','bicycle','rubbish','carpet')))]))
    J['nodes'].append(dict(name=n,mesh=len(J['meshes'])-1)); J['scenes'][0]['nodes'].append(len(J['nodes'])-1)
for A,q in ((C,82),(Nm,80),(O,75)):
    b=io.BytesIO(); Image.fromarray(A).save(b,'WEBP',quality=q,method=4); J['images'].append(dict(mimeType='image/webp',bufferView=view(b.getvalue()))); print('image',A.shape,len(b.getvalue())//1024,'KB')
Image.fromarray(C[...,:3]).resize((1600,1600*H//S)).save(N+'/atlas.jpg')
J['buffers'][0]['byteLength']=len(B)+(-len(B)%4); B+=b'\0'*(-len(B)%4); j=json.dumps(J,separators=(',',':')).encode(); j+=b' '*(-len(j)%4)
os.makedirs(os.path.dirname(OUT),exist_ok=True); open(OUT,'wb').write(struct.pack('<4sIIII',b'glTF',2,28+len(j)+len(B),len(j),0x4E4F534A)+j+struct.pack('<II',len(B),0x004E4942)+B); print(os.path.getsize(OUT)//1024,'KB')

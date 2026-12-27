(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const wl="180",iu=0,nc=1,su=2,ed=1,nd=2,Kn=3,ti=0,Ke=1,Ie=2,Qn=0,gs=1,ln=2,ic=3,sc=4,ru=5,Ui=100,au=101,ou=102,lu=103,cu=104,hu=200,du=201,uu=202,fu=203,Ao=204,Ro=205,pu=206,mu=207,gu=208,xu=209,_u=210,vu=211,Mu=212,yu=213,Su=214,Co=0,Po=1,Lo=2,Ss=3,Io=4,Do=5,Uo=6,No=7,El=0,bu=1,wu=2,Bn=0,Eu=1,Tu=2,Au=3,id=4,Ru=5,Cu=6,Pu=7,rc="attached",Lu="detached",sd=300,bs=301,ws=302,Fo=303,Bo=304,Sa=306,yn=1e3,pi=1001,pa=1002,je=1003,rd=1004,er=1005,ze=1006,aa=1007,Zn=1008,kn=1009,ad=1010,od=1011,ar=1012,Tl=1013,Bi=1014,cn=1015,ei=1016,Al=1017,Rl=1018,or=1020,ld=35902,cd=35899,hd=1021,dd=1022,vn=1023,lr=1026,cr=1027,Cl=1028,Pl=1029,ud=1030,Ll=1031,Il=1033,oa=33776,la=33777,ca=33778,ha=33779,ko=35840,Oo=35841,zo=35842,Ho=35843,Vo=36196,Go=37492,Wo=37496,Xo=37808,qo=37809,Yo=37810,Ko=37811,jo=37812,Zo=37813,$o=37814,Qo=37815,Jo=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,rl=36492,al=36494,ol=36495,ll=36283,cl=36284,hl=36285,dl=36286,hr=2300,dr=2301,Ra=2302,ac=2400,oc=2401,lc=2402,Iu=2500,Du=0,fd=1,ul=2,Uu=3200,Nu=3201,Dl=0,Fu=1,Tn="",we="srgb",$e="srgb-linear",ma="linear",ge="srgb",Wi=7680,cc=519,Bu=512,ku=513,Ou=514,pd=515,zu=516,Hu=517,Vu=518,Gu=519,fl=35044,fi=35048,hc="300 es",Fn=2e3,ga=2001;class Ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dc=1234567;const ir=Math.PI/180,Es=180/Math.PI;function Cn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[r&255]+He[r>>8&255]+He[r>>16&255]+He[r>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Qt(r,t,e){return Math.max(t,Math.min(e,r))}function Ul(r,t){return(r%t+t)%t}function Wu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Xu(r,t,e){return r!==t?(e-r)/(t-r):0}function sr(r,t,e){return(1-e)*r+e*t}function qu(r,t,e,n){return sr(r,t,1-Math.exp(-e*n))}function Yu(r,t=1){return t-Math.abs(Ul(r,t*2)-t)}function Ku(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function ju(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Zu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function $u(r,t){return r+Math.random()*(t-r)}function Qu(r){return r*(.5-Math.random())}function Ju(r){r!==void 0&&(dc=r);let t=dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tf(r){return r*ir}function ef(r){return r*Es}function nf(r){return(r&r-1)===0&&r!==0}function sf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function rf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function af(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),u=a((t-n)/2),f=s((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":r.set(o*h,c*d,c*u,o*l);break;case"YZY":r.set(c*u,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*u,o*h,o*l);break;case"XZX":r.set(o*h,c*m,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*m,o*l);break;case"ZYZ":r.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function fe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const zt={DEG2RAD:ir,RAD2DEG:Es,generateUUID:Cn,clamp:Qt,euclideanModulo:Ul,mapLinear:Wu,inverseLerp:Xu,lerp:sr,damp:qu,pingpong:Yu,smoothstep:Ku,smootherstep:ju,randInt:Zu,randFloat:$u,randFloatSpread:Qu,seededRandom:Ju,degToRad:tf,radToDeg:ef,isPowerOfTwo:nf,ceilPowerOfTwo:sf,floorPowerOfTwo:rf,setQuaternionFromProperEuler:af,normalize:fe,denormalize:An};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],f=s[a+1],m=s[a+2],x=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==m){let g=1-o;const p=c*u+l*f+h*m+d*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),A=Math.atan2(E,p*v);g=Math.sin(g*A)/E,o=Math.sin(o*A)/E}const _=o*v;if(c=c*g+u*_,l=l*g+f*_,h=h*g+m*_,d=d*g+x*_,g===1-o){const E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),u=c(n/2),f=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new w,uc=new ye;class Kt{constructor(t,e,n,i,s,a,o,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],y=i[4],_=i[7],E=i[2],A=i[5],R=i[8];return s[0]=a*x+o*v+c*E,s[3]=a*g+o*y+c*A,s[6]=a*p+o*_+c*R,s[1]=l*x+h*v+d*E,s[4]=l*g+h*y+d*A,s[7]=l*p+h*_+d*R,s[2]=u*x+f*v+m*E,s[5]=u*g+f*y+m*A,s[8]=u*p+f*_+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*s,f=l*s-a*c,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pa=new Kt;function md(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ur(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function of(){const r=ur("canvas");return r.style.display="block",r}const fc={};function fr(r){r in fc||(fc[r]=!0,console.warn(r))}function lf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const pc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cf(){const r={enabled:!0,workingColorSpace:$e,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ge&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Tn?ma:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[$e]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),r}const ee=cf();function Jn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Xi;class hf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=ur("canvas")),Xi.width=t.width,Xi.height=t.height;const i=Xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Jn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let df=0;class Nl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Cn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(La(i[a].image)):s.push(La(i[a]))}else s=La(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function La(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?hf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uf=0;const Ia=new w;class De extends Ps{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=pi,i=pi,s=ze,a=Zn,o=vn,c=kn,l=De.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Cn(),this.name="",this.source=new Nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ia).x}get height(){return this.source.getSize(Ia).y}get depth(){return this.source.getSize(Ia).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yn:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yn:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=sd;De.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,_=(f+1)/2,E=(p+1)/2,A=(h+u)/4,R=(d+x)/4,L=(m+g)/4;return y>_&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=R/n):_>E?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=A/i,s=L/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=R/s,i=L/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ff extends Ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new De(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Nl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends ff{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gd extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pf extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ye{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),Sr.subVectors(this.max,Bs),qi.subVectors(t.a,Bs),Yi.subVectors(t.b,Bs),Ki.subVectors(t.c,Bs),si.subVectors(Yi,qi),ri.subVectors(Ki,Yi),yi.subVectors(qi,Ki);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-yi.z,yi.y,si.z,0,-si.x,ri.z,0,-ri.x,yi.z,0,-yi.x,-si.y,si.x,0,-ri.y,ri.x,0,-yi.y,yi.x,0];return!Da(e,qi,Yi,Ki,Sr)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,qi,Yi,Ki,Sr))?!1:(br.crossVectors(si,ri),e=[br.x,br.y,br.z],Da(e,qi,Yi,Ki,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vn=[new w,new w,new w,new w,new w,new w,new w,new w],Sn=new w,yr=new Ye,qi=new w,Yi=new w,Ki=new w,si=new w,ri=new w,yi=new w,Bs=new w,Sr=new w,br=new w,Si=new w;function Da(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Si.fromArray(r,s);const o=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),c=t.dot(Si),l=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const mf=new Ye,ks=new w,Ua=new w;class Pn{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);const e=ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Ua)),this.expandByPoint(ks.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Gn=new w,Na=new w,wr=new w,ai=new w,Fa=new w,Er=new w,Ba=new w;class gr{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Na.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(Na);const s=t.distanceTo(e)*.5,a=-this.direction.dot(wr),o=ai.dot(this.direction),c=-ai.dot(wr),l=ai.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=s*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Na).addScaledVector(wr,u),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,s){Fa.subVectors(e,t),Er.subVectors(n,t),Ba.crossVectors(Fa,Er);let a=this.direction.dot(Ba),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,t);const c=o*this.direction.dot(Er.crossVectors(ai,Er));if(c<0)return null;const l=o*this.direction.dot(Fa.cross(ai));if(l<0||c+l>a)return null;const h=-o*ai.dot(Ba);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(t,e,n,i,s,a,o,c,l,h,d,u,f,m,x,g){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,d,u,f,m,x,g)}set(t,e,n,i,s,a,o,c,l,h,d,u,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ji.setFromMatrixColumn(t,0).length(),s=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,x=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){const u=a*c,f=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gf,t,xf)}lookAt(t,e,n){const i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),oi.crossVectors(n,sn),oi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),oi.crossVectors(n,sn)),oi.normalize(),Tr.crossVectors(sn,oi),i[0]=oi.x,i[4]=Tr.x,i[8]=sn.x,i[1]=oi.y,i[5]=Tr.y,i[9]=sn.y,i[2]=oi.z,i[6]=Tr.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],y=n[7],_=n[11],E=n[15],A=i[0],R=i[4],L=i[8],M=i[12],S=i[1],C=i[5],D=i[9],k=i[13],H=i[2],z=i[6],G=i[10],Y=i[14],O=i[3],tt=i[7],st=i[11],et=i[15];return s[0]=a*A+o*S+c*H+l*O,s[4]=a*R+o*C+c*z+l*tt,s[8]=a*L+o*D+c*G+l*st,s[12]=a*M+o*k+c*Y+l*et,s[1]=h*A+d*S+u*H+f*O,s[5]=h*R+d*C+u*z+f*tt,s[9]=h*L+d*D+u*G+f*st,s[13]=h*M+d*k+u*Y+f*et,s[2]=m*A+x*S+g*H+p*O,s[6]=m*R+x*C+g*z+p*tt,s[10]=m*L+x*D+g*G+p*st,s[14]=m*M+x*k+g*Y+p*et,s[3]=v*A+y*S+_*H+E*O,s[7]=v*R+y*C+_*z+E*tt,s[11]=v*L+y*D+_*G+E*st,s[15]=v*M+y*k+_*Y+E*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*c*d-i*l*d-s*o*u+n*l*u+i*o*f-n*c*f)+x*(+e*c*f-e*l*u+s*a*u-i*a*f+i*l*h-s*c*h)+g*(+e*l*d-e*o*f-s*a*d+n*a*f+s*o*h-n*l*h)+p*(-i*o*h-e*c*d+e*o*u+i*a*d-n*a*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=d*g*l-x*u*l+x*c*f-o*g*f-d*c*p+o*u*p,y=m*u*l-h*g*l-m*c*f+a*g*f+h*c*p-a*u*p,_=h*x*l-m*d*l+m*o*f-a*x*f-h*o*p+a*d*p,E=m*d*c-h*x*c-m*o*u+a*x*u+h*o*g-a*d*g,A=e*v+n*y+i*_+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=v*R,t[1]=(x*u*s-d*g*s-x*i*f+n*g*f+d*i*p-n*u*p)*R,t[2]=(o*g*s-x*c*s+x*i*l-n*g*l-o*i*p+n*c*p)*R,t[3]=(d*c*s-o*u*s-d*i*l+n*u*l+o*i*f-n*c*f)*R,t[4]=y*R,t[5]=(h*g*s-m*u*s+m*i*f-e*g*f-h*i*p+e*u*p)*R,t[6]=(m*c*s-a*g*s-m*i*l+e*g*l+a*i*p-e*c*p)*R,t[7]=(a*u*s-h*c*s+h*i*l-e*u*l-a*i*f+e*c*f)*R,t[8]=_*R,t[9]=(m*d*s-h*x*s-m*n*f+e*x*f+h*n*p-e*d*p)*R,t[10]=(a*x*s-m*o*s+m*n*l-e*x*l-a*n*p+e*o*p)*R,t[11]=(h*o*s-a*d*s-h*n*l+e*d*l+a*n*f-e*o*f)*R,t[12]=E*R,t[13]=(h*x*i-m*d*i+m*n*u-e*x*u-h*n*g+e*d*g)*R,t[14]=(m*o*i-a*x*i-m*n*c+e*x*c+a*n*g-e*o*g)*R,t[15]=(a*d*i-h*o*i+h*n*c-e*d*c-a*n*u+e*o*u)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,d=o+o,u=s*l,f=s*h,m=s*d,x=a*h,g=a*d,p=o*d,v=c*l,y=c*h,_=c*d,E=n.x,A=n.y,R=n.z;return i[0]=(1-(x+p))*E,i[1]=(f+_)*E,i[2]=(m-y)*E,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(u+p))*A,i[6]=(g+v)*A,i[7]=0,i[8]=(m+y)*R,i[9]=(g-v)*R,i[10]=(1-(u+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ji.set(i[0],i[1],i[2]).length();const a=ji.set(i[4],i[5],i[6]).length(),o=ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const l=1/s,h=1/a,d=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Fn,c=!1){const l=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let m,x;if(c)m=s/(a-s),x=a*s/(a-s);else if(o===Fn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===ga)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Fn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,x;if(c)m=1/(a-s),x=a/(a-s);else if(o===Fn)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===ga)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new w,bn=new qt,gf=new w(0,0,0),xf=new w(1,1,1),oi=new w,Tr=new w,sn=new w,gc=new qt,xc=new ye;class dn{constructor(t=0,e=0,n=0,i=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Fl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _f=0;const _c=new w,Zi=new ye,Wn=new qt,Ar=new w,Os=new w,vf=new w,Mf=new ye,vc=new w(1,0,0),Mc=new w(0,1,0),yc=new w(0,0,1),Sc={type:"added"},yf={type:"removed"},$i={type:"childadded",child:null},ka={type:"childremoved",child:null};class de extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new w,e=new dn,n=new ye,i=new w(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Kt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Os,Ar,this.up):Wn.lookAt(Ar,Os,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sc),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sc),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}de.DEFAULT_UP=new w(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new w,Xn=new w,Oa=new w,qn=new w,Qi=new w,Ji=new w,bc=new w,za=new w,Ha=new w,Va=new w,Ga=new oe,Wa=new oe,Xa=new oe;class _n{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){wn.subVectors(i,e),Xn.subVectors(n,e),Oa.subVectors(t,e);const a=wn.dot(wn),o=wn.dot(Xn),c=wn.dot(Oa),l=Xn.dot(Xn),h=Xn.dot(Oa),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return Ga.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ga.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ga,s.x),a.addScaledVector(Wa,s.y),a.addScaledVector(Xa,s.z),a}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Xn.subVectors(t,e),wn.cross(Xn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),wn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Qi.subVectors(i,n),Ji.subVectors(s,n),za.subVectors(t,n);const c=Qi.dot(za),l=Ji.dot(za);if(c<=0&&l<=0)return e.copy(n);Ha.subVectors(t,i);const h=Qi.dot(Ha),d=Ji.dot(Ha);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Qi,a);Va.subVectors(t,s);const f=Qi.dot(Va),m=Ji.dot(Va);if(m>=0&&f<=m)return e.copy(s);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ji,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return bc.subVectors(s,i),o=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(bc,o);const p=1/(g+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(Qi,a).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function qa(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Ul(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=qa(a,s,t+1/3),this.g=qa(a,s,t),this.b=qa(a,s,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=we){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ee.workingToColorSpace(Ve.copy(this),t),Math.round(Qt(Ve.r*255,0,255))*65536+Math.round(Qt(Ve.g*255,0,255))*256+Math.round(Qt(Ve.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,s=Ve.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=we){ee.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Rr);const n=sr(li.h,Rr.h,e),i=sr(li.s,Rr.s,e),s=sr(li.l,Rr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Mt;Mt.NAMES=xd;let Sf=0;class Mn extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=gs,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Ro,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Je extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new w,Cr=new ut;let bf=0;class re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fl&&(t.usage=this.usage),t}}class _d extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vd extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Se extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wf=0;const pn=new qt,Ya=new de,ts=new w,rn=new Ye,zs=new Ye,Fe=new w;class Ee extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?vd:_d)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ye);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(rn.min,zs.min),rn.expandByPoint(Fe),Fe.addVectors(rn.max,zs.max),rn.expandByPoint(Fe)):(rn.expandByPoint(zs.min),rn.expandByPoint(zs.max))}rn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Fe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fe.fromBufferAttribute(o,l),c&&(ts.fromBufferAttribute(t,l),Fe.add(ts)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new w,c[L]=new w;const l=new w,h=new w,d=new w,u=new ut,f=new ut,m=new ut,x=new w,g=new w;function p(L,M,S){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,S),u.fromBufferAttribute(s,L),f.fromBufferAttribute(s,M),m.fromBufferAttribute(s,S),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(C),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[L].add(x),o[M].add(x),o[S].add(x),c[L].add(g),c[M].add(g),c[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,M=v.length;L<M;++L){const S=v[L],C=S.start,D=S.count;for(let k=C,H=C+D;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new w,_=new w,E=new w,A=new w;function R(L){E.fromBufferAttribute(i,L),A.copy(E);const M=o[L];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(A,M);const C=_.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,M=v.length;L<M;++L){const S=v[L],C=S.start,D=S.count;for(let k=C,H=C+D;k<H;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new w,s=new w,a=new w,o=new w,c=new w,l=new w,h=new w,d=new w;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new re(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wc=new qt,bi=new gr,Pr=new Pn,Ec=new w,Lr=new w,Ir=new w,Dr=new w,Ka=new w,Ur=new w,Tc=new w,Nr=new w;class Q extends de{constructor(t=new Ee,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Ur.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],d=s[c];h!==0&&(Ka.fromBufferAttribute(d,t),a?Ur.addScaledVector(Ka,h):Ur.addScaledVector(Ka.sub(e),h))}e.add(Ur)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),bi.copy(t.ray).recast(t.near),!(Pr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Pr,Ec)===null||bi.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(wc.copy(s).invert(),bi.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,E=y;_<E;_+=3){const A=o.getX(_),R=o.getX(_+1),L=o.getX(_+2);i=Fr(this,p,t,n,l,h,d,A,R,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);i=Fr(this,a,t,n,l,h,d,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,E=y;_<E;_+=3){const A=_,R=_+1,L=_+2;i=Fr(this,p,t,n,l,h,d,A,R,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=g,y=g+1,_=g+2;i=Fr(this,a,t,n,l,h,d,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Ef(r,t,e,n,i,s,a,o){let c;if(t.side===Ke?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===ti,o),c===null)return null;Nr.copy(o),Nr.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Nr);return l<e.near||l>e.far?null:{distance:l,point:Nr.clone(),object:r}}function Fr(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,Lr),r.getVertexPosition(c,Ir),r.getVertexPosition(l,Dr);const h=Ef(r,t,e,n,Lr,Ir,Dr,Tc);if(h){const d=new w;_n.getBarycoord(Tc,Lr,Ir,Dr,d),i&&(h.uv=_n.getInterpolatedAttribute(i,o,c,l,d,new ut)),s&&(h.uv1=_n.getInterpolatedAttribute(s,o,c,l,d,new ut)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,c,l,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new w,materialIndex:0};_n.getNormal(Lr,Ir,Dr,u.normal),h.face=u,h.barycoord=d}return h}class Oe extends Ee{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(d,2));function m(x,g,p,v,y,_,E,A,R,L,M){const S=_/R,C=E/L,D=_/2,k=E/2,H=A/2,z=R+1,G=L+1;let Y=0,O=0;const tt=new w;for(let st=0;st<G;st++){const et=st*C-k;for(let bt=0;bt<z;bt++){const Z=bt*S-D;tt[x]=Z*v,tt[g]=et*y,tt[p]=H,l.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[p]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(bt/R),d.push(1-st/L),Y+=1}}for(let st=0;st<L;st++)for(let et=0;et<R;et++){const bt=u+et+z*st,Z=u+et+z*(st+1),it=u+(et+1)+z*(st+1),pt=u+(et+1)+z*st;c.push(bt,Z,pt),c.push(Z,it,pt),O+=6}o.addGroup(f,O,M),f+=O,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ts(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(r){const t={};for(let e=0;e<r.length;e++){const n=Ts(r[e]);for(const i in n)t[i]=n[i]}return t}function Tf(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Md(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const yd={clone:Ts,merge:Xe};var Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Sd extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new w,Ac=new ut,Rc=new ut;class qe extends Sd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Rc),e.subVectors(Rc,Ac)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ir*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,ns=1;class Cf extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qe(es,ns,t,e);i.layers=this.layers,this.add(i);const s=new qe(es,ns,t,e);s.layers=this.layers,this.add(s);const a=new qe(es,ns,t,e);a.layers=this.layers,this.add(a);const o=new qe(es,ns,t,e);o.layers=this.layers,this.add(o);const c=new qe(es,ns,t,e);c.layers=this.layers,this.add(c);const l=new qe(es,ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class bd extends De{constructor(t=[],e=bs,n,i,s,a,o,c,l,h){super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pf extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new bd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Oe(5,5,5),s=new Ze({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Qn});s.uniforms.tEquirect.value=e;const a=new Q(i,s),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=ze),new Cf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Xt extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lf={type:"move"};class ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new Bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wd extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ed{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new w;class pr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fi extends Mn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const Hs=new w,ss=new w,rs=new w,as=new ut,Vs=new ut,Td=new qt,Br=new w,Gs=new w,kr=new w,Cc=new ut,Za=new ut,Pc=new ut;class _s extends de{constructor(t=new Fi){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ed(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new pr(n,3,0,!1)),is.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Or(Br.set(-.5,-.5,0),rs,a,ss,i,s),Or(Gs.set(.5,-.5,0),rs,a,ss,i,s),Or(kr.set(.5,.5,0),rs,a,ss,i,s),Cc.set(0,0),Za.set(1,0),Pc.set(1,1);let o=t.ray.intersectTriangle(Br,Gs,kr,!1,Hs);if(o===null&&(Or(Gs.set(-.5,.5,0),rs,a,ss,i,s),Za.set(0,1),o=t.ray.intersectTriangle(Br,kr,Gs,!1,Hs),o===null))return;const c=t.ray.origin.distanceTo(Hs);c<t.near||c>t.far||e.push({distance:c,point:Hs.clone(),uv:_n.getInterpolation(Hs,Br,Gs,kr,Cc,Za,Pc,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Or(r,t,e,n,i,s){as.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Vs.x=s*as.x-i*as.y,Vs.y=i*as.x+s*as.y):Vs.copy(as),r.copy(t),r.x+=Vs.x,r.y+=Vs.y,r.applyMatrix4(Td)}const Lc=new w,Ic=new oe,Dc=new oe,If=new w,Uc=new qt,zr=new w,$a=new Pn,Nc=new qt,Qa=new gr;class Ad extends Q{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ye),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,zr),this.boundingBox.expandByPoint(zr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,zr),this.boundingSphere.expandByPoint(zr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),t.ray.intersectsSphere($a)!==!1&&(Nc.copy(i).invert(),Qa.copy(t.ray).applyMatrix4(Nc),!(this.boundingBox!==null&&Qa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Qa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new oe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Ic.fromBufferAttribute(i.attributes.skinIndex,t),Dc.fromBufferAttribute(i.attributes.skinWeight,t),Lc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=Dc.getComponent(s);if(a!==0){const o=Ic.getComponent(s);Uc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(If.copy(Lc).applyMatrix4(Uc),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class kl extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rd extends De{constructor(t=null,e=1,n=1,i,s,a,o,c,l=je,h=je,d,u){super(null,a,o,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fc=new qt,Df=new qt;class Ol{constructor(t=[],e=[]){this.uuid=Cn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:Df;Fc.multiplyMatrices(o,e[s]),Fc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ol(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Rd(e,t,t,vn,cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new kl),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class pl extends re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new qt,Bc=new qt,Hr=[],kc=new Ye,Uf=new qt,Ws=new Q,Xs=new Pn;class Cd extends Q{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Uf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),kc.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(kc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Xs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,os),Bc.multiplyMatrices(n,os),Ws.matrixWorld=Bc,Ws.raycast(t,Hr);for(let a=0,o=Hr.length;a<o;a++){const c=Hr[a];c.instanceId=s,c.object=this,e.push(c)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rd(new Float32Array(i*this.count),i,this.count,Cl,cn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ja=new w,Nf=new w,Ff=new Kt;class Li{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ja.subVectors(n,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ff.getNormalMatrix(t),i=this.coplanarPoint(Ja).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Pn,Bf=new ut(.5,.5),Vr=new w;class zl{constructor(t=new Li,e=new Li,n=new Li,i=new Li,s=new Li,a=new Li){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],v=s[12],y=s[13],_=s[14],E=s[15];if(i[0].setComponents(l-a,f-h,p-m,E-v).normalize(),i[1].setComponents(l+a,f+h,p+m,E+v).normalize(),i[2].setComponents(l+o,f+d,p+x,E+y).normalize(),i[3].setComponents(l-o,f-d,p-x,E-y).normalize(),n)i[4].setComponents(c,u,g,_).normalize(),i[5].setComponents(l-c,f-u,p-g,E-_).normalize();else if(i[4].setComponents(l-c,f-u,p-g,E-_).normalize(),e===Fn)i[5].setComponents(l+c,f+u,p+g,E+_).normalize();else if(e===ga)i[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);const e=Bf.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Vr.x=i.normal.x>0?t.max.x:t.min.x,Vr.y=i.normal.y>0?t.max.y:t.min.y,Vr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pd extends Mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xa=new w,_a=new w,Oc=new qt,qs=new gr,Gr=new Pn,to=new w,zc=new w;class Hl extends de{constructor(t=new Ee,e=new Pd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)xa.fromBufferAttribute(e,i-1),_a.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xa.distanceTo(_a);t.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=s,t.ray.intersectsSphere(Gr)===!1)return;Oc.copy(i).invert(),qs.copy(t.ray).applyMatrix4(Oc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){const p=h.getX(x),v=h.getX(x+1),y=Wr(this,t,qs,c,p,v,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=Wr(this,t,qs,c,x,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){const p=Wr(this,t,qs,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Wr(this,t,qs,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Wr(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(xa.fromBufferAttribute(o,i),_a.fromBufferAttribute(o,s),e.distanceSqToSegment(xa,_a,to,zc)>n)return;to.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(to);if(!(l<t.near||l>t.far))return{distance:l,point:zc.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Hc=new w,Vc=new w;class kf extends Hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Hc.fromBufferAttribute(e,i),Vc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Hc.distanceTo(Vc);t.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Of extends Hl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Vl extends Mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gc=new qt,ml=new gr,Xr=new Pn,qr=new w;class va extends de{constructor(t=new Ee,e=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=s,t.ray.intersectsSphere(Xr)===!1)return;Gc.copy(i).invert(),ml.copy(t.ray).applyMatrix4(Gc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,x=f;m<x;m++){const g=l.getX(m);qr.fromBufferAttribute(d,g),Wc(qr,g,c,i,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,x=f;m<x;m++)qr.fromBufferAttribute(d,m),Wc(qr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Wc(r,t,e,n,i,s,a){const o=ml.distanceSqToPoint(r);if(o<e){const c=new w;ml.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class tn extends De{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ld extends De{constructor(t,e,n=Bi,i,s,a,o=je,c=je,l,h=lr,d=1){if(h!==lr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Id extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ma extends Ee{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new w,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class he extends Ee{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=n/2;let p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2));function v(){const _=new w,E=new w;let A=0;const R=(e-t)/n;for(let L=0;L<=s;L++){const M=[],S=L/s,C=S*(e-t)+t;for(let D=0;D<=i;D++){const k=D/i,H=k*c+o,z=Math.sin(H),G=Math.cos(H);E.x=C*z,E.y=-S*n+g,E.z=C*G,d.push(E.x,E.y,E.z),_.set(z,R,G).normalize(),u.push(_.x,_.y,_.z),f.push(k,1-S),M.push(m++)}x.push(M)}for(let L=0;L<i;L++)for(let M=0;M<s;M++){const S=x[M][L],C=x[M+1][L],D=x[M+1][L+1],k=x[M][L+1];(t>0||M!==0)&&(h.push(S,C,k),A+=3),(e>0||M!==s-1)&&(h.push(C,D,k),A+=3)}l.addGroup(p,A,0),p+=A}function y(_){const E=m,A=new ut,R=new w;let L=0;const M=_===!0?t:e,S=_===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;const C=m;for(let D=0;D<=i;D++){const H=D/i*c+o,z=Math.cos(H),G=Math.sin(H);R.x=M*G,R.y=g*S,R.z=M*z,d.push(R.x,R.y,R.z),u.push(0,S,0),A.x=z*.5+.5,A.y=G*.5*S+.5,f.push(A.x,A.y),m++}for(let D=0;D<i;D++){const k=E+D,H=C+D;_===!0?h.push(H,H+1,k):h.push(H+1,H,k),L+=3}l.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gl extends Ee{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Qt(i,0,Math.PI*2);const s=[],a=[],o=[],c=[],l=[],h=1/e,d=new w,u=new ut,f=new w,m=new w,x=new w;let g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=e;v++){const y=n+v*h*i,_=Math.sin(y),E=Math.cos(y);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*_,d.y=t[A].y,d.z=t[A].x*E,a.push(d.x,d.y,d.z),u.x=v/e,u.y=A/(t.length-1),o.push(u.x,u.y);const R=c[3*A+0]*_,L=c[3*A+1],M=c[3*A+0]*E;l.push(R,L,M)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const _=y+v*t.length,E=_,A=_+t.length,R=_+t.length+1,L=_+1;s.push(E,A,L),s.push(R,L,A)}this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.points,t.segments,t.phiStart,t.phiLength)}}class Re extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const v=p*u-a;for(let y=0;y<l;y++){const _=y*d-s;m.push(_,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const y=v+l*p,_=v+l*(p+1),E=v+1+l*(p+1),A=v+1+l*p;f.push(y,_,A),f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wl extends Ee{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new w,u=new w,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const A=E/e;d.x=-t*Math.cos(i+A*s)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(i+A*s)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(A+_,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const y=h[p][v+1],_=h[p][v],E=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&f.push(y,_,A),(p!==n-1||c<Math.PI)&&f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class on extends Ee{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new w,d=new w,u=new w;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const x=m/i*s,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,v=(i+1)*f+m;a.push(x,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class At extends Mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zn extends At{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class zf extends Mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hf extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vf extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Yr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Gf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Wf(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Xc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let c=0;c!==t;++c)i[a++]=r[o+c]}return i}function Dd(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class xr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Xf extends xr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:s=t,o=2*e-n;break;case lc:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oc:a=t,c=2*n-e;break;case lc:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let E=0;E!==o;++E)s[E]=p*a[h+E]+v*a[l+E]+y*a[c+E]+_*a[d+E];return s}}class qf extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}}class Yf extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ln{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case dr:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Gf(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ra,s=t.length-1;let a=1;for(let o=1;o<s;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{const d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=dr;class Ls extends Ln{constructor(t,e,n){super(t,e,n)}}Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=hr;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Ud extends Ln{constructor(t,e,n,i){super(t,e,n,i)}}Ud.prototype.ValueTypeName="color";class As extends Ln{constructor(t,e,n,i){super(t,e,n,i)}}As.prototype.ValueTypeName="number";class Kf extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e);let l=t*o;for(let h=l+o;l!==h;l+=4)ye.slerpFlat(s,0,a,l-o,a,l,c);return s}}class Rs extends Ln{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Kf(this.times,this.values,this.getValueSize(),t)}}Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends Ln{constructor(t,e,n){super(t,e,n)}}Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=hr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Cs extends Ln{constructor(t,e,n,i){super(t,e,n,i)}}Cs.prototype.ValueTypeName="vector";class jf{constructor(t="",e=-1,n=[],i=Iu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push($f(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(Ln.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const h=Wf(c);c=Xc(c,1,h),l=Xc(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new As(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,x){if(f.length!==0){const g=[],p=[];Dd(f,g,p,m),g.length!==0&&x.push(new d(u,g,p))}},i=[],s=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)f[u[m].morphTargets[x]]=-1;for(const x in f){const g=[],p=[];for(let v=0;v!==u[m].morphTargets.length;++v){const y=u[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new As(".morphTargetInfluence["+x+"]",g,p))}c=f.length*a}else{const f=".bones["+e[d].name+"]";n(Cs,f+".position",u,"pos",i),n(Rs,f+".quaternion",u,"rot",i),n(Cs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function Zf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return As;case"vector":case"vector2":case"vector3":case"vector4":return Cs;case"color":return Ud;case"quaternion":return Rs;case"bool":case"boolean":return Ls;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function $f(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Zf(r.type);if(r.times===void 0){const e=[],n=[];Dd(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const $n={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Qf{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Jf=new Qf;class Ds{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yn={};class tp extends Error{constructor(t,e){super(t),this.response=e}}class Nd extends Ds{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=$n.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Yn[t]!==void 0){Yn[t].push({onLoad:e,onProgress:n,onError:i});return}Yn[t]=[],Yn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Yn[t],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let x=0;const g=new ReadableStream({start(p){v();function v(){d.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;const E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let A=0,R=h.length;A<R;A++){const L=h[A];L.onProgress&&L.onProgress(E)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new tp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{$n.add(`file:${t}`,l);const h=Yn[t];delete Yn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Yn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Yn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ls=new WeakMap;class ep extends Ds{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=$n.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let d=ls.get(a);d===void 0&&(d=[],ls.set(a,d)),d.push({onLoad:e,onError:i})}return a}const o=ur("img");function c(){h(),e&&e(this);const d=ls.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}ls.delete(this),s.manager.itemEnd(t)}function l(d){h(),i&&i(d),$n.remove(`image:${t}`);const u=ls.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}ls.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$n.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class np extends Ds{constructor(t){super(t)}load(t,e,n,i){const s=new De,a=new ep(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class ba extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ip extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const eo=new qt,qc=new w,Yc=new w;class Xl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(qc),Yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yc),e.updateMatrixWorld(),eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sp extends Xl{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Es*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Fd extends ba{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new sp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Kc=new qt,Ys=new w,no=new w;class rp extends Xl{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ys),no.copy(n.position),no.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(no),n.updateMatrixWorld(),i.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,n.coordinateSystem,n.reversedDepth)}}class xi extends ba{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class wa extends Sd{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ap extends Xl{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class op extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new ap}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const io=new WeakMap;class lp extends Ds{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=$n.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(l=>{if(io.has(a)===!0)i&&i(io.get(a)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(l),s.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return $n.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),io.set(c,l),$n.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});$n.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class cp extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class hp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const ql="\\[\\]\\.:\\/",dp=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",up="[^"+ql.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Yl),pp=/(WCOD+)?/.source.replace("WCOD",up),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),xp=new RegExp("^"+fp+pp+mp+gp+"$"),_p=["material","materials","bones","map"];class vp{constructor(t,e,n){const i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class pe{constructor(t,e,n){this.path=e,this.parsedPath=n||pe.parseTrackName(e),this.node=pe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new pe.Composite(t,e,n):new pe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(t){const e=xp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);_p.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=pe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pe.Composite=vp;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const jc=new qt;class Mp{constructor(t,e,n=0,i=1/0){this.ray=new gr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Fl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(t,e=!0,n=[]){return gl(t,this,n,e),n.sort(Zc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)gl(t[i],this,n,e);return n.sort(Zc),n}}function Zc(r,t){return r.distance-t.distance}function gl(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)gl(s[a],t,e,!0)}}function $c(r,t,e,n){const i=yp(n);switch(e){case hd:return r*t;case Cl:return r*t/i.components*i.byteLength;case Pl:return r*t/i.components*i.byteLength;case ud:return r*t*2/i.components*i.byteLength;case Ll:return r*t*2/i.components*i.byteLength;case dd:return r*t*3/i.components*i.byteLength;case vn:return r*t*4/i.components*i.byteLength;case Il:return r*t*4/i.components*i.byteLength;case oa:case la:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Oo:case Ho:return Math.max(r,16)*Math.max(t,8)/4;case ko:case zo:return Math.max(r,8)*Math.max(t,8)/2;case Vo:case Go:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Wo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case rl:case al:case ol:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ll:case cl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case hl:case dl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(r){switch(r){case kn:case ad:return{byteLength:1,components:1};case ar:case od:case ei:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Bi:case Tl:case cn:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);function Bd(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Sp(r){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(r.bindBuffer(l,o),d.length===0)r.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,m0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,y0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,S0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,I0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,om=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ym=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:bp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Ip,begin_vertex:Dp,beginnormal_vertex:Up,bsdfs:Np,iridescence_fragment:Fp,bumpmap_pars_fragment:Bp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Hp,color_fragment:Vp,color_pars_fragment:Gp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:jp,displacementmap_vertex:Zp,emissivemap_fragment:$p,emissivemap_pars_fragment:Qp,colorspace_fragment:Jp,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:o0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:d0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:M0,lights_physical_pars_fragment:y0,lights_fragment_begin:S0,lights_fragment_maps:b0,lights_fragment_end:w0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:I0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:U0,morphinstance_vertex:N0,morphcolor_vertex:F0,morphnormal_vertex:B0,morphtarget_pars_vertex:k0,morphtarget_vertex:O0,normal_fragment_begin:z0,normal_fragment_maps:H0,normal_pars_fragment:V0,normal_pars_vertex:G0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:j0,opaque_fragment:Z0,packing:$0,premultiplied_alpha_fragment:Q0,project_vertex:J0,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:dm,specularmap_fragment:um,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:xm,uv_pars_fragment:_m,uv_pars_vertex:vm,uv_vertex:Mm,worldpos_vertex:ym,background_vert:Sm,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Em,cube_vert:Tm,cube_frag:Am,depth_vert:Rm,depth_frag:Cm,distanceRGBA_vert:Pm,distanceRGBA_frag:Lm,equirect_vert:Im,equirect_frag:Dm,linedashed_vert:Um,linedashed_frag:Nm,meshbasic_vert:Fm,meshbasic_frag:Bm,meshlambert_vert:km,meshlambert_frag:Om,meshmatcap_vert:zm,meshmatcap_frag:Hm,meshnormal_vert:Vm,meshnormal_frag:Gm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Zm,points_frag:$m,shadow_vert:Qm,shadow_frag:Jm,sprite_vert:tg,sprite_frag:eg},gt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Nn={basic:{uniforms:Xe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Xe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Xe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Xe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Xe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Xe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Xe([gt.points,gt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Xe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Xe([gt.common,gt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Xe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Xe([gt.sprite,gt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Xe([gt.common,gt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Xe([gt.lights,gt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Nn.physical={uniforms:Xe([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Kr={r:0,b:0,g:0},Ei=new dn,ng=new qt;function ig(r,t,e,n,i,s,a){const o=new Mt(0);let c=s===!0?0:1,l,h,d=null,u=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1;const E=m(y);E===null?p(o,c):E&&E.isColor&&(p(E,1),_=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,_){const E=m(_);E&&(E.isCubeTexture||E.mapping===Sa)?(h===void 0&&(h=new Q(new Oe(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ts(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(_.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(Ei)),h.material.toneMapped=ee.getTransfer(E.colorSpace)!==ge,(d!==E||u!==E.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Q(new Re(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ts(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ee.getTransfer(E.colorSpace)!==ge,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,d=E,u=E.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Kr,Md(r)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,_,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:g,dispose:v}}function sg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(S,C,D,k,H){let z=!1;const G=d(k,D,C);s!==G&&(s=G,l(s.object)),z=f(S,k,D,H),z&&m(S,k,D,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(S,C,D,k),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function d(S,C,D){const k=D.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let z=H[C.id];z===void 0&&(z={},H[C.id]=z);let G=z[k];return G===void 0&&(G=u(c()),z[k]=G),G}function u(S){const C=[],D=[],k=[];for(let H=0;H<e;H++)C[H]=0,D[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,C,D,k){const H=s.attributes,z=C.attributes;let G=0;const Y=D.getAttributes();for(const O in Y)if(Y[O].location>=0){const st=H[O];let et=z[O];if(et===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),st===void 0||st.attribute!==et||et&&st.data!==et.data)return!0;G++}return s.attributesNum!==G||s.index!==k}function m(S,C,D,k){const H={},z=C.attributes;let G=0;const Y=D.getAttributes();for(const O in Y)if(Y[O].location>=0){let st=z[O];st===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(st=S.instanceColor));const et={};et.attribute=st,st&&st.data&&(et.data=st.data),H[O]=et,G++}s.attributes=H,s.attributesNum=G,s.index=k}function x(){const S=s.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const D=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;D[S]=1,k[S]===0&&(r.enableVertexAttribArray(S),k[S]=1),H[S]!==C&&(r.vertexAttribDivisor(S,C),H[S]=C)}function v(){const S=s.newAttributes,C=s.enabledAttributes;for(let D=0,k=C.length;D<k;D++)C[D]!==S[D]&&(r.disableVertexAttribArray(D),C[D]=0)}function y(S,C,D,k,H,z,G){G===!0?r.vertexAttribIPointer(S,C,D,H,z):r.vertexAttribPointer(S,C,D,k,H,z)}function _(S,C,D,k){x();const H=k.attributes,z=D.getAttributes(),G=C.defaultAttributeValues;for(const Y in z){const O=z[Y];if(O.location>=0){let tt=H[Y];if(tt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){const st=tt.normalized,et=tt.itemSize,bt=t.get(tt);if(bt===void 0)continue;const Z=bt.buffer,it=bt.type,pt=bt.bytesPerElement,V=it===r.INT||it===r.UNSIGNED_INT||tt.gpuType===Tl;if(tt.isInterleavedBufferAttribute){const q=tt.data,ot=q.stride,St=tt.offset;if(q.isInstancedInterleavedBuffer){for(let ht=0;ht<O.locationSize;ht++)p(O.location+ht,q.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<O.locationSize;ht++)g(O.location+ht);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let ht=0;ht<O.locationSize;ht++)y(O.location+ht,et/O.locationSize,it,st,ot*pt,(St+et/O.locationSize*ht)*pt,V)}else{if(tt.isInstancedBufferAttribute){for(let q=0;q<O.locationSize;q++)p(O.location+q,tt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let q=0;q<O.locationSize;q++)g(O.location+q);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let q=0;q<O.locationSize;q++)y(O.location+q,et/O.locationSize,it,st,et*pt,et/O.locationSize*q*pt,V)}}else if(G!==void 0){const st=G[Y];if(st!==void 0)switch(st.length){case 2:r.vertexAttrib2fv(O.location,st);break;case 3:r.vertexAttrib3fv(O.location,st);break;case 4:r.vertexAttrib4fv(O.location,st);break;default:r.vertexAttrib1fv(O.location,st)}}}}v()}function E(){L();for(const S in n){const C=n[S];for(const D in C){const k=C[D];for(const H in k)h(k[H].object),delete k[H];delete C[D]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const D in C){const k=C[D];for(const H in k)h(k[H].object),delete k[H];delete C[D]}delete n[S.id]}function R(S){for(const C in n){const D=n[C];if(D[S.id]===void 0)continue;const k=D[S.id];for(const H in k)h(k[H].object),delete k[H];delete D[S.id]}}function L(){M(),a=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function rg(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(r.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ag(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==vn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==kn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==cn&&!L)}function c(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function og(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Li,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{const v=s?0:n,y=v*4;let _=p.clippingState||null;c.value=_,_=h(m,u,y,f);for(let E=0;E!==y;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function lg(r){let t=new WeakMap;function e(a,o){return o===Fo?a.mapping=bs:o===Bo&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fo||o===Bo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Pf(c.height);return l.fromEquirectangularTexture(r,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ms=4,Qc=[.125,.215,.35,.446,.526,.582],Ni=20,so=new wa,Jc=new Mt;let ro=null,ao=0,oo=0,lo=!1;const Ii=(1+Math.sqrt(5))/2,cs=1/Ii,th=[new w(-Ii,cs,0),new w(Ii,cs,0),new w(-cs,0,Ii),new w(cs,0,Ii),new w(0,Ii,-cs),new w(0,Ii,cs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],cg=new w;class xl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=cg}=s;ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ro,ao,oo),this._renderer.xr.enabled=lo,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:ei,format:vn,colorSpace:$e,depthBuffer:!1},i=eh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(s)),this._blurMaterial=dg(s,t,e)}return i}_compileMaterial(t){const e=new Q(this._lodPlanes[0],t);this._renderer.compile(e,so)}_sceneToCubeUV(t,e,n,i,s){const c=new qe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Jc),d.toneMapping=Bn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const x=new Je({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Q(new Oe,x);let p=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(Jc),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));const E=this._cubeSize;jr(i,_*E,y>2?E:0,E,E),d.setRenderTarget(i),p&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===bs||t.mapping===ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new Q(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,so)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=th[(i-s-1)%th.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Q(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Ni;g>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ni}`);const p=[];let v=0;for(let R=0;R<Ni;++R){const L=R/x,M=Math.exp(-L*L/2);p.push(M),R===0?v+=M:R<g&&(v+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const _=this._sizeLods[i],E=3*_*(i>y-ms?i-y+ms:0),A=4*(this._cubeSize-_);jr(e,E,A,3*_,2*_),c.setRenderTarget(e),c.render(d,so)}}function hg(r){const t=[],e=[],n=[];let i=r;const s=r-ms+1+Qc.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>r-ms?c=Qc[a-r+ms-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,L=A>2?0:-1,M=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];v.set(M,x*m*A),y.set(u,g*m*A);const S=[A,A,A,A,A,A];_.set(S,p*m*A)}const E=new Ee;E.setAttribute("position",new re(v,x)),E.setAttribute("uv",new re(y,g)),E.setAttribute("faceIndex",new re(_,p)),t.push(E),i>ms&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function eh(r,t,e){const n=new hn(r,t,e);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function dg(r,t,e){const n=new Float32Array(Ni),i=new w(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function nh(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ih(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Kl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ug(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Fo||c===Bo,h=c===bs||c===ws;if(l||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new xl(r)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new xl(r)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function fg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function pg(r,t,e,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],r.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){const E=v[y+0],A=v[y+1],R=v[y+2];u.push(E,A,A,R,R,E)}}else if(m!==void 0){const v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const E=y+0,A=y+1,R=y+2;u.push(E,A,A,R,R,E)}}else return;const g=new(md(u)?vd:_d)(u,1);g.version=x;const p=s.get(d);p&&t.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function mg(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,f){r.drawElements(n,f,s,u*a),e.update(f,n,1)}function l(u,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function gg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xg(r,t,e){const n=new WeakMap,i=new oe;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let S=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let E=o.attributes.position.count*_,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const R=new Float32Array(E*A*4*d),L=new gd(R,E,A,d);L.type=cn,L.needsUpdate=!0;const M=_*4;for(let C=0;C<d;C++){const D=p[C],k=v[C],H=y[C],z=E*A*4*C;for(let G=0;G<D.count;G++){const Y=G*M;m===!0&&(i.fromBufferAttribute(D,G),R[z+Y+0]=i.x,R[z+Y+1]=i.y,R[z+Y+2]=i.z,R[z+Y+3]=0),x===!0&&(i.fromBufferAttribute(k,G),R[z+Y+4]=i.x,R[z+Y+5]=i.y,R[z+Y+6]=i.z,R[z+Y+7]=0),g===!0&&(i.fromBufferAttribute(H,G),R[z+Y+8]=i.x,R[z+Y+9]=i.y,R[z+Y+10]=i.z,R[z+Y+11]=H.itemSize===4?i.w:1)}}u={count:d,texture:L,size:new ut(E,A)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function _g(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const kd=new De,sh=new Ld(1,1),Od=new gd,zd=new pf,Hd=new bd,rh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function Us(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=rh[i];if(s===void 0&&(s=new Float32Array(i),rh[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ue(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ne(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ea(r,t){let e=ah[t];e===void 0&&(e=new Int32Array(t),ah[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function vg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Mg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2fv(this.addr,t),Ne(e,t)}}function yg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;r.uniform3fv(this.addr,t),Ne(e,t)}}function Sg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4fv(this.addr,t),Ne(e,t)}}function bg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ch.set(n),r.uniformMatrix2fv(this.addr,!1,ch),Ne(e,n)}}function wg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;lh.set(n),r.uniformMatrix3fv(this.addr,!1,lh),Ne(e,n)}}function Eg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;oh.set(n),r.uniformMatrix4fv(this.addr,!1,oh),Ne(e,n)}}function Tg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ag(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2iv(this.addr,t),Ne(e,t)}}function Rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;r.uniform3iv(this.addr,t),Ne(e,t)}}function Cg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4iv(this.addr,t),Ne(e,t)}}function Pg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Lg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2uiv(this.addr,t),Ne(e,t)}}function Ig(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;r.uniform3uiv(this.addr,t),Ne(e,t)}}function Dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4uiv(this.addr,t),Ne(e,t)}}function Ug(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(sh.compareFunction=pd,s=sh):s=kd,e.setTexture2D(t||s,i)}function Ng(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zd,i)}function Fg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hd,i)}function Bg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Od,i)}function kg(r){switch(r){case 5126:return vg;case 35664:return Mg;case 35665:return yg;case 35666:return Sg;case 35674:return bg;case 35675:return wg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return Ig;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Bg}}function Og(r,t){r.uniform1fv(this.addr,t)}function zg(r,t){const e=Us(t,this.size,2);r.uniform2fv(this.addr,e)}function Hg(r,t){const e=Us(t,this.size,3);r.uniform3fv(this.addr,e)}function Vg(r,t){const e=Us(t,this.size,4);r.uniform4fv(this.addr,e)}function Gg(r,t){const e=Us(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Wg(r,t){const e=Us(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Xg(r,t){const e=Us(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function qg(r,t){r.uniform1iv(this.addr,t)}function Yg(r,t){r.uniform2iv(this.addr,t)}function Kg(r,t){r.uniform3iv(this.addr,t)}function jg(r,t){r.uniform4iv(this.addr,t)}function Zg(r,t){r.uniform1uiv(this.addr,t)}function $g(r,t){r.uniform2uiv(this.addr,t)}function Qg(r,t){r.uniform3uiv(this.addr,t)}function Jg(r,t){r.uniform4uiv(this.addr,t)}function t1(r,t,e){const n=this.cache,i=t.length,s=Ea(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||kd,s[a])}function e1(r,t,e){const n=this.cache,i=t.length,s=Ea(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||zd,s[a])}function n1(r,t,e){const n=this.cache,i=t.length,s=Ea(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Hd,s[a])}function i1(r,t,e){const n=this.cache,i=t.length,s=Ea(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Od,s[a])}function s1(r){switch(r){case 5126:return Og;case 35664:return zg;case 35665:return Hg;case 35666:return Vg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Zg;case 36294:return $g;case 36295:return Qg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}class r1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}}class a1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s1(e.type)}}class o1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const co=/(\w+)(\])?(\[|\.)?/g;function hh(r,t){r.seq.push(t),r.map[t.id]=t}function l1(r,t,e){const n=r.name,i=n.length;for(co.lastIndex=0;;){const s=co.exec(n),a=co.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){hh(e,l===void 0?new r1(o,r,t):new a1(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new o1(o),hh(e,d)),e=d}}}class da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);l1(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function dh(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const c1=37297;let h1=0;function d1(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const uh=new Kt;function u1(r){ee._getMatrix(uh,ee.workingColorSpace,r);const t=`mat3( ${uh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(r)){case ma:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function fh(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+d1(r.getShaderSource(t),o)}else return s}function f1(r,t){const e=u1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function p1(r,t){let e;switch(t){case Eu:e="Linear";break;case Tu:e="Reinhard";break;case Au:e="Cineon";break;case id:e="ACESFilmic";break;case Cu:e="AgX";break;case Pu:e="Neutral";break;case Ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zr=new w;function m1(){ee.getLuminanceCoefficients(Zr);const r=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function x1(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _1(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function nr(r){return r!==""}function ph(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(r){return r.replace(v1,y1)}const M1=new Map;function y1(r,t){let e=$t[t];if(e===void 0){const n=M1.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _l(e)}const S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(r){return r.replace(S1,b1)}function b1(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function xh(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function w1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function E1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case bs:case ws:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function T1(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function A1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case El:t="ENVMAP_BLENDING_MULTIPLY";break;case bu:t="ENVMAP_BLENDING_MIX";break;case wu:t="ENVMAP_BLENDING_ADD";break}return t}function R1(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function C1(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=w1(e),l=E1(e),h=T1(e),d=A1(e),u=R1(e),f=g1(e),m=x1(s),x=i.createProgram();let g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(g=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Bn?p1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,f1("linearToOutputTexel",e.outputColorSpace),m1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=_l(a),a=ph(a,e),a=mh(a,e),o=_l(o),o=ph(o,e),o=mh(o,e),a=gh(a),o=gh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+g+a,_=v+p+o,E=dh(i,i.VERTEX_SHADER,y),A=dh(i,i.FRAGMENT_SHADER,_);i.attachShader(x,E),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(C){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(E)||"",H=i.getShaderInfoLog(A)||"",z=D.trim(),G=k.trim(),Y=H.trim();let O=!0,tt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,E,A);else{const st=fh(i,E,"vertex"),et=fh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+st+`
`+et)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||Y==="")&&(tt=!1);tt&&(C.diagnostics={runnable:O,programLog:z,vertexShader:{log:G,prefix:g},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(E),i.deleteShader(A),L=new da(i,x),M=_1(i,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,c1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}let P1=0;class L1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new I1(t),e.set(t,n)),n}}class I1{constructor(t){this.id=P1++,this.code=t,this.usedTimes=0}}function D1(r,t,e,n,i,s,a){const o=new Fl,c=new L1,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,S,C,D,k){const H=D.fog,z=k.geometry,G=M.isMeshStandardMaterial?D.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),O=Y&&Y.mapping===Sa?Y.image.height:null,tt=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const st=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,et=st!==void 0?st.length:0;let bt=0;z.morphAttributes.position!==void 0&&(bt=1),z.morphAttributes.normal!==void 0&&(bt=2),z.morphAttributes.color!==void 0&&(bt=3);let Z,it,pt,V;if(tt){const le=Nn[tt];Z=le.vertexShader,it=le.fragmentShader}else Z=M.vertexShader,it=M.fragmentShader,c.update(M),pt=c.getVertexShaderID(M),V=c.getFragmentShaderID(M);const q=r.getRenderTarget(),ot=r.state.buffers.depth.getReversed(),St=k.isInstancedMesh===!0,ht=k.isBatchedMesh===!0,Ft=!!M.map,Gt=!!M.matcap,I=!!Y,Zt=!!M.aoMap,Bt=!!M.lightMap,Pt=!!M.bumpMap,xt=!!M.normalMap,ie=!!M.displacementMap,dt=!!M.emissiveMap,Rt=!!M.metalnessMap,ne=!!M.roughnessMap,ue=M.anisotropy>0,P=M.clearcoat>0,b=M.dispersion>0,B=M.iridescence>0,$=M.sheen>0,nt=M.transmission>0,K=ue&&!!M.anisotropyMap,Lt=P&&!!M.clearcoatMap,ft=P&&!!M.clearcoatNormalMap,It=P&&!!M.clearcoatRoughnessMap,Dt=B&&!!M.iridescenceMap,lt=B&&!!M.iridescenceThicknessMap,yt=$&&!!M.sheenColorMap,Vt=$&&!!M.sheenRoughnessMap,Ut=!!M.specularMap,_t=!!M.specularColorMap,jt=!!M.specularIntensityMap,U=nt&&!!M.transmissionMap,ct=nt&&!!M.thicknessMap,mt=!!M.gradientMap,Et=!!M.alphaMap,rt=M.alphaTest>0,J=!!M.alphaHash,Ct=!!M.extensions;let Yt=Bn;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Yt=r.toneMapping);const ve={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:it,defines:M.defines,customVertexShaderID:pt,customFragmentShaderID:V,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ht,batchingColor:ht&&k._colorsTexture!==null,instancing:St,instancingColor:St&&k.instanceColor!==null,instancingMorph:St&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?r.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:$e,alphaToCoverage:!!M.alphaToCoverage,map:Ft,matcap:Gt,envMap:I,envMapMode:I&&Y.mapping,envMapCubeUVHeight:O,aoMap:Zt,lightMap:Bt,bumpMap:Pt,normalMap:xt,displacementMap:u&&ie,emissiveMap:dt,normalMapObjectSpace:xt&&M.normalMapType===Fu,normalMapTangentSpace:xt&&M.normalMapType===Dl,metalnessMap:Rt,roughnessMap:ne,anisotropy:ue,anisotropyMap:K,clearcoat:P,clearcoatMap:Lt,clearcoatNormalMap:ft,clearcoatRoughnessMap:It,dispersion:b,iridescence:B,iridescenceMap:Dt,iridescenceThicknessMap:lt,sheen:$,sheenColorMap:yt,sheenRoughnessMap:Vt,specularMap:Ut,specularColorMap:_t,specularIntensityMap:jt,transmission:nt,transmissionMap:U,thicknessMap:ct,gradientMap:mt,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:Et,alphaTest:rt,alphaHash:J,combine:M.combine,mapUv:Ft&&x(M.map.channel),aoMapUv:Zt&&x(M.aoMap.channel),lightMapUv:Bt&&x(M.lightMap.channel),bumpMapUv:Pt&&x(M.bumpMap.channel),normalMapUv:xt&&x(M.normalMap.channel),displacementMapUv:ie&&x(M.displacementMap.channel),emissiveMapUv:dt&&x(M.emissiveMap.channel),metalnessMapUv:Rt&&x(M.metalnessMap.channel),roughnessMapUv:ne&&x(M.roughnessMap.channel),anisotropyMapUv:K&&x(M.anisotropyMap.channel),clearcoatMapUv:Lt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(M.sheenRoughnessMap.channel),specularMapUv:Ut&&x(M.specularMap.channel),specularColorMapUv:_t&&x(M.specularColorMap.channel),specularIntensityMapUv:jt&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:ct&&x(M.thicknessMap.channel),alphaMapUv:Et&&x(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(Ft||Et),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:k.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Ft&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:dt&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ie,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ct&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&M.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const S=m[M.type];let C;if(S){const D=Nn[S];C=yd.clone(D.uniforms)}else C=M.uniforms;return C}function E(M,S){let C;for(let D=0,k=h.length;D<k;D++){const H=h[D];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new C1(r,S,M,s),h.push(C)),C}function A(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function U1(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function N1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function _h(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function vh(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,m,x,g){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function o(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||N1),n.length>1&&n.sort(u||_h),i.length>1&&i.sort(u||_h)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function F1(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new vh,r.set(n,[a])):i>=s.length?(a=new vh,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function B1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new Mt};break;case"SpotLight":e={position:new w,direction:new w,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new w,halfWidth:new w,halfHeight:new w};break}return r[t.id]=e,e}}}function k1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let O1=0;function z1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function H1(r){const t=new B1,e=k1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);const i=new w,s=new qt,a=new qt;function o(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,E=0,A=0,R=0;l.sort(z1);for(let M=0,S=l.length;M<S;M++){const C=l[M],D=C.color,k=C.intensity,H=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*k,d+=D.g*k,u+=D.b*k;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],k);R++}else if(C.isDirectionalLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,O=e.get(C);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=G,f++}else if(C.isSpotLight){const G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(D).multiplyScalar(k),G.distance=H,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[x]=G;const Y=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,Y.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=Y.matrix,C.castShadow){const O=e.get(C);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=z,_++}x++}else if(C.isRectAreaLight){const G=t.get(C);G.color.copy(D).multiplyScalar(k),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=G,g++}else if(C.isPointLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const Y=C.shadow,O=e.get(C);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,O.shadowCameraNear=Y.camera.near,O.shadowCameraFar=Y.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=G,m++}else if(C.isHemisphereLight){const G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(k),G.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[p]=G,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==E||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=f,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=E,L.numLightProbes=R,n.version=O1++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const y=l[p];if(y.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Mh(r){const t=new H1(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function V1(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Mh(r),t.set(i,[o])):s>=a.length?(o=new Mh(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const G1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function X1(r,t,e){let n=new zl;const i=new ut,s=new ut,a=new oe,o=new Hf({depthPacking:Nu}),c=new Vf,l={},h=e.maxTextureSize,d={[ti]:Ke,[Ke]:ti,[Ie]:Ie},u=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:G1,fragmentShader:W1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ee;m.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Q(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let p=this.type;this.render=function(A,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const M=r.getRenderTarget(),S=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Qn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=p!==Kn&&this.type===Kn,H=p===Kn&&this.type!==Kn;for(let z=0,G=A.length;z<G;z++){const Y=A[z],O=Y.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const tt=O.getFrameExtents();if(i.multiply(tt),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,O.mapSize.y=s.y)),O.map===null||k===!0||H===!0){const et=this.type!==Kn?{minFilter:je,magFilter:je}:{};O.map!==null&&O.map.dispose(),O.map=new hn(i.x,i.y,et),O.map.texture.name=Y.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();const st=O.getViewportCount();for(let et=0;et<st;et++){const bt=O.getViewport(et);a.set(s.x*bt.x,s.y*bt.y,s.x*bt.z,s.y*bt.w),D.viewport(a),O.updateMatrices(Y,et),n=O.getFrustum(),_(R,L,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===Kn&&v(O,L),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(M,S,C)};function v(A,R){const L=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(R,null,L,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(R,null,L,f,x,null)}function y(A,R,L,M){let S=null;const C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)S=C;else if(S=L.isPointLight===!0?c:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=S.uuid,k=R.uuid;let H=l[D];H===void 0&&(H={},l[D]=H);let z=H[k];z===void 0&&(z=S.clone(),H[k]=z,R.addEventListener("dispose",E)),S=z}if(S.visible=R.visible,S.wireframe=R.wireframe,M===Kn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=r.properties.get(S);D.light=L}return S}function _(A,R,L,M,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const k=t.update(A),H=A.material;if(Array.isArray(H)){const z=k.groups;for(let G=0,Y=z.length;G<Y;G++){const O=z[G],tt=H[O.materialIndex];if(tt&&tt.visible){const st=y(A,tt,M,S);A.onBeforeShadow(r,A,R,L,k,st,O),r.renderBufferDirect(L,null,k,st,A,O),A.onAfterShadow(r,A,R,L,k,st,O)}}}else if(H.visible){const z=y(A,H,M,S);A.onBeforeShadow(r,A,R,L,k,z,null),r.renderBufferDirect(L,null,k,z,A,null),A.onAfterShadow(r,A,R,L,k,z,null)}}const D=A.children;for(let k=0,H=D.length;k<H;k++)_(D[k],R,L,M,S)}function E(A){A.target.removeEventListener("dispose",E);for(const L in l){const M=l[L],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const q1={[Co]:Po,[Lo]:Uo,[Io]:No,[Ss]:Do,[Po]:Co,[Uo]:Lo,[No]:Io,[Do]:Ss};function Y1(r,t){function e(){let U=!1;const ct=new oe;let mt=null;const Et=new oe(0,0,0,0);return{setMask:function(rt){mt!==rt&&!U&&(r.colorMask(rt,rt,rt,rt),mt=rt)},setLocked:function(rt){U=rt},setClear:function(rt,J,Ct,Yt,ve){ve===!0&&(rt*=Yt,J*=Yt,Ct*=Yt),ct.set(rt,J,Ct,Yt),Et.equals(ct)===!1&&(r.clearColor(rt,J,Ct,Yt),Et.copy(ct))},reset:function(){U=!1,mt=null,Et.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,mt=null,Et=null,rt=null;return{setReversed:function(J){if(ct!==J){const Ct=t.get("EXT_clip_control");J?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ct=J;const Yt=rt;rt=null,this.setClear(Yt)}},getReversed:function(){return ct},setTest:function(J){J?q(r.DEPTH_TEST):ot(r.DEPTH_TEST)},setMask:function(J){mt!==J&&!U&&(r.depthMask(J),mt=J)},setFunc:function(J){if(ct&&(J=q1[J]),Et!==J){switch(J){case Co:r.depthFunc(r.NEVER);break;case Po:r.depthFunc(r.ALWAYS);break;case Lo:r.depthFunc(r.LESS);break;case Ss:r.depthFunc(r.LEQUAL);break;case Io:r.depthFunc(r.EQUAL);break;case Do:r.depthFunc(r.GEQUAL);break;case Uo:r.depthFunc(r.GREATER);break;case No:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Et=J}},setLocked:function(J){U=J},setClear:function(J){rt!==J&&(ct&&(J=1-J),r.clearDepth(J),rt=J)},reset:function(){U=!1,mt=null,Et=null,rt=null,ct=!1}}}function i(){let U=!1,ct=null,mt=null,Et=null,rt=null,J=null,Ct=null,Yt=null,ve=null;return{setTest:function(le){U||(le?q(r.STENCIL_TEST):ot(r.STENCIL_TEST))},setMask:function(le){ct!==le&&!U&&(r.stencilMask(le),ct=le)},setFunc:function(le,Hn,In){(mt!==le||Et!==Hn||rt!==In)&&(r.stencilFunc(le,Hn,In),mt=le,Et=Hn,rt=In)},setOp:function(le,Hn,In){(J!==le||Ct!==Hn||Yt!==In)&&(r.stencilOp(le,Hn,In),J=le,Ct=Hn,Yt=In)},setLocked:function(le){U=le},setClear:function(le){ve!==le&&(r.clearStencil(le),ve=le)},reset:function(){U=!1,ct=null,mt=null,Et=null,rt=null,J=null,Ct=null,Yt=null,ve=null}}}const s=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,E=null,A=null,R=new Mt(0,0,0),L=0,M=!1,S=null,C=null,D=null,k=null,H=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Y=0;const O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=Y>=2);let tt=null,st={};const et=r.getParameter(r.SCISSOR_BOX),bt=r.getParameter(r.VIEWPORT),Z=new oe().fromArray(et),it=new oe().fromArray(bt);function pt(U,ct,mt,Et){const rt=new Uint8Array(4),J=r.createTexture();r.bindTexture(U,J),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ct=0;Ct<mt;Ct++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,Et,0,r.RGBA,r.UNSIGNED_BYTE,rt):r.texImage2D(ct+Ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,rt);return J}const V={};V[r.TEXTURE_2D]=pt(r.TEXTURE_2D,r.TEXTURE_2D,1),V[r.TEXTURE_CUBE_MAP]=pt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[r.TEXTURE_2D_ARRAY]=pt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),V[r.TEXTURE_3D]=pt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(r.DEPTH_TEST),a.setFunc(Ss),Pt(!1),xt(nc),q(r.CULL_FACE),Zt(Qn);function q(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function ot(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function St(U,ct){return d[U]!==ct?(r.bindFramebuffer(U,ct),d[U]=ct,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=ct),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function ht(U,ct){let mt=f,Et=!1;if(U){mt=u.get(ct),mt===void 0&&(mt=[],u.set(ct,mt));const rt=U.textures;if(mt.length!==rt.length||mt[0]!==r.COLOR_ATTACHMENT0){for(let J=0,Ct=rt.length;J<Ct;J++)mt[J]=r.COLOR_ATTACHMENT0+J;mt.length=rt.length,Et=!0}}else mt[0]!==r.BACK&&(mt[0]=r.BACK,Et=!0);Et&&r.drawBuffers(mt)}function Ft(U){return m!==U?(r.useProgram(U),m=U,!0):!1}const Gt={[Ui]:r.FUNC_ADD,[au]:r.FUNC_SUBTRACT,[ou]:r.FUNC_REVERSE_SUBTRACT};Gt[lu]=r.MIN,Gt[cu]=r.MAX;const I={[hu]:r.ZERO,[du]:r.ONE,[uu]:r.SRC_COLOR,[Ao]:r.SRC_ALPHA,[_u]:r.SRC_ALPHA_SATURATE,[gu]:r.DST_COLOR,[pu]:r.DST_ALPHA,[fu]:r.ONE_MINUS_SRC_COLOR,[Ro]:r.ONE_MINUS_SRC_ALPHA,[xu]:r.ONE_MINUS_DST_COLOR,[mu]:r.ONE_MINUS_DST_ALPHA,[vu]:r.CONSTANT_COLOR,[Mu]:r.ONE_MINUS_CONSTANT_COLOR,[yu]:r.CONSTANT_ALPHA,[Su]:r.ONE_MINUS_CONSTANT_ALPHA};function Zt(U,ct,mt,Et,rt,J,Ct,Yt,ve,le){if(U===Qn){x===!0&&(ot(r.BLEND),x=!1);return}if(x===!1&&(q(r.BLEND),x=!0),U!==ru){if(U!==g||le!==M){if((p!==Ui||_!==Ui)&&(r.blendEquation(r.FUNC_ADD),p=Ui,_=Ui),le)switch(U){case gs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ln:r.blendFunc(r.ONE,r.ONE);break;case ic:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ln:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ic:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,E=null,A=null,R.set(0,0,0),L=0,g=U,M=le}return}rt=rt||ct,J=J||mt,Ct=Ct||Et,(ct!==p||rt!==_)&&(r.blendEquationSeparate(Gt[ct],Gt[rt]),p=ct,_=rt),(mt!==v||Et!==y||J!==E||Ct!==A)&&(r.blendFuncSeparate(I[mt],I[Et],I[J],I[Ct]),v=mt,y=Et,E=J,A=Ct),(Yt.equals(R)===!1||ve!==L)&&(r.blendColor(Yt.r,Yt.g,Yt.b,ve),R.copy(Yt),L=ve),g=U,M=!1}function Bt(U,ct){U.side===Ie?ot(r.CULL_FACE):q(r.CULL_FACE);let mt=U.side===Ke;ct&&(mt=!mt),Pt(mt),U.blending===gs&&U.transparent===!1?Zt(Qn):Zt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const Et=U.stencilWrite;o.setTest(Et),Et&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(r.SAMPLE_ALPHA_TO_COVERAGE):ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(U){S!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),S=U)}function xt(U){U!==iu?(q(r.CULL_FACE),U!==C&&(U===nc?r.cullFace(r.BACK):U===su?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ot(r.CULL_FACE),C=U}function ie(U){U!==D&&(G&&r.lineWidth(U),D=U)}function dt(U,ct,mt){U?(q(r.POLYGON_OFFSET_FILL),(k!==ct||H!==mt)&&(r.polygonOffset(ct,mt),k=ct,H=mt)):ot(r.POLYGON_OFFSET_FILL)}function Rt(U){U?q(r.SCISSOR_TEST):ot(r.SCISSOR_TEST)}function ne(U){U===void 0&&(U=r.TEXTURE0+z-1),tt!==U&&(r.activeTexture(U),tt=U)}function ue(U,ct,mt){mt===void 0&&(tt===null?mt=r.TEXTURE0+z-1:mt=tt);let Et=st[mt];Et===void 0&&(Et={type:void 0,texture:void 0},st[mt]=Et),(Et.type!==U||Et.texture!==ct)&&(tt!==mt&&(r.activeTexture(mt),tt=mt),r.bindTexture(U,ct||V[U]),Et.type=U,Et.texture=ct)}function P(){const U=st[tt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(U){Z.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function Vt(U){it.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function Ut(U,ct){let mt=l.get(ct);mt===void 0&&(mt=new WeakMap,l.set(ct,mt));let Et=mt.get(U);Et===void 0&&(Et=r.getUniformBlockIndex(ct,U.name),mt.set(U,Et))}function _t(U,ct){const Et=l.get(ct).get(U);c.get(ct)!==Et&&(r.uniformBlockBinding(ct,Et,U.__bindingPointIndex),c.set(ct,Et))}function jt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},tt=null,st={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,E=null,A=null,R=new Mt(0,0,0),L=0,M=!1,S=null,C=null,D=null,k=null,H=null,Z.set(0,0,r.canvas.width,r.canvas.height),it.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:q,disable:ot,bindFramebuffer:St,drawBuffers:ht,useProgram:Ft,setBlending:Zt,setMaterial:Bt,setFlipSided:Pt,setCullFace:xt,setLineWidth:ie,setPolygonOffset:dt,setScissorTest:Rt,activeTexture:ne,bindTexture:ue,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:Dt,texImage3D:lt,updateUBOMapping:Ut,uniformBlockBinding:_t,texStorage2D:ft,texStorage3D:It,texSubImage2D:$,texSubImage3D:nt,compressedTexSubImage2D:K,compressedTexSubImage3D:Lt,scissor:yt,viewport:Vt,reset:jt}}function K1(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return f?new OffscreenCanvas(P,b):ur("canvas")}function x(P,b,B){let $=1;const nt=ue(P);if((nt.width>B||nt.height>B)&&($=B/Math.max(nt.width,nt.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor($*nt.width),Lt=Math.floor($*nt.height);d===void 0&&(d=m(K,Lt));const ft=b?m(K,Lt):d;return ft.width=K,ft.height=Lt,ft.getContext("2d").drawImage(P,0,0,K,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Lt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(P,b,B,$,nt=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=b;if(b===r.RED&&(B===r.FLOAT&&(K=r.R32F),B===r.HALF_FLOAT&&(K=r.R16F),B===r.UNSIGNED_BYTE&&(K=r.R8)),b===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.R8UI),B===r.UNSIGNED_SHORT&&(K=r.R16UI),B===r.UNSIGNED_INT&&(K=r.R32UI),B===r.BYTE&&(K=r.R8I),B===r.SHORT&&(K=r.R16I),B===r.INT&&(K=r.R32I)),b===r.RG&&(B===r.FLOAT&&(K=r.RG32F),B===r.HALF_FLOAT&&(K=r.RG16F),B===r.UNSIGNED_BYTE&&(K=r.RG8)),b===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RG8UI),B===r.UNSIGNED_SHORT&&(K=r.RG16UI),B===r.UNSIGNED_INT&&(K=r.RG32UI),B===r.BYTE&&(K=r.RG8I),B===r.SHORT&&(K=r.RG16I),B===r.INT&&(K=r.RG32I)),b===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RGB8UI),B===r.UNSIGNED_SHORT&&(K=r.RGB16UI),B===r.UNSIGNED_INT&&(K=r.RGB32UI),B===r.BYTE&&(K=r.RGB8I),B===r.SHORT&&(K=r.RGB16I),B===r.INT&&(K=r.RGB32I)),b===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),B===r.UNSIGNED_INT&&(K=r.RGBA32UI),B===r.BYTE&&(K=r.RGBA8I),B===r.SHORT&&(K=r.RGBA16I),B===r.INT&&(K=r.RGBA32I)),b===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),b===r.RGBA){const Lt=nt?ma:ee.getTransfer($);B===r.FLOAT&&(K=r.RGBA32F),B===r.HALF_FLOAT&&(K=r.RGBA16F),B===r.UNSIGNED_BYTE&&(K=Lt===ge?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,b){let B;return P?b===null||b===Bi||b===or?B=r.DEPTH24_STENCIL8:b===cn?B=r.DEPTH32F_STENCIL8:b===ar&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bi||b===or?B=r.DEPTH_COMPONENT24:b===cn?B=r.DEPTH_COMPONENT32F:b===ar&&(B=r.DEPTH_COMPONENT16),B}function E(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==je&&P.minFilter!==ze?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function R(P){const b=P.target;b.removeEventListener("dispose",R),S(b)}function L(P){const b=n.get(P);if(b.__webglInit===void 0)return;const B=P.source,$=u.get(B);if($){const nt=$[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(P),Object.keys($).length===0&&u.delete(B)}n.remove(P)}function M(P){const b=n.get(P);r.deleteTexture(b.__webglTexture);const B=P.source,$=u.get(B);delete $[b.__cacheKey],a.memory.textures--}function S(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let nt=0;nt<b.__webglFramebuffer[$].length;nt++)r.deleteFramebuffer(b.__webglFramebuffer[$][nt]);else r.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)r.deleteFramebuffer(b.__webglFramebuffer[$]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const B=P.textures;for(let $=0,nt=B.length;$<nt;$++){const K=n.get(B[$]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(P)}let C=0;function D(){C=0}function k(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function z(P,b){const B=n.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(B,P,b);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+b)}function G(P,b){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){V(B,P,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+b)}function Y(P,b){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){V(B,P,b);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+b)}function O(P,b){const B=n.get(P);if(P.version>0&&B.__version!==P.version){q(B,P,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+b)}const tt={[yn]:r.REPEAT,[pi]:r.CLAMP_TO_EDGE,[pa]:r.MIRRORED_REPEAT},st={[je]:r.NEAREST,[rd]:r.NEAREST_MIPMAP_NEAREST,[er]:r.NEAREST_MIPMAP_LINEAR,[ze]:r.LINEAR,[aa]:r.LINEAR_MIPMAP_NEAREST,[Zn]:r.LINEAR_MIPMAP_LINEAR},et={[Bu]:r.NEVER,[Gu]:r.ALWAYS,[ku]:r.LESS,[pd]:r.LEQUAL,[Ou]:r.EQUAL,[Vu]:r.GEQUAL,[zu]:r.GREATER,[Hu]:r.NOTEQUAL};function bt(P,b){if(b.type===cn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ze||b.magFilter===aa||b.magFilter===er||b.magFilter===Zn||b.minFilter===ze||b.minFilter===aa||b.minFilter===er||b.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,tt[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,tt[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,tt[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,st[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,st[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===je||b.minFilter!==er&&b.minFilter!==Zn||b.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Z(P,b){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const $=b.source;let nt=u.get($);nt===void 0&&(nt={},u.set($,nt));const K=H(b);if(K!==P.__cacheKey){nt[K]===void 0&&(nt[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),nt[K].usedTimes++;const Lt=nt[P.__cacheKey];Lt!==void 0&&(nt[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&M(b)),P.__cacheKey=K,P.__webglTexture=nt[K].texture}return B}function it(P,b,B){return Math.floor(Math.floor(P/B)/b)}function pt(P,b,B,$){const K=P.updateRanges;if(K.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,B,$,b.data);else{K.sort((lt,yt)=>lt.start-yt.start);let Lt=0;for(let lt=1;lt<K.length;lt++){const yt=K[Lt],Vt=K[lt],Ut=yt.start+yt.count,_t=it(Vt.start,b.width,4),jt=it(yt.start,b.width,4);Vt.start<=Ut+1&&_t===jt&&it(Vt.start+Vt.count-1,b.width,4)===_t?yt.count=Math.max(yt.count,Vt.start+Vt.count-yt.start):(++Lt,K[Lt]=Vt)}K.length=Lt+1;const ft=r.getParameter(r.UNPACK_ROW_LENGTH),It=r.getParameter(r.UNPACK_SKIP_PIXELS),Dt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let lt=0,yt=K.length;lt<yt;lt++){const Vt=K[lt],Ut=Math.floor(Vt.start/4),_t=Math.ceil(Vt.count/4),jt=Ut%b.width,U=Math.floor(Ut/b.width),ct=_t,mt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,jt),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),e.texSubImage2D(r.TEXTURE_2D,0,jt,U,ct,mt,B,$,b.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ft),r.pixelStorei(r.UNPACK_SKIP_PIXELS,It),r.pixelStorei(r.UNPACK_SKIP_ROWS,Dt)}}function V(P,b,B){let $=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=r.TEXTURE_3D);const nt=Z(P,b),K=b.source;e.bindTexture($,P.__webglTexture,r.TEXTURE0+B);const Lt=n.get(K);if(K.version!==Lt.__version||nt===!0){e.activeTexture(r.TEXTURE0+B);const ft=ee.getPrimaries(ee.workingColorSpace),It=b.colorSpace===Tn?null:ee.getPrimaries(b.colorSpace),Dt=b.colorSpace===Tn||ft===It?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let lt=x(b.image,!1,i.maxTextureSize);lt=ne(b,lt);const yt=s.convert(b.format,b.colorSpace),Vt=s.convert(b.type);let Ut=y(b.internalFormat,yt,Vt,b.colorSpace,b.isVideoTexture);bt($,b);let _t;const jt=b.mipmaps,U=b.isVideoTexture!==!0,ct=Lt.__version===void 0||nt===!0,mt=K.dataReady,Et=E(b,lt);if(b.isDepthTexture)Ut=_(b.format===cr,b.type),ct&&(U?e.texStorage2D(r.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Ut,lt.width,lt.height,0,yt,Vt,null));else if(b.isDataTexture)if(jt.length>0){U&&ct&&e.texStorage2D(r.TEXTURE_2D,Et,Ut,jt[0].width,jt[0].height);for(let rt=0,J=jt.length;rt<J;rt++)_t=jt[rt],U?mt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,_t.width,_t.height,yt,Vt,_t.data):e.texImage2D(r.TEXTURE_2D,rt,Ut,_t.width,_t.height,0,yt,Vt,_t.data);b.generateMipmaps=!1}else U?(ct&&e.texStorage2D(r.TEXTURE_2D,Et,Ut,lt.width,lt.height),mt&&pt(b,lt,yt,Vt)):e.texImage2D(r.TEXTURE_2D,0,Ut,lt.width,lt.height,0,yt,Vt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&ct&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,Ut,jt[0].width,jt[0].height,lt.depth);for(let rt=0,J=jt.length;rt<J;rt++)if(_t=jt[rt],b.format!==vn)if(yt!==null)if(U){if(mt)if(b.layerUpdates.size>0){const Ct=$c(_t.width,_t.height,b.format,b.type);for(const Yt of b.layerUpdates){const ve=_t.data.subarray(Yt*Ct/_t.data.BYTES_PER_ELEMENT,(Yt+1)*Ct/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,Yt,_t.width,_t.height,1,yt,ve)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,lt.depth,yt,_t.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,rt,Ut,_t.width,_t.height,lt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?mt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,lt.depth,yt,Vt,_t.data):e.texImage3D(r.TEXTURE_2D_ARRAY,rt,Ut,_t.width,_t.height,lt.depth,0,yt,Vt,_t.data)}else{U&&ct&&e.texStorage2D(r.TEXTURE_2D,Et,Ut,jt[0].width,jt[0].height);for(let rt=0,J=jt.length;rt<J;rt++)_t=jt[rt],b.format!==vn?yt!==null?U?mt&&e.compressedTexSubImage2D(r.TEXTURE_2D,rt,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(r.TEXTURE_2D,rt,Ut,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?mt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,_t.width,_t.height,yt,Vt,_t.data):e.texImage2D(r.TEXTURE_2D,rt,Ut,_t.width,_t.height,0,yt,Vt,_t.data)}else if(b.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,Ut,lt.width,lt.height,lt.depth),mt)if(b.layerUpdates.size>0){const rt=$c(lt.width,lt.height,b.format,b.type);for(const J of b.layerUpdates){const Ct=lt.data.subarray(J*rt/lt.data.BYTES_PER_ELEMENT,(J+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,lt.width,lt.height,1,yt,Vt,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,Vt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,yt,Vt,lt.data);else if(b.isData3DTexture)U?(ct&&e.texStorage3D(r.TEXTURE_3D,Et,Ut,lt.width,lt.height,lt.depth),mt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,Vt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,yt,Vt,lt.data);else if(b.isFramebufferTexture){if(ct)if(U)e.texStorage2D(r.TEXTURE_2D,Et,Ut,lt.width,lt.height);else{let rt=lt.width,J=lt.height;for(let Ct=0;Ct<Et;Ct++)e.texImage2D(r.TEXTURE_2D,Ct,Ut,rt,J,0,yt,Vt,null),rt>>=1,J>>=1}}else if(jt.length>0){if(U&&ct){const rt=ue(jt[0]);e.texStorage2D(r.TEXTURE_2D,Et,Ut,rt.width,rt.height)}for(let rt=0,J=jt.length;rt<J;rt++)_t=jt[rt],U?mt&&e.texSubImage2D(r.TEXTURE_2D,rt,0,0,yt,Vt,_t):e.texImage2D(r.TEXTURE_2D,rt,Ut,yt,Vt,_t);b.generateMipmaps=!1}else if(U){if(ct){const rt=ue(lt);e.texStorage2D(r.TEXTURE_2D,Et,Ut,rt.width,rt.height)}mt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Vt,lt)}else e.texImage2D(r.TEXTURE_2D,0,Ut,yt,Vt,lt);g(b)&&p($),Lt.__version=K.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function q(P,b,B){if(b.image.length!==6)return;const $=Z(P,b),nt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+B);const K=n.get(nt);if(nt.version!==K.__version||$===!0){e.activeTexture(r.TEXTURE0+B);const Lt=ee.getPrimaries(ee.workingColorSpace),ft=b.colorSpace===Tn?null:ee.getPrimaries(b.colorSpace),It=b.colorSpace===Tn||Lt===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,yt=[];for(let J=0;J<6;J++)!Dt&&!lt?yt[J]=x(b.image[J],!0,i.maxCubemapSize):yt[J]=lt?b.image[J].image:b.image[J],yt[J]=ne(b,yt[J]);const Vt=yt[0],Ut=s.convert(b.format,b.colorSpace),_t=s.convert(b.type),jt=y(b.internalFormat,Ut,_t,b.colorSpace),U=b.isVideoTexture!==!0,ct=K.__version===void 0||$===!0,mt=nt.dataReady;let Et=E(b,Vt);bt(r.TEXTURE_CUBE_MAP,b);let rt;if(Dt){U&&ct&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,jt,Vt.width,Vt.height);for(let J=0;J<6;J++){rt=yt[J].mipmaps;for(let Ct=0;Ct<rt.length;Ct++){const Yt=rt[Ct];b.format!==vn?Ut!==null?U?mt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,0,0,Yt.width,Yt.height,Ut,Yt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,0,0,Yt.width,Yt.height,Ut,_t,Yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct,jt,Yt.width,Yt.height,0,Ut,_t,Yt.data)}}}else{if(rt=b.mipmaps,U&&ct){rt.length>0&&Et++;const J=ue(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,jt,J.width,J.height)}for(let J=0;J<6;J++)if(lt){U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,yt[J].width,yt[J].height,Ut,_t,yt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,yt[J].width,yt[J].height,0,Ut,_t,yt[J].data);for(let Ct=0;Ct<rt.length;Ct++){const ve=rt[Ct].image[J].image;U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,0,0,ve.width,ve.height,Ut,_t,ve.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,jt,ve.width,ve.height,0,Ut,_t,ve.data)}}else{U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,_t,yt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,Ut,_t,yt[J]);for(let Ct=0;Ct<rt.length;Ct++){const Yt=rt[Ct];U?mt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,0,0,Ut,_t,Yt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ct+1,jt,Ut,_t,Yt.image[J])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),K.__version=nt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ot(P,b,B,$,nt,K){const Lt=s.convert(B.format,B.colorSpace),ft=s.convert(B.type),It=y(B.internalFormat,Lt,ft,B.colorSpace),Dt=n.get(b),lt=n.get(B);if(lt.__renderTarget=b,!Dt.__hasExternalTextures){const yt=Math.max(1,b.width>>K),Vt=Math.max(1,b.height>>K);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,It,yt,Vt,b.depth,0,Lt,ft,null):e.texImage2D(nt,K,It,yt,Vt,0,Lt,ft,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),dt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,nt,lt.__webglTexture,0,ie(b)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,nt,lt.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function St(P,b,B){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const $=b.depthTexture,nt=$&&$.isDepthTexture?$.type:null,K=_(b.stencilBuffer,nt),Lt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=ie(b);dt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,K,b.width,b.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,K,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,K,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Lt,r.RENDERBUFFER,P)}else{const $=b.textures;for(let nt=0;nt<$.length;nt++){const K=$[nt],Lt=s.convert(K.format,K.colorSpace),ft=s.convert(K.type),It=y(K.internalFormat,Lt,ft,K.colorSpace),Dt=ie(b);B&&dt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,It,b.width,b.height):dt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Dt,It,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,It,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ht(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const nt=$.__webglTexture,K=ie(b);if(b.depthTexture.format===lr)dt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(b.depthTexture.format===cr)dt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ft(P){const b=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",nt)};$.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=$}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?ht(b.__webglFramebuffer[0],P):ht(b.__webglFramebuffer,P)}else if(B){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=r.createRenderbuffer(),St(b.__webglDepthbuffer[$],P,!1);else{const nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,K)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),St(b.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,K)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Gt(P,b,B){const $=n.get(P);b!==void 0&&ot($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Ft(P)}function I(P){const b=P.texture,B=n.get(P),$=n.get(b);P.addEventListener("dispose",R);const nt=P.textures,K=P.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=b.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[ft]=[];for(let It=0;It<b.mipmaps.length;It++)B.__webglFramebuffer[ft][It]=r.createFramebuffer()}else B.__webglFramebuffer[ft]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)B.__webglFramebuffer[ft]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(Lt)for(let ft=0,It=nt.length;ft<It;ft++){const Dt=n.get(nt[ft]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&dt(P)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){const It=nt[ft];B.__webglColorRenderbuffer[ft]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[ft]);const Dt=s.convert(It.format,It.colorSpace),lt=s.convert(It.type),yt=y(It.internalFormat,Dt,lt,It.colorSpace,P.isXRRenderTarget===!0),Vt=ie(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt,yt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,B.__webglColorRenderbuffer[ft])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),St(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),bt(r.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)ot(B.__webglFramebuffer[ft][It],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It);else ot(B.__webglFramebuffer[ft],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ft=0,It=nt.length;ft<It;ft++){const Dt=nt[ft],lt=n.get(Dt);let yt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,lt.__webglTexture),bt(yt,Dt),ot(B.__webglFramebuffer,P,Dt,r.COLOR_ATTACHMENT0+ft,yt,0),g(Dt)&&p(yt)}e.unbindTexture()}else{let ft=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,$.__webglTexture),bt(ft,b),b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)ot(B.__webglFramebuffer[It],P,b,r.COLOR_ATTACHMENT0,ft,It);else ot(B.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,ft,0);g(b)&&p(ft),e.unbindTexture()}P.depthBuffer&&Ft(P)}function Zt(P){const b=P.textures;for(let B=0,$=b.length;B<$;B++){const nt=b[B];if(g(nt)){const K=v(P),Lt=n.get(nt).__webglTexture;e.bindTexture(K,Lt),p(K),e.unbindTexture()}}}const Bt=[],Pt=[];function xt(P){if(P.samples>0){if(dt(P)===!1){const b=P.textures,B=P.width,$=P.height;let nt=r.COLOR_BUFFER_BIT;const K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Lt=n.get(P),ft=b.length>1;if(ft)for(let Dt=0;Dt<b.length;Dt++)e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const It=P.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),ft){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const lt=n.get(b[Dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,lt,0)}r.blitFramebuffer(0,0,B,$,0,0,B,$,nt,r.NEAREST),c===!0&&(Bt.length=0,Pt.length=0,Bt.push(r.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Bt.push(K),Pt.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Pt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ft)for(let Dt=0;Dt<b.length;Dt++){e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const lt=n.get(b[Dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Dt,r.TEXTURE_2D,lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function ie(P){return Math.min(i.maxSamples,P.samples)}function dt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(P){const b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function ne(P,b){const B=P.colorSpace,$=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==$e&&B!==Tn&&(ee.getTransfer(B)===ge?($!==vn||nt!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=Gt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=dt}function j1(r,t){function e(n,i=Tn){let s;const a=ee.getTransfer(i);if(n===kn)return r.UNSIGNED_BYTE;if(n===Al)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===ad)return r.BYTE;if(n===od)return r.SHORT;if(n===ar)return r.UNSIGNED_SHORT;if(n===Tl)return r.INT;if(n===Bi)return r.UNSIGNED_INT;if(n===cn)return r.FLOAT;if(n===ei)return r.HALF_FLOAT;if(n===hd)return r.ALPHA;if(n===dd)return r.RGB;if(n===vn)return r.RGBA;if(n===lr)return r.DEPTH_COMPONENT;if(n===cr)return r.DEPTH_STENCIL;if(n===Cl)return r.RED;if(n===Pl)return r.RED_INTEGER;if(n===ud)return r.RG;if(n===Ll)return r.RG_INTEGER;if(n===Il)return r.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Oo||n===zo||n===Ho)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Go||n===Wo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vo||n===Go)return a===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xo||n===qo||n===Yo||n===Ko||n===jo||n===Zo||n===$o||n===Qo||n===Jo||n===tl||n===el||n===nl||n===il||n===sl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===al||n===ol)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===rl)return a===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===cl||n===hl||n===dl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ll)return s.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Q1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Id(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ze({vertexShader:Z1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J1 extends Ps{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Q1,p={},v=e.getContextAttributes();let y=null,_=null;const E=[],A=[],R=new ut;let L=null;const M=new qe;M.viewport=new oe;const S=new qe;S.viewport=new oe;const C=[M,S],D=new cp;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=E[V];return q===void 0&&(q=new ja,E[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=E[V];return q===void 0&&(q=new ja,E[V]=q),q.getGripSpace()},this.getHand=function(V){let q=E[V];return q===void 0&&(q=new ja,E[V]=q),q.getHandSpace()};function z(V){const q=A.indexOf(V.inputSource);if(q===-1)return;const ot=E[q];ot!==void 0&&(ot.update(V.inputSource,V.frame,l||a),ot.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Y);for(let V=0;V<E.length;V++){const q=A[V];q!==null&&(A[V]=null,E[V].disconnect(q))}k=null,H=null,g.reset();for(const V in p)delete p[V];t.setRenderTarget(y),f=null,u=null,d=null,i=null,_=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,St=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?cr:lr,St=v.stencil?or:Bi);const Ft={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ft),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new hn(u.textureWidth,u.textureHeight,{format:vn,type:kn,depthTexture:new Ld(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new hn(f.framebufferWidth,f.framebufferHeight,{format:vn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),pt.setContext(i),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(V){for(let q=0;q<V.removed.length;q++){const ot=V.removed[q],St=A.indexOf(ot);St>=0&&(A[St]=null,E[St].disconnect(ot))}for(let q=0;q<V.added.length;q++){const ot=V.added[q];let St=A.indexOf(ot);if(St===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=A.length){A.push(ot),St=Ft;break}else if(A[Ft]===null){A[Ft]=ot,St=Ft;break}if(St===-1)break}const ht=E[St];ht&&ht.connect(ot)}}const O=new w,tt=new w;function st(V,q,ot){O.setFromMatrixPosition(q.matrixWorld),tt.setFromMatrixPosition(ot.matrixWorld);const St=O.distanceTo(tt),ht=q.projectionMatrix.elements,Ft=ot.projectionMatrix.elements,Gt=ht[14]/(ht[10]-1),I=ht[14]/(ht[10]+1),Zt=(ht[9]+1)/ht[5],Bt=(ht[9]-1)/ht[5],Pt=(ht[8]-1)/ht[0],xt=(Ft[8]+1)/Ft[0],ie=Gt*Pt,dt=Gt*xt,Rt=St/(-Pt+xt),ne=Rt*-Pt;if(q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ne),V.translateZ(Rt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ht[10]===-1)V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const ue=Gt+Rt,P=I+Rt,b=ie-ne,B=dt+(St-ne),$=Zt*I/P*ue,nt=Bt*I/P*ue;V.projectionMatrix.makePerspective(b,B,$,nt,ue,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function et(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let q=V.near,ot=V.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),D.near=S.near=M.near=q,D.far=S.far=M.far=ot,(k!==D.near||H!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,H=D.far),D.layers.mask=V.layers.mask|6,M.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;const St=V.parent,ht=D.cameras;et(D,St);for(let Ft=0;Ft<ht.length;Ft++)et(ht[Ft],St);ht.length===2?st(D,M,S):D.projectionMatrix.copy(M.projectionMatrix),bt(V,D,St)};function bt(V,q,ot){ot===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(ot.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Es*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(V){return p[V]};let Z=null;function it(V,q){if(h=q.getViewerPose(l||a),m=q,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let St=!1;ot.length!==D.cameras.length&&(D.cameras.length=0,St=!0);for(let I=0;I<ot.length;I++){const Zt=ot[I];let Bt=null;if(f!==null)Bt=f.getViewport(Zt);else{const xt=d.getViewSubImage(u,Zt);Bt=xt.viewport,I===0&&(t.setRenderTargetTextures(_,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(_))}let Pt=C[I];Pt===void 0&&(Pt=new qe,Pt.layers.enable(I),Pt.viewport=new oe,C[I]=Pt),Pt.matrix.fromArray(Zt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Zt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),I===0&&(D.matrix.copy(Pt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),St===!0&&D.cameras.push(Pt)}const ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const I=d.getDepthInformation(ot[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let I=0;I<ot.length;I++){const Zt=ot[I].camera;if(Zt){let Bt=p[Zt];Bt||(Bt=new Id,p[Zt]=Bt);const Pt=d.getCameraImage(Zt);Bt.sourceTexture=Pt}}}}for(let ot=0;ot<E.length;ot++){const St=A[ot],ht=E[ot];St!==null&&ht!==void 0&&ht.update(St,q,l||a)}Z&&Z(V,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}const pt=new Bd;pt.setAnimationLoop(it),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}}const Ti=new dn,tx=new qt;function ex(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Md(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,Ti.copy(_),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),g.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(Ti)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nx(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=i[v.id];_===void 0&&(m(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));const E=y.program;n.updateUBOMapping(v,E);const A=t.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function h(v){const y=d();v.__bindingPointIndex=y;const _=r.createBuffer(),E=v.__size,A=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,E,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=i[v.id],_=v.uniforms,E=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,S=L.length;M<S;M++){const C=L[M];if(f(C,A,M,E)===!0){const D=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let z=0;z<k.length;z++){const G=k[z],Y=x(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,D+H,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,y,_,E){const A=v.value,R=y+"_"+_;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{const L=E[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return E[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(v){const y=v.uniforms;let _=0;const E=16;for(let R=0,L=y.length;R<L;R++){const M=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,C=M.length;S<C;S++){const D=M[S],k=Array.isArray(D.value)?D.value:[D.value];for(let H=0,z=k.length;H<z;H++){const G=k[H],Y=x(G),O=_%E,tt=O%Y.boundary,st=O+tt;_+=tt,st!==0&&E-st<Y.storage&&(_+=E-st),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Y.storage}}}const A=_%E;return A>0&&(_+=E-A),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){const y=v.target;y.removeEventListener("dispose",g);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}class ix{constructor(t={}){const{canvas:e=of(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=we;let A=0,R=0,L=null,M=-1,S=null;const C=new oe,D=new oe;let k=null;const H=new Mt(0);let z=0,G=e.width,Y=e.height,O=1,tt=null,st=null;const et=new oe(0,0,G,Y),bt=new oe(0,0,G,Y);let Z=!1;const it=new zl;let pt=!1,V=!1;const q=new qt,ot=new w,St=new oe,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function Gt(){return L===null?O:1}let I=n;function Zt(T,N){return e.getContext(T,N)}try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wl}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",rt,!1),I===null){const N="webgl2";if(I=Zt(N,T),I===null)throw Zt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Bt,Pt,xt,ie,dt,Rt,ne,ue,P,b,B,$,nt,K,Lt,ft,It,Dt,lt,yt,Vt,Ut,_t,jt;function U(){Bt=new fg(I),Bt.init(),Ut=new j1(I,Bt),Pt=new ag(I,Bt,t,Ut),xt=new Y1(I,Bt),Pt.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),ie=new gg(I),dt=new U1,Rt=new K1(I,Bt,xt,dt,Pt,Ut,ie),ne=new lg(_),ue=new ug(_),P=new Sp(I),_t=new sg(I,P),b=new pg(I,P,ie,_t),B=new _g(I,b,P,ie),lt=new xg(I,Pt,Rt),ft=new og(dt),$=new D1(_,ne,ue,Bt,Pt,_t,ft),nt=new ex(_,dt),K=new F1,Lt=new V1(Bt),Dt=new ig(_,ne,ue,xt,B,f,c),It=new X1(_,B,Pt),jt=new nx(I,ie,Pt,xt),yt=new rg(I,Bt,ie),Vt=new mg(I,Bt,ie),ie.programs=$.programs,_.capabilities=Pt,_.extensions=Bt,_.properties=dt,_.renderLists=K,_.shadowMap=It,_.state=xt,_.info=ie}U();const ct=new J1(_,I);this.xr=ct,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=Bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(G,Y,!1))},this.getSize=function(T){return T.set(G,Y)},this.setSize=function(T,N,W=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,Y=N,e.width=Math.floor(T*O),e.height=Math.floor(N*O),W===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(G*O,Y*O).floor()},this.setDrawingBufferSize=function(T,N,W){G=T,Y=N,O=W,e.width=Math.floor(T*W),e.height=Math.floor(N*W),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(et)},this.setViewport=function(T,N,W,X){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,N,W,X),xt.viewport(C.copy(et).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(bt)},this.setScissor=function(T,N,W,X){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,N,W,X),xt.scissor(D.copy(bt).multiplyScalar(O).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(T){xt.setScissorTest(Z=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let X=0;if(T){let F=!1;if(L!==null){const at=L.texture.format;F=at===Il||at===Ll||at===Pl}if(F){const at=L.texture.type,vt=at===kn||at===Bi||at===ar||at===or||at===Al||at===Rl,Tt=Dt.getClearColor(),wt=Dt.getClearAlpha(),Ht=Tt.r,Wt=Tt.g,kt=Tt.b;vt?(m[0]=Ht,m[1]=Wt,m[2]=kt,m[3]=wt,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Ht,x[1]=Wt,x[2]=kt,x[3]=wt,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}N&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Dt.dispose(),K.dispose(),Lt.dispose(),dt.dispose(),ne.dispose(),ue.dispose(),B.dispose(),_t.dispose(),jt.dispose(),$.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",In),ct.removeEventListener("sessionend",Zl),vi.stop()};function mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=ie.autoReset,N=It.enabled,W=It.autoUpdate,X=It.needsUpdate,F=It.type;U(),ie.autoReset=T,It.enabled=N,It.autoUpdate=W,It.needsUpdate=X,It.type=F}function rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){const N=T.target;N.removeEventListener("dispose",J),Ct(N)}function Ct(T){Yt(T),dt.remove(T)}function Yt(T){const N=dt.get(T).programs;N!==void 0&&(N.forEach(function(W){$.releaseProgram(W)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,X,F,at){N===null&&(N=ht);const vt=F.isMesh&&F.matrixWorld.determinant()<0,Tt=$d(T,N,W,X,F);xt.setMaterial(X,vt);let wt=W.index,Ht=1;if(X.wireframe===!0){if(wt=b.getWireframeAttribute(W),wt===void 0)return;Ht=2}const Wt=W.drawRange,kt=W.attributes.position;let te=Wt.start*Ht,me=(Wt.start+Wt.count)*Ht;at!==null&&(te=Math.max(te,at.start*Ht),me=Math.min(me,(at.start+at.count)*Ht)),wt!==null?(te=Math.max(te,0),me=Math.min(me,wt.count)):kt!=null&&(te=Math.max(te,0),me=Math.min(me,kt.count));const Ce=me-te;if(Ce<0||Ce===1/0)return;_t.setup(F,X,Tt,W,wt);let be,_e=yt;if(wt!==null&&(be=P.get(wt),_e=Vt,_e.setIndex(be)),F.isMesh)X.wireframe===!0?(xt.setLineWidth(X.wireframeLinewidth*Gt()),_e.setMode(I.LINES)):_e.setMode(I.TRIANGLES);else if(F.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),xt.setLineWidth(Ot*Gt()),F.isLineSegments?_e.setMode(I.LINES):F.isLineLoop?_e.setMode(I.LINE_LOOP):_e.setMode(I.LINE_STRIP)}else F.isPoints?_e.setMode(I.POINTS):F.isSprite&&_e.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))_e.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ot=F._multiDrawStarts,Te=F._multiDrawCounts,se=F._multiDrawCount,en=wt?P.get(wt).bytesPerElement:1,Gi=dt.get(X).currentProgram.getUniforms();for(let nn=0;nn<se;nn++)Gi.setValue(I,"_gl_DrawID",nn),_e.render(Ot[nn]/en,Te[nn])}else if(F.isInstancedMesh)_e.renderInstances(te,Ce,F.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Ot);_e.renderInstances(te,Ce,Te)}else _e.render(te,Ce)};function ve(T,N,W){T.transparent===!0&&T.side===Ie&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,Mr(T,N,W),T.side=ti,T.needsUpdate=!0,Mr(T,N,W),T.side=Ie):Mr(T,N,W)}this.compile=function(T,N,W=null){W===null&&(W=T),p=Lt.get(W),p.init(N),y.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==W&&T.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const at=F.material;if(at)if(Array.isArray(at))for(let vt=0;vt<at.length;vt++){const Tt=at[vt];ve(Tt,W,F),X.add(Tt)}else ve(at,W,F),X.add(at)}),p=y.pop(),X},this.compileAsync=function(T,N,W=null){const X=this.compile(T,N,W);return new Promise(F=>{function at(){if(X.forEach(function(vt){dt.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){F(T);return}setTimeout(at,10)}Bt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let le=null;function Hn(T){le&&le(T)}function In(){vi.stop()}function Zl(){vi.start()}const vi=new Bd;vi.setAnimationLoop(Hn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(T){le=T,ct.setAnimationLoop(T),T===null?vi.stop():vi.start()},ct.addEventListener("sessionstart",In),ct.addEventListener("sessionend",Zl),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(N),N=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,N,L),p=Lt.get(T,y.length),p.init(N),y.push(p),q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),it.setFromProjectionMatrix(q,Fn,N.reversedDepth),V=this.localClippingEnabled,pt=ft.init(this.clippingPlanes,V),g=K.get(T,v.length),g.init(),v.push(g),ct.enabled===!0&&ct.isPresenting===!0){const at=_.xr.getDepthSensingMesh();at!==null&&Ta(at,N,-1/0,_.sortObjects)}Ta(T,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(tt,st),Ft=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ft&&Dt.addToRenderList(g,T),this.info.render.frame++,pt===!0&&ft.beginShadows();const W=p.state.shadowsArray;It.render(W,T,N),pt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){const at=N.cameras;if(F.length>0)for(let vt=0,Tt=at.length;vt<Tt;vt++){const wt=at[vt];Ql(X,F,T,wt)}Ft&&Dt.render(T);for(let vt=0,Tt=at.length;vt<Tt;vt++){const wt=at[vt];$l(g,T,wt,wt.viewport)}}else F.length>0&&Ql(X,F,T,N),Ft&&Dt.render(T),$l(g,T,N);L!==null&&R===0&&(Rt.updateMultisampleRenderTarget(L),Rt.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(_,T,N),_t.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],pt===!0&&ft.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ta(T,N,W,X){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||it.intersectsSprite(T)){X&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);const vt=B.update(T),Tt=T.material;Tt.visible&&g.push(T,vt,Tt,W,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||it.intersectsObject(T))){const vt=B.update(T),Tt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),St.copy(vt.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(Tt)){const wt=vt.groups;for(let Ht=0,Wt=wt.length;Ht<Wt;Ht++){const kt=wt[Ht],te=Tt[kt.materialIndex];te&&te.visible&&g.push(T,vt,te,W,St.z,kt)}}else Tt.visible&&g.push(T,vt,Tt,W,St.z,null)}}const at=T.children;for(let vt=0,Tt=at.length;vt<Tt;vt++)Ta(at[vt],N,W,X)}function $l(T,N,W,X){const F=T.opaque,at=T.transmissive,vt=T.transparent;p.setupLightsView(W),pt===!0&&ft.setGlobalState(_.clippingPlanes,W),X&&xt.viewport(C.copy(X)),F.length>0&&vr(F,N,W),at.length>0&&vr(at,N,W),vt.length>0&&vr(vt,N,W),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Ql(T,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new hn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?ei:kn,minFilter:Zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const at=p.state.transmissionRenderTarget[X.id],vt=X.viewport||C;at.setSize(vt.z*_.transmissionResolutionScale,vt.w*_.transmissionResolutionScale);const Tt=_.getRenderTarget(),wt=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(H),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Ft&&Dt.render(W);const Wt=_.toneMapping;_.toneMapping=Bn;const kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),pt===!0&&ft.setGlobalState(_.clippingPlanes,X),vr(T,W,X),Rt.updateMultisampleRenderTarget(at),Rt.updateRenderTargetMipmap(at),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let me=0,Ce=N.length;me<Ce;me++){const be=N[me],_e=be.object,Ot=be.geometry,Te=be.material,se=be.group;if(Te.side===Ie&&_e.layers.test(X.layers)){const en=Te.side;Te.side=Ke,Te.needsUpdate=!0,Jl(_e,W,X,Ot,Te,se),Te.side=en,Te.needsUpdate=!0,te=!0}}te===!0&&(Rt.updateMultisampleRenderTarget(at),Rt.updateRenderTargetMipmap(at))}_.setRenderTarget(Tt,wt,Ht),_.setClearColor(H,z),kt!==void 0&&(X.viewport=kt),_.toneMapping=Wt}function vr(T,N,W){const X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,at=T.length;F<at;F++){const vt=T[F],Tt=vt.object,wt=vt.geometry,Ht=vt.group;let Wt=vt.material;Wt.allowOverride===!0&&X!==null&&(Wt=X),Tt.layers.test(W.layers)&&Jl(Tt,N,W,wt,Wt,Ht)}}function Jl(T,N,W,X,F,at){T.onBeforeRender(_,N,W,X,F,at),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(_,N,W,X,T,at),F.transparent===!0&&F.side===Ie&&F.forceSinglePass===!1?(F.side=Ke,F.needsUpdate=!0,_.renderBufferDirect(W,N,X,F,T,at),F.side=ti,F.needsUpdate=!0,_.renderBufferDirect(W,N,X,F,T,at),F.side=Ie):_.renderBufferDirect(W,N,X,F,T,at),T.onAfterRender(_,N,W,X,F,at)}function Mr(T,N,W){N.isScene!==!0&&(N=ht);const X=dt.get(T),F=p.state.lights,at=p.state.shadowsArray,vt=F.state.version,Tt=$.getParameters(T,F.state,at,N,W),wt=$.getProgramCacheKey(Tt);let Ht=X.programs;X.environment=T.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(T.isMeshStandardMaterial?ue:ne).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",J),Ht=new Map,X.programs=Ht);let Wt=Ht.get(wt);if(Wt!==void 0){if(X.currentProgram===Wt&&X.lightsStateVersion===vt)return ec(T,Tt),Wt}else Tt.uniforms=$.getUniforms(T),T.onBeforeCompile(Tt,_),Wt=$.acquireProgram(Tt,wt),Ht.set(wt,Wt),X.uniforms=Tt.uniforms;const kt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=ft.uniform),ec(T,Tt),X.needsLights=Jd(T),X.lightsStateVersion=vt,X.needsLights&&(kt.ambientLightColor.value=F.state.ambient,kt.lightProbe.value=F.state.probe,kt.directionalLights.value=F.state.directional,kt.directionalLightShadows.value=F.state.directionalShadow,kt.spotLights.value=F.state.spot,kt.spotLightShadows.value=F.state.spotShadow,kt.rectAreaLights.value=F.state.rectArea,kt.ltc_1.value=F.state.rectAreaLTC1,kt.ltc_2.value=F.state.rectAreaLTC2,kt.pointLights.value=F.state.point,kt.pointLightShadows.value=F.state.pointShadow,kt.hemisphereLights.value=F.state.hemi,kt.directionalShadowMap.value=F.state.directionalShadowMap,kt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,kt.spotShadowMap.value=F.state.spotShadowMap,kt.spotLightMatrix.value=F.state.spotLightMatrix,kt.spotLightMap.value=F.state.spotLightMap,kt.pointShadowMap.value=F.state.pointShadowMap,kt.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Wt,X.uniformsList=null,Wt}function tc(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=da.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function ec(T,N){const W=dt.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function $d(T,N,W,X,F){N.isScene!==!0&&(N=ht),Rt.resetTextureUnits();const at=N.fog,vt=X.isMeshStandardMaterial?N.environment:null,Tt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:$e,wt=(X.isMeshStandardMaterial?ue:ne).get(X.envMap||vt),Ht=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),kt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,me=!!W.morphAttributes.color;let Ce=Bn;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ce=_.toneMapping);const be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=be!==void 0?be.length:0,Ot=dt.get(X),Te=p.state.lights;if(pt===!0&&(V===!0||T!==S)){const Ge=T===S&&X.id===M;ft.setState(X,T,Ge)}let se=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Te.state.version||Ot.outputColorSpace!==Tt||F.isBatchedMesh&&Ot.batching===!1||!F.isBatchedMesh&&Ot.batching===!0||F.isBatchedMesh&&Ot.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ot.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ot.instancing===!1||!F.isInstancedMesh&&Ot.instancing===!0||F.isSkinnedMesh&&Ot.skinning===!1||!F.isSkinnedMesh&&Ot.skinning===!0||F.isInstancedMesh&&Ot.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ot.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ot.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ot.instancingMorph===!1&&F.morphTexture!==null||Ot.envMap!==wt||X.fog===!0&&Ot.fog!==at||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ft.numPlanes||Ot.numIntersection!==ft.numIntersection)||Ot.vertexAlphas!==Ht||Ot.vertexTangents!==Wt||Ot.morphTargets!==kt||Ot.morphNormals!==te||Ot.morphColors!==me||Ot.toneMapping!==Ce||Ot.morphTargetsCount!==_e)&&(se=!0):(se=!0,Ot.__version=X.version);let en=Ot.currentProgram;se===!0&&(en=Mr(X,N,F));let Gi=!1,nn=!1,Fs=!1;const Ae=en.getUniforms(),un=Ot.uniforms;if(xt.useProgram(en.program)&&(Gi=!0,nn=!0,Fs=!0),X.id!==M&&(M=X.id,nn=!0),Gi||S!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ae.setValue(I,"projectionMatrix",T.projectionMatrix),Ae.setValue(I,"viewMatrix",T.matrixWorldInverse);const Qe=Ae.map.cameraPosition;Qe!==void 0&&Qe.setValue(I,ot.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&Ae.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ae.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,nn=!0,Fs=!0)}if(F.isSkinnedMesh){Ae.setOptional(I,F,"bindMatrix"),Ae.setOptional(I,F,"bindMatrixInverse");const Ge=F.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ae.setValue(I,"boneTexture",Ge.boneTexture,Rt))}F.isBatchedMesh&&(Ae.setOptional(I,F,"batchingTexture"),Ae.setValue(I,"batchingTexture",F._matricesTexture,Rt),Ae.setOptional(I,F,"batchingIdTexture"),Ae.setValue(I,"batchingIdTexture",F._indirectTexture,Rt),Ae.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Ae.setValue(I,"batchingColorTexture",F._colorsTexture,Rt));const fn=W.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&lt.update(F,W,en),(nn||Ot.receiveShadow!==F.receiveShadow)&&(Ot.receiveShadow=F.receiveShadow,Ae.setValue(I,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=wt,un.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),nn&&(Ae.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Qd(un,Fs),at&&X.fog===!0&&nt.refreshFogUniforms(un,at),nt.refreshMaterialUniforms(un,X,O,Y,p.state.transmissionRenderTarget[T.id]),da.upload(I,tc(Ot),un,Rt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(da.upload(I,tc(Ot),un,Rt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ae.setValue(I,"center",F.center),Ae.setValue(I,"modelViewMatrix",F.modelViewMatrix),Ae.setValue(I,"normalMatrix",F.normalMatrix),Ae.setValue(I,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ge=X.uniformsGroups;for(let Qe=0,Aa=Ge.length;Qe<Aa;Qe++){const Mi=Ge[Qe];jt.update(Mi,en),jt.bind(Mi,en)}}return en}function Qd(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Jd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,N,W){const X=dt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),dt.get(T.texture).__webglTexture=N,dt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){const W=dt.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};const tu=I.createFramebuffer();this.setRenderTarget=function(T,N=0,W=0){L=T,A=N,R=W;let X=!0,F=null,at=!1,vt=!1;if(T){const wt=dt.get(T);if(wt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)Rt.setupRenderTarget(T);else if(wt.__hasExternalTextures)Rt.rebindTextures(T,dt.get(T.texture).__webglTexture,dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const kt=T.depthTexture;if(wt.__boundDepthTexture!==kt){if(kt!==null&&dt.has(kt)&&(T.width!==kt.image.width||T.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(T)}}const Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(vt=!0);const Wt=dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?F=Wt[N][W]:F=Wt[N],at=!0):T.samples>0&&Rt.useMultisampledRTT(T)===!1?F=dt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?F=Wt[W]:F=Wt,C.copy(T.viewport),D.copy(T.scissor),k=T.scissorTest}else C.copy(et).multiplyScalar(O).floor(),D.copy(bt).multiplyScalar(O).floor(),k=Z;if(W!==0&&(F=tu),xt.bindFramebuffer(I.FRAMEBUFFER,F)&&X&&xt.drawBuffers(T,F),xt.viewport(C),xt.scissor(D),xt.setScissorTest(k),at){const wt=dt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,wt.__webglTexture,W)}else if(vt){const wt=N;for(let Ht=0;Ht<T.textures.length;Ht++){const Wt=dt.get(T.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,W,wt)}}else if(T!==null&&W!==0){const wt=dt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wt.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(T,N,W,X,F,at,vt,Tt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(wt=wt[vt]),wt){xt.bindFramebuffer(I.FRAMEBUFFER,wt);try{const Ht=T.textures[Tt],Wt=Ht.format,kt=Ht.type;if(!Pt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-X&&W>=0&&W<=T.height-F&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Tt),I.readPixels(N,W,X,F,Ut.convert(Wt),Ut.convert(kt),at))}finally{const Ht=L!==null?dt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(I.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,X,F,at,vt,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(wt=wt[vt]),wt)if(N>=0&&N<=T.width-X&&W>=0&&W<=T.height-F){xt.bindFramebuffer(I.FRAMEBUFFER,wt);const Ht=T.textures[Tt],Wt=Ht.format,kt=Ht.type;if(!Pt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Tt),I.readPixels(N,W,X,F,Ut.convert(Wt),Ut.convert(kt),0);const me=L!==null?dt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(I.FRAMEBUFFER,me);const Ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await lf(I,Ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.deleteBuffer(te),I.deleteSync(Ce),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){const X=Math.pow(2,-W),F=Math.floor(T.image.width*X),at=Math.floor(T.image.height*X),vt=N!==null?N.x:0,Tt=N!==null?N.y:0;Rt.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,vt,Tt,F,at),xt.unbindTexture()};const eu=I.createFramebuffer(),nu=I.createFramebuffer();this.copyTextureToTexture=function(T,N,W=null,X=null,F=0,at=null){at===null&&(F!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=F,F=0):at=0);let vt,Tt,wt,Ht,Wt,kt,te,me,Ce;const be=T.isCompressedTexture?T.mipmaps[at]:T.image;if(W!==null)vt=W.max.x-W.min.x,Tt=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,Ht=W.min.x,Wt=W.min.y,kt=W.isBox3?W.min.z:0;else{const fn=Math.pow(2,-F);vt=Math.floor(be.width*fn),Tt=Math.floor(be.height*fn),T.isDataArrayTexture?wt=be.depth:T.isData3DTexture?wt=Math.floor(be.depth*fn):wt=1,Ht=0,Wt=0,kt=0}X!==null?(te=X.x,me=X.y,Ce=X.z):(te=0,me=0,Ce=0);const _e=Ut.convert(N.format),Ot=Ut.convert(N.type);let Te;N.isData3DTexture?(Rt.setTexture3D(N,0),Te=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Rt.setTexture2DArray(N,0),Te=I.TEXTURE_2D_ARRAY):(Rt.setTexture2D(N,0),Te=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const se=I.getParameter(I.UNPACK_ROW_LENGTH),en=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Gi=I.getParameter(I.UNPACK_SKIP_PIXELS),nn=I.getParameter(I.UNPACK_SKIP_ROWS),Fs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,be.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kt);const Ae=T.isDataArrayTexture||T.isData3DTexture,un=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const fn=dt.get(T),Ge=dt.get(N),Qe=dt.get(fn.__renderTarget),Aa=dt.get(Ge.__renderTarget);xt.bindFramebuffer(I.READ_FRAMEBUFFER,Qe.__webglFramebuffer),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Aa.__webglFramebuffer);for(let Mi=0;Mi<wt;Mi++)Ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(T).__webglTexture,F,kt+Mi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(N).__webglTexture,at,Ce+Mi)),I.blitFramebuffer(Ht,Wt,vt,Tt,te,me,vt,Tt,I.DEPTH_BUFFER_BIT,I.NEAREST);xt.bindFramebuffer(I.READ_FRAMEBUFFER,null),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||dt.has(T)){const fn=dt.get(T),Ge=dt.get(N);xt.bindFramebuffer(I.READ_FRAMEBUFFER,eu),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,nu);for(let Qe=0;Qe<wt;Qe++)Ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,F,kt+Qe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,F),un?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ge.__webglTexture,at,Ce+Qe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ge.__webglTexture,at),F!==0?I.blitFramebuffer(Ht,Wt,vt,Tt,te,me,vt,Tt,I.COLOR_BUFFER_BIT,I.NEAREST):un?I.copyTexSubImage3D(Te,at,te,me,Ce+Qe,Ht,Wt,vt,Tt):I.copyTexSubImage2D(Te,at,te,me,Ht,Wt,vt,Tt);xt.bindFramebuffer(I.READ_FRAMEBUFFER,null),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else un?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Te,at,te,me,Ce,vt,Tt,wt,_e,Ot,be.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Te,at,te,me,Ce,vt,Tt,wt,_e,be.data):I.texSubImage3D(Te,at,te,me,Ce,vt,Tt,wt,_e,Ot,be):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,at,te,me,vt,Tt,_e,Ot,be.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,at,te,me,be.width,be.height,_e,be.data):I.texSubImage2D(I.TEXTURE_2D,at,te,me,vt,Tt,_e,Ot,be);I.pixelStorei(I.UNPACK_ROW_LENGTH,se),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,en),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gi),I.pixelStorei(I.UNPACK_SKIP_ROWS,nn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fs),at===0&&N.generateMipmaps&&I.generateMipmap(Te),xt.unbindTexture()},this.initRenderTarget=function(T){dt.get(T).__webglFramebuffer===void 0&&Rt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Rt.setTextureCube(T,0):T.isData3DTexture?Rt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Rt.setTexture2DArray(T,0):Rt.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,xt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const sx=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","KeyH","KeyX","ShiftLeft","ShiftRight","Space","Tab"]);class rx{constructor(t){this.element=t,window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("mousedown",this.handleMouseDown),document.addEventListener("mouseup",this.handleMouseUp),document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError),this.element.addEventListener("contextmenu",this.handleContextMenu),this.element.addEventListener("mouseleave",this.handleMouseLeave)}element;keys=new Set;pressed=new Set;buttons=new Set;deltaX=0;deltaY=0;pointerNx=0;pointerNy=0;locked=!1;unlockedInput=!1;disposed=!1;onLockChange;onLockError;get isLocked(){return this.locked}setUnlockedInput(t){this.unlockedInput=t,!t&&!this.locked&&(this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0)}getEdgeTurn(){if(this.locked||!this.unlockedInput)return{x:0,y:0};const t=.07,e=n=>{const i=Math.abs(n);return i<=1-t?0:Math.sign(n)*Math.min(1,(i-(1-t))/t)};return{x:e(this.pointerNx),y:e(this.pointerNy)}}get hasUnlockedInput(){return this.unlockedInput}injectMouseButton(t,e){e?(this.buttons.has(t)||this.pressed.add(`Mouse${t}`),this.buttons.add(t)):this.buttons.delete(t)}injectMouseDelta(t,e){this.deltaX+=t,this.deltaY+=e}requestPointerLock(){if(!this.locked)try{const t=this.element.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>this.onLockError?.())}catch{this.onLockError?.()}}exitPointerLock(){document.pointerLockElement===this.element&&document.exitPointerLock()}consumeMouseDelta(){const t={x:this.deltaX,y:this.deltaY};return this.deltaX=0,this.deltaY=0,t}peekMouseDelta(){return{x:this.deltaX,y:this.deltaY}}isDown(t){return this.keys.has(t)}isMouseDown(t){return this.buttons.has(t)}wasPressed(t){return this.pressed.has(t)}getMoveAxes(){let t=0,e=0;return this.isDown("KeyW")&&(t+=1),this.isDown("KeyS")&&(t-=1),this.isDown("KeyD")&&(e+=1),this.isDown("KeyA")&&(e-=1),{forward:t,strafe:e}}getLeanAxis(){return(this.isDown("KeyE")?1:0)-(this.isDown("KeyQ")?1:0)}get sprintHeld(){return this.isDown("ShiftLeft")||this.isDown("ShiftRight")}endFrame(){this.pressed.clear()}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mousedown",this.handleMouseDown),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError),this.element.removeEventListener("contextmenu",this.handleContextMenu),this.element.removeEventListener("mouseleave",this.handleMouseLeave))}handleKeyDown=t=>{t.code!=="Escape"&&(this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code),this.locked&&(sx.has(t.code)||t.code.startsWith("Arrow"))&&t.preventDefault())};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0};handleMouseLeave=()=>{this.pointerNx=0,this.pointerNy=0};handleMouseMove=t=>{if(!this.locked){if(!this.unlockedInput||t.target!==this.element)return;const i=this.element.getBoundingClientRect();i.width>0&&i.height>0&&(this.pointerNx=Math.max(-1,Math.min(1,(t.clientX-i.left)/i.width*2-1)),this.pointerNy=Math.max(-1,Math.min(1,(t.clientY-i.top)/i.height*2-1)))}const e=Math.max(-320,Math.min(320,t.movementX||0)),n=Math.max(-320,Math.min(320,t.movementY||0));this.deltaX+=e,this.deltaY+=n};handleMouseDown=t=>{!this.locked&&(!this.unlockedInput||t.target!==this.element)||(this.buttons.add(t.button),this.pressed.add(`Mouse${t.button}`),t.button===2&&t.preventDefault())};handleMouseUp=t=>{this.buttons.delete(t.button)};handlePointerLockChange=()=>{const t=document.pointerLockElement===this.element;t!==this.locked&&(this.locked=t,t||(this.keys.clear(),this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0),this.onLockChange?.(t))};handlePointerLockError=()=>{this.onLockError?.()};handleContextMenu=t=>{t.preventDefault()}}class ax{position=new w(0,0,8.7);velocity=new w;colliders=[];radius=.28;height=1.72;walkSpeed=2.65;sprintSpeed=4.65;bobPhase=0;justStepped=!1;sprinting=!1;isMoving=!1;groundSpeed=0;stepCounter=0;addCollider(t){this.colliders.push(t.clone())}addBox(t,e,n,i,s,a){this.colliders.push(new Ye(new w(Math.min(t,e),Math.min(n,i),Math.min(s,a)),new w(Math.max(t,e),Math.max(n,i),Math.max(s,a))))}setSpawn(t,e){this.position.set(t,0,e),this.velocity.set(0,0,0),this.bobPhase=0,this.stepCounter=0,this.groundSpeed=0,this.sprinting=!1,this.isMoving=!1}canOccupy(t,e,n=this.radius){const s=this.height;for(const a of this.colliders){if(a.max.y<=.12||a.min.y>=s)continue;const o=Math.max(a.min.x,Math.min(t,a.max.x)),c=Math.max(a.min.z,Math.min(e,a.max.z)),l=t-o,h=e-c;if(l*l+h*h<n*n)return!1}return!0}raycastDistance(t,e,n){let i=n;for(const s of this.colliders){const a=this.rayBox(t,e,s,i);a!==null&&a<i&&(i=a)}return i}rayBox(t,e,n,i){let s=0,a=i;const o=["x","y","z"];for(const c of o){const l=t[c],h=e[c],d=n.min[c],u=n.max[c];if(Math.abs(h)<1e-8){if(l<d||l>u)return null;continue}let f=(d-l)/h,m=(u-l)/h;if(f>m){const x=f;f=m,m=x}if(s=Math.max(s,f),a=Math.min(a,m),s>a)return null}return s>=0?s:null}update(t,e){const n=Math.min(t,.05);this.justStepped=!1;const i=Math.sin(e.yaw),s=Math.cos(e.yaw);let a=-i*e.forward+s*e.strafe,o=-s*e.forward-i*e.strafe;const c=Math.hypot(a,o);c>1&&(a/=c,o/=c);const l=c>.01;this.sprinting=e.sprint&&e.forward>.1&&e.speedScale>.72&&l;const h=(this.sprinting?this.sprintSpeed:this.walkSpeed)*e.speedScale,d=a*h,u=o*h,f=l?this.sprinting?10.5:14:12.5,m=1-Math.exp(-f*n);this.velocity.x+=(d-this.velocity.x)*m,this.velocity.z+=(u-this.velocity.z)*m;const x=this.position.x+this.velocity.x*n;this.canOccupy(x,this.position.z)?this.position.x=x:this.velocity.x=0;const g=this.position.z+this.velocity.z*n;if(this.canOccupy(this.position.x,g)?this.position.z=g:this.velocity.z=0,this.position.y=0,this.groundSpeed=Math.hypot(this.velocity.x,this.velocity.z),this.isMoving=this.groundSpeed>.18,this.isMoving){const p=this.sprinting?1.08:.78,v=this.groundSpeed/p*Math.PI*n;this.bobPhase+=v;const y=Math.floor(this.bobPhase/Math.PI);y!==this.stepCounter&&(this.stepCounter=y,this.justStepped=!0)}else{const p=Math.round(this.bobPhase/Math.PI)*Math.PI;this.bobPhase+=(p-this.bobPhase)*(1-Math.exp(-8*n)),this.stepCounter=Math.round(this.bobPhase/Math.PI)}}}class Me{value;target;velocity=0;stiffness;damping;mass;constructor(t=0,e=120,n=18,i=1){this.value=t,this.target=t,this.stiffness=e,this.damping=n,this.mass=i}step(t,e){if(e!==void 0&&(this.target=e),t<=0)return this.value;const n=Math.min(t,.05),i=Math.max(1,Math.ceil(n/(1/140))),s=n/i,a=1/this.mass;for(let o=0;o<i;o++){const c=(this.target-this.value)*this.stiffness,l=-this.velocity*this.damping,h=(c+l)*a;this.velocity+=h*s,this.value+=this.velocity*s}return this.value}impulse(t){this.velocity+=t}snap(t){this.value=t,this.target=t,this.velocity=0}configure(t,e,n=this.mass){this.stiffness=t,this.damping=e,this.mass=n}}class ox{camera;targetYaw=0;targetPitch=0;yawSpring=new Me(0,150,20,1);pitchSpring=new Me(0,150,20,1);bodyYawSpring=new Me(0,46,12,1);recoilPitch=new Me(0,105,13,1);recoilYaw=new Me(0,88,11.5,1);recoilRoll=new Me(0,96,12,1);leanSpring=new Me(0,78,12.5,1);adsSpring=new Me(0,78,13.5,1);sprintSpring=new Me(0,44,13,1);bobBlend=new Me(0,48,13,1);fovSpring=new Me(96,70,14,1);swayX=new Me(0,84,15,1);swayY=new Me(0,84,15,1);inertiaRoll=new Me(0,58,10.5,1);inertiaPitch=new Me(0,52,11,1);chestOffset=new w(.1,1.385,-.055);tmpPosition=new w;baseFov=96;adsFov=67;deadzoneRad=zt.degToRad(4.5);sensitivity=.00205;bobScale=1;springStiffness=150;bodyYaw=0;adsBlend=0;sprintBlend=0;lean=0;bobBlendValue=0;viewYaw=0;viewPitch=0;lookSensitivityNow=1;lookSpeed=0;recoilMotion=0;motionDirX=0;motionDirY=0;cameraHeight=1.385;leanOffsetApplied=0;pendingLookX=0;pendingLookY=0;elapsed=0;breathPitch=0;breathYaw=0;breathRoll=0;shakeX=0;shakeY=0;shakeRoll=0;trauma=0;constructor(t){this.camera=t,this.camera.rotation.order="YXZ",this.camera.fov=this.baseFov,this.camera.near=.025,this.camera.far=70,this.camera.updateProjectionMatrix(),this.fovSpring.snap(this.baseFov)}reset(t=0,e=0){this.targetYaw=t,this.targetPitch=e,this.yawSpring.snap(t),this.pitchSpring.snap(e),this.bodyYawSpring.snap(t),this.bodyYaw=t,this.viewYaw=t,this.viewPitch=e,this.recoilPitch.snap(0),this.recoilYaw.snap(0),this.recoilRoll.snap(0),this.leanSpring.snap(0),this.adsSpring.snap(0),this.sprintSpring.snap(0),this.bobBlend.snap(0),this.swayX.snap(0),this.swayY.snap(0),this.inertiaRoll.snap(0),this.inertiaPitch.snap(0),this.breathPitch=0,this.breathYaw=0,this.breathRoll=0,this.shakeX=0,this.shakeY=0,this.shakeRoll=0,this.trauma=0,this.pendingLookX=0,this.pendingLookY=0,this.lookSpeed=0,this.recoilMotion=0,this.adsBlend=0,this.sprintBlend=0,this.lean=0,this.fovSpring.target=this.baseFov}applyLook(t,e){if(t===0&&e===0)return;const n=1-.32*this.adsBlend;this.lookSensitivityNow=n;const i=this.sensitivity*n;this.targetYaw-=t*i,this.targetPitch-=e*i,this.targetPitch=zt.clamp(this.targetPitch,-1.12,1.04),this.pendingLookX+=t,this.pendingLookY+=e,this.targetYaw>Math.PI*4&&(this.targetYaw-=Math.PI*2),this.targetYaw<-Math.PI*4&&(this.targetYaw+=Math.PI*2)}addRecoil(t,e,n){this.recoilPitch.impulse(t),this.recoilYaw.impulse(e),this.recoilRoll.impulse(n),this.recoilMotion=Math.min(1.4,this.recoilMotion+Math.abs(t)*.095),this.swayY.impulse(t*.055),this.addTrauma(Math.min(.6,Math.abs(t)*.082))}addPositionJolt(t,e){this.swayX.impulse(t),this.swayY.impulse(e),this.addTrauma(Math.min(.2,(Math.abs(t)+Math.abs(e))*.9))}addTrauma(t){this.trauma=zt.clamp(this.trauma+t,0,1)}setSpringStiffness(t){this.springStiffness=zt.clamp(t,35,360);const e=2*Math.sqrt(this.springStiffness)*.86;this.yawSpring.configure(this.springStiffness,e,1),this.pitchSpring.configure(this.springStiffness,e,1)}setDeadzoneDegrees(t){this.deadzoneRad=zt.degToRad(zt.clamp(t,0,14))}setBobScale(t){this.bobScale=zt.clamp(t,0,2.5)}setBaseFov(t){this.baseFov=zt.clamp(t,72,118)}update(t,e,n){const i=Math.min(Math.max(t,1e-4),.05);this.elapsed+=i,this.adsSpring.step(i,n.ads),this.adsBlend=zt.clamp(this.adsSpring.value,0,1.05),this.sprintSpring.step(i,n.sprinting?1:0),this.sprintBlend=zt.clamp(this.sprintSpring.value,0,1.1);const s=this.targetYaw-this.bodyYaw,a=zt.clamp(s,-this.deadzoneRad,this.deadzoneRad),o=this.targetYaw-a;this.bodyYawSpring.step(i,o),this.bodyYaw=this.bodyYawSpring.value,this.yawSpring.step(i,this.targetYaw),this.pitchSpring.step(i,this.targetPitch),this.viewYaw=this.yawSpring.value,this.viewPitch=this.pitchSpring.value,this.recoilPitch.step(i,0),this.recoilYaw.step(i,0),this.recoilRoll.step(i,0);const c=this.pendingLookX,l=this.pendingLookY;this.pendingLookX=0,this.pendingLookY=0;const h=Math.hypot(c,l)/i,d=1-Math.exp(-14*i);if(this.lookSpeed+=(h-this.lookSpeed)*d,h>1){const P=1/Math.hypot(c,l),b=-c*P,B=l*P;this.motionDirX+=(b-this.motionDirX)*d,this.motionDirY+=(B-this.motionDirY)*d}this.recoilMotion=Math.max(0,this.recoilMotion-i*2.4);const f=(1-.55*zt.clamp(this.adsBlend,0,1))*(1-.35*Math.min(1,Math.max(0,this.sprintBlend))),m=this.elapsed;this.breathPitch=(Math.sin(m*1.15)*.0026+Math.sin(m*2.3+.7)*9e-4)*f,this.breathYaw=(Math.sin(m*.63+1.1)*.0019+Math.sin(m*1.71)*7e-4)*f,this.breathRoll=Math.sin(m*.47+.3)*.0024*f,this.trauma=Math.max(0,this.trauma-i*(.9+this.trauma*1.4));const x=this.trauma*this.trauma,g=m*29;this.shakeX=(Math.sin(g*1+.3)+Math.sin(g*1.73+2.1)*.6+Math.sin(g*2.61+4.2)*.35)*x*.026,this.shakeY=(Math.sin(g*1.19+1.4)+Math.sin(g*2.11+.2)*.6+Math.sin(g*2.83+3.3)*.35)*x*.022,this.shakeRoll=(Math.sin(g*.87+2.7)+Math.sin(g*1.61+.9)*.5)*x*.034;const p=zt.clamp(-c*.0011,-.026,.026),v=zt.clamp(l*9e-4,-.02,.02);this.swayX.step(i,p),this.swayY.step(i,v);const y=zt.clamp(n.lean,-1,1);this.leanSpring.step(i,y),this.lean=zt.clamp(this.leanSpring.value,-1.15,1.15);let E=this.lean*.34;if(Math.abs(E)>.001){const P=Math.sin(this.bodyYaw),b=Math.cos(this.bodyYaw),B=e.position.x+b*E,$=e.position.z-P*E;if(!e.canOccupy(B,$,.13)){const nt=Math.sign(E),K=E*.45,Lt=e.position.x+b*K,ft=e.position.z-P*K;E=e.canOccupy(Lt,ft,.13)?K:nt*.04}}this.leanOffsetApplied=E;const A=zt.clamp(e.groundSpeed/e.walkSpeed,0,1.5);this.bobBlend.step(i,A>.04?Math.min(A,1.25):0),this.bobBlendValue=this.bobBlend.value;const R=1-.62*zt.clamp(this.adsBlend,0,1),L=1-.3*Math.min(1,Math.abs(this.lean)),M=this.bobBlendValue*this.bobScale*R*L,S=1+.36*this.sprintBlend,C=e.bobPhase,D=Math.sin(C*2)*.021*M*S,k=Math.sin(C)*.0145*M*S,H=Math.sin(C*2+.85)*.0055*M,z=Math.sin(C+.6)*.004*M,G=Math.sin(this.elapsed*1.35)*.0034,Y=Math.sin(this.elapsed*.72+.8)*.0022,O=-.042*this.sprintBlend,tt=.022*zt.clamp(this.adsBlend,0,1),st=D+H+G+O,et=k+z+Y,bt=Math.sin(C)*.0085*M*S+Math.sin(this.elapsed*.6)*.0018,Z=(Math.sin(C*2+.35)*.0042+Math.sin(this.elapsed*1.05)*.0012)*M,it=Math.sin(C)*.0048*M*S,pt=e.velocity.x*Math.cos(this.viewYaw)-e.velocity.z*Math.sin(this.viewYaw),V=zt.clamp(pt/e.walkSpeed,-1.2,1.2)*.012,q=Math.sin(this.bodyYaw),ot=Math.cos(this.bodyYaw),St=this.chestOffset.x+E,ht=this.chestOffset.z,Ft=e.position.x+ot*St+q*ht,Gt=e.position.z-q*St+ot*ht,I=Math.sin(this.viewYaw),Bt=Math.cos(this.viewYaw),Pt=-I,xt=et+this.swayX.value+this.shakeY*.42+this.breathYaw*1.1,ie=this.chestOffset.y-Math.abs(this.lean)*.052+tt+st+this.swayY.value+this.shakeX*.36+this.breathPitch*.9;this.tmpPosition.set(Ft+Bt*xt,Math.max(.55,ie),Gt+Pt*xt),this.cameraHeight=this.tmpPosition.y,this.camera.position.copy(this.tmpPosition);const dt=this.viewPitch+this.recoilPitch.value+Z+this.breathPitch+this.shakeX,Rt=this.viewYaw+this.recoilYaw.value+it+this.breathYaw+this.shakeY,ne=-this.lean*.215+this.recoilRoll.value+bt+V+this.breathRoll+this.shakeRoll;this.camera.rotation.set(dt,Rt,ne);const ue=this.baseFov+(this.adsFov-this.baseFov)*zt.clamp(this.adsBlend,0,1);this.fovSpring.step(i,ue),Math.abs(this.camera.fov-this.fovSpring.value)>.002&&(this.camera.fov=this.fovSpring.value,this.camera.updateProjectionMatrix()),this.camera.updateMatrixWorld()}getWeaponLag(){const t=zt.clamp(this.targetYaw-this.bodyYaw,-this.deadzoneRad,this.deadzoneRad),e=this.targetYaw-this.viewYaw,n=this.targetPitch-this.viewPitch;return{yaw:zt.clamp(t*.62+e*.95,-.17,.17),pitch:zt.clamp(n*.95,-.12,.12),roll:zt.clamp((this.targetYaw-this.bodyYaw)*.035+this.swayX.value*.5,-.09,.09)}}getAimRay(t,e){t.copy(this.camera.position),this.camera.getWorldDirection(e)}getAimYaw(){return this.viewYaw}getMotionBlur(){const t=zt.clamp(this.lookSpeed/2600,0,1),e=zt.clamp(t+this.recoilMotion*.75,0,1.35);return{x:this.motionDirX,y:this.motionDirY,amount:e}}getForwardHorizontal(t){return t.set(-Math.sin(this.viewYaw),0,-Math.cos(this.viewYaw)),t}getRightHorizontal(t){return t.set(Math.cos(this.viewYaw),0,-Math.sin(this.viewYaw)),t}getTargetYaw(){return this.targetYaw}getTargetPitch(){return this.targetPitch}getDeadzoneDegrees(){return zt.radToDeg(this.deadzoneRad)}}const lx={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class _r{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cx=new wa(-1,1,1,-1,0,1);class hx extends Ee{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}}const dx=new hx;class Vd{constructor(t){this._mesh=new Q(dx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Gd extends _r{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yd.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Vd(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yh extends _r{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class ux extends _r{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class fx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gd(lx),this.copyPass.material.blending=Qn,this.clock=new hp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yh!==void 0&&(a instanceof yh?n=!0:a instanceof ux&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class px extends _r{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const mx={fisheye:.72,chromatic:.5,vignette:.62,grain:.55,bloom:.48,motionBlur:.75,exposureBias:0,autoExposure:!0},ua=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,vs=16,gx=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tScene;

  void main() {
    vec2 cell = floor(gl_FragCoord.xy);
    float sum = 0.0;
    float wsum = 0.0;
    float seed = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);

    for (int y = 0; y < 6; y++) {
      for (int x = 0; x < 6; x++) {
        vec2 jitter = vec2(
          fract(seed + float(x) * 0.618 + float(y) * 0.371),
          fract(seed * 1.7 + float(y) * 0.577 + float(x) * 0.223)
        );
        vec2 sub = (vec2(float(x), float(y)) + 0.18 + jitter * 0.64) / 6.0;
        vec2 uv = (cell + sub) / ${vs}.0;
        vec3 c = texture2D(tScene, clamp(uv, vec2(0.0005), vec2(0.9995))).rgb;
        float lum = dot(max(c, vec3(0.0)), vec3(0.2126, 0.7152, 0.0722));
        float l = log2(lum + 0.0001);

        // Centre-weighted metering, like the bodycam's exposure sensor.
        vec2 p = uv * 2.0 - 1.0;
        p.x *= 0.82;
        float w = 0.42 + 0.58 * exp(-dot(p, p) * 1.2);
        sum += l * w;
        wsum += w;
      }
    }
    gl_FragColor = vec4(sum / wsum, wsum, 0.0, 1.0);
  }
`,xx=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tMeter;

  void main() {
    float sum = 0.0;
    float wsum = 0.0;
    for (int y = 0; y < ${vs}; y++) {
      for (int x = 0; x < ${vs}; x++) {
        vec4 m = texture2D(tMeter, (vec2(float(x), float(y)) + 0.5) / ${vs}.0);
        sum += m.r * m.g;
        wsum += m.g;
      }
    }
    gl_FragColor = vec4(sum / max(wsum, 0.0001), wsum, 0.0, 1.0);
  }
`,_x=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tPrev;
  uniform sampler2D tCurrent;
  uniform float uDelta;
  uniform float uKey;
  uniform float uMinEv;
  uniform float uMaxEv;
  uniform float uSpeedUp;
  uniform float uSpeedDown;
  uniform float uSnap;

  void main() {
    float prevEv = texture2D(tPrev, vec2(0.5)).r;
    float avgLog = texture2D(tCurrent, vec2(0.5)).r;
    float targetEv = clamp(log2(uKey) - avgLog, uMinEv, uMaxEv);
    float diff = targetEv - prevEv;
    float speed = diff > 0.0 ? uSpeedUp : uSpeedDown;
    float k = 1.0 - exp(-max(uDelta, 0.0) * speed);
    float ev = prevEv + diff * k;
    ev = mix(ev, targetEv, uSnap * 0.22);
    gl_FragColor = vec4(ev, targetEv, 0.0, 1.0);
  }
`;class vx extends _r{key=.0135;minEv=-3;maxEv=3.5;speedUp=1.45;speedDown=4.6;meterTarget;reduceTarget;history;meterMat;reduceMat;adaptMat;quad;readBuffer=new Float32Array(4);index=0;frame=0;constructor(){super(),this.needsSwap=!1;const t={minFilter:ze,magFilter:ze,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.meterTarget=new hn(vs,vs,{...t,type:ei}),this.reduceTarget=new hn(1,1,{...t,type:ei});const e=new hn(1,1,{...t,type:cn}),n=new hn(1,1,{...t,type:cn});this.history=[e,n];for(const i of[this.meterTarget,this.reduceTarget,e,n])i.texture.colorSpace=Tn;this.meterMat=new Ze({name:"BodycamMeterShader",uniforms:{tScene:{value:null}},vertexShader:ua,fragmentShader:gx,depthTest:!1,depthWrite:!1}),this.reduceMat=new Ze({name:"BodycamReduceShader",uniforms:{tMeter:{value:null}},vertexShader:ua,fragmentShader:xx,depthTest:!1,depthWrite:!1}),this.adaptMat=new Ze({name:"BodycamAdaptShader",uniforms:{tPrev:{value:null},tCurrent:{value:null},uDelta:{value:.016},uKey:{value:this.key},uMinEv:{value:this.minEv},uMaxEv:{value:this.maxEv},uSpeedUp:{value:this.speedUp},uSpeedDown:{value:this.speedDown},uSnap:{value:1}},vertexShader:ua,fragmentShader:_x,depthTest:!1,depthWrite:!1}),this.quad=new Vd(this.meterMat)}get texture(){return this.history[this.index].texture}reset(t,e=0){const n=t.getRenderTarget(),i=t.getClearColor(new Mt),s=t.getClearAlpha();t.setClearColor(new Mt(e,0,0),1);for(const a of this.history)t.setRenderTarget(a),t.clear(!0,!1,!1);t.setClearColor(i,s),t.setRenderTarget(n),this.frame=0}readEv(t){try{return t.readRenderTargetPixels(this.history[this.index],0,0,1,1,this.readBuffer),this.readBuffer[0]}catch{return Number.NaN}}render(t,e,n,i,s){const a=t.getRenderTarget(),o=t.autoClear;t.autoClear=!1,this.meterMat.uniforms.tScene.value=n.texture,this.quad.material=this.meterMat,t.setRenderTarget(this.meterTarget),this.quad.render(t),this.reduceMat.uniforms.tMeter.value=this.meterTarget.texture,this.quad.material=this.reduceMat,t.setRenderTarget(this.reduceTarget),this.quad.render(t);const c=this.history[this.index],l=this.history[1-this.index],h=this.adaptMat.uniforms;h.tPrev.value=c.texture,h.tCurrent.value=this.reduceTarget.texture,h.uDelta.value=Math.min(Math.max(i,0),.1),h.uKey.value=this.key,h.uMinEv.value=this.minEv,h.uMaxEv.value=this.maxEv,h.uSpeedUp.value=this.speedUp,h.uSpeedDown.value=this.speedDown,h.uSnap.value=this.frame<20?1:0,this.quad.material=this.adaptMat,t.setRenderTarget(l),this.quad.render(t),this.index=1-this.index,this.frame+=1,t.autoClear=o,t.setRenderTarget(a)}dispose(){this.meterTarget.dispose(),this.reduceTarget.dispose(),this.history[0].dispose(),this.history[1].dispose(),this.meterMat.dispose(),this.reduceMat.dispose(),this.adaptMat.dispose(),this.quad.dispose(),super.dispose()}}const Mx={name:"BodycamShader",uniforms:{tDiffuse:{value:null},tExposure:{value:null},uResolution:{value:new ut(1920,1080)},uAspect:{value:16/9},uTime:{value:0},uFisheye:{value:.55},uChromatic:{value:.5},uVignette:{value:.62},uGrain:{value:.55},uBloom:{value:.55},uMotionDir:{value:new ut(0,0)},uMotionAmount:{value:0},uExposureBias:{value:0},uKick:{value:0},uAutoExposure:{value:1},uManualEv:{value:1.2}},vertexShader:ua,fragmentShader:`
    precision highp float;

    varying vec2 vUv;

    uniform sampler2D tDiffuse;
    uniform sampler2D tExposure;
    uniform vec2 uResolution;
    uniform float uAspect;
    uniform float uTime;
    uniform float uFisheye;
    uniform float uChromatic;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uBloom;
    uniform vec2 uMotionDir;
    uniform float uMotionAmount;
    uniform float uExposureBias;
    uniform float uKick;
    uniform float uAutoExposure;
    uniform float uManualEv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    // Barrel-distortion sampling in [-1, 1] lens space. The zoom term keeps
    // the sampled rectangle inside the rendered frame at the corners while
    // magnifying the centre and compressing the periphery.
    vec2 lensP(vec2 uv) {
      vec2 p = uv * 2.0 - 1.0;
      float r2 = dot(p, p);
      float k1 = 0.245 * uFisheye;
      float k2 = 0.075 * uFisheye;
      float f = 1.0 + k1 * r2 + k2 * r2 * r2;
      float zoom = 1.0 / (1.0 + 2.0 * k1 + 4.0 * k2);
      return p * f * zoom;
    }

    vec2 toUv(vec2 p) {
      return clamp(p * 0.5 + 0.5, vec2(0.0008), vec2(0.9992));
    }

    // Single-tap distorted fetch for motion blur / halation taps (the main
    // view still pays the chromatic split once).
    vec3 sampleLens(vec2 outUv) {
      return texture2D(tDiffuse, toUv(lensP(outUv))).rgb;
    }

    vec3 sampleScene(vec2 outUv) {
      vec2 p = lensP(outUv);
      vec2 po = outUv * 2.0 - 1.0;
      float r2 = dot(po, po);
      float ca = uChromatic * (0.0011 + 0.0056 * r2);
      vec2 uvG = toUv(p);
      vec2 uvR = toUv(p * (1.0 + ca));
      vec2 uvB = toUv(p * (1.0 - ca));
      return vec3(texture2D(tDiffuse, uvR).r, texture2D(tDiffuse, uvG).g, texture2D(tDiffuse, uvB).b);
    }

    vec3 acesFilm(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    void main() {
      // --- Lens distortion + direction-aware motion blur --------------------
      vec3 color;
      float mb = clamp(uMotionAmount, 0.0, 1.5);
      if (mb > 0.004) {
        vec2 shift = uMotionDir * vec2(1.0 / uAspect, 1.0) * (mb * 0.052);
        vec3 acc = vec3(0.0);
        float wsum = 0.0;
        for (int i = 0; i < 4; i++) {
          float f = (float(i) + 0.5) / 4.0 - 0.5;
          float w = 1.0 - abs(f) * 1.25;
          acc += sampleLens(vUv + shift * f) * w;
          wsum += w;
        }
        color = acc / wsum;
      } else {
        color = sampleScene(vUv);
      }

      // --- Exposure: adapted EV + user bias + transient shot kick -----------
      float autoEv = texture2D(tExposure, vec2(0.5)).r;
      float ev = mix(uManualEv, autoEv, uAutoExposure) + uExposureBias + uKick;
      float exposure = exp2(clamp(ev, -6.0, 7.5));
      vec3 linearCol = color * exposure;

      // --- Highlight halation (cheap disc bloom on blown pixels) -------------
      // Jittered sunflower taps over a disc instead of a regular ring: a
      // coarse ring stamped shifted ghost copies of blown-out signage text
      // under the weapon light. Per-tap clamping keeps extreme highlights as
      // a soft glow rather than a hard second image.
      if (uBloom > 0.002) {
        vec3 halo = vec3(0.0);
        for (int i = 0; i < 12; i++) {
          float fi = float(i);
          float a = fi * 2.39996323 + 0.7;
          float rad = i < 5 ? 0.0048 : (i < 9 ? 0.0105 : 0.0175);
          vec2 off = vec2(cos(a) / uAspect, sin(a)) * rad;
          vec3 s = sampleLens(vUv + off) * exposure;
          vec3 hi = max(s - vec3(1.05), vec3(0.0));
          halo += min(hi, vec3(2.6));
        }
        halo *= (1.0 / 12.0) * uBloom * 2.6;
        // Soft-knee: only add noticeable glow once something is clipping.
        linearCol += halo;
      }

      // --- Filmic tone curve (Narkowicz ACES fit) ----------------------------
      vec3 mapped = acesFilm(linearCol);

      // Grade: slight saturation, gamma, cold lifted blacks for the sensor look.
      float luma = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
      mapped = mix(vec3(luma), mapped, 1.05);
      mapped = clamp(mapped, 0.0, 1.0);
      mapped = pow(mapped, vec3(1.0 / 2.2));
      mapped = mapped * 0.982 + vec3(0.011, 0.015, 0.019);

      // --- Vignette (optical + lens barrel falloff) --------------------------
      vec2 vp = (vUv - 0.5) * vec2(uAspect, 1.0);
      float vr = length(vp);
      float vig = smoothstep(1.08, 0.26, vr);
      mapped *= mix(1.0, 0.3 + 0.7 * vig, uVignette);

      // --- Animated sensor grain ---------------------------------------------
      if (uGrain > 0.001) {
        float t = floor(uTime * 30.0);
        vec2 gp = gl_FragCoord.xy + vec2(t * 17.13, t * 9.71);
        float n1 = hash12(gp) - 0.5;
        float n2 = hash12(gp + 31.7) - 0.5;
        float lum = dot(mapped, vec3(0.299, 0.587, 0.114));
        float amt = uGrain * (0.03 + 0.115 * (1.0 - lum));
        mapped += vec3(n1, mix(n1, n2, 0.45), n2) * amt;
      }

      // 8-bit dither to stop banding in the dark gradients.
      mapped += (hash12(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) / 255.0;

      gl_FragColor = vec4(clamp(mapped, 0.0, 1.0), 1.0);
    }
  `};class yx{composer;autoExpose;renderer;scene;camera;finalPass;params={...mx};quality="high";kick=0;evTimer=0;lastEv=0;constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n;const i=t.getDrawingBufferSize(new ut),s=new hn(Math.max(1,i.x),Math.max(1,i.y),{type:ei,minFilter:ze,magFilter:ze,depthBuffer:!0,stencilBuffer:!1,samples:2});this.composer=new fx(t,s);const a=new px(e,n);this.autoExpose=new vx,this.finalPass=new Gd(Mx),this.finalPass.uniforms.tExposure.value=this.autoExpose.texture,this.composer.addPass(a),this.composer.addPass(this.autoExpose),this.composer.addPass(this.finalPass)}setParams(t){Object.assign(this.params,t)}setQuality(t){if(this.quality===t)return;this.quality=t;const e=t==="high"?2:0;for(const n of[this.composer.renderTarget1,this.composer.renderTarget2])n.samples!==e&&(n.samples=e,n.dispose());this.renderer.toneMapping=t==="potato"?id:Bn}get qualityMode(){return this.quality}setSize(t,e,n){const i=Math.max(1,Math.round(t)),s=Math.max(1,Math.round(e)),a=Math.max(.5,n);this.composer.setPixelRatio(a),this.composer.setSize(i,s),this.finalPass.uniforms.uResolution.value.set(Math.max(1,Math.round(i*a)),Math.max(1,Math.round(s*a))),this.finalPass.uniforms.uAspect.value=i/s}kickExposure(t=1.3){this.kick=Math.min(2.15,this.kick*.55+t)}render(t,e,n){const i=Math.min(Math.max(t,0),.1),s=this.params;if(this.quality==="potato"){const o=Math.min(3,Math.max(-3,s.exposureBias));this.renderer.toneMappingExposure=.9*Math.pow(2,o),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera);return}this.kick*=Math.exp(-i*6.2),this.kick<.002&&(this.kick=0),this.evTimer=Math.max(0,this.evTimer-i);const a=this.finalPass.uniforms;a.uTime.value=n,a.uFisheye.value=s.fisheye,a.uChromatic.value=s.chromatic,a.uVignette.value=s.vignette,a.uGrain.value=s.grain,a.uBloom.value=s.bloom,a.uMotionDir.value.set(e.x,e.y),a.uMotionAmount.value=Math.min(1.6,Math.max(0,e.amount)*s.motionBlur),a.uExposureBias.value=s.exposureBias,a.uKick.value=this.kick,a.uAutoExposure.value=s.autoExposure?1:0,this.composer.render(i)}readExposureEv(){if(this.evTimer>0)return this.lastEv;this.evTimer=.2;const t=this.autoExpose.readEv(this.renderer);return Number.isFinite(t)&&(this.lastEv=t),t}dispose(){this.finalPass.dispose(),this.autoExpose.dispose(),this.composer.dispose()}}const Sx=[["shot1","audio/g18_shot_1.wav"],["shot2","audio/g18_shot_2.wav"],["dryFire","audio/g18_dry_fire.wav"],["magRelease","audio/g18_mag_release.wav"],["magInsert","audio/g18_mag_insert.wav"],["slideRack","audio/g18_slide_rack.wav"],["slideForward","audio/g18_slide_forward.wav"]];class bx{ctx=null;master=null;dry=null;reverbIn=null;noiseWhite=null;noiseBrown=null;ambientStarted=!1;unlockPromise=null;samples={};shotFlip=0;volume=.82;muted=!1;get isReady(){return this.ctx!==null&&this.ctx.state==="running"}unlock(){return this.unlockPromise?this.ctx&&this.ctx.state==="suspended"?this.ctx.resume().then(()=>{}).catch(()=>{}):this.unlockPromise:(this.unlockPromise=this.initialize().catch(t=>{console.warn("[SoundSynth] Audio initialization failed",t),this.unlockPromise=null}),this.unlockPromise)}async initialize(){const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t({latencyHint:"interactive"});this.ctx=e,e.state==="suspended"&&await e.resume().catch(()=>{});const n=e.createGain();n.gain.value=this.muted?0:this.volume;const i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=5.5,i.attack.value=.002,i.release.value=.22,n.connect(i),i.connect(e.destination),this.master=n;const s=e.createGain();s.gain.value=1,s.connect(n),this.dry=s;const a=e.createGain();a.gain.value=1;const o=e.createConvolver();o.buffer=this.createIndoorImpulse(e,2.6);const c=e.createGain();c.gain.value=.62,a.connect(o),o.connect(c),c.connect(n),this.reverbIn=a,this.noiseWhite=this.createNoiseBuffer(e,2.5,!1),this.noiseBrown=this.createNoiseBuffer(e,4,!0),this.startAmbientBed(),this.loadWeaponSamples(e)}async loadWeaponSamples(t){await Promise.all(Sx.map(async([e,n])=>{try{const i=new URL(n,document.baseURI).toString(),s=await fetch(i);if(!s.ok)return;const a=await s.arrayBuffer(),o=await t.decodeAudioData(a);this.samples[e]=o}catch{}}))}playSample(t,e,n=1,i=.12){if(!this.ctx||!this.dry)return!1;const s=this.samples[t];if(!s)return!1;const a=this.ctx.currentTime+.001,o=this.ctx.createBufferSource();o.buffer=s,o.playbackRate.value=n;const c=this.ctx.createGain();return c.gain.value=e,o.connect(c),this.route(c,i,a),o.start(a),!0}createNoiseBuffer(t,e,n){const i=Math.floor(t.sampleRate*e),s=t.createBuffer(1,i,t.sampleRate),a=s.getChannelData(0);let o=0;for(let c=0;c<i;c++){const l=Math.random()*2-1;n?(o=(o+.02*l)/1.02,a[c]=o*3.5):a[c]=l}return s}createIndoorImpulse(t,e){const n=t.sampleRate,i=Math.floor(n*e),s=t.createBuffer(2,i,n),a=[.007,.013,.021,.034,.049,.071,.096,.128],o=[.8,.55,.66,.42,.36,.3,.22,.16];for(let c=0;c<2;c++){const l=s.getChannelData(c);let h=0;for(let d=0;d<i;d++){const u=d/n,f=Math.exp(-u*2.25)*(1-Math.exp(-u*280)),m=(Math.random()*2-1)*f*.34,x=.16+.45*Math.exp(-u*2.8);h+=(m-h)*x,l[d]=h}for(let d=0;d<a.length;d++){const u=Math.floor((a[d]+c*.0025)*n);if(u<i){const f=(d+c)%2===0?1:-1;l[u]+=f*o[d]*(c===0?.72:.64)}}}return s}startAmbientBed(){if(!this.ctx||!this.master||!this.noiseBrown||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.currentTime,n=t.createGain();n.gain.value=.055,n.connect(this.master);const i=t.createBufferSource();i.buffer=this.noiseBrown,i.loop=!0;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=150,s.Q.value=.6;const a=t.createGain();a.gain.value=.85,i.connect(s),s.connect(a),a.connect(n),i.start(e);for(const[o,c]of[[60,.09],[120,.035],[180,.012]]){const l=t.createOscillator();l.type="sine",l.frequency.value=o;const h=t.createGain();h.gain.value=c,l.connect(h),h.connect(n),l.start(e)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.02)}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.02)}get now(){return this.ctx?this.ctx.currentTime:0}route(t,e,n){if(!(!this.ctx||!this.dry||!this.reverbIn)&&(t.connect(this.dry),e>.001)){const i=this.ctx.createGain();i.gain.value=e,t.connect(i),i.connect(this.reverbIn)}}tone(t,e,n,i,s,a,o,c=.002,l=.28){if(!this.ctx)return;const h=this.ctx,d=h.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(1,e),a),n!==e&&d.frequency.exponentialRampToValueAtTime(Math.max(1,n),a+i*l);const u=h.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),a+c),u.gain.exponentialRampToValueAtTime(1e-4,a+i),d.connect(u),this.route(u,o,a),d.start(a),d.stop(a+i+.03)}noiseBurst(t,e,n){if(!this.ctx)return;const i=this.ctx,s=i.createBufferSource();s.buffer=n.brown?this.noiseBrown:this.noiseWhite,s.loop=!0,n.playbackRate&&(s.playbackRate.value=n.playbackRate);const a=i.createBiquadFilter();a.type=n.type??"bandpass",a.frequency.setValueAtTime(n.freq??1200,t),n.freqEnd!==void 0&&a.frequency.exponentialRampToValueAtTime(Math.max(20,n.freqEnd),t+e*.7),a.Q.value=n.q??.8;const o=i.createGain(),c=n.attack??.002;o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,n.peak),t+c),o.gain.exponentialRampToValueAtTime(1e-4,t+e),s.connect(a),a.connect(o),this.route(o,n.wet,t);const l=Math.random()*1.4;s.start(t,l),s.stop(t+e+.03)}shot(){if(!this.ctx)return;const t=.975+Math.random()*.05,e=.84+Math.random()*.08;if((this.shotFlip++%2===0?this.playSample("shot1",e,t,.1):this.playSample("shot2",e,t,.1))||this.playSample("shot1",e,t,.1))return;const i=this.now+.001;this.noiseBurst(i,.045,{type:"highpass",freq:2800,q:.7,peak:1,wet:.35,attack:8e-4}),this.noiseBurst(i,.15,{type:"bandpass",freq:1650,freqEnd:520,q:.62,peak:.95,wet:.62,attack:.001}),this.tone("sine",185,46,.19,1.15,i,.36,.002,.42),this.tone("triangle",310,72,.085,.5,i,.3,.001,.5),this.noiseBurst(i+.012,.32,{type:"bandpass",freq:720,freqEnd:290,q:.7,peak:.36,wet:.9,attack:.02}),this.noiseBurst(i+.028,.035,{type:"bandpass",freq:3100,q:2.2,peak:.26,wet:.18,attack:.001}),this.tone("square",1400,720,.045,.12,i+.03,.15,.001,.5)}dryFire(){if(this.playSample("dryFire",.78,.97+Math.random()*.06,.1))return;const t=this.now+.001;this.tone("square",1100,620,.018,.22,t,.12,.001,.4),this.noiseBurst(t,.025,{type:"highpass",freq:2600,q:.8,peak:.25,wet:.15,attack:.001})}flashlightClick(){const t=this.now+.001;this.tone("square",2100,1500,.015,.12,t,.08,.001,.5),this.noiseBurst(t,.018,{type:"highpass",freq:3800,q:1.2,peak:.15,wet:.08,attack:.001})}magRelease(){if(this.playSample("magRelease",.82,.98+Math.random()*.04,.12))return;const t=this.now+.001;this.tone("square",1680,780,.035,.2,t,.15,.001,.45),this.noiseBurst(t,.04,{type:"bandpass",freq:2400,q:1.8,peak:.3,wet:.18,attack:.001}),this.noiseBurst(t+.02,.11,{type:"bandpass",freq:1300,freqEnd:640,q:1.2,peak:.13,wet:.12,attack:.01})}magInsert(){if(this.playSample("magInsert",.88,.98+Math.random()*.04,.12))return;const t=this.now+.001;this.tone("sine",160,72,.08,.55,t,.15,.002,.6),this.noiseBurst(t,.055,{type:"bandpass",freq:1750,q:1.4,peak:.48,wet:.2,attack:.001}),this.tone("square",2100,900,.025,.15,t+.006,.15,.001,.4),this.noiseBurst(t+.045,.035,{type:"bandpass",freq:2900,q:2,peak:.24,wet:.2,attack:.001})}slideRack(){if(this.playSample("slideRack",.88,.98+Math.random()*.04,.12))return;const t=this.now+.001;this.noiseBurst(t,.13,{type:"bandpass",freq:2100,freqEnd:3400,q:1.1,peak:.3,wet:.18,attack:.02}),this.tone("sawtooth",480,690,.12,.07,t,.1,.02,.7),this.noiseBurst(t+.135,.04,{type:"bandpass",freq:2600,q:1.5,peak:.46,wet:.25,attack:.001}),this.tone("square",1200,520,.04,.18,t+.135,.2,.001,.4)}slideForward(){if(this.playSample("slideForward",.9,.98+Math.random()*.04,.14))return;const t=this.now+.001;this.noiseBurst(t,.035,{type:"bandpass",freq:3300,q:1.4,peak:.32,wet:.2,attack:.001}),this.tone("square",1500,580,.045,.24,t,.22,.001,.4),this.tone("sine",240,110,.06,.28,t,.2,.001,.5),this.noiseBurst(t+.012,.08,{type:"bandpass",freq:1900,freqEnd:900,q:1.2,peak:.14,wet:.35,attack:.008})}targetPing(t,e,n=1){if(!this.ctx)return;const i=Math.min(.35,Math.max(0,t/343)),s=this.now+i+.001,a=n,o=e==="gong"?392:e==="torso"?610:830,c=e==="gong"?1.25:e==="torso"?.72:.42,l=e==="gong"?[1,2.31,3.86,5.62,7.48]:e==="torso"?[1,2.56,4.21,6.4,8.1]:[1,2.78,4.95,7.3],h=e==="gong"?[.5,.34,.24,.15,.09]:e==="torso"?[.42,.3,.18,.1,.06]:[.4,.24,.14,.08],d=e==="gong"?.55:.4,u=1/(1+t*.055);for(let f=0;f<l.length;f++){const m=o*l[f]*a*(1+(f%2===0?.004:-.003)),x=c/(1+f*.36);this.tone(f===0?"triangle":"sine",m,m*.997,x,h[f]*u,s+f*.002,d,.0015,.9)}this.noiseBurst(s,.022,{type:"bandpass",freq:4200*a,q:2.4,peak:.62*u,wet:.25,attack:5e-4}),this.noiseBurst(s+.004,.09,{type:"bandpass",freq:2600*a,freqEnd:1500*a,q:2.8,peak:.2*u,wet:.35,attack:.004}),this.tone("sine",120,62,.08,.22*u,s,.18,.002,.5)}resetClunk(){const t=this.now+.001;this.tone("sine",130,58,.12,.55,t,.16,.002,.5),this.noiseBurst(t,.05,{type:"bandpass",freq:900,q:1.1,peak:.32,wet:.2,attack:.001})}resetBeep(){const t=this.now+.06;this.tone("square",880,880,.07,.08,t,.25,.003,.9),this.tone("square",1320,1320,.11,.08,t+.09,.35,.003,.9)}resetMechanism(){const t=this.now+.08;this.noiseBurst(t,.9,{type:"bandpass",freq:360,freqEnd:520,q:.8,peak:.22,wet:.3,attack:.08}),this.tone("sawtooth",62,94,.8,.12,t,.2,.08,.9);for(let e=0;e<7;e++){const n=t+.05+e*.105+Math.random()*.03;this.noiseBurst(n,.05,{type:"bandpass",freq:2600+Math.random()*1300,q:3,peak:.12,wet:.35,attack:.002}),this.tone("sine",1700+Math.random()*1400,1500,.1,.045,n,.35,.002,.9)}}footstep(t,e){if(!this.ctx)return;const n=this.now+.001+Math.random()*.01,i=(e?.34:.22)*(.85+Math.random()*.3),s=t==="rubber"?95:t==="plywood"?130:108;this.tone("sine",s,48,.085,i*1.05,n,.22,.002,.5);const a=t==="concrete"?720:t==="plywood"?410:300;this.noiseBurst(n,.085,{type:"bandpass",freq:a*(.85+Math.random()*.3),freqEnd:a*.55,q:t==="plywood"?2.1:1.1,peak:i*.72,wet:.22,attack:.002}),t==="concrete"&&this.noiseBurst(n+.012,.07,{type:"highpass",freq:2300,q:.7,peak:i*.2,wet:.15,attack:.004}),t==="plywood"&&this.tone("triangle",210,150,.1,i*.35,n,.25,.003,.8)}impact(t,e){if(!this.ctx)return;const n=this.now+Math.min(.2,e/343),i=1/(1+e*.06);t==="plywood"?(this.noiseBurst(n,.06,{type:"bandpass",freq:780,q:2.2,peak:.34*i,wet:.25,attack:.001}),this.tone("triangle",190,120,.07,.16*i,n,.25,.001,.7)):t==="rubber"?this.noiseBurst(n,.045,{type:"lowpass",freq:620,q:.8,peak:.3*i,wet:.12,attack:.001}):(this.noiseBurst(n,.05,{type:"bandpass",freq:1700,freqEnd:600,q:.9,peak:.34*i,wet:.3,attack:.001}),this.noiseBurst(n,.025,{type:"highpass",freq:3500,q:.8,peak:.15*i,wet:.2,attack:.001}))}shellTinkle(t=.12,e=1){if(!this.ctx)return;const n=this.now+.001,i=(3200+Math.random()*1900)*e;this.tone("sine",i,i*.94,.09,t,n,.25,.001,.9),this.tone("sine",i*2.41,i*2.3,.045,t*.45,n,.2,.001,.9)}uiClick(){if(!this.ctx)return;const t=this.now+.001;this.tone("sine",760,520,.05,.1,t,.12,.002,.5),this.noiseBurst(t,.025,{type:"highpass",freq:2400,q:.8,peak:.08,wet:.08,attack:.001})}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.unlockPromise=null,this.ambientStarted=!1)}}function ho(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new Ee;let l=0;for(let h=0;h<r.length;++h){const d=r[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<r.length;++u){const f=r[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=r[u].attributes.position.count}c.setIndex(d)}for(const h in s){const d=Sh(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);const m=Sh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Sh(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new re(a,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){const x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function bh(r,t){if(t===Du)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===ul||t===fd){let e=r.getIndex();if(e===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===ul)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class Wd extends Ds{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Rx(e)}),this.register(function(e){return new Cx(e)}),this.register(function(e){return new kx(e)}),this.register(function(e){return new Ox(e)}),this.register(function(e){return new zx(e)}),this.register(function(e){return new Lx(e)}),this.register(function(e){return new Ix(e)}),this.register(function(e){return new Dx(e)}),this.register(function(e){return new Ux(e)}),this.register(function(e){return new Ax(e)}),this.register(function(e){return new Nx(e)}),this.register(function(e){return new Px(e)}),this.register(function(e){return new Bx(e)}),this.register(function(e){return new Fx(e)}),this.register(function(e){return new Ex(e)}),this.register(function(e){return new Hx(e)}),this.register(function(e){return new Vx(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=rr.extractUrlBase(t);a=rr.resolveURL(l,this.path)}else a=rr.extractUrlBase(t);this.manager.itemStart(t);const o=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new Nd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Xd){try{a[Jt.KHR_BINARY_GLTF]=new Gx(t)}catch(d){i&&i(d);return}s=JSON.parse(a[Jt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new n_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case Jt.KHR_MATERIALS_UNLIT:a[d]=new Tx;break;case Jt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Wx(s,this.dracoLoader);break;case Jt.KHR_TEXTURE_TRANSFORM:a[d]=new Xx;break;case Jt.KHR_MESH_QUANTIZATION:a[d]=new qx;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function wx(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ex{constructor(t){this.parser=t,this.name=Jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new Mt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],$e);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new op(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xi(h),l.distance=d;break;case"spot":l=new Fd(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Un(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}}class Tx{constructor(){this.name=Jt.KHR_MATERIALS_UNLIT}getMaterialType(){return Je}extendParams(t,e,n){const i=[];t.color=new Mt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],$e),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,we))}return Promise.all(i)}}class Ax{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class Rx{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ut(o,o)}return Promise.all(s)}}class Cx{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Px{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class Lx{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Mt(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],$e)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,we)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class Ix{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class Dx{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Mt().setRGB(o[0],o[1],o[2],$e),Promise.all(s)}}class Ux{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Nx{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new Mt().setRGB(o[0],o[1],o[2],$e),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,we)),Promise.all(s)}}class Fx{constructor(t){this.parser=t,this.name=Jt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class Bx{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class kx{constructor(t){this.parser=t,this.name=Jt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class Ox{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}}class zx{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}}class Hx{constructor(t){this.name=Jt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class Vx{constructor(t){this.name=Jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==xn.TRIANGLES&&l.mode!==xn.TRIANGLE_STRIP&&l.mode!==xn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const m of d){const x=new qt,g=new w,p=new ye,v=new w(1,1,1),y=new Cd(m.geometry,m.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(g,p,v));for(const _ in c)if(_==="_COLOR_0"){const E=c[_];y.instanceColor=new pl(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);de.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Xd="glTF",Ks=12,wh={JSON:1313821514,BIN:5130562};class Gx{constructor(t){this.name=Jt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Ks),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Xd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ks,s=new DataView(t,Ks);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===wh.JSON){const l=new Uint8Array(t,Ks+a,o);this.content=n.decode(l)}else if(c===wh.BIN){const l=Ks+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Wx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const d=vl[h]||h.toLowerCase();o[d]=a[h]}for(const h in t.attributes){const d=vl[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[t.attributes[h]],f=Ms[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}d(f)},o,l,$e,u)})})}}class Xx{constructor(){this.name=Jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class qx{constructor(){this.name=Jt.KHR_MESH_QUANTIZATION}}class qd extends xr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-e,d=(n-e)/h,u=d*d,f=u*d,m=t*l,x=m-l,g=-2*f+3*u,p=f-u,v=1-g,y=p-u+d;for(let _=0;_!==o;_++){const E=a[x+_+o],A=a[x+_+c]*h,R=a[m+_+o],L=a[m+_]*h;s[_]=v*E+y*A+g*R+p*L}return s}}const Yx=new ye;class Kx extends qd{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Yx.fromArray(s).normalize().toArray(s),s}}const xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Eh={9728:je,9729:ze,9984:rd,9985:aa,9986:er,9987:Zn},Th={33071:pi,33648:pa,10497:yn},uo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jx={CUBICSPLINE:void 0,LINEAR:dr,STEP:hr},fo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),r.DefaultMaterial}function Ai(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Un(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function $x(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const d=t[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){const d=t[l];if(n){const u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(i){const u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){const u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Qx(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jx(r){let t;const e=r.extensions&&r.extensions[Jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+po(e.attributes):t=r.indices+":"+po(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+po(r.targets[n]);return t}function po(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Ml(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function t_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const e_=new qt;class n_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new wx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new np(this.options.manager):this.textureLoader=new lp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ai(s,o,i),Un(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Jt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(rr.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=uo[i.type],o=Ms[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new re(l,a,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],c=uo[i.type],l=Ms[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(f&&f!==d){const p=Math.floor(u/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=e.cache.get(v);y||(x=new l(o,p*f,i.count*f/h),y=new Ed(x,f/h),e.cache.add(v,y)),g=new pr(y,c,u%f/h,m)}else o===null?x=new l(i.count*c):x=new l(o,u,i.count*c),g=new re(x,c,m);if(i.sparse!==void 0){const p=uo.SCALAR,v=Ms[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,E=new v(a[1],y,i.sparse.count*p),A=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new re(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,L=E.length;R<L;R++){const M=E[R];if(g.setX(M,A[R*c]),c>=2&&g.setY(M,A[R*c+1]),c>=3&&g.setZ(M,A[R*c+2]),c>=4&&g.setW(M,A[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(s.samplers||{})[a.sampler]||{};return h.magFilter=Eh[u.magFilter]||ze,h.minFilter=Eh[u.minFilter]||Zn,h.wrapS=Th[u.wrapS]||yn,h.wrapT=Th[u.wrapT]||yn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==je&&h.minFilter!==ze,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const a=i.images[t],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let m=u;e.isImageBitmapLoader===!0&&(m=function(x){const g=new De(x);g.needsUpdate=!0,u(g)}),e.load(rr.resolveURL(d,s.path),m,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),Un(d,a),d.userData.mimeType=a.mimeType||t_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Jt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Jt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(a);a=s.extensions[Jt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Vl,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Pd,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return At}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},c=s.extensions||{},l=[];if(c[Jt.KHR_MATERIALS_UNLIT]){const d=i[Jt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,s,e))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new Mt(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],$e),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",d.baseColorTexture,we)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=Ie);const h=s.alphaMode||fo.OPAQUE;if(h===fo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===fo.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Je&&(l.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ut(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==Je&&(l.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Je){const d=s.emissiveFactor;o.emissive=new Mt().setRGB(d[0],d[1],d[2],$e)}return s.emissiveTexture!==void 0&&a!==Je&&l.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,we)),Promise.all(l).then(function(){const d=new a(o);return s.name&&(d.name=s.name),Un(d,s),e.associations.set(d,{materials:t}),s.extensions&&Ai(i,d,s),d})}createUniqueName(t){const e=pe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Ah(c,o,e)})}const a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o],h=Jx(l),d=i[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[Jt.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Ah(new Ee,l,e),i[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?Zx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,m=h.length;f<m;f++){const x=h[f],g=a[f];let p;const v=l[f];if(g.mode===xn.TRIANGLES||g.mode===xn.TRIANGLE_STRIP||g.mode===xn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Ad(x,v):new Q(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===xn.TRIANGLE_STRIP?p.geometry=bh(p.geometry,fd):g.mode===xn.TRIANGLE_FAN&&(p.geometry=bh(p.geometry,ul));else if(g.mode===xn.LINES)p=new kf(x,v);else if(g.mode===xn.LINE_STRIP)p=new Hl(x,v);else if(g.mode===xn.LINE_LOOP)p=new Of(x,v);else if(g.mode===xn.POINTS)p=new va(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Qx(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Un(p,s),g.extensions&&Ai(i,p,g),e.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return s.extensions&&Ai(i,d[0],s),d[0];const u=new Xt;s.extensions&&Ai(i,u,s),e.associations.set(u,{meshes:t});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new qe(zt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new wa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Un(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const d=a[l];if(d){o.push(d);const u=new qt;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ol(o,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],m=d[2],x=d[3],g=d[4],p=[];for(let y=0,_=u.length;y<_;y++){const E=u[y],A=f[y],R=m[y],L=x[y],M=g[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const S=n._createAnimationTracks(E,A,R,L,M);if(S)for(let C=0;C<S.length;C++)p.push(S[C])}const v=new jf(s,void 0,p);return Un(v,i),v})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,e_)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new kl:l.length>1?h=new Xt:l.length===1?h=l[0]:h=new de,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=a),Un(h,s),s.extensions&&Ai(n,h,s),s.matrix!==void 0){const d=new qt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Xt;n.name&&(s.name=i.createUniqueName(n.name)),Un(s,n),n.extensions&&Ai(e,s,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++)s.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Mn||u instanceof De)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,c=[];hi[s.path]===hi.weights?t.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(hi[s.path]){case hi.weights:l=As;break;case hi.rotation:l=Rs;break;case hi.translation:case hi.scale:l=Cs;break;default:n.itemSize===1?l=As:l=Cs;break}const h=i.interpolation!==void 0?jx[i.interpolation]:dr,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const m=new l(c[u]+"."+hi[s.path],e.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Ml(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Rs?Kx:qd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function i_(r,t,e){const n=t.attributes,i=new Ye;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),o.normalized){const h=Ml(Ms[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new w,c=new w;for(let l=0,h=s.length;l<h;l++){const d=s[l];if(d.POSITION!==void 0){const u=e.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const x=Ml(Ms[u.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Pn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Ah(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(const a in n){const o=vl[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return ee.workingColorSpace!==$e&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ee.workingColorSpace}" not supported.`),Un(r,t),i_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?$x(r,t.targets,e):r})}class s_ extends wd{constructor(){super();const t=new Oe;t.deleteAttribute("uv");const e=new At({side:Ke}),n=new At,i=new xi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new Q(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Cd(t,n,6),o=new de;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new Q(t,hs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Q(t,hs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new Q(t,hs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new Q(t,hs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new Q(t,hs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new Q(t,hs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function hs(r){return new zf({color:0,emissive:16777215,emissiveIntensity:r})}const js=new w;function mn(r,t,e,n,i,s){const a=2*Math.PI*i/4,o=Math.max(s-2*i,0),c=Math.PI/4;js.copy(t),js[n]=0,js.normalize();const l=.5*a/(a+o),h=1-js.angleTo(r)/c;return Math.sign(js[e])===1?h*l:o/(a+o)+l+l*(1-h)}class Be extends Oe{constructor(t=1,e=1,n=1,i=2,s=.1){const a=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new w,l=new w,h=new w(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new w,g=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*s,d[p+1]=h.y*Math.sign(c.y)+l.y*s,d[p+2]=h.z*Math.sign(c.z)+l.z*s,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[v+0]=mn(x,l,"z","y",s,n),f[v+1]=1-mn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),f[v+0]=1-mn(x,l,"z","y",s,n),f[v+1]=1-mn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),f[v+0]=1-mn(x,l,"x","z",s,t),f[v+1]=mn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),f[v+0]=1-mn(x,l,"x","z",s,t),f[v+1]=1-mn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),f[v+0]=1-mn(x,l,"x","y",s,t),f[v+1]=1-mn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),f[v+0]=mn(x,l,"x","y",s,t),f[v+1]=1-mn(x,l,"y","x",s,e);break}}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.segments,t.radius)}}const r_=Math.PI;function a_(r){return(Array.isArray(r.material)?r.material[0]:r.material)?.name??""}function Rh(r,t,e,n,i=Math.min(t[0],t[1],t[2])*.22,s=2){const a=Math.max(2e-4,Math.min(i,Math.min(t[0],t[1],t[2])*.48)),o=new Q(new Be(t[0],t[1],t[2],s,a),n);return o.position.set(e[0],e[1],e[2]),r.add(o),o}async function o_(r,t){const e=Math.min(8,r.capabilities.getMaxAnisotropy()),a=(await new Wd().loadAsync("./models/g17.glb",et=>{t&&et.total>0&&t(Math.min(1,et.loaded/et.total))})).scene;a.updateMatrixWorld(!0);const o={},c=[];if(a.traverse(et=>{if(!(et instanceof Q))return;const bt=a_(et).toLowerCase(),Z=et.name.toLowerCase();if(bt.includes("slide"))o.slide=et;else if(bt.includes("frame"))o.frame=et;else if(bt.includes("lens"))o.lens=et;else if(bt.includes("olight"))o.light=et;else if(bt.includes("mag_fde")||Z.includes("mag_fde")){const it=new w().setFromMatrixPosition(et.matrixWorld);(et.geometry.attributes.position?.count??0)>12e3&&it.z>-1&&c.push(et)}}),!o.slide||!o.frame||!o.light||!o.lens)throw new Error("Could not locate G17 frame/slide/Olight parts inside models/g17.glb");const l=c[0];if(!l)throw new Error("Could not locate the inserted full magazine inside models/g17.glb");o.magazine=l;const h=o,d=new xl(r),u=new s_,f=d.fromScene(u,.04).texture;d.dispose();const m=new WeakSet,x=(et,bt)=>{const Z=Array.isArray(et.material)?et.material:[et.material];for(const it of Z){if(m.has(it)||(m.add(it),!(it instanceof At)))continue;const pt=it;for(const V of["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"]){const q=pt[V];q&&(q.anisotropy=e)}pt.envMap=f,bt==="frame"?(pt.envMapIntensity=.62,pt.roughness=1,pt.metalness=.92,pt.normalMap&&pt.normalScale.set(1.25,1.25)):bt==="slide"?(pt.envMapIntensity=1.05,pt.roughness=.94,pt.metalness=1,pt.normalMap&&pt.normalScale.set(1.15,1.15)):bt==="lens"?(pt.envMapIntensity=.9,pt.roughness=.2,pt.metalness=.55,pt.emissive=new Mt(10336214),pt.emissiveIntensity=.55,pt.color=new Mt(10991817)):(pt.envMapIntensity=.85,pt.roughness=.95,pt.metalness=.85),pt.needsUpdate=!0}};x(h.frame,"frame"),x(h.slide,"slide"),x(h.light,"light"),x(h.lens,"lens");const g=new At({name:"killhouse_dark_mag",color:2369322,roughness:.48,metalness:.62,envMap:f,envMapIntensity:.85}),p=(et,bt,Z)=>{const it=new Q(et.geometry,Z??(Array.isArray(et.material)?et.material[0]:et.material));return it.name=bt,et.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.castShadow=!0,it.receiveShadow=!0,it},v={position:new w(0,-.06,-.045),quaternion:new ye().setFromEuler(new dn(0,r_,0)),scale:.1},y=new Xt;y.name="g17_normalized_model",y.scale.setScalar(v.scale),y.quaternion.copy(v.quaternion),y.position.copy(v.position);const _=p(h.frame,"pistol_frame"),E=p(h.slide,"pistol_slide"),A=p(h.light,"pistol_olight"),R=p(h.lens,"pistol_olight_lens"),L=p(h.magazine,"pistol_magazine",g);y.add(_,E,A,R,L),y.updateMatrixWorld(!0);const M=new At({color:1052946,roughness:.4,metalness:.75,envMap:f,envMapIntensity:.7}),S=et=>(et.geometry.computeBoundingBox(),et.geometry.boundingBox.clone().applyMatrix4(et.matrix)),C=S(E),D=new Xt;D.name="trigger_pivot",D.position.set(0,.825,-.165);const k=Rh(D,[.06,.17,.05],[0,-.085,0],M,.016,3);k.rotation.x=-.12,Rh(D,[.052,.065,.048],[0,-.045,.03],M,.012,2),y.add(D);const H=new de;H.name="muzzle_anchor",H.position.set(0,C.min.y+(C.max.y-C.min.y)*.48,C.max.z+.11),y.add(H);const z=S(R),G=z.getCenter(new w),Y=new de;Y.name="flashlight_lens_anchor",Y.position.set(G.x,G.y,z.max.z+.02),y.add(Y);const O=new de;O.name="laser_emitter_anchor",O.position.set(.06,z.max.y+.03,z.max.z+.03),y.add(O);const tt=new Xt;tt.name="spare_magazine_holder";const st=new Xt;return st.scale.setScalar(v.scale),st.quaternion.copy(v.quaternion),st.position.copy(v.position),st.add(p(h.magazine,"spare_magazine",g)),tt.add(st),tt.visible=!1,{root:y,slide:E,magazine:L,spareMagazine:tt,triggerPivot:D,muzzle:H,flashlightLens:Y,laserEmitter:O,environment:f,modelPose:v}}const mo=new w(0,-1.33,.3),go={shoulder:"Arm_1R_021",elbow:"Arm_2R_022",wrist:"Hand_1R_023"},l_=[go.shoulder,go.elbow,go.wrist],c_=new w(.012,-.026,.09),h_=new w(.205,-.345,.165),d_=new ye(.01748,.71092,-.66287,.23429).normalize(),u_={2:{curl:[.1,.55,.4],tilt:[-.1,0,0]},3:{curl:[.55,.65,-.4]},4:{curl:[.73,.09,-.36],tilt:[-.42,.15,0],roll:[-.23,.49,-.04]},5:{curl:[.73,-.31,-.66],tilt:[.61,-.22,0],roll:[-.17,-.02,-.13]}},xo={yaw:.2,pitch:-.2,curl:[-.12,0,0]},_o=new w(0,1,0),Ch=new w(1,0,0),f_=new w(0,0,1);function p_(r){const t=/^(?:(?:Arm|Hand)_\d|Finger_\d_\d)([LR])_\d+$/.exec(r);return t?t[1]:null}function Ph(r,t,e){switch(e){case 0:return r.getX(t);case 1:return r.getY(t);case 2:return r.getZ(t);default:return r.getW(t)}}function m_(r){const t=r.geometry,e=t.getIndex(),n=t.getAttribute("skinIndex"),i=t.getAttribute("skinWeight"),s=r.skeleton?.bones;if(!e||!n||!i||!s)return;const a=new Uint8Array(n.count);for(let h=0;h<n.count;h++){let d=0,u=-1;for(let x=0;x<4;x++){const g=Ph(i,h,x);g>u&&(u=g,d=x)}const f=Ph(n,h,d),m=s[f];a[h]=m&&p_(m.name)==="R"?1:0}const o=e.array,c=[];for(let h=0;h<o.length;h+=3){const d=o[h],u=o[h+1],f=o[h+2];a[d]===1&&a[u]===1&&a[f]===1&&c.push(d,u,f)}const l=n.count>65535?Uint32Array:Uint16Array;t.setIndex(new re(new l(c),1))}class jl{root=new Xt;bones=new Map;restQuats=new Map;fingerBonesR=[];tmpA=new ye;tmpB=new ye;tmpQw=new ye;tmpQp=new ye;tmpP=new w;tmpE=new w;tmpDirA=new w;tmpDirB=new w;constructor(t,e){this.root.name="fps_arms_rig",this.root.add(t),t.traverse(n=>{if(n instanceof kl&&(this.bones.set(n.name,n),this.restQuats.set(n.name,n.quaternion.clone()),/^Finger_\d_\dR_\d+$/.test(n.name)&&this.fingerBonesR.push(n)),n instanceof Q){n instanceof Ad&&m_(n),n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!1;const i=Array.isArray(n.material)?n.material:[n.material];for(const s of i)s instanceof At&&(s.envMap=e,s.envMapIntensity=.16,s.roughness=Math.max(s.roughness,.78),s.color.setRGB(.4,.36,.34),s.needsUpdate=!0)}})}static async load(t){const i=await new Wd().loadAsync("./models/arms.glb");return new jl(i.scene,t)}setMount(t,e){this.root.position.copy(mo).applyQuaternion(e).add(t),this.root.quaternion.copy(e)}pose(){this.root.updateWorldMatrix(!0,!0),this.solveArm(c_,h_,d_),this.poseRightFingers()}resetBones(t){for(const e of t){const n=this.restQuats.get(e.name);n&&e.quaternion.copy(n)}}rotateInRigSpace(t,e,n){this.root.updateMatrixWorld(!0);const i=new ye;t.getWorldQuaternion(i);const s=new ye;t.parent.getWorldQuaternion(s),this.root.getWorldQuaternion(this.tmpQw),this.tmpDirA.copy(e).applyQuaternion(this.tmpQw),this.tmpB.setFromAxisAngle(this.tmpDirA,n).multiply(i),t.quaternion.copy(s.invert().multiply(this.tmpB))}preRotateRig(t,e){t.updateWorldMatrix(!0,!1),t.getWorldQuaternion(this.tmpQw),t.parent.getWorldQuaternion(this.tmpQp),this.tmpB.copy(e).multiply(this.tmpQw),t.quaternion.copy(this.tmpQp.invert().multiply(this.tmpB)),t.updateMatrixWorld(!0),this.root.updateMatrixWorld(!0)}boneRigPoint(t,e){return t.updateWorldMatrix(!0,!1),this.root.worldToLocal(t.getWorldPosition(e))}fingerBone(t,e,n){for(const[i,s]of this.bones){const a=/^Finger_(\d)_(\d)([LR])_\d+$/.exec(i);if(a&&a[3]===t&&parseInt(a[1],10)===e&&parseInt(a[2],10)===n)return s}}setRigQuat(t,e){this.root.parent.getWorldQuaternion(this.tmpQw),this.tmpQw.multiply(e),t.parent.getWorldQuaternion(this.tmpQp),t.quaternion.copy(this.tmpQp.invert().multiply(this.tmpQw))}solveArm(t,e,n){const[i,s,a]=l_,o=this.bones.get(i),c=this.bones.get(s),l=this.bones.get(a);if(!o||!c||!l)return;for(const C of[o,c,l]){const D=this.restQuats.get(C.name);D&&C.quaternion.copy(D)}this.root.updateWorldMatrix(!0,!0);const h=this.boneRigPoint(o,this.tmpP).clone(),d=this.boneRigPoint(c,this.tmpE).clone(),u=this.boneRigPoint(l,new w),f=d.distanceTo(h),m=u.distanceTo(d),x=t.clone().sub(mo),g=e.clone().sub(mo),p=x.clone().sub(h),v=p.length(),y=Math.min(Math.max(v,Math.abs(f-m)*1.0005+1e-4),(f+m)*.9995),_=p.clone().normalize(),E=(f*f-m*m+y*y)/(2*y),A=Math.sqrt(Math.max(0,f*f-E*E)),R=g.sub(h);R.addScaledVector(_,-R.dot(_)),R.lengthSq()<1e-8&&R.set(0,-1,0),R.normalize();const L=h.clone().addScaledVector(_,E).addScaledVector(R,A);this.root.getWorldQuaternion(this.tmpQw),this.tmpDirA.copy(d).sub(h).normalize().applyQuaternion(this.tmpQw),this.tmpDirB.copy(L).sub(h).normalize().applyQuaternion(this.tmpQw),this.preRotateRig(o,this.tmpA.setFromUnitVectors(this.tmpDirA,this.tmpDirB));const M=this.boneRigPoint(c,this.tmpE).clone(),S=this.boneRigPoint(l,this.tmpP).clone();this.root.getWorldQuaternion(this.tmpQw),this.tmpDirA.copy(S).sub(M).normalize().applyQuaternion(this.tmpQw),this.tmpDirB.copy(x).sub(M).normalize().applyQuaternion(this.tmpQw),this.preRotateRig(c,this.tmpA.setFromUnitVectors(this.tmpDirA,this.tmpDirB)),this.setRigQuat(l,n),this.root.updateMatrixWorld(!0)}poseRightFingers(){this.resetBones(this.fingerBonesR);for(const e of[2,3,4,5]){const n=u_[e],i=n.curl,s=n.tilt,a=n.roll;for(let o=1;o<=3;o++){const c=this.fingerBone("R",e,o);c&&(i[o-1]!==0&&this.rotateInRigSpace(c,_o,i[o-1]),s&&s[o-1]!==0&&this.rotateInRigSpace(c,Ch,s[o-1]),a&&a[o-1]!==0&&this.rotateInRigSpace(c,f_,a[o-1]))}}const t=this.fingerBone("R",1,1);t&&(this.rotateInRigSpace(t,_o,xo.yaw),this.rotateInRigSpace(t,Ch,xo.pitch));for(let e=1;e<=3;e++){const n=xo.curl[e-1];if(n===0)continue;const i=this.fingerBone("R",1,e+1);i&&this.rotateInRigSpace(i,_o,n)}}}const j=256,Lh=new Map;function Ns(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function $r(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function Ih(r){return r*r*(3-2*r)}function g_(r,t,e,n){const i=Math.floor(r),s=Math.floor(t),a=Ih(r-i),o=Ih(t-s),c=(i%n+n)%n,l=(s%n+n)%n,h=(c+1)%n,d=(l+1)%n,u=$r(c,l,e),f=$r(h,l,e),m=$r(c,d,e),x=$r(h,d,e),g=u+(f-u)*a,p=m+(x-m)*a;return g+(p-g)*o}function xe(r,t,e,n,i){let s=0,a=.5,o=0,c=n,l=r,h=t;for(let d=0;d<i;d++)s+=g_(l,h,e+d*17,c)*a,o+=a,a*=.5,l*=2,h*=2,c*=2;return s/o}function ni(){const r=document.createElement("canvas");return r.width=j,r.height=j,r}function Rn(r){return r<0?0:r>255?255:r|0}function ki(r,t,e,n,i,s=255){r[t]=Rn(e),r[t+1]=Rn(n),r[t+2]=Rn(i),r[t+3]=Rn(s)}function Oi(r,t){const e=ni(),n=e.getContext("2d"),i=n.createImageData(j,j),s=i.data,a=(o,c)=>r[(c+j)%j*j+(o+j)%j];for(let o=0;o<j;o++)for(let c=0;c<j;c++){const l=(a(c+1,o)-a(c-1,o))*t,h=(a(c,o+1)-a(c,o-1))*t;let d=-l,u=-h,f=1;const m=1/Math.sqrt(d*d+u*u+f*f);d*=m,u*=m,f*=m;const x=(o*j+c)*4;s[x]=Rn((d*.5+.5)*255),s[x+1]=Rn((u*.5+.5)*255),s[x+2]=Rn((f*.5+.5)*255),s[x+3]=255}return n.putImageData(i,0,0),e}function zi(r){const t=ni(),e=t.getContext("2d"),n=e.createImageData(j,j),i=n.data;for(let s=0;s<j*j;s++){const a=Rn(r[s]*255);i[s*4]=a,i[s*4+1]=a,i[s*4+2]=a,i[s*4+3]=255}return e.putImageData(n,0,0),t}function vo(r,t,e,n,i){const s=new tn(r);return s.wrapS=yn,s.wrapT=yn,s.repeat.set(e,n),s.anisotropy=i,s.colorSpace=t==="srgb"?we:Tn,s.needsUpdate=!0,s}function Hi(r,t,e,n){return{map:vo(r.map,"srgb",t,e,n),normalMap:vo(r.normal,"data",t,e,n),roughnessMap:vo(r.roughness,"data",t,e,n)}}function x_(){const r=ni(),t=r.getContext("2d"),e=t.createImageData(j,j),n=e.data,i=new Float32Array(j*j),s=new Float32Array(j*j),a=Ns(1337);for(let c=0;c<j;c++)for(let l=0;l<j;l++){const h=l/j,d=c/j,u=xe(h,d,11,4,4),f=xe(h,d,29,12,3),m=xe(h,d,53,40,2),x=a(),g=x>.94?(x-.94)*900:x<.05?-(.05-x)*500:0,p=u*.58+f*.27+m*.15;i[c*j+l]=p;const v=86+p*54+g*.24;let y=v*1.02,_=v*1,E=v*.95;const A=xe(h+.3,d+.1,97,3,3);if(A<.42){const M=(.42-A)*1.9;y*=1-M*.4,_*=1-M*.37,E*=1-M*.3}const R=(xe(h,d,71,7,2)-.5)*16;y+=R,E-=R*.6;const L=(c*j+l)*4;ki(n,L,y,_,E),s[c*j+l]=.72+(1-p)*.2+(x-.5)*.05}t.putImageData(e,0,0),t.save(),t.globalAlpha=.28,t.strokeStyle="#17191a",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,1),t.lineTo(j,1),t.moveTo(1,0),t.lineTo(1,j),t.stroke(),t.globalAlpha=.5,t.strokeStyle="#1c1e20",t.lineWidth=1;const o=[[22,112,52,96,74,132,108,146],[108,146,136,154,164,132,196,138],[182,42,196,64,214,72,236,54]];for(const c of o)t.beginPath(),t.moveTo(c[0],c[1]),t.bezierCurveTo(c[2],c[3],c[4],c[5],c[6],c[7]),t.stroke();return t.restore(),{map:r,normal:Oi(i,9),roughness:zi(s)}}function __(){const r=ni(),t=r.getContext("2d"),e=t.createImageData(j,j),n=e.data,i=new Float32Array(j*j),s=new Float32Array(j*j),a=Ns(4242),o=Array.from({length:4},()=>({x:a()*j,y:a()*j,rx:10+a()*16,ry:4+a()*6}));for(let c=0;c<j;c++)for(let l=0;l<j;l++){const h=l/j,d=c/j,u=xe(h,d,7,3,3)*.11,f=Math.sin((d*46+u*28+xe(h,d,21,9,2)*2.4)*Math.PI*2),m=xe(h*.35,d*3,33,20,2);let x=.48+f*.09+(m-.5)*.28+(xe(h,d,5,4,3)-.5)*.3,g=0;for(const L of o){const M=(l-L.x)/L.rx,S=(c-L.y)/L.ry,C=M*M+S*S;C<2.2&&(g=Math.max(g,Math.exp(-C*1.7)*(.75+.25*Math.sin(C*10))))}x-=g*.32;let p=142*(.62+x)+12,v=108*(.62+x)+4,y=68*(.62+x);const _=xe(h+.7,d+.4,131,5,3);if(_>.63){const L=(_-.63)*2.4;p*=1-L*.6,v*=1-L*.6,y*=1-L*.56}const E=Math.min(l,c,j-1-l,j-1-c),A=E<6?.8+E*.032:1,R=(c*j+l)*4;ki(n,R,p*A,v*A,y*A),i[c*j+l]=x+g*.25-(E<2?.35:0),s[c*j+l]=.62+(1-x)*.18+(_>.63?.1:0)}return t.putImageData(e,0,0),{map:r,normal:Oi(i,8),roughness:zi(s)}}function v_(){const r=ni(),t=r.getContext("2d"),e=t.createImageData(j,j),n=e.data,i=new Float32Array(j*j),s=new Float32Array(j*j),a=Ns(909),o=[[24,26,27],[37,39,40],[52,54,55],[68,69,68],[58,44,38],[44,48,56]];for(let l=0;l<j;l++)for(let h=0;h<j;h++){const d=xe(h/j,l/j,41,8,3),u=19+d*15,f=(l*j+h)*4;ki(n,f,u,u*1.02,u*1.04),i[l*j+h]=d*.35,s[l*j+h]=.88+(a()-.5)*.08}t.putImageData(e,0,0);for(let l=0;l<5200;l++){const h=a()*j,d=a()*j,u=.8+a()*2.6,f=.7+a()*1.8,m=o[a()*o.length|0],x=.65+a()*.7,g=a()*Math.PI;t.fillStyle=`rgba(${Rn(m[0]*x)},${Rn(m[1]*x)},${Rn(m[2]*x)},${.55+a()*.4})`;for(let p=-j;p<=j;p+=j)for(let v=-j;v<=j;v+=j)h+p<-4||h+p>j+4||d+v<-4||d+v>j+4||(t.beginPath(),t.ellipse(h+p,d+v,u,f,g,0,Math.PI*2),t.fill())}const c=t.getImageData(0,0,j,j).data;for(let l=0;l<j*j;l++)i[l]=c[l*4]/255;return{map:r,normal:Oi(i,5.5),roughness:zi(s)}}function M_(r){const t=ni(),e=t.getContext("2d"),n=e.createImageData(j,j),i=n.data,s=new Float32Array(j*j),a=new Float32Array(j*j),o=r==="white"?[224,220,205]:[213,172,44];for(let c=0;c<j;c++)for(let l=0;l<j;l++){const h=l/j,d=c/j,u=xe(h,d,5,4,3),f=xe(h,d,37,9,3),m=xe(h,d,73,30,2),x=Math.min(h,d,1-h,1-d),g=Math.max(0,.18-x)*3.2,p=.61-g*.22,v=f+g*.22+(m-.5)*.25>p;let y=o[0]*(.8+u*.22),_=o[1]*(.8+u*.22),E=o[2]*(.8+u*.22);if(v){const L=42+m*26;y=L,_=L*1.02,E=L*1.05}const A=Math.abs(xe(h*.5,d*3.1,91,12,2)-.5)<.012&&u>.46;A&&(y*=.58,_*=.58,E*=.58);const R=(c*j+l)*4;ki(i,R,y,_,E),s[c*j+l]=v?.2:.62+u*.12-(A?.3:0),a[c*j+l]=v?.46:.52+u*.25}return e.putImageData(n,0,0),{map:t,normal:Oi(s,3),roughness:zi(a)}}function y_(){const r=ni(),t=r.getContext("2d"),e=t.createImageData(j,j),n=e.data,i=new Float32Array(j*j),s=new Float32Array(j*j),a=Ns(2468);for(let o=0;o<j;o++)for(let c=0;c<j;c++){const l=c/j,h=o/j,d=6,u=Math.min(d-1,Math.floor(h*d)),f=h*d-u,m=u%2===0?0:.5,x=l*2+m,g=x-Math.floor(x),p=f<.075||f>.925||g<.03||g>.97,v=xe(l,h,31,5,3),y=xe(l*2,h*.4,57,6,3),_=xe(l,h,77,14,3),E=xe(l,h,91,36,2),A=f<.16||f>.84||g<.06||g>.94,R=!p&&_+(A?.16:0)+(E-.5)*.2>.63;let L,M,S,C,D;if(p){const H=.8+v*.4;L=96*H,M=94*H,S=88*H,C=.28+E*.08,D=.9}else if(R){const H=.75+E*.5;L=122*H,M=120*H,S=112*H,C=.5+E*.15,D=.92}else{const H=y<.44?(.44-y)*2.2:0,z=.78+v*.22+(E-.5)*.08;L=(128-H*46)*z,M=(131-H*44)*z,S=(122-H*38)*z,C=.68+v*.1+(E-.5)*.06,D=.66+v*.22+(a()-.5)*.04}const k=(o*j+c)*4;ki(n,k,L,M,S),i[o*j+c]=C,s[o*j+c]=D}return t.putImageData(e,0,0),{map:r,normal:Oi(i,16),roughness:zi(s)}}function S_(){const r=ni(),t=r.getContext("2d"),e=t.createImageData(j,j),n=e.data,i=new Float32Array(j*j),s=new Float32Array(j*j),a=Ns(8642),o=8;for(let c=0;c<j;c++)for(let l=0;l<j;l++){const h=l/j,d=c/j,u=Math.sin(h*o*Math.PI*2),f=.66+.32*(u*.5+.5),m=xe(h,d,13,4,3),x=xe(h*3,d*.35,43,7,3),g=xe(h,d,71,10,4),p=xe(h,d,101,30,2),v=g>.62?Math.min(1,(g-.62)*5.5):0,y=Math.max(0,.5-x)*.9+Math.max(0,.42-m)*.7;let _=(128+(p-.5)*14)*f,E=(136+(p-.5)*14)*f,A=(142+(p-.5)*12)*f;_*=1-y*.42,E*=1-y*.4,A*=1-y*.36,v>0&&(_=_*(1-v)+126*v*f,E=E*(1-v)+66*v*f,A=A*(1-v)+32*v*f);const R=(c*j+l)*4;ki(n,R,_,E,A),i[c*j+l]=.5+.42*u,s[c*j+l]=.4+v*.35+y*.3+m*.1+(a()-.5)*.03}return t.putImageData(e,0,0),{map:r,normal:Oi(i,18),roughness:zi(s)}}function b_(r,t){const e=ni(),n=e.getContext("2d"),i=n.createImageData(j,j),s=i.data,a=new Float32Array(j*j),o=new Float32Array(j*j);for(let c=0;c<j;c++)for(let l=0;l<j;l++){const h=l/j,d=c/j,u=xe(h,d,t+1,5,3),f=xe(h,d,t+2,26,2),x=Math.abs(xe(h*.35,d*2.8,t+3,10,2)-.5)<.012,g=xe(h,d,t+4,9,4),p=Math.max(0,.12-Math.min(h,1-h))+Math.max(0,.12-Math.min(d,1-d)),v=g+p*.45>.66,y=xe(h,d,t+5,7,4),_=!v&&y>.63,E=.78+u*.3;let A=r[0]*E,R=r[1]*E,L=r[2]*E;if(_){const S=Math.min(1,(y-.63)*5)*.6;A=A*(1-S)+118*S,R=R*(1-S)+62*S,L=L*(1-S)+30*S}if(v){const S=56+f*34;A=S,R=S*1.02,L=S*1.06}x&&(A*=.66,R*=.66,L*=.66);const M=(c*j+l)*4;ki(s,M,A,R,L),a[c*j+l]=v?.26:x?.46:.62+u*.12,o[c*j+l]=w_(v,_,u,f)}return n.putImageData(i,0,0),{map:e,normal:Oi(a,5),roughness:zi(o)}}function w_(r,t,e,n){return r?.52:t?.84:.38+e*.24+(n-.5)*.08}function Vi(r,t){const e=Lh.get(r);if(e)return e;const n=t();return Lh.set(r,n),n}function Dh(r=1,t=1,e=8){return Hi(Vi("concrete",x_),r,t,e)}function E_(r=1,t=1,e=8){return Hi(Vi("plywood",__),r,t,e)}function T_(r=1,t=1,e=8){return Hi(Vi("rubber",v_),r,t,e)}function A_(r,t=1,e=1,n=8){return Hi(Vi(`plate-${r}`,()=>M_(r)),t,e,n)}function R_(r=1,t=1,e=8){return Hi(Vi("cinderblock",y_),r,t,e)}function C_(r=1,t=1,e=8){return Hi(Vi("corrugated",S_),r,t,e)}const P_={slate:{base:[92,102,110],seed:101},dark:{base:[44,50,56],seed:211},zinc:{base:[152,158,162],seed:307},green:{base:[70,96,84],seed:401},blue:{base:[58,92,120],seed:503},red:{base:[128,58,46],seed:601},olive:{base:[82,88,60],seed:701}};function Dn(r,t=1,e=1,n=8){const i=P_[r];return Hi(Vi(`painted-${r}`,()=>b_(i.base,i.seed)),t,e,n)}function L_(r=128){const t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d"),n=Ns(8821),i=r/2,s=r/2;e.clearRect(0,0,r,r);const a=e.createRadialGradient(i,s,0,i,s,r*.3);a.addColorStop(0,"rgba(22,22,23,0.98)"),a.addColorStop(.35,"rgba(34,34,35,0.9)"),a.addColorStop(.62,"rgba(38,38,39,0.45)"),a.addColorStop(1,"rgba(40,40,42,0)"),e.fillStyle=a,e.fillRect(0,0,r,r);for(let c=0;c<46;c++){const l=n()*Math.PI*2,h=n()*r*.24,d=2+n()*9,u=i+Math.cos(l)*h*(.75+n()*.5),f=s+Math.sin(l)*h*(.75+n()*.5);e.fillStyle=`rgba(28,28,30,${.18+n()*.35})`,e.beginPath(),e.ellipse(u,f,d*(.8+n()*.8),d*(.6+n()*.6),n()*Math.PI,0,Math.PI*2),e.fill()}e.fillStyle="rgba(17,17,19,0.98)",e.beginPath(),e.ellipse(i,s,r*.105,r*.09,n()*Math.PI,0,Math.PI*2),e.fill();for(let c=0;c<30;c++){const l=n()*Math.PI*2,h=r*.07,d=h+r*(.05+n()*.18),u=1.2+n()*3.8;e.strokeStyle=`rgba(24,24,26,${.65+n()*.35})`,e.lineWidth=u,e.lineCap="round",e.beginPath(),e.moveTo(i+Math.cos(l)*h,s+Math.sin(l)*h),e.lineTo(i+Math.cos(l)*d,s+Math.sin(l)*d),e.stroke()}const o=new tn(t);return o.colorSpace=we,o.needsUpdate=!0,o}const ce=3.55,gn=.22,Ri=17,Le=29,En=-27,I_=[{axis:"x",pos:3.4,a:-10.8,b:-9.2},{axis:"x",pos:3.4,a:-1,b:1},{axis:"x",pos:3.4,a:8.2,b:9.8},{axis:"x",pos:-3.4,a:-10,b:-8.4},{axis:"x",pos:-3.4,a:1.2,b:2.8},{axis:"x",pos:-3.4,a:8.4,b:10},{axis:"z",pos:-4.6,a:7.4,b:8.8},{axis:"z",pos:4.6,a:5.2,b:6.8},{axis:"z",pos:-3.2,a:-8,b:-6.4},{axis:"z",pos:4.4,a:-9.2,b:-7.8},{axis:"z",pos:-3,a:-1.2,b:.4},{axis:"z",pos:4.2,a:-2.2,b:-.6},{axis:"x",pos:-11,a:-9.9,b:-8.3},{axis:"x",pos:-11,a:-6.9,b:-5.5},{axis:"x",pos:-11,a:7.95,b:9.55},{axis:"z",pos:-17,a:-15.6,b:-14},{axis:"z",pos:-17,a:-23.9,b:-22.3},{axis:"z",pos:17,a:-15.4,b:-13.8},{axis:"z",pos:17,a:-24,b:-22.4},{axis:"x",pos:-19,a:-24.9,b:-23.3},{axis:"x",pos:-19,a:22.9,b:24.5}],ds=[[-9.9,-8.3],[-6.9,-5.5],[7.95,9.55]],Mo=6,D_=1.5,Nt={FrontWest:0,FrontCentre:1,FrontEast:2,MidWest:3,MidCentre:4,MidEast:5,BackWest:6,BackCentre:7,BackEast:8,Deep:9,WingAmmo:10,WingGear:11,WingArmory:12,WingStore:13},ys=[{id:Nt.FrontWest,minX:-13,maxX:-4.6,minZ:3.4,maxZ:11},{id:Nt.FrontCentre,minX:-4.6,maxX:4.6,minZ:3.4,maxZ:11},{id:Nt.FrontEast,minX:4.6,maxX:13,minZ:3.4,maxZ:11},{id:Nt.MidWest,minX:-13,maxX:-3,minZ:-3.4,maxZ:3.4},{id:Nt.MidCentre,minX:-3,maxX:4.2,minZ:-3.4,maxZ:3.4},{id:Nt.MidEast,minX:4.2,maxX:13,minZ:-3.4,maxZ:3.4},{id:Nt.BackWest,minX:-13,maxX:-3.2,minZ:-11,maxZ:-3.4},{id:Nt.BackCentre,minX:-3.2,maxX:4.4,minZ:-11,maxZ:-3.4},{id:Nt.BackEast,minX:4.4,maxX:13,minZ:-11,maxZ:-3.4},{id:Nt.Deep,minX:-17,maxX:17,minZ:-27,maxZ:-11},{id:Nt.WingAmmo,minX:-29,maxX:-17,minZ:-19,maxZ:-11},{id:Nt.WingGear,minX:-29,maxX:-17,minZ:-27,maxZ:-19},{id:Nt.WingArmory,minX:17,maxX:29,minZ:-19,maxZ:-11},{id:Nt.WingStore,minX:17,maxX:29,minZ:-27,maxZ:-19}],U_=[{a:Nt.FrontWest,b:Nt.MidWest,along:"x",pos:3.4,min:-10.8,max:-9.2},{a:Nt.FrontCentre,b:Nt.MidCentre,along:"x",pos:3.4,min:-1,max:1},{a:Nt.FrontEast,b:Nt.MidEast,along:"x",pos:3.4,min:8.2,max:9.8},{a:Nt.MidWest,b:Nt.BackWest,along:"x",pos:-3.4,min:-10,max:-8.4},{a:Nt.MidCentre,b:Nt.BackCentre,along:"x",pos:-3.4,min:1.2,max:2.8},{a:Nt.MidEast,b:Nt.BackEast,along:"x",pos:-3.4,min:8.4,max:10},{a:Nt.FrontWest,b:Nt.FrontCentre,along:"z",pos:-4.6,min:7.4,max:8.8},{a:Nt.FrontCentre,b:Nt.FrontEast,along:"z",pos:4.6,min:5.2,max:6.8},{a:Nt.MidWest,b:Nt.MidCentre,along:"z",pos:-3,min:-1.2,max:.4},{a:Nt.MidCentre,b:Nt.MidEast,along:"z",pos:4.2,min:-2.2,max:-.6},{a:Nt.BackWest,b:Nt.BackCentre,along:"z",pos:-3.2,min:-8,max:-6.4},{a:Nt.BackCentre,b:Nt.BackEast,along:"z",pos:4.4,min:-9.2,max:-7.8},{a:Nt.BackWest,b:Nt.Deep,along:"x",pos:-11,min:-9.9,max:-8.3},{a:Nt.BackCentre,b:Nt.Deep,along:"x",pos:-11,min:-6.9,max:-5.5},{a:Nt.BackEast,b:Nt.Deep,along:"x",pos:-11,min:7.95,max:9.55},{a:Nt.Deep,b:Nt.WingAmmo,along:"z",pos:-17,min:-15.6,max:-14},{a:Nt.Deep,b:Nt.WingGear,along:"z",pos:-17,min:-23.9,max:-22.3},{a:Nt.Deep,b:Nt.WingArmory,along:"z",pos:17,min:-15.4,max:-13.8},{a:Nt.Deep,b:Nt.WingStore,along:"z",pos:17,min:-24,max:-22.4},{a:Nt.WingAmmo,b:Nt.WingGear,along:"x",pos:-19,min:-24.9,max:-23.3},{a:Nt.WingArmory,b:Nt.WingStore,along:"x",pos:-19,min:22.9,max:24.5}],Uh=(1<<ys.length)-1;function Yd(r,t){for(const i of ys)if(r>=i.minX&&r<=i.maxX&&t>=i.minZ&&t<=i.maxZ)return i.id;let e=0,n=1/0;for(const i of ys){const s=r-(i.minX+i.maxX)*.5,a=t-(i.minZ+i.maxZ)*.5,o=s*s+a*a;o<n&&(n=o,e=i.id)}return e}function mr(r,t){return 1<<Yd(r,t)}function ii(r,t){return r.colorSpace=we,r.needsUpdate=!0,r}function N_(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#c9991f",e.fillRect(0,0,256,256),e.fillStyle="#13130f";for(let i=-256;i<256*2;i+=64)e.beginPath(),e.moveTo(i,0),e.lineTo(i+32,0),e.lineTo(i+32+256,256),e.lineTo(i+256,256),e.closePath(),e.fill();e.fillStyle="rgba(10,10,8,0.22)";for(let i=0;i<180;i++)e.fillRect((Math.sin(i*12.9898)*43758.5453%1+1)%1*256,(Math.sin(i*78.233)*12543.21%1+1)%1*256,1+i%4,1+i*3%3);const n=new tn(t);return n.wrapS=yn,n.wrapT=yn,n.anisotropy=4,ii(n)}function F_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#3a4044",e.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let s=0;s<8;s++){const a=s*16+(i%2===0?4:12),o=i*16+8,c=(s+i)%2===0;e.strokeStyle=c?"rgba(146,156,162,0.8)":"rgba(20,23,25,0.85)",e.lineWidth=2.4,e.beginPath(),e.moveTo(a-4,o-4),e.lineTo(a+4,o+4),e.stroke()}const n=new tn(t);return n.wrapS=yn,n.wrapT=yn,ii(n)}function B_(){const e=document.createElement("canvas");e.width=512,e.height=160;const n=e.getContext("2d");n.fillStyle="#03130a",n.fillRect(0,0,512,160),n.strokeStyle="#4dff90",n.lineWidth=9,n.strokeRect(9,9,494,142),n.fillStyle="#a8ffcb",n.font='900 108px "Arial Black", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("EXIT",218,86),n.fillStyle="#74ffa9",n.fillRect(388,69,52,22),n.beginPath(),n.moveTo(432,46),n.lineTo(488,80),n.lineTo(432,114),n.closePath(),n.fill();const i=new tn(e);return ii(i)}function ke(r,t,e,n=!1){const a=document.createElement("canvas");a.width=1024,a.height=340;const o=a.getContext("2d");o.fillStyle="#0b0f10",o.fillRect(0,0,1024,340),o.strokeStyle=e,o.lineWidth=9,o.strokeRect(10,10,1004,320),o.lineWidth=3,o.strokeRect(26,26,972,288),n&&(o.fillStyle=e,o.fillRect(26,26,190,42)),o.fillStyle="#f1ecdc",o.textAlign="center",o.textBaseline="middle";const c=Math.min(104,Math.floor(900/Math.max(6,r.length*.6)));o.font=`900 ${c}px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif`,o.fillText(r,1024/2,t?140:170),t&&(o.fillStyle=e,o.font='700 42px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif',o.fillText(t,1024/2,252)),o.fillStyle="rgba(190,196,192,0.55)";for(const h of[44,980])for(const d of[44,296])o.beginPath(),o.arc(h,d,8,0,Math.PI*2),o.fill();const l=new tn(a);return l.anisotropy=8,ii(l)}function k_(r){const n=document.createElement("canvas");n.width=512,n.height=160;const i=n.getContext("2d");i.clearRect(0,0,512,160),i.globalAlpha=.82,i.strokeStyle="#d8b258",i.lineWidth=6,i.strokeRect(10,10,492,140),i.fillStyle="#d8b258",i.textAlign="center",i.textBaseline="middle",i.font='900 92px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif',i.fillText(r,512/2,84),i.globalCompositeOperation="destination-out",i.fillStyle="rgba(0,0,0,0.55)";for(let a=0;a<140;a++){const o=(Math.sin(a*12.9898)*43758.5453%1+1)%1*512,c=(Math.sin(a*78.233)*12543.21%1+1)%1*160;i.fillRect(o,c,2+a%5,1+a%3)}i.globalCompositeOperation="source-over";const s=new tn(n);return s.anisotropy=8,ii(s)}const Nh=new Map;function Zs(r,t,e){const n=Math.min(1,Math.max(0,(e-r)/(t-r)));return n*n*(3-2*n)}function jn(r,t){const e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Qr(r){const t=Nh.get(r);if(t)return t;const e=256,n=document.createElement("canvas");n.width=e,n.height=e;const i=n.getContext("2d"),s=i.createImageData(e,e),a=s.data,o=r==="oil"?3.1:r==="damp"?7.7:r==="rust"?11.3:17.9;for(let l=0;l<e;l++)for(let h=0;h<e;h++){const d=(h+.5)/e-.5,u=(l+.5)/e-.5,f=Math.hypot(d,u)*2,m=Math.atan2(u,d),x=jn(Math.floor(h/3)+o,Math.floor(l/3)-o)*.3+jn(h,l)*.08;let g=0,p=0,v=0,y=0;if(r==="rust"){const E=u+.5,A=jn(Math.floor((d+.5)*22)+o,1.7),R=Math.pow(Math.max(0,1-E/(.25+A*.75)),1.4)*(.35+A*.65),L=Zs(0,.07,E)*(1-Zs(.86,1,E)),M=1-Zs(.3,.48,Math.abs(d)+(jn(Math.floor(l/6),4.2)-.5)*.08);g=Math.min(1,R*L*M*.9),p=118+A*32,v=62+A*20,y=28+A*12}else{const A=.78*(1+.16*Math.sin(m*3+o)+.09*Math.sin(m*5+o*2.3)+.05*Math.sin(m*9+o*4.1)),R=1-Zs(A-.18,A,f);if(r==="oil")g=Math.max(0,R-x*.55)*.85,p=10,v=9,y=8;else if(r==="puddle")g=Math.max(0,R-x*.22)*.82,p=4,v=6,y=8;else{const L=Math.exp(-Math.pow((f-A*.82)/.09,2)),M=1-Zs(A*.2,A*.95,f);p=24+L*30,v=23+L*25,y=20+L*18,g=Math.min(1,(M*.5+L*.34+R*.2)*(.75+x*.5))}}const _=(l*e+h)*4;a[_]=Math.round(Math.min(255,p)),a[_+1]=Math.round(Math.min(255,v)),a[_+2]=Math.round(Math.min(255,y)),a[_+3]=Math.round(Math.max(0,Math.min(1,g))*255)}i.putImageData(s,0,0);const c=new tn(n);return c.anisotropy=4,ii(c),Nh.set(r,c),c}let $s=null;function O_(){if($s)return $s;const r=128,t=180,e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d");n.fillStyle="#cfc8b4",n.fillRect(0,0,r,t),n.fillStyle="#2b2d2f",n.fillRect(12,12,74,10),n.fillStyle="#7a2c24",n.fillRect(12,30,44,6),n.fillStyle="rgba(30,32,34,0.55)";for(let i=0;i<16;i++){const s=48+i*7.4,a=30+i*37%70;n.fillRect(12,s,Math.min(a,r-24),2)}n.fillStyle="rgba(60,50,38,0.16)",n.beginPath(),n.arc(96,132,15,0,Math.PI*2),n.lineWidth=3,n.strokeStyle="rgba(60,50,38,0.28)",n.stroke();for(let i=0;i<90;i++)n.fillStyle=`rgba(40,36,28,${.03+jn(i,2.2)*.06})`,n.fillRect(jn(i,1.1)*r,jn(i,3.3)*t,2+jn(i,5.7)*5,1+jn(i,7.1)*3);return $s=ii(new tn(e)),$s.anisotropy=4,$s}let Jr=null;function z_(){if(Jr)return Jr;const r=512,t=192,e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d");n.clearRect(0,0,r,t),n.fillStyle="#e4d9a8",n.textAlign="left",n.textBaseline="middle",n.font='900 44px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("AMMUNITION",18,46),n.font='700 32px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("9 x 19 MM   68 RDS",18,96),n.font='600 26px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("LOT 04-26   AXON RANGE SUPPLY",18,144),n.globalCompositeOperation="destination-out",n.fillStyle="rgba(0,0,0,0.55)";for(let s=0;s<260;s++){const a=(Math.sin(s*12.9898)*43758.5453%1+1)%1*r,o=(Math.sin(s*78.233)*12543.21%1+1)%1*t;n.fillRect(a,o,1+s%5,1+s%3)}n.globalCompositeOperation="source-over";const i=new tn(e);return i.anisotropy=8,Jr=ii(i),Jr}class H_{group=new Xt;solids=[];spawn=new w(0,0,8.7);ammoCrates=[];physics;mats;glowTex;exitTexture;lamps=[];lampPool=[];poolOwner=[];poolTimer=0;lampBudget=Mo;lampGain=1;viewPos=new w(0,1.6,8.7);zoneObjects=[];visWorldBox=new Ye;visCam=new w;visibleZoneMask=Uh;fogRef;hemiLight;rubberRects=[];tireGeometry=new on(.33,.13,10,24);cageRingGeometry=new on(.17,.008,5,20);chainLinkGeometry=new on(.028,.0075,5,10);env;constructor(t,e,n,i=8){this.physics=e,this.env=n??null,this.group.name="killhouse_map",t.add(this.group),t.background=new Mt(197637);const s=new Bl(329738,.037);t.fog=s,this.fogRef=s;const a=new ip(2832708,395016,.07);this.group.add(a),this.hemiLight=a;const o=Math.min(8,i),c=Dh(1,1,o),l=Dh(1,1,o),h=E_(1,1,o),d=T_(1,1,o),u=R_(1,1,o),f=C_(1,1,o),m=Dn("slate",1,1,o),x=Dn("dark",1,1,o),g=Dn("zinc",1,1,o),p=Dn("green",1,1,o),v=Dn("blue",1,1,o),y=Dn("red",1,1,o),_=Dn("olive",1,1,o),E=F_(),A=N_(),R=this.env,L=new At({map:c.map,normalMap:c.normalMap,roughnessMap:c.roughnessMap,normalScale:new ut(.8,.8),color:8751756,roughness:.85,metalness:.05,envMap:R,envMapIntensity:.22}),M=new At({map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:new ut(1,1),color:8160134,roughness:.95,metalness:.02,envMap:R,envMapIntensity:.1}),S=new At({map:f.map,normalMap:f.normalMap,roughnessMap:f.roughnessMap,normalScale:new ut(1.15,1.15),color:8226188,roughness:1,metalness:.55,envMap:R,envMapIntensity:.3}),C=new At({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:new ut(1.05,1.05),color:16052712,roughness:1,metalness:.02,envMap:R,envMapIntensity:.08}),D=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new ut(.85,.85),color:12037533,roughness:.86,metalness:.02,envMap:R,envMapIntensity:.1}),k=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new ut(.9,.9),color:8885899,roughness:.9,metalness:.04,envMap:R,envMapIntensity:.1}),H=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new ut(.8,.8),color:7298892,roughness:1,metalness:.02,envMap:R,envMapIntensity:.06}),z=new At({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,normalScale:new ut(1.15,1.15),color:11119017,roughness:.96,metalness:.02,envMap:R,envMapIntensity:.1}),G=new At({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,normalScale:new ut(.9,.9),color:10132638,roughness:1,metalness:.02,envMap:R,envMapIntensity:.05}),Y=new At({map:d.map,normalMap:d.normalMap,normalScale:new ut(1.5,1.5),color:7171437,roughness:.94,metalness:.02}),O=new At({map:m.map,normalMap:m.normalMap,roughnessMap:m.roughnessMap,normalScale:new ut(.8,.8),roughness:1,metalness:.78,envMap:R,envMapIntensity:.55}),tt=new At({map:x.map,normalMap:x.normalMap,roughnessMap:x.roughnessMap,normalScale:new ut(.8,.8),roughness:1,metalness:.74,envMap:R,envMapIntensity:.5}),st=new At({map:g.map,normalMap:g.normalMap,roughnessMap:g.roughnessMap,normalScale:new ut(.9,.9),color:12896973,roughness:1,metalness:.78,envMap:R,envMapIntensity:.42}),et=new At({map:A,color:14277081,roughness:.72,metalness:.14,envMap:R,envMapIntensity:.18}),bt=new At({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,normalScale:new ut(.7,.7),color:12174524,roughness:1,metalness:.5,side:Ie,envMap:R,envMapIntensity:.5}),Z=new At({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,normalScale:new ut(.8,.8),color:13094853,roughness:1,metalness:.42,envMap:R,envMapIntensity:.4}),it=new At({map:v.map,normalMap:v.normalMap,roughnessMap:v.roughnessMap,normalScale:new ut(.9,.9),roughness:1,metalness:.52,envMap:R,envMapIntensity:.5}),pt=new At({map:y.map,normalMap:y.normalMap,roughnessMap:y.roughnessMap,normalScale:new ut(.9,.9),roughness:1,metalness:.48,envMap:R,envMapIntensity:.42}),V=new At({map:E,bumpMap:E,bumpScale:.025,color:9410458,roughness:.5,metalness:.72,envMap:R,envMapIntensity:.5}),q=new At({color:1513755,roughness:.94,metalness:.04}),ot=new At({color:11843758,roughness:.86,metalness:.02}),St=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new ut(.9,.9),color:7174733,roughness:.92,metalness:.05,envMap:R,envMapIntensity:.1}),ht=new At({map:_.map,normalMap:_.normalMap,roughnessMap:_.roughnessMap,normalScale:new ut(.8,.8),roughness:1,metalness:.5,envMap:R,envMapIntensity:.42}),Ft=new At({color:794386,emissive:4063108,emissiveIntensity:1.9,roughness:.4,metalness:0}),Gt={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},I=new At({...Gt,map:Qr("oil"),roughness:.22,metalness:.12,envMap:R,envMapIntensity:.45}),Zt=new At({...Gt,map:Qr("damp"),roughness:.94,metalness:.02}),Bt=new At({...Gt,map:Qr("rust"),roughness:.9,metalness:.05}),Pt=new At({...Gt,map:Qr("puddle"),roughness:.06,metalness:.6,envMap:R,envMapIntensity:1.15,color:12570843}),xt=new At({map:O_(),roughness:.92,metalness:0}),ie=new At({color:592652,roughness:.86,metalness:.08});this.mats={concreteFloor:L,concreteWall:M,concreteCeil:S,brickWall:C,plywood:D,plywoodPainted:k,woodDark:H,rubberMat:z,rubberClad:G,tire:Y,steel:O,darkSteel:tt,galvanized:st,hazard:et,lampShade:bt,doorPaint:Z,drumBlue:it,drumRed:pt,catwalk:V,floorJoint:q,laneLine:ot,ammoCrate:St,oliveMetal:ht,ammoLed:Ft,stainOil:I,stainDamp:Zt,stainRust:Bt,puddle:Pt,paper:xt,grilleDark:ie},this.glowTex=ii((()=>{const dt=document.createElement("canvas");dt.width=128,dt.height=128;const Rt=dt.getContext("2d"),ne=Rt.createRadialGradient(64,64,0,64,64,64);return ne.addColorStop(0,"rgba(255,255,255,1)"),ne.addColorStop(.18,"rgba(255,255,255,0.72)"),ne.addColorStop(.45,"rgba(255,255,255,0.2)"),ne.addColorStop(1,"rgba(255,255,255,0)"),Rt.fillStyle=ne,Rt.fillRect(0,0,128,128),new tn(dt)})()),this.exitTexture=B_();for(let dt=0;dt<Mo;dt++){const Rt=new xi(16777215,0,11,2);Rt.position.set(0,ce-.78,0),this.group.add(Rt),this.lampPool.push(Rt),this.poolOwner.push(-1)}this.buildShell(),this.buildInnerWalls(),this.buildWainscot(),this.buildDoorFrames(),this.buildFloorMarks(),this.buildDeepRange(),this.buildWings(),this.buildRealismDetails(),this.batchStaticGeometry()}box(t,e,n,i){const s=new Oe(t,e,n),a=s.getAttribute("uv"),o=s.getAttribute("normal");for(let c=0;c<a.count;c++){const l=Math.abs(o.getX(c)),h=Math.abs(o.getY(c));let d,u;l>.5?(d=n/i,u=e/i):h>.5?(d=t/i,u=n/i):(d=t/i,u=e/i),a.setXY(c,a.getX(c)*d,a.getY(c)*u)}return a.needsUpdate=!0,s}addSolid(t,e,n=!0,i=!0){return t.userData.surface=e,t.castShadow=n,t.receiveShadow=i,this.solids.push(t),t}solidBox(t,e,n,i,s,a,o,c,l,h,d={}){const u=new Q(this.box(n,i,s,h),l);return u.position.set(a,o,c),d.rotY&&(u.rotation.y=d.rotY),d.rotX&&(u.rotation.x=d.rotX),d.rotZ&&(u.rotation.z=d.rotZ),t.add(u),this.addSolid(u,e,d.cast??!0,d.receive??!0)}decoBox(t,e,n,i,s,a,o,c,l=1,h=!1){const d=new Q(this.box(e,n,i,l),c);return d.position.set(s,a,o),d.castShadow=h,t.add(d),d}strut(t,e,n,i,s,a){const o=new w().subVectors(n,e),c=Math.max(.001,o.length()),l=new Q(new Oe(i,c,s),a);return l.position.copy(e).addScaledVector(o,.5),l.quaternion.setFromUnitVectors(new w(0,1,0),o.multiplyScalar(1/c)),t.add(l),l}addRotatedCollider(t,e,n,i,s,a,o){const c=Math.abs(Math.cos(s)),l=Math.abs(Math.sin(s)),h=(n*c+i*l)/2,d=(n*l+i*c)/2;this.physics.addBox(t-h,t+h,a,o,e-d,e+d)}hash(t,e){const n=Math.sin(t*127.1+e*311.7)*43758.5453;return n-Math.floor(n)}buildShell(){const t=this.mats;this.solidBox(this.group,"concrete",26.6,.25,22,0,-.125,0,t.concreteFloor,3.2,{cast:!1}),this.solidBox(this.group,"concrete",26.6,.25,22,0,ce+.125,0,t.concreteCeil,2,{cast:!1}),this.solidBox(this.group,"concrete",Le*2+.6,.25,16.4,0,-.125,-19,t.concreteFloor,3.2,{cast:!1}),this.solidBox(this.group,"concrete",Le*2+.6,.25,16.4,0,ce+.125,-19,t.concreteCeil,2,{cast:!1});const e=3.8,n=.34;this.solidBox(this.group,"concrete",n,e,22,-13-n/2,e/2,0,t.concreteWall,2.8),this.physics.addBox(-13-n,-13,0,e,-11,11),this.solidBox(this.group,"concrete",n,e,22,13+n/2,e/2,0,t.concreteWall,2.8),this.physics.addBox(13,13+n,0,e,-11,11),this.solidBox(this.group,"concrete",26.68,e,n,0,e/2,11+n/2,t.concreteWall,2.8),this.physics.addBox(-13.34,13.34,0,e,11,11+n),this.solidBox(this.group,"concrete",n,e,16.34,-Le-n/2,e/2,-19,t.brickWall,1.25),this.physics.addBox(-Le-n,-Le,0,e,En,-11),this.solidBox(this.group,"concrete",n,e,16.34,Le+n/2,e/2,-19,t.brickWall,1.25),this.physics.addBox(Le,Le+n,0,e,En,-11),this.solidBox(this.group,"concrete",Le*2+.68,e,n,0,e/2,En-n/2,t.brickWall,1.25),this.physics.addBox(-Le-.34,Le+.34,0,e,En-n,En);const i=[{x:-Ri,gaps:[[-23.9,-22.3],[-15.6,-14]]},{x:Ri,gaps:[[-24,-22.4],[-15.4,-13.8]]}];for(const h of i){let d=En;for(const[u,f]of[...h.gaps,[En+16,En+16]]){const m=Math.min(u,-11);if(m-d>.02&&(this.solidBox(this.group,"concrete",gn,ce,m-d,h.x,ce/2,(d+m)/2,t.brickWall,1.25,{cast:!1}),this.physics.addBox(h.x-gn/2,h.x+gn/2,0,ce,d,m)),d=f,d>=-11)break}}const s=[[-Le,-24.9],[-23.3,-Ri],[Ri,22.9],[24.5,Le]];for(const[h,d]of s)this.solidBox(this.group,"concrete",d-h,ce,gn,(h+d)/2,ce/2,-19,t.concreteWall,2.2,{cast:!1}),this.physics.addBox(h,d,0,ce,-19-gn/2,-19+gn/2);const a=[[-Le,ds[0][0]],[ds[0][1],ds[1][0]],[ds[1][1],ds[2][0]],[ds[2][1],Le]];for(const[h,d]of a){const u=d-h;u<=.01||(this.solidBox(this.group,"concrete",u,ce,gn,(h+d)/2,ce/2,-11,t.brickWall,1.25,{cast:!1}),this.physics.addBox(h,d,0,ce,-11-gn/2,-11+gn/2))}const o=.24;this.decoBox(this.group,.05,o,21.9,-12.975,o/2,0,t.concreteWall,1.2),this.decoBox(this.group,.05,o,21.9,12.975,o/2,0,t.concreteWall,1.2),this.decoBox(this.group,25.9,o,.05,0,o/2,10.975,t.concreteWall,1.2),this.decoBox(this.group,.05,o,15.7,-Le+.025,o/2,-19,t.brickWall,1.2),this.decoBox(this.group,.05,o,15.7,Le-.025,o/2,-19,t.brickWall,1.2),this.decoBox(this.group,Le*2-.1,o,.05,0,o/2,En+.025,t.brickWall,1.2);const c=.035,l=.006;for(const h of[-16.4,-21.6])this.decoBox(this.group,Le*2-.8,l,c,0,l/2,h,t.floorJoint,1);for(const h of[-23.2,-8.5,0,8.5,23.2])this.decoBox(this.group,c,l,15.4,h,l/2,-19.2,t.floorJoint,1);for(const h of[7,0,-7])this.decoBox(this.group,25.4,l,c,0,l/2,h,t.floorJoint,1)}buildInnerWalls(){const t=this.mats,e=gn,n=[[3.4,-13,-10.8],[3.4,-9.2,-1],[3.4,1,8.2],[3.4,9.8,13],[-3.4,-13,-10],[-3.4,-8.4,1.2],[-3.4,2.8,8.4],[-3.4,10,13]];for(const[s,a,o]of n){const c=o-a,l=(a+o)/2;this.solidBox(this.group,"concrete",c,ce,e,l,ce/2,s,t.concreteWall,2.4),this.physics.addBox(a,o,0,ce,s-e/2,s+e/2)}const i=[[-4.6,3.4,7.4],[-4.6,8.8,11],[4.6,3.4,5.2],[4.6,6.8,11],[-3.2,-11,-8],[-3.2,-6.4,-3.4],[4.4,-11,-9.2],[4.4,-7.8,-3.4],[-3,-3.4,-1.2],[-3,.4,3.4],[4.2,-3.4,-2.2],[4.2,-.6,3.4]];for(const[s,a,o]of i){const c=o-a,l=(a+o)/2;this.solidBox(this.group,"concrete",e,ce,c,s,ce/2,l,t.concreteWall,2.4),this.physics.addBox(s-e/2,s+e/2,0,ce,a,o)}}wallPanelX(t,e,n,i){const s=this.mats,a=n-e,o=(e+n)/2,c=1.12,l=.04,h=.04;this.solidBox(this.group,"plywood",a,c,h,o,l+c/2,t+i*(h/2),s.plywood,1.4,{cast:!1}),this.decoBox(this.group,a+.02,.075,.075,o,l+c+.035,t+i*.035,s.woodDark,.7,!0),this.decoBox(this.group,a+.01,.09,.022,o,l+.05,t+i*(h+.01),s.hazard,.5);const d=Math.max(2,Math.round(a/1.5)+1);for(let u=0;u<d;u++){const f=e+(u+.5)/d*a;this.decoBox(this.group,.08,c,.035,f,l+c/2,t+i*(h+.016),s.woodDark,.7)}}wallPanelZ(t,e,n,i){const s=this.mats,a=n-e,o=(e+n)/2,c=1.12,l=.04,h=.04;this.solidBox(this.group,"plywood",h,c,a,t+i*(h/2),l+c/2,o,s.plywood,1.4,{cast:!1}),this.decoBox(this.group,.075,.075,a+.02,t+i*.035,l+c+.035,o,s.woodDark,.7,!0),this.decoBox(this.group,.022,.09,a+.01,t+i*(h+.01),l+.05,o,s.hazard,.5);const d=Math.max(2,Math.round(a/1.5)+1);for(let u=0;u<d;u++){const f=e+(u+.5)/d*a;this.decoBox(this.group,.035,c,.08,t+i*(h+.016),l+c/2,f,s.woodDark,.7)}}buildWainscot(){this.wallPanelX(3.51,-9.14,-1.06,1),this.wallPanelX(3.51,1.06,8.14,1),this.wallPanelX(3.29,-9.1,-4.78,-1),this.wallPanelX(3.29,4.78,8.1,-1),this.wallPanelZ(-4.49,3.62,7.3,1),this.wallPanelZ(-4.49,8.9,10.9,1),this.wallPanelZ(4.49,3.62,5.1,-1),this.wallPanelZ(4.49,6.9,10.9,-1),this.wallPanelX(-3.29,-12.85,-10.1,1),this.wallPanelX(-3.29,-8.3,-3.2,1),this.wallPanelX(-3.29,2.95,8.3,1),this.wallPanelX(-3.29,10.1,12.8,1)}buildDoorFrames(){const t=this.mats;for(const e of I_){const n=e.b-e.a,i=(e.a+e.b)/2;if(e.axis==="x"){this.solidBox(this.group,"metal",n+.14,.24,.27,i,2.54,e.pos,t.hazard,.62);for(const s of[e.a,e.b])this.solidBox(this.group,"metal",.075,2.44,.27,s,1.22,e.pos,t.hazard,.5,{cast:!1});this.solidBox(this.group,"metal",n,.008,.24,i,.004,e.pos,t.hazard,.4,{cast:!1,receive:!0}),this.solidBox(this.group,"concrete",n,ce-2.66,gn,i,2.66+(ce-2.66)/2,e.pos,t.concreteWall,2.4,{cast:!1})}else{this.solidBox(this.group,"metal",.27,.24,n+.14,e.pos,2.54,i,t.hazard,.62);for(const s of[e.a,e.b])this.solidBox(this.group,"metal",.27,2.44,.075,e.pos,1.22,s,t.hazard,.5,{cast:!1});this.solidBox(this.group,"metal",.24,.008,n,e.pos,.004,i,t.hazard,.4,{cast:!1,receive:!0}),this.solidBox(this.group,"concrete",gn,ce-2.66,n,e.pos,2.66+(ce-2.66)/2,i,t.concreteWall,2.4,{cast:!1})}}}addRubberMat(t,e,n,i){this.solidBox(this.group,"rubber",n,.012,i,t,.006,e,this.mats.rubberMat,.85,{cast:!1,receive:!0}),this.rubberRects.push({minX:t-n/2,maxX:t+n/2,minZ:e-i/2,maxZ:e+i/2})}addFloorLabel(t,e,n,i=1.7,s=0){const a=k_(t),o=new Q(new Re(i,i*.3125),new Je({map:a,transparent:!0,depthWrite:!1,opacity:.62,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));o.position.set(e,.02,n),o.rotation.set(-Math.PI/2,0,s),o.renderOrder=1,o.raycast=()=>{},this.group.add(o);const c=new Ye(new w(e-i*.62,0,n-i*.62),new w(e+i*.62,.1,n+i*.62));this.trackZoneObject(o,this.zoneMaskForBounds(c))}buildFloorMarks(){this.addRubberMat(0,7.1,2.6,6.6),this.addRubberMat(-9.6,8.7,3.8,2.4),this.addRubberMat(8.8,6.1,7.6,1.9),this.addRubberMat(0,0,2,6.2),this.addRubberMat(8.1,-.4,3.4,2.2),this.addRubberMat(.7,-7.2,2.6,4.2),this.addFloorLabel("BAY 01",-2.55,8.6,1.55,.04),this.addFloorLabel("BAY 02",-8.5,6.55,1.5,-.05),this.addFloorLabel("BAY 03",8.7,8.55,1.5,.03),this.addFloorLabel("BAY 04",-8.5,2.72,1.45,.02),this.addFloorLabel("BAY 05",8.25,2.68,1.45,-.02),this.addFloorLabel("BAY 06",-8.6,-4.65,1.5,.02),this.addFloorLabel("BAY 07",2.2,-6.5,1.45,-.03),this.addFloorLabel("BAY 08",7.65,-5,1.45,.03);const t=this.decoBox(this.group,1.5,.006,1.15,2.72,.005,8.2,this.mats.hazard,.5);t.rotation.y=-.55,this.buildCladding(),this.buildProps(),this.buildOverhead(),this.buildLamps(),this.buildExitDoors(),this.buildSignage()}addCladding(t,e,n,i,s,a=.04,o=2.74){const c=o-a,l=new Re(s,c),h=l.getAttribute("uv");for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*(s/1.15),h.getY(u)*(c/1.15));h.needsUpdate=!0;const d=new Q(l,this.mats.rubberClad);t==="z"?(d.position.set(i,a+c/2,e+n*.014),d.rotation.y=n===1?0:Math.PI):(d.position.set(e+n*.014,a+c/2,i),d.rotation.y=n===1?Math.PI/2:-Math.PI/2),this.group.add(d),this.addSolid(d,"rubber",!1,!0),t==="z"?(this.decoBox(this.group,s+.05,.055,.036,i,o+.03,e+n*.032,this.mats.steel,.6),this.decoBox(this.group,s+.05,.05,.036,i,a-.022,e+n*.032,this.mats.steel,.6)):(this.decoBox(this.group,.036,.055,s+.05,e+n*.032,o+.03,i,this.mats.steel,.6),this.decoBox(this.group,.036,.05,s+.05,e+n*.032,a-.022,i,this.mats.steel,.6))}buildCladding(){this.addCladding("x",-13,1,8.65,4.3),this.addCladding("x",13,-1,5.6,4.4),this.addCladding("x",-13,1,1,4),this.addCladding("x",13,-1,-1,4),this.addCladding("x",-13,1,-6,4),this.addCladding("x",13,-1,-8.6,4),this.addCladding("z",-11,1,.9,3.2),this.addCladding("x",4.09,-1,.9,2.8)}addCrate(t,e,n,i,s,a,o=0,c=!1){const l=this.mats,h=new Xt;h.position.set(t,o,e),h.rotation.y=a,this.group.add(h),this.solidBox(h,"plywood",n,i,s,0,i/2,0,c?l.plywoodPainted:l.plywood,1.35,{cast:!0});const d=.075;for(const m of[-1,1])for(const x of[-1,1])this.decoBox(h,d,i+.014,d,m*(n/2-d/2+.014),i/2,x*(s/2-d/2+.014),l.woodDark,.7,!0);for(const m of[.04,i-.04]){for(const x of[-1,1])this.decoBox(h,n+.032,.075,.035,0,m,x*(s/2+.012),l.woodDark,.7);for(const x of[-1,1])this.decoBox(h,.035,.075,s+.032,x*(n/2+.012),m,0,l.woodDark,.7)}const u=Math.atan2(i-.2,n-.2),f=this.decoBox(h,Math.hypot(n-.2,i-.2)+.04,.07,.03,0,i/2,s/2+.027,l.woodDark,.7);f.rotation.z=c?u:-u,this.decoBox(h,.16,.075,.012,n/2-.18,i*.64,s/2+.047,l.hazard,.35),this.addRotatedCollider(t,e,n,s,a,o,o+i)}addBarricade(t,e,n,i=1.8,s=1.04){const a=this.mats,o=new Xt;o.position.set(t,0,e),o.rotation.y=n,this.group.add(o);const c=.085,l=.085;this.solidBox(o,"plywood",i,s,l,0,c+s/2,0,a.plywoodPainted,1.25,{cast:!0}),this.decoBox(o,i+.08,.075,.125,0,c+s+.032,0,a.woodDark,.7,!0);for(const h of[-1,1])for(const d of[-.36,.36])this.decoBox(o,.085,s,.028,d*i,c+s/2,h*(l/2+.014),a.woodDark,.6);for(const h of[-1,1]){const d=h*(i/2-.2);this.solidBox(o,"plywood",.12,.075,.78,d,.0375,0,a.woodDark,.7,{cast:!1});for(const u of[-1,1])this.strut(o,new w(d,.07,u*.34),new w(d,c+.82,u*(l/2+.02)),.07,.055,a.woodDark)}this.decoBox(o,i*.84,.075,.012,0,c+.16,l/2+.008,a.hazard,.45),this.addRotatedCollider(t,e,i+.04,.42,n,0,c+s)}addTireStack(t,e,n,i){const s=new Xt;s.position.set(t,0,e),this.group.add(s);for(let o=0;o<n;o++){const c=new Q(this.tireGeometry,this.mats.tire);c.rotation.order="YXZ",c.rotation.set(Math.PI/2,this.hash(i,o)*Math.PI*2,0);const l=(this.hash(i+3,o)-.5)*.075*(o>0?1:.3),h=(this.hash(i+9,o)-.5)*.075*(o>0?1:.3);c.position.set(l,.132+o*.232,h),s.add(c),this.addSolid(c,"rubber",!0,!0)}const a=.132+(n-1)*.232+.13;this.physics.addBox(t-.45,t+.45,0,a,e-.45,e+.45)}addDrum(t,e,n,i=0){const s=this.mats,a=n==="blue"?s.drumBlue:s.drumRed,o=new Xt;o.position.set(t,0,e),o.rotation.y=i,this.group.add(o);const c=new Q(new he(.29,.29,.88,22,1),a);c.position.y=.44,o.add(c),this.addSolid(c,"metal",!0,!0);for(const l of[.27,.61]){const h=new Q(new on(.294,.012,6,26),s.steel);h.rotation.x=Math.PI/2,h.position.y=l,o.add(h)}for(const l of[.008,.878]){const h=new Q(new he(.3,.3,.02,22),s.steel);h.position.y=l,o.add(h)}this.physics.addBox(t-.27,t+.27,0,.9,e-.27,e+.27)}addColumn(t,e){const n=this.mats;this.solidBox(this.group,"concrete",.46,ce,.46,t,ce/2,e,n.concreteWall,2,{cast:!0}),this.physics.addBox(t-.23,t+.23,0,ce,e-.23,e+.23),this.decoBox(this.group,.474,.3,.474,t,.17,e,n.hazard,.42),this.decoBox(this.group,.5,.085,.5,t,2.46,e,n.darkSteel,.6),this.decoBox(this.group,.5,.085,.5,t,ce-.06,e,n.darkSteel,.6)}buildProps(){const t=[[-8.9,10],[6.6,9.6],[-11.6,-2.3],[11.2,-2.4],[-6.2,-6.2],[-10.6,-9.4],[-1,-9.55],[3,-6.6],[6,-9.7],[9.9,1.6]];for(const[e,n]of t)this.addColumn(e,n);this.addCrate(3.72,9.92,1,.8,.9,.12,0,!1),this.addCrate(3.7,9.98,.72,.52,.66,-.18,.8,!0),this.addCrate(6.1,4.25,1,.85,.85,-.08,0,!0),this.addCrate(11.8,6.8,.9,.8,.9,.3,0,!1),this.addCrate(-12.2,10.2,1.1,.9,.9,.05,0,!1),this.addCrate(-12.25,2.72,.95,.8,.8,-.06,0,!0),this.addCrate(12.14,2.55,1,.85,.85,.06,0,!1),this.addCrate(-4.6,-4.35,.95,.85,.85,.1,0,!1),this.addCrate(-2.4,-9.95,.95,.8,.85,-.12,0,!0),this.addCrate(5.3,-4.5,1,.85,.85,.15,0,!0),this.addBarricade(-3.05,6.35,.18),this.addBarricade(-8.2,7.2,-.22),this.addBarricade(7.4,7.3,-.35),this.addBarricade(-7,1.55,-.15),this.addBarricade(7.05,.85,.28),this.addBarricade(-6.6,-7.9,.25),this.addBarricade(-.95,-6.3,-.18),this.addBarricade(6.4,-7.9,-.3),this.addTireStack(-3.95,9.9,4,1),this.addTireStack(-6.1,4.25,4,2),this.addTireStack(11.15,9.95,4,3),this.addTireStack(12.05,9.55,3,4),this.addTireStack(-11.8,-.5,4,5),this.addTireStack(11.6,2.42,4,6),this.addTireStack(2.45,-10.4,3,7),this.addTireStack(-12.1,-10.15,4,8),this.addTireStack(11.55,-10.1,4,9),this.addDrum(3.95,7.15,"blue",.3),this.addDrum(-12.3,4.1,"red",.8),this.addDrum(-4.3,-10.32,"blue",.1),this.addDrum(12.1,1.35,"red",.5)}buildOverhead(){const t=this.mats,e=new Oe(26.2,.075,.075),n=new Oe(.055,.38,.055),i=new Oe(2.12,.045,.045),s=Math.atan2(.35,2);for(const f of[-8.4,-2.2,4.6,8.9]){const m=new Q(e,t.steel);m.position.set(0,3.05,f),this.group.add(m);const x=new Q(e,t.steel);x.position.set(0,3.47,f),this.group.add(x);for(let g=0;g<=13;g++){const p=new Q(n,t.steel);p.position.set(-13+g*2,3.26,f),this.group.add(p)}for(let g=0;g<13;g++){const p=new Q(i,t.steel);p.position.set(-13+g*2+1,3.26,f),p.rotation.z=g%2===0?s:-s,this.group.add(p)}}for(const f of[-10.5,-5.2,0,5.2,10.5])this.decoBox(this.group,.085,.085,21.9,f,3.505,0,t.darkSteel);this.decoBox(this.group,.64,.36,21.4,10.95,3.18,.35,t.galvanized);for(let f=-9.6;f<=10.41;f+=2.5)this.decoBox(this.group,.68,.4,.055,10.95,3.18,f,t.darkSteel);for(const f of[-9,-4.2,.5,5.4,9.8])for(const m of[-1,1])this.decoBox(this.group,.025,.2,.05,10.95+m*.335,3.44,f,t.darkSteel);const a=new Q(new he(.19,.19,21.6,16),t.galvanized);a.rotation.x=Math.PI/2,a.position.set(-11.55,3.28,0),this.group.add(a);for(const f of[-8,-3,2.2,7])this.decoBox(this.group,.48,.04,.08,-11.55,3.53,f,t.darkSteel);const o=Dn("red",1,1,8),c=new At({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,roughness:1,metalness:.45,envMap:this.env,envMapIntensity:.4}),l=new Q(new he(.07,.07,25.6,12),c);l.rotation.z=Math.PI/2,l.position.set(0,3.2,9.4),this.group.add(l);for(const f of[-10.5,-5.2,0,5.2,10.5])this.decoBox(this.group,.05,.26,.2,f,3.4,9.4,t.darkSteel);const h=Dn("green",1,1,8),d=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,metalness:.4,envMap:this.env,envMapIntensity:.35}),u=new Q(new he(.055,.055,21.7,12),d);u.rotation.x=Math.PI/2,u.position.set(-12.55,3.3,0),this.group.add(u),this.decoBox(this.group,25.7,.06,1,0,2.56,-10.42,t.catwalk,.7);for(let f=-12.4;f<=12.41;f+=2.48)this.decoBox(this.group,.05,.86,.05,f,3.02,-9.95,t.darkSteel),this.decoBox(this.group,.05,.05,.92,f,2.505,-10.46,t.darkSteel),this.strut(this.group,new w(f,2.18,-10.92),new w(f,2.52,-10.3),.06,.055,t.darkSteel);this.decoBox(this.group,25.8,.05,.05,0,3.44,-9.95,t.steel),this.decoBox(this.group,25.8,.04,.04,0,3.05,-9.95,t.steel),this.decoBox(this.group,25.7,.13,.03,0,2.54,-9.92,t.darkSteel);for(const f of[12.48,12.8])this.decoBox(this.group,.05,2.56,.05,f,1.33,-9.85,t.darkSteel);for(let f=.32;f<=2.5;f+=.3){const m=new Q(new he(.018,.018,.32,8),t.steel);m.rotation.z=Math.PI/2,m.position.set(12.64,f,-9.85),this.group.add(m)}}addLamp(t,e,n,i,s,a,o=0){const c=this.mats,l=new Xt;l.position.set(t,ce,e),this.group.add(l);const h=new Q(new he(.018,.018,.5,8),c.darkSteel);h.position.y=-.25,l.add(h);const d=new Q(new he(.085,.11,.05,14),c.darkSteel);d.position.y=-.025,l.add(d);const u=new Q(new he(.085,.315,.25,22,1,!0),c.lampShade);u.position.y=-.62,l.add(u);const f=new Q(new he(.062,.085,.075,16),c.lampShade);f.position.y=-.49,l.add(f);const m=new Q(new on(.315,.011,6,26),c.darkSteel);m.rotation.x=Math.PI/2,m.position.y=-.745,l.add(m);const x=new At({color:2368030,emissive:new Mt(n),emissiveIntensity:3.2,roughness:.35,metalness:0}),g=new Q(new Wl(.07,16,12),x);g.position.y=-.71,l.add(g);for(let R=0;R<6;R++){const L=R/6*Math.PI*2;this.strut(l,new w(Math.cos(L)*.2,-.75,Math.sin(L)*.2),new w(Math.cos(L)*.075,-.875,Math.sin(L)*.075),.009,.009,c.darkSteel)}const p=new Q(this.cageRingGeometry,c.darkSteel);p.rotation.x=Math.PI/2,p.position.y=-.79,l.add(p);const v=new Q(new on(.08,.007,5,18),c.darkSteel);v.rotation.x=Math.PI/2,v.position.y=-.875,l.add(v);const y=new Fi({map:this.glowTex,color:n,transparent:!0,opacity:.3,depthWrite:!1,blending:ln}),_=new _s(y);_.scale.set(1.5,1.5,1),_.position.y=-.72,l.add(_);const E=new Ye(new w(t-.55,.2,e-.55),new w(t+.55,ce,e+.55)),A=this.zoneMaskForBounds(E);this.trackZoneObject(l,A),this.lamps.push({root:l,bulb:g,bulbMat:x,glowMat:y,glow:_,color:new Mt(n),base:i,mode:s,seed:a,sway:o,phase:a*3.1,f:1,zoneMask:A})}buildLamps(){this.addLamp(.25,6.2,16767404,11.5,0,1.1),this.addLamp(-8.6,7.5,16765600,10.5,2,2.3,.012),this.addLamp(8.7,7.3,15002868,10.5,1,3.7),this.addLamp(-8.2,.4,16767406,9,0,4.4,.01),this.addLamp(8.2,.3,15265782,10,2,5.9),this.addLamp(-8,-7.3,16764828,9.5,1,6.2,.008),this.addLamp(.9,-7,14542834,8.5,0,7.6),this.addLamp(8.5,-7.2,16766630,10.5,2,8.8)}addExitDoor(t,e,n){const i=this.mats,s=new Xt;s.position.set(t,0,e),s.rotation.y=n===1?0:Math.PI,this.group.add(s);for(const h of[-1,1]){this.decoBox(s,.12,2.34,.15,h*1.14,1.17,.065,i.darkSteel,.6),this.solidBox(s,"metal",1.04,2.2,.07,h*.525,1.1,.075,i.doorPaint,1,{cast:!1}),this.decoBox(s,.96,.24,.012,h*.525,.2,.117,i.steel,.5),this.decoBox(s,.96,.035,.012,h*.525,1.98,.117,i.steel,.5);const d=new Q(new he(.026,.026,.86,10),i.steel);d.rotation.z=Math.PI/2,d.position.set(h*.525,1.07,.19),s.add(d);for(const m of[-.34,.34])this.decoBox(s,.045,.085,.1,h*.525+m,1.07,.145,i.darkSteel,.4);const u=new At({color:791574,roughness:.16,metalness:.35,emissive:1454116,emissiveIntensity:.55,envMap:this.env,envMapIntensity:.7}),f=new Q(new Re(.2,.52),u);f.position.set(h*.525,1.62,.114),s.add(f)}this.decoBox(s,2.36,.16,.16,0,2.3,.065,i.darkSteel,.6),this.decoBox(s,.024,2.2,.014,0,1.1,.113,i.darkSteel,.4);const a=new Je({map:this.exitTexture,color:new Mt(2,2,2),toneMapped:!1}),o=new Q(new Re(1.15,.36),a);o.position.set(0,2.72,.03),s.add(o);const c=new _s(new Fi({map:this.glowTex,color:4063110,transparent:!0,opacity:.22,depthWrite:!1,blending:ln}));c.scale.set(1.9,.95,1),c.position.set(0,2.72,.05),s.add(c);const l=new Ye(new w(t-1.3,0,e-.35),new w(t+1.3,2.9,e+.35));this.trackZoneObject(s,this.zoneMaskForBounds(l))}buildExitDoors(){this.addExitDoor(0,11,-1),this.addExitDoor(.9,-11,1)}addSignPlane(t,e,n,i,s,a,o){const c=new At({map:t,roughness:.78,metalness:.18,emissive:new Mt(16777215),emissiveMap:t,emissiveIntensity:.1,envMap:this.env,envMapIntensity:.2}),l=new Q(new Re(e,n),c);l.position.set(i,s,a),l.rotation.y=o,this.group.add(l);const h=Math.max(e,n)*.55,d=new Ye(new w(i-h,s-n/2,a-h),new w(i+h,s+n/2,a+h));this.trackZoneObject(l,this.zoneMaskForBounds(d))}buildSignage(){this.addSignPlane(ke("KILLHOUSE // 03","LIVE FIRE RANGE  ·  BAY 01","#d8b258"),2.3,.72,0,3.02,3.526,0),this.addSignPlane(ke("RESTRICTED","AUTHORIZED PERSONNEL ONLY","#d65a3a"),1.5,.5,4.476,1.95,8.9,-Math.PI/2),this.addSignPlane(ke("DEEP RANGE","BAYS 06  ·  07  ·  08","#d8b258"),2,.64,2,3,-3.276,0)}buildDeepRange(){this.buildDeepMarks(),this.buildDeepCladding(),this.buildDeepProps(),this.buildDeepOverhead(),this.buildDeepLamps(),this.buildDeepSigns()}buildDeepMarks(){this.addRubberMat(0,-12.55,21,1.5),this.addRubberMat(-4,-14.9,2.4,2.6),this.addRubberMat(4,-14.9,2.4,2.6);for(const t of[-7.9,-2.65,2.65,7.9])this.decoBox(this.group,.07,.005,6.6,t,.0025,-15.8,this.mats.laneLine,1);for(const t of[-17.6,-21.4,-25.2])this.decoBox(this.group,15.9,.005,.05,0,.0025,t,this.mats.laneLine,1);this.addFloorLabel("BAY 09",-9.3,-13.5,1.5,.03),this.addFloorLabel("BAY 10",.4,-13.5,1.5,-.02),this.addFloorLabel("BAY 11",9.4,-13.5,1.5,.02),this.addFloorLabel("DEEP RANGE",0,-16.55,3,0),this.addFloorLabel("10 M",-11.2,-17.9,1.2,0),this.addFloorLabel("20 M",11.2,-21.7,1.2,0),this.addFloorLabel("25 M",0,-25.1,1.5,0)}buildDeepCladding(){const t=this.mats;this.addCladding("z",En,1,0,33.2,.16,3.3);const e=this.decoBox(this.group,33.2,.065,1.7,0,.45,-26,t.darkSteel,2.2,!0);e.rotation.x=.55,this.physics.addBox(-16.6,16.6,0,.9,-26.85,-25.2),this.decoBox(this.group,33.2,.14,.03,0,3.41,En+.185,t.hazard,.6)}addFiringBench(t,e,n){const i=this.mats,s=new Xt;s.position.set(t,0,e),this.group.add(s);const a=.98;this.solidBox(s,"plywood",n,.05,.62,0,a-.025,0,i.plywoodPainted,1.2,{cast:!0}),this.decoBox(s,n+.04,.06,.03,0,a-.03,.32,i.woodDark,.6,!0),this.decoBox(s,n+.04,.06,.03,0,a-.03,-.32,i.woodDark,.6,!0);for(const o of[-1,1]){for(const c of[-1,1])this.decoBox(s,.055,a-.05,.055,o*(n/2-.1),(a-.05)/2,c*.26,i.darkSteel,.5,!0);this.decoBox(s,.04,.04,.56,o*(n/2-.1),.16,0,i.darkSteel,.5)}this.solidBox(s,"plywood",n-.24,.035,.5,0,.18,0,i.plywood,1.1,{cast:!1}),this.physics.addBox(t-n/2,t+n/2,0,a,e-.33,e+.33)}buildDeepProps(){const t=this.mats,e=[[-11.3,-13.5],[11.3,-13.5],[-11.3,-24.4],[11.3,-24.4],[-15.9,-19],[15.9,-19]];for(const[n,i]of e)this.addColumn(n,i);this.addFiringBench(-3.9,-13.25,2.8),this.addFiringBench(4.1,-13.25,2.6),this.addAmmoCan(this.group,-4.55,1.005,-13.2,.12),this.addAmmoCan(this.group,-4.2,1.005,-13.08,-.22),this.addAmmoCan(this.group,-4.4,1.219,-13.2,.05),this.addAmmoCan(this.group,4.55,1.005,-13.18,.18),this.addAmmoCan(this.group,3.7,1.005,-13.3,-.1),this.decoBox(this.group,.5,.045,.36,3.14,1.028,-13.3,t.woodDark,.5,!0),this.addAmmoCan(this.group,-4.95,0,-13.64,.3),this.addAmmoCan(this.group,-4.6,0,-13.66,-.15),this.addAmmoCan(this.group,4.92,0,-13.68,.2),this.addBarricade(-2.75,-15,Math.PI/2,2.5,1.02),this.addBarricade(2.75,-15,Math.PI/2,2.5,1.02),this.addBarricade(-8.2,-19.8,.12,2),this.addBarricade(8.4,-19.2,-.1,2),this.addCrate(13.5,-14,1,.85,.9,.16,0,!1),this.addCrate(13.42,-14.06,.72,.52,.66,-.2,.85,!0),this.addCrate(-13.6,-16.1,.95,.8,.85,-.1,0,!0),this.addDrum(-13.2,-12.5,"red",.4),this.addDrum(13.1,-23.3,"blue",.7),this.addDrum(-13.3,-21.6,"blue",.15),this.addTireStack(13.6,-12.6,3,21),this.addTireStack(-13.5,-24.5,4,22),this.addTireStack(12.5,-24.7,3,23)}buildDeepOverhead(){const t=this.mats,e=new Oe(Ri*2-.4,.075,.075),n=new Oe(.055,.38,.055),i=new Oe(2.12,.045,.045),s=Math.atan2(.35,2);for(const h of[-14.8,-19.6,-24.4]){const d=new Q(e,t.steel);d.position.set(0,3.05,h),this.group.add(d);const u=new Q(e,t.steel);u.position.set(0,3.47,h),this.group.add(u);for(let f=0;f<=17;f++){const m=new Q(n,t.steel);m.position.set(-16+f*2,3.26,h),this.group.add(m)}for(let f=0;f<17;f++){const m=new Q(i,t.steel);m.position.set(-16+f*2+1,3.26,h),m.rotation.z=f%2===0?s:-s,this.group.add(m)}}for(const h of[-15.2,-10.4,-5.2,0,5.2,10.4,15.2])this.decoBox(this.group,.085,.085,15.6,h,3.505,-19,t.darkSteel);this.decoBox(this.group,.64,.36,14.6,14.4,3.18,-19,t.galvanized);for(let h=-25.8;h<=-12.21;h+=2.4)this.decoBox(this.group,.68,.4,.055,14.4,3.18,h,t.darkSteel);for(const h of[-24.6,-19.6,-14.6])for(const d of[-1,1])this.decoBox(this.group,.025,.2,.05,14.4+d*.335,3.44,h,t.darkSteel);const a=new Q(new he(.19,.19,15.4,16),t.galvanized);a.rotation.x=Math.PI/2,a.position.set(-15.3,3.28,-19),this.group.add(a);for(const h of[-24,-19,-14])this.decoBox(this.group,.48,.04,.08,-15.3,3.53,h,t.darkSteel);const o=Dn("red",1,1,8),c=new At({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,roughness:1,metalness:.45,envMap:this.env,envMapIntensity:.4}),l=new Q(new he(.07,.07,Ri*2-.6,12),c);l.rotation.z=Math.PI/2,l.position.set(0,3.22,-26.55),this.group.add(l);for(const h of[-13.5,-6.8,0,6.8,13.5])this.decoBox(this.group,.05,.3,.2,h,3.4,-26.55,t.darkSteel);for(const h of[-12.9,-17.2]){const d=new Q(new he(.022,.022,Ri*2-1.2,8),t.darkSteel);d.rotation.z=Math.PI/2,d.position.set(0,3.42,h),this.group.add(d)}}buildDeepLamps(){this.addLamp(-9.4,-16.6,16769211,11,0,9.1),this.addLamp(0,-15.2,15134197,10,1,10.3),this.addLamp(9.3,-17.2,16767408,11,2,11.4),this.addLamp(0,-22.6,16766632,12,0,12.6)}buildDeepSigns(){this.addSignPlane(ke("DEEP RANGE","25 METRE STEEL LANE  ·  LIVE FIRE","#d8b258"),2.6,.72,8.75,3.04,-11.12,Math.PI),this.addSignPlane(ke("BAY 09","DEEP RANGE ACCESS","#d8b258"),1.6,.5,-9.1,3,-11.12,Math.PI),this.addSignPlane(ke("BAY 10","10 M  ·  20 M  ·  25 M","#d8b258"),1.6,.5,-16.95,2.1,-15.6,Math.PI/2),this.addSignPlane(ke("DANGER","MUZZLE DOWNRANGE AT ALL TIMES","#d65a3a"),1.7,.5,16.95,2.1,-16.4,-Math.PI/2),this.addSignPlane(ke("DEEP RANGE","THROUGH THE NORTH DOORS","#d8b258"),1.6,.46,2.9,2.36,-10.875,0),this.addExitDoor(-15.35,-11.115,-1)}ammoStencilMat=null;getAmmoStencil(){return this.ammoStencilMat||(this.ammoStencilMat=new At({map:z_(),transparent:!0,roughness:.86,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.ammoStencilMat}addAmmoCrate(t,e,n,i=!0){const s=this.mats,a=new Xt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);const o=.94,c=.56,l=.08,h=.42;for(const m of[-1,1])this.decoBox(a,.1,l,c-.06,m*(o/2-.16),l/2,0,s.woodDark,.5);this.solidBox(a,"plywood",o,h,c,0,l+h/2,0,s.ammoCrate,1.1,{cast:!0}),this.decoBox(a,o+.04,.05,c+.04,0,l+h+.025,0,s.ammoCrate,1.1,!0);for(const m of[-1,1])this.decoBox(a,o+.05,.035,.04,0,l+h+.066,m*(c/2-.08),s.woodDark,.6,!0);for(const m of[-1,1]){for(const x of[-1,1])this.decoBox(a,.07,h+.03,.012,m*(o/2-.035),l+h/2,x*(c/2+.007),s.darkSteel,.4);this.decoBox(a,.075,.085,.02,m*.26,l+h-.012,c/2+.012,s.steel,.4),this.decoBox(a,.03,.09,.2,m*(o/2+.016),l+h*.62,0,s.woodDark,.4)}const d=this.getAmmoStencil(),u=new Q(new Re(.76,.285),d);u.position.set(0,l+h/2+.005,c/2+.013),a.add(u);const f=new Q(new Re(.76,.285),d);f.rotation.x=-Math.PI/2,f.position.set(0,l+h+.053,.01),a.add(f),this.decoBox(a,.075,.05,.02,-o/2+.105,l+h-.085,c/2+.016,s.darkSteel,.4),this.decoBox(a,.036,.022,.014,-o/2+.105,l+h-.085,c/2+.03,s.ammoLed,.4),this.addRotatedCollider(t,e,o+.06,c+.06,n,0,l+h+.08),i&&this.ammoCrates.push({x:t,z:e})}addAmmoCan(t,e,n,i,s){const a=this.mats,o=new Xt;o.position.set(e,n,i),o.rotation.y=s,t.add(o),this.decoBox(o,.3,.17,.15,0,.085,0,a.oliveMetal,.4),this.decoBox(o,.31,.028,.16,0,.184,0,a.oliveMetal,.4),this.decoBox(o,.13,.022,.035,0,.208,0,a.darkSteel,.4),this.decoBox(o,.045,.06,.018,.07,.175,.083,a.steel,.4)}addShelving(t,e,n,i,s){const a=this.mats,o=new Xt;o.position.set(t,0,e),o.rotation.y=n,this.group.add(o);const c=.52,l=2.05;for(const d of[-1,1]){for(const u of[-1,1])this.decoBox(o,.055,l,.055,d*(i/2-.03),l/2,u*(c/2-.03),a.darkSteel,.5);this.decoBox(o,.03,.04,c,d*(i/2-.03),.35,0,a.darkSteel,.5)}const h=[.2,.76,1.32,1.86];for(let d=0;d<h.length;d++){const u=h[d];this.decoBox(o,i-.06,.035,c-.04,0,u,0,a.galvanized,.8);const f=Math.max(2,Math.floor((i-.2)/.44));for(let m=0;m<f;m++){const x=this.hash(s+d*7,m*3.1),g=-i/2+.28+m*(i-.56)/Math.max(1,f-1);if(x<.55)this.addAmmoCan(o,g,u+.018,.02,(this.hash(s,m)-.5)*.4),x<.22&&this.addAmmoCan(o,g+.02,u+.232,0,(this.hash(s+2,m)-.5)*.35);else if(x<.86){const p=.32+this.hash(s+4,m)*.1,v=.2+this.hash(s+5,m)*.12;this.decoBox(o,p,v,.3,g,u+.018+v/2,.01,a.plywood,.7)}}}this.addRotatedCollider(t,e,i,c+.04,n,0,l)}addLockerBank(t,e,n,i){const s=this.mats,a=new Xt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);const o=.45,c=o*i,l=.48,h=1.92;this.decoBox(a,c+.02,.08,l,0,.04,0,s.darkSteel,.5),this.solidBox(a,"metal",c,h-.08,l,0,.08+(h-.08)/2,0,s.doorPaint,1,{cast:!0});for(let d=0;d<=i;d++)this.decoBox(a,.014,h-.16,.014,-c/2+d*o,.08+(h-.08)/2,l/2+.007,s.darkSteel,.4);for(let d=0;d<i;d++){const u=-c/2+o*(d+.5);for(let f=0;f<3;f++)this.decoBox(a,.24,.014,.01,u,1.52+f*.045,l/2+.006,s.darkSteel,.4);this.decoBox(a,.03,.13,.03,u+o*.3,1.02,l/2+.016,s.steel,.4),this.decoBox(a,.06,.045,.01,u,1.71,l/2+.006,s.hazard,.3)}this.decoBox(a,c+.04,.03,l+.04,0,h+.015,0,s.darkSteel,.5),this.addRotatedCollider(t,e,c+.02,l+.02,n,0,h)}addPallet(t,e,n,i){const s=this.mats,a=new Xt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);for(const c of[-.42,0,.42])this.decoBox(a,1.06,.05,.09,0,.025,c,s.woodDark,.5);for(let c=0;c<6;c++)this.decoBox(a,.11,.03,1.06,-.46+c*.184,.065,0,s.plywood,.8);let o=.08;if(i==="ammo"){for(let c=0;c<3;c++)for(let l=0;l<3;l++){const h=-.36+c*.36,d=-.3+l*.3;this.addAmmoCan(a,h,.08,d,(c+l)%2===0?.05:-.08),(c+l)%2===0&&this.addAmmoCan(a,h,.08+.214,d,.03)}o=.08+.43}else i==="crates"&&(this.addCrate(t-.27,e-.27,.5,.4,.48,n+.04,.08,!0),this.addCrate(t+.27,e-.27,.5,.4,.48,n-.05,.08,!1),this.addCrate(t-.27,e+.27,.5,.4,.48,n+.07,.08,!1),this.addCrate(t+.27,e+.27,.5,.4,.48,n-.03,.08,!0),this.addCrate(t-.02,e+.02,.5*.92,.4*.9,.48*.92,n+.18,.08+.4,!0),o=.08+.4*1.9);this.addRotatedCollider(t,e,1.08,1.08,n,0,o)}addWorkbench(t,e,n,i){const s=this.mats,a=new Xt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);const o=.92;this.solidBox(a,"plywood",i,.06,.72,0,o-.03,0,s.plywood,1.2,{cast:!0}),this.decoBox(a,i+.04,.05,.76,0,o-.055,0,s.darkSteel,.6,!0);for(const l of[-1,1])for(const h of[-1,1])this.decoBox(a,.06,o-.06,.06,l*(i/2-.12),(o-.06)/2,h*.3,s.darkSteel,.5,!0);this.decoBox(a,i-.3,.04,.06,0,.2,.29,s.darkSteel,.5),this.solidBox(a,"plywood",i-.28,.035,.6,0,.24,0,s.plywoodPainted,1.1,{cast:!1});const c=Math.max(2,Math.floor(i/.8));for(let l=0;l<c;l++){const h=-i/2+.45+l*.72;if(h>i/2-.3)break;this.decoBox(a,.44,.2,.44,h,.36,.02,s.plywoodPainted,.8)}this.decoBox(a,.16,.12,.22,i/2-.36,o+.06,.06,s.steel,.4,!0),this.decoBox(a,.1,.05,.1,i/2-.36,o+.055,.22,s.darkSteel,.4),this.addAmmoCan(a,-i/2+.42,o,.02,.12),this.addAmmoCan(a,-i/2+.76,o,-.05,-.1),this.addAmmoCan(a,-i/2+.58,o+.214,.02,.04),this.decoBox(a,i-.12,.78,.025,0,o+.44,-.34,s.plywoodPainted,.9),this.decoBox(a,i-.02,.05,.04,0,o+.86,-.34,s.woodDark,.5),this.addRotatedCollider(t,e,i,.82,n,0,o+.1)}addToolChest(t,e,n){const i=this.mats,s=new Xt;s.position.set(t,0,e),s.rotation.y=n,this.group.add(s),this.solidBox(s,"metal",.62,.86,.46,0,.14+.43,0,i.drumRed,.9,{cast:!0});for(let a=0;a<4;a++)this.decoBox(s,.56,.16,.02,0,.26+a*.2,.235,i.drumRed,.7),this.decoBox(s,.3,.022,.03,0,.32+a*.2,.25,i.steel,.4);for(const a of[-1,1])for(const o of[-1,1]){const c=new Q(new he(.05,.05,.04,10),i.darkSteel);c.rotation.z=Math.PI/2,c.position.set(a*.24,.05,o*.16),s.add(c)}this.decoBox(s,.66,.03,.5,0,.14+.86+.015,0,i.darkSteel,.6),this.addAmmoCan(s,-.12,.14+.86+.03,.02,.08),this.addRotatedCollider(t,e,.66,.5,n,0,1.05)}addExtinguisher(t,e,n,i){const s=this.mats,a=new Xt;a.position.set(t,e,n),a.rotation.y=i,this.group.add(a),this.decoBox(a,.16,.36,.03,0,-.06,.015,s.darkSteel,.4);const o=new Q(new he(.065,.065,.34,12),s.drumRed);o.position.set(0,-.05,.095),a.add(o),this.decoBox(a,.05,.09,.05,0,.16,.095,s.darkSteel,.4),this.decoBox(a,.13,.025,.03,.02,.2,.095,s.darkSteel,.4);const c=new Q(new he(.012,.012,.3,6),s.woodDark);c.position.set(.085,-.02,.1),c.rotation.z=.18,a.add(c)}buildWingSigns(){this.addSignPlane(ke("AMMO STORAGE","RESERVE AMMUNITION","#d8b258"),1.5,.44,-16.86,3,-14.8,Math.PI/2),this.addSignPlane(ke("GEAR STORE","PPE  ·  RANGE KITS","#9fb1bb"),1.5,.44,-16.86,3,-23.1,Math.PI/2),this.addSignPlane(ke("ARMORY","WEAPONS  ·  SERVICE","#d8b258"),1.5,.44,16.86,3,-14.6,-Math.PI/2),this.addSignPlane(ke("TARGET STORE","STEEL  ·  STANDS","#9fb1bb"),1.5,.44,16.86,3,-23.2,-Math.PI/2),this.addSignPlane(ke("AMMO STORAGE","NO OPEN FLAME  ·  LIVE ORDNANCE","#d8b258",!0),2,.6,-28.93,2.72,-14.7,Math.PI/2),this.addSignPlane(ke("GEAR STORE","PPE  ·  LOAD-BEARING  ·  RANGE KIT","#9fb1bb"),2,.6,-21.3,2.74,-26.93,0),this.addSignPlane(ke("ARMORY","WEAPON ISSUE  ·  CLEANING STATION","#d8b258"),2,.6,28.93,2.74,-16.9,-Math.PI/2),this.addSignPlane(ke("TARGET STORE","STEEL PLATES  ·  STANDS  ·  STORES","#9fb1bb"),2,.6,28.93,2.74,-25.6,-Math.PI/2)}buildWingOverhead(){const t=this.mats;for(const e of[-1,1]){const n=e*23;for(const a of[-13.4,-16.1,-20.6,-23.4,-26])this.decoBox(this.group,11.4,.14,.075,n,3.3,a,t.darkSteel);const i=new Q(new he(.04,.04,15.4,10),t.drumRed);i.rotation.x=Math.PI/2,i.position.set(e*24.6,3.36,-19),this.group.add(i);const s=new Q(new he(.02,.02,15.4,8),t.darkSteel);s.rotation.x=Math.PI/2,s.position.set(e*20.6,3.4,-19),this.group.add(s)}}buildWingLamps(){this.addLamp(-22.6,-14.8,16769211,10,0,15.1),this.addLamp(-22.8,-23.6,15002610,9.5,1,16.3),this.addLamp(22.5,-14.6,16767408,9.5,2,17.4),this.addLamp(22.7,-23.4,15134197,10,0,18.6)}buildWings(){const t=this.mats;this.buildWingOverhead(),this.buildWingLamps(),this.buildWingSigns(),this.addShelving(-28.65,-13,Math.PI/2,2.5,11),this.addShelving(-28.65,-16.4,Math.PI/2,2.5,12),this.addShelving(-21.4,-11.42,0,2.8,13),this.addPallet(-25.3,-15.6,.08,"ammo"),this.addPallet(-24.9,-12.55,-.1,"crates"),this.addAmmoCrate(-19.3,-17.7,.12,!0),this.addDrum(-27.5,-18.25,"blue",.4),this.addExtinguisher(-17.125,1.15,-16.7,-Math.PI/2),this.addFloorLabel("AMMO",-21.6,-14.25,1.7,.04),this.addLockerBank(-28.72,-25.3,Math.PI/2,5),this.addLockerBank(-28.72,-21.7,Math.PI/2,4),this.addShelving(-21.3,-26.68,0,2.8,21),this.addPallet(-22,-20.2,.1,"ammo"),this.addWorkbench(-27,-19.52,Math.PI,2.4),this.addTireStack(-27.6,-23.35,3,31),this.addAmmoCrate(-19.9,-20.5,-.15,!0),this.addExtinguisher(-17.125,1.15,-21.2,-Math.PI/2),this.addFloorLabel("GEAR",-22.6,-24.6,1.7,-.03),this.addWorkbench(28.62,-13,-Math.PI/2,2.6),this.addToolChest(28.55,-16.6,-Math.PI/2),this.addLockerBank(24.6,-11.52,Math.PI,4),this.addShelving(26.6,-18.55,Math.PI,2.4,31),this.addCrate(19.4,-17.9,.95,.82,.85,.1,0,!0),this.addCrate(19.43,-17.94,.68,.5,.6,-.12,.82,!1),this.addAmmoCrate(19.6,-12.4,.12,!0),this.addDrum(28.4,-15.3,"blue",.3),this.addExtinguisher(17.125,1.15,-16.4,Math.PI/2),this.addFloorLabel("ARMORY",22.7,-15.4,1.9,.02);for(let e=0;e<4;e++){const n=this.decoBox(this.group,1.9,1.45,.035,24.9+e*.065,.72,-26.5-e*.045,t.plywood,1.3,!0);n.rotation.x=-.16}this.physics.addBox(23.85,25.95,0,1.5,-26.95,-25.95),this.addShelving(28.6,-22.6,-Math.PI/2,2.6,41),this.addPallet(26.8,-25.8,.1,"crates"),this.addCrate(20.9,-25.8,1,.82,.88,.08,0,!0),this.addCrate(20.86,-25.84,.7,.5,.62,-.12,.82,!1),this.addTireStack(27.4,-20.2,3,43),this.addAmmoCrate(19.7,-20.4,-.14,!0),this.addExtinguisher(17.125,1.15,-25.5,Math.PI/2),this.addFloorLabel("TARGETS",23.4,-22.4,1.9,-.02),this.addAmmoCrate(-9.8,8.6,.3,!0),this.addAmmoCrate(6.3,5.6,-.35,!0),this.addAmmoCrate(-5.5,.2,.12,!0),this.addAmmoCrate(6.5,-2.65,.2,!0),this.addAmmoCrate(-9.6,-7.4,-.2,!0),this.addAmmoCrate(7.9,-5.15,.3,!0),this.addAmmoCrate(1.9,-13.15,.05,!0),this.addAmmoCrate(12.6,-16.9,-.2,!0),this.addAmmoCrate(-12.7,-18.4,.25,!0),this.addAmmoCrate(-2.9,-23.7,.4,!0)}addStainPlane(t,e,n,i,s,a,o,c,l=0){const h=this.mats,d=t==="oil"?h.stainOil:t==="damp"?h.stainDamp:t==="rust"?h.stainRust:h.puddle,u=new Q(new Re(s,a),d);u.position.set(e,n,i),u.rotation.set(o,c,l),this.group.add(u)}addBreakerPanel(t,e,n,i,s,a){const o=this.mats,c=new Xt;c.position.set(t,e,n),c.rotation.y=i,this.group.add(c),this.decoBox(c,.6,.8,.025,0,0,.012,o.darkSteel,.5),this.decoBox(c,.53,.71,.11,0,0,.07,o.galvanized,.8,!0),this.decoBox(c,.47,.63,.012,0,0,.131,o.galvanized,.8),this.decoBox(c,.018,.6,.02,.248,0,.132,o.darkSteel,.4),this.decoBox(c,.04,.17,.04,.17,-.03,.15,o.steel,.4);for(const m of[-.24,.24])this.decoBox(c,.055,.085,.03,-.252,m,.13,o.darkSteel,.4);for(let m=0;m<5;m++)this.decoBox(c,.035,.05,.02,-.2+m*0,0,0,o.grilleDark,.3);const l=ke(s,a,"#d8b258",!0),h=new At({map:l,roughness:.82,metalness:.12,emissive:new Mt(16777215),emissiveMap:l,emissiveIntensity:.06}),d=new Q(new Re(.36,.12),h);d.position.set(0,.215,.139),c.add(d);const u=ce-e,f=Math.max(.3,u-.39);for(const m of[-.16,.16]){const x=new Q(new he(.02,.02,f,8),o.darkSteel);x.position.set(m,.39+f/2,.035),c.add(x),this.decoBox(c,.075,.028,.06,m,.78,.035,o.darkSteel,.4),this.decoBox(c,.075,.028,.06,m,Math.min(u-.3,1.7),.035,o.darkSteel,.4)}this.decoBox(c,.22,.16,.09,0,Math.min(u-.18,1.92),.045,o.galvanized,.6)}addVentGrille(t,e,n,i,s=.82,a=.46){const o=this.mats,c=new Xt;c.position.set(t,e,n),c.rotation.y=i,this.group.add(c),this.decoBox(c,s,a,.02,0,0,.012,o.grilleDark,.5),this.decoBox(c,s+.09,.05,.07,0,a/2+.022,.033,o.darkSteel,.4),this.decoBox(c,s+.09,.05,.07,0,-a/2-.022,.033,o.darkSteel,.4),this.decoBox(c,.05,a+.09,.07,-s/2-.022,0,.033,o.darkSteel,.4),this.decoBox(c,.05,a+.09,.07,s/2+.022,0,.033,o.darkSteel,.4);const l=Math.max(3,Math.round(a/.068));for(let h=0;h<l;h++){const d=-a/2+(h+.5)*a/l,u=this.decoBox(c,s-.03,.012,.05,0,d,.036,o.steel,.4);u.rotation.x=-.62}}addNoticeBoard(t,e,n,i){const s=this.mats,a=new Xt;a.position.set(t,e,n),a.rotation.y=i,this.group.add(a),this.decoBox(a,1.26,.94,.03,0,0,.015,s.woodDark,.7,!0),this.decoBox(a,1.14,.82,.022,0,0,.038,s.plywood,1),this.decoBox(a,1.32,.055,.05,0,.48,.032,s.woodDark,.6),this.decoBox(a,1.32,.055,.05,0,-.48,.032,s.woodDark,.6);const o=[[-.37,.16,.035],[-.04,.18,-.045],[.33,.14,.055],[-.3,-.2,-.03],[.07,-.19,.04],[.38,-.22,-.055]];for(let c=0;c<o.length;c++){const[l,h,d]=o[c],u=new Q(new Re(.21,.297),s.paper);u.position.set(l,h,.052+c*9e-4),u.rotation.z=d,a.add(u),this.decoBox(a,.022,.022,.02,l,h+.132,.062,c%2===0?s.drumRed:s.drumBlue,.2)}}addFloorDrain(t,e){const n=this.mats;this.decoBox(this.group,.52,.012,.52,t,.006,e,n.darkSteel,.5),this.decoBox(this.group,.42,.014,.42,t,.007,e,n.grilleDark,.5);for(let i=-2;i<=2;i++)this.decoBox(this.group,.37,.016,.03,t+i*.072,.011,e,n.steel,.3);this.decoBox(this.group,.45,.02,.032,t,.011,e,n.steel,.3)}addHangingChain(t,e,n,i,s){const a=this.mats,o=new Xt;o.position.set(t,n,e),this.group.add(o);for(let l=0;l<i;l++){const h=new Q(this.chainLinkGeometry,a.darkSteel);h.position.set(0,-.03-l*.047,0),h.rotation.set(.03*Math.sin(l+s),l%2===0?0:Math.PI/2,0),o.add(h)}const c=new Q(new on(.06,.012,6,14,Math.PI*1.45),a.darkSteel);c.position.set(0,-.05-i*.047,0),c.rotation.set(Math.PI/2,.3+s,.5),o.add(c)}addCableRun(t,e,n,i=6){let s=t.clone();for(let a=1;a<=i;a++){const o=a/i,c=new w().lerpVectors(t,e,o);c.y-=n*4*o*(1-o),this.strut(this.group,s,c,.016,.016,this.mats.grilleDark),s=c}}buildRealismDetails(){const t=this.mats;this.addStainPlane("oil",3.85,.004,7,1.35,1.3,-Math.PI/2,0,.4),this.addStainPlane("oil",-12.1,.004,3.95,1.15,1.05,-Math.PI/2,0,1.1),this.addStainPlane("oil",11.75,.004,1.05,1.25,1.15,-Math.PI/2,0,.2),this.addStainPlane("oil",13.25,.004,-14.45,1.5,1.3,-Math.PI/2,0,.6),this.addStainPlane("oil",-13.05,.004,-21.85,1.55,1.4,-Math.PI/2,0,1.6),this.addStainPlane("oil",12.9,.004,-22.95,1.35,1.2,-Math.PI/2,0,2.1),this.addStainPlane("oil",27.85,.004,-16.75,1.15,1.05,-Math.PI/2,0,.5),this.addStainPlane("puddle",-10.9,.0045,-14.75,2.4,1.7,-Math.PI/2,0,.5),this.addStainPlane("puddle",7.9,.0045,-23.3,2.8,1.9,-Math.PI/2,0,-.4),this.addStainPlane("puddle",-11.15,.0045,-8.65,1.85,1.3,-Math.PI/2,0,.9),this.addStainPlane("puddle",10.05,.0045,9.55,1.9,1.3,-Math.PI/2,0,1.3),this.addStainPlane("puddle",-25.8,.0045,-24,1.8,1.4,-Math.PI/2,0,.2),this.addStainPlane("damp",-12.992,1.35,-5.6,2.2,1.7,0,Math.PI/2,.1),this.addStainPlane("damp",12.992,1.4,1.8,1.85,1.5,0,-Math.PI/2,.3),this.addStainPlane("damp",-7.4,1.3,10.992,2.4,1.8,0,Math.PI,.05),this.addStainPlane("damp",5.9,1.2,3.516,1.8,1.5,0,0,0),this.addStainPlane("damp",-.9,1.3,-3.516,2,1.6,0,Math.PI,0),this.addStainPlane("damp",-10.6,1.4,-10.884,2,1.6,0,0,0),this.addStainPlane("damp",-16.884,1.4,-18,2.1,1.7,0,Math.PI/2,.15),this.addStainPlane("damp",16.884,1.45,-18.7,2.2,1.7,0,-Math.PI/2,.1),this.addStainPlane("damp",-11.4,1.3,-11.116,1.7,1.5,0,Math.PI,.05),this.addStainPlane("damp",-19.3,1.4,-11.116,1.8,1.5,0,Math.PI,0),this.addStainPlane("damp",26.5,1.4,-11.116,1.9,1.55,0,Math.PI,-.05),this.addStainPlane("rust",-12.992,2.45,-4.2,.55,1.2,0,Math.PI/2,0),this.addStainPlane("rust",12.992,2.5,-5,.6,1.2,0,-Math.PI/2,0),this.addStainPlane("rust",-16.884,2.42,-21.5,.6,1.3,0,Math.PI/2,0),this.addStainPlane("rust",16.884,2.45,-13.3,.55,1.2,0,-Math.PI/2,0),this.addStainPlane("rust",-24,2.55,-26.992,.5,1.1,0,0,0),this.addStainPlane("rust",28.992,2.55,-15.4,.5,1.2,0,-Math.PI/2,0),this.addStainPlane("rust",-11.2,2.5,3.526,.5,1.15,0,0,0),this.addStainPlane("rust",7,2.5,-10.884,.55,1.2,0,0,0),this.addBreakerPanel(-5.8,1.48,-3.516,Math.PI,"DANGER","400V DISTRIBUTION"),this.addBreakerPanel(-16.884,1.48,-20.85,Math.PI/2,"MAIN SWITCH","ISOLATE BEFORE SERVICE"),this.addBreakerPanel(-26.6,1.48,-26.992,0,"DANGER","LIVE CIRCUIT"),this.addBreakerPanel(28.992,1.48,-17.7,-Math.PI/2,"SUB PANEL","LIGHTING · SOCKETS"),this.addVentGrille(-16.884,2.78,-13.1,Math.PI/2,.82,.44),this.addVentGrille(6.2,2.82,3.516,0,.74,.4),this.addVentGrille(-26,2.74,-26.992,0,.8,.42),this.addVentGrille(16.884,2.74,-21,-Math.PI/2,.82,.44),this.addVentGrille(23.9,2.74,-11.116,Math.PI,.8,.42),this.addNoticeBoard(-6.4,1.72,3.546,0),this.addNoticeBoard(-13.05,1.72,-11.146,Math.PI),this.addFloorDrain(-4.2,-17.6),this.addFloorDrain(7.6,-20.6),this.addFloorDrain(-22.6,-14.4),this.addFloorDrain(4.1,-6.2),this.addExtinguisher(-11.8,1.15,-11.135,Math.PI),this.addExtinguisher(28.985,1.15,-12.6,-Math.PI/2),this.addExtinguisher(-9.4,1.15,10.985,Math.PI),this.addHangingChain(-5.6,-14.8,3.05,11,1.3),this.addHangingChain(8.2,-19.6,3.05,15,2.1),this.addHangingChain(-11.4,-24.4,3.05,9,3.7),this.addHangingChain(3.4,-8.4,3.05,8,4.2),this.addHangingChain(-7.1,4.6,3.05,10,5.4),this.addCableRun(new w(10.5,3.02,-14.8),new w(16.8,2.66,-17.4),.34,6),this.addCableRun(new w(2.4,3.02,-8.4),new w(4.2,2.92,-10.84),.28,5),this.addCableRun(new w(20.1,3.02,-19),new w(22.2,2.72,-11.3),.4,7),this.addCableRun(new w(-20.4,3.02,-19),new w(-22.6,2.7,-26.8),.42,7),this.strut(this.group,new w(15.6,.04,-25.8),new w(16.62,1.65,-25.9),.05,.05,t.galvanized),this.strut(this.group,new w(15.4,.04,-25.55),new w(16.56,1.5,-25.7),.04,.04,t.darkSteel),this.strut(this.group,new w(9,.04,10.62),new w(9.9,1.65,10.68),.045,.045,t.galvanized)}meshWorldBox(t,e){const n=t.geometry;return n.boundingBox||n.computeBoundingBox(),e.copy(n.boundingBox).applyMatrix4(t.matrixWorld)}zoneMaskForBounds(t){let e=0;const n=.12;for(const i of ys)t.max.x>=i.minX-n&&t.min.x<=i.maxX+n&&t.max.z>=i.minZ-n&&t.min.z<=i.maxZ+n&&(e|=1<<i.id);return e===0&&(e=mr((t.min.x+t.max.x)*.5,(t.min.z+t.max.z)*.5)),e}trackZoneObject(t,e){t.userData.zoneMask=e,this.zoneObjects.push({obj:t,mask:e}),this.visibleZoneMask!==Uh&&(t.visible=(e&this.visibleZoneMask)!==0)}applyZoneMask(t){for(const e of this.zoneObjects){const n=(e.mask&t)!==0;e.obj.visible!==n&&(e.obj.visible=n)}}updateVisibility(t){t.updateMatrixWorld();const e=t.matrixWorld.elements;this.visCam.setFromMatrixPosition(t.matrixWorld);const n=this.visCam.x,i=this.visCam.z;let s=e[0],a=e[2];const o=Math.hypot(s,a)||1;s/=o,a/=o;let c=-e[8],l=-e[10];const h=Math.hypot(c,l);h<.05?(c=a,l=-s):(c/=h,l/=h);const d=t.projectionMatrix.elements[0],u=Math.atan2(1,Math.max(.2,d))*1.07,f=Array.from({length:ys.length},()=>[]),m=[];let x=0;for(const p of ys)n>=p.minX-.28&&n<=p.maxX+.28&&i>=p.minZ-.28&&i<=p.maxZ+.28&&(x|=1<<p.id,f[p.id].push({lo:-u,hi:u}),m.push({zone:p.id,lo:-u,hi:u}));if(x===0){const p=Yd(n,i);x=1<<p,f[p].push({lo:-u,hi:u}),m.push({zone:p,lo:-u,hi:u})}const g=(p,v,y)=>{for(const _ of p)if(_.lo<=v+1e-4&&_.hi>=y-1e-4)return!0;return!1};for(let p=0;p<m.length;p++){const v=m[p];for(const y of U_){let _;if(y.a===v.zone)_=y.b;else if(y.b===v.zone)_=y.a;else continue;let E,A,R,L;y.along==="x"?(E=y.min,A=y.pos,R=y.max,L=y.pos):(E=y.pos,A=y.min,R=y.pos,L=y.max);let M=(E-n)*c+(A-i)*l,S=(E-n)*s+(A-i)*a,C=(R-n)*c+(L-i)*l,D=(R-n)*s+(L-i)*a;const k=.02;if(M<k&&C<k)continue;if(M<k){const O=(k-M)/(C-M);M=k,S+=(D-S)*O}else if(C<k){const O=(k-C)/(M-C);C=k,D+=(S-D)*O}const H=Math.atan2(S,M),z=Math.atan2(D,C),G=Math.max(Math.min(H,z),v.lo),Y=Math.min(Math.max(H,z),v.hi);Y-G<1e-4||(x|=1<<_,!g(f[_],G,Y)&&(f[_].push({lo:G,hi:Y}),m.push({zone:_,lo:G,hi:Y})))}}return x!==this.visibleZoneMask&&(this.visibleZoneMask=x,this.applyZoneMask(x)),x}get visibleZones(){return this.visibleZoneMask}batchStaticGeometry(){this.group.updateMatrixWorld(!0);const t=new Set;for(const d of this.lamps)t.add(d.root);const e=new qt,n=(d,u)=>{const f=d.geometry;if(!f.getAttribute("position")||!f.getAttribute("normal")||!f.getAttribute("uv"))return null;const m=f.index?f.toNonIndexed():f.clone();for(const x of Object.keys(m.attributes))x!=="position"&&x!=="normal"&&x!=="uv"&&m.deleteAttribute(x);return m.applyMatrix4(u),m};for(const d of this.lamps){const u=new qt().copy(d.root.matrixWorld).invert(),f=new Map;d.root.traverse(m=>{const x=m;if(!x.isMesh||x===d.bulb)return;const g=Array.isArray(x.material)?null:x.material;if(!g||g.isMeshBasicMaterial)return;e.multiplyMatrices(u,x.matrixWorld);const p=n(x,e);if(!p)return;let v=f.get(g.uuid);v||(v={mat:g,geos:[],meshes:[],mask:d.zoneMask},f.set(g.uuid,v)),v.geos.push(p),v.meshes.push(x)});for(const m of f.values()){const x=ho(m.geos,!1);for(const p of m.geos)p.dispose();if(!x)continue;const g=new Q(x,m.mat);g.castShadow=!1,g.receiveShadow=!0,d.root.add(g);for(const p of m.meshes)p.parent?.remove(p)}}this.group.updateMatrixWorld(!0);const i=new qt().copy(this.group.matrixWorld).invert(),s=new Set(this.solids),a=new Map;this.group.traverse(d=>{const u=d;if(!u.isMesh||s.has(u))return;let f=u;for(;f;){if(t.has(f))return;f=f.parent}const m=this.zoneMaskForBounds(this.meshWorldBox(u,this.visWorldBox)),x=Array.isArray(u.material)?null:u.material;if(!x||x.isMeshBasicMaterial){this.trackZoneObject(u,m);return}e.multiplyMatrices(i,u.matrixWorld);const g=n(u,e);if(!g){this.trackZoneObject(u,m);return}const p=`${x.uuid}|${m}`;let v=a.get(p);v||(v={mat:x,geos:[],meshes:[],mask:m},a.set(p,v)),v.geos.push(g),v.meshes.push(u)});for(const d of a.values()){if(d.meshes.length<2){for(const m of d.geos)m.dispose();this.trackZoneObject(d.meshes[0],d.mask);continue}const u=ho(d.geos,!1);for(const m of d.geos)m.dispose();if(!u){for(const m of d.meshes)this.trackZoneObject(m,d.mask);continue}for(const m of d.meshes)m.parent?.remove(m);const f=new Q(u,d.mat);f.castShadow=!1,f.receiveShadow=!0,this.group.add(f),this.trackZoneObject(f,d.mask)}const o=[...this.solids],c=new Map,l=[];for(const d of o){const u=Array.isArray(d.material)?null:d.material;if(!u){l.push(d);continue}const f=d.userData.surface??"concrete",m=this.zoneMaskForBounds(this.meshWorldBox(d,this.visWorldBox)),x=`${u.uuid}|${f}|${d.castShadow?1:0}|${d.receiveShadow?1:0}|${m}`;e.multiplyMatrices(i,d.matrixWorld);const g=n(d,e);if(!g){l.push(d);continue}let p=c.get(x);p||(p={mat:u,surface:f,cast:d.castShadow,receive:d.receiveShadow,geos:[],meshes:[],mask:m},c.set(x,p)),p.geos.push(g),p.meshes.push(d)}const h=[];for(const d of c.values()){const u=ho(d.geos,!1);for(const m of d.geos)m.dispose();if(!u){for(const m of d.meshes)l.push(m);continue}for(const m of d.meshes)m.parent?.remove(m);const f=new Q(u,d.mat);f.castShadow=d.cast,f.receiveShadow=d.receive,f.userData.surface=d.surface,this.group.add(f),this.trackZoneObject(f,d.mask),h.push(f)}this.solids.length=0;for(const d of l)this.solids.push(d),this.trackZoneObject(d,this.zoneMaskForBounds(this.meshWorldBox(d,this.visWorldBox)));for(const d of h)this.solids.push(d)}update(t,e,n){const i=e;n&&this.viewPos.copy(n);for(const s of this.lamps){let a=.94+.06*Math.sin(i*1.7+s.seed*5.1);if(s.mode===1)a=.8+.2*(Math.sin(i*(31+s.seed*9)+s.seed*4)*Math.sin(i*(11.3+s.seed*2)+s.seed)),this.hash(Math.floor(i*9+s.seed*17),3+s.seed)>.9&&(a*=.38);else if(s.mode===2){const c=Math.floor(i*13+s.seed*29),l=this.hash(c,11+s.seed*3),h=this.hash(c*7+3,5+s.seed);l>.68?a=.06+.2*h*(.6+.4*Math.sin(i*55+s.seed)):a=.88+.12*Math.sin(i*23+s.seed*9),l<.07&&(a=1.12)}s.f=a,s.bulbMat.emissiveIntensity=.2+1.9*a,s.glowMat.opacity=.02+.09*a;const o=.95+a*.28;s.glow.scale.set(o,o,1),s.sway>0&&(s.root.rotation.z=Math.sin(i*.55+s.phase)*s.sway,s.root.rotation.x=Math.sin(i*.43+s.phase*1.7)*s.sway*.6)}if(this.poolTimer-=t,this.poolTimer<=0){this.poolTimer=.08;const s=[];for(let c=0;c<this.lamps.length;c++){const l=this.lamps[c];(l.zoneMask&this.visibleZoneMask)!==0&&s.push({i:c,d:Math.hypot(l.root.position.x-this.viewPos.x,l.root.position.z-this.viewPos.z)-(this.poolOwner.includes(c)?1.6:0)})}s.sort((c,l)=>c.d-l.d);const a=s.slice(0,Math.min(this.lampBudget,s.length)).map(c=>c.i),o=new Set;for(let c=0;c<this.lampPool.length;c++){const l=this.poolOwner[c];c<this.lampBudget&&l>=0&&a.includes(l)&&!o.has(l)?o.add(l):this.poolOwner[c]=-1}for(let c=0;c<this.lampBudget;c++){if(this.poolOwner[c]>=0)continue;const l=a.find(h=>!o.has(h));if(l===void 0)break;o.add(l),this.poolOwner[c]=l}}for(let s=0;s<this.lampPool.length;s++){const a=this.lampPool[s],o=s<this.lampBudget?this.poolOwner[s]:-1;if(o<0){a.intensity=0;continue}const c=this.lamps[o];a.position.set(c.root.position.x,ce-.78,c.root.position.z),a.color.copy(c.color),a.intensity=c.base*c.f*this.lampGain}}setQuality(t){const e=t==="potato"?2:t==="balanced"?4:Mo;if(this.lampGain=.68,this.hemiLight.intensity=.032,this.fogRef.density=.052,e!==this.lampBudget){this.lampBudget=e;for(let n=0;n<this.lampPool.length;n++){const i=this.lampPool[n];n>=e&&(this.poolOwner[n]=-1,i.intensity=0),i.visible=n<e}}this.poolTimer=0}getNearbyAmmoCrate(t,e){let n=-1,i=D_;for(let s=0;s<this.ammoCrates.length;s++){const a=this.ammoCrates[s],o=Math.hypot(a.x-t,a.z-e);o<i&&(i=o,n=s)}return n}getFloorSurface(t,e){for(const n of this.rubberRects)if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return"rubber";return"concrete"}}const V_=28,mi=.0047,yl=.0096,G_=9.81,W_=.42,X_=.16,q_=.36,Fh=3.05,Y_=7,K_=1/240,j_=.5*mi*mi,Z_=(3*mi*mi+2*yl*(2*yl))/12,$_=1/j_,Bh=1/Z_,ta=new w(0,1,0),di=new w,Ci=new w,ea=new w,gi=new w,kh=new w,na=new w,Oh=new ye,Qs=new ye,zh=new ye,Hh=new dn;function Sl(r,t,e){return Oh.copy(r).invert(),e.copy(t).applyQuaternion(Oh),e.x*=Bh,e.y*=$_,e.z*=Bh,e.applyQuaternion(r)}function Vh(r,t,e){return gi.crossVectors(t,e),Sl(r,gi,kh),gi.crossVectors(kh,t),1+gi.dot(e)}class Q_{casings=[];physics;audio;next=0;constructor(t,e,n,i,s){this.physics=i,this.audio=s;for(let a=0;a<V_;a++){const o=new Q(e,n);o.visible=!1,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1,t.add(o),this.casings.push({mesh:o,velocity:new w,spin:new w,quat:new ye,life:0,resting:!1,quietTime:0,soundCooldown:0,restYaw:0,bounces:0})}}eject(t,e,n,i=1){const s=this.casings[this.next];this.next=(this.next+1)%this.casings.length;const a=s.mesh;a.position.copy(t),a.scale.setScalar(.94+Math.random()*.12),s.quat.setFromEuler(Hh.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI)),a.quaternion.copy(s.quat),s.velocity.copy(e).multiplyScalar((1.55+Math.random()*.75)*i).addScaledVector(ta,(1.05+Math.random()*.65)*i).addScaledVector(n,-.22-Math.random()*.42);const o=26+Math.random()*34;s.spin.copy(n).multiplyScalar((Math.random()-.55)*o).addScaledVector(e,(Math.random()-.5)*o*.7).addScaledVector(ta,(Math.random()-.5)*o*.5),s.life=Y_,s.resting=!1,s.quietTime=0,s.soundCooldown=0,s.restYaw=Math.random()*Math.PI*2,s.bounces=0,a.visible=!0}update(t){const e=Math.min(Math.max(t,1e-4),.05);for(const n of this.casings){if(n.life<=0)continue;if(n.life-=e,n.life<=0){n.mesh.visible=!1;continue}if(n.soundCooldown=Math.max(0,n.soundCooldown-e),n.resting)continue;let i=e;for(;i>1e-6;){const s=Math.min(i,K_);if(i-=s,this.subStep(n,s),n.resting)break}n.mesh.quaternion.copy(n.quat)}}subStep(t,e){const i=t.mesh.position,s=i.x,a=i.z;t.velocity.y-=G_*e,t.velocity.multiplyScalar(Math.exp(-.24*e)),t.spin.multiplyScalar(Math.exp(-.08*e)),i.addScaledVector(t.velocity,e),zh.set(t.spin.x,t.spin.y,t.spin.z,0),Qs.copy(zh).multiply(t.quat),t.quat.x+=.5*e*Qs.x,t.quat.y+=.5*e*Qs.y,t.quat.z+=.5*e*Qs.z,t.quat.w+=.5*e*Qs.w,t.quat.normalize();let o=0,c=!1,l=0;for(let f=-1;f<=1;f+=2){const m=f*yl;for(let x=0;x<6;x++){const g=x/6*Math.PI*2+(f>0?Math.PI/6:0);di.set(Math.cos(g)*mi,m,Math.sin(g)*mi).applyQuaternion(t.quat);const p=i.y+di.y;if(p>=0)continue;const v=-p;if(v>o&&(o=v),c=!0,Ci.copy(t.spin).cross(di).add(t.velocity),Ci.y>=0)continue;const y=-Ci.y;y>l&&(l=y);const _=y>.55?W_:y>.22?X_:0,E=Vh(t.quat,di,ta),A=-(1+_)*Ci.y/E;if(A<=0)continue;t.velocity.y+=A,gi.crossVectors(di,ta).multiplyScalar(A),Sl(t.quat,gi,na),t.spin.add(na),Ci.copy(t.spin).cross(di).add(t.velocity);const R=Ci.x,L=Ci.z,M=Math.hypot(R,L);if(M>1e-4){ea.set(R/M,0,L/M);const S=Vh(t.quat,di,ea);let C=-M/S;const D=q_*A;C<-D&&(C=-D),t.velocity.addScaledVector(ea,C),gi.crossVectors(di,ea).multiplyScalar(C),Sl(t.quat,gi,na),t.spin.add(na)}}}if(o>0){i.y+=o;const f=Math.exp(-.55*e);t.velocity.x*=f,t.velocity.z*=f,t.spin.multiplyScalar(Math.exp(-.9*e))}if(c&&l>.32&&t.soundCooldown<=0){const f=Math.min(.17,.045+l*.03);this.audio.shellTinkle(f,(.82+Math.random()*.5)*(1.28-Math.min(.45,l*.12))),t.soundCooldown=.05,t.bounces+=1}if(i.y>Fh&&t.velocity.y>0&&(i.y=Fh,t.velocity.y*=-.34,t.spin.multiplyScalar(.7)),!this.physics.canOccupy(i.x,i.z,.02)){const f=this.physics.canOccupy(i.x,a,.02),m=this.physics.canOccupy(s,i.z,.02);f&&!m?(i.z=a,t.velocity.z*=-.34):m&&!f?(i.x=s,t.velocity.x*=-.34):(i.x=s,i.z=a,t.velocity.x*=-.34,t.velocity.z*=-.34),t.spin.multiplyScalar(.7)}const h=t.velocity.length(),d=t.spin.length();i.y<mi+.012&&h<.14&&d<3.4?(t.quietTime+=e,t.quietTime>.14&&(t.quat.setFromEuler(Hh.set(Math.PI/2,t.restYaw,0,"YXZ")),i.y=mi,t.velocity.set(0,0,0),t.spin.set(0,0,0),t.resting=!0)):t.quietTime=0,i.y<-2&&(t.life=0)}}function ya(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function _i(r){const t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d");return{canvas:t,ctx:e}}function On(r,t,e=4){const n=new tn(r);return n.colorSpace=t?we:Tn,n.anisotropy=e,n.needsUpdate=!0,n}function J_(r,t,e){const{canvas:n,ctx:i}=_i(t),s=i.createImageData(t,t),a=s.data,o=(c,l)=>{const h=c<0?0:c>=t?t-1:c,d=l<0?0:l>=t?t-1:l;return r[d*t+h]};for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=(o(l+1,c)-o(l-1,c))*e,d=(o(l,c+1)-o(l,c-1))*e,u=1/Math.sqrt(h*h+d*d+1),f=(c*t+l)*4;a[f]=Math.round((-h*u*.5+.5)*255),a[f+1]=Math.round((d*u*.5+.5)*255),a[f+2]=Math.round((u*.5+.5)*255),a[f+3]=255}return i.putImageData(s,0,0),n}function an(r,t,e,n,i,s){const a=r.createRadialGradient(t,e,n,t,e,i);for(const[o,c]of s)a.addColorStop(o,c);r.fillStyle=a,r.beginPath(),r.arc(t,e,i,0,Math.PI*2),r.fill()}function tv(r,t,e,n,i,s,a,o,c){r.lineCap="round";for(let l=0;l<a;l++){let h=t()*Math.PI*2,d=i,u=e+Math.cos(h)*d,f=n+Math.sin(h)*d;const m=i+s*(.35+t()*.65);r.strokeStyle=o,r.lineWidth=c*(.6+t()*.8),r.beginPath(),r.moveTo(u,f);let x=0;for(;d<m&&x++<24;){const g=4+t()*7;h+=(t()-.5)*.75,u+=Math.cos(h)*g,f+=Math.sin(h)*g,d+=g,r.lineTo(u,f),t()<.16&&(r.moveTo(u,f),r.lineTo(u+Math.cos(h+.9)*g*1.4,f+Math.sin(h+.9)*g*1.4),r.moveTo(u,f))}r.stroke()}}function ev(r,t,e,n,i,s,a=1){const o=t/2,c=26,l=[e()*6,e()*6,e()*6];r.beginPath();for(let h=0;h<=c;h++){const d=h/c*Math.PI*2,u=t*.2*a*(.86+.2*Math.sin(d*3+l[0])+.12*Math.sin(d*5+l[1])+.08*Math.sin(d*9+l[2])),f=o+Math.cos(d)*u,m=o+Math.sin(d)*u;h===0?r.moveTo(f,m):r.lineTo(f,m)}r.closePath(),r.fillStyle=i,r.fill(),an(r,o,o,0,t*.095*a,[[0,n],[.62,n],[1,s]])}const nv={concrete:{roughness:.94,metalness:.02,worldSize:.135,albedo:(r,t,e)=>{const n=t/2;an(r,n,n,t*.08,t*.48,[[0,"rgba(205,198,186,0.34)"],[.45,"rgba(190,183,172,0.16)"],[1,"rgba(180,174,164,0)"]]),tv(r,e,n,n,t*.1,t*.4,7,"rgba(30,28,26,0.62)",1.6),ev(r,t,e,"rgba(6,6,7,1)","rgba(58,55,51,0.96)","rgba(84,79,73,0.9)");for(let i=0;i<26;i++){const s=e()*Math.PI*2,a=t*(.07+e()*.13);r.fillStyle=`rgba(178,170,158,${.25+e()*.45})`,r.beginPath(),r.arc(n+Math.cos(s)*a,n+Math.sin(s)*a,1+e()*3.2,0,Math.PI*2),r.fill()}an(r,n,n,0,t*.075,[[0,"rgba(0,0,0,1)"],[.7,"rgba(2,2,2,0.92)"],[1,"rgba(6,6,6,0)"]])},height:(r,t,e)=>{const n=t/2,i=[e()*6,e()*6];for(let s=0;s<t;s++)for(let a=0;a<t;a++){const o=a-n,c=s-n,l=Math.hypot(o,c)/t,h=Math.atan2(c,o),d=.2*(.88+.16*Math.sin(h*4+i[0])+.09*Math.sin(h*7+i[1]));let u=.62;l<d&&(u=.62-.5*Math.pow(1-l/d,.7));const f=Math.exp(-Math.pow((l-d)/.025,2));u+=f*.13,r[s*t+a]=u}}},plywood:{roughness:.86,metalness:.02,worldSize:.15,albedo:(r,t,e,n)=>{const i=t/2;an(r,i,i,t*.04,t*.42,[[0,"rgba(28,22,16,0.55)"],[.5,"rgba(34,27,20,0.2)"],[1,"rgba(30,24,18,0)"]]),r.save(),r.translate(i,i),r.rotate(n===0?.12:-.28);for(let s=0;s<38;s++){const a=e()*Math.PI*2,o=t*(.1+e()*e()*.38),c=t*(.008+e()*.028),l=Math.cos(a)*t*.05,h=Math.sin(a)*t*.05,d=Math.cos(a)*o,u=Math.sin(a)*o,f=-Math.sin(a)*c,m=Math.cos(a)*c,x=e(),g=x<.45?`rgba(214,182,138,${.5+e()*.4})`:x<.8?`rgba(150,113,72,${.55+e()*.35})`:`rgba(92,64,38,${.6+e()*.3})`;r.fillStyle=g,r.beginPath(),r.moveTo(l,h),r.quadraticCurveTo((l+d)*.5+f,(h+u)*.5+m,d,u),r.quadraticCurveTo((l+d)*.5-f*.4,(h+u)*.5-m*.4,l,h),r.fill()}r.restore(),r.save(),r.translate(i,i),r.rotate(n===0?.12:-.28),r.scale(1,.72),an(r,0,0,0,t*.11,[[0,"rgba(3,2,1,1)"],[.55,"rgba(10,7,4,0.98)"],[.8,"rgba(32,22,12,0.7)"],[1,"rgba(32,22,12,0)"]]),r.restore()},height:(r,t,e)=>{const n=t/2,i=e()*6.28;for(let s=0;s<t;s++)for(let a=0;a<t;a++){const o=a-n,c=s-n,l=Math.hypot(o,c)/t,h=Math.atan2(c,o),d=.5+.5*Math.sin(h*23+i+Math.sin(h*7+i));let u=.58+(d-.5)*.06;l<.17&&(u-=(1-l/.17)*.42*(.7+.3*d));const f=Math.exp(-Math.pow((l-.175)/.02,2))*(.06+.1*d);u+=f,r[s*t+a]=u}}},metal:{roughness:.48,metalness:.72,worldSize:.105,albedo:(r,t,e)=>{const n=t/2;an(r,n,n,t*.03,t*.45,[[0,"rgba(12,12,14,0.82)"],[.35,"rgba(20,20,22,0.4)"],[1,"rgba(24,24,26,0)"]]),an(r,n,n,0,t*.24,[[0,"rgba(150,155,162,0)"],[.34,"rgba(176,180,186,0.86)"],[.62,"rgba(132,136,142,0.6)"],[1,"rgba(60,62,66,0)"]]);for(let i=0;i<34;i++){const s=e()*Math.PI*2,a=t*(.045+e()*.03),o=a+t*(.03+e()*.17);r.strokeStyle=`rgba(${200+Math.floor(e()*40)},${205+Math.floor(e()*40)},${212+Math.floor(e()*40)},${.35+e()*.5})`,r.lineWidth=.8+e()*2.4,r.beginPath(),r.moveTo(n+Math.cos(s)*a,n+Math.sin(s)*a),r.lineTo(n+Math.cos(s)*o,n+Math.sin(s)*o),r.stroke()}an(r,n,n,t*.03,t*.075,[[0,"rgba(0,0,0,1)"],[.55,"rgba(4,4,5,1)"],[.82,"rgba(146,150,156,0.9)"],[1,"rgba(90,92,96,0)"]]),an(r,n,n,0,t*.052,[[0,"rgba(0,0,0,1)"],[.8,"rgba(2,2,3,1)"],[1,"rgba(4,4,5,0)"]])},height:(r,t,e)=>{const n=t/2,i=e()*6.28;for(let s=0;s<t;s++)for(let a=0;a<t;a++){const o=a-n,c=s-n,l=Math.hypot(o,c)/t,h=Math.atan2(c,o);let d=.6;l<.15&&(d-=(1-l/.15)*.5),d+=Math.exp(-Math.pow((l-.15)/.028,2))*.17,d+=Math.sin(h*17+i)*.012*Math.min(1,l*6),r[s*t+a]=d}}},rubber:{roughness:.78,metalness:.02,worldSize:.12,albedo:(r,t,e)=>{const n=t/2;an(r,n,n,t*.05,t*.4,[[0,"rgba(18,18,20,0.6)"],[.6,"rgba(14,14,16,0.2)"],[1,"rgba(12,12,14,0)"]]);const i=34,s=[e()*6,e()*6];r.beginPath();for(let a=0;a<=i;a++){const o=a/i*Math.PI*2,c=t*.19*(.8+.16*Math.sin(o*5+s[0])+.1*Math.sin(o*11+s[1])),l=n+Math.cos(o)*c,h=n+Math.sin(o)*c;a===0?r.moveTo(l,h):r.lineTo(l,h)}r.closePath(),r.fillStyle="rgba(66,68,72,0.95)",r.fill(),an(r,n,n,0,t*.175,[[0,"rgba(8,8,9,1)"],[.45,"rgba(22,22,24,0.95)"],[.7,"rgba(88,90,94,0.8)"],[.86,"rgba(52,54,58,0.55)"],[1,"rgba(40,42,46,0)"]]),an(r,n,n,0,t*.07,[[0,"rgba(0,0,0,1)"],[.8,"rgba(2,2,2,0.95)"],[1,"rgba(4,4,4,0)"]])},height:(r,t,e)=>{const n=t/2,i=[e()*6,e()*6];for(let s=0;s<t;s++)for(let a=0;a<t;a++){const o=a-n,c=s-n,l=Math.hypot(o,c)/t,h=Math.atan2(c,o),d=.19*(.85+.15*Math.sin(h*5+i[0])+.09*Math.sin(h*11+i[1]));let u=.6;l<d&&(u-=(1-l/d)*.46),u+=Math.exp(-Math.pow((l-d)/.024,2))*.15,r[s*t+a]=u}}}};function Gh(r,t,e=256){const n=nv[r],i=(t+1)*7919+r.length*104729,s=_i(e),a=ya(i);n.albedo(s.ctx,e,a,t);const o=new Float32Array(e*e);n.height(o,e,ya(i^2654435769),t);const c=J_(o,e,r==="metal"?9.5:13.5),l=On(s.canvas,!0,4),h=On(c,!1,4);return{map:l,normalMap:h,roughness:n.roughness,metalness:n.metalness,worldSize:n.worldSize}}function iv(r=64,t=128){const{canvas:e,ctx:n}=_i(1);e.width=r,e.height=t;const i=n.createImageData(r,t),s=i.data;for(let a=0;a<t;a++){const o=1-a/(t-1);for(let c=0;c<r;c++){const l=(c+.5)/r-.5,h=Math.exp(-Math.pow(l/.085,2))*.85+Math.exp(-Math.pow(l/.24,2))*.3+Math.exp(-Math.pow(l/.48,2))*.08,d=Math.pow(o,2.1),u=Math.exp(-Math.pow((o-.94)/.09,2))*1.5,f=Math.min(1,(d+u)*h),m=(a*r+c)*4;s[m]=255,s[m+1]=Math.round(200+55*Math.min(1,o*1.25)),s[m+2]=Math.round(120+120*Math.min(1,o*1.35)),s[m+3]=Math.round(f*255)}}return n.putImageData(i,0,0),On(e,!0,1)}function sv(r=32){const{canvas:t,ctx:e}=_i(r);t.width=r,t.height=4;const n=e.createImageData(r,4),i=n.data;for(let s=0;s<4;s++)for(let a=0;a<r;a++){const o=(a+.5)/r-.5,c=Math.exp(-Math.pow(o/.045,2))*1+Math.exp(-Math.pow(o/.16,2))*.34+Math.exp(-Math.pow(o/.42,2))*.09,l=(s*r+a)*4;i[l]=255,i[l+1]=255,i[l+2]=255,i[l+3]=Math.round(Math.min(1,c)*255)}return e.putImageData(n,0,0),On(t,!0,1)}function rv(r=128){const{canvas:t,ctx:e}=_i(r),n=e.createImageData(r,r),i=n.data,s=r/2,a=(o,c,l)=>{const h=Math.min(1,Math.max(0,(l-o)/(c-o)));return h*h*(3-2*h)};for(let o=0;o<r;o++)for(let c=0;c<r;c++){const l=(c+.5-s)/s,h=(o+.5-s)/s,d=Math.hypot(l,h),u=Math.atan2(h,l),f=.92+.08*Math.cos(u*2-.5)+.05*Math.cos(u*3+1.1),m=Math.exp(-Math.pow(d/.075,2))*1.35,x=Math.exp(-Math.pow(d/.17,2))*.5*f,g=Math.exp(-Math.pow(d/.42,2))*.16*f,p=1-a(.78,1,d),v=Math.min(1,m+x+g)*p,y=Math.min(1,m),_=(o*r+c)*4;i[_]=255,i[_+1]=Math.round(205+50*y),i[_+2]=Math.round(170+85*y),i[_+3]=Math.round(v*255)}return e.putImageData(n,0,0),On(t,!0,1)}function bl(r=128){const{canvas:t,ctx:e}=_i(r),n=r/2;return an(e,n,n,0,n,[[0,"rgba(255,255,255,1)"],[.2,"rgba(255,250,236,0.94)"],[.44,"rgba(255,214,150,0.42)"],[.72,"rgba(255,150,60,0.12)"],[1,"rgba(255,120,30,0)"]]),On(t,!0,1)}function av(r,t,e=192){const n=(c,l,h)=>{let d=c*374761393+l*668265263+h*1442695041|0;return d=Math.imul(d^d>>>13,1274126177),d^=d>>>16,(d>>>0)/4294967296},i=(c,l,h)=>{const d=Math.floor(c),u=Math.floor(l),f=c-d,m=l-u,x=f*f*(3-2*f),g=m*m*(3-2*m),p=n(d,u,h),v=n(d+1,u,h),y=n(d,u+1,h),_=n(d+1,u+1,h);return p+(v-p)*x+(y-p)*g+(p-v-y+_)*x*g},s=(c,l,h)=>{let d=0,u=.5,f=1;for(let m=0;m<4;m++)d+=u*i(c*f,l*f,h+m*37),f*=2.07,u*=.5;return d},a=(c,l,h)=>{const d=Math.max(0,Math.min(1,(h-c)/(l-c)));return d*d*(3-2*d)},o=[];for(let c=0;c<t;c++){const l=c/(t-1),{canvas:h,ctx:d}=_i(e),u=d.createImageData(e,e),f=u.data,m=.46+.46*l,x=.66+.5*l,g=Math.pow(1-l*.82,1.15),p=l*3.1,v=Math.max(0,1-l*2.4);for(let y=0;y<e;y++){const _=(y+.5)/e-.5,E=a(.5,.42,Math.abs(_));for(let A=0;A<e;A++){const R=(A+.5)/e,L=R/m,M=(y*e+A)*4;if(L>1.06||E<=.001){f[M+3]=0;continue}const S=(Math.sin(L*2.7+r*.53+l*.8)*.055+Math.sin(L*5.4+r*.19+1.3)*.02)*L,C=_-S,D=(.05+.185*Math.pow(Math.max(0,L),.72))*x,k=C/D,H=Math.max(0,1-k*k),z=a(0,.035,L)*(1-a(.42,1,L)),G=H*z,Y=s(L*3.8-p,C*8.6+l*.9+r*.07,r+c*53),O=s(L*9.5-p*1.9,C*21+4.7+r*.03,r+701+c*17),tt=(Y-.5)*1.25+(O-.5)*.55,st=G+tt*(.28+.72*Math.min(1,G*1.8)),et=a(.035,.66,st),bt=a(.5,.8,O*.62+Y*.38)*H*z*.4,Z=Math.exp(-(Math.pow(R*6.2,2)+Math.pow(C*13.5,2)))*v,it=Math.exp(-(Math.pow(R*3,2)+Math.pow(C*5.4,2)))*v,pt=Math.min(1,et+bt+it*.7+Z),V=et*(.45+1.2*Math.exp(-Math.max(0,L)*2.3))*1.45+bt*.5+it*.78+Z*1.5,q=Math.min(1.7,V*g),ot=Math.min(1,a(.03,.42,pt*(.72+.5*g))*1.08)*E;if(ot<=.004){f[M+3]=0;continue}let St,ht,Ft;if(q<.3){const Gt=q/.3;St=.38+.46*Gt,ht=.06+.24*Gt,Ft=.01+.04*Gt}else if(q<.68){const Gt=(q-.3)/.38;St=.84+.16*Gt,ht=.3+.44*Gt,Ft=.05+.12*Gt}else{const Gt=Math.min(1,(q-.68)/.6);St=1,ht=.74+.25*Gt,Ft=.17+.75*Gt}f[M]=Math.round(St*255),f[M+1]=Math.round(ht*255),f[M+2]=Math.round(Ft*255),f[M+3]=Math.round(ot*255)}}d.putImageData(u,0,0),o.push(On(h,!0,1))}return o}function ov(){const e=ya(637525),n=()=>{const h=document.createElement("canvas");h.width=128,h.height=64;const d=h.getContext("2d");return{canvas:h,ctx:d}},i=n(),s=n(),a=[{y0:0,y1:.14,color:"#b89440",roughness:.34},{y0:.14,y1:.66,color:"#d9b055",roughness:.19},{y0:.66,y1:.8,color:"#7d6226",roughness:.5},{y0:.8,y1:.94,color:"#cfa64d",roughness:.24},{y0:.94,y1:1,color:"#8a6f36",roughness:.4}];for(const h of a){i.ctx.fillStyle=h.color,i.ctx.fillRect(0,h.y0*64,128,(h.y1-h.y0)*64);const d=Math.round(Math.pow(1-h.roughness,1)*255);s.ctx.fillStyle=`rgb(${d},${d},${d})`,s.ctx.fillRect(0,h.y0*64,128,(h.y1-h.y0)*64)}for(let h=0;h<90;h++){const d=e()*128,u=e()*64,f=3+e()*22,m=e()<.5;i.ctx.strokeStyle=m?`rgba(255,238,180,${.05+e()*.09})`:`rgba(60,42,14,${.05+e()*.09})`,i.ctx.lineWidth=.6+e()*1.2,i.ctx.beginPath(),i.ctx.moveTo(d,u),i.ctx.lineTo(d+(e()-.5)*2,u+f),i.ctx.stroke()}for(let h=0;h<64;h+=2)i.ctx.fillStyle=`rgba(0,0,0,${.02+e()*.04})`,i.ctx.fillRect(0,h,128,1);const o=i.ctx.createLinearGradient(0,.66*64,0,.8*64);o.addColorStop(0,"rgba(30,20,6,0.55)"),o.addColorStop(.5,"rgba(30,20,6,0.15)"),o.addColorStop(1,"rgba(30,20,6,0.5)"),i.ctx.fillStyle=o,i.ctx.fillRect(0,.66*64,128,.14*64);const c=On(i.canvas,!0,4),l=On(s.canvas,!1,4);return{map:c,roughnessMap:l}}function Wh(r,t=128){const{canvas:e,ctx:n}=_i(t),i=ya(r),s=t/2;n.clearRect(0,0,t,t);for(let o=0;o<22;o++){const c=i()*Math.PI*2,l=Math.pow(i(),.7)*t*.24,h=s+Math.cos(c)*l,d=s+Math.sin(c)*l,u=t*(.1+i()*.18),f=n.createRadialGradient(h,d,0,h,d,u);f.addColorStop(0,`rgba(255,255,255,${.14+i()*.12})`),f.addColorStop(.55,"rgba(255,255,255,0.07)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.arc(h,d,u,0,Math.PI*2),n.fill()}const a=n.createRadialGradient(s,s,t*.24,s,s,t*.5);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.85)"),n.globalCompositeOperation="destination-out",n.fillStyle=a,n.fillRect(0,0,t,t),n.globalCompositeOperation="source-over",On(e,!0,1)}const lv=new w(0,0,1),Js=new w(0,1,0),yo=.00745,us=356,cv=9.81,hv=.00185,dv=48,uv=.5,fv=16,Xh=.085,qh=.055,pv=2,fs=340,ps=280,Yh=46;class mv{raycaster=new Mp;audio;targets;physics;solids;scene;camera;options;hitObjects;shotsFired=0;targetHits=0;worldHits=0;lastReport={surface:"concrete",distance:0,speed:us,energyJ:.5*yo*us*us,timeOfFlightMs:0,targetId:null};decalGroup=new Xt;decalGeometry=new Re(1,1);decals=[];decalAssets;decalMaterials;maxDecals=120;projectiles=[];nextProjectile=0;tracerTexture;sparks=[];sparkPositions;sparkColors;sparkGeometry;sparkPoints;nextSpark=0;debris=[];debrisPositions;debrisColors;debrisAlpha;debrisGeometry;debrisPoints;debrisMaterial;nextDebris=0;smokePuffs=[];nextSmoke=0;flashGroup=new Xt;flashLight;flashHalo;flashCore;flashCone;flashConeMaterial;flashConePositions=new Float32Array(12);flashFrames;flashFrame=-1;flashTime=0;flashPeak=0;flashDuration=.14;flashBurstTime=.055;flashScale=1;flashPlumeLen=.34;flashPlumeWidth=.22;impactLights=[];nextImpactLight=0;shellGeometry;shellMaterial;casings;quality="high";visibleMask=-1;tmpNormalMatrix=new Kt;tmpVecA=new w;tmpVecB=new w;tmpVecC=new w;tmpVecD=new w;tmpSmoke=new w;tmpCamPos=new w;tmpColor=new Mt;tmpMatrix=new qt;constructor(t){this.options=t,this.scene=t.scene,this.camera=t.camera,this.audio=t.audio,this.targets=t.targets,this.physics=t.physics,this.solids=t.solids,this.hitObjects=[...this.solids,...this.targets.getHitMeshes()],this.scene.add(this.decalGroup);const e=["concrete","plywood","rubber","metal"];this.decalAssets={},this.decalMaterials={};for(const l of e){const h=[Gh(l,0),Gh(l,1)];this.decalAssets[l]=h,this.decalMaterials[l]=h.map(d=>new At({map:d.map,normalMap:d.normalMap,normalScale:new ut(1.05,1.05),roughness:d.roughness,metalness:d.metalness,transparent:!0,opacity:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:Ie,envMap:t.environment??null,envMapIntensity:.28}))}this.tracerTexture=iv(64,128);for(let l=0;l<fv;l++){const h=new Float32Array(12),d=new Ee;d.setAttribute("position",new re(h,3).setUsage(fi)),d.setAttribute("uv",new re(new Float32Array([0,0,1,0,1,1,0,1]),2)),d.setIndex([0,1,2,0,2,3]);const u=new Je({map:this.tracerTexture,color:new Mt(2.7,1.75,.95),transparent:!0,opacity:0,blending:ln,depthWrite:!1,side:Ie}),f=new Q(d,u);f.frustumCulled=!1,f.visible=!1,f.renderOrder=5,this.scene.add(f),this.projectiles.push({active:!1,position:new w,velocity:new w,muzzle:new w,traveled:0,time:0,tracer:f,tracerPositions:h,tracerMaterial:u,tracerHead:new w,tracerTail:new w,echoLife:0})}this.sparkPositions=new Float32Array(fs*3),this.sparkColors=new Float32Array(fs*3);for(let l=0;l<fs;l++)this.sparkPositions[l*3+1]=-50,this.sparks.push({position:new w(0,-50,0),velocity:new w,life:0,maxLife:0,color:new Mt(1,.5,.1),gravity:9.5,drag:1.1});this.sparkGeometry=new Ee,this.sparkGeometry.setAttribute("position",new re(this.sparkPositions,3).setUsage(fi)),this.sparkGeometry.setAttribute("color",new re(this.sparkColors,3).setUsage(fi));const n=new Vl({map:bl(32),size:.028,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ln,alphaTest:.01});this.sparkPoints=new va(this.sparkGeometry,n),this.sparkPoints.frustumCulled=!1,this.sparkPoints.renderOrder=4,this.scene.add(this.sparkPoints),this.debrisPositions=new Float32Array(ps*3),this.debrisColors=new Float32Array(ps*3),this.debrisAlpha=new Float32Array(ps);for(let l=0;l<ps;l++)this.debrisPositions[l*3+1]=-50,this.debris.push({position:new w(0,-50,0),velocity:new w,life:0,maxLife:1,color:new Mt(.6,.6,.6),gravity:9.81,bounce:0});this.debrisGeometry=new Ee,this.debrisGeometry.setAttribute("position",new re(this.debrisPositions,3).setUsage(fi)),this.debrisGeometry.setAttribute("aColor",new re(this.debrisColors,3).setUsage(fi)),this.debrisGeometry.setAttribute("aAlpha",new re(this.debrisAlpha,1).setUsage(fi)),this.debrisMaterial=new Ze({uniforms:{uSize:{value:.012},uViewScale:{value:window.innerHeight/2/Math.tan(zt.degToRad(this.camera.fov*.5))}},transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec3 aColor;
        attribute float aAlpha;
        uniform float uSize;
        uniform float uViewScale;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(uSize * uViewScale / max(0.08, -mv.z), 1.0, 18.0);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = dot(c, c);
          if (d > 0.25) discard;
          float edge = smoothstep(0.25, 0.04, d);
          gl_FragColor = vec4(vColor * (0.85 + 0.3 * edge), vAlpha * edge);
        }
      `}),this.debrisPoints=new va(this.debrisGeometry,this.debrisMaterial),this.debrisPoints.frustumCulled=!1,this.debrisPoints.renderOrder=3,this.scene.add(this.debrisPoints);const i=[Wh(3,128),Wh(17,128)];for(let l=0;l<Yh;l++){const h=new Fi({map:i[l%i.length],color:10461596,transparent:!0,opacity:0,depthWrite:!1}),d=new _s(h);d.visible=!1,d.renderOrder=3,this.scene.add(d),this.smokePuffs.push({sprite:d,velocity:new w,life:0,maxLife:1,startScale:.05,endScale:.3,peakOpacity:.35,rise:.14,drag:1.9,phase:Math.random()*6.28,spin:(Math.random()-.5)*.8})}const s=bl(128);this.flashHalo=new _s(new Fi({map:s,color:new Mt(.92,.62,.36),transparent:!0,depthWrite:!1,blending:ln,opacity:.9})),this.flashHalo.renderOrder=8,this.flashGroup.add(this.flashHalo),this.flashCore=new _s(new Fi({map:s,color:new Mt(2.3,2.05,1.6),transparent:!0,depthWrite:!1,blending:ln,opacity:1})),this.flashCore.renderOrder=10,this.flashGroup.add(this.flashCore),this.flashGroup.visible=!1,this.scene.add(this.flashGroup),this.flashFrames=av(7,6,128);const a=new Ee;a.setAttribute("position",new re(this.flashConePositions,3).setUsage(fi)),a.setAttribute("uv",new re(new Float32Array([0,0,1,0,1,1,0,1]),2)),a.setIndex([0,1,2,0,2,3]),this.flashConeMaterial=new Je({map:this.flashFrames[0],color:new Mt(1.58,1.3,.98),transparent:!0,depthWrite:!1,blending:ln,side:Ie,opacity:0}),this.flashCone=new Q(a,this.flashConeMaterial),this.flashCone.frustumCulled=!1,this.flashCone.renderOrder=8,this.flashCone.visible=!1,this.scene.add(this.flashCone),this.flashLight=new xi(16757865,0,10,2),this.flashLight.position.set(0,-10,0),this.scene.add(this.flashLight);for(let l=0;l<pv;l++){const h=new xi(16756832,0,4.5,2);h.position.set(0,-10,0),this.scene.add(h),this.impactLights.push({light:h,time:0,maxTime:.1,peak:0})}const o=[new ut(0,-.0096),new ut(.0049,-.0096),new ut(.0049,-.0089),new ut(.00415,-.0086),new ut(.00415,-.0078),new ut(.00455,-.0074),new ut(.0047,.0058),new ut(.00415,.0069),new ut(.00415,.0092),new ut(.00385,.0096),new ut(0,.0096)];this.shellGeometry=new Gl(o,12);const c=ov();this.shellMaterial=new At({map:c.map,roughnessMap:c.roughnessMap,color:16777215,roughness:1,metalness:1,envMap:t.environment??null,envMapIntensity:1.2,side:Ie}),this.casings=new Q_(this.scene,this.shellGeometry,this.shellMaterial,this.physics,this.audio)}setQuality(t){this.quality=t;const e=t!=="potato";this.flashLight.visible=e;for(const n of this.impactLights)n.light.visible=e;if(!e){this.flashLight.intensity=0;for(const n of this.impactLights)n.light.intensity=0}}setVisibilityMask(t){if(t!==this.visibleMask){this.visibleMask=t;for(const e of this.decals){const n=e.userData.zoneMask??-1;e.visible=(n&t)!==0}}}findHit(t,e,n){this.raycaster.set(t,e),this.raycaster.far=n;const i=this.raycaster.intersectObjects(this.hitObjects,!0);for(const s of i){if(!s.face)continue;const a=this.targets.resolveTargetId(s.object),o=this.targets.isResetObject(s.object),c=s.object.userData.surface??null;if(a===null&&!o&&c===null)continue;const l=s.face.normal.clone().applyMatrix3(this.tmpNormalMatrix.getNormalMatrix(s.object.matrixWorld)).normalize();return{distance:s.distance,point:s.point.clone(),normal:l,object:s.object,targetId:a,isReset:o,surface:c}}return null}probe(t,e,n=42){const i=this.findHit(t,e,n);return i?{distance:i.distance,point:i.point,normal:i.normal,object:i.object,targetId:i.targetId,isReset:i.isReset}:null}fire(t,e,n,i=0){const s=this.projectiles[this.nextProjectile];this.nextProjectile=(this.nextProjectile+1)%this.projectiles.length;const a=this.tmpVecA.copy(e).normalize();if(i>1e-5){const o=this.tmpVecB.crossVectors(a,Js);o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();const c=this.tmpVecC.crossVectors(o,a).normalize(),l=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*i;a.addScaledVector(o,Math.cos(l)*h).addScaledVector(c,Math.sin(l)*h).normalize()}s.active=!0,s.position.copy(t),s.velocity.copy(a).multiplyScalar(us),s.muzzle.copy(n),s.traveled=0,s.time=0,s.echoLife=0,s.tracerHead.copy(n),s.tracerTail.copy(n),s.tracer.visible=!1,this.spawnMuzzleFlash(n,a),this.shotsFired+=1}ejectCasing(t,e,n,i=1){this.casings.eject(t,e,n,i),this.tmpVecA.copy(Js).addScaledVector(e,.38).normalize(),this.spawnSmoke(t,this.tmpVecA,1,9408136,.22,.46,.9)}spawnMuzzleFlash(t,e){const n=e.clone(),i=.86+Math.random()*.42;this.flashScale=i,this.flashGroup.position.copy(t).addScaledVector(n,.02),this.flashGroup.visible=!0,this.flashTime=this.flashDuration*(.9+Math.random()*.22),this.flashPeak=34*i,this.flashFrame=-1;const s=Math.random()*Math.PI*2;this.flashHalo.scale.set(.15*i,.15*i,1),this.flashHalo.material.rotation=s,this.flashHalo.material.opacity=.62,this.flashCore.scale.set(.072*i,.072*i,1),this.flashCore.material.opacity=1;const a=this.camera.getWorldPosition(new w).sub(t).normalize(),o=n.clone().addScaledVector(a,-n.dot(a));o.lengthSq()<1e-6&&o.copy(n),o.normalize();const c=new w().crossVectors(a,o).normalize();this.tmpMatrix.makeBasis(o,c,a);const l=new ye().setFromRotationMatrix(this.tmpMatrix);l.multiply(new ye().setFromAxisAngle(new w(1,0,0),(Math.random()-.5)*2.2)),this.flashCone.quaternion.copy(l),this.flashCone.position.copy(t).addScaledVector(n,.004),this.flashPlumeLen=.17*i+Math.random()*.05*i,this.flashPlumeWidth=.085*i+Math.random()*.025*i,this.flashCone.visible=!0,this.flashConeMaterial.opacity=1,this.flashLight.position.copy(t).addScaledVector(n,.35),this.flashLight.intensity=this.flashPeak;const h=9+Math.floor(Math.random()*6);for(let u=0;u<h;u++){const f=1.6+Math.random()*4.8;this.tmpVecC.copy(n).multiplyScalar(f).add(this.tmpVecD.set((Math.random()-.5)*2.4,(Math.random()-.2)*1.8,(Math.random()-.5)*2.4)),this.spawnSpark(t,this.tmpVecC,16757850,.05+Math.random()*.2,2.8,2.3)}const d=n.clone().multiplyScalar(.95).addScaledVector(Js,.22).normalize();this.spawnSmoke(t,d,1,9144964,.2,.5,1.3),d.copy(n).multiplyScalar(.4).addScaledVector(Js,.55).normalize(),this.spawnSmoke(t,d,1,7829103,.14,.85,1.7)}updateProjectiles(t){const e=.004166666666666667;for(const n of this.projectiles){if(n.active){let i=t;for(;i>1e-6&&n.active;){const s=Math.min(i,e),a=this.tmpVecA.copy(n.position),o=n.velocity.length(),c=Math.max(0,1-hv*o*s);n.velocity.multiplyScalar(c),n.velocity.y-=cv*s,n.position.addScaledVector(n.velocity,s);const l=this.tmpVecB.copy(n.position).sub(a),h=l.length(),d=n.traveled,u=n.time;if(n.traveled+=h,n.time+=s,h>1e-7){l.multiplyScalar(1/h);const f=this.findHit(a,l,h);if(f){const m=d+f.distance,x=u+s*Math.min(1,f.distance/h);this.resolveImpact(n,f,m,x),n.active=!1;break}}if(n.traveled>=dv||n.time>=uv){n.active=!1;break}i-=s}}this.updateTracer(n,t)}}updateTracer(t,e){let n=0;if(t.active&&t.time<=Xh){const f=Math.min(1,t.traveled/5.5),m=this.tmpVecA.copy(t.velocity).normalize(),x=Math.min(t.traveled,2.3);t.tracerHead.copy(t.muzzle).lerp(t.position,f);const g=this.tmpVecC.copy(t.position).addScaledVector(m,-x);t.tracerTail.copy(t.muzzle).lerp(g,f);const p=t.time/Xh;n=Math.min(1,.7+p*4)*Math.pow(1-p,1.25)}else if(!t.active&&t.echoLife>0){t.echoLife-=e;const f=Math.max(0,t.echoLife/qh);n=.75*f*f}if(n<=.012){t.tracer.visible&&(t.tracer.visible=!1,t.tracerMaterial.opacity=0),t.active||(t.echoLife=0);return}const i=t.tracerHead,s=t.tracerTail,a=this.tmpVecA.copy(i).sub(s);if(a.lengthSq()<1e-8){t.tracer.visible=!1;return}const o=this.tmpCamPos;this.camera.getWorldPosition(o);const c=this.tmpVecB.copy(s).lerp(i,.5),l=this.tmpVecC.copy(o).sub(c),h=l.length();l.multiplyScalar(1/Math.max(h,1e-4));const d=this.tmpVecD.crossVectors(a,l);d.lengthSq()<1e-10&&d.copy(Js),d.normalize().multiplyScalar(.011+h*8e-4);const u=t.tracerPositions;u[0]=s.x-d.x,u[1]=s.y-d.y,u[2]=s.z-d.z,u[3]=i.x-d.x,u[4]=i.y-d.y,u[5]=i.z-d.z,u[6]=i.x+d.x,u[7]=i.y+d.y,u[8]=i.z+d.z,u[9]=s.x+d.x,u[10]=s.y+d.y,u[11]=s.z+d.z,t.tracer.geometry.getAttribute("position").needsUpdate=!0,t.tracerMaterial.opacity=n,t.tracer.visible=!0}resolveImpact(t,e,n,i){t.echoLife=qh;const s=e.point,a=e.normal,o=t.velocity.length(),c=.5*yo*o*o,l=this.tmpVecC.copy(t.velocity).normalize().clone();if(e.isReset){this.targets.resetAll(),this.audio.resetClunk(),this.audio.resetBeep(),this.audio.resetMechanism(),this.options.onReset?.(),this.spawnSparks(s,a,16,16757594,1.25),this.spawnDebris(s,a,[14211282,9079430],8,1),this.spawnImpactLight(s,a,16756832,20,.1),this.spawnSmoke(s,a,2,9342344,.4,.8);const d={surface:"metal",distance:n,speed:o,energyJ:c,timeOfFlightMs:i*1e3,targetId:null};this.finishImpact(d);return}if(e.targetId!==null){const d=zt.clamp(c/(.5*yo*us*us),.65,1.25),u=this.targets.hit(e.targetId,s,a,l,d);this.spawnSparks(s,a,26,16766596,1.55),this.spawnDebris(s,a,[15263455,13618630,3815996,14988090],9,1.25),this.spawnSmoke(s,a,2,7829103,.55,.85),this.spawnImpactLight(s,a,16757854,30*d,.12),this.audio.targetPing(n,u?.kind??"torso",u?.pitchScale??1),u&&this.options.onTargetHit?.(u,u.label),this.targetHits+=1,this.finishImpact({surface:"target",distance:n,speed:o,energyJ:c,timeOfFlightMs:i*1e3,targetId:e.targetId});return}const h=e.surface??"concrete";this.audio.impact(h,n),this.addDecal(s,a,h),h==="plywood"?(this.spawnSparks(s,a,4,16758629,.7),this.spawnDebris(s,a,[13215095,11109983,8149560,5914406],18,1),this.spawnImpactLight(s,a,16751954,5,.07),this.spawnSmoke(s,a,3,10126181,.5,1.05)):h==="rubber"?(this.spawnSparks(s,a,2,16751450,.55),this.spawnDebris(s,a,[4145476,5593180,2895408],10,.8),this.spawnImpactLight(s,a,16747082,2,.05),this.spawnSmoke(s,a,1,3948096,.4,.7)):h==="metal"?(this.spawnSparks(s,a,18,16764810,1.35),this.spawnDebris(s,a,[14014426,10462120,5658973],8,1.1),this.spawnImpactLight(s,a,16756828,16,.09),this.spawnSmoke(s,a,2,9342086,.5,.85)):(this.spawnSparks(s,a,7,16761466,.9),this.spawnDebris(s,a,[12038308,9998726,8222316,13683391],20,1),this.spawnImpactLight(s,a,16756848,7,.07),this.spawnSmoke(s,a,3,9736843,.5,1.15)),this.options.onWorldHit?.(h),this.worldHits+=1,this.finishImpact({surface:h,distance:n,speed:o,energyJ:c,timeOfFlightMs:i*1e3,targetId:null})}finishImpact(t){this.lastReport=t,this.options.onImpact?.(t)}getStats(){let t=0;for(const e of this.projectiles)e.active&&(t+=1);return{shots:this.shotsFired,targetHits:this.targetHits,worldHits:this.worldHits,roundsInFlight:t,accuracy:this.shotsFired>0?this.targetHits/this.shotsFired:0,lastDistance:this.lastReport.distance,lastSpeed:this.lastReport.speed,lastEnergyJ:this.lastReport.energyJ,lastTimeOfFlightMs:this.lastReport.timeOfFlightMs}}getTelemetry(){const t=this.getStats(),e=Math.round(t.accuracy*100);return`BALL ${t.targetHits}/${t.shots} · ${e}% · ${Math.round(t.lastEnergyJ)} J · ${Math.round(t.lastSpeed)} M/S`}addDecal(t,e,n){const i=this.decalAssets[n],s=Math.random()<.5?0:1,a=i[s],o=this.decalMaterials[n][s],c=new Q(this.decalGeometry,o);c.position.copy(t).addScaledVector(e,.0035+Math.random()*.0018),c.quaternion.setFromUnitVectors(lv,e),c.rotateZ(Math.random()*Math.PI*2);const l=a.worldSize*(.82+Math.random()*.46),h=Math.random()<.5?-1:1;c.scale.set(l*h,l,1),c.renderOrder=1,c.raycast=()=>{};const d=mr(t.x,t.z)|mr(t.x+e.x*.25,t.z+e.z*.25);for(c.userData.zoneMask=d,(d&this.visibleMask)===0&&(c.visible=!1),this.decalGroup.add(c),this.decals.push(c);this.decals.length>this.maxDecals;){const u=this.decals.shift();u&&this.decalGroup.remove(u)}}spawnImpactLight(t,e,n,i,s){const a=this.impactLights[this.nextImpactLight];this.nextImpactLight=(this.nextImpactLight+1)%this.impactLights.length,a.light.position.copy(t).addScaledVector(e,.055),a.light.color.setHex(n),a.time=s,a.maxTime=s,a.peak=i,a.light.intensity=i}spawnSpark(t,e,n,i,s,a){const o=this.sparks[this.nextSpark];this.nextSpark=(this.nextSpark+1)%fs,o.position.copy(t),o.velocity.copy(e),o.maxLife=Math.max(.02,i),o.life=o.maxLife,o.gravity=s,o.drag=a,o.color.setHex(n)}spawnSparks(t,e,n,i,s=1){const a=this.tmpColor.setHex(i);for(let o=0;o<n;o++){const c=this.sparks[this.nextSpark];this.nextSpark=(this.nextSpark+1)%fs,c.position.copy(t).addScaledVector(e,.014);const l=this.tmpVecA.set(Math.random()-.5,Math.random()-.5,Math.random()-.5);l.addScaledVector(e,-l.dot(e)),l.lengthSq()>1e-6&&l.normalize();const h=(1.3+Math.random()*4.6)*s;c.velocity.copy(e).multiplyScalar(h*(.3+Math.random()*.8)).addScaledVector(l,h*(.3+Math.random()*.95)),c.maxLife=.16+Math.random()*.44,c.life=c.maxLife,c.gravity=9.8,c.drag=1.1+Math.random()*.8,c.color.copy(a).lerp(this.tmpColor.setHex(16777190),Math.random()*.6)}}spawnDebris(t,e,n,i,s=1){for(let a=0;a<i;a++){const o=this.debris[this.nextDebris];this.nextDebris=(this.nextDebris+1)%ps,o.position.copy(t).addScaledVector(e,.006);const c=this.tmpVecA.set(Math.random()-.5,Math.random()-.5,Math.random()-.5);c.addScaledVector(e,-c.dot(e)),c.lengthSq()>1e-6&&c.normalize();const l=(.8+Math.random()*3.4)*s;o.velocity.copy(e).multiplyScalar(l*(.35+Math.random()*.9)).addScaledVector(c,l*(.25+Math.random()*.85)),o.velocity.y+=.4+Math.random()*1.3,o.maxLife=.45+Math.random()*.95,o.life=o.maxLife,o.gravity=9.8,o.bounce=.15+Math.random()*.3;const h=n[Math.floor(Math.random()*n.length)]??10132116;o.color.setHex(h).multiplyScalar(.72+Math.random()*.4)}}spawnSmoke(t,e,n,i,s,a=1,o=1){if(this.quality!=="potato")for(let c=0;c<n;c++){const l=this.smokePuffs[this.nextSmoke];this.nextSmoke=(this.nextSmoke+1)%Yh,l.sprite.position.copy(t).addScaledVector(e,.05+Math.random()*.09),l.velocity.copy(e).multiplyScalar((.3+Math.random()*.55)*o).add(this.tmpSmoke.set((Math.random()-.5)*.36,.08+Math.random()*.28,(Math.random()-.5)*.36)),l.maxLife=(.8+Math.random()*.75)*a,l.life=l.maxLife,l.startScale=.07+Math.random()*.06,l.endScale=(.36+Math.random()*.34)*(a<.6?.85:1),l.peakOpacity=s*(.62+Math.random()*.34),l.rise=.1+Math.random()*.16,l.drag=1.5+Math.random()*1,l.phase=Math.random()*Math.PI*2,l.spin=(Math.random()-.5)*.9;const h=l.sprite.material;h.color.setHex(i),h.rotation=Math.random()*Math.PI*2,h.opacity=0,l.sprite.scale.set(l.startScale,l.startScale,1),l.sprite.visible=!0}}update(t){const e=Math.min(Math.max(t,1e-4),.05);if(this.updateProjectiles(e),this.flashTime>0)if(this.flashTime-=e,this.flashTime<=0)this.flashTime=0,this.flashGroup.visible=!1,this.flashCone.visible=!1,this.flashLight.intensity=0;else{const n=Math.min(1,this.flashTime/this.flashDuration),i=1-n,s=.62+.38*Math.random();this.flashLight.intensity=this.flashPeak*Math.pow(n,1.35)*(.55+.45*s);const a=zt.clamp(this.flashTime/this.flashBurstTime,0,1),o=a*a;this.flashHalo.material.opacity=.62*o;const c=.15*this.flashScale*(1+i*.4);this.flashHalo.scale.set(c,c,1),this.flashCore.material.opacity=Math.min(1,o*1.8);const l=.072*this.flashScale*(.9+i*.35);this.flashCore.scale.set(l,l,1);const h=Math.min(this.flashFrames.length-1,Math.floor(i*this.flashFrames.length));h!==this.flashFrame&&(this.flashFrame=h,this.flashConeMaterial.map=this.flashFrames[h]);const d=this.flashPlumeLen*(.7+.75*i),u=this.flashPlumeWidth*(.72+.62*i),f=this.flashConePositions;f[0]=0,f[1]=-u*.5,f[2]=0,f[3]=d,f[4]=-u*.5,f[5]=0,f[6]=d,f[7]=u*.5,f[8]=0,f[9]=0,f[10]=u*.5,f[11]=0,this.flashCone.geometry.getAttribute("position").needsUpdate=!0;const m=Math.min(1,.5+i*10)*(1-i*i);this.flashConeMaterial.opacity=Math.min(1,m*1.15)*(.82+.18*s),this.flashCone.visible=!0}for(const n of this.impactLights){if(n.time<=0){n.light.intensity!==0&&(n.light.intensity=0);continue}if(n.time-=e,n.time<=0)n.time=0,n.light.intensity=0;else{const i=n.time/n.maxTime;n.light.intensity=n.peak*i*i*(.85+.15*Math.random())}}for(let n=0;n<fs;n++){const i=this.sparks[n],s=n*3;if(i.life<=0){this.sparkColors[s]=0,this.sparkColors[s+1]=0,this.sparkColors[s+2]=0;continue}if(i.life-=e,i.life<=0){this.sparkPositions[s+1]=-50,this.sparkColors[s]=0,this.sparkColors[s+1]=0,this.sparkColors[s+2]=0;continue}i.velocity.y-=i.gravity*e,i.velocity.multiplyScalar(Math.exp(-i.drag*e)),i.position.addScaledVector(i.velocity,e),i.position.y<.008&&(i.position.y=.008,i.velocity.y=Math.abs(i.velocity.y)*.24,i.velocity.x*=.55,i.velocity.z*=.55,i.life=Math.min(i.life,.1)),this.sparkPositions[s]=i.position.x,this.sparkPositions[s+1]=i.position.y,this.sparkPositions[s+2]=i.position.z;const a=Math.max(0,i.life/i.maxLife),o=Math.pow(a,.65),c=zt.clamp((i.position.distanceTo(this.camera.position)-.12)/.28,0,1),l=a*(.4+2.9*o)*c;this.sparkColors[s]=i.color.r*l,this.sparkColors[s+1]=i.color.g*l*(.42+.58*o),this.sparkColors[s+2]=i.color.b*l*(.18+.82*o*o)}this.sparkGeometry.getAttribute("position").needsUpdate=!0,this.sparkGeometry.getAttribute("color").needsUpdate=!0;for(let n=0;n<ps;n++){const i=this.debris[n],s=n*3;if(i.life<=0){this.debrisAlpha[n]=0,this.debrisPositions[s+1]=-50;continue}if(i.life-=e,i.life<=0){this.debrisAlpha[n]=0,this.debrisPositions[s+1]=-50;continue}i.velocity.y-=i.gravity*e,i.velocity.multiplyScalar(Math.exp(-.55*e)),i.position.addScaledVector(i.velocity,e),i.position.y<.004&&(i.position.y=.004,i.velocity.y=Math.abs(i.velocity.y)*i.bounce,i.velocity.x*=.55,i.velocity.z*=.55,i.velocity.y<.08&&(i.velocity.set(0,0,0),i.life=Math.min(i.life,.4+Math.random()*.4))),this.debrisPositions[s]=i.position.x,this.debrisPositions[s+1]=i.position.y,this.debrisPositions[s+2]=i.position.z,this.debrisColors[s]=i.color.r,this.debrisColors[s+1]=i.color.g,this.debrisColors[s+2]=i.color.b;const a=i.life/i.maxLife;this.debrisAlpha[n]=Math.min(1,a*3.2)*Math.min(1,(1-a)*14+.2)}this.debrisGeometry.getAttribute("position").needsUpdate=!0,this.debrisGeometry.getAttribute("aColor").needsUpdate=!0,this.debrisGeometry.getAttribute("aAlpha").needsUpdate=!0;for(const n of this.smokePuffs){if(n.life<=0)continue;n.life-=e;const i=n.sprite.material;if(n.life<=0){n.sprite.visible=!1,i.opacity=0;continue}n.velocity.multiplyScalar(Math.exp(-n.drag*e)),n.velocity.y+=n.rise*e,n.phase+=e*1.7,n.sprite.position.x+=(n.velocity.x+Math.sin(n.phase)*.045)*e,n.sprite.position.y+=(n.velocity.y+Math.cos(n.phase*.8)*.03)*e,n.sprite.position.z+=(n.velocity.z+Math.sin(n.phase*.6+1.7)*.045)*e;const s=1-n.life/n.maxLife,a=zt.lerp(n.startScale,n.endScale,Math.sqrt(s));n.sprite.scale.set(a,a,1),i.opacity=n.peakOpacity*Math.sin(Math.min(1,s*4.5)*(Math.PI/2))*(1-s)*(1-s*.25),i.rotation+=n.spin*e}this.casings.update(e)}dispose(){this.tracerTexture.dispose(),this.shellGeometry.dispose(),this.shellMaterial.map?.dispose(),this.shellMaterial.roughnessMap?.dispose(),this.shellMaterial.dispose(),this.decalGeometry.dispose();for(const t of Object.keys(this.decalAssets)){for(const e of this.decalAssets[t])e.map.dispose(),e.normalMap.dispose();for(const e of this.decalMaterials[t])e.dispose()}this.sparkGeometry.dispose(),this.sparkPoints.material.dispose(),this.debrisGeometry.dispose(),this.debrisMaterial.dispose(),this.flashCone.geometry.dispose();for(const t of this.flashFrames)t.dispose();this.flashConeMaterial.dispose(),this.flashHalo.material.map?.dispose(),this.flashHalo.material.dispose(),this.flashCore.material.dispose();for(const t of this.projectiles)t.tracer.geometry.dispose(),t.tracerMaterial.dispose()}}const gv=new Mt(2.9,.16,.08),xv=new Mt(3.2,.3,.14);class _v{beam;beamPositions;beamMaterial;dot;dotMaterial;light;enabled=!0;lowRes=!1;axis=new w;toCam=new w;side=new w;mid=new w;start=new w;end=new w;cam=new w;normal=new w(0,0,1);zAxis=new w(0,0,1);constructor(t){this.beamPositions=new Float32Array(12);const e=new Ee;e.setAttribute("position",new re(this.beamPositions,3).setUsage(fi)),e.setAttribute("uv",new re(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setIndex([0,1,2,0,2,3]),this.beamMaterial=new Je({map:sv(32),color:gv,transparent:!0,opacity:.7,blending:ln,depthWrite:!1,side:Ie}),this.beam=new Q(e,this.beamMaterial),this.beam.frustumCulled=!1,this.beam.renderOrder=6,this.beam.visible=!1,t.add(this.beam),this.dotMaterial=new Je({map:rv(128),color:xv,transparent:!0,opacity:.95,blending:ln,depthWrite:!1,depthTest:!1,side:Ie}),this.dot=new Q(new Re(1,1),this.dotMaterial),this.dot.renderOrder=9,this.dot.frustumCulled=!1,this.dot.visible=!1,t.add(this.dot),this.light=new xi(16720918,0,1.25,2),this.light.position.set(0,-10,0),t.add(this.light)}setEnabled(t){this.enabled=t,t||(this.beam.visible=!1,this.dot.visible=!1,this.light.intensity=0)}setQuality(t){this.light.visible=t!=="potato",this.lowRes=t==="potato",t==="potato"&&(this.light.intensity=0)}update(t,e,n,i){if(!this.enabled)return;const{camera:s,elapsed:a}=t,o=.9+.06*Math.sin(a*47+1.1)+.04*Math.sin(a*29.3),c=.04,l=this.start.copy(e).addScaledVector(n,c),h=45;let d;i?(d=Math.max(.05,Math.min(h,i.distance-c)),this.end.copy(l).addScaledVector(n,d)):(d=h,this.end.copy(l).addScaledVector(n,d));const u=1-zt.clamp((d-18)/34,0,.55);s.getWorldPosition(this.cam);const f=this.axis.copy(this.end).sub(l);this.mid.copy(l).addScaledVector(f,.5),this.toCam.copy(this.cam).sub(this.mid).normalize();const m=this.side.crossVectors(f,this.toCam);m.lengthSq()<1e-10&&m.set(0,1,0).cross(f),m.normalize();const x=this.cam.distanceTo(l),g=this.cam.distanceTo(this.end),p=this.lowRes?2:1,v=zt.clamp(x*55e-5,.0011,.02)*p,y=zt.clamp(g*72e-5,.0014,.032)*p,_=this.beamPositions;if(_[0]=l.x-m.x*v,_[1]=l.y-m.y*v,_[2]=l.z-m.z*v,_[3]=this.end.x-m.x*y,_[4]=this.end.y-m.y*y,_[5]=this.end.z-m.z*y,_[6]=this.end.x+m.x*y,_[7]=this.end.y+m.y*y,_[8]=this.end.z+m.z*y,_[9]=l.x+m.x*v,_[10]=l.y+m.y*v,_[11]=l.z+m.z*v,this.beam.geometry.getAttribute("position").needsUpdate=!0,this.beamMaterial.opacity=Math.min(1,.62*u*o*(this.lowRes?1.25:1)),this.beam.visible=!0,i){const E=this.normal.copy(i.normal).normalize();this.dot.position.copy(i.point).addScaledVector(E,.0045),this.dot.quaternion.setFromUnitVectors(this.zAxis,E),this.dot.rotateZ(a*.7);const A=zt.clamp(i.distance/.55,.32,1),R=zt.clamp(.02+i.distance*.0016,.022,.1)*(.95+.05*o)*A*(this.lowRes?2.2:1);this.dot.scale.set(R,R,1);const L=Math.abs(E.dot(this.toCam.copy(this.cam).sub(i.point).normalize()));this.dotMaterial.opacity=(.35+.6*Math.pow(L,.6))*(.8+.2*u)*o,this.dot.visible=!0;const M=zt.clamp((i.distance-.25)/1.4,0,1);this.light.position.copy(i.point).addScaledVector(E,.06),this.light.intensity=.34*u*o*M}else this.dot.visible=!1,this.light.intensity=0}getBeam(t,e){return!this.enabled||!this.beam.visible?!1:(t.copy(this.start),e.copy(this.end),!0)}dispose(){this.beam.geometry.dispose(),this.beamMaterial.map?.dispose(),this.beamMaterial.dispose(),this.dot.geometry.dispose(),this.dotMaterial.map?.dispose(),this.dotMaterial.dispose()}}const Kh={high:2e3,balanced:1100,potato:450},jh=12,Zh=3.3,$h=12;function vv(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}class Mv{points;geometry;material;maxCount;constructor(t){this.maxCount=Kh.high;const e=vv(1592643671),n=new Float32Array(this.maxCount*3),i=new Float32Array(this.maxCount*3),s=new Float32Array(this.maxCount),a=new Float32Array(this.maxCount);for(let o=0;o<this.maxCount;o++){n[o*3]=(e()-.5)*jh,n[o*3+1]=e()*Zh,n[o*3+2]=(e()-.5)*$h,i[o*3]=e(),i[o*3+1]=e(),i[o*3+2]=e();const c=e(),l=e();c<.68?(a[o]=0,s[o]=.0032+l*l*.0095):c<.86?(a[o]=1,s[o]=.007+l*.012):(a[o]=2,s[o]=.0055+l*.009)}this.geometry=new Ee,this.geometry.setAttribute("position",new re(n,3)),this.geometry.setAttribute("aSeed",new re(i,3)),this.geometry.setAttribute("aSize",new re(s,1)),this.geometry.setAttribute("aKind",new re(a,1)),this.geometry.boundingSphere=new Pn(new w(0,1.7,0),13),this.material=new Ze({transparent:!0,depthWrite:!1,depthTest:!0,blending:ln,uniforms:{uTime:{value:0},uCamPos:{value:new w},uWake:{value:new w},uBox:{value:new w(jh,Zh,$h)},uPointScale:{value:520},uAmbient:{value:.022},uFlashPos:{value:new w},uFlashDir:{value:new w(0,0,-1)},uFlashColor:{value:new Mt(1,1,1)},uFlashOn:{value:1},uFlashRange:{value:16},uCosInner:{value:.996},uCosOuter:{value:.896},uLaserPos:{value:new w},uLaserDir:{value:new w(0,0,-1)},uLaserColor:{value:new Mt(4.4,.34,.15)},uLaserLen:{value:20},uLaserOn:{value:1}},vertexShader:`
        uniform float uTime;
        uniform vec3 uCamPos;
        uniform vec3 uWake;
        uniform vec3 uBox;
        uniform float uPointScale;
        uniform float uAmbient;
        uniform vec3 uFlashPos;
        uniform vec3 uFlashDir;
        uniform vec3 uFlashColor;
        uniform float uFlashOn;
        uniform float uFlashRange;
        uniform float uCosInner;
        uniform float uCosOuter;
        uniform vec3 uLaserPos;
        uniform vec3 uLaserDir;
        uniform vec3 uLaserColor;
        uniform float uLaserLen;
        uniform float uLaserOn;

        attribute vec3 aSeed;
        attribute float aSize;
        attribute float aKind;

        varying vec3 vColor;
        varying float vFade;
        varying float vKind;
        varying float vAngle;
        varying float vOpacity;

        void main() {
          float t = uTime;
          float ph1 = aSeed.x * 6.2831853;
          float ph2 = aSeed.y * 6.2831853;
          float ph3 = aSeed.z * 6.2831853;
          float speed = 0.45 + aSeed.z * 0.95;

          // Two-octave drift: slow room-air circulation plus a fine brownian
          // wobble, and a very slow settling drift for the heavier flecks.
          vec3 drift;
          drift.x = sin(t * 0.13 * speed + ph1) * 0.62 + sin(t * 0.31 * speed + ph2 * 1.7) * 0.22 + sin(t * 0.9 + ph3) * 0.028;
          drift.y = sin(t * 0.10 * speed + ph2) * 0.30 + cos(t * 0.27 * speed + ph3) * 0.12 + sin(t * 0.8 + ph1) * 0.024
                  - t * 0.0045 * (0.35 + aSeed.x * 0.75);
          drift.z = cos(t * 0.12 * speed + ph3) * 0.62 + cos(t * 0.29 * speed + ph1) * 0.22 + cos(t * 0.85 + ph2) * 0.028;

          // Motes lag slightly as the camera moves, each at its own rate.
          drift += uWake * (0.45 + aSeed.y * 1.0);

          vec3 base = position + drift;
          vec3 rel = base - vec3(uCamPos.x, 0.0, uCamPos.z);
          rel.x = mod(rel.x + 0.5 * uBox.x, uBox.x) - 0.5 * uBox.x;
          rel.z = mod(rel.z + 0.5 * uBox.z, uBox.z) - 0.5 * uBox.z;
          float wy = mod(base.y, uBox.y);
          vec3 wp = vec3(uCamPos.x + rel.x, wy + 0.08, uCamPos.z + rel.z);

          vec4 mv = viewMatrix * vec4(wp, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = max(-mv.z, 0.001);

          // --- Lighting ------------------------------------------------------
          float albedo = 0.68 + 0.32 * aSeed.x;
          vec3 light = vec3(uAmbient) * (0.35 + 0.65 * aSeed.z) * albedo;

          // Weapon flashlight: soft penumbra cone, inverse-square-ish falloff,
          // and a forward-scattering lobe (brightest when the lamp is beside
          // the lens, as it is with a weapon light).
          vec3 toL = wp - uFlashPos;
          float dl = max(length(toL), 1e-3);
          vec3 lDir = toL / dl;
          float cone = smoothstep(uCosOuter, uCosInner, dot(lDir, uFlashDir));
          float attF = uFlashRange / (uFlashRange + dl * dl);
          vec3 viewDir = normalize(uCamPos - wp);
          float forward = 0.5 + 0.5 * pow(clamp(dot(-lDir, viewDir), 0.0, 1.0), 1.6);
          light += uFlashColor * (uFlashOn * cone * attF * forward * 2.9 * albedo);

          // Aiming laser: tight red glints where a mote crosses the beam plus a
          // faint mist hugging the beam line.
          vec3 lp = wp - uLaserPos;
          float tl = clamp(dot(lp, uLaserDir), 0.04, uLaserLen);
          vec3 closest = uLaserPos + uLaserDir * tl;
          vec3 ld = wp - closest;
          float d2 = dot(ld, ld);
          float core = exp(-d2 / (2.0 * 0.09 * 0.09));
          float mist = exp(-d2 / (2.0 * 0.42 * 0.42));
          light += uLaserColor * (uLaserOn * (core + 0.22 * mist) * albedo);

          vColor = light;

          // --- Fades ---------------------------------------------------------
          // Never pop at the wrap volume boundary.
          float fx = 1.0 - smoothstep(0.40 * uBox.x, 0.5 * uBox.x, abs(rel.x));
          float fz = 1.0 - smoothstep(0.40 * uBox.z, 0.5 * uBox.z, abs(rel.z));
          float fy = smoothstep(0.0, 0.28, wy) * (1.0 - smoothstep(uBox.y - 0.28, uBox.y, wy));
          float boundary = fx * fz * fy;
          // Out-of-focus motes right against the lens are hidden; far motes
          // dim with distance like real suspended dust in still air.
          float nearFade = smoothstep(0.32, 1.05, dist);
          float farFade = exp(-dist * dist * 0.0032);
          vFade = boundary * nearFade * mix(0.22, 1.0, farFade);

          // --- Shape ---------------------------------------------------------
          vKind = aKind;
          // Fluff and fibres tumble slowly; fine dust only shimmers its roll.
          float spin = aKind > 1.5 ? 1.5 : (aKind > 0.5 ? 0.55 : 0.22);
          vAngle = ph1 + t * (0.12 + aSeed.z * 0.3) * spin;
          // Per-particle opacity: most motes are faint, a minority are bright.
          float r = fract(aSeed.y * 7.31 + aSeed.z * 3.17);
          float bright = 0.42 + 0.58 * r * r;
          vOpacity = aKind > 1.5 ? bright * 0.9 : (aKind > 0.5 ? bright * 0.3 : bright * 0.95);

          // --- Screen size ----------------------------------------------------
          // Slight defocus growth for motes right in front of the lens.
          float defocus = 1.0 + 1.4 * (1.0 - smoothstep(0.35, 1.6, dist));
          float px = aSize * defocus * uPointScale / max(dist, 0.25);
          gl_PointSize = clamp(px, 1.15, 26.0);
          if (-mv.z < 0.3) gl_PointSize = 0.0;
        }
      `,fragmentShader:`
        precision highp float;
        varying vec3 vColor;
        varying float vFade;
        varying float vKind;
        varying float vAngle;
        varying float vOpacity;

        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float c = cos(vAngle);
          float s = sin(vAngle);
          p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);

          float a;
          if (vKind > 1.5) {
            // Lint / fibre: soft elongated ellipse.
            p.x /= 2.3;
            float r2 = dot(p, p) * 4.0;
            a = pow(smoothstep(1.0, 0.02, r2), 1.5);
          } else if (vKind > 0.5) {
            // Out-of-focus bokeh: flat translucent disc with a faint rim.
            float r = length(p) * 2.0;
            float wob = 1.0 + 0.05 * sin(atan(p.y, p.x) * 3.0 + vAngle);
            float disc = smoothstep(1.0, 0.74, r * wob);
            float rim = 0.62 + 0.38 * smoothstep(0.25, 0.82, r);
            a = disc * rim;
          } else {
            // Fine dust speck: soft gaussian-like core.
            float r2 = dot(p, p) * 4.0;
            a = pow(smoothstep(1.0, 0.0, r2), 1.7);
          }

          a *= vOpacity * vFade;
          if (a <= 0.002) discard;
          gl_FragColor = vec4(vColor, a);
        }
      `}),this.points=new va(this.geometry,this.material),this.points.name="dust_field",this.points.frustumCulled=!1,this.points.renderOrder=5,this.points.matrixAutoUpdate=!1,t.add(this.points),this.setQuality("high")}setQuality(t){const e=Math.min(this.maxCount,Kh[t]);this.geometry.setDrawRange(0,e)}update(t,e,n,i,s){const a=this.material.uniforms;a.uTime.value=s,t.getWorldPosition(a.uCamPos.value),a.uWake.value.copy(i),a.uPointScale.value=t.projectionMatrix.elements[5]*e*.5,a.uFlashOn.value=n.flashOn?1:0,a.uFlashPos.value.copy(n.flashPos),a.uFlashDir.value.copy(n.flashDir),a.uFlashColor.value.copy(n.flashColor),a.uCosInner.value=n.cosInner,a.uCosOuter.value=n.cosOuter,a.uLaserOn.value=n.laserOn?1:0,a.uLaserPos.value.copy(n.laserStart),a.uLaserDir.value.copy(n.laserDir),a.uLaserLen.value=n.laserLen}dispose(){this.geometry.dispose(),this.material.dispose()}}const Di=.029,fa=.057,Kd=.022,yv=Di+fa+Kd,Sv=.72,Qh=[.12,-.34,.62,-.78,.92,-.55,.36,-.2];function ui(r){return r<0?0:r>1?1:r}function ia(r,t,e){return r+(t-r)*e}const So=new w(.1306,-.0373,-.1659),bo={x:-.0326,y:.2103,z:.679},wo=new w(0,-.0625,-.205),ae={duration:1.6,dipEnd:.11,dropEnd:.42,hideAt:.4,spawnAt:.72,raiseStart:.8,raiseEnd:1.6,dropY:-.58,dropZ:.03,dropPitch:.42,dropYaw:.08,dropRoll:-.3,dip:.035,overshoot:.04,slideReleaseAt:1.18,slideReleaseTime:.17,slideSettleTime:.04},sa=.36;function bv(r){if(r<=0)return 0;if(r<ae.dipEnd)return-.035*Math.sin(Math.PI/2*(r/ae.dipEnd));if(r<ae.dropEnd){const t=(r-ae.dipEnd)/(ae.dropEnd-ae.dipEnd);return-.035+(1+ae.dip)*t*t*t}if(r<ae.raiseStart)return 1;if(r<ae.raiseEnd){const t=(r-ae.raiseStart)/(ae.raiseEnd-ae.raiseStart),e=1-t,n=t*t*t*(1-t)*(1-t)/.03456;return e*e*e-ae.overshoot*n}return 0}class wv{weaponRoot=new Xt;gunPivot=new Xt;arms;magazineSize=17;reserveMax=68;ammo=17;reserve=68;flashlightOn=!0;laserOn=!0;isReloading=!1;reloadTime=0;reloadProgress=0;shotsFired=0;dryFires=0;lastShotStrength=1;onShotFired;onDryFire;camera;rig;physics;audio;ballistics;pistol;spotLight;fillLight;ejectAnchor=new de;laser;dust;renderHeightPx=800;dustFlashPos=new w;dustFlashDir=new w;dustLaserA=new w;dustLaserB=new w;dustLaserDir=new w;dustCamPrev=new w;dustWake=new w;dustWakeTarget=new w;dustCamInit=!1;dustLight={flashOn:!0,flashPos:new w,flashDir:new w(0,0,-1),flashColor:new Mt(1,1,1),cosInner:.996,cosOuter:.896,laserOn:!0,laserStart:new w,laserDir:new w(0,0,-1),laserLen:20};lensGlow;lensGlowMaterial;kickBack=new Me(0,290,24,1);kickPitch=new Me(0,220,21,1);kickYaw=new Me(0,190,19,1);kickRoll=new Me(0,210,20,1);triggerSpring=new Me(0,520,30,1);cooldown=0;fireBuffer=0;triggerHold=0;elapsed=0;slideBase=new w;slideCycleTimer=-1;slideLocked=!1;ejectedThisCycle=!1;reloadRounds=0;burstIndex=0;lastShotAt=-10;reloadHidden=!1;reloadSpawned=!1;reloadSlideReleased=!1;tmpV1=new w;tmpLaserDir=new w;tmpQuat=new ye;tmpPortPos=new w;tmpPortRight=new w;tmpPortForward=new w;constructor(t,e,n,i,s,a,o,c){this.camera=e,this.rig=n,this.physics=i,this.audio=s,this.ballistics=a,this.pistol=o,this.weaponRoot.name="weapon_root",this.weaponRoot.rotation.order="YXZ",e.add(this.weaponRoot),this.gunPivot.name="gun_pivot",this.gunPivot.rotation.order="YXZ",this.weaponRoot.add(this.gunPivot),this.arms=c,this.gunPivot.add(o.root),this.weaponRoot.add(this.arms.root),this.arms.setMount(new w,new ye),this.slideBase.copy(o.slide.position),this.ejectAnchor.position.set(-.15,1.188,.26),o.slide.add(this.ejectAnchor);const l=o.flashlightLens.position;this.spotLight=new Fd(15003647,58,30,.46,.82,2),this.spotLight.position.copy(l),this.spotLight.target.position.set(l.x,l.y,l.z+80),this.spotLight.castShadow=!0,this.spotLight.shadow.mapSize.set(1024,1024),this.spotLight.shadow.camera.near=.14,this.spotLight.shadow.camera.far=24,this.spotLight.shadow.bias=-45e-5,this.spotLight.shadow.normalBias=.022,this.spotLight.shadow.radius=2.2,this.spotLight.shadow.camera.updateProjectionMatrix(),o.root.add(this.spotLight),o.root.add(this.spotLight.target),this.fillLight=new xi(10335176,.05,2.6,2),this.fillLight.position.set(.1,.16,.1),e.add(this.fillLight);const h=bl(96);this.lensGlowMaterial=new Fi({map:h,color:new Mt(1.2,1.45,1.8),transparent:!0,opacity:.42,depthWrite:!1,blending:ln}),this.lensGlow=new _s(this.lensGlowMaterial),this.lensGlow.position.set(l.x,l.y,l.z+.06),this.lensGlow.scale.set(.06,.06,1),this.lensGlow.renderOrder=7,o.root.add(this.lensGlow),this.laser=new _v(t),this.dust=new Mv(t)}getAdsRequest(t,e,n){return this.isReloading||!t.isMouseDown(2)?0:1}getSpeedScale(t){return this.isReloading?.86:t?.64:1}get reloadFraction(){return this.isReloading?ui(this.reloadTime/ae.duration):0}get canReload(){return!this.isReloading&&this.ammo<this.magazineSize&&this.reserve>0}toggleLight(){this.flashlightOn=!this.flashlightOn,this.laserOn=this.flashlightOn,this.spotLight.visible=this.flashlightOn,this.lensGlow.visible=this.flashlightOn,this.laser.setEnabled(this.laserOn&&!this.isReloading),this.audio.flashlightClick()}update(t,e){const n=Math.min(Math.max(t,1e-4),.05);this.elapsed+=n,this.cooldown=Math.max(0,this.cooldown-n),this.triggerHold=Math.max(0,this.triggerHold-n),e.wasPressed("KeyF")&&this.toggleLight(),e.wasPressed("KeyR")&&this.tryStartReload(),this.isReloading&&(this.reloadTime+=n,this.reloadProgress=ui(this.reloadTime/ae.duration),this.processReloadEvents()),this.kickBack.step(n,0),this.kickPitch.step(n,0),this.kickYaw.step(n,0),this.kickRoll.step(n,0),this.updatePose(n),this.updateSlideAndTrigger(n),this.arms.pose(),this.camera.updateMatrixWorld(!0),e.wasPressed("Mouse0")?this.fireBuffer=.14:this.fireBuffer=Math.max(0,this.fireBuffer-n),this.fireBuffer>0&&this.cooldown<=0&&!this.isReloading&&(this.fireBuffer=0,this.ammo>0?this.shoot():(this.cooldown=.19,this.triggerHold=.07,this.dryFires+=1,this.audio.dryFire(),this.onDryFire?.())),this.updateLaser(),this.updateDust(n)}setRenderHeight(t){t>0&&(this.renderHeightPx=t)}updateDust(t){if(this.spotLight.getWorldPosition(this.dustFlashPos),this.spotLight.target.getWorldPosition(this.dustLaserA),this.dustFlashDir.copy(this.dustLaserA).sub(this.dustFlashPos).normalize(),this.camera.getWorldPosition(this.tmpV1),this.dustCamInit){const o=1/Math.max(t,.001);this.dustWakeTarget.copy(this.tmpV1).sub(this.dustCamPrev).multiplyScalar(-o*.055);const c=this.dustWakeTarget.length();c>.45&&this.dustWakeTarget.multiplyScalar(.45/c)}else this.dustWakeTarget.set(0,0,0),this.dustCamInit=!0;this.dustCamPrev.copy(this.tmpV1),this.dustWake.lerp(this.dustWakeTarget,1-Math.exp(-t*5));const e=this.laser.getBeam(this.dustLaserA,this.dustLaserB);this.dustLaserDir.copy(this.dustLaserB).sub(this.dustLaserA);const n=this.dustLaserDir.length();n>1e-4?this.dustLaserDir.multiplyScalar(1/n):this.dustLaserDir.set(0,0,-1);const i=this.spotLight.angle,s=this.spotLight.penumbra,a=this.dustLight;a.flashOn=this.flashlightOn&&this.spotLight.visible,a.flashPos.copy(this.dustFlashPos),a.flashDir.copy(this.dustFlashDir),a.flashColor.copy(this.spotLight.color),a.cosOuter=Math.cos(i),a.cosInner=Math.cos(i*(1-s)),a.laserOn=e,e&&(a.laserStart.copy(this.dustLaserA),a.laserDir.copy(this.dustLaserDir),a.laserLen=n),this.dust.update(this.camera,this.renderHeightPx,a,this.dustWake,this.elapsed)}shoot(){const t=this.camera.getWorldPosition(new w),e=this.camera.getWorldDirection(new w),n=this.pistol.muzzle.getWorldPosition(new w);this.ammo-=1,this.cooldown=.112,this.triggerHold=.075,this.shotsFired+=1,this.lastShotStrength=1+Math.random()*.25,this.slideLocked=this.ammo===0,this.slideCycleTimer=0,this.ejectedThisCycle=!1;const i=ui(this.rig.adsBlend),s=1-.26*i,a=()=>Math.random()*2-1;this.elapsed-this.lastShotAt>.28&&(this.burstIndex=0),this.lastShotAt=this.elapsed;const o=Qh[this.burstIndex%Qh.length];this.burstIndex+=1;const c=(o*.2+a()*.16)*s,l=(o*.34+a()*.4)*s;this.kickBack.impulse(.72*s),this.kickPitch.impulse((.7+Math.random()*.16)*s),this.kickYaw.impulse(c),this.kickRoll.impulse(a()*.46*s),this.rig.addRecoil(1.95+Math.random()*.34,l,a()*1*s),this.rig.addPositionJolt(a()*.055,.032+Math.random()*.018);const h=ui(this.physics.groundSpeed/this.physics.walkSpeed),d=ia(.0011,35e-5,i)+95e-5*h*(1-.45*i);this.ballistics.fire(t,e,n,d),this.audio.shot(),this.onShotFired?.()}ejectCasing(){this.camera.updateMatrixWorld(!0),this.ejectAnchor.getWorldPosition(this.tmpPortPos),this.tmpPortRight.setFromMatrixColumn(this.camera.matrixWorld,0).normalize(),this.camera.getWorldDirection(this.tmpPortForward),this.ballistics.ejectCasing(this.tmpPortPos,this.tmpPortRight,this.tmpPortForward,.92+Math.random()*.2)}refillReserve(){this.reserve=this.reserveMax}tryStartReload(){this.canReload&&(this.isReloading=!0,this.reloadTime=0,this.reloadProgress=0,this.reloadRounds=Math.min(this.magazineSize,this.reserve),this.reloadHidden=!1,this.reloadSpawned=!1,this.reloadSlideReleased=!1,this.fireBuffer=0,this.triggerHold=0)}processReloadEvents(){const t=this.reloadTime;!this.reloadHidden&&t>=ae.hideAt&&(this.reloadHidden=!0,this.ammo=0,this.pistol.root.visible=!1,this.audio.magRelease()),!this.reloadSpawned&&t>=ae.spawnAt&&(this.reloadSpawned=!0,this.ammo=this.reloadRounds,this.reserve=Math.max(0,this.reserve-this.reloadRounds),this.slideLocked=!1,this.slideCycleTimer=-1,this.ejectedThisCycle=!1,this.pistol.slide.position.z=this.slideBase.z-sa,this.pistol.magazine.visible=!0,this.pistol.root.visible=!0,this.audio.magInsert()),this.reloadSpawned&&!this.reloadSlideReleased&&t>=ae.slideReleaseAt&&(this.reloadSlideReleased=!0,this.audio.slideForward()),t>=ae.duration&&(this.isReloading=!1,this.reloadProgress=0,this.reloadTime=ae.duration,this.pistol.root.visible=!0,this.pistol.magazine.visible=!0)}updatePose(t){const e=this.rig.getWeaponLag(),n=ui(this.rig.adsBlend)*(1-ui(this.rig.sprintBlend)),i=ui(this.rig.sprintBlend),s=this.rig.bobBlendValue*this.rig.bobScale*(1-.72*n)*(1+.38*i),a=this.physics.bobPhase,o=Math.sin(a)*.006*s+Math.sin(this.elapsed*.7)*9e-4,c=Math.sin(a*2)*.0065*s+Math.sin(this.elapsed*1.32)*.0014,l=1-n,h=this.isReloading?bv(this.reloadTime):0,d=ia(So.x,wo.x,n)+o+.03*i+.015*h,u=ia(So.y,wo.y,n)+c-.088*i+ae.dropY*h,f=ia(So.z,wo.z,n)+this.kickBack.value+.036*i+ae.dropZ*h,m=1-.42*n,x=bo.x*l+i*-.36+e.pitch*m+this.kickPitch.value*(1-.15*n)+ae.dropPitch*h,g=bo.y*l+i*.2+e.yaw*m+this.kickYaw.value+ae.dropYaw*h,p=bo.z*l+i*.25+e.roll*m+this.kickRoll.value+ae.dropRoll*h;this.weaponRoot.position.set(d,u,f),this.weaponRoot.rotation.set(x,g,p)}updateSlideAndTrigger(t){if(this.triggerSpring.step(t,this.triggerHold>0&&!this.isReloading?1:0),this.pistol.triggerPivot.rotation.x=this.triggerSpring.value*.38,this.isReloading){this.slideCycleTimer=-1;const e=this.reloadTime;let n;if(!this.reloadSpawned)n=this.slideLocked?1:0;else if(e<ae.slideReleaseAt)n=1;else{const i=(e-ae.slideReleaseAt)/ae.slideReleaseTime;if(i<1)n=1-Math.pow(i,1.7);else{const s=ui((e-ae.slideReleaseAt-ae.slideReleaseTime)/ae.slideSettleTime);n=s<1?.035*Math.sin(Math.PI*s)*(1-s):0}}this.pistol.slide.position.z=this.slideBase.z-n*sa;return}if(this.slideCycleTimer>=0){this.slideCycleTimer+=t;const e=this.slideCycleTimer;let n;if(e<Di){const i=e/Di;n=1-(1-i)*(1-i)*(1-i)}else if(this.slideLocked)n=1,e>Di+.075&&(this.slideCycleTimer=-1);else if(e<Di+fa){const i=(e-Di)/fa;n=1-i*i}else if(e<yv){const i=(e-Di-fa)/Kd;n=.045*Math.sin(Math.PI*i)*(1-i)}else n=0,this.slideCycleTimer=-1;!this.ejectedThisCycle&&n>=Sv&&(this.ejectedThisCycle=!0,this.ejectCasing()),this.pistol.slide.position.z=this.slideBase.z-n*sa}else this.pistol.slide.position.z=this.slideBase.z-(this.slideLocked?sa:0)}updateLaser(){const t=this.laserOn&&!this.isReloading;if(this.laser.setEnabled(t),!t)return;const e=this.pistol.laserEmitter.getWorldPosition(this.tmpV1);this.pistol.laserEmitter.getWorldQuaternion(this.tmpQuat),this.tmpLaserDir.set(0,0,1).applyQuaternion(this.tmpQuat).normalize();const n=this.ballistics.probe(e,this.tmpLaserDir,60);if(this.laser.update({camera:this.camera,elapsed:this.elapsed},e,this.tmpLaserDir,n),this.flashlightOn){const i=.92+.05*Math.sin(this.elapsed*23)+.03*Math.sin(this.elapsed*47.3+1.1);this.lensGlowMaterial.opacity=.42*i;const s=.06+.005*Math.sin(this.elapsed*31);this.lensGlow.scale.set(s,s,1)}}getAimDirection(t){return this.camera.getWorldDirection(t)}syncLightVisuals(){this.spotLight.visible=this.flashlightOn,this.lensGlow.visible=this.flashlightOn,this.laser.setEnabled(this.laserOn&&!this.isReloading)}setQuality(t){const e=t!=="potato",n=t==="high"?1024:512;this.spotLight.castShadow!==e&&(this.spotLight.castShadow=e),e&&this.spotLight.shadow.mapSize.x!==n&&(this.spotLight.shadow.mapSize.set(n,n),this.spotLight.shadow.map?.dispose(),this.spotLight.shadow.map=null),this.spotLight.shadow.camera.far!==(t==="high"?24:17)&&(this.spotLight.shadow.camera.far=t==="high"?24:17,this.spotLight.shadow.camera.updateProjectionMatrix()),this.fillLight.visible=t!=="potato",this.laser.setQuality(t),this.dust.setQuality(t)}}const ra=3.48,Ev=[{kind:"gong",x:0,centerY:2.26,z:2.1,yaw:0,paint:"white",size:.25},{kind:"popper",x:3.2,centerY:.76,z:5.2,yaw:.15,paint:"yellow",size:.34},{kind:"torso",x:-11.4,centerY:1.4,z:8.7,yaw:Math.PI/2,paint:"white",size:.48},{kind:"gong",x:-8.4,centerY:1.95,z:5.3,yaw:.72,paint:"yellow",size:.23},{kind:"torso",x:12.3,centerY:1.38,z:5.2,yaw:-Math.PI/2,paint:"white",size:.48},{kind:"popper",x:8.6,centerY:.78,z:9.3,yaw:-2.25,paint:"yellow",size:.34},{kind:"gong",x:-8.6,centerY:2.12,z:-.2,yaw:1.1,paint:"white",size:.24},{kind:"torso",x:-12.3,centerY:1.36,z:1,yaw:Math.PI/2,paint:"white",size:.48},{kind:"popper",x:-5.2,centerY:.74,z:2.35,yaw:2.45,paint:"yellow",size:.34},{kind:"torso",x:3.68,centerY:1.35,z:.6,yaw:-Math.PI/2,paint:"white",size:.46},{kind:"popper",x:-2.3,centerY:.74,z:-2.55,yaw:.65,paint:"yellow",size:.34},{kind:"gong",x:8.9,centerY:2.02,z:.35,yaw:0,paint:"white",size:.24},{kind:"torso",x:12.3,centerY:1.36,z:-1,yaw:-Math.PI/2,paint:"yellow",size:.48},{kind:"popper",x:6.1,centerY:.74,z:2.3,yaw:1.15,paint:"white",size:.34},{kind:"gong",x:-7.2,centerY:1.92,z:-8.2,yaw:.08,paint:"white",size:.25},{kind:"torso",x:-12.25,centerY:1.36,z:-6,yaw:Math.PI/2,paint:"yellow",size:.46},{kind:"popper",x:.9,centerY:.75,z:-8.8,yaw:0,paint:"yellow",size:.34},{kind:"torso",x:-2.6,centerY:1.35,z:-5.2,yaw:Math.PI/2,paint:"white",size:.44},{kind:"gong",x:8.8,centerY:2,z:-7,yaw:.1,paint:"yellow",size:.23},{kind:"torso",x:12.25,centerY:1.35,z:-8.6,yaw:-Math.PI/2,paint:"white",size:.48},{kind:"popper",x:-8.8,centerY:.76,z:-16.2,yaw:.12,paint:"white",size:.34},{kind:"popper",x:8.9,centerY:.76,z:-15.8,yaw:-.15,paint:"yellow",size:.34},{kind:"popper",x:.3,centerY:.76,z:-18.4,yaw:.05,paint:"yellow",size:.34},{kind:"gong",x:-4.4,centerY:2.08,z:-19.6,yaw:.05,paint:"yellow",size:.25},{kind:"gong",x:4.5,centerY:1.95,z:-21.2,yaw:-.08,paint:"white",size:.23},{kind:"gong",x:0,centerY:2.05,z:-24.8,yaw:0,paint:"yellow",size:.21},{kind:"torso",x:-9.2,centerY:1.4,z:-21.6,yaw:.14,paint:"white",size:.46},{kind:"torso",x:9,centerY:1.38,z:-22.6,yaw:-.16,paint:"yellow",size:.46}];function Tv(){const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(18,18,18,0.86)",t.fillStyle="rgba(18,18,18,0.86)",t.lineWidth=5,t.beginPath(),t.arc(64,64,35,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(64,64,9,0,Math.PI*2),t.fill(),t.lineWidth=4;for(const[n,i,s,a]of[[64,12,64,36],[64,92,64,116],[12,64,36,64],[92,64,116,64]])t.beginPath(),t.moveTo(n,i),t.lineTo(s,a),t.stroke();t.font="bold 12px monospace",t.textAlign="center",t.fillText("STEEL",64,121);const e=new tn(r);return e.colorSpace=we,e.needsUpdate=!0,e}function Av(){const r=document.createElement("canvas");r.width=512,r.height=96;const t=r.getContext("2d");t.fillStyle="#0f1210",t.fillRect(0,0,512,96),t.strokeStyle="#d8a927",t.lineWidth=4,t.strokeRect(4,4,504,88),t.fillStyle="#e8d48c",t.font="bold 46px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("RANGE RESET",256,45),t.fillStyle="#b7c2b9",t.font="bold 18px monospace",t.fillText("PRESS  [ X ]  OR  SHOOT BUTTON",256,78);const e=new tn(r);return e.colorSpace=we,e.needsUpdate=!0,e}function Eo(r,t,e,n){const i=new w().subVectors(t,r),s=Math.max(.002,i.length()),a=new Q(new he(e,e,s,8),n);return a.position.copy(r).addScaledVector(i,.5),a.quaternion.setFromUnitVectors(new w(0,1,0),i.multiplyScalar(1/s)),a}class Rv{group=new Xt;resetSwitch=new Xt;resetSwitchPosition=new w(2.62,0,8.18);buttonWorldPosition=new w;targets=[];targetsById=new Map;leadMaterial;stencilMaterial;splashGeometry=new Re(1,1);stencilGeometry=new Re(1,1);buttonMesh;buttonMaterial;buttonRingMaterial;resetLight;resetMask=0;visibleMask=-1;buttonPress=new Me(0,380,24,1);resetPulse=0;labelTexture;hitCountTotal=0;constructor(t,e,n=8){this.group.name="steel_target_range",t.add(this.group),this.leadMaterial=new At({map:L_(128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,roughness:.72,metalness:.18,side:Ie,alphaTest:.008}),this.stencilMaterial=new At({map:Tv(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:.82,metalness:.1,side:Ie,alphaTest:.04}),this.labelTexture=Av(),Ev.forEach((i,s)=>{this.targets.push(this.buildTarget(s,i,e,n))}),this.buildResetSwitch(t,e),this.buttonMesh.getWorldPosition(this.buttonWorldPosition)}buildTarget(t,e,n,i){const s=`${e.kind.toUpperCase()}-${String(t+1).padStart(2,"0")}`,a=new Xt;a.name=`target_${s}`,a.position.set(e.x,0,e.z),a.rotation.y=e.yaw,this.group.add(a);const o=A_(e.paint,1,1,i),c=new At({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,normalScale:new ut(.7,.7),roughness:.92,metalness:.3,envMap:n,envMapIntensity:.35}),l=new At({color:3159096,roughness:.42,metalness:.86,envMap:n,envMapIntensity:.6}),h=new At({color:1842978,roughness:.55,metalness:.8,envMap:n,envMapIntensity:.5}),d=new At({color:1381911,roughness:.9,metalness:.02}),u=new At({color:12622370,roughness:.6,metalness:.3});let f,m,x,g,p,v=!1,y,_,E,A;const R=(M,S,C)=>{const D=new Q(this.stencilGeometry,this.stencilMaterial);D.scale.set(C,C,1),D.position.z=S,D.raycast=()=>{},M.add(D)};if(e.kind==="gong"){const M=e.size,S=.028,C=ra-e.centerY;a.position.set(e.x,ra,e.z),m=a,y=new Xt,y.name="gong_swing",a.add(y),_=new Me(0,30,1.65,1),E=new Me(0,26,1.55,1);const D=new Q(new Be(.3,.055,.3,2,.012),l);D.position.set(0,.045,0),a.add(D);const k=new Q(new on(.042,.014,10,20),l);k.position.set(0,0,0),a.add(k),f=new Xt,f.name="gong_plate",f.userData.targetId=t,f.position.set(0,-C,0),y.add(f);const H=new Q(new he(M,M,S,44),l);H.rotation.x=Math.PI/2,H.castShadow=!0,f.add(H);const z=new Q(new Ma(M*.985,44),c);z.position.z=S/2+8e-4,z.castShadow=!0,f.add(z);const G=new Q(new Ma(M*.985,44),c);G.position.z=-S/2-8e-4,G.rotation.y=Math.PI,f.add(G);const Y=new Q(new on(M,.009,8,44),l);Y.position.z=S/2+.001,f.add(Y);for(const st of[-1,1]){const et=new w(st*.035,-.02,0),bt=new w(st*M*.34,-C+M+.06,0),Z=Eo(et,bt,.0085,h);y.add(Z);for(let it=1;it<=9;it++){const pt=it/10,V=new Q(new on(.015,.0045,6,10),h);V.position.lerpVectors(et,bt,pt),V.rotation.y=it%2===0?Math.PI/2:0,V.rotation.x=.3,y.add(V)}}const O=Eo(new w(0,-C+M+.015,0),new w(0,-C+M+.13,0),.011,h);y.add(O);const tt=new Q(new Be(.09,.06,.05,2,.012),l);tt.position.set(0,-C+M+.035,0),f.add(tt),tt.position.set(0,M+.035,0),R(f,S/2+.0025,Math.min(.2,M*.9)),x=S/2,g=M,p=M,v=!0,a.position.y=ra,_.snap(0),E.snap(0)}else if(e.kind==="torso"){const M=e.size,S=M*1.38,C=.022;a.position.set(e.x,0,e.z),m=a;const D=new Q(new Be(M+.2,.045,.44,2,.015),l);D.position.y=.0225,a.add(D);for(const tt of[-1,1]){const st=new Q(new Be(.11,.055,.44,2,.012),u);st.position.set(tt*(M/2+.04),.03,0),a.add(st)}y=new Xt,y.name="torso_sway",y.position.y=.045,a.add(y),_=new Me(0,72,4.2,1),E=new Me(0,64,4.2,1);const k=e.centerY-y.position.y,H=k-S*.42,z=new Q(new Be(.065,H+.05,.065,2,.014),l);z.position.set(0,H/2,0),z.castShadow=!0,y.add(z);for(const tt of[-1,1]){const st=Eo(new w(tt*(M*.34),.02,0),new w(tt*.02,.34,0),.018,l);a.add(st)}f=new Xt,f.name="torso_plate",f.position.set(0,k,0),f.userData.targetId=t,y.add(f);const G=new Q(new Be(M,S,C,3,.035),l);G.castShadow=!0,f.add(G);const Y=new Q(new Re(M*.965,S*.965),c);Y.position.z=C/2+.001,Y.castShadow=!0,f.add(Y);const O=new Q(new Re(M*.965,S*.965),c);O.position.z=-C/2-.001,O.rotation.y=Math.PI,f.add(O);for(const tt of[-1,1])for(const st of[-1,1]){const et=new Q(new he(.012,.012,.012,10),l);et.rotation.x=Math.PI/2,et.position.set(tt*M*.41,st*S*.425,C/2+.006),f.add(et)}R(f,C/2+.0028,Math.min(.23,M*.48)),x=C/2,g=M/2,p=S/2,_.snap(0),E.snap(0)}else{const M=e.size,S=M*1.64,C=.022;a.position.set(e.x,0,e.z),m=a;const D=new Q(new Be(M+.16,.035,.42,2,.012),l);D.position.y=.0175,a.add(D);const k=new Q(new Oe(M+.18,.022,.03),u);k.position.set(0,.032,.205),a.add(k);const H=new Q(new Be(.3,.06,.07,2,.018),d);H.position.set(0,.065,-.19),a.add(H);const z=.115,G=new Q(new he(.022,.022,M*.76,16),l);G.rotation.z=Math.PI/2,G.position.set(0,z,0),a.add(G);for(const pt of[-1,1]){const V=new Q(new Be(.04,.13,.14,2,.012),l);V.position.set(pt*(M*.37),.08,0),V.castShadow=!0,a.add(V)}y=new Xt,y.name="popper_hinge",y.position.set(0,z,0),a.add(y),A=new Me(0,26,5.8,1);const Y=e.centerY-z,O=Math.max(.1,Y-S/2+.07),tt=new Q(new Be(.062,O,.032,2,.01),l);tt.position.set(0,O/2-.02,0),tt.castShadow=!0,y.add(tt);const st=new Q(new he(.045,.045,.06,16),l);st.rotation.z=Math.PI/2,st.position.set(0,0,0),y.add(st),f=new Xt,f.name="popper_plate",f.position.set(0,Y,0),f.userData.targetId=t,y.add(f);const et=new Q(new Be(M,S,C,3,.028),l);et.castShadow=!0,f.add(et);const bt=new Q(new Re(M*.955,S*.96),c);bt.position.z=C/2+.001,bt.castShadow=!0,f.add(bt);const Z=new Q(new Re(M*.955,S*.96),c);Z.position.z=-C/2-.001,Z.rotation.y=Math.PI,f.add(Z);const it=new Q(new Be(M*.62,.09,C+.006,2,.012),l);it.position.set(0,-S/2+.055,0),f.add(it),R(f,C/2+.0028,Math.min(.2,M*.58)),x=C/2,g=M/2,p=S/2,A.snap(0)}const L={id:t,label:s,spec:e,kind:e.kind,root:a,plateGroup:f,facingGroup:m,plateHalfThickness:x,halfWidth:g,halfHeight:p,isRound:v,swing:y,swingX:_,swingZ:E,popperSpring:A,knocked:!1,marks:[],hitCount:0,pitchScale:e.kind==="gong"?zt.clamp(.235/e.size,.82,1.2):1+t%5*.035-.06,zoneMask:mr(e.x,e.z)};return this.targetsById.set(t,L),L}buildResetSwitch(t,e){const n=this.resetSwitch;n.name="range_reset_switch",n.position.copy(this.resetSwitchPosition),n.rotation.y=-.55,this.group.add(n);const i=new At({color:2896943,roughness:.55,metalness:.6,envMap:e,envMapIntensity:.5}),s=new At({color:1119251,roughness:.5,metalness:.55,envMap:e,envMapIntensity:.4}),a=new At({color:12622370,roughness:.55,metalness:.35}),o=new Q(new Be(.58,.055,.42,2,.018),s);o.position.y=.0275,o.castShadow=!0,n.add(o);const c=new Q(new Be(.4,.92,.26,3,.03),i);c.position.y=.51,c.castShadow=!0,n.add(c);const l=new Q(new Oe(.405,.05,.265),a);l.position.y=.33,n.add(l);const h=new Q(new he(.028,.028,.92,10),s);h.position.set(-.235,.5,-.03),n.add(h);const d=new Xt;d.name="reset_console",d.position.set(0,1.06,.06),d.rotation.x=-.72,n.add(d);const u=new Q(new Be(.5,.37,.075,3,.022),i);u.castShadow=!0,d.add(u),this.buttonRingMaterial=new At({color:1714720,emissive:3342229,emissiveIntensity:1.6,roughness:.35,metalness:.4});const f=new Q(new on(.105,.019,12,36),this.buttonRingMaterial);f.position.set(0,-.015,.043),d.add(f);const m=new Q(new he(.125,.135,.025,32),s);m.rotation.x=Math.PI/2,m.position.set(0,-.015,.04),d.add(m),this.buttonMaterial=new At({color:998181,emissive:3800988,emissiveIntensity:2.2,roughness:.28,metalness:.2}),this.buttonMesh=new Q(new he(.083,.092,.058,32),this.buttonMaterial),this.buttonMesh.rotation.x=Math.PI/2,this.buttonMesh.position.set(0,-.015,.068),this.buttonMesh.userData.resetButton=!0,this.buttonMesh.castShadow=!0,d.add(this.buttonMesh);const x=new Q(new Re(.42,.079),new Je({map:this.labelTexture,toneMapped:!1}));x.position.set(0,.127,.039),d.add(x),x.raycast=()=>{},this.resetLight=new xi(4652962,.7,2.2,2),this.resetLight.position.set(0,1.12,.3),n.add(this.resetLight),t.updateMatrixWorld(!0),d.updateWorldMatrix(!0,!0),this.buttonMesh.getWorldPosition(this.buttonWorldPosition),this.resetMask=mr(this.resetSwitchPosition.x,this.resetSwitchPosition.z)}setVisibilityMask(t){if(t===this.visibleMask)return;this.visibleMask=t;for(const n of this.targets){const i=(n.zoneMask&t)!==0;n.root.visible!==i&&(n.root.visible=i)}const e=(this.resetMask&t)!==0;this.resetSwitch.visible!==e&&(this.resetSwitch.visible=e)}update(t,e){const n=Math.min(t,.05);for(const s of this.targets)s.kind==="gong"&&s.swing&&s.swingX&&s.swingZ?(s.swingX.step(n,0),s.swingZ.step(n,0),s.swing.rotation.x=zt.clamp(s.swingX.value,-1.15,1.15),s.swing.rotation.z=zt.clamp(s.swingZ.value,-1.15,1.15)):s.kind==="torso"&&s.swing&&s.swingX&&s.swingZ?(s.swingX.step(n,0),s.swingZ.step(n,0),s.swing.rotation.x=zt.clamp(s.swingX.value,-.3,.3),s.swing.rotation.z=zt.clamp(s.swingZ.value,-.3,.3)):s.kind==="popper"&&s.swing&&s.popperSpring&&(s.popperSpring.step(n),s.swing.rotation.x=zt.clamp(s.popperSpring.value,-1.36,.08));this.resetPulse=Math.max(0,this.resetPulse-n*1.5),this.buttonPress.step(n,0);const i=1.6+this.resetPulse*5.5+Math.sin(e*2.8)*.35;this.buttonMaterial.emissiveIntensity=1.8+i*.7,this.buttonRingMaterial.emissiveIntensity=1.2+this.resetPulse*4+Math.sin(e*2.8+.6)*.28,this.resetLight.intensity=.65+this.resetPulse*2.4+Math.sin(e*2.8)*.18,this.buttonMesh.position.z=.068-Math.min(.024,this.buttonPress.value*.014)}resolveTargetId(t){let e=t;for(;e;){const n=e.userData.targetId;if(typeof n=="number")return n;e=e.parent}return null}isResetObject(t){let e=t;for(;e;){if(e.userData.resetButton===!0)return!0;e=e.parent}return!1}getHitMeshes(){return[...this.targets.map(t=>t.plateGroup),this.buttonMesh]}setQuality(t){this.resetLight.visible=t!=="potato"}hit(t,e,n,i,s=1){const a=this.targetsById.get(t);if(!a)return null;this.hitCountTotal+=1,a.hitCount+=1;const o=a.plateGroup.worldToLocal(e.clone()),c=a.facingGroup.getWorldQuaternion(new ye).invert(),l=i.clone().applyQuaternion(c).normalize(),h=a.plateGroup.getWorldQuaternion(new ye).invert(),u=n.clone().applyQuaternion(h).normalize().z>=0?1:-1;let f=o.x,m=o.y;if(a.isRound){const _=Math.hypot(f,m),E=Math.max(.02,a.halfWidth-.035);if(_>E){const A=E/_;f*=A,m*=A}}else f=zt.clamp(f,-a.halfWidth+.025,a.halfWidth-.025),m=zt.clamp(m,-a.halfHeight+.03,a.halfHeight-.03);const x=new Q(this.splashGeometry,this.leadMaterial),g=(a.kind==="gong"?.12:.112)*(.9+Math.random()*.25);for(x.scale.set(g,g,1),x.position.set(f,m,u*(a.plateHalfThickness+.0052)),x.rotation.y=u>0?0:Math.PI,x.rotation.z=Math.random()*Math.PI*2,x.raycast=()=>{},x.renderOrder=2,a.plateGroup.add(x),a.marks.push(x);a.marks.length>7;){const _=a.marks.shift();_&&a.plateGroup.remove(_)}const p=(1+Math.min(.5,a.hitCount*.015))*zt.clamp(s,.6,1.35);let v=!1;return a.kind==="gong"&&a.swingX&&a.swingZ?(a.swingX.impulse(-l.z*(1.42/Math.sqrt(Math.max(.6,ra-a.spec.centerY)))*p),a.swingZ.impulse(l.x*.92*p)):a.kind==="torso"&&a.swingX&&a.swingZ?(a.swingX.impulse(l.z*1.22*p),a.swingZ.impulse(-l.x*.82*p)):a.kind==="popper"&&a.popperSpring&&(a.knocked?a.popperSpring.impulse(-.55):(a.knocked=!0,v=!0,a.popperSpring.configure(14.5,3.9,1),a.popperSpring.target=-1.33,a.popperSpring.impulse((-5.4-Math.min(2.2,Math.abs(l.z)*1.4))*zt.clamp(s,.85,1.12)))),{kind:a.kind,pitchScale:a.pitchScale*(1+(Math.random()-.5)*.025),knockedNow:v,label:a.label}}resetAll(){this.resetPulse=1,this.buttonPress.impulse(4.4),this.hitCountTotal=0;for(const t of this.targets){for(const e of t.marks)t.plateGroup.remove(e);if(t.marks.length=0,t.hitCount=0,t.kind==="popper"&&t.popperSpring){const e=t.knocked||Math.abs(t.popperSpring.value)>.08;t.knocked=!1,t.popperSpring.configure(27,5.2,1),t.popperSpring.target=0,e&&t.popperSpring.impulse(2.4)}else t.swingX&&t.swingZ&&(t.swingZ.impulse((Math.random()-.5)*.25),t.swingX.impulse((Math.random()-.5)*.18))}}isNearResetSwitch(t){const e=t.x-this.resetSwitchPosition.x,n=t.z-this.resetSwitchPosition.z;return e*e+n*n<2.15*2.15}getButtonWorldPosition(t){return this.buttonMesh.getWorldPosition(t)}get knockedCount(){return this.targets.reduce((t,e)=>t+(e.knocked?1:0),0)}get totalHits(){return this.hitCountTotal}get targetCount(){return this.targets.length}}const Cv=`
  <div id="hud" class="hud is-hidden" aria-hidden="true">
    <header class="hud-top">
      <div class="hud-brand">
        <span class="hud-brand-axon">AXON</span>
        <span class="hud-brand-model">BODY 3</span>
        <span class="hud-rec"><span class="hud-rec-dot"></span>REC</span>
      </div>
      <div class="hud-top-right">
        <div class="hud-time" id="hud-time">--:--:--</div>
        <div class="hud-date" id="hud-date">----</div>
        <div class="hud-meta"><span>CAM 01</span><span id="hud-fps">-- FPS</span></div>
      </div>
    </header>

    <div class="hud-feed" id="hud-feed" aria-live="polite"></div>
    <div class="hud-toast" id="hud-toast"></div>

    <div class="hud-reset" id="hud-reset">
      <kbd>X</kbd><span>Reset targets</span>
    </div>

    <footer class="hud-bottom">
      <div class="hud-bottom-left">
        <div class="hud-line" id="hud-light"><span>Light</span><b id="hud-light-state">ON</b></div>
        <div class="hud-line" id="hud-laser"><span>Laser</span><b id="hud-laser-state">ON</b></div>
        <div class="hud-line hud-line-stance" id="hud-stance">HIP</div>
        <button class="hud-quality" id="hud-quality" type="button" title="Render quality — click to cycle, P toggles potato mode">Quality: High</button>
      </div>

      <div class="hud-reload" id="hud-reload">
        <div class="hud-reload-head"><span>Reloading</span><span id="hud-reload-pct">0%</span></div>
        <div class="hud-reload-track"><div class="hud-reload-fill" id="hud-reload-fill"></div></div>
      </div>

      <div class="hud-bottom-right">
        <div class="hud-score">
          <div class="hud-score-block">
            <span class="hud-score-label">Hits</span>
            <span class="hud-score-value" id="hud-hits">0</span>
          </div>
          <div class="hud-score-block">
            <span class="hud-score-label">Poppers</span>
            <span class="hud-score-value" id="hud-knocked">0/0</span>
          </div>
        </div>
        <div class="hud-ammo" id="hud-ammo">
          <div class="hud-ammo-meta">
            <span>Magazine</span>
            <span class="hud-ammo-reserve">Spare <span id="hud-ammo-reserve">68</span></span>
          </div>
          <span class="hud-ammo-current" id="hud-ammo-current">100%</span>
        </div>
      </div>
    </footer>
  </div>

  <div id="overlay" class="overlay" data-mode="loading">
    <div class="overlay-card" role="dialog" aria-modal="true" aria-labelledby="overlay-title">
      <div class="overlay-brand">
        <span class="overlay-axon">AXON</span>
        <span class="overlay-body">BODY 3</span>
        <span class="overlay-tag">Body-worn camera</span>
      </div>
      <h1 class="overlay-title" id="overlay-title">Killhouse 03</h1>
      <p class="overlay-sub" id="overlay-sub">Live-fire training range</p>

      <div class="overlay-load" id="overlay-load">
        <div class="overlay-load-track"><div class="overlay-load-fill" id="overlay-load-fill"></div></div>
        <div class="overlay-load-row"><span id="overlay-load-msg">Starting</span><span id="overlay-load-pct">0%</span></div>
      </div>

      <div class="overlay-error" id="overlay-error"></div>

      <button class="overlay-begin" id="overlay-begin" type="button" disabled>Loading</button>

      <div class="overlay-keys">
        <div><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>Move</span></div>
        <div><kbd>Mouse</kbd><span>Look</span></div>
        <div><kbd>LMB</kbd><span>Fire</span></div>
        <div><kbd>RMB</kbd><span>Aim down sights</span></div>
        <div><kbd>R</kbd><span>Reload</span></div>
        <div><kbd>F</kbd><span>Weapon light / laser</span></div>
        <div><kbd>Q</kbd><kbd>E</kbd><span>Lean</span></div>
        <div><kbd>Shift</kbd><span>Sprint</span></div>
        <div><kbd>X</kbd><span>Reset targets at console</span></div>
        <div><kbd>\`</kbd><span>Settings menu (also H)</span></div>
        <div><kbd>P</kbd><span>Potato mode (low graphics)</span></div>
      </div>
      <div class="overlay-note" id="overlay-note">Headphones recommended. Click the viewport to capture the mouse. Esc pauses.</div>
    </div>
  </div>
`;class Pv{onBegin;onCycleQuality;hud;overlay;overlayTitle;overlaySub;overlayError;loadFill;loadMsg;loadPct;beginButton;note;timeEl;dateEl;fpsEl;feedEl;toastEl;resetEl;lightChip;lightState;laserChip;laserState;stanceEl;reloadEl;reloadFill;reloadPct;hitsEl;knockedEl;ammoEl;ammoCurrent;ammoReserve;qualityEl;feed=[];toastTimer=0;toastToken=0;lastSecond=-1;mode="loading";constructor(t){const e=document.createElement("div");e.id="hud-layer",e.innerHTML=Cv,t.appendChild(e),this.hud=this.el("hud"),this.overlay=this.el("overlay"),this.overlayTitle=this.el("overlay-title"),this.overlaySub=this.el("overlay-sub"),this.overlayError=this.el("overlay-error"),this.loadFill=this.el("overlay-load-fill"),this.loadMsg=this.el("overlay-load-msg"),this.loadPct=this.el("overlay-load-pct"),this.beginButton=this.el("overlay-begin"),this.note=this.el("overlay-note"),this.timeEl=this.el("hud-time"),this.dateEl=this.el("hud-date"),this.fpsEl=this.el("hud-fps"),this.feedEl=this.el("hud-feed"),this.toastEl=this.el("hud-toast"),this.resetEl=this.el("hud-reset"),this.lightChip=this.el("hud-light"),this.lightState=this.el("hud-light-state"),this.laserChip=this.el("hud-laser"),this.laserState=this.el("hud-laser-state"),this.stanceEl=this.el("hud-stance"),this.reloadEl=this.el("hud-reload"),this.reloadFill=this.el("hud-reload-fill"),this.reloadPct=this.el("hud-reload-pct"),this.hitsEl=this.el("hud-hits"),this.knockedEl=this.el("hud-knocked"),this.ammoEl=this.el("hud-ammo"),this.ammoCurrent=this.el("hud-ammo-current"),this.ammoReserve=this.el("hud-ammo-reserve"),this.qualityEl=this.el("hud-quality"),this.beginButton.addEventListener("click",()=>{this.beginButton.disabled||this.onBegin?.()}),this.qualityEl.addEventListener("mousedown",n=>{n.stopPropagation(),n.preventDefault()}),this.qualityEl.addEventListener("click",n=>{n.stopPropagation(),this.onCycleQuality?.()})}setQualityLabel(t){const e=t==="potato"?"Potato":t==="balanced"?"Balanced":"High";this.setText(this.qualityEl,`Quality: ${e}`),this.qualityEl.dataset.mode=t}get isPlayingVisible(){return this.mode==="hidden"}get overlayMode(){return this.mode}el(t){const e=document.getElementById(t);if(!e)throw new Error(`BodycamHUD: missing #${t}`);return e}setText(t,e){t.textContent!==e&&(t.textContent=e)}showOverlay(t){this.mode=t,this.overlay.dataset.mode=t,this.overlay.classList.remove("is-hidden"),this.hud.classList.add("is-hidden")}showLoading(t,e="INITIALIZING"){this.showOverlay("loading"),this.setProgress(t,e)}setProgress(t,e){const n=Math.min(1,Math.max(0,t)),i=`${Math.round(n*100)}%`;this.loadFill.style.width=i,this.setText(this.loadPct,i),e&&this.setText(this.loadMsg,e)}showReady(t="Start recording",e="Live-fire training range"){this.showOverlay("ready"),this.overlayTitle.textContent="Killhouse 03",this.setText(this.overlaySub,e),this.setProgress(1,"Range ready"),this.overlayError.textContent="",this.beginButton.disabled=!1,this.beginButton.textContent=t,this.setText(this.note,"Headphones recommended. Click the viewport to capture the mouse. Esc pauses.")}showPaused(t="Pointer released. Session is frozen.",e="Resume recording"){this.showOverlay("paused"),this.overlayTitle.textContent="Recording paused",this.setText(this.overlaySub,t),this.overlayError.textContent="",this.beginButton.disabled=!1,this.beginButton.textContent=e,this.setText(this.note,"Press ` (or H) for the settings panel while paused.")}showError(t){this.showOverlay("error"),this.overlayTitle.textContent="Camera unavailable",this.setText(this.overlaySub,"The body-worn camera could not start."),this.overlayError.textContent=t,this.beginButton.disabled=!0,this.beginButton.textContent="Unavailable"}hideOverlay(){this.mode="hidden",this.overlay.dataset.mode="hidden",this.overlay.classList.add("is-hidden"),this.hud.classList.remove("is-hidden")}pushHit(t,e,n){const i=performance.now(),s=document.createElement("div");s.className=`hud-hit${n?" is-down":""}`;const a=document.createElement("span");a.className="hud-hit-label",a.textContent=t;const o=document.createElement("span");for(o.className="hud-hit-tag",o.textContent=n?"DOWN":"HIT",s.append(a,o),this.feedEl.appendChild(s),this.feed.push({el:s,removeAt:i+2600});this.feed.length>5;)this.feed.shift()?.el.remove()}flashToast(t,e="info"){this.toastToken+=1;const n=this.toastToken;window.clearTimeout(this.toastTimer),this.toastEl.textContent=t,this.toastEl.dataset.tone=e,this.toastEl.classList.add("is-on"),this.toastTimer=window.setTimeout(()=>{n===this.toastToken&&this.toastEl.classList.remove("is-on")},1700)}clearFeed(){for(const t of this.feed)t.el.remove();this.feed.length=0}update(t,e){const n=new Date(Date.now()),i=n.getSeconds();if(i!==this.lastSecond){this.lastSecond=i;const l=String(n.getHours()).padStart(2,"0"),h=String(n.getMinutes()).padStart(2,"0"),d=String(i).padStart(2,"0");this.setText(this.timeEl,`${l}:${h}:${d}`),this.setText(this.dateEl,`${n.getFullYear()}.${String(n.getMonth()+1).padStart(2,"0")}.${String(n.getDate()).padStart(2,"0")}`)}this.setText(this.fpsEl,`${Math.round(t.fps)} FPS`);const s=Math.max(1,t.magazineSize),a=Math.max(0,Math.min(100,Math.round(t.ammo/s*4)*25));this.setText(this.ammoCurrent,`${a}%`),this.setText(this.ammoReserve,String(t.reserve));const o=a===0&&!t.isReloading;this.ammoEl.classList.toggle("is-low",a>0&&a<=25&&!t.isReloading),this.ammoEl.classList.toggle("is-empty",o),this.ammoEl.classList.toggle("is-loading",t.isReloading),this.lightChip.classList.toggle("is-on",t.flashlightOn),this.laserChip.classList.toggle("is-on",t.laserOn),this.setText(this.lightState,t.flashlightOn?"ON":"OFF"),this.setText(this.laserState,t.laserOn?"ON":"OFF"),this.setText(this.stanceEl,t.stance),this.stanceEl.dataset.stance=t.stance;const c=t.isReloading;if(this.reloadEl.classList.toggle("is-active",c),c){const l=`${Math.round(Math.max(0,Math.min(1,t.reloadProgress))*100)}%`;this.reloadFill.style.width=l,this.setText(this.reloadPct,l)}this.setText(this.hitsEl,String(t.hits)),this.setText(this.knockedEl,`${t.knocked}/${t.popperTotal}`),this.knockedEl.classList.toggle("is-alert",t.popperTotal>0&&t.knocked>=t.popperTotal),this.resetEl.classList.toggle("is-visible",t.nearReset&&!c);for(let l=this.feed.length-1;l>=0;l--){const h=this.feed[l];e>=h.removeAt&&(h.el.remove(),this.feed.splice(l,1))}}}const jd={fisheye:.72,deadzone:4.5,stiffness:150,exposure:0,grain:.55,chromatic:.5,vignette:.62,motionBlur:.75,bloom:.55,bob:1,fov:96,autoExposure:!0},Pi=r=>`${Math.round(r*100)}%`,Lv=r=>`${r>=0?"+":"−"}${Math.abs(r).toFixed(2)} EV`,Jh=[{key:"fisheye",label:"FISHEYE LENS",min:0,max:1,step:.01,format:Pi},{key:"deadzone",label:"AIM DEADZONE",min:0,max:12,step:.1,format:r=>`${r.toFixed(1)}°`},{key:"stiffness",label:"SPRING STIFFNESS",min:40,max:360,step:1,format:r=>r.toFixed(0)},{key:"exposure",label:"EXPOSURE BIAS",min:-2,max:2,step:.05,format:Lv},{key:"grain",label:"SENSOR GRAIN",min:0,max:1.5,step:.01,format:Pi},{key:"chromatic",label:"CHROMATIC ABERRATION",min:0,max:1,step:.01,format:Pi},{key:"vignette",label:"VIGNETTE",min:0,max:1,step:.01,format:Pi},{key:"motionBlur",label:"MOTION BLUR",min:0,max:1.5,step:.01,format:Pi},{key:"bloom",label:"HIGHLIGHT BLOOM",min:0,max:1.5,step:.01,format:Pi},{key:"bob",label:"HEAD BOB SCALE",min:0,max:2,step:.01,format:Pi},{key:"fov",label:"BASE FOV",min:78,max:112,step:1,format:r=>`${r.toFixed(0)}°`}];class Iv{onChange;onOpen;onClose;onQuality;root;settings;valueEls=new Map;inputEls=new Map;qualityBtns=new Map;autoInput;fpsEl;evEl;modeEl;openState=!1;constructor(t,e,n){this.settings=e,this.onChange=n;const i=document.createElement("aside");i.id="debug-panel",i.className="debug-panel",i.setAttribute("aria-hidden","true"),i.innerHTML=`
      <header class="debug-head">
        <div>
          <span class="debug-kicker">AXON BODY 3 · FIELD SERVICE</span>
          <h2>SETTINGS <span>[\`]</span></h2>
        </div>
        <button class="debug-close" type="button" aria-label="Close settings menu">×</button>
      </header>
      <div class="debug-stats">
        <span id="debug-fps">-- FPS</span>
        <span id="debug-ev">AE -- EV</span>
        <span id="debug-mode">RUNNING</span>
      </div>
      <div class="debug-quality">
        <span class="debug-quality-label">Render quality <em>P toggles potato mode</em></span>
        <div class="debug-quality-opts" role="group" aria-label="Render quality">
          <button type="button" data-quality="high">High</button>
          <button type="button" data-quality="balanced">Balanced</button>
          <button type="button" data-quality="potato">Potato</button>
        </div>
      </div>
      <div class="debug-rows"></div>
      <footer class="debug-foot">
        <button class="debug-reset" type="button">RESTORE DEFAULTS</button>
        <span>\` / H · CLOSE</span>
      </footer>
    `,t.appendChild(i),this.root=i;const s=i.querySelector(".debug-rows");if(!s)throw new Error("DebugPanel: missing rows container");for(const d of Jh){const u=document.createElement("label");u.className="debug-row";const f=document.createElement("span");f.className="debug-row-head";const m=document.createElement("span");m.textContent=d.label;const x=document.createElement("output");x.className="debug-row-value",f.append(m,x);const g=document.createElement("input");g.type="range",g.min=String(d.min),g.max=String(d.max),g.step=String(d.step),g.value=String(this.settings[d.key]),g.dataset.key=d.key,g.addEventListener("input",()=>{const p=Number(g.value);this.settings[d.key]=p,x.textContent=d.format(p),this.emit()}),u.append(f,g),s.appendChild(u),this.valueEls.set(d.key,x),this.inputEls.set(d.key,g)}const a=document.createElement("label");a.className="debug-row debug-toggle";const o=document.createElement("span");o.textContent="AUTO EXPOSURE";const c=document.createElement("input");c.type="checkbox",c.checked=this.settings.autoExposure,c.addEventListener("change",()=>{this.settings.autoExposure=c.checked,this.emit()}),a.append(o,c),s.appendChild(a),this.autoInput=c,this.fpsEl=i.querySelector("#debug-fps")??i.appendChild(document.createElement("span")),this.evEl=i.querySelector("#debug-ev")??i.appendChild(document.createElement("span")),this.modeEl=i.querySelector("#debug-mode")??i.appendChild(document.createElement("span")),i.querySelector(".debug-close")?.addEventListener("click",()=>this.close()),i.querySelector(".debug-reset")?.addEventListener("click",()=>this.restoreDefaults()),i.querySelectorAll(".debug-quality-opts button").forEach(d=>{const u=d.dataset.quality;u&&(this.qualityBtns.set(u,d),d.addEventListener("click",()=>this.onQuality?.(u)))}),this.syncControls()}setQuality(t){for(const[e,n]of this.qualityBtns){const i=e===t;n.classList.toggle("is-active",i),n.setAttribute("aria-pressed",i?"true":"false")}}get isOpen(){return this.openState}emit(){this.onChange?.({...this.settings})}syncControls(){for(const t of Jh){const e=this.inputEls.get(t.key),n=this.valueEls.get(t.key);e&&(e.value=String(this.settings[t.key])),n&&(n.textContent=t.format(this.settings[t.key]))}this.autoInput.checked=this.settings.autoExposure}restoreDefaults(){Object.assign(this.settings,jd),this.syncControls(),this.emit()}open(){this.openState||(this.openState=!0,this.root.classList.add("is-open"),this.root.setAttribute("aria-hidden","false"),this.syncControls(),this.onOpen?.())}close(){this.openState&&(this.openState=!1,this.root.classList.remove("is-open"),this.root.setAttribute("aria-hidden","true"),this.onClose?.())}toggle(){this.openState?this.close():this.open()}setReadout(t,e,n){if(!this.openState)return;const i=`${Math.round(t)} FPS`;this.fpsEl.textContent!==i&&(this.fpsEl.textContent=i);const s=`AE ${e>=0?"+":"−"}${Math.abs(e).toFixed(2)} EV`;this.evEl.textContent!==s&&(this.evEl.textContent=s),this.modeEl.textContent!==n&&(this.modeEl.textContent=n),this.root.dataset.mode=n}}const Zd="killhouse.quality",To=["high","balanced","potato"],Dv={high:"High",balanced:"Balanced",potato:"Potato"};function Uv(){try{const r=window.localStorage.getItem(Zd);if(r==="high"||r==="balanced"||r==="potato")return r}catch{}return"high"}function Nv(r){try{window.localStorage.setItem(Zd,r)}catch{}}const td={x:0,y:0,amount:0};function Fv(r){const t=window.devicePixelRatio||1;return r==="potato"?Math.min(t,1)*.55:r==="balanced"?Math.min(t,1)*.85:Math.min(t,1.25)}function tr(){return new Promise(r=>{window.requestAnimationFrame(()=>r())})}async function Bv(){const r=document.querySelector("#app");if(!r)throw new Error("KILLHOUSE: #app container is missing");const e=new URLSearchParams(window.location.search).get("autostart")==="1",n=document.createElement("canvas");n.id="viewport",n.tabIndex=0,n.setAttribute("role","application"),n.setAttribute("aria-label","Killhouse first-person viewport"),r.appendChild(n);const i=new Pv(r);i.showLoading(.01,"Starting renderer");let s=Uv(),a=s==="balanced"?"balanced":"high",o=!1,c=1;const l={warm:0,time:0,frames:0,goodWindows:0},h={warm:0,time:0,frames:0};function d(){return Fv(s)*c}function u(){return s==="potato"?.55:.6}const f={...jd},m=new bx,x=new rx(n);e&&x.setUnlockedInput(!0),n.addEventListener("mousedown",()=>{x.isLocked||x.requestPointerLock()});let g=null,p=!1,v=0,y=!1;const _=new Iv(r,f,Z=>{A(Z)});_.onOpen=()=>{g&&p&&!e&&x.exitPointerLock()};let E;try{E=new ix({canvas:n,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(Z){const it=Z instanceof Error?Z.message:String(Z);i.showError(`WebGL2 could not be initialised in this browser.
${it}`);return}E.setPixelRatio(d()),E.setSize(window.innerWidth,window.innerHeight,!1),E.shadowMap.enabled=!0,E.shadowMap.type=nd,E.toneMapping=Bn,E.outputColorSpace=we,E.setClearColor(263687,1);function A(Z){if(!g)return;g.rig.setDeadzoneDegrees(Z.deadzone),g.rig.setSpringStiffness(Z.stiffness),g.rig.setBobScale(Z.bob),g.rig.setBaseFov(Z.fov);const it=s==="balanced";g.post.setParams({fisheye:Z.fisheye,chromatic:it?Z.chromatic*.6:Z.chromatic,vignette:Z.vignette,grain:it?Z.grain*.7:Z.grain,bloom:it?0:Z.bloom,motionBlur:it?0:Z.motionBlur,exposureBias:Z.exposure,autoExposure:Z.autoExposure})}function R(){const Z=window.innerWidth,it=window.innerHeight,pt=d();E.setPixelRatio(pt),E.setSize(Z,it,!1),g&&(g.camera.aspect=Z/it,g.camera.updateProjectionMatrix(),g.post.setSize(Z,it,pt),g.weapon.setRenderHeight(E.domElement.height))}function L(){R(),l.warm=0,l.time=0,l.frames=0,l.goodWindows=0}function M(Z){return Z==="potato"?"Potato mode on — 0.55x resolution, no shadows, no post FX (P to undo)":Z==="balanced"?"Balanced mode — 0.85x resolution, no MSAA, bloom and motion blur off":"High quality — full bodycam post FX and shadows"}function S(Z,it,pt=!0){if(s=Z,Z!=="potato"&&(a=Z),c=1,h.warm=0,h.time=0,h.frames=0,l.warm=0,l.time=0,l.frames=0,l.goodWindows=0,!g)return;const V=g;E.shadowMap.enabled=Z!=="potato",V.weapon.setQuality(Z),V.ballistics.setQuality(Z),V.map.setQuality(Z),V.targets.setQuality(Z),V.post.setQuality(Z),A(V.settings),R(),V.hud.setQualityLabel(Z),V.debugPanel.setQuality(Z),pt&&Nv(Z),it&&V.hud.flashToast(M(Z),"info")}function C(Z){o=!0,S(Z,!0)}i.onCycleQuality=()=>{if(!g)return;const Z=To[(To.indexOf(s)+1)%To.length];C(Z)},_.onQuality=Z=>{g&&(o=!0,S(Z,!0))};function D(){_.isOpen?_.close():_.open()}i.onBegin=()=>{if(m.unlock(),!!g){if(e){p=!0,i.hideOverlay();return}if(x.isLocked){p=!0,i.hideOverlay();return}x.requestPointerLock(),window.clearTimeout(v),v=window.setTimeout(()=>{x.isLocked||p||(k(),y||(y=!0,i.flashToast("Free-mouse mode: park the cursor on an edge to keep turning","info")))},650)}},x.onLockChange=Z=>{if(g)if(Z){if(y=!1,e){x.consumeMouseDelta();return}window.clearTimeout(v),p=!0,_.isOpen&&_.close(),i.hideOverlay(),x.consumeMouseDelta()}else!e&&p&&!x.hasUnlockedInput&&(p=!1,i.showPaused())},x.onLockError=()=>{!g||x.isLocked||(e||k(),y||(y=!0,i.flashToast("Free-mouse mode: park the cursor on an edge to keep turning","info")))};function k(){!g||p||(x.setUnlockedInput(!0),p=!0,_.isOpen&&_.close(),i.hideOverlay())}window.addEventListener("resize",()=>{R(),h.warm=0,h.time=0,h.frames=0,l.warm=0,l.time=0,l.frames=0,l.goodWindows=0}),document.addEventListener("visibilitychange",()=>{document.hidden&&p&&!e&&x.exitPointerLock()});function H(Z){Z.targets.resetAll(),Z.audio.resetClunk(),Z.audio.resetBeep(),Z.audio.resetMechanism(),Z.rig.addPositionJolt(.02,.012),Z.hud.clearFeed(),Z.hud.flashToast("Targets reset","info")}try{i.setProgress(.03,"Loading pistol");const Z=await o_(E,dt=>{i.setProgress(.03+Math.min(1,Math.max(0,dt))*.42,"Loading pistol")});i.setProgress(.46,"Loading arms");const it=await jl.load(Z.environment);await tr();const pt=window.innerWidth,V=window.innerHeight,q=new wd,ot=new qe(96,pt/V,.025,70);q.add(ot);const St=new ox(ot),ht=new ax,Ft=new yx(E,q,ot);Ft.setSize(pt,V,d());const Gt=E.capabilities.getMaxAnisotropy();i.setProgress(.78,"Building range"),await tr();const I=new H_(q,ht,Z.environment,Gt);ht.setSpawn(I.spawn.x,I.spawn.z),i.setProgress(.84,"Setting targets"),await tr();const Zt=new Rv(q,Z.environment,Gt);ht.addBox(Zt.resetSwitchPosition.x-.36,Zt.resetSwitchPosition.x+.36,0,1.5,Zt.resetSwitchPosition.z-.36,Zt.resetSwitchPosition.z+.36);const Bt=Zt.targets.reduce((dt,Rt)=>dt+(Rt.kind==="popper"?1:0),0);i.setProgress(.88,"Preparing ballistics"),await tr();const Pt=new mv({scene:q,camera:ot,audio:m,targets:Zt,physics:ht,solids:I.solids,environment:Z.environment,onTargetHit:dt=>{i.pushHit(dt.label,dt.kind,dt.knockedNow)},onReset:()=>{i.clearFeed(),i.flashToast("Targets reset","info")}}),xt=new wv(q,ot,St,ht,m,Pt,Z,it);xt.onShotFired=()=>{Ft.kickExposure(.32+xt.lastShotStrength*.14)},xt.onDryFire=()=>{i.flashToast("Slide locked — press R to reload","warn")},xt.syncLightVisuals(),g={renderer:E,scene:q,camera:ot,rig:St,physics:ht,map:I,targets:Zt,ballistics:Pt,weapon:xt,post:Ft,input:x,audio:m,hud:i,debugPanel:_,settings:f,testMode:e,popperTotal:Bt,...{teleport(dt,Rt,ne=0,ue=0){ht.setSpawn(dt,Rt),St.reset(ne,ue)},aimAt(dt,Rt,ne){const ue=ot.getWorldPosition(new w),P=dt-ue.x,b=Rt-ue.y,B=ne-ue.z,$=Math.atan2(-P,-B),nt=Math.atan2(b,Math.hypot(P,B));St.reset($,nt)},resetTargets(){g&&H(g)},setQuality(dt,Rt=!0){Rt&&(o=!0),S(dt,!1)},getQuality(){return s},getRenderScale(){return c}}},window.__killhouse=g,S(s,!1,!1),St.update(1/60,ht,{lean:0,ads:0,sprinting:!1}),xt.update(1/60,x),x.consumeMouseDelta(),x.endFrame(),i.setProgress(.94,"Calibrating camera"),await tr(),Ft.render(1/60,td,0),Ft.autoExpose.reset(E,1.2),e?(p=!0,i.hideOverlay()):i.showReady("Start recording")}catch(Z){console.error("[KILLHOUSE] Boot failed",Z),i.showError(Z instanceof Error?Z.message:String(Z));return}let z=0;function G(Z,it,pt){const{rig:V,physics:q,weapon:ot,targets:St,audio:ht,map:Ft,ballistics:Gt,hud:I}=Z,Zt=x.consumeMouseDelta(),Bt=x.getEdgeTurn();if(Bt.x!==0||Bt.y!==0){const ne=780*it;Zt.x+=Bt.x*ne,Zt.y+=Bt.y*ne}V.applyLook(Zt.x,Zt.y);const Pt=x.getMoveAxes(),xt=x.sprintHeld,ie=ot.getAdsRequest(x,Pt.forward,xt),dt=ie>.5,Rt=xt&&!dt&&!ot.isReloading;q.update(it,{forward:Pt.forward,strafe:Pt.strafe,sprint:Rt,speedScale:ot.getSpeedScale(dt),yaw:V.getAimYaw()}),V.update(it,q,{lean:x.getLeanAxis(),ads:ie,sprinting:q.sprinting}),ot.update(it,x),x.wasPressed("KeyX")&&(St.isNearResetSwitch(q.position)?H(Z):I.flashToast("Reset console is in the entry bay","warn")),q.justStepped&&ht.footstep(Ft.getFloorSurface(q.position.x,q.position.z),q.sprinting),z=Math.max(0,z-it),z<=0&&ot.reserve<ot.reserveMax&&Ft.getNearbyAmmoCrate(q.position.x,q.position.z)>=0&&(ot.refillReserve(),z=3,ht.uiClick(),I.flashToast(`Ammo crate — reserve ${ot.reserve}`,"info")),Ft.update(it,pt,Z.camera.position),St.update(it,pt),Gt.update(it)}let Y=performance.now(),O=0,tt=60,st=1e3/60,et=1.2;function bt(Z){if(window.requestAnimationFrame(bt),!g)return;const it=g;n.classList.toggle("is-playing",p);const pt=Math.min(Math.max((Z-Y)/1e3,0),.1);Y=Z,st+=(pt*1e3-st)*.08,tt=1e3/Math.max(st,.001);const V=Math.min(pt,.05);(x.wasPressed("KeyH")||x.wasPressed("Backquote"))&&D(),x.wasPressed("KeyP")&&C(s==="potato"?a:"potato");const q=p&&document.visibilityState!=="hidden";if(q){if(l.warm+=pt,l.warm>.8&&(l.time+=pt,l.frames+=1,l.time>=.5)){const Gt=l.frames/Math.max(l.time,1e-4);l.time=0,l.frames=0;const I=u();Gt<53&&c>I?(c=Math.max(I,c*(Gt<36?.82:.9)),L()):Gt>59.2&&c<1?(l.goodWindows+=1,l.goodWindows>=8&&(c=Math.min(1,c*1.06),L())):Gt<=59.2&&(l.goodWindows=0)}}else l.warm=0,l.time=0,l.frames=0,l.goodWindows=0;if(q){if(h.warm+=pt,h.warm>1.5&&!o&&s!=="potato"&&(h.time+=pt,h.frames+=1,h.time>=2)){const Gt=h.frames/h.time;if(h.time=0,h.frames=0,Gt<26){const I=s==="high"?"balanced":"potato";S(I,!1),it.hud.flashToast(`Low FPS (${Math.round(Gt)}) — switched to ${Dv[I]} mode. P toggles potato.`,"info")}}}else h.warm=0,h.time=0,h.frames=0;let ot=td;p&&(O+=V,G(it,V,O),ot=it.rig.getMotionBlur());const St=it.map.updateVisibility(it.camera);it.targets.setVisibilityMask(St),it.ballistics.setVisibilityMask(St),it.post.render(p?V:0,ot,O);const ht=it.weapon,Ft=ht.isReloading?"RELOAD":it.rig.adsBlend>.55?"ADS":it.rig.sprintBlend>.45?"SPRINT":"HIP";it.hud.update({ammo:ht.ammo,magazineSize:ht.magazineSize,reserve:ht.reserve,flashlightOn:ht.flashlightOn,laserOn:ht.laserOn,isReloading:ht.isReloading,reloadProgress:ht.reloadFraction,stance:Ft,hits:it.targets.totalHits,knocked:it.targets.knockedCount,popperTotal:it.popperTotal,nearReset:it.targets.isNearResetSwitch(it.physics.position),fps:tt},Z),_.isOpen&&(et=it.post.readExposureEv()),_.setReadout(tt,Number.isFinite(et)?et:0,p?"LIVE":"PAUSED"),x.endFrame()}Y=performance.now(),window.requestAnimationFrame(bt)}Bv().catch(r=>{console.error("[KILLHOUSE] Fatal error",r)});

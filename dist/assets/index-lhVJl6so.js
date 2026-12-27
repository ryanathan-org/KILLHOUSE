(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const $l="180",tf=0,Lc=1,ef=2,Od=1,zd=2,Kn=3,ii=0,Ze=1,Pe=2,ei=0,Ss=1,nn=2,Ic=3,Dc=4,nf=5,Oi=100,sf=101,of=102,af=103,rf=104,lf=200,cf=201,hf=202,df=203,Yr=204,jr=205,uf=206,ff=207,pf=208,mf=209,gf=210,xf=211,vf=212,_f=213,Mf=214,Kr=0,$r=1,Zr=2,Ps=3,Qr=4,Jr=5,tl=6,el=7,Zl=0,yf=1,Sf=2,Bn=0,bf=1,wf=2,Ef=3,Ql=4,Tf=5,Af=6,Rf=7,Nc="attached",Cf="detached",Hd=300,Ls=301,Is=302,nl=303,il=304,Ha=306,sn=1e3,vi=1001,Ia=1002,Qe=1003,Gd=1004,po=1005,Ve=1006,ba=1007,Jn=1008,On=1009,Vd=1010,Wd=1011,yo=1012,Jl=1013,Gi=1014,dn=1015,si=1016,tc=1017,ec=1018,So=1020,Xd=35902,qd=35899,Yd=1021,jd=1022,yn=1023,bo=1026,wo=1027,nc=1028,ic=1029,Kd=1030,sc=1031,oc=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,sl=35840,ol=35841,al=35842,rl=35843,ll=36196,cl=37492,hl=37496,dl=37808,ul=37809,fl=37810,pl=37811,ml=37812,gl=37813,xl=37814,vl=37815,_l=37816,Ml=37817,yl=37818,Sl=37819,bl=37820,wl=37821,El=36492,Tl=36494,Al=36495,Rl=36283,Cl=36284,Pl=36285,Ll=36286,Eo=2300,To=2301,Ya=2302,Uc=2400,kc=2401,Fc=2402,Pf=2500,Lf=0,$d=1,Il=2,If=3200,Df=3201,ac=0,Nf=1,An="",Ee="srgb",tn="srgb-linear",Da="linear",xe="srgb",Ki=7680,Bc=519,Uf=512,kf=513,Ff=514,Zd=515,Bf=516,Of=517,zf=518,Hf=519,Dl=35044,gi=35048,Oc="300 es",Fn=2e3,Na=2001;class zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zc=1234567;const xo=Math.PI/180,Ds=180/Math.PI;function Pn(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[o&255]+Xe[o>>8&255]+Xe[o>>16&255]+Xe[o>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function ee(o,t,e){return Math.max(t,Math.min(e,o))}function rc(o,t){return(o%t+t)%t}function Gf(o,t,e,n,i){return n+(o-t)*(i-n)/(e-t)}function Vf(o,t,e){return o!==t?(e-o)/(t-o):0}function vo(o,t,e){return(1-e)*o+e*t}function Wf(o,t,e,n){return vo(o,t,1-Math.exp(-e*n))}function Xf(o,t=1){return t-Math.abs(rc(o,t*2)-t)}function qf(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function Yf(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function jf(o,t){return o+Math.floor(Math.random()*(t-o+1))}function Kf(o,t){return o+Math.random()*(t-o)}function $f(o){return o*(.5-Math.random())}function Zf(o){o!==void 0&&(zc=o);let t=zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qf(o){return o*xo}function Jf(o){return o*Ds}function tp(o){return(o&o-1)===0&&o!==0}function ep(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function np(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function ip(o,t,e,n,i){const s=Math.cos,a=Math.sin,r=s(e/2),c=a(e/2),l=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),u=a((t-n)/2),f=s((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":o.set(r*h,c*d,c*u,r*l);break;case"YZY":o.set(c*u,r*h,c*d,r*l);break;case"ZXZ":o.set(c*d,c*u,r*h,r*l);break;case"XZX":o.set(r*h,c*m,c*f,r*l);break;case"YXY":o.set(c*f,r*h,c*m,r*l);break;case"ZYZ":o.set(c*m,c*f,r*h,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Rn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function pe(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Dt={DEG2RAD:xo,RAD2DEG:Ds,generateUUID:Pn,clamp:ee,euclideanModulo:rc,mapLinear:Gf,inverseLerp:Vf,lerp:vo,damp:Wf,pingpong:Xf,smoothstep:qf,smootherstep:Yf,randInt:jf,randFloat:Kf,randFloatSpread:$f,seededRandom:Zf,degToRad:Qf,radToDeg:Jf,isPowerOfTwo:tp,ceilPowerOfTwo:ep,floorPowerOfTwo:np,setQuaternionFromProperEuler:ip,normalize:pe,denormalize:Rn};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],f=s[a+1],m=s[a+2],x=s[a+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==m){let g=1-r;const p=c*u+l*f+h*m+d*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),E=Math.atan2(T,p*v);g=Math.sin(g*E)/T,r=Math.sin(r*E)/T}const M=r*v;if(c=c*g+u*M,l=l*g+f*M,h=h*g+m*M,d=d*g+x*M,g===1-r){const T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){const r=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return t[e]=r*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-r*f,t[e+2]=l*m+h*f+r*u-c*d,t[e+3]=h*m-r*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,r=Math.cos,c=Math.sin,l=r(n/2),h=r(i/2),d=r(s/2),u=c(n/2),f=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>r&&n>d){const f=2*Math.sqrt(1+n-r-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(r>d){const f=2*Math.sqrt(1+r-n-d);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-r);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,r=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*r+i*l-s*c,this._y=i*h+a*c+s*r-n*l,this._z=s*h+a*l+n*c-i*r,this._w=a*h-n*r-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let r=a*t._w+n*t._x+i*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const c=1-r*r;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,r),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,n=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,r=t.z,c=t.w,l=2*(a*i-r*n),h=2*(r*e-s*i),d=2*(s*n-a*e);return this.x=e+c*l+a*d-r*h,this.y=n+c*h+r*l-s*d,this.z=i+c*d+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,r=e.y,c=e.z;return this.x=i*c-s*r,this.y=s*a-n*c,this.z=n*r-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ja=new S,Hc=new se;class Qt{constructor(t,e,n,i,s,a,r,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,r,c,l)}set(t,e,n,i,s,a,r,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=r,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],y=i[4],M=i[7],T=i[2],E=i[5],R=i[8];return s[0]=a*x+r*v+c*T,s[3]=a*g+r*y+c*E,s[6]=a*p+r*M+c*R,s[1]=l*x+h*v+d*T,s[4]=l*g+h*y+d*E,s[7]=l*p+h*M+d*R,s[2]=u*x+f*v+m*T,s[5]=u*g+f*y+m*E,s[8]=u*p+f*M+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*r*l-n*s*h+n*r*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=h*a-r*l,u=r*c-h*s,f=l*s-a*c,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(r*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-r*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*r)+a+t,-i*l,i*c,-i*(-l*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new Qt;function Qd(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ao(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function sp(){const o=Ao("canvas");return o.style.display="block",o}const Gc={};function Ro(o){o in Gc||(Gc[o]=!0,console.warn(o))}function op(o,t,e){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Vc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){const o={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xe&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?Da:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[tn]:{primaries:t,whitePoint:n,transfer:Da,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),o}const oe=ap();function ni(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function bs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $i;class rp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=Ao("canvas")),$i.width=t.width,$i.height=t.height;const i=$i.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ao("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ni(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lp=0;class lc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?s.push($a(i[a].image)):s.push($a(i[a]))}else s=$a(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function $a(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?rp.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cp=0;const Za=new S;class De extends zs{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=vi,i=vi,s=Ve,a=Jn,r=yn,c=On,l=De.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Pn(),this.name="",this.source=new lc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sn:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sn:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Hd;De.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,i=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(f+1)/2,T=(p+1)/2,E=(h+u)/4,R=(d+x)/4,C=(m+g)/4;return y>M&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=E/n,s=R/n):M>T?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=E/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=R/s,i=C/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hp extends zs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new De(i);this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new lc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends hp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jd extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ge{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(s,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Fo.subVectors(this.max,Ys),Zi.subVectors(t.a,Ys),Qi.subVectors(t.b,Ys),Ji.subVectors(t.c,Ys),ri.subVectors(Qi,Zi),li.subVectors(Ji,Qi),Ti.subVectors(Zi,Ji);let e=[0,-ri.z,ri.y,0,-li.z,li.y,0,-Ti.z,Ti.y,ri.z,0,-ri.x,li.z,0,-li.x,Ti.z,0,-Ti.x,-ri.y,ri.x,0,-li.y,li.x,0,-Ti.y,Ti.x,0];return!Qa(e,Zi,Qi,Ji,Fo)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Zi,Qi,Ji,Fo))?!1:(Bo.crossVectors(ri,li),e=[Bo.x,Bo.y,Bo.z],Qa(e,Zi,Qi,Ji,Fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vn=[new S,new S,new S,new S,new S,new S,new S,new S],bn=new S,ko=new Ge,Zi=new S,Qi=new S,Ji=new S,ri=new S,li=new S,Ti=new S,Ys=new S,Fo=new S,Bo=new S,Ai=new S;function Qa(o,t,e,n,i){for(let s=0,a=o.length-3;s<=a;s+=3){Ai.fromArray(o,s);const r=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>r)return!1}return!0}const up=new Ge,js=new S,Ja=new S;class Ln{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Ja)),this.expandByPoint(js.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Wn=new S,tr=new S,Oo=new S,ci=new S,er=new S,zo=new S,nr=new S;class Po{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){tr.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(tr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Oo),r=ci.dot(this.direction),c=-ci.dot(Oo),l=ci.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*c-r,u=a*r-c,m=s*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*r)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*s+r)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(a*s+r)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(tr).addScaledVector(Oo,u),f}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),r=n-a,c=n+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,r,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(r=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||r>i)||((r>n||n!==n)&&(n=r),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,i,s){er.subVectors(e,t),zo.subVectors(n,t),nr.crossVectors(er,zo);let a=this.direction.dot(nr),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;ci.subVectors(this.origin,t);const c=r*this.direction.dot(zo.crossVectors(ci,zo));if(c<0)return null;const l=r*this.direction.dot(er.cross(ci));if(l<0||c+l>a)return null;const h=-r*ci.dot(nr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(t,e,n,i,s,a,r,c,l,h,d,u,f,m,x,g){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,r,c,l,h,d,u,f,m,x,g)}set(t,e,n,i,s,a,r,c,l,h,d,u,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=r,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ts.setFromMatrixColumn(t,0).length(),s=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),r=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=a*h,f=a*d,m=r*h,x=r*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-x*l,e[9]=-r*c,e[2]=x-u*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u+x*r,e[4]=m*r-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-r,e[2]=f*r-m,e[6]=x+u*r,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u-x*r,e[4]=-a*d,e[8]=m+f*r,e[1]=f+m*r,e[5]=a*h,e[9]=x-u*r,e[2]=-a*l,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=r*h,x=r*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-m,e[2]=-l,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,m=r*c,x=r*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-r*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){const u=a*c,f=a*l,m=r*c,x=r*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=r*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,pp)}lookAt(t,e,n){const i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),hi.crossVectors(n,rn),hi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),hi.crossVectors(n,rn)),hi.normalize(),Ho.crossVectors(rn,hi),i[0]=hi.x,i[4]=Ho.x,i[8]=rn.x,i[1]=hi.y,i[5]=Ho.y,i[9]=rn.y,i[2]=hi.z,i[6]=Ho.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],y=n[7],M=n[11],T=n[15],E=i[0],R=i[4],C=i[8],_=i[12],b=i[1],P=i[5],D=i[9],F=i[13],O=i[2],H=i[6],V=i[10],Z=i[14],z=i[3],nt=i[7],st=i[11],et=i[15];return s[0]=a*E+r*b+c*O+l*z,s[4]=a*R+r*P+c*H+l*nt,s[8]=a*C+r*D+c*V+l*st,s[12]=a*_+r*F+c*Z+l*et,s[1]=h*E+d*b+u*O+f*z,s[5]=h*R+d*P+u*H+f*nt,s[9]=h*C+d*D+u*V+f*st,s[13]=h*_+d*F+u*Z+f*et,s[2]=m*E+x*b+g*O+p*z,s[6]=m*R+x*P+g*H+p*nt,s[10]=m*C+x*D+g*V+p*st,s[14]=m*_+x*F+g*Z+p*et,s[3]=v*E+y*b+M*O+T*z,s[7]=v*R+y*P+M*H+T*nt,s[11]=v*C+y*D+M*V+T*st,s[15]=v*_+y*F+M*Z+T*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*c*d-i*l*d-s*r*u+n*l*u+i*r*f-n*c*f)+x*(+e*c*f-e*l*u+s*a*u-i*a*f+i*l*h-s*c*h)+g*(+e*l*d-e*r*f-s*a*d+n*a*f+s*r*h-n*l*h)+p*(-i*r*h-e*c*d+e*r*u+i*a*d-n*a*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=d*g*l-x*u*l+x*c*f-r*g*f-d*c*p+r*u*p,y=m*u*l-h*g*l-m*c*f+a*g*f+h*c*p-a*u*p,M=h*x*l-m*d*l+m*r*f-a*x*f-h*r*p+a*d*p,T=m*d*c-h*x*c-m*r*u+a*x*u+h*r*g-a*d*g,E=e*v+n*y+i*M+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=v*R,t[1]=(x*u*s-d*g*s-x*i*f+n*g*f+d*i*p-n*u*p)*R,t[2]=(r*g*s-x*c*s+x*i*l-n*g*l-r*i*p+n*c*p)*R,t[3]=(d*c*s-r*u*s-d*i*l+n*u*l+r*i*f-n*c*f)*R,t[4]=y*R,t[5]=(h*g*s-m*u*s+m*i*f-e*g*f-h*i*p+e*u*p)*R,t[6]=(m*c*s-a*g*s-m*i*l+e*g*l+a*i*p-e*c*p)*R,t[7]=(a*u*s-h*c*s+h*i*l-e*u*l-a*i*f+e*c*f)*R,t[8]=M*R,t[9]=(m*d*s-h*x*s-m*n*f+e*x*f+h*n*p-e*d*p)*R,t[10]=(a*x*s-m*r*s+m*n*l-e*x*l-a*n*p+e*r*p)*R,t[11]=(h*r*s-a*d*s-h*n*l+e*d*l+a*n*f-e*r*f)*R,t[12]=T*R,t[13]=(h*x*i-m*d*i+m*n*u-e*x*u-h*n*g+e*d*g)*R,t[14]=(m*r*i-a*x*i-m*n*c+e*x*c+a*n*g-e*r*g)*R,t[15]=(a*d*i-h*r*i+h*n*c-e*d*c-a*n*u+e*r*u)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,r=t.y,c=t.z,l=s*a,h=s*r;return this.set(l*a+n,l*r-i*c,l*c+i*r,0,l*r+i*c,h*r+n,h*c-i*a,0,l*c-i*r,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,r=e._z,c=e._w,l=s+s,h=a+a,d=r+r,u=s*l,f=s*h,m=s*d,x=a*h,g=a*d,p=r*d,v=c*l,y=c*h,M=c*d,T=n.x,E=n.y,R=n.z;return i[0]=(1-(x+p))*T,i[1]=(f+M)*T,i[2]=(m-y)*T,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(u+p))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(m+y)*R,i[9]=(g-v)*R,i[10]=(1-(u+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ts.set(i[0],i[1],i[2]).length();const a=ts.set(i[4],i[5],i[6]).length(),r=ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const l=1/s,h=1/a,d=1/r;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,e.setFromRotationMatrix(wn),n.x=s,n.y=a,n.z=r,this}makePerspective(t,e,n,i,s,a,r=Fn,c=!1){const l=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let m,x;if(c)m=s/(a-s),x=a*s/(a-s);else if(r===Fn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(r===Na)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=Fn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,x;if(c)m=1/(a-s),x=a/(a-s);else if(r===Fn)m=-2/(a-s),x=-(a+s)/(a-s);else if(r===Na)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ts=new S,wn=new qt,fp=new S(0,0,0),pp=new S(1,1,1),hi=new S,Ho=new S,rn=new S,Xc=new qt,qc=new se;class fn{constructor(t=0,e=0,n=0,i=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],r=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class cc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mp=0;const Yc=new S,es=new se,Xn=new qt,Go=new S,Ks=new S,gp=new S,xp=new se,jc=new S(1,0,0),Kc=new S(0,1,0),$c=new S(0,0,1),Zc={type:"added"},vp={type:"removed"},ns={type:"childadded",child:null},ir={type:"childremoved",child:null};class he extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=he.DEFAULT_UP.clone();const t=new S,e=new fn,n=new se,i=new S(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Qt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=he.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Go.copy(t):Go.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ks,Go,this.up):Xn.lookAt(Go,Ks,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),es.setFromRotationMatrix(Xn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),ir.child=t,this.dispatchEvent(ir),ir.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(r=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(s(t.materials,this.material[c]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];i.animations.push(s(t.animations,c))}}if(e){const r=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(r){const c=[];for(const l in r){const h=r[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}he.DEFAULT_UP=new S(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new S,qn=new S,sr=new S,Yn=new S,is=new S,ss=new S,Qc=new S,or=new S,ar=new S,rr=new S,lr=new ce,cr=new ce,hr=new ce;class Mn{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),En.subVectors(t,e),i.cross(En);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){En.subVectors(i,e),qn.subVectors(n,e),sr.subVectors(t,e);const a=En.dot(En),r=En.dot(qn),c=En.dot(sr),l=qn.dot(qn),h=qn.dot(sr),d=a*l-r*r;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(l*c-r*h)*u,m=(a*h-r*c)*u;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,i,s,a,r,c){return this.getBarycoord(t,e,n,i,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yn.x),c.addScaledVector(a,Yn.y),c.addScaledVector(r,Yn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return lr.setScalar(0),cr.setScalar(0),hr.setScalar(0),lr.fromBufferAttribute(t,e),cr.fromBufferAttribute(t,n),hr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(lr,s.x),a.addScaledVector(cr,s.y),a.addScaledVector(hr,s.z),a}static isFrontFacing(t,e,n,i){return En.subVectors(n,e),qn.subVectors(t,e),En.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),En.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,r;is.subVectors(i,n),ss.subVectors(s,n),or.subVectors(t,n);const c=is.dot(or),l=ss.dot(or);if(c<=0&&l<=0)return e.copy(n);ar.subVectors(t,i);const h=is.dot(ar),d=ss.dot(ar);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(is,a);rr.subVectors(t,s);const f=is.dot(rr),m=ss.dot(rr);if(m>=0&&f<=m)return e.copy(s);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return r=l/(l-m),e.copy(n).addScaledVector(ss,r);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Qc.subVectors(s,i),r=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(Qc,r);const p=1/(g+x+u);return a=x*p,r=u*p,e.copy(n).addScaledVector(is,a).addScaledVector(ss,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function dr(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=rc(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=dr(a,s,t+1/3),this.g=dr(a,s,t),this.b=dr(a,s,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ee){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){const n=tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return oe.workingToColorSpace(qe.copy(this),t),Math.round(ee(qe.r*255,0,255))*65536+Math.round(ee(qe.g*255,0,255))*256+Math.round(ee(qe.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,s=qe.b,a=Math.max(n,i,s),r=Math.min(n,i,s);let c,l;const h=(r+a)/2;if(r===a)c=0,l=0;else{const d=a-r;switch(l=h<=.5?d/(a+r):d/(2-a-r),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Ee){oe.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Vo);const n=vo(di.h,Vo.h,e),i=vo(di.s,Vo.s,e),s=vo(di.l,Vo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new gt;gt.NAMES=tu;let _p=0;class Sn extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Ss,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=jr,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const r in s){const c=s[r];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Oe extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new S,Wo=new dt;let Mp=0;class le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}}class eu extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nu extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ye extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yp=0;const gn=new qt,ur=new he,os=new S,ln=new Ge,$s=new Ge,ke=new S;class Te extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qd(t)?nu:eu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return ur.lookAt(t),ur.updateMatrix(),this.applyMatrix4(ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const r=e[s];$s.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(ln.min,$s.min),ln.expandByPoint(ke),ke.addVectors(ln.max,$s.max),ln.expandByPoint(ke)):(ln.expandByPoint($s.min),ln.expandByPoint($s.max))}ln.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ke.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let s=0,a=e.length;s<a;s++){const r=e[s],c=this.morphTargetsRelative;for(let l=0,h=r.count;l<h;l++)ke.fromBufferAttribute(r,l),c&&(os.fromBufferAttribute(t,l),ke.add(os)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let C=0;C<n.count;C++)r[C]=new S,c[C]=new S;const l=new S,h=new S,d=new S,u=new dt,f=new dt,m=new dt,x=new S,g=new S;function p(C,_,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,b),u.fromBufferAttribute(s,C),f.fromBufferAttribute(s,_),m.fromBufferAttribute(s,b),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),r[C].add(x),r[_].add(x),r[b].add(x),c[C].add(g),c[_].add(g),c[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,_=v.length;C<_;++C){const b=v[C],P=b.start,D=b.count;for(let F=P,O=P+D;F<O;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new S,M=new S,T=new S,E=new S;function R(C){T.fromBufferAttribute(i,C),E.copy(T);const _=r[C];y.copy(_),y.sub(T.multiplyScalar(T.dot(_))).normalize(),M.crossVectors(E,_);const P=M.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,_=v.length;C<_;++C){const b=v[C],P=b.start,D=b.count;for(let F=P,O=P+D;F<O;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new S,s=new S,a=new S,r=new S,c=new S,l=new S,h=new S,d=new S;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),r.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),r.add(h),c.add(h),l.add(h),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(r,c){const l=r.array,h=r.itemSize,d=r.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let x=0,g=c.length;x<g;x++){r.isInterleavedBufferAttribute?f=c[x]*r.data.stride+r.offset:f=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new le(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,i=this.attributes;for(const r in i){const c=i[r],l=t(c,n);e.setAttribute(r,l)}const s=this.morphAttributes;for(const r in s){const c=[],l=s[r];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jc=new qt,Ri=new Po,Xo=new Ln,th=new S,qo=new S,Yo=new S,jo=new S,fr=new S,Ko=new S,eh=new S,$o=new S;class q extends he{constructor(t=new Te,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(s&&r){Ko.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=r[c],d=s[c];h!==0&&(fr.fromBufferAttribute(d,t),a?Ko.addScaledVector(fr,h):Ko.addScaledVector(fr.sub(e),h))}e.add(Ko)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Ri.copy(t.ray).recast(t.near),!(Xo.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Xo,th)===null||Ri.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Jc.copy(s).invert(),Ri.copy(t.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,r=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(r.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,T=y;M<T;M+=3){const E=r.getX(M),R=r.getX(M+1),C=r.getX(M+2);i=Zo(this,p,t,n,l,h,d,E,R,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(r.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=r.getX(g),y=r.getX(g+1),M=r.getX(g+2);i=Zo(this,a,t,n,l,h,d,v,y,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,T=y;M<T;M+=3){const E=M,R=M+1,C=M+2;i=Zo(this,p,t,n,l,h,d,E,R,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=g,y=g+1,M=g+2;i=Zo(this,a,t,n,l,h,d,v,y,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Sp(o,t,e,n,i,s,a,r){let c;if(t.side===Ze?c=n.intersectTriangle(a,s,i,!0,r):c=n.intersectTriangle(i,s,a,t.side===ii,r),c===null)return null;$o.copy(r),$o.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo($o);return l<e.near||l>e.far?null:{distance:l,point:$o.clone(),object:o}}function Zo(o,t,e,n,i,s,a,r,c,l){o.getVertexPosition(r,qo),o.getVertexPosition(c,Yo),o.getVertexPosition(l,jo);const h=Sp(o,t,e,n,qo,Yo,jo,eh);if(h){const d=new S;Mn.getBarycoord(eh,qo,Yo,jo,d),i&&(h.uv=Mn.getInterpolatedAttribute(i,r,c,l,d,new dt)),s&&(h.uv1=Mn.getInterpolatedAttribute(s,r,c,l,d,new dt)),a&&(h.normal=Mn.getInterpolatedAttribute(a,r,c,l,d,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:c,c:l,normal:new S,materialIndex:0};Mn.getNormal(qo,Yo,jo,u.normal),h.face=u,h.barycoord=d}return h}class He extends Te{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function m(x,g,p,v,y,M,T,E,R,C,_){const b=M/R,P=T/C,D=M/2,F=T/2,O=E/2,H=R+1,V=C+1;let Z=0,z=0;const nt=new S;for(let st=0;st<V;st++){const et=st*P-F;for(let wt=0;wt<H;wt++){const Wt=wt*b-D;nt[x]=Wt*v,nt[g]=et*y,nt[p]=O,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[p]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(wt/R),d.push(1-st/C),Z+=1}}for(let st=0;st<C;st++)for(let et=0;et<R;et++){const wt=u+et+H*st,Wt=u+et+H*(st+1),kt=u+(et+1)+H*(st+1),St=u+(et+1)+H*st;c.push(wt,Wt,St),c.push(Wt,kt,St),z+=6}r.addGroup(f,z,_),f+=z,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const i=o[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(o){const t={};for(let e=0;e<o.length;e++){const n=Ns(o[e]);for(const i in n)t[i]=n[i]}return t}function bp(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function iu(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const su={clone:Ns,merge:$e};var wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ou extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new S,nh=new dt,ih=new dt;class Ye extends ou{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const as=-90,rs=1;class Tp extends he{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ye(as,rs,t,e);i.layers=this.layers,this.add(i);const s=new Ye(as,rs,t,e);s.layers=this.layers,this.add(s);const a=new Ye(as,rs,t,e);a.layers=this.layers,this.add(a);const r=new Ye(as,rs,t,e);r.layers=this.layers,this.add(r);const c=new Ye(as,rs,t,e);c.layers=this.layers,this.add(c);const l=new Ye(as,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,c]=e;for(const l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class au extends De{constructor(t=[],e=Ls,n,i,s,a,r,c,l,h){super(t,e,n,i,s,a,r,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ap extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new au(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new He(5,5,5),s=new Je({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:ei});s.uniforms.tEquirect.value=e;const a=new q(i,s),r=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Ve),new Tp(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class zt extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rp={type:"move"};class pr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return r!==null&&(r.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class hc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new hc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class dc extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ru{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new S;class Co{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Co(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hi extends Sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ls;const Zs=new S,cs=new S,hs=new S,ds=new dt,Qs=new dt,lu=new qt,Qo=new S,Js=new S,Jo=new S,sh=new dt,mr=new dt,oh=new dt;class ws extends he{constructor(t=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ru(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Co(n,3,0,!1)),ls.setAttribute("uv",new Co(n,2,3,!1))}this.geometry=ls,this.material=t,this.center=new dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),lu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;ta(Qo.set(-.5,-.5,0),hs,a,cs,i,s),ta(Js.set(.5,-.5,0),hs,a,cs,i,s),ta(Jo.set(.5,.5,0),hs,a,cs,i,s),sh.set(0,0),mr.set(1,0),oh.set(1,1);let r=t.ray.intersectTriangle(Qo,Js,Jo,!1,Zs);if(r===null&&(ta(Js.set(-.5,.5,0),hs,a,cs,i,s),mr.set(0,1),r=t.ray.intersectTriangle(Qo,Jo,Js,!1,Zs),r===null))return;const c=t.ray.origin.distanceTo(Zs);c<t.near||c>t.far||e.push({distance:c,point:Zs.clone(),uv:Mn.getInterpolation(Zs,Qo,Js,Jo,sh,mr,oh,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ta(o,t,e,n,i,s){ds.subVectors(o,e).addScalar(.5).multiply(n),i!==void 0?(Qs.x=s*ds.x-i*ds.y,Qs.y=i*ds.x+s*ds.y):Qs.copy(ds),o.copy(t),o.x+=Qs.x,o.y+=Qs.y,o.applyMatrix4(lu)}const ah=new S,rh=new ce,lh=new ce,Cp=new S,ch=new qt,ea=new S,gr=new Ln,hh=new qt,xr=new Po;class cu extends q{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nc,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ge),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ea),this.boundingSphere.expandByPoint(ea)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(i),t.ray.intersectsSphere(gr)!==!1&&(hh.copy(i).invert(),xr.copy(t.ray).applyMatrix4(hh),!(this.boundingBox!==null&&xr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;rh.fromBufferAttribute(i.attributes.skinIndex,t),lh.fromBufferAttribute(i.attributes.skinWeight,t),ah.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=lh.getComponent(s);if(a!==0){const r=rh.getComponent(s);ch.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Cp.copy(ah).applyMatrix4(ch),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class uc extends he{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hu extends De{constructor(t=null,e=1,n=1,i,s,a,r,c,l=Qe,h=Qe,d,u){super(null,a,r,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const dh=new qt,Pp=new qt;class fc{constructor(t=[],e=[]){this.uuid=Pn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const r=t[s]?t[s].matrixWorld:Pp;dh.multiplyMatrices(r,e[s]),dh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new fc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new hu(e,t,t,yn,dn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new uc),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const r=n[i];t.boneInverses.push(r.toArray())}return t}}class Nl extends le{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const us=new qt,uh=new qt,na=[],fh=new Ge,Lp=new qt,to=new q,eo=new Ln;class du extends q{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Lp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),fh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(fh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),eo.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,us),uh.multiplyMatrices(n,us),to.matrixWorld=uh,to.raycast(t,na);for(let a=0,r=na.length;a<r;a++){const c=na[a];c.instanceId=s,c.object=this,e.push(c)}na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(i*this.count),i,this.count,nc,dn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const r=this.geometry.morphTargetsRelative?1:1-a,c=i*t;s[c]=r,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vr=new S,Ip=new S,Dp=new Qt;class Fi{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=vr.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(vr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Dp.getNormalMatrix(t),i=this.coplanarPoint(vr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new Ln,Np=new dt(.5,.5),ia=new S;class pc{constructor(t=new Fi,e=new Fi,n=new Fi,i=new Fi,s=new Fi,a=new Fi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const i=this.planes,s=t.elements,a=s[0],r=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],v=s[12],y=s[13],M=s[14],T=s[15];if(i[0].setComponents(l-a,f-h,p-m,T-v).normalize(),i[1].setComponents(l+a,f+h,p+m,T+v).normalize(),i[2].setComponents(l+r,f+d,p+x,T+y).normalize(),i[3].setComponents(l-r,f-d,p-x,T-y).normalize(),n)i[4].setComponents(c,u,g,M).normalize(),i[5].setComponents(l-c,f-u,p-g,T-M).normalize();else if(i[4].setComponents(l-c,f-u,p-g,T-M).normalize(),e===Fn)i[5].setComponents(l+c,f+u,p+g,T+M).normalize();else if(e===Na)i[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);const e=Np.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ia.x=i.normal.x>0?t.max.x:t.min.x,ia.y=i.normal.y>0?t.max.y:t.min.y,ia.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class uu extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ua=new S,ka=new S,ph=new qt,no=new Po,sa=new Ln,_r=new S,mh=new S;class mc extends he{constructor(t=new Te,e=new uu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ua.fromBufferAttribute(e,i-1),ka.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ua.distanceTo(ka);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(i),sa.radius+=s,t.ray.intersectsSphere(sa)===!1)return;ph.copy(i).invert(),no.copy(t.ray).applyMatrix4(ph);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){const p=h.getX(x),v=h.getX(x+1),y=oa(this,t,no,c,p,v,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=oa(this,t,no,c,x,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){const p=oa(this,t,no,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=oa(this,t,no,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function oa(o,t,e,n,i,s,a){const r=o.geometry.attributes.position;if(Ua.fromBufferAttribute(r,i),ka.fromBufferAttribute(r,s),e.distanceSqToSegment(Ua,ka,_r,mh)>n)return;_r.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(_r);if(!(l<t.near||l>t.far))return{distance:l,point:mh.clone().applyMatrix4(o.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:o}}const gh=new S,xh=new S;class Up extends mc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)gh.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gh.distanceTo(xh);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kp extends mc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class gc extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vh=new qt,Ul=new Po,aa=new Ln,ra=new S;class Fa extends he{constructor(t=new Te,e=new gc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(i),aa.radius+=s,t.ray.intersectsSphere(aa)===!1)return;vh.copy(i).invert(),Ul.copy(t.ray).applyMatrix4(vh);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,x=f;m<x;m++){const g=l.getX(m);ra.fromBufferAttribute(d,g),_h(ra,g,c,i,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,x=f;m<x;m++)ra.fromBufferAttribute(d,m),_h(ra,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function _h(o,t,e,n,i,s,a){const r=Ul.distanceSqToPoint(o);if(r<e){const c=new S;Ul.closestPointToPoint(o,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class We extends De{constructor(t,e,n,i,s,a,r,c,l){super(t,e,n,i,s,a,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fu extends De{constructor(t,e,n=Gi,i,s,a,r=Qe,c=Qe,l,h=bo,d=1){if(h!==bo&&h!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,s,a,r,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pu extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ba extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],r=[],c=[],l=new S,h=new dt;a.push(0,0,0),r.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),r.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fe extends Te{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=n/2;let p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function v(){const M=new S,T=new S;let E=0;const R=(e-t)/n;for(let C=0;C<=s;C++){const _=[],b=C/s,P=b*(e-t)+t;for(let D=0;D<=i;D++){const F=D/i,O=F*c+r,H=Math.sin(O),V=Math.cos(O);T.x=P*H,T.y=-b*n+g,T.z=P*V,d.push(T.x,T.y,T.z),M.set(H,R,V).normalize(),u.push(M.x,M.y,M.z),f.push(F,1-b),_.push(m++)}x.push(_)}for(let C=0;C<i;C++)for(let _=0;_<s;_++){const b=x[_][C],P=x[_+1][C],D=x[_+1][C+1],F=x[_][C+1];(t>0||_!==0)&&(h.push(b,P,F),E+=3),(e>0||_!==s-1)&&(h.push(P,D,F),E+=3)}l.addGroup(p,E,0),p+=E}function y(M){const T=m,E=new dt,R=new S;let C=0;const _=M===!0?t:e,b=M===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,g*b,0),u.push(0,b,0),f.push(.5,.5),m++;const P=m;for(let D=0;D<=i;D++){const O=D/i*c+r,H=Math.cos(O),V=Math.sin(O);R.x=_*V,R.y=g*b,R.z=_*H,d.push(R.x,R.y,R.z),u.push(0,b,0),E.x=H*.5+.5,E.y=V*.5*b+.5,f.push(E.x,E.y),m++}for(let D=0;D<i;D++){const F=T+D,O=P+D;M===!0?h.push(O,O+1,F):h.push(O+1,O,F),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xc extends Te{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ee(i,0,Math.PI*2);const s=[],a=[],r=[],c=[],l=[],h=1/e,d=new S,u=new dt,f=new S,m=new S,x=new S;let g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=e;v++){const y=n+v*h*i,M=Math.sin(y),T=Math.cos(y);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*M,d.y=t[E].y,d.z=t[E].x*T,a.push(d.x,d.y,d.z),u.x=v/e,u.y=E/(t.length-1),r.push(u.x,u.y);const R=c[3*E+0]*M,C=c[3*E+1],_=c[3*E+0]*T;l.push(R,C,_)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const M=y+v*t.length,T=M,E=M+t.length,R=M+t.length+1,C=M+1;s.push(T,E,C),s.push(R,C,E)}this.setIndex(s),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(r,2)),this.setAttribute("normal",new ye(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xc(t.points,t.segments,t.phiStart,t.phiLength)}}class we extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,r=Math.floor(n),c=Math.floor(i),l=r+1,h=c+1,d=t/r,u=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const v=p*u-a;for(let y=0;y<l;y++){const M=y*d-s;m.push(M,-v,0),x.push(0,0,1),g.push(y/r),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<r;v++){const y=v+l*p,M=v+l*(p+1),T=v+1+l*(p+1),E=v+1+l*p;f.push(y,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.widthSegments,t.heightSegments)}}class vc extends Te{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+r,Math.PI);let l=0;const h=[],d=new S,u=new S,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){const E=T/e;d.x=-t*Math.cos(i+E*s)*Math.sin(a+y*r),d.y=t*Math.cos(a+y*r),d.z=t*Math.sin(i+E*s)*Math.sin(a+y*r),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(E+M,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const y=h[p][v+1],M=h[p][v],T=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(y,M,E),(p!==n-1||c<Math.PI)&&f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hn extends Te{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],c=[],l=[],h=new S,d=new S,u=new S;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const x=m/i*s,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),r.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,v=(i+1)*f+m;a.push(x,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class At extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hn extends At{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class mu extends Sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fp extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bp extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function la(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function Op(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function zp(o){function t(i,s){return o[i]-o[s]}const e=o.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Mh(o,t,e){const n=o.length,i=new o.constructor(n);for(let s=0,a=0;a!==n;++s){const r=e[s]*t;for(let c=0;c!==t;++c)i[a++]=o[r+c]}return i}function gu(o,t,e,n){let i=1,s=o[0];for(;s!==void 0&&s[n]===void 0;)s=o[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push(...a)),s=o[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=o[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=o[i++];while(s!==void 0)}class Lo{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const r=e[1];t<r&&(n=2,s=r);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const r=n+a>>>1;t<e[r]?a=r:n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Hp extends Lo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,r=i[s],c=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case kc:s=t,r=2*e-n;break;case Fc:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:a=t,c=2*n-e;break;case Fc:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=t*r,l=c-r,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let T=0;T!==r;++T)s[T]=p*a[h+T]+v*a[l+T]+y*a[c+T]+M*a[d+T];return s}}class Gp extends Lo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=t*r,l=c-r,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==r;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}}class Vp extends Lo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class In{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=la(e,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:la(t.times,Array),values:la(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hp(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let r=0;r!==s;r++){const c=n[r];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,c,a),t=!1;break}a=c}if(i!==void 0&&Op(i))for(let r=0,c=i.length;r!==c;++r){const l=i[r];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ya,s=t.length-1;let a=1;for(let r=1;r<s;++r){let c=!1;const l=t[r],h=t[r+1];if(l!==h&&(r!==1||l!==t[0]))if(i)c=!0;else{const d=r*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){c=!0;break}}}if(c){if(r!==a){t[a]=t[r];const d=r*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[r+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=To;class Hs extends In{constructor(t,e,n){super(t,e,n)}}Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Eo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class xu extends In{constructor(t,e,n,i){super(t,e,n,i)}}xu.prototype.ValueTypeName="color";class Us extends In{constructor(t,e,n,i){super(t,e,n,i)}}Us.prototype.ValueTypeName="number";class Wp extends Lo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=(n-e)/(i-e);let l=t*r;for(let h=l+r;l!==h;l+=4)se.slerpFlat(s,0,a,l-r,a,l,c);return s}}class ks extends In{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Wp(this.times,this.values,this.getValueSize(),t)}}ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends In{constructor(t,e,n){super(t,e,n)}}Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Eo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends In{constructor(t,e,n,i){super(t,e,n,i)}}Fs.prototype.ValueTypeName="vector";class Xp{constructor(t="",e=-1,n=[],i=Pf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,r=n.length;a!==r;++a)e.push(Yp(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,a=n.length;s!==a;++s)e.push(In.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let r=0;r<s;r++){let c=[],l=[];c.push((r+s-1)%s,r,(r+1)%s),l.push(0,1,0);const h=zp(c);c=Mh(c,1,h),l=Mh(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Us(".morphTargetInfluences["+e[r].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let r=0,c=t.length;r<c;r++){const l=t[r],h=l.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const a=[];for(const r in i)a.push(this.CreateFromMorphTargetSequence(r,i[r],e,n));return a}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,x){if(f.length!==0){const g=[],p=[];gu(f,g,p,m),g.length!==0&&x.push(new d(u,g,p))}},i=[],s=t.name||"default",a=t.fps||30,r=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)f[u[m].morphTargets[x]]=-1;for(const x in f){const g=[],p=[];for(let v=0;v!==u[m].morphTargets.length;++v){const y=u[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Us(".morphTargetInfluence["+x+"]",g,p))}c=f.length*a}else{const f=".bones["+e[d].name+"]";n(Fs,f+".position",u,"pos",i),n(ks,f+".quaternion",u,"rot",i),n(Fs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,r)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function qp(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return xu;case"quaternion":return ks;case"bool":case"boolean":return Hs;case"string":return Gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Yp(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=qp(o.type);if(o.times===void 0){const e=[],n=[];gu(o.keys,e,n,"value"),o.times=e,o.values=n}return t.parse!==void 0?t.parse(o):new t(o.name,o.times,o.values,o.interpolation)}const ti={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class jp{constructor(t,e,n){const i=this;let s=!1,a=0,r=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){r++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,r),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,r),a===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Kp=new jp;class Vs{constructor(t){this.manager=t!==void 0?t:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";const jn={};class $p extends Error{constructor(t,e){super(t),this.response=e}}class vu extends Vs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=ti.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(jn[t]!==void 0){jn[t].push({onLoad:e,onProgress:n,onError:i});return}jn[t]=[],jn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),r=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=jn[t],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let x=0;const g=new ReadableStream({start(p){v();function v(){d.read().then(({done:y,value:M})=>{if(y)p.close();else{x+=M.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let E=0,R=h.length;E<R;E++){const C=h[E];C.onProgress&&C.onProgress(T)}p.enqueue(M),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new $p(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,r));case"json":return l.json();default:if(r==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(r),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{ti.add(`file:${t}`,l);const h=jn[t];delete jn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=jn[t];if(h===void 0)throw this.manager.itemError(t),l;delete jn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const fs=new WeakMap;class Zp extends Vs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ti.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let d=fs.get(a);d===void 0&&(d=[],fs.set(a,d)),d.push({onLoad:e,onError:i})}return a}const r=Ao("img");function c(){h(),e&&e(this);const d=fs.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}fs.delete(this),s.manager.itemEnd(t)}function l(d){h(),i&&i(d),ti.remove(`image:${t}`);const u=fs.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}fs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){r.removeEventListener("load",c,!1),r.removeEventListener("error",l,!1)}return r.addEventListener("load",c,!1),r.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),ti.add(`image:${t}`,r),s.manager.itemStart(t),r.src=t,r}}class _u extends Vs{constructor(t){super(t)}load(t,e,n,i){const s=new De,a=new Zp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){s.image=r,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Io extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Mu extends Io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Mr=new qt,yh=new S,Sh=new S;class _c{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pc,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(yh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),Mr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Qp extends _c{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ds*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class yu extends Io{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Qp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const bh=new qt,io=new S,yr=new S;class Jp extends _c{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),io.setFromMatrixPosition(t.matrixWorld),n.position.copy(io),yr.copy(n.position),yr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yr),n.updateMatrixWorld(),i.makeTranslation(-io.x,-io.y,-io.z),bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh,n.coordinateSystem,n.reversedDepth)}}class Si extends Io{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ga extends ou{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,r=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=h*this.view.offsetY,c=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class t0 extends _c{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kl extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new t0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _o{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Sr=new WeakMap;class e0 extends Vs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ti.get(`image-bitmap:${t}`);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(l=>{if(Sr.has(a)===!0)i&&i(Sr.get(a)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(l),s.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const r={};r.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",r.headers=this.requestHeader,r.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,r).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ti.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Sr.set(c,l),ti.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});ti.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class n0 extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class i0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Mc="\\[\\]\\.:\\/",s0=new RegExp("["+Mc+"]","g"),yc="[^"+Mc+"]",o0="[^"+Mc.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",yc),r0=/(WCOD+)?/.source.replace("WCOD",o0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),h0=new RegExp("^"+a0+r0+l0+c0+"$"),d0=["material","materials","bones","map"];class u0{constructor(t,e,n){const i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new me.Composite(t,e,n):new me(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(t){const e=h0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);d0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const r=s[a];if(r.name===e||r.uuid===e)return r;const c=n(r.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=me.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=u0;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const wh=new qt;class f0{constructor(t,e,n=0,i=1/0){this.ray=new Po(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new cc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wh),this}intersectObject(t,e=!0,n=[]){return Fl(t,this,n,e),n.sort(Eh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Fl(t[i],this,n,e);return n.sort(Eh),n}}function Eh(o,t){return o.distance-t.distance}function Fl(o,t,e,n){let i=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=o.children;for(let a=0,r=s.length;a<r;a++)Fl(s[a],t,e,!0)}}function Th(o,t,e,n){const i=p0(n);switch(e){case Yd:return o*t;case nc:return o*t/i.components*i.byteLength;case ic:return o*t/i.components*i.byteLength;case Kd:return o*t*2/i.components*i.byteLength;case sc:return o*t*2/i.components*i.byteLength;case jd:return o*t*3/i.components*i.byteLength;case yn:return o*t*4/i.components*i.byteLength;case oc:return o*t*4/i.components*i.byteLength;case wa:case Ea:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case ol:case rl:return Math.max(o,16)*Math.max(t,8)/4;case sl:case al:return Math.max(o,8)*Math.max(t,8)/2;case ll:case cl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case El:case Tl:case Al:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Pl:case Ll:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p0(o){switch(o){case On:case Vd:return{byteLength:1,components:1};case yo:case Wd:case si:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Gi:case Jl:case dn:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);function Su(){let o=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=o.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(i),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function m0(o){const t=new WeakMap;function e(r,c){const l=r.array,h=r.usage,d=l.byteLength,u=o.createBuffer();o.bindBuffer(c,u),o.bufferData(c,l,h),r.onUploadCallback();let f;if(l instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=o.HALF_FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=o.SHORT;else if(l instanceof Uint32Array)f=o.UNSIGNED_INT;else if(l instanceof Int32Array)f=o.INT;else if(l instanceof Int8Array)f=o.BYTE;else if(l instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,c,l){const h=c.array,d=c.updateRanges;if(o.bindBuffer(l,r),d.length===0)o.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];o.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(o.deleteBuffer(c.buffer),t.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:i,remove:s,update:a}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:g0,alphahash_pars_fragment:x0,alphamap_fragment:v0,alphamap_pars_fragment:_0,alphatest_fragment:M0,alphatest_pars_fragment:y0,aomap_fragment:S0,aomap_pars_fragment:b0,batching_pars_vertex:w0,batching_vertex:E0,begin_vertex:T0,beginnormal_vertex:A0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:P0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:N0,color_fragment:U0,color_pars_fragment:k0,color_pars_vertex:F0,color_vertex:B0,common:O0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:H0,displacementmap_pars_vertex:G0,displacementmap_vertex:V0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:j0,envmap_common_pars_fragment:K0,envmap_pars_fragment:$0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:lm,envmap_vertex:Q0,fog_vertex:J0,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:rm,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:dm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:ym,map_fragment:Sm,map_pars_fragment:bm,map_particle_fragment:wm,map_particle_pars_fragment:Em,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Im,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:km,normal_vertex:Fm,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Vm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Qm,shadowmap_vertex:Jm,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:rg,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:dg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:_g,cube_frag:Mg,depth_vert:yg,depth_frag:Sg,distanceRGBA_vert:bg,distanceRGBA_frag:wg,equirect_vert:Eg,equirect_frag:Tg,linedashed_vert:Ag,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Lg,meshlambert_frag:Ig,meshmatcap_vert:Dg,meshmatcap_frag:Ng,meshnormal_vert:Ug,meshnormal_frag:kg,meshphong_vert:Fg,meshphong_frag:Bg,meshphysical_vert:Og,meshphysical_frag:zg,meshtoon_vert:Hg,meshtoon_frag:Gg,points_vert:Vg,points_frag:Wg,shadow_vert:Xg,shadow_frag:qg,sprite_vert:Yg,sprite_frag:jg},xt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},kn={basic:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:$e([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:$e([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:$e([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:$e([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:$e([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:$e([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:$e([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:$e([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:$e([xt.common,xt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:$e([xt.lights,xt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};kn.physical={uniforms:$e([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const ca={r:0,b:0,g:0},Pi=new fn,Kg=new qt;function $g(o,t,e,n,i,s,a){const r=new gt(0);let c=s===!0?0:1,l,h,d=null,u=0,f=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1;const T=m(y);T===null?p(r,c):T&&T.isColor&&(p(T,1),M=!0);const E=o.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(o.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function g(y,M){const T=m(M);T&&(T.isCubeTexture||T.mapping===Ha)?(h===void 0&&(h=new q(new He(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Ns(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Pi.copy(M.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(Pi)),h.material.toneMapped=oe.getTransfer(T.colorSpace)!==xe,(d!==T||u!==T.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,d=T,u=T.version,f=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new q(new we(2,2),new Je({name:"BackgroundMaterial",uniforms:Ns(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=oe.getTransfer(T.colorSpace)!==xe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||f!==o.toneMapping)&&(l.material.needsUpdate=!0,d=T,u=T.version,f=o.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(ca,iu(o)),n.buffers.color.setClear(ca.r,ca.g,ca.b,M,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,M=1){r.set(y),c=M,p(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(r,c)},render:x,addToRenderList:g,dispose:v}}function Zg(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function r(b,P,D,F,O){let H=!1;const V=d(F,D,P);s!==V&&(s=V,l(s.object)),H=f(b,F,D,O),H&&m(b,F,D,O),O!==null&&t.update(O,o.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(b,P,D,F),O!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return o.createVertexArray()}function l(b){return o.bindVertexArray(b)}function h(b){return o.deleteVertexArray(b)}function d(b,P,D){const F=D.wireframe===!0;let O=n[b.id];O===void 0&&(O={},n[b.id]=O);let H=O[P.id];H===void 0&&(H={},O[P.id]=H);let V=H[F];return V===void 0&&(V=u(c()),H[F]=V),V}function u(b){const P=[],D=[],F=[];for(let O=0;O<e;O++)P[O]=0,D[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,P,D,F){const O=s.attributes,H=P.attributes;let V=0;const Z=D.getAttributes();for(const z in Z)if(Z[z].location>=0){const st=O[z];let et=H[z];if(et===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),st===void 0||st.attribute!==et||et&&st.data!==et.data)return!0;V++}return s.attributesNum!==V||s.index!==F}function m(b,P,D,F){const O={},H=P.attributes;let V=0;const Z=D.getAttributes();for(const z in Z)if(Z[z].location>=0){let st=H[z];st===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(st=b.instanceColor));const et={};et.attribute=st,st&&st.data&&(et.data=st.data),O[z]=et,V++}s.attributes=O,s.attributesNum=V,s.index=F}function x(){const b=s.newAttributes;for(let P=0,D=b.length;P<D;P++)b[P]=0}function g(b){p(b,0)}function p(b,P){const D=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;D[b]=1,F[b]===0&&(o.enableVertexAttribArray(b),F[b]=1),O[b]!==P&&(o.vertexAttribDivisor(b,P),O[b]=P)}function v(){const b=s.newAttributes,P=s.enabledAttributes;for(let D=0,F=P.length;D<F;D++)P[D]!==b[D]&&(o.disableVertexAttribArray(D),P[D]=0)}function y(b,P,D,F,O,H,V){V===!0?o.vertexAttribIPointer(b,P,D,O,H):o.vertexAttribPointer(b,P,D,F,O,H)}function M(b,P,D,F){x();const O=F.attributes,H=D.getAttributes(),V=P.defaultAttributeValues;for(const Z in H){const z=H[Z];if(z.location>=0){let nt=O[Z];if(nt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),nt!==void 0){const st=nt.normalized,et=nt.itemSize,wt=t.get(nt);if(wt===void 0)continue;const Wt=wt.buffer,kt=wt.type,St=wt.bytesPerElement,j=kt===o.INT||kt===o.UNSIGNED_INT||nt.gpuType===Jl;if(nt.isInterleavedBufferAttribute){const J=nt.data,Mt=J.stride,Ft=nt.offset;if(J.isInstancedInterleavedBuffer){for(let G=0;G<z.locationSize;G++)p(z.location+G,J.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let G=0;G<z.locationSize;G++)g(z.location+G);o.bindBuffer(o.ARRAY_BUFFER,Wt);for(let G=0;G<z.locationSize;G++)y(z.location+G,et/z.locationSize,kt,st,Mt*St,(Ft+et/z.locationSize*G)*St,j)}else{if(nt.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)p(z.location+J,nt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let J=0;J<z.locationSize;J++)g(z.location+J);o.bindBuffer(o.ARRAY_BUFFER,Wt);for(let J=0;J<z.locationSize;J++)y(z.location+J,et/z.locationSize,kt,st,et*St,et/z.locationSize*J*St,j)}}else if(V!==void 0){const st=V[Z];if(st!==void 0)switch(st.length){case 2:o.vertexAttrib2fv(z.location,st);break;case 3:o.vertexAttrib3fv(z.location,st);break;case 4:o.vertexAttrib4fv(z.location,st);break;default:o.vertexAttrib1fv(z.location,st)}}}}v()}function T(){C();for(const b in n){const P=n[b];for(const D in P){const F=P[D];for(const O in F)h(F[O].object),delete F[O];delete P[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const D in P){const F=P[D];for(const O in F)h(F[O].object),delete F[O];delete P[D]}delete n[b.id]}function R(b){for(const P in n){const D=n[P];if(D[b.id]===void 0)continue;const F=D[b.id];for(const O in F)h(F[O].object),delete F[O];delete D[b.id]}}function C(){_(),a=!0,s!==i&&(s=i,l(s.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:C,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Qg(o,t,e){let n;function i(l){n=l}function s(l,h){o.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(o.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function r(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function Jg(o,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=o.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==yn&&n.convert(R)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const C=R===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==On&&n.convert(R)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==dn&&!C)}function c(R){if(R==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_TEXTURE_SIZE),g=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),v=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),M=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:T,maxSamples:E}}function t1(o){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Fi,r=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=o.get(d);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{const v=s?0:n,y=v*4;let M=p.clippingState||null;c.value=M,M=h(m,u,y,f);for(let T=0;T!==y;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=f+x*4,v=u.matrixWorldInverse;r.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=f;y!==x;++y,M+=4)a.copy(d[y]).applyMatrix4(v,r),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function e1(o){let t=new WeakMap;function e(a,r){return r===nl?a.mapping=Ls:r===il&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===nl||r===il)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ap(c.height);return l.fromEquirectangularTexture(o,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ys=4,Ah=[.125,.215,.35,.446,.526,.582],zi=20,br=new Ga,Rh=new gt;let wr=null,Er=0,Tr=0,Ar=!1;const Bi=(1+Math.sqrt(5))/2,ps=1/Bi,Ch=[new S(-Bi,ps,0),new S(Bi,ps,0),new S(-ps,0,Bi),new S(ps,0,Bi),new S(0,Bi,-ps),new S(0,Bi,ps),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],n1=new S;class Bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:r=n1}=s;wr=this._renderer.getRenderTarget(),Er=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,r),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wr,Er,Tr),this._renderer.xr.enabled=Ar,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wr=this._renderer.getRenderTarget(),Er=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:si,format:yn,colorSpace:tn,depthBuffer:!1},i=Ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i1(s)),this._blurMaterial=s1(s,t,e)}return i}_compileMaterial(t){const e=new q(this._lodPlanes[0],t);this._renderer.compile(e,br)}_sceneToCubeUV(t,e,n,i,s){const c=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Rh),d.toneMapping=Bn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const x=new Oe({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new q(new He,x);let p=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(Rh),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));const T=this._cubeSize;ha(i,M*T,y>2?T:0,T,T),d.setRenderTarget(i),p&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ls||t.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new q(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const c=this._cubeSize;ha(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,br)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Ch[(i-s-1)%Ch.length];this._blur(t,s-1,s,a,r)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,r){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new q(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*zi-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):zi;g>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);const p=[];let v=0;for(let R=0;R<zi;++R){const C=R/x,_=Math.exp(-C*C/2);p.push(_),R===0?v+=_:R<g&&(v+=2*_)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const M=this._sizeLods[i],T=3*M*(i>y-ys?i-y+ys:0),E=4*(this._cubeSize-M);ha(e,T,E,3*M,2*M),c.setRenderTarget(e),c.render(d,br)}}function i1(o){const t=[],e=[],n=[];let i=o;const s=o-ys+1+Ah.length;for(let a=0;a<s;a++){const r=Math.pow(2,i);e.push(r);let c=1/r;a>o-ys?c=Ah[a-o+ys-1]:a===0&&(c=0),n.push(c);const l=1/(r-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),y=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,C=E>2?0:-1,_=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(_,x*m*E),y.set(u,g*m*E);const b=[E,E,E,E,E,E];M.set(b,p*m*E)}const T=new Te;T.setAttribute("position",new le(v,x)),T.setAttribute("uv",new le(y,g)),T.setAttribute("faceIndex",new le(M,p)),t.push(T),i>ys&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ph(o,t,e){const n=new un(o,t,e);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(o,t,e,n,i){o.viewport.set(t,e,n,i),o.scissor.set(t,e,n,i)}function s1(o,t,e){const n=new Float32Array(zi),i=new S(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Lh(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ih(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function o1(o){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===nl||c===il,h=c===Ls||c===Is;if(l||h){let d=t.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Bl(o)),d=l?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Bl(o)),d=l?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function i(r){let c=0;const l=6;for(let h=0;h<l;h++)r[h]!==void 0&&c++;return c===l}function s(r){const c=r.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function a1(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function r1(o,t,e,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],o.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let y=0,M=v.length;y<M;y+=3){const T=v[y+0],E=v[y+1],R=v[y+2];u.push(T,E,E,R,R,T)}}else if(m!==void 0){const v=m.array;x=m.version;for(let y=0,M=v.length/3-1;y<M;y+=3){const T=y+0,E=y+1,R=y+2;u.push(T,E,E,R,R,T)}}else return;const g=new(Qd(u)?nu:eu)(u,1);g.version=x;const p=s.get(d);p&&t.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:r,update:c,getWireframeAttribute:h}}function l1(o,t,e){let n;function i(u){n=u}let s,a;function r(u){s=u.type,a=u.bytesPerElement}function c(u,f){o.drawElements(n,f,s,u*a),e.update(f,n,1)}function l(u,f,m){m!==0&&(o.drawElementsInstanced(n,f,s,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function c1(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,r){switch(e.calls++,a){case o.TRIANGLES:e.triangles+=r*(s/3);break;case o.LINES:e.lines+=r*(s/2);break;case o.LINE_STRIP:e.lines+=r*(s-1);break;case o.LINE_LOOP:e.lines+=r*s;break;case o.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function h1(o,t,e){const n=new WeakMap,i=new ce;function s(a,r,c){const l=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(r);if(u===void 0||u.count!==d){let b=function(){C.dispose(),n.delete(r),r.removeEventListener("dispose",b)};var f=b;u!==void 0&&u.texture.dispose();const m=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],v=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let M=0;m===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let T=r.attributes.position.count*M,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const R=new Float32Array(T*E*4*d),C=new Jd(R,T,E,d);C.type=dn,C.needsUpdate=!0;const _=M*4;for(let P=0;P<d;P++){const D=p[P],F=v[P],O=y[P],H=T*E*4*P;for(let V=0;V<D.count;V++){const Z=V*_;m===!0&&(i.fromBufferAttribute(D,V),R[H+Z+0]=i.x,R[H+Z+1]=i.y,R[H+Z+2]=i.z,R[H+Z+3]=0),x===!0&&(i.fromBufferAttribute(F,V),R[H+Z+4]=i.x,R[H+Z+5]=i.y,R[H+Z+6]=i.z,R[H+Z+7]=0),g===!0&&(i.fromBufferAttribute(O,V),R[H+Z+8]=i.x,R[H+Z+9]=i.y,R[H+Z+10]=i.z,R[H+Z+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:C,size:new dt(T,E)},n.set(r,u),r.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=r.morphTargetsRelative?1:1-m;c.getUniforms().setValue(o,"morphTargetBaseInfluence",x),c.getUniforms().setValue(o,"morphTargetInfluences",l)}c.getUniforms().setValue(o,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:s}}function d1(o,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),i.get(c)!==l&&(e.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,o.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function a(){i=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const bu=new De,Dh=new fu(1,1),wu=new Jd,Eu=new dp,Tu=new au,Nh=[],Uh=[],kh=new Float32Array(16),Fh=new Float32Array(9),Bh=new Float32Array(4);function Ws(o,t,e){const n=o[0];if(n<=0||n>0)return o;const i=t*e;let s=Nh[i];if(s===void 0&&(s=new Float32Array(i),Nh[i]=s),t!==0){n.toArray(s,0);for(let a=1,r=0;a!==t;++a)r+=e,o[a].toArray(s,r)}return s}function Ne(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function Ue(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function Va(o,t){let e=Uh[t];e===void 0&&(e=new Int32Array(t),Uh[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function u1(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function f1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;o.uniform2fv(this.addr,t),Ue(e,t)}}function p1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;o.uniform3fv(this.addr,t),Ue(e,t)}}function m1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;o.uniform4fv(this.addr,t),Ue(e,t)}}function g1(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Bh.set(n),o.uniformMatrix2fv(this.addr,!1,Bh),Ue(e,n)}}function x1(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Fh.set(n),o.uniformMatrix3fv(this.addr,!1,Fh),Ue(e,n)}}function v1(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;kh.set(n),o.uniformMatrix4fv(this.addr,!1,kh),Ue(e,n)}}function _1(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function M1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;o.uniform2iv(this.addr,t),Ue(e,t)}}function y1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;o.uniform3iv(this.addr,t),Ue(e,t)}}function S1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;o.uniform4iv(this.addr,t),Ue(e,t)}}function b1(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function w1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;o.uniform2uiv(this.addr,t),Ue(e,t)}}function E1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;o.uniform3uiv(this.addr,t),Ue(e,t)}}function T1(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;o.uniform4uiv(this.addr,t),Ue(e,t)}}function A1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Dh.compareFunction=Zd,s=Dh):s=bu,e.setTexture2D(t||s,i)}function R1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Eu,i)}function C1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Tu,i)}function P1(o,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wu,i)}function L1(o){switch(o){case 5126:return u1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return M1;case 35668:case 35672:return y1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return w1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}function I1(o,t){o.uniform1fv(this.addr,t)}function D1(o,t){const e=Ws(t,this.size,2);o.uniform2fv(this.addr,e)}function N1(o,t){const e=Ws(t,this.size,3);o.uniform3fv(this.addr,e)}function U1(o,t){const e=Ws(t,this.size,4);o.uniform4fv(this.addr,e)}function k1(o,t){const e=Ws(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function F1(o,t){const e=Ws(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function B1(o,t){const e=Ws(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function O1(o,t){o.uniform1iv(this.addr,t)}function z1(o,t){o.uniform2iv(this.addr,t)}function H1(o,t){o.uniform3iv(this.addr,t)}function G1(o,t){o.uniform4iv(this.addr,t)}function V1(o,t){o.uniform1uiv(this.addr,t)}function W1(o,t){o.uniform2uiv(this.addr,t)}function X1(o,t){o.uniform3uiv(this.addr,t)}function q1(o,t){o.uniform4uiv(this.addr,t)}function Y1(o,t,e){const n=this.cache,i=t.length,s=Va(e,i);Ne(n,s)||(o.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||bu,s[a])}function j1(o,t,e){const n=this.cache,i=t.length,s=Va(e,i);Ne(n,s)||(o.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Eu,s[a])}function K1(o,t,e){const n=this.cache,i=t.length,s=Va(e,i);Ne(n,s)||(o.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Tu,s[a])}function $1(o,t,e){const n=this.cache,i=t.length,s=Va(e,i);Ne(n,s)||(o.uniform1iv(this.addr,s),Ue(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||wu,s[a])}function Z1(o){switch(o){case 5126:return I1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return k1;case 35675:return F1;case 35676:return B1;case 5124:case 35670:return O1;case 35667:case 35671:return z1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return $1}}class Q1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L1(e.type)}}class J1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z1(e.type)}}class tx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const r=i[s];r.setValue(t,e[r.id],n)}}}const Rr=/(\w+)(\])?(\[|\.)?/g;function Oh(o,t){o.seq.push(t),o.map[t.id]=t}function ex(o,t,e){const n=o.name,i=n.length;for(Rr.lastIndex=0;;){const s=Rr.exec(n),a=Rr.lastIndex;let r=s[1];const c=s[2]==="]",l=s[3];if(c&&(r=r|0),l===void 0||l==="["&&a+2===i){Oh(e,l===void 0?new Q1(r,o,t):new J1(r,o,t));break}else{let d=e.map[r];d===void 0&&(d=new tx(r),Oh(e,d)),e=d}}}class Ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);ex(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const r=e[s],c=n[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function zh(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const nx=37297;let ix=0;function sx(o,t){const e=o.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Hh=new Qt;function ox(o){oe._getMatrix(Hh,oe.workingColorSpace,o);const t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(o)){case Da:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Gh(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),s=(o.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+sx(o.getShaderSource(t),r)}else return s}function ax(o,t){const e=ox(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rx(o,t){let e;switch(t){case bf:e="Linear";break;case wf:e="Reinhard";break;case Ef:e="Cineon";break;case Ql:e="ACESFilmic";break;case Af:e="AgX";break;case Rf:e="Neutral";break;case Tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new S;function lx(){oe.getLuminanceCoefficients(da);const o=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function hx(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dx(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(t,i),a=s.name;let r=1;s.type===o.FLOAT_MAT2&&(r=2),s.type===o.FLOAT_MAT3&&(r=3),s.type===o.FLOAT_MAT4&&(r=4),e[a]={type:s.type,location:o.getAttribLocation(t,a),locationSize:r}}return e}function mo(o){return o!==""}function Vh(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wh(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(o){return o.replace(ux,px)}const fx=new Map;function px(o,t){let e=Jt[t];if(e===void 0){const n=fx.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}const mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(o){return o.replace(mx,gx)}function gx(o,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qh(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xx(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Od?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===zd?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function vx(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ls:case Is:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _x(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function Mx(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Zl:t="ENVMAP_BLENDING_MULTIPLY";break;case yf:t="ENVMAP_BLENDING_MIX";break;case Sf:t="ENVMAP_BLENDING_ADD";break}return t}function yx(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sx(o,t,e,n){const i=o.getContext(),s=e.defines;let a=e.vertexShader,r=e.fragmentShader;const c=xx(e),l=vx(e),h=_x(e),d=Mx(e),u=yx(e),f=cx(e),m=hx(s),x=i.createProgram();let g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(g=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Bn?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=Ol(a),a=Vh(a,e),a=Wh(a,e),r=Ol(r),r=Vh(r,e),r=Wh(r,e),a=Xh(a),r=Xh(r),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+g+a,M=v+p+r,T=zh(i,i.VERTEX_SHADER,y),E=zh(i,i.FRAGMENT_SHADER,M);i.attachShader(x,T),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(P){if(o.debug.checkShaderErrors){const D=i.getProgramInfoLog(x)||"",F=i.getShaderInfoLog(T)||"",O=i.getShaderInfoLog(E)||"",H=D.trim(),V=F.trim(),Z=O.trim();let z=!0,nt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,x,T,E);else{const st=Gh(i,T,"vertex"),et=Gh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+st+`
`+et)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||Z==="")&&(nt=!1);nt&&(P.diagnostics={runnable:z,programLog:H,vertexShader:{log:V,prefix:g},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(T),i.deleteShader(E),C=new Ra(i,x),_=dx(i,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,nx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}let bx=0;class wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ex(t),e.set(t,n)),n}}class Ex{constructor(t){this.id=bx++,this.code=t,this.usedTimes=0}}function Tx(o,t,e,n,i,s,a){const r=new cc,c=new wx,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,P,D,F){const O=D.fog,H=F.geometry,V=_.isMeshStandardMaterial?D.environment:null,Z=(_.isMeshStandardMaterial?e:t).get(_.envMap||V),z=Z&&Z.mapping===Ha?Z.image.height:null,nt=m[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const st=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=st!==void 0?st.length:0;let wt=0;H.morphAttributes.position!==void 0&&(wt=1),H.morphAttributes.normal!==void 0&&(wt=2),H.morphAttributes.color!==void 0&&(wt=3);let Wt,kt,St,j;if(nt){const de=kn[nt];Wt=de.vertexShader,kt=de.fragmentShader}else Wt=_.vertexShader,kt=_.fragmentShader,c.update(_),St=c.getVertexShaderID(_),j=c.getFragmentShaderID(_);const J=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Ft=F.isInstancedMesh===!0,G=F.isBatchedMesh===!0,it=!!_.map,Ct=!!_.matcap,I=!!Z,Kt=!!_.aoMap,Pt=!!_.lightMap,Nt=!!_.bumpMap,ct=!!_.normalMap,$t=!!_.displacementMap,pt=!!_.emissiveMap,yt=!!_.metalnessMap,te=!!_.roughnessMap,re=_.anisotropy>0,L=_.clearcoat>0,w=_.dispersion>0,B=_.iridescence>0,K=_.sheen>0,Q=_.transmission>0,Y=re&&!!_.anisotropyMap,Tt=L&&!!_.clearcoatMap,ut=L&&!!_.clearcoatNormalMap,Rt=L&&!!_.clearcoatRoughnessMap,Lt=B&&!!_.iridescenceMap,lt=B&&!!_.iridescenceThicknessMap,vt=K&&!!_.sheenColorMap,Gt=K&&!!_.sheenRoughnessMap,ot=!!_.specularMap,ft=!!_.specularColorMap,Yt=!!_.specularIntensityMap,N=Q&&!!_.transmissionMap,at=Q&&!!_.thicknessMap,mt=!!_.gradientMap,bt=!!_.alphaMap,rt=_.alphaTest>0,tt=!!_.alphaHash,Ut=!!_.extensions;let Zt=Bn;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Zt=o.toneMapping);const Me={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Wt,fragmentShader:kt,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:G,batchingColor:G&&F._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&F.instanceColor!==null,instancingMorph:Ft&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?o.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:tn,alphaToCoverage:!!_.alphaToCoverage,map:it,matcap:Ct,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:z,aoMap:Kt,lightMap:Pt,bumpMap:Nt,normalMap:ct,displacementMap:u&&$t,emissiveMap:pt,normalMapObjectSpace:ct&&_.normalMapType===Nf,normalMapTangentSpace:ct&&_.normalMapType===ac,metalnessMap:yt,roughnessMap:te,anisotropy:re,anisotropyMap:Y,clearcoat:L,clearcoatMap:Tt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Rt,dispersion:w,iridescence:B,iridescenceMap:Lt,iridescenceThicknessMap:lt,sheen:K,sheenColorMap:vt,sheenRoughnessMap:Gt,specularMap:ot,specularColorMap:ft,specularIntensityMap:Yt,transmission:Q,transmissionMap:N,thicknessMap:at,gradientMap:mt,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:bt,alphaTest:rt,alphaHash:tt,combine:_.combine,mapUv:it&&x(_.map.channel),aoMapUv:Kt&&x(_.aoMap.channel),lightMapUv:Pt&&x(_.lightMap.channel),bumpMapUv:Nt&&x(_.bumpMap.channel),normalMapUv:ct&&x(_.normalMap.channel),displacementMapUv:$t&&x(_.displacementMap.channel),emissiveMapUv:pt&&x(_.emissiveMap.channel),metalnessMapUv:yt&&x(_.metalnessMap.channel),roughnessMapUv:te&&x(_.roughnessMap.channel),anisotropyMapUv:Y&&x(_.anisotropyMap.channel),clearcoatMapUv:Tt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(_.sheenRoughnessMap.channel),specularMapUv:ot&&x(_.specularMap.channel),specularColorMapUv:ft&&x(_.specularColorMap.channel),specularIntensityMapUv:Yt&&x(_.specularIntensityMap.channel),transmissionMapUv:N&&x(_.transmissionMap.channel),thicknessMapUv:at&&x(_.thicknessMap.channel),alphaMapUv:bt&&x(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ct||re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(it||bt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:wt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:o.shadowMap.enabled&&P.length>0,shadowMapType:o.shadowMap.type,toneMapping:Zt,decodeVideoTexture:it&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:pt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pe,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(v(b,_),y(b,_),b.push(o.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function v(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function y(_,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),b.gradientMap&&r.enable(22),_.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),_.push(r.mask)}function M(_){const b=m[_.type];let P;if(b){const D=kn[b];P=su.clone(D.uniforms)}else P=_.uniforms;return P}function T(_,b){let P;for(let D=0,F=h.length;D<F;D++){const O=h[D];if(O.cacheKey===b){P=O,++P.usedTimes;break}}return P===void 0&&(P=new Sx(o,b,_,s),h.push(P)),P}function E(_){if(--_.usedTimes===0){const b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function R(_){c.remove(_)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:C}}function Ax(){let o=new WeakMap;function t(a){return o.has(a)}function e(a){let r=o.get(a);return r===void 0&&(r={},o.set(a,r)),r}function n(a){o.delete(a)}function i(a,r,c){o.get(a)[r]=c}function s(){o=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Rx(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Yh(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function jh(){const o=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,m,x,g){let p=o[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},o[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function r(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Rx),n.length>1&&n.sort(u||Yh),i.length>1&&i.sort(u||Yh)}function h(){for(let d=t,u=o.length;d<u;d++){const f=o[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:r,unshift:c,finish:h,sort:l}}function Cx(){let o=new WeakMap;function t(n,i){const s=o.get(n);let a;return s===void 0?(a=new jh,o.set(n,[a])):i>=s.length?(a=new jh,s.push(a)):a=s[i],a}function e(){o=new WeakMap}return{get:t,dispose:e}}function Px(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new gt};break;case"SpotLight":e={position:new S,direction:new S,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new S,halfWidth:new S,halfHeight:new S};break}return o[t.id]=e,e}}}function Lx(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let Ix=0;function Dx(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function Nx(o){const t=new Px,e=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new S);const i=new S,s=new qt,a=new qt;function r(l){let h=0,d=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,y=0,M=0,T=0,E=0,R=0;l.sort(Dx);for(let _=0,b=l.length;_<b;_++){const P=l[_],D=P.color,F=P.intensity,O=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*F,d+=D.g*F,u+=D.b*F;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],F);R++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,z=e.get(P);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=V,f++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(D).multiplyScalar(F),V.distance=O,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[x]=V;const Z=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,Z.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=H,M++}x++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(D).multiplyScalar(F),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=V,g++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const Z=P.shadow,z=e.get(P);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,z.shadowCameraNear=Z.camera.near,z.shadowCameraFar=Z.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=V,m++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(F),V.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}g>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==M||C.numSpotMaps!==T||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=M,C.numSpotMaps=T,C.numLightProbes=R,n.version=Ix++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const y=l[p];if(y.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),d++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:r,setupView:c,state:n}}function Kh(o){const t=new Nx(o),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function r(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:r,setupLightsView:c,pushLight:s,pushShadow:a}}function Ux(o){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let r;return a===void 0?(r=new Kh(o),t.set(i,[r])):s>=a.length?(r=new Kh(o),a.push(r)):r=a[s],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fx=`uniform sampler2D shadow_pass;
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
}`;function Bx(o,t,e){let n=new pc;const i=new dt,s=new dt,a=new ce,r=new Fp({depthPacking:Df}),c=new Bp,l={},h=e.maxTextureSize,d={[ii]:Ze,[Ze]:ii,[Pe]:Pe},u=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:kx,fragmentShader:Fx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Te;m.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new q(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Od;let p=this.type;this.render=function(E,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const _=o.getRenderTarget(),b=o.getActiveCubeFace(),P=o.getActiveMipmapLevel(),D=o.state;D.setBlending(ei),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=p!==Kn&&this.type===Kn,O=p===Kn&&this.type!==Kn;for(let H=0,V=E.length;H<V;H++){const Z=E[H],z=Z.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const nt=z.getFrameExtents();if(i.multiply(nt),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/nt.x),i.x=s.x*nt.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/nt.y),i.y=s.y*nt.y,z.mapSize.y=s.y)),z.map===null||F===!0||O===!0){const et=this.type!==Kn?{minFilter:Qe,magFilter:Qe}:{};z.map!==null&&z.map.dispose(),z.map=new un(i.x,i.y,et),z.map.texture.name=Z.name+".shadowMap",z.camera.updateProjectionMatrix()}o.setRenderTarget(z.map),o.clear();const st=z.getViewportCount();for(let et=0;et<st;et++){const wt=z.getViewport(et);a.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),D.viewport(a),z.updateMatrices(Z,et),n=z.getFrustum(),M(R,C,z.camera,Z,this.type)}z.isPointLightShadow!==!0&&this.type===Kn&&v(z,C),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,o.setRenderTarget(_,b,P)};function v(E,R){const C=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new un(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,o.setRenderTarget(E.mapPass),o.clear(),o.renderBufferDirect(R,null,C,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,o.setRenderTarget(E.map),o.clear(),o.renderBufferDirect(R,null,C,f,x,null)}function y(E,R,C,_){let b=null;const P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?c:r,o.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=b.uuid,F=R.uuid;let O=l[D];O===void 0&&(O={},l[D]=O);let H=O[F];H===void 0&&(H=b.clone(),O[F]=H,R.addEventListener("dispose",T)),b=H}if(b.visible=R.visible,b.wireframe=R.wireframe,_===Kn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=o.properties.get(b);D.light=C}return b}function M(E,R,C,_,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Kn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const F=t.update(E),O=E.material;if(Array.isArray(O)){const H=F.groups;for(let V=0,Z=H.length;V<Z;V++){const z=H[V],nt=O[z.materialIndex];if(nt&&nt.visible){const st=y(E,nt,_,b);E.onBeforeShadow(o,E,R,C,F,st,z),o.renderBufferDirect(C,null,F,st,E,z),E.onAfterShadow(o,E,R,C,F,st,z)}}}else if(O.visible){const H=y(E,O,_,b);E.onBeforeShadow(o,E,R,C,F,H,null),o.renderBufferDirect(C,null,F,H,E,null),E.onAfterShadow(o,E,R,C,F,H,null)}}const D=E.children;for(let F=0,O=D.length;F<O;F++)M(D[F],R,C,_,b)}function T(E){E.target.removeEventListener("dispose",T);for(const C in l){const _=l[C],b=E.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}const Ox={[Kr]:$r,[Zr]:tl,[Qr]:el,[Ps]:Jr,[$r]:Kr,[tl]:Zr,[el]:Qr,[Jr]:Ps};function zx(o,t){function e(){let N=!1;const at=new ce;let mt=null;const bt=new ce(0,0,0,0);return{setMask:function(rt){mt!==rt&&!N&&(o.colorMask(rt,rt,rt,rt),mt=rt)},setLocked:function(rt){N=rt},setClear:function(rt,tt,Ut,Zt,Me){Me===!0&&(rt*=Zt,tt*=Zt,Ut*=Zt),at.set(rt,tt,Ut,Zt),bt.equals(at)===!1&&(o.clearColor(rt,tt,Ut,Zt),bt.copy(at))},reset:function(){N=!1,mt=null,bt.set(-1,0,0,0)}}}function n(){let N=!1,at=!1,mt=null,bt=null,rt=null;return{setReversed:function(tt){if(at!==tt){const Ut=t.get("EXT_clip_control");tt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),at=tt;const Zt=rt;rt=null,this.setClear(Zt)}},getReversed:function(){return at},setTest:function(tt){tt?J(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(tt){mt!==tt&&!N&&(o.depthMask(tt),mt=tt)},setFunc:function(tt){if(at&&(tt=Ox[tt]),bt!==tt){switch(tt){case Kr:o.depthFunc(o.NEVER);break;case $r:o.depthFunc(o.ALWAYS);break;case Zr:o.depthFunc(o.LESS);break;case Ps:o.depthFunc(o.LEQUAL);break;case Qr:o.depthFunc(o.EQUAL);break;case Jr:o.depthFunc(o.GEQUAL);break;case tl:o.depthFunc(o.GREATER);break;case el:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}bt=tt}},setLocked:function(tt){N=tt},setClear:function(tt){rt!==tt&&(at&&(tt=1-tt),o.clearDepth(tt),rt=tt)},reset:function(){N=!1,mt=null,bt=null,rt=null,at=!1}}}function i(){let N=!1,at=null,mt=null,bt=null,rt=null,tt=null,Ut=null,Zt=null,Me=null;return{setTest:function(de){N||(de?J(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(de){at!==de&&!N&&(o.stencilMask(de),at=de)},setFunc:function(de,Gn,Dn){(mt!==de||bt!==Gn||rt!==Dn)&&(o.stencilFunc(de,Gn,Dn),mt=de,bt=Gn,rt=Dn)},setOp:function(de,Gn,Dn){(tt!==de||Ut!==Gn||Zt!==Dn)&&(o.stencilOp(de,Gn,Dn),tt=de,Ut=Gn,Zt=Dn)},setLocked:function(de){N=de},setClear:function(de){Me!==de&&(o.clearStencil(de),Me=de)},reset:function(){N=!1,at=null,mt=null,bt=null,rt=null,tt=null,Ut=null,Zt=null,Me=null}}}const s=new e,a=new n,r=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,M=null,T=null,E=null,R=new gt(0,0,0),C=0,_=!1,b=null,P=null,D=null,F=null,O=null;const H=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const z=o.getParameter(o.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=Z>=2);let nt=null,st={};const et=o.getParameter(o.SCISSOR_BOX),wt=o.getParameter(o.VIEWPORT),Wt=new ce().fromArray(et),kt=new ce().fromArray(wt);function St(N,at,mt,bt){const rt=new Uint8Array(4),tt=o.createTexture();o.bindTexture(N,tt),o.texParameteri(N,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(N,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ut=0;Ut<mt;Ut++)N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY?o.texImage3D(at,0,o.RGBA,1,1,bt,0,o.RGBA,o.UNSIGNED_BYTE,rt):o.texImage2D(at+Ut,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,rt);return tt}const j={};j[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),j[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),j[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),r.setClear(0),J(o.DEPTH_TEST),a.setFunc(Ps),Nt(!1),ct(Lc),J(o.CULL_FACE),Kt(ei);function J(N){h[N]!==!0&&(o.enable(N),h[N]=!0)}function Mt(N){h[N]!==!1&&(o.disable(N),h[N]=!1)}function Ft(N,at){return d[N]!==at?(o.bindFramebuffer(N,at),d[N]=at,N===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=at),N===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=at),!0):!1}function G(N,at){let mt=f,bt=!1;if(N){mt=u.get(at),mt===void 0&&(mt=[],u.set(at,mt));const rt=N.textures;if(mt.length!==rt.length||mt[0]!==o.COLOR_ATTACHMENT0){for(let tt=0,Ut=rt.length;tt<Ut;tt++)mt[tt]=o.COLOR_ATTACHMENT0+tt;mt.length=rt.length,bt=!0}}else mt[0]!==o.BACK&&(mt[0]=o.BACK,bt=!0);bt&&o.drawBuffers(mt)}function it(N){return m!==N?(o.useProgram(N),m=N,!0):!1}const Ct={[Oi]:o.FUNC_ADD,[sf]:o.FUNC_SUBTRACT,[of]:o.FUNC_REVERSE_SUBTRACT};Ct[af]=o.MIN,Ct[rf]=o.MAX;const I={[lf]:o.ZERO,[cf]:o.ONE,[hf]:o.SRC_COLOR,[Yr]:o.SRC_ALPHA,[gf]:o.SRC_ALPHA_SATURATE,[pf]:o.DST_COLOR,[uf]:o.DST_ALPHA,[df]:o.ONE_MINUS_SRC_COLOR,[jr]:o.ONE_MINUS_SRC_ALPHA,[mf]:o.ONE_MINUS_DST_COLOR,[ff]:o.ONE_MINUS_DST_ALPHA,[xf]:o.CONSTANT_COLOR,[vf]:o.ONE_MINUS_CONSTANT_COLOR,[_f]:o.CONSTANT_ALPHA,[Mf]:o.ONE_MINUS_CONSTANT_ALPHA};function Kt(N,at,mt,bt,rt,tt,Ut,Zt,Me,de){if(N===ei){x===!0&&(Mt(o.BLEND),x=!1);return}if(x===!1&&(J(o.BLEND),x=!0),N!==nf){if(N!==g||de!==_){if((p!==Oi||M!==Oi)&&(o.blendEquation(o.FUNC_ADD),p=Oi,M=Oi),de)switch(N){case Ss:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case nn:o.blendFunc(o.ONE,o.ONE);break;case Ic:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Dc:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ss:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case nn:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Ic:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,T=null,E=null,R.set(0,0,0),C=0,g=N,_=de}return}rt=rt||at,tt=tt||mt,Ut=Ut||bt,(at!==p||rt!==M)&&(o.blendEquationSeparate(Ct[at],Ct[rt]),p=at,M=rt),(mt!==v||bt!==y||tt!==T||Ut!==E)&&(o.blendFuncSeparate(I[mt],I[bt],I[tt],I[Ut]),v=mt,y=bt,T=tt,E=Ut),(Zt.equals(R)===!1||Me!==C)&&(o.blendColor(Zt.r,Zt.g,Zt.b,Me),R.copy(Zt),C=Me),g=N,_=!1}function Pt(N,at){N.side===Pe?Mt(o.CULL_FACE):J(o.CULL_FACE);let mt=N.side===Ze;at&&(mt=!mt),Nt(mt),N.blending===Ss&&N.transparent===!1?Kt(ei):Kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const bt=N.stencilWrite;r.setTest(bt),bt&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?J(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(N){b!==N&&(N?o.frontFace(o.CW):o.frontFace(o.CCW),b=N)}function ct(N){N!==tf?(J(o.CULL_FACE),N!==P&&(N===Lc?o.cullFace(o.BACK):N===ef?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),P=N}function $t(N){N!==D&&(V&&o.lineWidth(N),D=N)}function pt(N,at,mt){N?(J(o.POLYGON_OFFSET_FILL),(F!==at||O!==mt)&&(o.polygonOffset(at,mt),F=at,O=mt)):Mt(o.POLYGON_OFFSET_FILL)}function yt(N){N?J(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function te(N){N===void 0&&(N=o.TEXTURE0+H-1),nt!==N&&(o.activeTexture(N),nt=N)}function re(N,at,mt){mt===void 0&&(nt===null?mt=o.TEXTURE0+H-1:mt=nt);let bt=st[mt];bt===void 0&&(bt={type:void 0,texture:void 0},st[mt]=bt),(bt.type!==N||bt.texture!==at)&&(nt!==mt&&(o.activeTexture(mt),nt=mt),o.bindTexture(N,at||j[N]),bt.type=N,bt.texture=at)}function L(){const N=st[nt];N!==void 0&&N.type!==void 0&&(o.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{o.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{o.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{o.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{o.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{o.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{o.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{o.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{o.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{o.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{o.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(N){Wt.equals(N)===!1&&(o.scissor(N.x,N.y,N.z,N.w),Wt.copy(N))}function Gt(N){kt.equals(N)===!1&&(o.viewport(N.x,N.y,N.z,N.w),kt.copy(N))}function ot(N,at){let mt=l.get(at);mt===void 0&&(mt=new WeakMap,l.set(at,mt));let bt=mt.get(N);bt===void 0&&(bt=o.getUniformBlockIndex(at,N.name),mt.set(N,bt))}function ft(N,at){const bt=l.get(at).get(N);c.get(at)!==bt&&(o.uniformBlockBinding(at,bt,N.__bindingPointIndex),c.set(at,bt))}function Yt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),a.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},nt=null,st={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,M=null,T=null,E=null,R=new gt(0,0,0),C=0,_=!1,b=null,P=null,D=null,F=null,O=null,Wt.set(0,0,o.canvas.width,o.canvas.height),kt.set(0,0,o.canvas.width,o.canvas.height),s.reset(),a.reset(),r.reset()}return{buffers:{color:s,depth:a,stencil:r},enable:J,disable:Mt,bindFramebuffer:Ft,drawBuffers:G,useProgram:it,setBlending:Kt,setMaterial:Pt,setFlipSided:Nt,setCullFace:ct,setLineWidth:$t,setPolygonOffset:pt,setScissorTest:yt,activeTexture:te,bindTexture:re,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:Lt,texImage3D:lt,updateUBOMapping:ot,uniformBlockBinding:ft,texStorage2D:ut,texStorage3D:Rt,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Tt,scissor:vt,viewport:Gt,reset:Yt}}function Hx(o,t,e,n,i,s,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return f?new OffscreenCanvas(L,w):Ao("canvas")}function x(L,w,B){let K=1;const Q=re(L);if((Q.width>B||Q.height>B)&&(K=B/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Y=Math.floor(K*Q.width),Tt=Math.floor(K*Q.height);d===void 0&&(d=m(Y,Tt));const ut=w?m(Y,Tt):d;return ut.width=Y,ut.height=Tt,ut.getContext("2d").drawImage(L,0,0,Y,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Tt+")."),ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){o.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(L,w,B,K,Q=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=w;if(w===o.RED&&(B===o.FLOAT&&(Y=o.R32F),B===o.HALF_FLOAT&&(Y=o.R16F),B===o.UNSIGNED_BYTE&&(Y=o.R8)),w===o.RED_INTEGER&&(B===o.UNSIGNED_BYTE&&(Y=o.R8UI),B===o.UNSIGNED_SHORT&&(Y=o.R16UI),B===o.UNSIGNED_INT&&(Y=o.R32UI),B===o.BYTE&&(Y=o.R8I),B===o.SHORT&&(Y=o.R16I),B===o.INT&&(Y=o.R32I)),w===o.RG&&(B===o.FLOAT&&(Y=o.RG32F),B===o.HALF_FLOAT&&(Y=o.RG16F),B===o.UNSIGNED_BYTE&&(Y=o.RG8)),w===o.RG_INTEGER&&(B===o.UNSIGNED_BYTE&&(Y=o.RG8UI),B===o.UNSIGNED_SHORT&&(Y=o.RG16UI),B===o.UNSIGNED_INT&&(Y=o.RG32UI),B===o.BYTE&&(Y=o.RG8I),B===o.SHORT&&(Y=o.RG16I),B===o.INT&&(Y=o.RG32I)),w===o.RGB_INTEGER&&(B===o.UNSIGNED_BYTE&&(Y=o.RGB8UI),B===o.UNSIGNED_SHORT&&(Y=o.RGB16UI),B===o.UNSIGNED_INT&&(Y=o.RGB32UI),B===o.BYTE&&(Y=o.RGB8I),B===o.SHORT&&(Y=o.RGB16I),B===o.INT&&(Y=o.RGB32I)),w===o.RGBA_INTEGER&&(B===o.UNSIGNED_BYTE&&(Y=o.RGBA8UI),B===o.UNSIGNED_SHORT&&(Y=o.RGBA16UI),B===o.UNSIGNED_INT&&(Y=o.RGBA32UI),B===o.BYTE&&(Y=o.RGBA8I),B===o.SHORT&&(Y=o.RGBA16I),B===o.INT&&(Y=o.RGBA32I)),w===o.RGB&&(B===o.UNSIGNED_INT_5_9_9_9_REV&&(Y=o.RGB9_E5),B===o.UNSIGNED_INT_10F_11F_11F_REV&&(Y=o.R11F_G11F_B10F)),w===o.RGBA){const Tt=Q?Da:oe.getTransfer(K);B===o.FLOAT&&(Y=o.RGBA32F),B===o.HALF_FLOAT&&(Y=o.RGBA16F),B===o.UNSIGNED_BYTE&&(Y=Tt===xe?o.SRGB8_ALPHA8:o.RGBA8),B===o.UNSIGNED_SHORT_4_4_4_4&&(Y=o.RGBA4),B===o.UNSIGNED_SHORT_5_5_5_1&&(Y=o.RGB5_A1)}return(Y===o.R16F||Y===o.R32F||Y===o.RG16F||Y===o.RG32F||Y===o.RGBA16F||Y===o.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(L,w){let B;return L?w===null||w===Gi||w===So?B=o.DEPTH24_STENCIL8:w===dn?B=o.DEPTH32F_STENCIL8:w===yo&&(B=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===So?B=o.DEPTH_COMPONENT24:w===dn?B=o.DEPTH_COMPONENT32F:w===yo&&(B=o.DEPTH_COMPONENT16),B}function T(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qe&&L.minFilter!==Ve?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){const w=L.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&h.delete(w)}function R(L){const w=L.target;w.removeEventListener("dispose",R),b(w)}function C(L){const w=n.get(L);if(w.__webglInit===void 0)return;const B=L.source,K=u.get(B);if(K){const Q=K[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(L),Object.keys(K).length===0&&u.delete(B)}n.remove(L)}function _(L){const w=n.get(L);o.deleteTexture(w.__webglTexture);const B=L.source,K=u.get(B);delete K[w.__cacheKey],a.memory.textures--}function b(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let Q=0;Q<w.__webglFramebuffer[K].length;Q++)o.deleteFramebuffer(w.__webglFramebuffer[K][Q]);else o.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)o.deleteFramebuffer(w.__webglFramebuffer[K]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=L.textures;for(let K=0,Q=B.length;K<Q;K++){const Y=n.get(B[K]);Y.__webglTexture&&(o.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[K])}n.remove(L)}let P=0;function D(){P=0}function F(){const L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function O(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function H(L,w){const B=n.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&B.__version!==L.version){const K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(B,L,w);return}}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,B.__webglTexture,o.TEXTURE0+w)}function V(L,w){const B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){j(B,L,w);return}e.bindTexture(o.TEXTURE_2D_ARRAY,B.__webglTexture,o.TEXTURE0+w)}function Z(L,w){const B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){j(B,L,w);return}e.bindTexture(o.TEXTURE_3D,B.__webglTexture,o.TEXTURE0+w)}function z(L,w){const B=n.get(L);if(L.version>0&&B.__version!==L.version){J(B,L,w);return}e.bindTexture(o.TEXTURE_CUBE_MAP,B.__webglTexture,o.TEXTURE0+w)}const nt={[sn]:o.REPEAT,[vi]:o.CLAMP_TO_EDGE,[Ia]:o.MIRRORED_REPEAT},st={[Qe]:o.NEAREST,[Gd]:o.NEAREST_MIPMAP_NEAREST,[po]:o.NEAREST_MIPMAP_LINEAR,[Ve]:o.LINEAR,[ba]:o.LINEAR_MIPMAP_NEAREST,[Jn]:o.LINEAR_MIPMAP_LINEAR},et={[Uf]:o.NEVER,[Hf]:o.ALWAYS,[kf]:o.LESS,[Zd]:o.LEQUAL,[Ff]:o.EQUAL,[zf]:o.GEQUAL,[Bf]:o.GREATER,[Of]:o.NOTEQUAL};function wt(L,w){if(w.type===dn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ve||w.magFilter===ba||w.magFilter===po||w.magFilter===Jn||w.minFilter===Ve||w.minFilter===ba||w.minFilter===po||w.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,nt[w.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,nt[w.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,nt[w.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,st[w.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,st[w.minFilter]),w.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qe||w.minFilter!==po&&w.minFilter!==Jn||w.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Wt(L,w){let B=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",E));const K=w.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const Y=O(w);if(Y!==L.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:o.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[Y].usedTimes++;const Tt=Q[L.__cacheKey];Tt!==void 0&&(Q[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&_(w)),L.__cacheKey=Y,L.__webglTexture=Q[Y].texture}return B}function kt(L,w,B){return Math.floor(Math.floor(L/B)/w)}function St(L,w,B,K){const Y=L.updateRanges;if(Y.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,w.width,w.height,B,K,w.data);else{Y.sort((lt,vt)=>lt.start-vt.start);let Tt=0;for(let lt=1;lt<Y.length;lt++){const vt=Y[Tt],Gt=Y[lt],ot=vt.start+vt.count,ft=kt(Gt.start,w.width,4),Yt=kt(vt.start,w.width,4);Gt.start<=ot+1&&ft===Yt&&kt(Gt.start+Gt.count-1,w.width,4)===ft?vt.count=Math.max(vt.count,Gt.start+Gt.count-vt.start):(++Tt,Y[Tt]=Gt)}Y.length=Tt+1;const ut=o.getParameter(o.UNPACK_ROW_LENGTH),Rt=o.getParameter(o.UNPACK_SKIP_PIXELS),Lt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,w.width);for(let lt=0,vt=Y.length;lt<vt;lt++){const Gt=Y[lt],ot=Math.floor(Gt.start/4),ft=Math.ceil(Gt.count/4),Yt=ot%w.width,N=Math.floor(ot/w.width),at=ft,mt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,Yt),o.pixelStorei(o.UNPACK_SKIP_ROWS,N),e.texSubImage2D(o.TEXTURE_2D,0,Yt,N,at,mt,B,K,w.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,ut),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Rt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Lt)}}function j(L,w,B){let K=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=o.TEXTURE_3D);const Q=Wt(L,w),Y=w.source;e.bindTexture(K,L.__webglTexture,o.TEXTURE0+B);const Tt=n.get(Y);if(Y.version!==Tt.__version||Q===!0){e.activeTexture(o.TEXTURE0+B);const ut=oe.getPrimaries(oe.workingColorSpace),Rt=w.colorSpace===An?null:oe.getPrimaries(w.colorSpace),Lt=w.colorSpace===An||ut===Rt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let lt=x(w.image,!1,i.maxTextureSize);lt=te(w,lt);const vt=s.convert(w.format,w.colorSpace),Gt=s.convert(w.type);let ot=y(w.internalFormat,vt,Gt,w.colorSpace,w.isVideoTexture);wt(K,w);let ft;const Yt=w.mipmaps,N=w.isVideoTexture!==!0,at=Tt.__version===void 0||Q===!0,mt=Y.dataReady,bt=T(w,lt);if(w.isDepthTexture)ot=M(w.format===wo,w.type),at&&(N?e.texStorage2D(o.TEXTURE_2D,1,ot,lt.width,lt.height):e.texImage2D(o.TEXTURE_2D,0,ot,lt.width,lt.height,0,vt,Gt,null));else if(w.isDataTexture)if(Yt.length>0){N&&at&&e.texStorage2D(o.TEXTURE_2D,bt,ot,Yt[0].width,Yt[0].height);for(let rt=0,tt=Yt.length;rt<tt;rt++)ft=Yt[rt],N?mt&&e.texSubImage2D(o.TEXTURE_2D,rt,0,0,ft.width,ft.height,vt,Gt,ft.data):e.texImage2D(o.TEXTURE_2D,rt,ot,ft.width,ft.height,0,vt,Gt,ft.data);w.generateMipmaps=!1}else N?(at&&e.texStorage2D(o.TEXTURE_2D,bt,ot,lt.width,lt.height),mt&&St(w,lt,vt,Gt)):e.texImage2D(o.TEXTURE_2D,0,ot,lt.width,lt.height,0,vt,Gt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&at&&e.texStorage3D(o.TEXTURE_2D_ARRAY,bt,ot,Yt[0].width,Yt[0].height,lt.depth);for(let rt=0,tt=Yt.length;rt<tt;rt++)if(ft=Yt[rt],w.format!==yn)if(vt!==null)if(N){if(mt)if(w.layerUpdates.size>0){const Ut=Th(ft.width,ft.height,w.format,w.type);for(const Zt of w.layerUpdates){const Me=ft.data.subarray(Zt*Ut/ft.data.BYTES_PER_ELEMENT,(Zt+1)*Ut/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,rt,0,0,Zt,ft.width,ft.height,1,vt,Me)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,rt,0,0,0,ft.width,ft.height,lt.depth,vt,ft.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,rt,ot,ft.width,ft.height,lt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?mt&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,rt,0,0,0,ft.width,ft.height,lt.depth,vt,Gt,ft.data):e.texImage3D(o.TEXTURE_2D_ARRAY,rt,ot,ft.width,ft.height,lt.depth,0,vt,Gt,ft.data)}else{N&&at&&e.texStorage2D(o.TEXTURE_2D,bt,ot,Yt[0].width,Yt[0].height);for(let rt=0,tt=Yt.length;rt<tt;rt++)ft=Yt[rt],w.format!==yn?vt!==null?N?mt&&e.compressedTexSubImage2D(o.TEXTURE_2D,rt,0,0,ft.width,ft.height,vt,ft.data):e.compressedTexImage2D(o.TEXTURE_2D,rt,ot,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?mt&&e.texSubImage2D(o.TEXTURE_2D,rt,0,0,ft.width,ft.height,vt,Gt,ft.data):e.texImage2D(o.TEXTURE_2D,rt,ot,ft.width,ft.height,0,vt,Gt,ft.data)}else if(w.isDataArrayTexture)if(N){if(at&&e.texStorage3D(o.TEXTURE_2D_ARRAY,bt,ot,lt.width,lt.height,lt.depth),mt)if(w.layerUpdates.size>0){const rt=Th(lt.width,lt.height,w.format,w.type);for(const tt of w.layerUpdates){const Ut=lt.data.subarray(tt*rt/lt.data.BYTES_PER_ELEMENT,(tt+1)*rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,vt,Gt,Ut)}w.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,Gt,lt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,ot,lt.width,lt.height,lt.depth,0,vt,Gt,lt.data);else if(w.isData3DTexture)N?(at&&e.texStorage3D(o.TEXTURE_3D,bt,ot,lt.width,lt.height,lt.depth),mt&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,Gt,lt.data)):e.texImage3D(o.TEXTURE_3D,0,ot,lt.width,lt.height,lt.depth,0,vt,Gt,lt.data);else if(w.isFramebufferTexture){if(at)if(N)e.texStorage2D(o.TEXTURE_2D,bt,ot,lt.width,lt.height);else{let rt=lt.width,tt=lt.height;for(let Ut=0;Ut<bt;Ut++)e.texImage2D(o.TEXTURE_2D,Ut,ot,rt,tt,0,vt,Gt,null),rt>>=1,tt>>=1}}else if(Yt.length>0){if(N&&at){const rt=re(Yt[0]);e.texStorage2D(o.TEXTURE_2D,bt,ot,rt.width,rt.height)}for(let rt=0,tt=Yt.length;rt<tt;rt++)ft=Yt[rt],N?mt&&e.texSubImage2D(o.TEXTURE_2D,rt,0,0,vt,Gt,ft):e.texImage2D(o.TEXTURE_2D,rt,ot,vt,Gt,ft);w.generateMipmaps=!1}else if(N){if(at){const rt=re(lt);e.texStorage2D(o.TEXTURE_2D,bt,ot,rt.width,rt.height)}mt&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,vt,Gt,lt)}else e.texImage2D(o.TEXTURE_2D,0,ot,vt,Gt,lt);g(w)&&p(K),Tt.__version=Y.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function J(L,w,B){if(w.image.length!==6)return;const K=Wt(L,w),Q=w.source;e.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+B);const Y=n.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(o.TEXTURE0+B);const Tt=oe.getPrimaries(oe.workingColorSpace),ut=w.colorSpace===An?null:oe.getPrimaries(w.colorSpace),Rt=w.colorSpace===An||Tt===ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Lt=w.isCompressedTexture||w.image[0].isCompressedTexture,lt=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let tt=0;tt<6;tt++)!Lt&&!lt?vt[tt]=x(w.image[tt],!0,i.maxCubemapSize):vt[tt]=lt?w.image[tt].image:w.image[tt],vt[tt]=te(w,vt[tt]);const Gt=vt[0],ot=s.convert(w.format,w.colorSpace),ft=s.convert(w.type),Yt=y(w.internalFormat,ot,ft,w.colorSpace),N=w.isVideoTexture!==!0,at=Y.__version===void 0||K===!0,mt=Q.dataReady;let bt=T(w,Gt);wt(o.TEXTURE_CUBE_MAP,w);let rt;if(Lt){N&&at&&e.texStorage2D(o.TEXTURE_CUBE_MAP,bt,Yt,Gt.width,Gt.height);for(let tt=0;tt<6;tt++){rt=vt[tt].mipmaps;for(let Ut=0;Ut<rt.length;Ut++){const Zt=rt[Ut];w.format!==yn?ot!==null?N?mt&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,Zt.width,Zt.height,ot,Zt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,Yt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,Zt.width,Zt.height,ot,ft,Zt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,Yt,Zt.width,Zt.height,0,ot,ft,Zt.data)}}}else{if(rt=w.mipmaps,N&&at){rt.length>0&&bt++;const tt=re(vt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,bt,Yt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){N?mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt[tt].width,vt[tt].height,ot,ft,vt[tt].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,vt[tt].width,vt[tt].height,0,ot,ft,vt[tt].data);for(let Ut=0;Ut<rt.length;Ut++){const Me=rt[Ut].image[tt].image;N?mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,Me.width,Me.height,ot,ft,Me.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,Yt,Me.width,Me.height,0,ot,ft,Me.data)}}else{N?mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ot,ft,vt[tt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,ot,ft,vt[tt]);for(let Ut=0;Ut<rt.length;Ut++){const Zt=rt[Ut];N?mt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,ot,ft,Zt.image[tt]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,Yt,ot,ft,Zt.image[tt])}}}g(w)&&p(o.TEXTURE_CUBE_MAP),Y.__version=Q.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Mt(L,w,B,K,Q,Y){const Tt=s.convert(B.format,B.colorSpace),ut=s.convert(B.type),Rt=y(B.internalFormat,Tt,ut,B.colorSpace),Lt=n.get(w),lt=n.get(B);if(lt.__renderTarget=w,!Lt.__hasExternalTextures){const vt=Math.max(1,w.width>>Y),Gt=Math.max(1,w.height>>Y);Q===o.TEXTURE_3D||Q===o.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,Rt,vt,Gt,w.depth,0,Tt,ut,null):e.texImage2D(Q,Y,Rt,vt,Gt,0,Tt,ut,null)}e.bindFramebuffer(o.FRAMEBUFFER,L),pt(w)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,K,Q,lt.__webglTexture,0,$t(w)):(Q===o.TEXTURE_2D||Q>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,K,Q,lt.__webglTexture,Y),e.bindFramebuffer(o.FRAMEBUFFER,null)}function Ft(L,w,B){if(o.bindRenderbuffer(o.RENDERBUFFER,L),w.depthBuffer){const K=w.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=M(w.stencilBuffer,Q),Tt=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ut=$t(w);pt(w)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ut,Y,w.width,w.height):B?o.renderbufferStorageMultisample(o.RENDERBUFFER,ut,Y,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Y,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,L)}else{const K=w.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],Tt=s.convert(Y.format,Y.colorSpace),ut=s.convert(Y.type),Rt=y(Y.internalFormat,Tt,ut,Y.colorSpace),Lt=$t(w);B&&pt(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,Rt,w.width,w.height):pt(w)?r.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,Rt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Rt,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function G(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const Q=K.__webglTexture,Y=$t(w);if(w.depthTexture.format===bo)pt(w)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Q,0,Y):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Q,0);else if(w.depthTexture.format===wo)pt(w)?r.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Q,0,Y):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function it(L){const w=n.get(L),B=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const K=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=K}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const K=L.texture.mipmaps;K&&K.length>0?G(w.__webglFramebuffer[0],L):G(w.__webglFramebuffer,L)}else if(B){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=o.createRenderbuffer(),Ft(w.__webglDepthbuffer[K],L,!1);else{const Q=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[K];o.bindRenderbuffer(o.RENDERBUFFER,Y),o.framebufferRenderbuffer(o.FRAMEBUFFER,Q,o.RENDERBUFFER,Y)}}else{const K=L.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),Ft(w.__webglDepthbuffer,L,!1);else{const Q=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Y),o.framebufferRenderbuffer(o.FRAMEBUFFER,Q,o.RENDERBUFFER,Y)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(L,w,B){const K=n.get(L);w!==void 0&&Mt(K.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),B!==void 0&&it(L)}function I(L){const w=L.texture,B=n.get(L),K=n.get(w);L.addEventListener("dispose",R);const Q=L.textures,Y=L.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(K.__webglTexture===void 0&&(K.__webglTexture=o.createTexture()),K.__version=w.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[ut]=[];for(let Rt=0;Rt<w.mipmaps.length;Rt++)B.__webglFramebuffer[ut][Rt]=o.createFramebuffer()}else B.__webglFramebuffer[ut]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)B.__webglFramebuffer[ut]=o.createFramebuffer()}else B.__webglFramebuffer=o.createFramebuffer();if(Tt)for(let ut=0,Rt=Q.length;ut<Rt;ut++){const Lt=n.get(Q[ut]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=o.createTexture(),a.memory.textures++)}if(L.samples>0&&pt(L)===!1){B.__webglMultisampledFramebuffer=o.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ut=0;ut<Q.length;ut++){const Rt=Q[ut];B.__webglColorRenderbuffer[ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,B.__webglColorRenderbuffer[ut]);const Lt=s.convert(Rt.format,Rt.colorSpace),lt=s.convert(Rt.type),vt=y(Rt.internalFormat,Lt,lt,Rt.colorSpace,L.isXRRenderTarget===!0),Gt=$t(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Gt,vt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ut,o.RENDERBUFFER,B.__webglColorRenderbuffer[ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(B.__webglDepthRenderbuffer=o.createRenderbuffer(),Ft(B.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Y){e.bindTexture(o.TEXTURE_CUBE_MAP,K.__webglTexture),wt(o.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let Rt=0;Rt<w.mipmaps.length;Rt++)Mt(B.__webglFramebuffer[ut][Rt],L,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt);else Mt(B.__webglFramebuffer[ut],L,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(w)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,Rt=Q.length;ut<Rt;ut++){const Lt=Q[ut],lt=n.get(Lt);let vt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(vt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(vt,lt.__webglTexture),wt(vt,Lt),Mt(B.__webglFramebuffer,L,Lt,o.COLOR_ATTACHMENT0+ut,vt,0),g(Lt)&&p(vt)}e.unbindTexture()}else{let ut=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(ut,K.__webglTexture),wt(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let Rt=0;Rt<w.mipmaps.length;Rt++)Mt(B.__webglFramebuffer[Rt],L,w,o.COLOR_ATTACHMENT0,ut,Rt);else Mt(B.__webglFramebuffer,L,w,o.COLOR_ATTACHMENT0,ut,0);g(w)&&p(ut),e.unbindTexture()}L.depthBuffer&&it(L)}function Kt(L){const w=L.textures;for(let B=0,K=w.length;B<K;B++){const Q=w[B];if(g(Q)){const Y=v(L),Tt=n.get(Q).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}const Pt=[],Nt=[];function ct(L){if(L.samples>0){if(pt(L)===!1){const w=L.textures,B=L.width,K=L.height;let Q=o.COLOR_BUFFER_BIT;const Y=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Tt=n.get(L),ut=w.length>1;if(ut)for(let Lt=0;Lt<w.length;Lt++)e.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const Rt=L.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Lt=0;Lt<w.length;Lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=o.STENCIL_BUFFER_BIT)),ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Tt.__webglColorRenderbuffer[Lt]);const lt=n.get(w[Lt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,lt,0)}o.blitFramebuffer(0,0,B,K,0,0,B,K,Q,o.NEAREST),c===!0&&(Pt.length=0,Nt.length=0,Pt.push(o.COLOR_ATTACHMENT0+Lt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Pt.push(Y),Nt.push(Y),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Nt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ut)for(let Lt=0;Lt<w.length;Lt++){e.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,Tt.__webglColorRenderbuffer[Lt]);const lt=n.get(w[Lt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,lt,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function $t(L){return Math.min(i.maxSamples,L.samples)}function pt(L){const w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(L){const w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function te(L,w){const B=L.colorSpace,K=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||B!==tn&&B!==An&&(oe.getTransfer(B)===xe?(K!==yn||Q!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function re(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=z,this.rebindTextures=Ct,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=pt}function Gx(o,t){function e(n,i=An){let s;const a=oe.getTransfer(i);if(n===On)return o.UNSIGNED_BYTE;if(n===tc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vd)return o.BYTE;if(n===Wd)return o.SHORT;if(n===yo)return o.UNSIGNED_SHORT;if(n===Jl)return o.INT;if(n===Gi)return o.UNSIGNED_INT;if(n===dn)return o.FLOAT;if(n===si)return o.HALF_FLOAT;if(n===Yd)return o.ALPHA;if(n===jd)return o.RGB;if(n===yn)return o.RGBA;if(n===bo)return o.DEPTH_COMPONENT;if(n===wo)return o.DEPTH_STENCIL;if(n===nc)return o.RED;if(n===ic)return o.RED_INTEGER;if(n===Kd)return o.RG;if(n===sc)return o.RG_INTEGER;if(n===oc)return o.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(a===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===ol||n===al||n===rl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ll||n===cl)return a===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===ul||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===Ml||n===yl||n===Sl||n===bl||n===wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===dl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return a===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Tl||n===Al)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===El)return a===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Ll)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Rl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===So?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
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

}`;class Xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new pu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Je({vertexShader:Vx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new q(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qx extends zs{constructor(t,e){super();const n=this;let i=null,s=1,a=null,r="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Xx,p={},v=e.getContextAttributes();let y=null,M=null;const T=[],E=[],R=new dt;let C=null;const _=new Ye;_.viewport=new ce;const b=new Ye;b.viewport=new ce;const P=[_,b],D=new n0;let F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=T[j];return J===void 0&&(J=new pr,T[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=T[j];return J===void 0&&(J=new pr,T[j]=J),J.getGripSpace()},this.getHand=function(j){let J=T[j];return J===void 0&&(J=new pr,T[j]=J),J.getHandSpace()};function H(j){const J=E.indexOf(j.inputSource);if(J===-1)return;const Mt=T[J];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,l||a),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Z);for(let j=0;j<T.length;j++){const J=E[j];J!==null&&(E[j]=null,T[j].disconnect(J))}F=null,O=null,g.reset();for(const j in p)delete p[j];t.setRenderTarget(y),f=null,u=null,d=null,i=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ft=null,G=null;v.depth&&(G=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?wo:bo,Ft=v.stencil?So:Gi);const it={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(it),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new un(u.textureWidth,u.textureHeight,{format:yn,type:On,depthTexture:new fu(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new un(f.framebufferWidth,f.framebufferHeight,{format:yn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(r),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(j){for(let J=0;J<j.removed.length;J++){const Mt=j.removed[J],Ft=E.indexOf(Mt);Ft>=0&&(E[Ft]=null,T[Ft].disconnect(Mt))}for(let J=0;J<j.added.length;J++){const Mt=j.added[J];let Ft=E.indexOf(Mt);if(Ft===-1){for(let it=0;it<T.length;it++)if(it>=E.length){E.push(Mt),Ft=it;break}else if(E[it]===null){E[it]=Mt,Ft=it;break}if(Ft===-1)break}const G=T[Ft];G&&G.connect(Mt)}}const z=new S,nt=new S;function st(j,J,Mt){z.setFromMatrixPosition(J.matrixWorld),nt.setFromMatrixPosition(Mt.matrixWorld);const Ft=z.distanceTo(nt),G=J.projectionMatrix.elements,it=Mt.projectionMatrix.elements,Ct=G[14]/(G[10]-1),I=G[14]/(G[10]+1),Kt=(G[9]+1)/G[5],Pt=(G[9]-1)/G[5],Nt=(G[8]-1)/G[0],ct=(it[8]+1)/it[0],$t=Ct*Nt,pt=Ct*ct,yt=Ft/(-Nt+ct),te=yt*-Nt;if(J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(te),j.translateZ(yt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),G[10]===-1)j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const re=Ct+yt,L=I+yt,w=$t-te,B=pt+(Ft-te),K=Kt*I/L*re,Q=Pt*I/L*re;j.projectionMatrix.makePerspective(w,B,K,Q,re,L),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function et(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let J=j.near,Mt=j.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),D.near=b.near=_.near=J,D.far=b.far=_.far=Mt,(F!==D.near||O!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,O=D.far),D.layers.mask=j.layers.mask|6,_.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;const Ft=j.parent,G=D.cameras;et(D,Ft);for(let it=0;it<G.length;it++)et(G[it],Ft);G.length===2?st(D,_,b):D.projectionMatrix.copy(_.projectionMatrix),wt(j,D,Ft)};function wt(j,J,Mt){Mt===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ds*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let Wt=null;function kt(j,J){if(h=J.getViewerPose(l||a),m=J,h!==null){const Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ft=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,Ft=!0);for(let I=0;I<Mt.length;I++){const Kt=Mt[I];let Pt=null;if(f!==null)Pt=f.getViewport(Kt);else{const ct=d.getViewSubImage(u,Kt);Pt=ct.viewport,I===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let Nt=P[I];Nt===void 0&&(Nt=new Ye,Nt.layers.enable(I),Nt.viewport=new ce,P[I]=Nt),Nt.matrix.fromArray(Kt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Kt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),I===0&&(D.matrix.copy(Nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ft===!0&&D.cameras.push(Nt)}const G=i.enabledFeatures;if(G&&G.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const I=d.getDepthInformation(Mt[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(G&&G.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let I=0;I<Mt.length;I++){const Kt=Mt[I].camera;if(Kt){let Pt=p[Kt];Pt||(Pt=new pu,p[Kt]=Pt);const Nt=d.getCameraImage(Kt);Pt.sourceTexture=Nt}}}}for(let Mt=0;Mt<T.length;Mt++){const Ft=E[Mt],G=T[Mt];Ft!==null&&G!==void 0&&G.update(Ft,J,l||a)}Wt&&Wt(j,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const St=new Su;St.setAnimationLoop(kt),this.setAnimationLoop=function(j){Wt=j},this.dispose=function(){}}}const Li=new fn,Yx=new qt;function jx(o,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,iu(o)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?c(g,p,v,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,Li.copy(M),Li.x*=-1,Li.y*=-1,Li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),g.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Li)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kx(o,t,e,n){let i={},s={},a=[];const r=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const M=y.program;n.uniformBlockBinding(v,M)}function l(v,y){let M=i[v.id];M===void 0&&(m(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",g));const T=y.program;n.updateUBOMapping(v,T);const E=t.render.frame;s[v.id]!==E&&(u(v),s[v.id]=E)}function h(v){const y=d();v.__bindingPointIndex=y;const M=o.createBuffer(),T=v.__size,E=v.usage;return o.bindBuffer(o.UNIFORM_BUFFER,M),o.bufferData(o.UNIFORM_BUFFER,T,E),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,M),M}function d(){for(let v=0;v<r;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=i[v.id],M=v.uniforms,T=v.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let E=0,R=M.length;E<R;E++){const C=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,b=C.length;_<b;_++){const P=C[_];if(f(P,E,_,T)===!0){const D=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let H=0;H<F.length;H++){const V=F[H],Z=x(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,o.bufferSubData(o.UNIFORM_BUFFER,D+O,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,D,P.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(v,y,M,T){const E=v.value,R=y+"_"+M;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{const C=T[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(v){const y=v.uniforms;let M=0;const T=16;for(let R=0,C=y.length;R<C;R++){const _=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,P=_.length;b<P;b++){const D=_[b],F=Array.isArray(D.value)?D.value:[D.value];for(let O=0,H=F.length;O<H;O++){const V=F[O],Z=x(V),z=M%T,nt=z%Z.boundary,st=z+nt;M+=nt,st!==0&&T-st<Z.storage&&(M+=T-st),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=Z.storage}}}const E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){const y=v.target;y.removeEventListener("dispose",g);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),o.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const v in i)o.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}class $x{constructor(t={}){const{canvas:e=sp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1;this._outputColorSpace=Ee;let E=0,R=0,C=null,_=-1,b=null;const P=new ce,D=new ce;let F=null;const O=new gt(0);let H=0,V=e.width,Z=e.height,z=1,nt=null,st=null;const et=new ce(0,0,V,Z),wt=new ce(0,0,V,Z);let Wt=!1;const kt=new pc;let St=!1,j=!1;const J=new qt,Mt=new S,Ft=new ce,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function Ct(){return C===null?z:1}let I=n;function Kt(A,U){return e.getContext(A,U)}try{const A={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$l}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),I===null){const U="webgl2";if(I=Kt(U,A),I===null)throw Kt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Pt,Nt,ct,$t,pt,yt,te,re,L,w,B,K,Q,Y,Tt,ut,Rt,Lt,lt,vt,Gt,ot,ft,Yt;function N(){Pt=new a1(I),Pt.init(),ot=new Gx(I,Pt),Nt=new Jg(I,Pt,t,ot),ct=new zx(I,Pt),Nt.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),$t=new c1(I),pt=new Ax,yt=new Hx(I,Pt,ct,pt,Nt,ot,$t),te=new e1(M),re=new o1(M),L=new m0(I),ft=new Zg(I,L),w=new r1(I,L,$t,ft),B=new d1(I,w,L,$t),lt=new h1(I,Nt,yt),ut=new t1(pt),K=new Tx(M,te,re,Pt,Nt,ft,ut),Q=new jx(M,pt),Y=new Cx,Tt=new Ux(Pt),Lt=new $g(M,te,re,ct,B,f,c),Rt=new Bx(M,B,Nt),Yt=new Kx(I,$t,Nt,ct),vt=new Qg(I,Pt,$t),Gt=new l1(I,Pt,$t),$t.programs=K.programs,M.capabilities=Nt,M.extensions=Pt,M.properties=pt,M.renderLists=Y,M.shadowMap=Rt,M.state=ct,M.info=$t}N();const at=new qx(M,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(V,Z,!1))},this.getSize=function(A){return A.set(V,Z)},this.setSize=function(A,U,W=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,Z=U,e.width=Math.floor(A*z),e.height=Math.floor(U*z),W===!0&&(e.style.width=A+"px",e.style.height=U+"px"),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(V*z,Z*z).floor()},this.setDrawingBufferSize=function(A,U,W){V=A,Z=U,z=W,e.width=Math.floor(A*W),e.height=Math.floor(U*W),this.setViewport(0,0,A,U)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(et)},this.setViewport=function(A,U,W,X){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,U,W,X),ct.viewport(P.copy(et).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,U,W,X){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,U,W,X),ct.scissor(D.copy(wt).multiplyScalar(z).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(A){ct.setScissorTest(Wt=A)},this.setOpaqueSort=function(A){nt=A},this.setTransparentSort=function(A){st=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,W=!0){let X=0;if(A){let k=!1;if(C!==null){const ht=C.texture.format;k=ht===oc||ht===sc||ht===ic}if(k){const ht=C.texture.type,_t=ht===On||ht===Gi||ht===yo||ht===So||ht===tc||ht===ec,It=Lt.getClearColor(),Et=Lt.getClearAlpha(),Xt=It.r,jt=It.g,Ht=It.b;_t?(m[0]=Xt,m[1]=jt,m[2]=Ht,m[3]=Et,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Xt,x[1]=jt,x[2]=Ht,x[3]=Et,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}U&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Lt.dispose(),Y.dispose(),Tt.dispose(),pt.dispose(),te.dispose(),re.dispose(),B.dispose(),ft.dispose(),Yt.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",Dn),at.removeEventListener("sessionend",Ec),wi.stop()};function mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=$t.autoReset,U=Rt.enabled,W=Rt.autoUpdate,X=Rt.needsUpdate,k=Rt.type;N(),$t.autoReset=A,Rt.enabled=U,Rt.autoUpdate=W,Rt.needsUpdate=X,Rt.type=k}function rt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){const U=A.target;U.removeEventListener("dispose",tt),Ut(U)}function Ut(A){Zt(A),pt.remove(A)}function Zt(A){const U=pt.get(A).programs;U!==void 0&&(U.forEach(function(W){K.releaseProgram(W)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,W,X,k,ht){U===null&&(U=G);const _t=k.isMesh&&k.matrixWorld.determinant()<0,It=ju(A,U,W,X,k);ct.setMaterial(X,_t);let Et=W.index,Xt=1;if(X.wireframe===!0){if(Et=w.getWireframeAttribute(W),Et===void 0)return;Xt=2}const jt=W.drawRange,Ht=W.attributes.position;let ie=jt.start*Xt,ge=(jt.start+jt.count)*Xt;ht!==null&&(ie=Math.max(ie,ht.start*Xt),ge=Math.min(ge,(ht.start+ht.count)*Xt)),Et!==null?(ie=Math.max(ie,0),ge=Math.min(ge,Et.count)):Ht!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,Ht.count));const Ce=ge-ie;if(Ce<0||Ce===1/0)return;ft.setup(k,X,It,W,Et);let Se,_e=vt;if(Et!==null&&(Se=L.get(Et),_e=Gt,_e.setIndex(Se)),k.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*Ct()),_e.setMode(I.LINES)):_e.setMode(I.TRIANGLES);else if(k.isLine){let Vt=X.linewidth;Vt===void 0&&(Vt=1),ct.setLineWidth(Vt*Ct()),k.isLineSegments?_e.setMode(I.LINES):k.isLineLoop?_e.setMode(I.LINE_LOOP):_e.setMode(I.LINE_STRIP)}else k.isPoints?_e.setMode(I.POINTS):k.isSprite&&_e.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))_e.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Vt=k._multiDrawStarts,Ae=k._multiDrawCounts,ae=k._multiDrawCount,on=Et?L.get(Et).bytesPerElement:1,ji=pt.get(X).currentProgram.getUniforms();for(let an=0;an<ae;an++)ji.setValue(I,"_gl_DrawID",an),_e.render(Vt[an]/on,Ae[an])}else if(k.isInstancedMesh)_e.renderInstances(ie,Ce,k.count);else if(W.isInstancedBufferGeometry){const Vt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ae=Math.min(W.instanceCount,Vt);_e.renderInstances(ie,Ce,Ae)}else _e.render(ie,Ce)};function Me(A,U,W){A.transparent===!0&&A.side===Pe&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,Uo(A,U,W),A.side=ii,A.needsUpdate=!0,Uo(A,U,W),A.side=Pe):Uo(A,U,W)}this.compile=function(A,U,W=null){W===null&&(W=A),p=Tt.get(W),p.init(U),y.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),A!==W&&A.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ht=k.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){const It=ht[_t];Me(It,W,k),X.add(It)}else Me(ht,W,k),X.add(ht)}),p=y.pop(),X},this.compileAsync=function(A,U,W=null){const X=this.compile(A,U,W);return new Promise(k=>{function ht(){if(X.forEach(function(_t){pt.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){k(A);return}setTimeout(ht,10)}Pt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let de=null;function Gn(A){de&&de(A)}function Dn(){wi.stop()}function Ec(){wi.start()}const wi=new Su;wi.setAnimationLoop(Gn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){de=A,at.setAnimationLoop(A),A===null?wi.stop():wi.start()},at.addEventListener("sessionstart",Dn),at.addEventListener("sessionend",Ec),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,U,C),p=Tt.get(A,y.length),p.init(U),y.push(p),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),kt.setFromProjectionMatrix(J,Fn,U.reversedDepth),j=this.localClippingEnabled,St=ut.init(this.clippingPlanes,j),g=Y.get(A,v.length),g.init(),v.push(g),at.enabled===!0&&at.isPresenting===!0){const ht=M.xr.getDepthSensingMesh();ht!==null&&Xa(ht,U,-1/0,M.sortObjects)}Xa(A,U,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(nt,st),it=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,it&&Lt.addToRenderList(g,A),this.info.render.frame++,St===!0&&ut.beginShadows();const W=p.state.shadowsArray;Rt.render(W,A,U),St===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,k=g.transmissive;if(p.setupLights(),U.isArrayCamera){const ht=U.cameras;if(k.length>0)for(let _t=0,It=ht.length;_t<It;_t++){const Et=ht[_t];Ac(X,k,A,Et)}it&&Lt.render(A);for(let _t=0,It=ht.length;_t<It;_t++){const Et=ht[_t];Tc(g,A,Et,Et.viewport)}}else k.length>0&&Ac(X,k,A,U),it&&Lt.render(A),Tc(g,A,U);C!==null&&R===0&&(yt.updateMultisampleRenderTarget(C),yt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(M,A,U),ft.resetDefaultState(),_=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],St===!0&&ut.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Xa(A,U,W,X){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||kt.intersectsSprite(A)){X&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);const _t=B.update(A),It=A.material;It.visible&&g.push(A,_t,It,W,Ft.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||kt.intersectsObject(A))){const _t=B.update(A),It=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ft.copy(_t.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(It)){const Et=_t.groups;for(let Xt=0,jt=Et.length;Xt<jt;Xt++){const Ht=Et[Xt],ie=It[Ht.materialIndex];ie&&ie.visible&&g.push(A,_t,ie,W,Ft.z,Ht)}}else It.visible&&g.push(A,_t,It,W,Ft.z,null)}}const ht=A.children;for(let _t=0,It=ht.length;_t<It;_t++)Xa(ht[_t],U,W,X)}function Tc(A,U,W,X){const k=A.opaque,ht=A.transmissive,_t=A.transparent;p.setupLightsView(W),St===!0&&ut.setGlobalState(M.clippingPlanes,W),X&&ct.viewport(P.copy(X)),k.length>0&&No(k,U,W),ht.length>0&&No(ht,U,W),_t.length>0&&No(_t,U,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ac(A,U,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new un(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?si:On,minFilter:Jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ht=p.state.transmissionRenderTarget[X.id],_t=X.viewport||P;ht.setSize(_t.z*M.transmissionResolutionScale,_t.w*M.transmissionResolutionScale);const It=M.getRenderTarget(),Et=M.getActiveCubeFace(),Xt=M.getActiveMipmapLevel();M.setRenderTarget(ht),M.getClearColor(O),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),it&&Lt.render(W);const jt=M.toneMapping;M.toneMapping=Bn;const Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),St===!0&&ut.setGlobalState(M.clippingPlanes,X),No(A,W,X),yt.updateMultisampleRenderTarget(ht),yt.updateRenderTargetMipmap(ht),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ge=0,Ce=U.length;ge<Ce;ge++){const Se=U[ge],_e=Se.object,Vt=Se.geometry,Ae=Se.material,ae=Se.group;if(Ae.side===Pe&&_e.layers.test(X.layers)){const on=Ae.side;Ae.side=Ze,Ae.needsUpdate=!0,Rc(_e,W,X,Vt,Ae,ae),Ae.side=on,Ae.needsUpdate=!0,ie=!0}}ie===!0&&(yt.updateMultisampleRenderTarget(ht),yt.updateRenderTargetMipmap(ht))}M.setRenderTarget(It,Et,Xt),M.setClearColor(O,H),Ht!==void 0&&(X.viewport=Ht),M.toneMapping=jt}function No(A,U,W){const X=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ht=A.length;k<ht;k++){const _t=A[k],It=_t.object,Et=_t.geometry,Xt=_t.group;let jt=_t.material;jt.allowOverride===!0&&X!==null&&(jt=X),It.layers.test(W.layers)&&Rc(It,U,W,Et,jt,Xt)}}function Rc(A,U,W,X,k,ht){A.onBeforeRender(M,U,W,X,k,ht),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(M,U,W,X,A,ht),k.transparent===!0&&k.side===Pe&&k.forceSinglePass===!1?(k.side=Ze,k.needsUpdate=!0,M.renderBufferDirect(W,U,X,k,A,ht),k.side=ii,k.needsUpdate=!0,M.renderBufferDirect(W,U,X,k,A,ht),k.side=Pe):M.renderBufferDirect(W,U,X,k,A,ht),A.onAfterRender(M,U,W,X,k,ht)}function Uo(A,U,W){U.isScene!==!0&&(U=G);const X=pt.get(A),k=p.state.lights,ht=p.state.shadowsArray,_t=k.state.version,It=K.getParameters(A,k.state,ht,U,W),Et=K.getProgramCacheKey(It);let Xt=X.programs;X.environment=A.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(A.isMeshStandardMaterial?re:te).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Xt===void 0&&(A.addEventListener("dispose",tt),Xt=new Map,X.programs=Xt);let jt=Xt.get(Et);if(jt!==void 0){if(X.currentProgram===jt&&X.lightsStateVersion===_t)return Pc(A,It),jt}else It.uniforms=K.getUniforms(A),A.onBeforeCompile(It,M),jt=K.acquireProgram(It,Et),Xt.set(Et,jt),X.uniforms=It.uniforms;const Ht=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=ut.uniform),Pc(A,It),X.needsLights=$u(A),X.lightsStateVersion=_t,X.needsLights&&(Ht.ambientLightColor.value=k.state.ambient,Ht.lightProbe.value=k.state.probe,Ht.directionalLights.value=k.state.directional,Ht.directionalLightShadows.value=k.state.directionalShadow,Ht.spotLights.value=k.state.spot,Ht.spotLightShadows.value=k.state.spotShadow,Ht.rectAreaLights.value=k.state.rectArea,Ht.ltc_1.value=k.state.rectAreaLTC1,Ht.ltc_2.value=k.state.rectAreaLTC2,Ht.pointLights.value=k.state.point,Ht.pointLightShadows.value=k.state.pointShadow,Ht.hemisphereLights.value=k.state.hemi,Ht.directionalShadowMap.value=k.state.directionalShadowMap,Ht.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ht.spotShadowMap.value=k.state.spotShadowMap,Ht.spotLightMatrix.value=k.state.spotLightMatrix,Ht.spotLightMap.value=k.state.spotLightMap,Ht.pointShadowMap.value=k.state.pointShadowMap,Ht.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=jt,X.uniformsList=null,jt}function Cc(A){if(A.uniformsList===null){const U=A.currentProgram.getUniforms();A.uniformsList=Ra.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Pc(A,U){const W=pt.get(A);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function ju(A,U,W,X,k){U.isScene!==!0&&(U=G),yt.resetTextureUnits();const ht=U.fog,_t=X.isMeshStandardMaterial?U.environment:null,It=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:tn,Et=(X.isMeshStandardMaterial?re:te).get(X.envMap||_t),Xt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ht=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,ge=!!W.morphAttributes.color;let Ce=Bn;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ce=M.toneMapping);const Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=Se!==void 0?Se.length:0,Vt=pt.get(X),Ae=p.state.lights;if(St===!0&&(j===!0||A!==b)){const je=A===b&&X.id===_;ut.setState(X,A,je)}let ae=!1;X.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ae.state.version||Vt.outputColorSpace!==It||k.isBatchedMesh&&Vt.batching===!1||!k.isBatchedMesh&&Vt.batching===!0||k.isBatchedMesh&&Vt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Vt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Vt.instancing===!1||!k.isInstancedMesh&&Vt.instancing===!0||k.isSkinnedMesh&&Vt.skinning===!1||!k.isSkinnedMesh&&Vt.skinning===!0||k.isInstancedMesh&&Vt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Vt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Vt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Vt.instancingMorph===!1&&k.morphTexture!==null||Vt.envMap!==Et||X.fog===!0&&Vt.fog!==ht||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ut.numPlanes||Vt.numIntersection!==ut.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==jt||Vt.morphTargets!==Ht||Vt.morphNormals!==ie||Vt.morphColors!==ge||Vt.toneMapping!==Ce||Vt.morphTargetsCount!==_e)&&(ae=!0):(ae=!0,Vt.__version=X.version);let on=Vt.currentProgram;ae===!0&&(on=Uo(X,U,k));let ji=!1,an=!1,qs=!1;const Re=on.getUniforms(),pn=Vt.uniforms;if(ct.useProgram(on.program)&&(ji=!0,an=!0,qs=!0),X.id!==_&&(_=X.id,an=!0),ji||b!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Re.setValue(I,"projectionMatrix",A.projectionMatrix),Re.setValue(I,"viewMatrix",A.matrixWorldInverse);const en=Re.map.cameraPosition;en!==void 0&&en.setValue(I,Mt.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&Re.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Re.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,an=!0,qs=!0)}if(k.isSkinnedMesh){Re.setOptional(I,k,"bindMatrix"),Re.setOptional(I,k,"bindMatrixInverse");const je=k.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Re.setValue(I,"boneTexture",je.boneTexture,yt))}k.isBatchedMesh&&(Re.setOptional(I,k,"batchingTexture"),Re.setValue(I,"batchingTexture",k._matricesTexture,yt),Re.setOptional(I,k,"batchingIdTexture"),Re.setValue(I,"batchingIdTexture",k._indirectTexture,yt),Re.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Re.setValue(I,"batchingColorTexture",k._colorsTexture,yt));const mn=W.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&lt.update(k,W,on),(an||Vt.receiveShadow!==k.receiveShadow)&&(Vt.receiveShadow=k.receiveShadow,Re.setValue(I,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(pn.envMap.value=Et,pn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(pn.envMapIntensity.value=U.environmentIntensity),an&&(Re.setValue(I,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&Ku(pn,qs),ht&&X.fog===!0&&Q.refreshFogUniforms(pn,ht),Q.refreshMaterialUniforms(pn,X,z,Z,p.state.transmissionRenderTarget[A.id]),Ra.upload(I,Cc(Vt),pn,yt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ra.upload(I,Cc(Vt),pn,yt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Re.setValue(I,"center",k.center),Re.setValue(I,"modelViewMatrix",k.modelViewMatrix),Re.setValue(I,"normalMatrix",k.normalMatrix),Re.setValue(I,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const je=X.uniformsGroups;for(let en=0,qa=je.length;en<qa;en++){const Ei=je[en];Yt.update(Ei,on),Yt.bind(Ei,on)}}return on}function Ku(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function $u(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,U,W){const X=pt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),pt.get(A.texture).__webglTexture=U,pt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){const W=pt.get(A);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};const Zu=I.createFramebuffer();this.setRenderTarget=function(A,U=0,W=0){C=A,E=U,R=W;let X=!0,k=null,ht=!1,_t=!1;if(A){const Et=pt.get(A);if(Et.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)yt.setupRenderTarget(A);else if(Et.__hasExternalTextures)yt.rebindTextures(A,pt.get(A.texture).__webglTexture,pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ht=A.depthTexture;if(Et.__boundDepthTexture!==Ht){if(Ht!==null&&pt.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(A)}}const Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(_t=!0);const jt=pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(jt[U])?k=jt[U][W]:k=jt[U],ht=!0):A.samples>0&&yt.useMultisampledRTT(A)===!1?k=pt.get(A).__webglMultisampledFramebuffer:Array.isArray(jt)?k=jt[W]:k=jt,P.copy(A.viewport),D.copy(A.scissor),F=A.scissorTest}else P.copy(et).multiplyScalar(z).floor(),D.copy(wt).multiplyScalar(z).floor(),F=Wt;if(W!==0&&(k=Zu),ct.bindFramebuffer(I.FRAMEBUFFER,k)&&X&&ct.drawBuffers(A,k),ct.viewport(P),ct.scissor(D),ct.setScissorTest(F),ht){const Et=pt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Et.__webglTexture,W)}else if(_t){const Et=U;for(let Xt=0;Xt<A.textures.length;Xt++){const jt=pt.get(A.textures[Xt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xt,jt.__webglTexture,W,Et)}}else if(A!==null&&W!==0){const Et=pt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Et.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(A,U,W,X,k,ht,_t,It=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et){ct.bindFramebuffer(I.FRAMEBUFFER,Et);try{const Xt=A.textures[It],jt=Xt.format,Ht=Xt.type;if(!Nt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-X&&W>=0&&W<=A.height-k&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(U,W,X,k,ot.convert(jt),ot.convert(Ht),ht))}finally{const Xt=C!==null?pt.get(C).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(A,U,W,X,k,ht,_t,It=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et)if(U>=0&&U<=A.width-X&&W>=0&&W<=A.height-k){ct.bindFramebuffer(I.FRAMEBUFFER,Et);const Xt=A.textures[It],jt=Xt.format,Ht=Xt.type;if(!Nt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ie),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(U,W,X,k,ot.convert(jt),ot.convert(Ht),0);const ge=C!==null?pt.get(C).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,ge);const Ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await op(I,Ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ie),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(ie),I.deleteSync(Ce),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,W=0){const X=Math.pow(2,-W),k=Math.floor(A.image.width*X),ht=Math.floor(A.image.height*X),_t=U!==null?U.x:0,It=U!==null?U.y:0;yt.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,_t,It,k,ht),ct.unbindTexture()};const Qu=I.createFramebuffer(),Ju=I.createFramebuffer();this.copyTextureToTexture=function(A,U,W=null,X=null,k=0,ht=null){ht===null&&(k!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=k,k=0):ht=0);let _t,It,Et,Xt,jt,Ht,ie,ge,Ce;const Se=A.isCompressedTexture?A.mipmaps[ht]:A.image;if(W!==null)_t=W.max.x-W.min.x,It=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Xt=W.min.x,jt=W.min.y,Ht=W.isBox3?W.min.z:0;else{const mn=Math.pow(2,-k);_t=Math.floor(Se.width*mn),It=Math.floor(Se.height*mn),A.isDataArrayTexture?Et=Se.depth:A.isData3DTexture?Et=Math.floor(Se.depth*mn):Et=1,Xt=0,jt=0,Ht=0}X!==null?(ie=X.x,ge=X.y,Ce=X.z):(ie=0,ge=0,Ce=0);const _e=ot.convert(U.format),Vt=ot.convert(U.type);let Ae;U.isData3DTexture?(yt.setTexture3D(U,0),Ae=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(yt.setTexture2DArray(U,0),Ae=I.TEXTURE_2D_ARRAY):(yt.setTexture2D(U,0),Ae=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const ae=I.getParameter(I.UNPACK_ROW_LENGTH),on=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ji=I.getParameter(I.UNPACK_SKIP_PIXELS),an=I.getParameter(I.UNPACK_SKIP_ROWS),qs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Se.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Se.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ht);const Re=A.isDataArrayTexture||A.isData3DTexture,pn=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){const mn=pt.get(A),je=pt.get(U),en=pt.get(mn.__renderTarget),qa=pt.get(je.__renderTarget);ct.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,qa.__webglFramebuffer);for(let Ei=0;Ei<Et;Ei++)Re&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.get(A).__webglTexture,k,Ht+Ei),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.get(U).__webglTexture,ht,Ce+Ei)),I.blitFramebuffer(Xt,jt,_t,It,ie,ge,_t,It,I.DEPTH_BUFFER_BIT,I.NEAREST);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||pt.has(A)){const mn=pt.get(A),je=pt.get(U);ct.bindFramebuffer(I.READ_FRAMEBUFFER,Qu),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ju);for(let en=0;en<Et;en++)Re?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mn.__webglTexture,k,Ht+en):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mn.__webglTexture,k),pn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,je.__webglTexture,ht,Ce+en):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,je.__webglTexture,ht),k!==0?I.blitFramebuffer(Xt,jt,_t,It,ie,ge,_t,It,I.COLOR_BUFFER_BIT,I.NEAREST):pn?I.copyTexSubImage3D(Ae,ht,ie,ge,Ce+en,Xt,jt,_t,It):I.copyTexSubImage2D(Ae,ht,ie,ge,Xt,jt,_t,It);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else pn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ae,ht,ie,ge,Ce,_t,It,Et,_e,Vt,Se.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ae,ht,ie,ge,Ce,_t,It,Et,_e,Se.data):I.texSubImage3D(Ae,ht,ie,ge,Ce,_t,It,Et,_e,Vt,Se):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ht,ie,ge,_t,It,_e,Vt,Se.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ht,ie,ge,Se.width,Se.height,_e,Se.data):I.texSubImage2D(I.TEXTURE_2D,ht,ie,ge,_t,It,_e,Vt,Se);I.pixelStorei(I.UNPACK_ROW_LENGTH,ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,on),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ji),I.pixelStorei(I.UNPACK_SKIP_ROWS,an),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qs),ht===0&&U.generateMipmaps&&I.generateMipmap(Ae),ct.unbindTexture()},this.initRenderTarget=function(A){pt.get(A).__webglFramebuffer===void 0&&yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?yt.setTextureCube(A,0):A.isData3DTexture?yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?yt.setTexture2DArray(A,0):yt.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Zx=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","KeyH","KeyX","ShiftLeft","ShiftRight","Space","Tab"]);class Qx{constructor(t){this.element=t,window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("mousedown",this.handleMouseDown),document.addEventListener("mouseup",this.handleMouseUp),document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError),this.element.addEventListener("contextmenu",this.handleContextMenu),this.element.addEventListener("mouseleave",this.handleMouseLeave)}element;keys=new Set;pressed=new Set;buttons=new Set;deltaX=0;deltaY=0;pointerNx=0;pointerNy=0;locked=!1;unlockedInput=!1;disposed=!1;rawInput=!1;onLockChange;onLockError;get isLocked(){return this.locked}setUnlockedInput(t){this.unlockedInput=t,!t&&!this.locked&&(this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0)}getEdgeTurn(){if(this.locked||!this.unlockedInput)return{x:0,y:0};const t=.07,e=n=>{const i=Math.abs(n);return i<=1-t?0:Math.sign(n)*Math.min(1,(i-(1-t))/t)};return{x:e(this.pointerNx),y:e(this.pointerNy)}}get hasUnlockedInput(){return this.unlockedInput}injectMouseButton(t,e){e?(this.buttons.has(t)||this.pressed.add(`Mouse${t}`),this.buttons.add(t)):this.buttons.delete(t)}injectMouseDelta(t,e){this.deltaX+=t,this.deltaY+=e}requestPointerLock(){if(this.locked)return;const t=e=>Promise.resolve(this.element.requestPointerLock(e));t({unadjustedMovement:!0}).then(()=>this.rawInput=!0,e=>{if(this.rawInput=!1,e instanceof DOMException&&e.name==="NotSupportedError")return t().catch(()=>this.onLockError?.());this.onLockError?.()})}exitPointerLock(){document.pointerLockElement===this.element&&document.exitPointerLock()}consumeMouseDelta(){const t={x:this.deltaX,y:this.deltaY};return this.deltaX=0,this.deltaY=0,t}peekMouseDelta(){return{x:this.deltaX,y:this.deltaY}}isDown(t){return this.keys.has(t)}isMouseDown(t){return this.buttons.has(t)}wasPressed(t){return this.pressed.has(t)}getMoveAxes(){let t=0,e=0;return this.isDown("KeyW")&&(t+=1),this.isDown("KeyS")&&(t-=1),this.isDown("KeyD")&&(e+=1),this.isDown("KeyA")&&(e-=1),{forward:t,strafe:e}}getLeanAxis(){return(this.isDown("KeyE")?1:0)-(this.isDown("KeyQ")?1:0)}get sprintHeld(){return this.isDown("ShiftLeft")||this.isDown("ShiftRight")}endFrame(){this.pressed.clear()}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mousedown",this.handleMouseDown),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError),this.element.removeEventListener("contextmenu",this.handleContextMenu),this.element.removeEventListener("mouseleave",this.handleMouseLeave))}handleKeyDown=t=>{t.code!=="Escape"&&(this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code),this.locked&&(Zx.has(t.code)||t.code.startsWith("Arrow"))&&t.preventDefault())};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0};handleMouseLeave=()=>{this.pointerNx=0,this.pointerNy=0};handleMouseMove=t=>{if(!this.locked){if(!this.unlockedInput||t.target!==this.element)return;const e=this.element.getBoundingClientRect();e.width>0&&e.height>0&&(this.pointerNx=Math.max(-1,Math.min(1,(t.clientX-e.left)/e.width*2-1)),this.pointerNy=Math.max(-1,Math.min(1,(t.clientY-e.top)/e.height*2-1)))}this.deltaX+=t.movementX||0,this.deltaY+=t.movementY||0};handleMouseDown=t=>{!this.locked&&(!this.unlockedInput||t.target!==this.element)||(this.buttons.add(t.button),this.pressed.add(`Mouse${t.button}`),t.button===2&&t.preventDefault())};handleMouseUp=t=>{this.buttons.delete(t.button)};handlePointerLockChange=()=>{const t=document.pointerLockElement===this.element;t!==this.locked&&(this.locked=t,t||(this.keys.clear(),this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0),this.onLockChange?.(t))};handlePointerLockError=()=>{this.onLockError?.()};handleContextMenu=t=>{t.preventDefault()}}class Jx{position=new S(0,0,8.7);velocity=new S;colliders=[];radius=.28;height=1.72;walkSpeed=2.65;sprintSpeed=4.65;bobPhase=0;justStepped=!1;sprinting=!1;isMoving=!1;groundSpeed=0;stepCounter=0;addCollider(t){this.colliders.push(t.clone())}addBox(t,e,n,i,s,a){this.colliders.push(new Ge(new S(Math.min(t,e),Math.min(n,i),Math.min(s,a)),new S(Math.max(t,e),Math.max(n,i),Math.max(s,a))))}setSpawn(t,e){this.position.set(t,0,e),this.velocity.set(0,0,0),this.bobPhase=0,this.stepCounter=0,this.groundSpeed=0,this.sprinting=!1,this.isMoving=!1}canOccupy(t,e,n=this.radius){const s=this.height;for(const a of this.colliders){if(a.max.y<=.12||a.min.y>=s)continue;const r=Math.max(a.min.x,Math.min(t,a.max.x)),c=Math.max(a.min.z,Math.min(e,a.max.z)),l=t-r,h=e-c;if(l*l+h*h<n*n)return!1}return!0}raycastDistance(t,e,n){let i=n;for(const s of this.colliders){const a=this.rayBox(t,e,s,i);a!==null&&a<i&&(i=a)}return i}rayBox(t,e,n,i){let s=0,a=i;const r=["x","y","z"];for(const c of r){const l=t[c],h=e[c],d=n.min[c],u=n.max[c];if(Math.abs(h)<1e-8){if(l<d||l>u)return null;continue}let f=(d-l)/h,m=(u-l)/h;if(f>m){const x=f;f=m,m=x}if(s=Math.max(s,f),a=Math.min(a,m),s>a)return null}return s>=0?s:null}update(t,e){const n=Math.min(t,.05);this.justStepped=!1;const i=Math.sin(e.yaw),s=Math.cos(e.yaw);let a=-i*e.forward+s*e.strafe,r=-s*e.forward-i*e.strafe;const c=Math.hypot(a,r);c>1&&(a/=c,r/=c);const l=c>.01;this.sprinting=e.sprint&&e.forward>.1&&e.speedScale>.72&&l;const h=(this.sprinting?this.sprintSpeed:this.walkSpeed)*e.speedScale,d=a*h,u=r*h,f=l?this.sprinting?10.5:14:12.5,m=1-Math.exp(-f*n);this.velocity.x+=(d-this.velocity.x)*m,this.velocity.z+=(u-this.velocity.z)*m;const x=this.position.x+this.velocity.x*n;this.canOccupy(x,this.position.z)?this.position.x=x:this.velocity.x=0;const g=this.position.z+this.velocity.z*n;if(this.canOccupy(this.position.x,g)?this.position.z=g:this.velocity.z=0,this.position.y=0,this.groundSpeed=Math.hypot(this.velocity.x,this.velocity.z),this.isMoving=this.groundSpeed>.18,this.isMoving){const p=this.sprinting?1.08:.78,v=this.groundSpeed/p*Math.PI*n;this.bobPhase+=v;const y=Math.floor(this.bobPhase/Math.PI);y!==this.stepCounter&&(this.stepCounter=y,this.justStepped=!0)}else{const p=Math.round(this.bobPhase/Math.PI)*Math.PI;this.bobPhase+=(p-this.bobPhase)*(1-Math.exp(-8*n)),this.stepCounter=Math.round(this.bobPhase/Math.PI)}}}class be{value;target;velocity=0;stiffness;damping;mass;constructor(t=0,e=120,n=18,i=1){this.value=t,this.target=t,this.stiffness=e,this.damping=n,this.mass=i}step(t,e){if(e!==void 0&&(this.target=e),t<=0)return this.value;const n=Math.min(t,.05),i=Math.max(1,Math.ceil(n/(1/140))),s=n/i,a=1/this.mass;for(let r=0;r<i;r++){const c=(this.target-this.value)*this.stiffness,l=-this.velocity*this.damping,h=(c+l)*a;this.velocity+=h*s,this.value+=this.velocity*s}return this.value}impulse(t){this.velocity+=t}snap(t){this.value=t,this.target=t,this.velocity=0}configure(t,e,n=this.mass){this.stiffness=t,this.damping=e,this.mass=n}}class tv{camera;targetYaw=0;targetPitch=0;bodyYawSpring=new be(0,46,12,1);recoilPitch=new be(0,105,13,1);recoilYaw=new be(0,88,11.5,1);recoilRoll=new be(0,96,12,1);leanSpring=new be(0,78,12.5,1);adsSpring=new be(0,78,13.5,1);sprintSpring=new be(0,44,13,1);bobBlend=new be(0,48,13,1);fovSpring=new be(96,70,14,1);swayX=new be(0,84,15,1);swayY=new be(0,84,15,1);inertiaRoll=new be(0,58,10.5,1);inertiaPitch=new be(0,52,11,1);chestOffset=new S(.1,1.385,-.055);tmpPosition=new S;baseFov=96;adsFov=67;adsZoom=1;adsTime=1;deadzoneRad=Dt.degToRad(4.5);sensitivity=.00205;sensitivityScale=1;aimSensitivity=1;bobScale=1;bodyYaw=0;adsBlend=0;sprintBlend=0;lean=0;bobBlendValue=0;viewYaw=0;viewPitch=0;lookSensitivityNow=1;lookSpeed=0;recoilMotion=0;motionDirX=0;motionDirY=0;cameraHeight=1.385;leanOffsetApplied=0;pendingLookX=0;pendingLookY=0;elapsed=0;breathPitch=0;breathYaw=0;breathRoll=0;shakeX=0;shakeY=0;shakeRoll=0;trauma=0;constructor(t){this.camera=t,this.camera.rotation.order="YXZ",this.camera.fov=this.baseFov,this.camera.near=.025,this.camera.far=70,this.camera.updateProjectionMatrix(),this.fovSpring.snap(this.baseFov)}reset(t=0,e=0){this.targetYaw=t,this.targetPitch=e,this.bodyYawSpring.snap(t),this.bodyYaw=t,this.viewYaw=t,this.viewPitch=e,this.recoilPitch.snap(0),this.recoilYaw.snap(0),this.recoilRoll.snap(0),this.leanSpring.snap(0),this.adsSpring.snap(0),this.sprintSpring.snap(0),this.bobBlend.snap(0),this.swayX.snap(0),this.swayY.snap(0),this.inertiaRoll.snap(0),this.inertiaPitch.snap(0),this.breathPitch=0,this.breathYaw=0,this.breathRoll=0,this.shakeX=0,this.shakeY=0,this.shakeRoll=0,this.trauma=0,this.pendingLookX=0,this.pendingLookY=0,this.lookSpeed=0,this.recoilMotion=0,this.adsBlend=0,this.sprintBlend=0,this.lean=0,this.fovSpring.target=this.baseFov}applyLook(t,e){if(t===0&&e===0)return;const n=this.sensitivityScale*(1-.32*this.adsBlend)*Dt.lerp(1,this.aimSensitivity,Dt.clamp(this.adsBlend,0,1))/Math.pow(this.adsZoom,.85*Dt.clamp(this.adsBlend,0,1));this.lookSensitivityNow=n;const i=this.sensitivity*n;this.targetYaw-=t*i,this.targetPitch-=e*i,this.targetPitch=Dt.clamp(this.targetPitch,-1.12,1.04),this.pendingLookX+=t,this.pendingLookY+=e,this.targetYaw>Math.PI*4&&(this.targetYaw-=Math.PI*2),this.targetYaw<-Math.PI*4&&(this.targetYaw+=Math.PI*2)}addRecoil(t,e,n){this.recoilPitch.impulse(t),this.recoilYaw.impulse(e),this.recoilRoll.impulse(n),this.recoilMotion=Math.min(1.4,this.recoilMotion+Math.abs(t)*.095),this.swayY.impulse(t*.055),this.addTrauma(Math.min(.6,Math.abs(t)*.082))}addPositionJolt(t,e){this.swayX.impulse(t),this.swayY.impulse(e),this.addTrauma(Math.min(.2,(Math.abs(t)+Math.abs(e))*.9))}addTrauma(t){this.trauma=Dt.clamp(this.trauma+t,0,1)}setDeadzoneDegrees(t){this.deadzoneRad=Dt.degToRad(Dt.clamp(t,0,14))}setBobScale(t){this.bobScale=Dt.clamp(t,0,2.5)}setBaseFov(t){this.baseFov=Dt.clamp(t,72,118)}update(t,e,n){const i=Math.min(Math.max(t,1e-4),.05);this.elapsed+=i,this.adsSpring.step(i/this.adsTime,n.ads),this.adsBlend=Dt.clamp(this.adsSpring.value,0,1.05),this.sprintSpring.step(i,n.sprinting?1:0),this.sprintBlend=Dt.clamp(this.sprintSpring.value,0,1.1);const s=this.targetYaw-this.bodyYaw,a=Dt.clamp(s,-this.deadzoneRad,this.deadzoneRad),r=this.targetYaw-a;this.bodyYawSpring.step(i,r),this.bodyYaw=this.bodyYawSpring.value,this.viewYaw=this.targetYaw,this.viewPitch=this.targetPitch,this.recoilPitch.step(i,0),this.recoilYaw.step(i,0),this.recoilRoll.step(i,0);const c=this.pendingLookX,l=this.pendingLookY;this.pendingLookX=0,this.pendingLookY=0;const h=Math.hypot(c,l)/i,d=1-Math.exp(-14*i);if(this.lookSpeed+=(h-this.lookSpeed)*d,h>1){const B=1/Math.hypot(c,l),K=-c*B,Q=l*B;this.motionDirX+=(K-this.motionDirX)*d,this.motionDirY+=(Q-this.motionDirY)*d}this.recoilMotion=Math.max(0,this.recoilMotion-i*2.4);const u=Dt.clamp(this.adsBlend,0,1),f=1+(this.adsZoom-1)*.3*u,m=(1-.55*u)/f*(1-.35*Math.min(1,Math.max(0,this.sprintBlend))),x=this.elapsed;this.breathPitch=(Math.sin(x*1.15)*.0026+Math.sin(x*2.3+.7)*9e-4)*m,this.breathYaw=(Math.sin(x*.63+1.1)*.0019+Math.sin(x*1.71)*7e-4)*m,this.breathRoll=Math.sin(x*.47+.3)*.0024*m,this.trauma=Math.max(0,this.trauma-i*(.9+this.trauma*1.4));const g=this.trauma*this.trauma,p=x*29;this.shakeX=(Math.sin(p*1+.3)+Math.sin(p*1.73+2.1)*.6+Math.sin(p*2.61+4.2)*.35)*g*.026,this.shakeY=(Math.sin(p*1.19+1.4)+Math.sin(p*2.11+.2)*.6+Math.sin(p*2.83+3.3)*.35)*g*.022,this.shakeRoll=(Math.sin(p*.87+2.7)+Math.sin(p*1.61+.9)*.5)*g*.034;const v=Dt.clamp(-c*.0011,-.026,.026),y=Dt.clamp(l*9e-4,-.02,.02);this.swayX.step(i,v),this.swayY.step(i,y);const M=Dt.clamp(n.lean,-1,1);this.leanSpring.step(i,M),this.lean=Dt.clamp(this.leanSpring.value,-1.15,1.15);let E=this.lean*.34;if(Math.abs(E)>.001){const B=Math.sin(this.bodyYaw),K=Math.cos(this.bodyYaw),Q=e.position.x+K*E,Y=e.position.z-B*E;if(!e.canOccupy(Q,Y,.13)){const Tt=Math.sign(E),ut=E*.45,Rt=e.position.x+K*ut,Lt=e.position.z-B*ut;E=e.canOccupy(Rt,Lt,.13)?ut:Tt*.04}}this.leanOffsetApplied=E;const R=Dt.clamp(e.groundSpeed/e.walkSpeed,0,1.5);this.bobBlend.step(i,R>.04?Math.min(R,1.25):0),this.bobBlendValue=this.bobBlend.value;const C=1-.62*Dt.clamp(this.adsBlend,0,1),_=1-.3*Math.min(1,Math.abs(this.lean)),b=this.bobBlendValue*this.bobScale*C*_,P=1+.36*this.sprintBlend,D=e.bobPhase,F=Math.sin(D*2)*.021*b*P,O=Math.sin(D)*.0145*b*P,H=Math.sin(D*2+.85)*.0055*b,V=Math.sin(D+.6)*.004*b,Z=Math.sin(this.elapsed*1.35)*.0034,z=Math.sin(this.elapsed*.72+.8)*.0022,nt=-.042*this.sprintBlend,st=.022*Dt.clamp(this.adsBlend,0,1),et=F+H+Z+nt,wt=O+V+z,Wt=Math.sin(D)*.0085*b*P+Math.sin(this.elapsed*.6)*.0018,kt=(Math.sin(D*2+.35)*.0042+Math.sin(this.elapsed*1.05)*.0012)*b,St=Math.sin(D)*.0048*b*P,j=e.velocity.x*Math.cos(this.viewYaw)-e.velocity.z*Math.sin(this.viewYaw),J=Dt.clamp(j/e.walkSpeed,-1.2,1.2)*.012,Mt=Math.sin(this.bodyYaw),Ft=Math.cos(this.bodyYaw),G=this.chestOffset.x+E,it=this.chestOffset.z,Ct=e.position.x+Ft*G+Mt*it,I=e.position.z-Mt*G+Ft*it,Kt=Math.sin(this.viewYaw),Nt=Math.cos(this.viewYaw),ct=-Kt,$t=wt+this.swayX.value+this.shakeY*.42+this.breathYaw*1.1,pt=this.chestOffset.y-Math.abs(this.lean)*.052+st+et+this.swayY.value+this.shakeX*.36+this.breathPitch*.9;this.tmpPosition.set(Ct+Nt*$t,Math.max(.55,pt),I+ct*$t),this.cameraHeight=this.tmpPosition.y,this.camera.position.copy(this.tmpPosition);const yt=this.viewPitch+this.recoilPitch.value+kt+this.breathPitch+this.shakeX,te=this.viewYaw+this.recoilYaw.value+St+this.breathYaw+this.shakeY,re=-this.lean*.215+this.recoilRoll.value+Wt+J+this.breathRoll+this.shakeRoll;this.camera.rotation.set(yt,te,re);const L=Dt.radToDeg(2*Math.atan(Math.tan(Dt.degToRad(this.adsFov)/2)/this.adsZoom)),w=this.baseFov+(L-this.baseFov)*Dt.clamp(this.adsBlend,0,1);this.fovSpring.step(i,w),Math.abs(this.camera.fov-this.fovSpring.value)>.002&&(this.camera.fov=this.fovSpring.value,this.camera.updateProjectionMatrix()),this.camera.updateMatrixWorld()}getWeaponLag(){const t=Dt.clamp(this.targetYaw-this.bodyYaw,-this.deadzoneRad,this.deadzoneRad);return{yaw:Dt.clamp(t*.62,-.17,.17),pitch:Dt.clamp(this.swayY.value*-1.4,-.12,.12),roll:Dt.clamp((this.targetYaw-this.bodyYaw)*.035+this.swayX.value*.5,-.09,.09)}}getAimRay(t,e){t.copy(this.camera.position),this.camera.getWorldDirection(e)}getAimYaw(){return this.viewYaw}getMotionBlur(){const t=Dt.clamp(this.lookSpeed/2600,0,1),e=Dt.clamp(t+this.recoilMotion*.75,0,1.35);return{x:this.motionDirX,y:this.motionDirY,amount:e}}getForwardHorizontal(t){return t.set(-Math.sin(this.viewYaw),0,-Math.cos(this.viewYaw)),t}getRightHorizontal(t){return t.set(Math.cos(this.viewYaw),0,-Math.sin(this.viewYaw)),t}getTargetYaw(){return this.targetYaw}getTargetPitch(){return this.targetPitch}getDeadzoneDegrees(){return Dt.radToDeg(this.deadzoneRad)}}const ev={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Do{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nv=new Ga(-1,1,1,-1,0,1);class iv extends Te{constructor(){super(),this.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ye([0,2,0,0,2,0],2))}}const sv=new iv;class Au{constructor(t){this._mesh=new q(sv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,nv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ru extends Do{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=su.clone(t.uniforms),this.material=new Je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Au(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $h extends Do{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class ov extends Do{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class av{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:si}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ru(ev),this.copyPass.material.blending=ei,this.clock=new i0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}$h!==void 0&&(a instanceof $h?n=!0:a instanceof ov&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rv extends Do{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const lv={fisheye:.72,chromatic:.5,vignette:.62,grain:.55,bloom:.48,motionBlur:.75,exposureBias:0,autoExposure:!0},Ca=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Es=16,cv=`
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
        vec2 uv = (cell + sub) / ${Es}.0;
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
`,hv=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tMeter;

  void main() {
    float sum = 0.0;
    float wsum = 0.0;
    for (int y = 0; y < ${Es}; y++) {
      for (int x = 0; x < ${Es}; x++) {
        vec4 m = texture2D(tMeter, (vec2(float(x), float(y)) + 0.5) / ${Es}.0);
        sum += m.r * m.g;
        wsum += m.g;
      }
    }
    gl_FragColor = vec4(sum / max(wsum, 0.0001), wsum, 0.0, 1.0);
  }
`,dv=`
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
`;class uv extends Do{key=.0135;minEv=-3;maxEv=3.5;speedUp=1.45;speedDown=4.6;meterTarget;reduceTarget;history;meterMat;reduceMat;adaptMat;quad;readBuffer=new Float32Array(4);index=0;frame=0;constructor(){super(),this.needsSwap=!1;const t={minFilter:Ve,magFilter:Ve,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.meterTarget=new un(Es,Es,{...t,type:si}),this.reduceTarget=new un(1,1,{...t,type:si});const e=new un(1,1,{...t,type:dn}),n=new un(1,1,{...t,type:dn});this.history=[e,n];for(const i of[this.meterTarget,this.reduceTarget,e,n])i.texture.colorSpace=An;this.meterMat=new Je({name:"BodycamMeterShader",uniforms:{tScene:{value:null}},vertexShader:Ca,fragmentShader:cv,depthTest:!1,depthWrite:!1}),this.reduceMat=new Je({name:"BodycamReduceShader",uniforms:{tMeter:{value:null}},vertexShader:Ca,fragmentShader:hv,depthTest:!1,depthWrite:!1}),this.adaptMat=new Je({name:"BodycamAdaptShader",uniforms:{tPrev:{value:null},tCurrent:{value:null},uDelta:{value:.016},uKey:{value:this.key},uMinEv:{value:this.minEv},uMaxEv:{value:this.maxEv},uSpeedUp:{value:this.speedUp},uSpeedDown:{value:this.speedDown},uSnap:{value:1}},vertexShader:Ca,fragmentShader:dv,depthTest:!1,depthWrite:!1}),this.quad=new Au(this.meterMat)}get texture(){return this.history[this.index].texture}reset(t,e=0){const n=t.getRenderTarget(),i=t.getClearColor(new gt),s=t.getClearAlpha();t.setClearColor(new gt(e,0,0),1);for(const a of this.history)t.setRenderTarget(a),t.clear(!0,!1,!1);t.setClearColor(i,s),t.setRenderTarget(n),this.frame=0}readEv(t){try{return t.readRenderTargetPixels(this.history[this.index],0,0,1,1,this.readBuffer),this.readBuffer[0]}catch{return Number.NaN}}render(t,e,n,i,s){const a=t.getRenderTarget(),r=t.autoClear;t.autoClear=!1,this.meterMat.uniforms.tScene.value=n.texture,this.quad.material=this.meterMat,t.setRenderTarget(this.meterTarget),this.quad.render(t),this.reduceMat.uniforms.tMeter.value=this.meterTarget.texture,this.quad.material=this.reduceMat,t.setRenderTarget(this.reduceTarget),this.quad.render(t);const c=this.history[this.index],l=this.history[1-this.index],h=this.adaptMat.uniforms;h.tPrev.value=c.texture,h.tCurrent.value=this.reduceTarget.texture,h.uDelta.value=Math.min(Math.max(i,0),.1),h.uKey.value=this.key,h.uMinEv.value=this.minEv,h.uMaxEv.value=this.maxEv,h.uSpeedUp.value=this.speedUp,h.uSpeedDown.value=this.speedDown,h.uSnap.value=this.frame<20?1:0,this.quad.material=this.adaptMat,t.setRenderTarget(l),this.quad.render(t),this.index=1-this.index,this.frame+=1,t.autoClear=r,t.setRenderTarget(a)}dispose(){this.meterTarget.dispose(),this.reduceTarget.dispose(),this.history[0].dispose(),this.history[1].dispose(),this.meterMat.dispose(),this.reduceMat.dispose(),this.adaptMat.dispose(),this.quad.dispose(),super.dispose()}}const fv={name:"BodycamShader",uniforms:{tDiffuse:{value:null},tExposure:{value:null},uResolution:{value:new dt(1920,1080)},uAspect:{value:16/9},uTime:{value:0},uFisheye:{value:.55},uChromatic:{value:.5},uVignette:{value:.62},uGrain:{value:.55},uBloom:{value:.55},uMotionDir:{value:new dt(0,0)},uMotionAmount:{value:0},uExposureBias:{value:0},uKick:{value:0},uAutoExposure:{value:1},uManualEv:{value:1.2}},vertexShader:Ca,fragmentShader:`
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
  `};class pv{composer;autoExpose;renderer;scene;camera;finalPass;params={...lv};quality="high";kick=0;evTimer=0;lastEv=0;constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n;const i=t.getDrawingBufferSize(new dt),s=new un(Math.max(1,i.x),Math.max(1,i.y),{type:si,minFilter:Ve,magFilter:Ve,depthBuffer:!0,stencilBuffer:!1,samples:2});this.composer=new av(t,s);const a=new rv(e,n);this.autoExpose=new uv,this.finalPass=new Ru(fv),this.finalPass.uniforms.tExposure.value=this.autoExpose.texture,this.composer.addPass(a),this.composer.addPass(this.autoExpose),this.composer.addPass(this.finalPass)}setParams(t){Object.assign(this.params,t)}setQuality(t){if(this.quality===t)return;this.quality=t;const e=t==="high"?2:0;for(const n of[this.composer.renderTarget1,this.composer.renderTarget2])n.samples!==e&&(n.samples=e,n.dispose());this.renderer.toneMapping=t==="potato"?Ql:Bn}get qualityMode(){return this.quality}async precompile(){this.renderer.setRenderTarget(this.quality==="potato"?null:this.composer.renderTarget1);const t=this.renderer.compileAsync(this.scene,this.camera);this.renderer.setRenderTarget(null),await t}compile(){this.renderer.setRenderTarget(this.quality==="potato"?null:this.composer.renderTarget1),this.renderer.compile(this.scene,this.camera),this.renderer.setRenderTarget(null)}setSize(t,e,n){const i=Math.max(1,Math.round(t)),s=Math.max(1,Math.round(e)),a=Math.max(.5,n);this.composer.setPixelRatio(a),this.composer.setSize(i,s),this.finalPass.uniforms.uResolution.value.set(Math.max(1,Math.round(i*a)),Math.max(1,Math.round(s*a))),this.finalPass.uniforms.uAspect.value=i/s}kickExposure(t=1.3){this.kick=Math.min(2.15,this.kick*.55+t)}render(t,e,n){const i=Math.min(Math.max(t,0),.1),s=this.params;if(this.quality==="potato"){const r=Math.min(3,Math.max(-3,s.exposureBias));this.renderer.toneMappingExposure=2.1*Math.pow(2,r),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera);return}this.kick*=Math.exp(-i*6.2),this.kick<.002&&(this.kick=0),this.evTimer=Math.max(0,this.evTimer-i);const a=this.finalPass.uniforms;a.uTime.value=n,a.uFisheye.value=s.fisheye,a.uChromatic.value=s.chromatic,a.uVignette.value=s.vignette,a.uGrain.value=s.grain,a.uBloom.value=s.bloom,a.uMotionDir.value.set(e.x,e.y),a.uMotionAmount.value=Math.min(1.6,Math.max(0,e.amount)*s.motionBlur),a.uExposureBias.value=s.exposureBias,a.uKick.value=this.kick,a.uAutoExposure.value=s.autoExposure?1:0,this.composer.render(i)}readExposureEv(){if(this.evTimer>0)return this.lastEv;this.evTimer=.2;const t=this.autoExpose.readEv(this.renderer);return Number.isFinite(t)&&(this.lastEv=t),t}dispose(){this.finalPass.dispose(),this.autoExpose.dispose(),this.composer.dispose()}}const mv=[["shot1","audio/g18_shot_1.wav"],["shot2","audio/g18_shot_2.wav"],["dryFire","audio/g18_dry_fire.wav"],["magRelease","audio/g18_mag_release.wav"],["magInsert","audio/g18_mag_insert.wav"],["slideRack","audio/g18_slide_rack.wav"],["slideForward","audio/g18_slide_forward.wav"]];class gv{ctx=null;master=null;dry=null;reverbIn=null;noiseWhite=null;noiseBrown=null;ambientStarted=!1;samples={};shotFlip=0;volume=.82;muted=!1;get isReady(){return this.ctx!==null&&this.ctx.state==="running"}async unlock(){this.initialize(),this.ctx?.state==="suspended"&&await this.ctx.resume().catch(()=>{})}initialize(){if(this.ctx)return;const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t({latencyHint:"interactive"});this.ctx=e;const n=e.createGain();n.gain.value=this.muted?0:this.volume;const i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=5.5,i.attack.value=.002,i.release.value=.22,n.connect(i),i.connect(e.destination),this.master=n;const s=e.createGain();s.gain.value=1,s.connect(n),this.dry=s;const a=e.createGain();a.gain.value=1;const r=e.createConvolver();r.buffer=this.createIndoorImpulse(e,2.6);const c=e.createGain();c.gain.value=.62,a.connect(r),r.connect(c),c.connect(n),this.reverbIn=a,this.noiseWhite=this.createNoiseBuffer(e,2.5,!1),this.noiseBrown=this.createNoiseBuffer(e,4,!0),this.startAmbientBed()}async preload(){if(this.initialize(),typeof OfflineAudioContext>"u")return;const t=new OfflineAudioContext(1,1,48e3);await Promise.all(mv.map(async([e,n])=>{try{const i=new URL(n,document.baseURI).toString(),s=await fetch(i);if(!s.ok)return;const a=await s.arrayBuffer(),r=await t.decodeAudioData(a);this.samples[e]=r}catch{}}))}playSample(t,e,n=1,i=.12){if(!this.ctx||!this.dry)return!1;const s=this.samples[t];if(!s)return!1;const a=this.ctx.currentTime+.001,r=this.ctx.createBufferSource();r.buffer=s,r.playbackRate.value=n;const c=this.ctx.createGain();return c.gain.value=e,r.connect(c),this.route(c,i,a),r.start(a),!0}createNoiseBuffer(t,e,n){const i=Math.floor(t.sampleRate*e),s=t.createBuffer(1,i,t.sampleRate),a=s.getChannelData(0);let r=0;for(let c=0;c<i;c++){const l=Math.random()*2-1;n?(r=(r+.02*l)/1.02,a[c]=r*3.5):a[c]=l}return s}createIndoorImpulse(t,e){const n=t.sampleRate,i=Math.floor(n*e),s=t.createBuffer(2,i,n),a=[.007,.013,.021,.034,.049,.071,.096,.128],r=[.8,.55,.66,.42,.36,.3,.22,.16];for(let c=0;c<2;c++){const l=s.getChannelData(c);let h=0;for(let d=0;d<i;d++){const u=d/n,f=Math.exp(-u*2.25)*(1-Math.exp(-u*280)),m=(Math.random()*2-1)*f*.34,x=.16+.45*Math.exp(-u*2.8);h+=(m-h)*x,l[d]=h}for(let d=0;d<a.length;d++){const u=Math.floor((a[d]+c*.0025)*n);if(u<i){const f=(d+c)%2===0?1:-1;l[u]+=f*r[d]*(c===0?.72:.64)}}}return s}startAmbientBed(){if(!this.ctx||!this.master||!this.noiseBrown||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.currentTime,n=t.createGain();n.gain.value=.055,n.connect(this.master);const i=t.createBufferSource();i.buffer=this.noiseBrown,i.loop=!0;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=150,s.Q.value=.6;const a=t.createGain();a.gain.value=.85,i.connect(s),s.connect(a),a.connect(n),i.start(e);for(const[r,c]of[[60,.09],[120,.035],[180,.012]]){const l=t.createOscillator();l.type="sine",l.frequency.value=r;const h=t.createGain();h.gain.value=c,l.connect(h),h.connect(n),l.start(e)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.02)}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.02)}get now(){return this.ctx?this.ctx.currentTime:0}route(t,e,n){if(!(!this.ctx||!this.dry||!this.reverbIn)&&(t.connect(this.dry),e>.001)){const i=this.ctx.createGain();i.gain.value=e,t.connect(i),i.connect(this.reverbIn)}}tone(t,e,n,i,s,a,r,c=.002,l=.28){if(!this.ctx)return;const h=this.ctx,d=h.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(1,e),a),n!==e&&d.frequency.exponentialRampToValueAtTime(Math.max(1,n),a+i*l);const u=h.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),a+c),u.gain.exponentialRampToValueAtTime(1e-4,a+i),d.connect(u),this.route(u,r,a),d.start(a),d.stop(a+i+.03)}noiseBurst(t,e,n){if(!this.ctx)return;const i=this.ctx,s=i.createBufferSource();s.buffer=n.brown?this.noiseBrown:this.noiseWhite,s.loop=!0,n.playbackRate&&(s.playbackRate.value=n.playbackRate);const a=i.createBiquadFilter();a.type=n.type??"bandpass",a.frequency.setValueAtTime(n.freq??1200,t),n.freqEnd!==void 0&&a.frequency.exponentialRampToValueAtTime(Math.max(20,n.freqEnd),t+e*.7),a.Q.value=n.q??.8;const r=i.createGain(),c=n.attack??.002;r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,n.peak),t+c),r.gain.exponentialRampToValueAtTime(1e-4,t+e),s.connect(a),a.connect(r),this.route(r,n.wet,t);const l=Math.random()*1.4;s.start(t,l),s.stop(t+e+.03)}shot(t=1,e=1){if(!this.ctx)return;const n=t>=.5&&e>=1,i=(.975+Math.random()*.05)*e,s=(.84+Math.random()*.08)*Math.min(1.25,t),a=this.shotFlip++%2===0;if(n&&((a?this.playSample("shot1",s,i,.1):this.playSample("shot2",s,i,.1))||this.playSample("shot1",s,i,.1)))return;const r=this.now+.001,c=Math.min(1.25,t),l=t<.5,h=1/e;this.noiseBurst(r,.045,{type:"highpass",freq:2800*e,q:.7,peak:l?.12:c,wet:.35,attack:8e-4}),this.noiseBurst(r,.15*h,{type:"bandpass",freq:1650*e,freqEnd:520*e,q:.62,peak:.95*c,wet:l?.25:.62,attack:l?.004:.001}),this.tone("sine",185*e,46*e,.19*h,1.15*c,r,.36,.002,.42),this.tone("triangle",310*e,72*e,.085*h,.5*c,r,.3,.001,.5),l||this.noiseBurst(r+.012,.32*h,{type:"bandpass",freq:720*e,freqEnd:290*e,q:.7,peak:.36*c,wet:.9,attack:.02}),this.noiseBurst(r+.028,.035,{type:"bandpass",freq:3100,q:2.2,peak:.26,wet:.18,attack:.001}),this.tone("square",1400,720,.045,.12,r+.03,.15,.001,.5)}dryFire(){if(this.playSample("dryFire",.78,.97+Math.random()*.06,.1))return;const t=this.now+.001;this.tone("square",1100,620,.018,.22,t,.12,.001,.4),this.noiseBurst(t,.025,{type:"highpass",freq:2600,q:.8,peak:.25,wet:.15,attack:.001})}flashlightClick(){const t=this.now+.001;this.tone("square",2100,1500,.015,.12,t,.08,.001,.5),this.noiseBurst(t,.018,{type:"highpass",freq:3800,q:1.2,peak:.15,wet:.08,attack:.001})}magRelease(){if(this.playSample("magRelease",.82,.98+Math.random()*.04,.12))return;const t=this.now+.001;this.tone("square",1680,780,.035,.2,t,.15,.001,.45),this.noiseBurst(t,.04,{type:"bandpass",freq:2400,q:1.8,peak:.3,wet:.18,attack:.001}),this.noiseBurst(t+.02,.11,{type:"bandpass",freq:1300,freqEnd:640,q:1.2,peak:.13,wet:.12,attack:.01})}magDrop(){if(!this.ctx)return;const t=this.now+.001;this.noiseBurst(t,.05,{type:"bandpass",freq:1250,q:1.3,peak:.26,wet:.35,attack:.001}),this.tone("triangle",420,190,.06,.16,t,.3,.001,.5),this.noiseBurst(t+.09,.03,{type:"bandpass",freq:1900,q:1.6,peak:.1,wet:.35,attack:.001})}magInsert(){if(this.playSample("magInsert",.88,.98+Math.random()*.04,.12))return;const t=this.now+.001;this.tone("sine",160,72,.08,.55,t,.15,.002,.6),this.noiseBurst(t,.055,{type:"bandpass",freq:1750,q:1.4,peak:.48,wet:.2,attack:.001}),this.tone("square",2100,900,.025,.15,t+.006,.15,.001,.4),this.noiseBurst(t+.045,.035,{type:"bandpass",freq:2900,q:2,peak:.24,wet:.2,attack:.001})}slideRack(){if(this.playSample("slideRack",.88,.98+Math.random()*.04,.12))return;const t=this.now+.001;this.noiseBurst(t,.13,{type:"bandpass",freq:2100,freqEnd:3400,q:1.1,peak:.3,wet:.18,attack:.02}),this.tone("sawtooth",480,690,.12,.07,t,.1,.02,.7),this.noiseBurst(t+.135,.04,{type:"bandpass",freq:2600,q:1.5,peak:.46,wet:.25,attack:.001}),this.tone("square",1200,520,.04,.18,t+.135,.2,.001,.4)}slideForward(){if(this.playSample("slideForward",.9,.98+Math.random()*.04,.14))return;const t=this.now+.001;this.noiseBurst(t,.035,{type:"bandpass",freq:3300,q:1.4,peak:.32,wet:.2,attack:.001}),this.tone("square",1500,580,.045,.24,t,.22,.001,.4),this.tone("sine",240,110,.06,.28,t,.2,.001,.5),this.noiseBurst(t+.012,.08,{type:"bandpass",freq:1900,freqEnd:900,q:1.2,peak:.14,wet:.35,attack:.008})}targetPing(t,e,n=1){if(!this.ctx)return;const i=Math.min(.35,Math.max(0,t/343)),s=this.now+i+.001,a=n,r=e==="gong"?392:e==="torso"?610:830,c=e==="gong"?1.25:e==="torso"?.72:.42,l=e==="gong"?[1,2.31,3.86,5.62,7.48]:e==="torso"?[1,2.56,4.21,6.4,8.1]:[1,2.78,4.95,7.3],h=e==="gong"?[.5,.34,.24,.15,.09]:e==="torso"?[.42,.3,.18,.1,.06]:[.4,.24,.14,.08],d=e==="gong"?.55:.4,u=1/(1+t*.055);for(let f=0;f<l.length;f++){const m=r*l[f]*a*(1+(f%2===0?.004:-.003)),x=c/(1+f*.36);this.tone(f===0?"triangle":"sine",m,m*.997,x,h[f]*u,s+f*.002,d,.0015,.9)}this.noiseBurst(s,.022,{type:"bandpass",freq:4200*a,q:2.4,peak:.62*u,wet:.25,attack:5e-4}),this.noiseBurst(s+.004,.09,{type:"bandpass",freq:2600*a,freqEnd:1500*a,q:2.8,peak:.2*u,wet:.35,attack:.004}),this.tone("sine",120,62,.08,.22*u,s,.18,.002,.5)}resetClunk(){const t=this.now+.001;this.tone("sine",130,58,.12,.55,t,.16,.002,.5),this.noiseBurst(t,.05,{type:"bandpass",freq:900,q:1.1,peak:.32,wet:.2,attack:.001})}resetBeep(){const t=this.now+.06;this.tone("square",880,880,.07,.08,t,.25,.003,.9),this.tone("square",1320,1320,.11,.08,t+.09,.35,.003,.9)}resetMechanism(){const t=this.now+.08;this.noiseBurst(t,.9,{type:"bandpass",freq:360,freqEnd:520,q:.8,peak:.22,wet:.3,attack:.08}),this.tone("sawtooth",62,94,.8,.12,t,.2,.08,.9);for(let e=0;e<7;e++){const n=t+.05+e*.105+Math.random()*.03;this.noiseBurst(n,.05,{type:"bandpass",freq:2600+Math.random()*1300,q:3,peak:.12,wet:.35,attack:.002}),this.tone("sine",1700+Math.random()*1400,1500,.1,.045,n,.35,.002,.9)}}footstep(t,e){if(!this.ctx)return;const n=this.now+.001+Math.random()*.01,i=(e?.34:.22)*(.85+Math.random()*.3),s=t==="rubber"?95:t==="plywood"?130:108;this.tone("sine",s,48,.085,i*1.05,n,.22,.002,.5);const a=t==="concrete"?720:t==="plywood"?410:300;this.noiseBurst(n,.085,{type:"bandpass",freq:a*(.85+Math.random()*.3),freqEnd:a*.55,q:t==="plywood"?2.1:1.1,peak:i*.72,wet:.22,attack:.002}),t==="concrete"&&this.noiseBurst(n+.012,.07,{type:"highpass",freq:2300,q:.7,peak:i*.2,wet:.15,attack:.004}),t==="plywood"&&this.tone("triangle",210,150,.1,i*.35,n,.25,.003,.8)}impact(t,e){if(!this.ctx)return;const n=this.now+Math.min(.2,e/343),i=1/(1+e*.06);t==="plywood"?(this.noiseBurst(n,.06,{type:"bandpass",freq:780,q:2.2,peak:.34*i,wet:.25,attack:.001}),this.tone("triangle",190,120,.07,.16*i,n,.25,.001,.7)):t==="rubber"?this.noiseBurst(n,.045,{type:"lowpass",freq:620,q:.8,peak:.3*i,wet:.12,attack:.001}):(this.noiseBurst(n,.05,{type:"bandpass",freq:1700,freqEnd:600,q:.9,peak:.34*i,wet:.3,attack:.001}),this.noiseBurst(n,.025,{type:"highpass",freq:3500,q:.8,peak:.15*i,wet:.2,attack:.001}))}glassBreak(t){if(!this.ctx)return;const e=this.now+Math.min(.25,t/343)+.001,n=1/(1+t*.07);this.noiseBurst(e,.07,{type:"highpass",freq:2600,q:.7,peak:.46*n,wet:.32,attack:8e-4}),this.noiseBurst(e+.008,.2,{type:"bandpass",freq:4800,freqEnd:2200,q:1.15,peak:.34*n,wet:.4,attack:.002}),this.tone("triangle",3100,1800,.16,.13*n,e,.35,.001,.7);const i=4+Math.floor(Math.random()*3);for(let s=0;s<i;s++){const a=e+.02+Math.random()*.2,r=3200+Math.random()*3600;this.noiseBurst(a,.045+Math.random()*.04,{type:"bandpass",freq:r,q:2.4,peak:(.1+Math.random()*.08)*n,wet:.3,attack:.001}),this.tone("sine",r*.72,r*.66,.05+Math.random()*.05,.05*n,a,.3,.001,.9)}}woodBreak(t){if(!this.ctx)return;const e=this.now+Math.min(.25,t/343)+.001,n=1/(1+t*.06);this.noiseBurst(e,.18,{type:"bandpass",freq:760,freqEnd:320,q:1.1,peak:.55*n,wet:.3,attack:.001}),this.noiseBurst(e+.01,.06,{type:"highpass",freq:2300,q:.8,peak:.22*n,wet:.2,attack:.001}),this.tone("triangle",150,62,.16,.42*n,e,.24,.002,.55);for(let i=0;i<4;i++){const s=e+.015+Math.random()*.14;this.noiseBurst(s,.028+Math.random()*.03,{type:"bandpass",freq:850+Math.random()*1400,q:2.2,peak:(.12+Math.random()*.1)*n,wet:.22,attack:.001})}}drumDent(t){if(!this.ctx)return;const e=this.now+Math.min(.25,t/343)+.001,n=1/(1+t*.06);this.tone("sine",178,64,.2,.55*n,e,.22,.002,.45),this.tone("triangle",96,68,.16,.24*n,e,.26,.004,.7),this.noiseBurst(e,.07,{type:"bandpass",freq:540,q:1.2,peak:.34*n,wet:.25,attack:.001}),this.noiseBurst(e,.03,{type:"bandpass",freq:2600,q:2.4,peak:.16*n,wet:.2,attack:.001})}drumBlast(t){if(!this.ctx)return;const e=this.now+Math.min(.3,t/343)+.001,n=1/(1+t*.05);this.tone("sine",92,26,.55,1.15*n,e,.4,.002,.4),this.tone("triangle",170,44,.32,.62*n,e,.32,.002,.35),this.noiseBurst(e,.09,{type:"lowpass",freq:1800,freqEnd:420,q:.7,peak:.72*n,wet:.35,attack:.001}),this.noiseBurst(e+.015,.6,{type:"bandpass",freq:420,freqEnd:120,q:.65,peak:.66*n,wet:.75,attack:.012,brown:!0}),this.noiseBurst(e,.06,{type:"highpass",freq:2400,q:.8,peak:.34*n,wet:.4,attack:8e-4});for(let i=0;i<5;i++){const s=e+.07+Math.random()*.35,a=900+Math.random()*1500;this.noiseBurst(s,.06,{type:"bandpass",freq:a,q:3,peak:(.08+Math.random()*.07)*n,wet:.55,attack:.003})}}sparkZap(t){if(!this.ctx)return;const e=this.now+Math.min(.25,t/343)+.001,n=1/(1+t*.07);this.tone("square",145+Math.random()*60,62,.12,.16*n,e,.2,.001,.4),this.tone("sawtooth",2400+Math.random()*900,520,.07,.09*n,e,.25,.001,.7);for(let i=0;i<3;i++){const s=e+i*(.018+Math.random()*.022);this.noiseBurst(s,.025,{type:"highpass",freq:3200+Math.random()*1800,q:.9,peak:(.22+Math.random()*.12)*n,wet:.25,attack:8e-4})}}shellTinkle(t=.12,e=1){if(!this.ctx)return;const n=this.now+.001,i=(3200+Math.random()*1900)*e;this.tone("sine",i,i*.94,.09,t,n,.25,.001,.9),this.tone("sine",i*2.41,i*2.3,.045,t*.45,n,.2,.001,.9)}uiClick(){if(!this.ctx)return;const t=this.now+.001;this.tone("sine",760,520,.05,.1,t,.12,.002,.5),this.noiseBurst(t,.025,{type:"highpass",freq:2400,q:.8,peak:.08,wet:.08,attack:.001})}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.ambientStarted=!1)}}function Mo(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),i=new Set(Object.keys(o[0].morphAttributes)),s={},a={},r=o[0].morphTargetsRelative,c=new Te;let l=0;for(let h=0;h<o.length;++h){const d=o[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<o.length;++u){const f=o[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=o[u].attributes.position.count}c.setIndex(d)}for(const h in s){const d=Zh(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);const m=Zh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Zh(o){let t,e,n,i=-1,s=0;for(let l=0;l<o.length;++l){const h=o[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),r=new le(a,e,n);let c=0;for(let l=0;l<o.length;++l){const h=o[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){const x=h.getComponent(u,m);r.setComponent(u+d,m,x)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(r.gpuType=i),r}function Qh(o,t){if(t===Lf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(t===Il||t===$d){let e=o.getIndex();if(e===null){const a=[],r=o.getAttribute("position");if(r!==void 0){for(let c=0;c<r.count;c++)a.push(c);o.setIndex(a),e=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const n=e.count-2,i=[];if(t===Il)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=o.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),o}class Wa extends Vs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new yv(e)}),this.register(function(e){return new Sv(e)}),this.register(function(e){return new Lv(e)}),this.register(function(e){return new Iv(e)}),this.register(function(e){return new Dv(e)}),this.register(function(e){return new wv(e)}),this.register(function(e){return new Ev(e)}),this.register(function(e){return new Tv(e)}),this.register(function(e){return new Av(e)}),this.register(function(e){return new Mv(e)}),this.register(function(e){return new Rv(e)}),this.register(function(e){return new bv(e)}),this.register(function(e){return new Pv(e)}),this.register(function(e){return new Cv(e)}),this.register(function(e){return new vv(e)}),this.register(function(e){return new Nv(e)}),this.register(function(e){return new Uv(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=_o.extractUrlBase(t);a=_o.resolveURL(l,this.path)}else a=_o.extractUrlBase(t);this.manager.itemStart(t);const r=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new vu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,a,function(h){e(h),s.manager.itemEnd(t)},r)}catch(h){r(h)}},n,r)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},r={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Cu){try{a[ne.KHR_BINARY_GLTF]=new kv(t)}catch(d){i&&i(d);return}s=JSON.parse(a[ne.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Kv(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case ne.KHR_MATERIALS_UNLIT:a[d]=new _v;break;case ne.KHR_DRACO_MESH_COMPRESSION:a[d]=new Fv(s,this.dracoLoader);break;case ne.KHR_TEXTURE_TRANSFORM:a[d]=new Bv;break;case ne.KHR_MESH_QUANTIZATION:a[d]=new Ov;break;default:u.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(r),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function xv(){let o={};return{get:function(t){return o[t]},add:function(t,e){o[t]=e},remove:function(t){delete o[t]},removeAll:function(){o={}}}}const ne={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class vv{constructor(t){this.parser=t,this.name=ne.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new gt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],tn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new kl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Si(h),l.distance=d;break;case"spot":l=new yu(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Un(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(c){return n._getNodeRef(e.cache,r,c)})}}class _v{constructor(){this.name=ne.KHR_MATERIALS_UNLIT}getMaterialType(){return Oe}extendParams(t,e,n){const i=[];t.color=new gt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],tn),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ee))}return Promise.all(i)}}class Mv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class yv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const r=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new dt(r,r)}return Promise.all(s)}}class Sv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class bv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class wv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new gt(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const r=a.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],tn)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,Ee)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class Ev{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class Tv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const r=a.attenuationColor||[1,1,1];return e.attenuationColor=new gt().setRGB(r[0],r[1],r[2],tn),Promise.all(s)}}class Av{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Rv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const r=a.specularColorFactor||[1,1,1];return e.specularColor=new gt().setRGB(r[0],r[1],r[2],tn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,Ee)),Promise.all(s)}}class Cv{constructor(t){this.parser=t,this.name=ne.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class Pv{constructor(t){this.parser=t,this.name=ne.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class Lv{constructor(t){this.parser=t,this.name=ne.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class Iv{constructor(t){this.parser=t,this.name=ne.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],r=i.images[a.source];let c=n.textureLoader;if(r.uri){const l=n.options.manager.getHandler(r.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}}class Dv{constructor(t){this.parser=t,this.name=ne.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],r=i.images[a.source];let c=n.textureLoader;if(r.uri){const l=n.options.manager.getHandler(r.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}}class Nv{constructor(t){this.name=ne.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(r){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(r,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class Uv{constructor(t){this.name=ne.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==_n.TRIANGLES&&l.mode!==_n.TRIANGLE_STRIP&&l.mode!==_n.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,r=[],c={};for(const l in a)r.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return r.length<1?null:(r.push(this.parser.createNodeMesh(t)),Promise.all(r).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const m of d){const x=new qt,g=new S,p=new se,v=new S(1,1,1),y=new du(m.geometry,m.material,u);for(let M=0;M<u;M++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,x.compose(g,p,v));for(const M in c)if(M==="_COLOR_0"){const T=c[M];y.instanceColor=new Nl(T.array,T.itemSize,T.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,c[M]);he.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Cu="glTF",so=12,Jh={JSON:1313821514,BIN:5130562};class kv{constructor(t){this.name=ne.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,so),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Cu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-so,s=new DataView(t,so);let a=0;for(;a<i;){const r=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===Jh.JSON){const l=new Uint8Array(t,so+a,r);this.content=n.decode(l)}else if(c===Jh.BIN){const l=so+a;this.body=t.slice(l,l+r)}a+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Fv{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ne.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,r={},c={},l={};for(const h in a){const d=zl[h]||h.toLowerCase();r[d]=a[h]}for(const h in t.attributes){const d=zl[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[t.attributes[h]],f=Ts[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}d(f)},r,l,tn,u)})})}}class Bv{constructor(){this.name=ne.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Ov{constructor(){this.name=ne.KHR_MESH_QUANTIZATION}}class Pu extends Lo{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=r*2,l=r*3,h=i-e,d=(n-e)/h,u=d*d,f=u*d,m=t*l,x=m-l,g=-2*f+3*u,p=f-u,v=1-g,y=p-u+d;for(let M=0;M!==r;M++){const T=a[x+M+r],E=a[x+M+c]*h,R=a[m+M+r],C=a[m+M]*h;s[M]=v*T+y*E+g*R+p*C}return s}}const zv=new se;class Hv extends Pu{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return zv.fromArray(s).normalize().toArray(s),s}}const _n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},td={9728:Qe,9729:Ve,9984:Gd,9985:ba,9986:po,9987:Jn},ed={33071:vi,33648:Ia,10497:sn},Cr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gv={CUBICSPLINE:void 0,LINEAR:To,STEP:Eo},Pr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vv(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),o.DefaultMaterial}function Ii(o,t,e){for(const n in e.extensions)o[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Un(o,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(o.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Wv(o,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const d=t[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(o);const a=[],r=[],c=[];for(let l=0,h=t.length;l<h;l++){const d=t[l];if(n){const u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):o.attributes.position;a.push(u)}if(i){const u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):o.attributes.normal;r.push(u)}if(s){const u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):o.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(r),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(o.morphAttributes.position=h),i&&(o.morphAttributes.normal=d),s&&(o.morphAttributes.color=u),o.morphTargetsRelative=!0,o})}function Xv(o,t){if(o.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)o.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(o.morphTargetInfluences.length===e.length){o.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)o.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qv(o){let t;const e=o.extensions&&o.extensions[ne.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Lr(e.attributes):t=o.indices+":"+Lr(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)t+=":"+Lr(o.targets[n]);return t}function Lr(o){let t="";const e=Object.keys(o).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+o[e[n]]+";";return t}function Hl(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yv(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jv=new qt;class Kv{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new xv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const r=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(r)===!0;const c=r.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=r.indexOf("Firefox")>-1,a=s?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new _u(this.options.manager):this.textureLoader=new e0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const r={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ii(s,r,i),Un(r,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(r)})).then(function(){for(const c of r.scenes)c.updateMatrixWorld();t(r)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let r=0,c=a.length;r<c;r++)t[a[r]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,r)=>{const c=this.associations.get(a);c!=null&&this.associations.set(r,c);for(const[l,h]of a.children.entries())s(h,r.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ne.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(_o.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=Cr[i.type],r=Ts[i.componentType],c=i.normalized===!0,l=new r(i.count*a);return Promise.resolve(new le(l,a,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const r=a[0],c=Cr[i.type],l=Ts[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(f&&f!==d){const p=Math.floor(u/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=e.cache.get(v);y||(x=new l(r,p*f,i.count*f/h),y=new ru(x,f/h),e.cache.add(v,y)),g=new Co(y,c,u%f/h,m)}else r===null?x=new l(i.count*c):x=new l(r,u,i.count*c),g=new le(x,c,m);if(i.sparse!==void 0){const p=Cr.SCALAR,v=Ts[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,T=new v(a[1],y,i.sparse.count*p),E=new l(a[2],M,i.sparse.count*c);r!==null&&(g=new le(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,C=T.length;R<C;R++){const _=T[R];if(g.setX(_,E[R*c]),c>=2&&g.setY(_,E[R*c+1]),c>=3&&g.setZ(_,E[R*c+2]),c>=4&&g.setW(_,E[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let r=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(r=c)}return this.loadTextureImage(t,s,r)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],r=s.images[e],c=(r.uri||r.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||r.name||"",h.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(h.name=r.uri);const u=(s.samplers||{})[a.sampler]||{};return h.magFilter=td[u.magFilter]||Ve,h.minFilter=td[u.minFilter]||Jn,h.wrapS=ed[u.wrapS]||sn,h.wrapT=ed[u.wrapT]||sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qe&&h.minFilter!==Ve,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const a=i.images[t],r=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:a.mimeType});return c=r.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let m=u;e.isImageBitmapLoader===!0&&(m=function(x){const g=new De(x);g.needsUpdate=!0,u(g)}),e.load(_o.resolveURL(d,s.path),m,void 0,f)})}).then(function(d){return l===!0&&r.revokeObjectURL(c),Un(d,a),d.userData.mimeType=a.mimeType||Yv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ne.KHR_TEXTURE_TRANSFORM]){const r=n.extensions!==void 0?n.extensions[ne.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const c=s.associations.get(a);a=s.extensions[ne.KHR_TEXTURE_TRANSFORM].extendTexture(a,r),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const r="PointsMaterial:"+n.uuid;let c=this.cache.get(r);c||(c=new gc,Sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(r,c)),n=c}else if(t.isLine){const r="LineBasicMaterial:"+n.uuid;let c=this.cache.get(r);c||(c=new uu,Sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(r,c)),n=c}if(i||s||a){let r="ClonedMaterial:"+n.uuid+":";i&&(r+="derivative-tangents:"),s&&(r+="vertex-colors:"),a&&(r+="flat-shading:");let c=this.cache.get(r);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(r,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return At}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const r={},c=s.extensions||{},l=[];if(c[ne.KHR_MATERIALS_UNLIT]){const d=i[ne.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(r,s,e))}else{const d=s.pbrMetallicRoughness||{};if(r.color=new gt(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;r.color.setRGB(u[0],u[1],u[2],tn),r.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(e.assignTexture(r,"map",d.baseColorTexture,Ee)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),l.push(e.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,r)})))}s.doubleSided===!0&&(r.side=Pe);const h=s.alphaMode||Pr.OPAQUE;if(h===Pr.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,h===Pr.MASK&&(r.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Oe&&(l.push(e.assignTexture(r,"normalMap",s.normalTexture)),r.normalScale=new dt(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;r.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==Oe&&(l.push(e.assignTexture(r,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Oe){const d=s.emissiveFactor;r.emissive=new gt().setRGB(d[0],d[1],d[2],tn)}return s.emissiveTexture!==void 0&&a!==Oe&&l.push(e.assignTexture(r,"emissiveMap",s.emissiveTexture,Ee)),Promise.all(l).then(function(){const d=new a(r);return s.name&&(d.name=s.name),Un(d,s),e.associations.set(d,{materials:t}),s.extensions&&Ii(i,d,s),d})}createUniqueName(t){const e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(r){return n[ne.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,e).then(function(c){return nd(c,r,e)})}const a=[];for(let r=0,c=t.length;r<c;r++){const l=t[r],h=qv(l),d=i[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[ne.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=nd(new Te,l,e),i[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,r=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?Vv(this.cache):this.getDependency("material",a[c].material);r.push(h)}return r.push(e.loadGeometries(a)),Promise.all(r).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,m=h.length;f<m;f++){const x=h[f],g=a[f];let p;const v=l[f];if(g.mode===_n.TRIANGLES||g.mode===_n.TRIANGLE_STRIP||g.mode===_n.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new cu(x,v):new q(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===_n.TRIANGLE_STRIP?p.geometry=Qh(p.geometry,$d):g.mode===_n.TRIANGLE_FAN&&(p.geometry=Qh(p.geometry,Il));else if(g.mode===_n.LINES)p=new Up(x,v);else if(g.mode===_n.LINE_STRIP)p=new mc(x,v);else if(g.mode===_n.LINE_LOOP)p=new kp(x,v);else if(g.mode===_n.POINTS)p=new Fa(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Xv(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Un(p,s),g.extensions&&Ii(i,p,g),e.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return s.extensions&&Ii(i,d[0],s),d[0];const u=new zt;s.extensions&&Ii(i,u,s),e.associations.set(u,{meshes:t});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ye(Dt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ga(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Un(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,r=[],c=[];for(let l=0,h=a.length;l<h;l++){const d=a[l];if(d){r.push(d);const u=new qt;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new fc(r,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],r=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),r.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(r),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],m=d[2],x=d[3],g=d[4],p=[];for(let y=0,M=u.length;y<M;y++){const T=u[y],E=f[y],R=m[y],C=x[y],_=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const b=n._createAnimationTracks(T,E,R,C,_);if(b)for(let P=0;P<b.length;P++)p.push(b[P])}const v=new Xp(s,void 0,p);return Un(v,i),v})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(r){if(r.isMesh)for(let c=0,l=i.weights.length;c<l;c++)r.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],r=i.children||[];for(let l=0,h=r.length;l<h;l++)a.push(n.getDependency("node",r[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,jv)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",r=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&r.push(c),s.camera!==void 0&&r.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){r.push(l)}),this.nodeCache[t]=Promise.all(r).then(function(l){let h;if(s.isBone===!0?h=new uc:l.length>1?h=new zt:l.length===1?h=l[0]:h=new he,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=a),Un(h,s),s.extensions&&Ii(n,h,s),s.matrix!==void 0){const d=new qt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new zt;n.name&&(s.name=i.createUniqueName(n.name)),Un(s,n),n.extensions&&Ii(e,s,n);const a=n.nodes||[],r=[];for(let c=0,l=a.length;c<l;c++)r.push(i.getDependency("node",a[c]));return Promise.all(r).then(function(c){for(let h=0,d=c.length;h<d;h++)s.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Sn||u instanceof De)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],r=t.name?t.name:t.uuid,c=[];fi[s.path]===fi.weights?t.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(r);let l;switch(fi[s.path]){case fi.weights:l=Us;break;case fi.rotation:l=ks;break;case fi.translation:case fi.scale:l=Fs;break;default:n.itemSize===1?l=Us:l=Fs;break}const h=i.interpolation!==void 0?Gv[i.interpolation]:To,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const m=new l(c[u]+"."+fi[s.path],e.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Hl(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ks?Hv:Pu;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $v(o,t,e){const n=t.attributes,i=new Ge;if(n.POSITION!==void 0){const r=e.json.accessors[n.POSITION],c=r.min,l=r.max;if(c!==void 0&&l!==void 0){if(i.set(new S(c[0],c[1],c[2]),new S(l[0],l[1],l[2])),r.normalized){const h=Hl(Ts[r.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const r=new S,c=new S;for(let l=0,h=s.length;l<h;l++){const d=s[l];if(d.POSITION!==void 0){const u=e.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const x=Hl(Ts[u.componentType]);c.multiplyScalar(x)}r.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}o.boundingBox=i;const a=new Ln;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=a}function nd(o,t,e){const n=t.attributes,i=[];function s(a,r){return e.getDependency("accessor",a).then(function(c){o.setAttribute(r,c)})}for(const a in n){const r=zl[a]||a.toLowerCase();r in o.attributes||i.push(s(n[a],r))}if(t.indices!==void 0&&!o.index){const a=e.getDependency("accessor",t.indices).then(function(r){o.setIndex(r)});i.push(a)}return oe.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${oe.workingColorSpace}" not supported.`),Un(o,t),$v(o,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Wv(o,t.targets,e):o})}class Zv extends dc{constructor(){super();const t=new He;t.deleteAttribute("uv");const e=new At({side:Ze}),n=new At,i=new Si(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new q(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new du(t,n,6),r=new he;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),a.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),a.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),a.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),a.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),a.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),a.setMatrixAt(5,r.matrix),this.add(a);const c=new q(t,ms(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new q(t,ms(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new q(t,ms(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new q(t,ms(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new q(t,ms(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new q(t,ms(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ms(o){return new mu({color:0,emissive:16777215,emissiveIntensity:o})}const oo=new S;function xn(o,t,e,n,i,s){const a=2*Math.PI*i/4,r=Math.max(s-2*i,0),c=Math.PI/4;oo.copy(t),oo[n]=0,oo.normalize();const l=.5*a/(a+r),h=1-oo.angleTo(o)/c;return Math.sign(oo[e])===1?h*l:r/(a+r)+l+l*(1-h)}class Be extends He{constructor(t=1,e=1,n=1,i=2,s=.1){const a=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},a===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const c=new S,l=new S,h=new S(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new S,g=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*s,d[p+1]=h.y*Math.sign(c.y)+l.y*s,d[p+2]=h.z*Math.sign(c.z)+l.z*s,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[v+0]=xn(x,l,"z","y",s,n),f[v+1]=1-xn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),f[v+0]=1-xn(x,l,"z","y",s,n),f[v+1]=1-xn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),f[v+0]=1-xn(x,l,"x","z",s,t),f[v+1]=xn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),f[v+0]=1-xn(x,l,"x","z",s,t),f[v+1]=1-xn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),f[v+0]=1-xn(x,l,"x","y",s,t),f[v+1]=1-xn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),f[v+0]=xn(x,l,"x","y",s,t),f[v+1]=1-xn(x,l,"y","x",s,e);break}}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.segments,t.radius)}}const Qv=Math.PI;function Jv(o){return(Array.isArray(o.material)?o.material[0]:o.material)?.name??""}function id(o,t,e,n,i=Math.min(t[0],t[1],t[2])*.22,s=2){const a=Math.max(2e-4,Math.min(i,Math.min(t[0],t[1],t[2])*.48)),r=new q(new Be(t[0],t[1],t[2],s,a),n);return r.position.set(e[0],e[1],e[2]),o.add(r),r}async function t_(o,t){const e=Math.min(8,o.capabilities.getMaxAnisotropy()),a=(await new Wa().loadAsync("./models/g17.glb",et=>{t&&et.total>0&&t(Math.min(1,et.loaded/et.total))})).scene;a.updateMatrixWorld(!0);const r={},c=[];if(a.traverse(et=>{if(!(et instanceof q))return;const wt=Jv(et).toLowerCase(),Wt=et.name.toLowerCase();if(wt.includes("slide"))r.slide=et;else if(wt.includes("frame"))r.frame=et;else if(wt.includes("lens"))r.lens=et;else if(wt.includes("olight"))r.light=et;else if(wt.includes("mag_fde")||Wt.includes("mag_fde")){const kt=new S().setFromMatrixPosition(et.matrixWorld);(et.geometry.attributes.position?.count??0)>12e3&&kt.z>-1&&c.push(et)}}),!r.slide||!r.frame||!r.light||!r.lens)throw new Error("Could not locate G17 frame/slide/Olight parts inside models/g17.glb");const l=c[0];if(!l)throw new Error("Could not locate the inserted full magazine inside models/g17.glb");r.magazine=l;const h=r,d=new Bl(o),u=new Zv,f=d.fromScene(u,.04).texture;d.dispose();const m=new WeakSet,x=(et,wt)=>{const Wt=Array.isArray(et.material)?et.material:[et.material];for(const kt of Wt){if(m.has(kt)||(m.add(kt),!(kt instanceof At)))continue;const St=kt;for(const j of["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"]){const J=St[j];J&&(J.anisotropy=e)}St.envMap=f,wt==="frame"?(St.envMapIntensity=.4,St.roughness=1,St.metalness=.92,St.normalMap&&St.normalScale.set(1.25,1.25)):wt==="slide"?(St.envMapIntensity=.8,St.roughness=1.8,St.metalness=1,St.normalMap&&St.normalScale.set(1.15,1.15)):wt==="lens"?(St.envMapIntensity=.9,St.roughness=.2,St.metalness=.55,St.emissive=new gt(10336214),St.emissiveIntensity=.55,St.color=new gt(10991817)):(St.envMapIntensity=.85,St.roughness=.95,St.metalness=.85),St.needsUpdate=!0}};x(h.frame,"frame"),x(h.slide,"slide"),x(h.light,"light"),x(h.lens,"lens");const g=new At({name:"killhouse_dark_mag",color:2369322,roughness:.48,metalness:.62,envMap:f,envMapIntensity:.85}),p=(et,wt,Wt)=>{const kt=new q(et.geometry,Wt??(Array.isArray(et.material)?et.material[0]:et.material));return kt.name=wt,et.matrixWorld.decompose(kt.position,kt.quaternion,kt.scale),kt.castShadow=!0,kt.receiveShadow=!0,kt},v={position:new S(0,-.06,-.045),quaternion:new se().setFromEuler(new fn(0,Qv,0)),scale:.1},y=new zt;y.name="g17_normalized_model",y.scale.setScalar(v.scale),y.quaternion.copy(v.quaternion),y.position.copy(v.position);const M=p(h.frame,"pistol_frame"),T=p(h.slide,"pistol_slide"),E=p(h.light,"pistol_olight"),R=p(h.lens,"pistol_olight_lens"),C=p(h.magazine,"pistol_magazine",g);y.add(M,T,E,R,C),y.updateMatrixWorld(!0);const _=new At({color:1052946,roughness:.4,metalness:.75,envMap:f,envMapIntensity:.7}),b=et=>(et.geometry.computeBoundingBox(),et.geometry.boundingBox.clone().applyMatrix4(et.matrix)),P=b(T),D=new zt;D.name="trigger_pivot",D.position.set(0,.825,-.165);const F=id(D,[.06,.17,.05],[0,-.085,0],_,.016,3);F.rotation.x=-.12,id(D,[.052,.065,.048],[0,-.045,.03],_,.012,2),y.add(D);const O=new he;O.name="muzzle_anchor",O.position.set(0,P.min.y+(P.max.y-P.min.y)*.48,P.max.z+.11),y.add(O);const H=b(R),V=H.getCenter(new S),Z=new he;Z.name="flashlight_lens_anchor",Z.position.set(V.x,V.y,H.max.z+.02),y.add(Z);const z=new he;z.name="laser_emitter_anchor",z.position.set(.06,H.max.y+.03,H.max.z+.03),y.add(z);const nt=new zt;nt.name="spare_magazine_holder";const st=new zt;return st.scale.setScalar(v.scale),st.quaternion.copy(v.quaternion),st.position.copy(v.position),st.add(p(h.magazine,"spare_magazine",g)),nt.add(st),nt.visible=!1,{root:y,slide:T,magazine:C,spareMagazine:nt,triggerPivot:D,muzzle:O,flashlightLens:Z,laserEmitter:z,environment:f,modelPose:v}}const Ir=new S(0,-1.33,.3),Lu=["Arm_1R_021","Arm_2R_022","Hand_1R_023"],Gl=["Arm_1L_02","Arm_2L_03","Hand_1L_04"],e_=new S(.2,-.16,.26),n_=new S(-.2,-.18,.2),i_=new S(.45,-1,.1),s_=new S(-.6,-1,.1),o_=.42,a_=1.5,r_={under:{fwd:new S(.62,.12,-.78),palm:new S(.35,.93,0),curl:[.55,.75,.45],thumb:new S(.1,.25,-1)},vertical:{fwd:new S(.1,.05,-1),palm:new S(1,0,-.1),curl:[1,1.25,.8],thumb:new S(.75,.1,-.6)},cup:{fwd:new S(.12,-.3,-.94),palm:new S(.98,.05,.12),curl:[1.2,1.15,.4],thumb:new S(.12,.1,-1)},mag:{fwd:new S(.35,.3,-.85),palm:new S(.95,.25,.2),curl:[.75,1,.6],thumb:new S(.3,.75,-.5)},slap:{fwd:new S(.05,.75,-.65),palm:new S(1,-.1,.05),curl:[.12,.22,.18],thumb:new S(.1,.95,.2)}},l_=new S(.012,-.026,.09),c_=new se(.01748,.71092,-.66287,.23429).normalize(),h_=new S(.29,.08,-.95),d_={2:{curl:[.1,.55,.4],tilt:[-.1,0,0]},3:{curl:[.55,.65,-.4]},4:{curl:[.73,.09,-.36],tilt:[-.42,.15,0],roll:[-.23,.49,-.04]},5:{curl:[.73,-.31,-.66],tilt:[.61,-.22,0],roll:[-.17,-.02,-.13]}},Dr={yaw:.2,pitch:-.2,curl:[-.12,0,0]},Nr=new S(0,1,0),sd=new S(1,0,0),u_=new S(0,0,1);function f_(o){const t=o.geometry.getAttribute("position"),e=o.geometry.getAttribute("normal"),n=l=>{const h=o.skeleton.bones.findIndex(d=>d.name===l);return new S().setFromMatrixPosition(o.skeleton.boneInverses[h].clone().invert()).applyMatrix4(o.bindMatrixInverse)},i=[Lu,Gl].map(l=>l.map(n)),s=i[0][1].distanceTo(i[0][2])/.245,a=new S,r=new S,c=new S;for(let l=0;l<t.count;l++){a.fromBufferAttribute(t,l),r.fromBufferAttribute(e,l).normalize();const[,h,d]=a.distanceTo(i[0][1])<a.distanceTo(i[1][1])?i[0]:i[1],u=c.copy(a).sub(d).dot(r.clone().copy(h).sub(d).normalize())/s;r.fromBufferAttribute(e,l).normalize();const f=a.distanceTo(h)/s,m=.003+.009*Dt.smoothstep(u,.02,.11),x=.0012+.0045*Math.exp(-((f/.075)**2))+.002*Math.exp(-(((u-.05)/.03)**2)),g=Math.sin(u*210+r.y*2.2+r.x*1.3)+.6*Math.sin(u*121-r.y*1.7+r.z);a.addScaledVector(r,(m+x*g)*s),t.setXYZ(l,a.x,a.y,a.z)}t.needsUpdate=!0,p_(o.geometry)}function p_(o){o.computeVertexNormals();const t=o.getAttribute("position"),e=o.getAttribute("normal"),n=new Map,i=[],s=new S;o.computeBoundingSphere();const a=1e5/o.boundingSphere.radius;for(let r=0;r<t.count;r++){const c=[t.getX(r),t.getY(r),t.getZ(r)].map(h=>Math.round(h*a)).join();i.push(c);const l=n.get(c)??new S;n.set(c,l.add(s.fromBufferAttribute(e,r)))}for(let r=0;r<t.count;r++)s.copy(n.get(i[r])).normalize(),e.setXYZ(r,s.x,s.y,s.z)}function m_(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");for(let i=0;i<64;i++)for(let s=0;s<64;s++){const r=((s+i)%4<2?205:168)+Math.random()*24+(s%16===0||i%16===0?26:0);e.fillStyle=`rgb(${r},${r},${r})`,e.fillRect(s,i,1,1)}const n=new We(t);return n.wrapS=n.wrapT=sn,n.repeat.set(22,22),n.anisotropy=4,n}class bc{root=new zt;bones=new Map;restQuats=new Map;fingerBonesR=[];strongPosed=!1;grips=new Map;supportKey="";supportQuat=new se;supportFwd=new S;supportPalm=new S;tmpA=new se;tmpB=new se;tmpQw=new se;tmpQp=new se;tmpP=new S;tmpWrist=new S;tmpE=new S;tmpDirA=new S;tmpDirB=new S;constructor(t,e){this.root.name="fps_arms_rig",this.root.add(t);const n=[];t.traverse(a=>{if(a instanceof uc&&(this.bones.set(a.name,a),this.restQuats.set(a.name,a.quaternion.clone()),/^Finger_\d_\dR_\d+$/.test(a.name)&&this.fingerBonesR.push(a)),a instanceof q){if(a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a instanceof cu&&a.material.name==="FPS_Arm"){n.push(a);return}const r=Array.isArray(a.material)?a.material:[a.material];for(const c of r)c instanceof At&&(c.envMap=e,c.envMapIntensity=.16,c.roughness=Math.max(c.roughness,.78),c.color.setRGB(.4,.36,.34),c.needsUpdate=!0)}});const i=m_(),s=new At({color:3356719,map:i,bumpMap:i,bumpScale:.6,roughness:.94,metalness:0,envMap:e,envMapIntensity:.16,side:Pe});for(const a of n)f_(a),a.material=s}static async load(t){const i=await new Wa().loadAsync("./models/arms.glb");return new bc(i.scene,t)}setMount(t,e){this.root.position.copy(Ir).applyQuaternion(e).add(t),this.root.quaternion.copy(e)}pose(t,e,n,i=n,s=0){this.root.updateWorldMatrix(!0,!0),this.solveArm(Lu,l_,e_,i_,c_,h_,t),this.strongPosed||(this.strongPosed=!0,this.poseRightFingers());const a=this.grip(n),r=this.grip(i),c=`${n}|${i}|${s.toFixed(4)}`;if(c!==this.supportKey){this.supportQuat.slerpQuaternions(a.quat,r.quat,s),this.supportFwd.lerpVectors(a.fwd,r.fwd,s).normalize(),this.supportPalm.lerpVectors(a.palm,r.palm,s).normalize();for(let h=0;h<a.fingers.length;h++)a.fingers[h].bone.quaternion.slerpQuaternions(a.fingers[h].quat,r.fingers[h].quat,s);this.supportKey=c}const l=this.tmpWrist.copy(e).addScaledVector(this.supportFwd,-.082).addScaledVector(this.supportPalm,-.03);this.solveArm(Gl,l,n_,s_,this.supportQuat,this.supportFwd,t)}keepPose(){const t=this.supportQuat.clone(),e=[...this.bones].filter(([n])=>/^Finger_\d_\dL_/.test(n)).map(([,n])=>({bone:n,quat:n.quaternion.clone()}));this.grips.set("last",{quat:t,fwd:this.supportFwd.clone(),palm:this.supportPalm.clone(),fingers:e}),this.supportKey=""}grip(t){const e=this.grips.get(t);if(e)return e;const n=this.bones.get(Gl[2]),i=[2,3,5].map(T=>this.fingerBone("L",T,1));if(!n||i.some(T=>!T))throw new Error("arms.glb: support hand bones missing");for(const[T,E]of this.bones)/\dL_/.test(T)&&E.quaternion.copy(this.restQuats.get(T));this.root.updateWorldMatrix(!0,!0);const s=this.boneRigPoint(n,new S),[a,r,c]=i.map(T=>this.boneRigPoint(T,new S)),l=(T,E)=>{const R=T.clone().normalize(),C=R.clone().cross(E).normalize();return new qt().makeBasis(R,C.clone().cross(R),C)},h=l(r.sub(s),a.sub(c)),d=r_[t==="last"?"under":t],u=d.fwd.clone().normalize(),f=d.palm.clone().addScaledVector(u,-d.palm.dot(u)).normalize(),m=l(u,f.clone().cross(u)),x=new se;n.getWorldQuaternion(x),x.premultiply(this.root.getWorldQuaternion(new se).invert());const g=new se().setFromRotationMatrix(m.multiply(h.invert())).multiply(x);this.setRigQuat(n,g),this.root.updateMatrixWorld(!0);const p=u.clone().cross(f);for(const T of[2,3,4,5])for(let E=1;E<=3;E++){const R=this.fingerBone("L",T,E);R&&this.rotateInRigSpace(R,p,d.curl[E-1])}const v=[1,2,3].map(T=>this.fingerBone("L",1,T));for(let T=0;T<2;T++){const[E,R]=[v[T],v[T+1]];if(!E||!R)continue;const C=this.boneRigPoint(R,new S).sub(this.boneRigPoint(E,new S)).normalize(),_=new se().setFromUnitVectors(C,C.clone().lerp(d.thumb,T?.9:.6).normalize()),b=2*Math.acos(Math.min(1,_.w));b>.001&&this.rotateInRigSpace(E,new S(_.x,_.y,_.z).normalize(),b)}const y=[...this.bones].filter(([T])=>/^Finger_\d_\dL_/.test(T)).map(([,T])=>({bone:T,quat:T.quaternion.clone()})),M={quat:g,fwd:u,palm:f,fingers:y};return this.grips.set(t,M),this.supportKey="",M}resetBones(t){for(const e of t){const n=this.restQuats.get(e.name);n&&e.quaternion.copy(n)}}rotateInRigSpace(t,e,n){this.root.updateMatrixWorld(!0);const i=new se;t.getWorldQuaternion(i);const s=new se;t.parent.getWorldQuaternion(s),this.root.getWorldQuaternion(this.tmpQw),this.tmpDirA.copy(e).applyQuaternion(this.tmpQw),this.tmpB.setFromAxisAngle(this.tmpDirA,n).multiply(i),t.quaternion.copy(s.invert().multiply(this.tmpB))}preRotateRig(t,e){t.updateWorldMatrix(!0,!1),t.getWorldQuaternion(this.tmpQw),t.parent.getWorldQuaternion(this.tmpQp),this.tmpB.copy(e).multiply(this.tmpQw),t.quaternion.copy(this.tmpQp.invert().multiply(this.tmpB)),t.updateMatrixWorld(!0)}boneRigPoint(t,e){return t.updateWorldMatrix(!0,!1),this.root.worldToLocal(t.getWorldPosition(e))}fingerBone(t,e,n){for(const[i,s]of this.bones){const a=/^Finger_(\d)_(\d)([LR])_\d+$/.exec(i);if(a&&a[3]===t&&parseInt(a[1],10)===e&&parseInt(a[2],10)===n)return s}}setRigQuat(t,e){this.root.parent.getWorldQuaternion(this.tmpQw),this.tmpQw.multiply(e),t.parent.getWorldQuaternion(this.tmpQp),t.quaternion.copy(this.tmpQp.invert().multiply(this.tmpQw))}solveArm(t,e,n,i,s,a,r){const[c,l,h]=t.map(P=>this.bones.get(P));for(const P of[c,l,h])P.quaternion.copy(this.restQuats.get(P.name));const d=l.userData.rest??=l.position.clone();l.position.copy(d);const u=e.clone().sub(Ir),f=n.clone().applyMatrix4(r).sub(Ir);c.updateWorldMatrix(!0,!0);const m=this.boneRigPoint(l,this.tmpE).distanceTo(this.boneRigPoint(c,this.tmpP)),x=this.boneRigPoint(h,this.tmpP).distanceTo(this.tmpE),g=u.clone().sub(f);let p=g.length();g.divideScalar(p);const v=Dt.clamp((p/.97-x)/m,1,a_),y=m*v;p=Dt.clamp(p,o_,(y+x)*.985),f.copy(u).addScaledVector(g,-p),l.position.multiplyScalar(v),c.parent.worldToLocal(this.root.localToWorld(c.position.copy(f)));const M=(y*y-x*x+p*p)/(2*p),T=Math.sqrt(Math.max(0,y*y-M*M)),E=i.clone().transformDirection(r).addScaledVector(a,-.7);E.addScaledVector(g,-E.dot(g)).normalize();const R=f.clone().addScaledVector(g,M).addScaledVector(E,T);c.updateWorldMatrix(!0,!0),this.aimBone(c,l,R),this.aimBone(l,h,u),this.setRigQuat(h,s);const C=this.tmpA.copy(this.restQuats.get(h.name)).invert().premultiply(h.quaternion),_=this.tmpDirA.copy(h.position).normalize();let b=2*Math.atan2(C.x*_.x+C.y*_.y+C.z*_.z,C.w);b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),l.quaternion.multiply(this.tmpB.setFromAxisAngle(_,b*.5)),l.updateWorldMatrix(!1,!0),this.setRigQuat(h,s),h.updateWorldMatrix(!1,!0)}aimBone(t,e,n){this.root.getWorldQuaternion(this.tmpQw);const i=this.boneRigPoint(t,new S);this.tmpDirA.copy(this.boneRigPoint(e,new S)).sub(i).normalize().applyQuaternion(this.tmpQw),this.tmpDirB.copy(n).sub(i).normalize().applyQuaternion(this.tmpQw),this.preRotateRig(t,this.tmpA.setFromUnitVectors(this.tmpDirA,this.tmpDirB))}poseRightFingers(){this.resetBones(this.fingerBonesR);for(const e of[2,3,4,5]){const n=d_[e],i=n.curl,s=n.tilt,a=n.roll;for(let r=1;r<=3;r++){const c=this.fingerBone("R",e,r);c&&(i[r-1]!==0&&this.rotateInRigSpace(c,Nr,i[r-1]),s&&s[r-1]!==0&&this.rotateInRigSpace(c,sd,s[r-1]),a&&a[r-1]!==0&&this.rotateInRigSpace(c,u_,a[r-1]))}}const t=this.fingerBone("R",1,1);t&&(this.rotateInRigSpace(t,Nr,Dr.yaw),this.rotateInRigSpace(t,sd,Dr.pitch));for(let e=1;e<=3;e++){const n=Dr.curl[e-1];if(n===0)continue;const i=this.fingerBone("R",1,e+1);i&&this.rotateInRigSpace(i,Nr,n)}}}const $=256,od=new Map;function Xs(o){let t=o>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ua(o,t,e){let n=Math.imul(o,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function ad(o){return o*o*(3-2*o)}function g_(o,t,e,n){const i=Math.floor(o),s=Math.floor(t),a=ad(o-i),r=ad(t-s),c=(i%n+n)%n,l=(s%n+n)%n,h=(c+1)%n,d=(l+1)%n,u=ua(c,l,e),f=ua(h,l,e),m=ua(c,d,e),x=ua(h,d,e),g=u+(f-u)*a,p=m+(x-m)*a;return g+(p-g)*r}function ve(o,t,e,n,i){let s=0,a=.5,r=0,c=n,l=o,h=t;for(let d=0;d<i;d++)s+=g_(l,h,e+d*17,c)*a,r+=a,a*=.5,l*=2,h*=2,c*=2;return s/r}function oi(){const o=document.createElement("canvas");return o.width=$,o.height=$,o}function Cn(o){return o<0?0:o>255?255:o|0}function Vi(o,t,e,n,i,s=255){o[t]=Cn(e),o[t+1]=Cn(n),o[t+2]=Cn(i),o[t+3]=Cn(s)}function Wi(o,t){const e=oi(),n=e.getContext("2d"),i=n.createImageData($,$),s=i.data,a=(r,c)=>o[(c+$)%$*$+(r+$)%$];for(let r=0;r<$;r++)for(let c=0;c<$;c++){const l=(a(c+1,r)-a(c-1,r))*t,h=(a(c,r+1)-a(c,r-1))*t;let d=-l,u=-h,f=1;const m=1/Math.sqrt(d*d+u*u+f*f);d*=m,u*=m,f*=m;const x=(r*$+c)*4;s[x]=Cn((d*.5+.5)*255),s[x+1]=Cn((u*.5+.5)*255),s[x+2]=Cn((f*.5+.5)*255),s[x+3]=255}return n.putImageData(i,0,0),e}function Xi(o){const t=oi(),e=t.getContext("2d"),n=e.createImageData($,$),i=n.data;for(let s=0;s<$*$;s++){const a=Cn(o[s]*255);i[s*4]=a,i[s*4+1]=a,i[s*4+2]=a,i[s*4+3]=255}return e.putImageData(n,0,0),t}function Ur(o,t,e,n,i){const s=new We(o);return s.wrapS=sn,s.wrapT=sn,s.repeat.set(e,n),s.anisotropy=i,s.colorSpace=t==="srgb"?Ee:An,s.needsUpdate=!0,s}function qi(o,t,e,n){return{map:Ur(o.map,"srgb",t,e,n),normalMap:Ur(o.normal,"data",t,e,n),roughnessMap:Ur(o.roughness,"data",t,e,n)}}function x_(){const o=oi(),t=o.getContext("2d"),e=t.createImageData($,$),n=e.data,i=new Float32Array($*$),s=new Float32Array($*$),a=Xs(1337);for(let c=0;c<$;c++)for(let l=0;l<$;l++){const h=l/$,d=c/$,u=ve(h,d,11,4,4),f=ve(h,d,29,12,3),m=ve(h,d,53,40,2),x=a(),g=x>.94?(x-.94)*900:x<.05?-(.05-x)*500:0,p=u*.58+f*.27+m*.15;i[c*$+l]=p;const v=86+p*54+g*.24;let y=v*1.02,M=v*1,T=v*.95;const E=ve(h+.3,d+.1,97,3,3);if(E<.42){const _=(.42-E)*1.9;y*=1-_*.4,M*=1-_*.37,T*=1-_*.3}const R=(ve(h,d,71,7,2)-.5)*16;y+=R,T-=R*.6;const C=(c*$+l)*4;Vi(n,C,y,M,T),s[c*$+l]=.72+(1-p)*.2+(x-.5)*.05}t.putImageData(e,0,0),t.save(),t.globalAlpha=.28,t.strokeStyle="#17191a",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,1),t.lineTo($,1),t.moveTo(1,0),t.lineTo(1,$),t.stroke(),t.globalAlpha=.5,t.strokeStyle="#1c1e20",t.lineWidth=1;const r=[[22,112,52,96,74,132,108,146],[108,146,136,154,164,132,196,138],[182,42,196,64,214,72,236,54]];for(const c of r)t.beginPath(),t.moveTo(c[0],c[1]),t.bezierCurveTo(c[2],c[3],c[4],c[5],c[6],c[7]),t.stroke();return t.restore(),{map:o,normal:Wi(i,9),roughness:Xi(s)}}function v_(){const o=oi(),t=o.getContext("2d"),e=t.createImageData($,$),n=e.data,i=new Float32Array($*$),s=new Float32Array($*$),a=Xs(4242),r=Array.from({length:4},()=>({x:a()*$,y:a()*$,rx:10+a()*16,ry:4+a()*6}));for(let c=0;c<$;c++)for(let l=0;l<$;l++){const h=l/$,d=c/$,u=ve(h,d,7,3,3)*.11,f=Math.sin((d*46+u*28+ve(h,d,21,9,2)*2.4)*Math.PI*2),m=ve(h*.35,d*3,33,20,2);let x=.48+f*.09+(m-.5)*.28+(ve(h,d,5,4,3)-.5)*.3,g=0;for(const C of r){const _=(l-C.x)/C.rx,b=(c-C.y)/C.ry,P=_*_+b*b;P<2.2&&(g=Math.max(g,Math.exp(-P*1.7)*(.75+.25*Math.sin(P*10))))}x-=g*.32;let p=142*(.62+x)+12,v=108*(.62+x)+4,y=68*(.62+x);const M=ve(h+.7,d+.4,131,5,3);if(M>.63){const C=(M-.63)*2.4;p*=1-C*.6,v*=1-C*.6,y*=1-C*.56}const T=Math.min(l,c,$-1-l,$-1-c),E=T<6?.8+T*.032:1,R=(c*$+l)*4;Vi(n,R,p*E,v*E,y*E),i[c*$+l]=x+g*.25-(T<2?.35:0),s[c*$+l]=.62+(1-x)*.18+(M>.63?.1:0)}return t.putImageData(e,0,0),{map:o,normal:Wi(i,8),roughness:Xi(s)}}function __(){const o=oi(),t=o.getContext("2d"),e=t.createImageData($,$),n=e.data,i=new Float32Array($*$),s=new Float32Array($*$),a=Xs(909),r=[[24,26,27],[37,39,40],[52,54,55],[68,69,68],[58,44,38],[44,48,56]];for(let l=0;l<$;l++)for(let h=0;h<$;h++){const d=ve(h/$,l/$,41,8,3),u=19+d*15,f=(l*$+h)*4;Vi(n,f,u,u*1.02,u*1.04),i[l*$+h]=d*.35,s[l*$+h]=.88+(a()-.5)*.08}t.putImageData(e,0,0);for(let l=0;l<5200;l++){const h=a()*$,d=a()*$,u=.8+a()*2.6,f=.7+a()*1.8,m=r[a()*r.length|0],x=.65+a()*.7,g=a()*Math.PI;t.fillStyle=`rgba(${Cn(m[0]*x)},${Cn(m[1]*x)},${Cn(m[2]*x)},${.55+a()*.4})`;for(let p=-$;p<=$;p+=$)for(let v=-$;v<=$;v+=$)h+p<-4||h+p>$+4||d+v<-4||d+v>$+4||(t.beginPath(),t.ellipse(h+p,d+v,u,f,g,0,Math.PI*2),t.fill())}const c=t.getImageData(0,0,$,$).data;for(let l=0;l<$*$;l++)i[l]=c[l*4]/255;return{map:o,normal:Wi(i,5.5),roughness:Xi(s)}}function M_(o){const t=oi(),e=t.getContext("2d"),n=e.createImageData($,$),i=n.data,s=new Float32Array($*$),a=new Float32Array($*$),r=o==="white"?[224,220,205]:[213,172,44];for(let c=0;c<$;c++)for(let l=0;l<$;l++){const h=l/$,d=c/$,u=ve(h,d,5,4,3),f=ve(h,d,37,9,3),m=ve(h,d,73,30,2),x=Math.min(h,d,1-h,1-d),g=Math.max(0,.18-x)*3.2,p=.61-g*.22,v=f+g*.22+(m-.5)*.25>p;let y=r[0]*(.8+u*.22),M=r[1]*(.8+u*.22),T=r[2]*(.8+u*.22);if(v){const C=42+m*26;y=C,M=C*1.02,T=C*1.05}const E=Math.abs(ve(h*.5,d*3.1,91,12,2)-.5)<.012&&u>.46;E&&(y*=.58,M*=.58,T*=.58);const R=(c*$+l)*4;Vi(i,R,y,M,T),s[c*$+l]=v?.2:.62+u*.12-(E?.3:0),a[c*$+l]=v?.46:.52+u*.25}return e.putImageData(n,0,0),{map:t,normal:Wi(s,3),roughness:Xi(a)}}function y_(){const o=oi(),t=o.getContext("2d"),e=t.createImageData($,$),n=e.data,i=new Float32Array($*$),s=new Float32Array($*$),a=Xs(2468);for(let r=0;r<$;r++)for(let c=0;c<$;c++){const l=c/$,h=r/$,d=6,u=Math.min(d-1,Math.floor(h*d)),f=h*d-u,m=u%2===0?0:.5,x=l*2+m,g=x-Math.floor(x),p=f<.075||f>.925||g<.03||g>.97,v=ve(l,h,31,5,3),y=ve(l*2,h*.4,57,6,3),M=ve(l,h,77,14,3),T=ve(l,h,91,36,2),E=f<.16||f>.84||g<.06||g>.94,R=!p&&M+(E?.16:0)+(T-.5)*.2>.63;let C,_,b,P,D;if(p){const O=.8+v*.4;C=96*O,_=94*O,b=88*O,P=.28+T*.08,D=.9}else if(R){const O=.75+T*.5;C=122*O,_=120*O,b=112*O,P=.5+T*.15,D=.92}else{const O=y<.44?(.44-y)*2.2:0,H=.78+v*.22+(T-.5)*.08;C=(128-O*46)*H,_=(131-O*44)*H,b=(122-O*38)*H,P=.68+v*.1+(T-.5)*.06,D=.66+v*.22+(a()-.5)*.04}const F=(r*$+c)*4;Vi(n,F,C,_,b),i[r*$+c]=P,s[r*$+c]=D}return t.putImageData(e,0,0),{map:o,normal:Wi(i,16),roughness:Xi(s)}}function S_(){const o=oi(),t=o.getContext("2d"),e=t.createImageData($,$),n=e.data,i=new Float32Array($*$),s=new Float32Array($*$),a=Xs(8642),r=8;for(let c=0;c<$;c++)for(let l=0;l<$;l++){const h=l/$,d=c/$,u=Math.sin(h*r*Math.PI*2),f=.66+.32*(u*.5+.5),m=ve(h,d,13,4,3),x=ve(h*3,d*.35,43,7,3),g=ve(h,d,71,10,4),p=ve(h,d,101,30,2),v=g>.62?Math.min(1,(g-.62)*5.5):0,y=Math.max(0,.5-x)*.9+Math.max(0,.42-m)*.7;let M=(128+(p-.5)*14)*f,T=(136+(p-.5)*14)*f,E=(142+(p-.5)*12)*f;M*=1-y*.42,T*=1-y*.4,E*=1-y*.36,v>0&&(M=M*(1-v)+126*v*f,T=T*(1-v)+66*v*f,E=E*(1-v)+32*v*f);const R=(c*$+l)*4;Vi(n,R,M,T,E),i[c*$+l]=.5+.42*u,s[c*$+l]=.4+v*.35+y*.3+m*.1+(a()-.5)*.03}return t.putImageData(e,0,0),{map:o,normal:Wi(i,18),roughness:Xi(s)}}function b_(o,t){const e=oi(),n=e.getContext("2d"),i=n.createImageData($,$),s=i.data,a=new Float32Array($*$),r=new Float32Array($*$);for(let c=0;c<$;c++)for(let l=0;l<$;l++){const h=l/$,d=c/$,u=ve(h,d,t+1,5,3),f=ve(h,d,t+2,26,2),x=Math.abs(ve(h*.35,d*2.8,t+3,10,2)-.5)<.012,g=ve(h,d,t+4,9,4),p=Math.max(0,.12-Math.min(h,1-h))+Math.max(0,.12-Math.min(d,1-d)),v=g+p*.45>.66,y=ve(h,d,t+5,7,4),M=!v&&y>.63,T=.78+u*.3;let E=o[0]*T,R=o[1]*T,C=o[2]*T;if(M){const b=Math.min(1,(y-.63)*5)*.6;E=E*(1-b)+118*b,R=R*(1-b)+62*b,C=C*(1-b)+30*b}if(v){const b=56+f*34;E=b,R=b*1.02,C=b*1.06}x&&(E*=.66,R*=.66,C*=.66);const _=(c*$+l)*4;Vi(s,_,E,R,C),a[c*$+l]=v?.26:x?.46:.62+u*.12,r[c*$+l]=w_(v,M,u,f)}return n.putImageData(i,0,0),{map:e,normal:Wi(a,5),roughness:Xi(r)}}function w_(o,t,e,n){return o?.52:t?.84:.38+e*.24+(n-.5)*.08}function Yi(o,t){const e=od.get(o);if(e)return e;const n=t();return od.set(o,n),n}function rd(o=1,t=1,e=8){return qi(Yi("concrete",x_),o,t,e)}function E_(o=1,t=1,e=8){return qi(Yi("plywood",v_),o,t,e)}function T_(o=1,t=1,e=8){return qi(Yi("rubber",__),o,t,e)}function A_(o,t=1,e=1,n=8){return qi(Yi(`plate-${o}`,()=>M_(o)),t,e,n)}function R_(o=1,t=1,e=8){return qi(Yi("cinderblock",y_),o,t,e)}function C_(o=1,t=1,e=8){return qi(Yi("corrugated",S_),o,t,e)}const P_={slate:{base:[92,102,110],seed:101},dark:{base:[44,50,56],seed:211},zinc:{base:[152,158,162],seed:307},green:{base:[70,96,84],seed:401},blue:{base:[58,92,120],seed:503},red:{base:[128,58,46],seed:601},olive:{base:[82,88,60],seed:701}};function Nn(o,t=1,e=1,n=8){const i=P_[o];return qi(Yi(`painted-${o}`,()=>b_(i.base,i.seed)),t,e,n)}function L_(o=128){const t=document.createElement("canvas");t.width=o,t.height=o;const e=t.getContext("2d"),n=Xs(8821),i=o/2,s=o/2;e.clearRect(0,0,o,o);const a=e.createRadialGradient(i,s,0,i,s,o*.3);a.addColorStop(0,"rgba(22,22,23,0.98)"),a.addColorStop(.35,"rgba(34,34,35,0.9)"),a.addColorStop(.62,"rgba(38,38,39,0.45)"),a.addColorStop(1,"rgba(40,40,42,0)"),e.fillStyle=a,e.fillRect(0,0,o,o);for(let c=0;c<46;c++){const l=n()*Math.PI*2,h=n()*o*.24,d=2+n()*9,u=i+Math.cos(l)*h*(.75+n()*.5),f=s+Math.sin(l)*h*(.75+n()*.5);e.fillStyle=`rgba(28,28,30,${.18+n()*.35})`,e.beginPath(),e.ellipse(u,f,d*(.8+n()*.8),d*(.6+n()*.6),n()*Math.PI,0,Math.PI*2),e.fill()}e.fillStyle="rgba(17,17,19,0.98)",e.beginPath(),e.ellipse(i,s,o*.105,o*.09,n()*Math.PI,0,Math.PI*2),e.fill();for(let c=0;c<30;c++){const l=n()*Math.PI*2,h=o*.07,d=h+o*(.05+n()*.18),u=1.2+n()*3.8;e.strokeStyle=`rgba(24,24,26,${.65+n()*.35})`,e.lineWidth=u,e.lineCap="round",e.beginPath(),e.moveTo(i+Math.cos(l)*h,s+Math.sin(l)*h),e.lineTo(i+Math.cos(l)*d,s+Math.sin(l)*d),e.stroke()}const r=new We(t);return r.colorSpace=Ee,r.needsUpdate=!0,r}const ue=3.55,vn=.22,Di=17,Ie=29,Tn=-27,I_=[{axis:"x",pos:3.4,a:-10.8,b:-9.2},{axis:"x",pos:3.4,a:-1,b:1},{axis:"x",pos:3.4,a:8.2,b:9.8},{axis:"x",pos:-3.4,a:-10,b:-8.4},{axis:"x",pos:-3.4,a:1.2,b:2.8},{axis:"x",pos:-3.4,a:8.4,b:10},{axis:"z",pos:-4.6,a:7.4,b:8.8},{axis:"z",pos:4.6,a:5.2,b:6.8},{axis:"z",pos:-3.2,a:-8,b:-6.4},{axis:"z",pos:4.4,a:-9.2,b:-7.8},{axis:"z",pos:-3,a:-1.2,b:.4},{axis:"z",pos:4.2,a:-2.2,b:-.6},{axis:"x",pos:-11,a:-9.9,b:-8.3},{axis:"x",pos:-11,a:-6.9,b:-5.5},{axis:"x",pos:-11,a:7.95,b:9.55},{axis:"z",pos:-17,a:-15.6,b:-14},{axis:"z",pos:-17,a:-23.9,b:-22.3},{axis:"z",pos:17,a:-15.4,b:-13.8},{axis:"z",pos:17,a:-24,b:-22.4},{axis:"x",pos:-19,a:-24.9,b:-23.3},{axis:"x",pos:-19,a:22.9,b:24.5}],gs=[[-9.9,-8.3],[-6.9,-5.5],[7.95,9.55]],kr=6,D_=1.5,Ot={FrontWest:0,FrontCentre:1,FrontEast:2,MidWest:3,MidCentre:4,MidEast:5,BackWest:6,BackCentre:7,BackEast:8,Deep:9,WingAmmo:10,WingGear:11,WingArmory:12,WingStore:13},As=[{id:Ot.FrontWest,minX:-13,maxX:-4.6,minZ:3.4,maxZ:11},{id:Ot.FrontCentre,minX:-4.6,maxX:4.6,minZ:3.4,maxZ:11},{id:Ot.FrontEast,minX:4.6,maxX:13,minZ:3.4,maxZ:11},{id:Ot.MidWest,minX:-13,maxX:-3,minZ:-3.4,maxZ:3.4},{id:Ot.MidCentre,minX:-3,maxX:4.2,minZ:-3.4,maxZ:3.4},{id:Ot.MidEast,minX:4.2,maxX:13,minZ:-3.4,maxZ:3.4},{id:Ot.BackWest,minX:-13,maxX:-3.2,minZ:-11,maxZ:-3.4},{id:Ot.BackCentre,minX:-3.2,maxX:4.4,minZ:-11,maxZ:-3.4},{id:Ot.BackEast,minX:4.4,maxX:13,minZ:-11,maxZ:-3.4},{id:Ot.Deep,minX:-17,maxX:17,minZ:-27,maxZ:-11},{id:Ot.WingAmmo,minX:-29,maxX:-17,minZ:-19,maxZ:-11},{id:Ot.WingGear,minX:-29,maxX:-17,minZ:-27,maxZ:-19},{id:Ot.WingArmory,minX:17,maxX:29,minZ:-19,maxZ:-11},{id:Ot.WingStore,minX:17,maxX:29,minZ:-27,maxZ:-19}],N_=[{a:Ot.FrontWest,b:Ot.MidWest,along:"x",pos:3.4,min:-10.8,max:-9.2},{a:Ot.FrontCentre,b:Ot.MidCentre,along:"x",pos:3.4,min:-1,max:1},{a:Ot.FrontEast,b:Ot.MidEast,along:"x",pos:3.4,min:8.2,max:9.8},{a:Ot.MidWest,b:Ot.BackWest,along:"x",pos:-3.4,min:-10,max:-8.4},{a:Ot.MidCentre,b:Ot.BackCentre,along:"x",pos:-3.4,min:1.2,max:2.8},{a:Ot.MidEast,b:Ot.BackEast,along:"x",pos:-3.4,min:8.4,max:10},{a:Ot.FrontWest,b:Ot.FrontCentre,along:"z",pos:-4.6,min:7.4,max:8.8},{a:Ot.FrontCentre,b:Ot.FrontEast,along:"z",pos:4.6,min:5.2,max:6.8},{a:Ot.MidWest,b:Ot.MidCentre,along:"z",pos:-3,min:-1.2,max:.4},{a:Ot.MidCentre,b:Ot.MidEast,along:"z",pos:4.2,min:-2.2,max:-.6},{a:Ot.BackWest,b:Ot.BackCentre,along:"z",pos:-3.2,min:-8,max:-6.4},{a:Ot.BackCentre,b:Ot.BackEast,along:"z",pos:4.4,min:-9.2,max:-7.8},{a:Ot.BackWest,b:Ot.Deep,along:"x",pos:-11,min:-9.9,max:-8.3},{a:Ot.BackCentre,b:Ot.Deep,along:"x",pos:-11,min:-6.9,max:-5.5},{a:Ot.BackEast,b:Ot.Deep,along:"x",pos:-11,min:7.95,max:9.55},{a:Ot.Deep,b:Ot.WingAmmo,along:"z",pos:-17,min:-15.6,max:-14},{a:Ot.Deep,b:Ot.WingGear,along:"z",pos:-17,min:-23.9,max:-22.3},{a:Ot.Deep,b:Ot.WingArmory,along:"z",pos:17,min:-15.4,max:-13.8},{a:Ot.Deep,b:Ot.WingStore,along:"z",pos:17,min:-24,max:-22.4},{a:Ot.WingAmmo,b:Ot.WingGear,along:"x",pos:-19,min:-24.9,max:-23.3},{a:Ot.WingArmory,b:Ot.WingStore,along:"x",pos:-19,min:22.9,max:24.5}],ld=(1<<As.length)-1;function Iu(o,t){for(const i of As)if(o>=i.minX&&o<=i.maxX&&t>=i.minZ&&t<=i.maxZ)return i.id;let e=0,n=1/0;for(const i of As){const s=o-(i.minX+i.maxX)*.5,a=t-(i.minZ+i.maxZ)*.5,r=s*s+a*a;r<n&&(n=r,e=i.id)}return e}function Rs(o,t){return 1<<Iu(o,t)}function ai(o,t){return o.colorSpace=Ee,o.needsUpdate=!0,o}function U_(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#c9991f",e.fillRect(0,0,256,256),e.fillStyle="#13130f";for(let i=-256;i<256*2;i+=64)e.beginPath(),e.moveTo(i,0),e.lineTo(i+32,0),e.lineTo(i+32+256,256),e.lineTo(i+256,256),e.closePath(),e.fill();e.fillStyle="rgba(10,10,8,0.22)";for(let i=0;i<180;i++)e.fillRect((Math.sin(i*12.9898)*43758.5453%1+1)%1*256,(Math.sin(i*78.233)*12543.21%1+1)%1*256,1+i%4,1+i*3%3);const n=new We(t);return n.wrapS=sn,n.wrapT=sn,n.anisotropy=4,ai(n)}function k_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#3a4044",e.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let s=0;s<8;s++){const a=s*16+(i%2===0?4:12),r=i*16+8,c=(s+i)%2===0;e.strokeStyle=c?"rgba(146,156,162,0.8)":"rgba(20,23,25,0.85)",e.lineWidth=2.4,e.beginPath(),e.moveTo(a-4,r-4),e.lineTo(a+4,r+4),e.stroke()}const n=new We(t);return n.wrapS=sn,n.wrapT=sn,ai(n)}function F_(){const e=document.createElement("canvas");e.width=512,e.height=160;const n=e.getContext("2d");n.fillStyle="#03130a",n.fillRect(0,0,512,160),n.strokeStyle="#4dff90",n.lineWidth=9,n.strokeRect(9,9,494,142),n.fillStyle="#a8ffcb",n.font='900 108px "Arial Black", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("EXIT",218,86),n.fillStyle="#74ffa9",n.fillRect(388,69,52,22),n.beginPath(),n.moveTo(432,46),n.lineTo(488,80),n.lineTo(432,114),n.closePath(),n.fill();const i=new We(e);return ai(i)}function ze(o,t,e,n=!1){const a=document.createElement("canvas");a.width=1024,a.height=340;const r=a.getContext("2d");r.fillStyle="#0b0f10",r.fillRect(0,0,1024,340),r.strokeStyle=e,r.lineWidth=9,r.strokeRect(10,10,1004,320),r.lineWidth=3,r.strokeRect(26,26,972,288),n&&(r.fillStyle=e,r.fillRect(26,26,190,42)),r.fillStyle="#f1ecdc",r.textAlign="center",r.textBaseline="middle";const c=Math.min(104,Math.floor(900/Math.max(6,o.length*.6)));r.font=`900 ${c}px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif`,r.fillText(o,1024/2,t?140:170),t&&(r.fillStyle=e,r.font='700 42px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif',r.fillText(t,1024/2,252)),r.fillStyle="rgba(190,196,192,0.55)";for(const h of[44,980])for(const d of[44,296])r.beginPath(),r.arc(h,d,8,0,Math.PI*2),r.fill();const l=new We(a);return l.anisotropy=8,ai(l)}function B_(o){const n=document.createElement("canvas");n.width=512,n.height=160;const i=n.getContext("2d");i.clearRect(0,0,512,160),i.globalAlpha=.82,i.strokeStyle="#d8b258",i.lineWidth=6,i.strokeRect(10,10,492,140),i.fillStyle="#d8b258",i.textAlign="center",i.textBaseline="middle",i.font='900 92px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif',i.fillText(o,512/2,84),i.globalCompositeOperation="destination-out",i.fillStyle="rgba(0,0,0,0.55)";for(let a=0;a<140;a++){const r=(Math.sin(a*12.9898)*43758.5453%1+1)%1*512,c=(Math.sin(a*78.233)*12543.21%1+1)%1*160;i.fillRect(r,c,2+a%5,1+a%3)}i.globalCompositeOperation="source-over";const s=new We(n);return s.anisotropy=8,ai(s)}const cd=new Map;function ao(o,t,e){const n=Math.min(1,Math.max(0,(e-o)/(t-o)));return n*n*(3-2*n)}function Zn(o,t){const e=Math.sin(o*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function fa(o){const t=cd.get(o);if(t)return t;const e=256,n=document.createElement("canvas");n.width=e,n.height=e;const i=n.getContext("2d"),s=i.createImageData(e,e),a=s.data,r=o==="oil"?3.1:o==="damp"?7.7:o==="rust"?11.3:17.9;for(let l=0;l<e;l++)for(let h=0;h<e;h++){const d=(h+.5)/e-.5,u=(l+.5)/e-.5,f=Math.hypot(d,u)*2,m=Math.atan2(u,d),x=Zn(Math.floor(h/3)+r,Math.floor(l/3)-r)*.3+Zn(h,l)*.08;let g=0,p=0,v=0,y=0;if(o==="rust"){const T=u+.5,E=Zn(Math.floor((d+.5)*22)+r,1.7),R=Math.pow(Math.max(0,1-T/(.25+E*.75)),1.4)*(.35+E*.65),C=ao(0,.07,T)*(1-ao(.86,1,T)),_=1-ao(.3,.48,Math.abs(d)+(Zn(Math.floor(l/6),4.2)-.5)*.08);g=Math.min(1,R*C*_*.9),p=118+E*32,v=62+E*20,y=28+E*12}else{const E=.78*(1+.16*Math.sin(m*3+r)+.09*Math.sin(m*5+r*2.3)+.05*Math.sin(m*9+r*4.1)),R=1-ao(E-.18,E,f);if(o==="oil")g=Math.max(0,R-x*.55)*.85,p=10,v=9,y=8;else if(o==="puddle")g=Math.max(0,R-x*.22)*.82,p=4,v=6,y=8;else{const C=Math.exp(-Math.pow((f-E*.82)/.09,2)),_=1-ao(E*.2,E*.95,f);p=24+C*30,v=23+C*25,y=20+C*18,g=Math.min(1,(_*.5+C*.34+R*.2)*(.75+x*.5))}}const M=(l*e+h)*4;a[M]=Math.round(Math.min(255,p)),a[M+1]=Math.round(Math.min(255,v)),a[M+2]=Math.round(Math.min(255,y)),a[M+3]=Math.round(Math.max(0,Math.min(1,g))*255)}i.putImageData(s,0,0);const c=new We(n);return c.anisotropy=4,ai(c),cd.set(o,c),c}let ro=null;function O_(){if(ro)return ro;const o=128,t=180,e=document.createElement("canvas");e.width=o,e.height=t;const n=e.getContext("2d");n.fillStyle="#cfc8b4",n.fillRect(0,0,o,t),n.fillStyle="#2b2d2f",n.fillRect(12,12,74,10),n.fillStyle="#7a2c24",n.fillRect(12,30,44,6),n.fillStyle="rgba(30,32,34,0.55)";for(let i=0;i<16;i++){const s=48+i*7.4,a=30+i*37%70;n.fillRect(12,s,Math.min(a,o-24),2)}n.fillStyle="rgba(60,50,38,0.16)",n.beginPath(),n.arc(96,132,15,0,Math.PI*2),n.lineWidth=3,n.strokeStyle="rgba(60,50,38,0.28)",n.stroke();for(let i=0;i<90;i++)n.fillStyle=`rgba(40,36,28,${.03+Zn(i,2.2)*.06})`,n.fillRect(Zn(i,1.1)*o,Zn(i,3.3)*t,2+Zn(i,5.7)*5,1+Zn(i,7.1)*3);return ro=ai(new We(e)),ro.anisotropy=4,ro}let pa=null;function z_(){if(pa)return pa;const o=512,t=192,e=document.createElement("canvas");e.width=o,e.height=t;const n=e.getContext("2d");n.clearRect(0,0,o,t),n.fillStyle="#e4d9a8",n.textAlign="left",n.textBaseline="middle",n.font='900 44px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("AMMUNITION",18,46),n.font='700 32px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("9 x 19 MM   68 RDS",18,96),n.font='600 26px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("LOT 04-26   AXON RANGE SUPPLY",18,144),n.globalCompositeOperation="destination-out",n.fillStyle="rgba(0,0,0,0.55)";for(let s=0;s<260;s++){const a=(Math.sin(s*12.9898)*43758.5453%1+1)%1*o,r=(Math.sin(s*78.233)*12543.21%1+1)%1*t;n.fillRect(a,r,1+s%5,1+s%3)}n.globalCompositeOperation="source-over";const i=new We(e);return i.anisotropy=8,pa=ai(i),pa}class H_{group=new zt;solids=[];spawn=new S(0,0,8.7);ammoCrates=[];physics;mats;glowTex;exitTexture;lamps=[];lampPool=[];poolOwner=[];poolTimer=0;lampBudget=kr;lampGain=1;viewPos=new S(0,1.6,8.7);zoneObjects=[];visWorldBox=new Ge;visCam=new S;visibleZoneMask=ld;fogRef;hemiLight;rubberRects=[];tireGeometry=new hn(.33,.13,10,24);cageRingGeometry=new hn(.17,.008,5,20);chainLinkGeometry=new hn(.028,.0075,5,10);env;constructor(t,e,n,i=8){this.physics=e,this.env=n??null,this.group.name="killhouse_map",t.add(this.group),t.background=new gt(197637);const s=new hc(329738,.037);t.fog=s,this.fogRef=s;const a=new Mu(2832708,395016,.07);this.group.add(a),this.hemiLight=a;const r=Math.min(8,i),c=rd(1,1,r),l=rd(1,1,r),h=E_(1,1,r),d=T_(1,1,r),u=R_(1,1,r),f=C_(1,1,r),m=Nn("slate",1,1,r),x=Nn("dark",1,1,r),g=Nn("zinc",1,1,r),p=Nn("green",1,1,r),v=Nn("blue",1,1,r),y=Nn("red",1,1,r),M=Nn("olive",1,1,r),T=k_(),E=U_(),R=this.env,C=new At({map:c.map,normalMap:c.normalMap,roughnessMap:c.roughnessMap,normalScale:new dt(.8,.8),color:8751756,roughness:.85,metalness:.05,envMap:R,envMapIntensity:.22}),_=new At({map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:new dt(1,1),color:8160134,roughness:.95,metalness:.02,envMap:R,envMapIntensity:.1}),b=new At({map:f.map,normalMap:f.normalMap,roughnessMap:f.roughnessMap,normalScale:new dt(1.15,1.15),color:8226188,roughness:1,metalness:.55,envMap:R,envMapIntensity:.3}),P=new At({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:new dt(1.05,1.05),color:16052712,roughness:1,metalness:.02,envMap:R,envMapIntensity:.08}),D=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new dt(.85,.85),color:12037533,roughness:.86,metalness:.02,envMap:R,envMapIntensity:.1}),F=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new dt(.9,.9),color:8885899,roughness:.9,metalness:.04,envMap:R,envMapIntensity:.1}),O=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new dt(.8,.8),color:7298892,roughness:1,metalness:.02,envMap:R,envMapIntensity:.06}),H=new At({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,normalScale:new dt(1.15,1.15),color:11119017,roughness:.96,metalness:.02,envMap:R,envMapIntensity:.1}),V=new At({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,normalScale:new dt(.9,.9),color:10132638,roughness:1,metalness:.02,envMap:R,envMapIntensity:.05}),Z=new At({map:d.map,normalMap:d.normalMap,normalScale:new dt(1.5,1.5),color:7171437,roughness:.94,metalness:.02}),z=new At({map:m.map,normalMap:m.normalMap,roughnessMap:m.roughnessMap,normalScale:new dt(.8,.8),roughness:1,metalness:.78,envMap:R,envMapIntensity:.55}),nt=new At({map:x.map,normalMap:x.normalMap,roughnessMap:x.roughnessMap,normalScale:new dt(.8,.8),roughness:1,metalness:.74,envMap:R,envMapIntensity:.5}),st=new At({map:g.map,normalMap:g.normalMap,roughnessMap:g.roughnessMap,normalScale:new dt(.9,.9),color:12896973,roughness:1,metalness:.78,envMap:R,envMapIntensity:.42}),et=new At({map:E,color:14277081,roughness:.72,metalness:.14,envMap:R,envMapIntensity:.18}),wt=new At({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,normalScale:new dt(.7,.7),color:12174524,roughness:1,metalness:.5,side:Pe,envMap:R,envMapIntensity:.5}),Wt=new At({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,normalScale:new dt(.8,.8),color:13094853,roughness:1,metalness:.42,envMap:R,envMapIntensity:.4}),kt=new At({map:v.map,normalMap:v.normalMap,roughnessMap:v.roughnessMap,normalScale:new dt(.9,.9),roughness:1,metalness:.52,envMap:R,envMapIntensity:.5}),St=new At({map:y.map,normalMap:y.normalMap,roughnessMap:y.roughnessMap,normalScale:new dt(.9,.9),roughness:1,metalness:.48,envMap:R,envMapIntensity:.42}),j=new At({map:T,bumpMap:T,bumpScale:.025,color:9410458,roughness:.5,metalness:.72,envMap:R,envMapIntensity:.5}),J=new At({color:1513755,roughness:.94,metalness:.04}),Mt=new At({color:11843758,roughness:.86,metalness:.02}),Ft=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new dt(.9,.9),color:7174733,roughness:.92,metalness:.05,envMap:R,envMapIntensity:.1}),G=new At({map:M.map,normalMap:M.normalMap,roughnessMap:M.roughnessMap,normalScale:new dt(.8,.8),roughness:1,metalness:.5,envMap:R,envMapIntensity:.42}),it=new At({color:794386,emissive:4063108,emissiveIntensity:1.9,roughness:.4,metalness:0}),Ct={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},I=new At({...Ct,map:fa("oil"),roughness:.22,metalness:.12,envMap:R,envMapIntensity:.45}),Kt=new At({...Ct,map:fa("damp"),roughness:.94,metalness:.02}),Pt=new At({...Ct,map:fa("rust"),roughness:.9,metalness:.05}),Nt=new At({...Ct,map:fa("puddle"),roughness:.06,metalness:.6,envMap:R,envMapIntensity:1.15,color:12570843}),ct=new At({map:O_(),roughness:.92,metalness:0}),$t=new At({color:592652,roughness:.86,metalness:.08});this.mats={concreteFloor:C,concreteWall:_,concreteCeil:b,brickWall:P,plywood:D,plywoodPainted:F,woodDark:O,rubberMat:H,rubberClad:V,tire:Z,steel:z,darkSteel:nt,galvanized:st,hazard:et,lampShade:wt,doorPaint:Wt,drumBlue:kt,drumRed:St,catwalk:j,floorJoint:J,laneLine:Mt,ammoCrate:Ft,oliveMetal:G,ammoLed:it,stainOil:I,stainDamp:Kt,stainRust:Pt,puddle:Nt,paper:ct,grilleDark:$t},this.glowTex=ai((()=>{const pt=document.createElement("canvas");pt.width=128,pt.height=128;const yt=pt.getContext("2d"),te=yt.createRadialGradient(64,64,0,64,64,64);return te.addColorStop(0,"rgba(255,255,255,1)"),te.addColorStop(.18,"rgba(255,255,255,0.72)"),te.addColorStop(.45,"rgba(255,255,255,0.2)"),te.addColorStop(1,"rgba(255,255,255,0)"),yt.fillStyle=te,yt.fillRect(0,0,128,128),new We(pt)})()),this.exitTexture=F_();for(let pt=0;pt<kr;pt++){const yt=new Si(16777215,0,11,2);yt.position.set(0,ue-.78,0),this.group.add(yt),this.lampPool.push(yt),this.poolOwner.push(-1)}this.buildShell(),this.buildInnerWalls(),this.buildWainscot(),this.buildDoorFrames(),this.buildFloorMarks(),this.buildDeepRange(),this.buildWings(),this.buildRealismDetails(),this.batchStaticGeometry()}box(t,e,n,i){const s=new He(t,e,n),a=s.getAttribute("uv"),r=s.getAttribute("normal");for(let c=0;c<a.count;c++){const l=Math.abs(r.getX(c)),h=Math.abs(r.getY(c));let d,u;l>.5?(d=n/i,u=e/i):h>.5?(d=t/i,u=n/i):(d=t/i,u=e/i),a.setXY(c,a.getX(c)*d,a.getY(c)*u)}return a.needsUpdate=!0,s}addSolid(t,e,n=!0,i=!0){return t.userData.surface=e,t.castShadow=n,t.receiveShadow=i,this.solids.push(t),t}solidBox(t,e,n,i,s,a,r,c,l,h,d={}){const u=new q(this.box(n,i,s,h),l);return u.position.set(a,r,c),d.rotY&&(u.rotation.y=d.rotY),d.rotX&&(u.rotation.x=d.rotX),d.rotZ&&(u.rotation.z=d.rotZ),t.add(u),this.addSolid(u,e,d.cast??!0,d.receive??!0)}decoBox(t,e,n,i,s,a,r,c,l=1,h=!1){const d=new q(this.box(e,n,i,l),c);return d.position.set(s,a,r),d.castShadow=h,t.add(d),d}strut(t,e,n,i,s,a){const r=new S().subVectors(n,e),c=Math.max(.001,r.length()),l=new q(new He(i,c,s),a);return l.position.copy(e).addScaledVector(r,.5),l.quaternion.setFromUnitVectors(new S(0,1,0),r.multiplyScalar(1/c)),t.add(l),l}addRotatedCollider(t,e,n,i,s,a,r){const c=Math.abs(Math.cos(s)),l=Math.abs(Math.sin(s)),h=(n*c+i*l)/2,d=(n*l+i*c)/2;this.physics.addBox(t-h,t+h,a,r,e-d,e+d)}hash(t,e){const n=Math.sin(t*127.1+e*311.7)*43758.5453;return n-Math.floor(n)}buildShell(){const t=this.mats;this.solidBox(this.group,"concrete",26.6,.25,22,0,-.125,0,t.concreteFloor,3.2,{cast:!1}),this.solidBox(this.group,"concrete",26.6,.25,22,0,ue+.125,0,t.concreteCeil,2,{cast:!1}),this.solidBox(this.group,"concrete",Ie*2+.6,.25,16.4,0,-.125,-19,t.concreteFloor,3.2,{cast:!1}),this.solidBox(this.group,"concrete",Ie*2+.6,.25,16.4,0,ue+.125,-19,t.concreteCeil,2,{cast:!1});const e=3.8,n=.34;this.solidBox(this.group,"concrete",n,e,22,-13-n/2,e/2,0,t.concreteWall,2.8),this.physics.addBox(-13-n,-13,0,e,-11,11),this.solidBox(this.group,"concrete",n,e,22,13+n/2,e/2,0,t.concreteWall,2.8),this.physics.addBox(13,13+n,0,e,-11,11),this.solidBox(this.group,"concrete",26.68,e,n,0,e/2,11+n/2,t.concreteWall,2.8),this.physics.addBox(-13.34,13.34,0,e,11,11+n),this.solidBox(this.group,"concrete",n,e,16.34,-Ie-n/2,e/2,-19,t.brickWall,1.25),this.physics.addBox(-Ie-n,-Ie,0,e,Tn,-11),this.solidBox(this.group,"concrete",n,e,16.34,Ie+n/2,e/2,-19,t.brickWall,1.25),this.physics.addBox(Ie,Ie+n,0,e,Tn,-11),this.solidBox(this.group,"concrete",Ie*2+.68,e,n,0,e/2,Tn-n/2,t.brickWall,1.25),this.physics.addBox(-Ie-.34,Ie+.34,0,e,Tn-n,Tn);const i=[{x:-Di,gaps:[[-23.9,-22.3],[-15.6,-14]]},{x:Di,gaps:[[-24,-22.4],[-15.4,-13.8]]}];for(const h of i){let d=Tn;for(const[u,f]of[...h.gaps,[Tn+16,Tn+16]]){const m=Math.min(u,-11);if(m-d>.02&&(this.solidBox(this.group,"concrete",vn,ue,m-d,h.x,ue/2,(d+m)/2,t.brickWall,1.25,{cast:!1}),this.physics.addBox(h.x-vn/2,h.x+vn/2,0,ue,d,m)),d=f,d>=-11)break}}const s=[[-Ie,-24.9],[-23.3,-Di],[Di,22.9],[24.5,Ie]];for(const[h,d]of s)this.solidBox(this.group,"concrete",d-h,ue,vn,(h+d)/2,ue/2,-19,t.concreteWall,2.2,{cast:!1}),this.physics.addBox(h,d,0,ue,-19-vn/2,-19+vn/2);const a=[[-Ie,gs[0][0]],[gs[0][1],gs[1][0]],[gs[1][1],gs[2][0]],[gs[2][1],Ie]];for(const[h,d]of a){const u=d-h;u<=.01||(this.solidBox(this.group,"concrete",u,ue,vn,(h+d)/2,ue/2,-11,t.brickWall,1.25,{cast:!1}),this.physics.addBox(h,d,0,ue,-11-vn/2,-11+vn/2))}const r=.24;this.decoBox(this.group,.05,r,21.9,-12.975,r/2,0,t.concreteWall,1.2),this.decoBox(this.group,.05,r,21.9,12.975,r/2,0,t.concreteWall,1.2),this.decoBox(this.group,25.9,r,.05,0,r/2,10.975,t.concreteWall,1.2),this.decoBox(this.group,.05,r,15.7,-Ie+.025,r/2,-19,t.brickWall,1.2),this.decoBox(this.group,.05,r,15.7,Ie-.025,r/2,-19,t.brickWall,1.2),this.decoBox(this.group,Ie*2-.1,r,.05,0,r/2,Tn+.025,t.brickWall,1.2);const c=.035,l=.006;for(const h of[-16.4,-21.6])this.decoBox(this.group,Ie*2-.8,l,c,0,l/2,h,t.floorJoint,1);for(const h of[-23.2,-8.5,0,8.5,23.2])this.decoBox(this.group,c,l,15.4,h,l/2,-19.2,t.floorJoint,1);for(const h of[7,0,-7])this.decoBox(this.group,25.4,l,c,0,l/2,h,t.floorJoint,1)}buildInnerWalls(){const t=this.mats,e=vn,n=[[3.4,-13,-10.8],[3.4,-9.2,-1],[3.4,1,8.2],[3.4,9.8,13],[-3.4,-13,-10],[-3.4,-8.4,1.2],[-3.4,2.8,8.4],[-3.4,10,13]];for(const[s,a,r]of n){const c=r-a,l=(a+r)/2;this.solidBox(this.group,"concrete",c,ue,e,l,ue/2,s,t.concreteWall,2.4),this.physics.addBox(a,r,0,ue,s-e/2,s+e/2)}const i=[[-4.6,3.4,7.4],[-4.6,8.8,11],[4.6,3.4,5.2],[4.6,6.8,11],[-3.2,-11,-8],[-3.2,-6.4,-3.4],[4.4,-11,-9.2],[4.4,-7.8,-3.4],[-3,-3.4,-1.2],[-3,.4,3.4],[4.2,-3.4,-2.2],[4.2,-.6,3.4]];for(const[s,a,r]of i){const c=r-a,l=(a+r)/2;this.solidBox(this.group,"concrete",e,ue,c,s,ue/2,l,t.concreteWall,2.4),this.physics.addBox(s-e/2,s+e/2,0,ue,a,r)}}wallPanelX(t,e,n,i){const s=this.mats,a=n-e,r=(e+n)/2,c=1.12,l=.04,h=.04;this.solidBox(this.group,"plywood",a,c,h,r,l+c/2,t+i*(h/2),s.plywood,1.4,{cast:!1}),this.decoBox(this.group,a+.02,.075,.075,r,l+c+.035,t+i*.035,s.woodDark,.7,!0),this.decoBox(this.group,a+.01,.09,.022,r,l+.05,t+i*(h+.01),s.hazard,.5);const d=Math.max(2,Math.round(a/1.5)+1);for(let u=0;u<d;u++){const f=e+(u+.5)/d*a;this.decoBox(this.group,.08,c,.035,f,l+c/2,t+i*(h+.016),s.woodDark,.7)}}wallPanelZ(t,e,n,i){const s=this.mats,a=n-e,r=(e+n)/2,c=1.12,l=.04,h=.04;this.solidBox(this.group,"plywood",h,c,a,t+i*(h/2),l+c/2,r,s.plywood,1.4,{cast:!1}),this.decoBox(this.group,.075,.075,a+.02,t+i*.035,l+c+.035,r,s.woodDark,.7,!0),this.decoBox(this.group,.022,.09,a+.01,t+i*(h+.01),l+.05,r,s.hazard,.5);const d=Math.max(2,Math.round(a/1.5)+1);for(let u=0;u<d;u++){const f=e+(u+.5)/d*a;this.decoBox(this.group,.035,c,.08,t+i*(h+.016),l+c/2,f,s.woodDark,.7)}}buildWainscot(){this.wallPanelX(3.51,-9.14,-1.06,1),this.wallPanelX(3.51,1.06,8.14,1),this.wallPanelX(3.29,-9.1,-4.78,-1),this.wallPanelX(3.29,4.78,8.1,-1),this.wallPanelZ(-4.49,3.62,7.3,1),this.wallPanelZ(-4.49,8.9,10.9,1),this.wallPanelZ(4.49,3.62,5.1,-1),this.wallPanelZ(4.49,6.9,10.9,-1),this.wallPanelX(-3.29,-12.85,-10.1,1),this.wallPanelX(-3.29,-8.3,-3.2,1),this.wallPanelX(-3.29,2.95,8.3,1),this.wallPanelX(-3.29,10.1,12.8,1)}buildDoorFrames(){const t=this.mats;for(const e of I_){const n=e.b-e.a,i=(e.a+e.b)/2;if(e.axis==="x"){this.solidBox(this.group,"metal",n+.14,.24,.27,i,2.54,e.pos,t.hazard,.62);for(const s of[e.a,e.b])this.solidBox(this.group,"metal",.075,2.44,.27,s,1.22,e.pos,t.hazard,.5,{cast:!1});this.solidBox(this.group,"metal",n,.008,.24,i,.004,e.pos,t.hazard,.4,{cast:!1,receive:!0}),this.solidBox(this.group,"concrete",n,ue-2.66,vn,i,2.66+(ue-2.66)/2,e.pos,t.concreteWall,2.4,{cast:!1})}else{this.solidBox(this.group,"metal",.27,.24,n+.14,e.pos,2.54,i,t.hazard,.62);for(const s of[e.a,e.b])this.solidBox(this.group,"metal",.27,2.44,.075,e.pos,1.22,s,t.hazard,.5,{cast:!1});this.solidBox(this.group,"metal",.24,.008,n,e.pos,.004,i,t.hazard,.4,{cast:!1,receive:!0}),this.solidBox(this.group,"concrete",vn,ue-2.66,n,e.pos,2.66+(ue-2.66)/2,i,t.concreteWall,2.4,{cast:!1})}}}addRubberMat(t,e,n,i){this.solidBox(this.group,"rubber",n,.012,i,t,.006,e,this.mats.rubberMat,.85,{cast:!1,receive:!0}),this.rubberRects.push({minX:t-n/2,maxX:t+n/2,minZ:e-i/2,maxZ:e+i/2})}addFloorLabel(t,e,n,i=1.7,s=0){const a=B_(t),r=new q(new we(i,i*.3125),new Oe({map:a,transparent:!0,depthWrite:!1,opacity:.62,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));r.position.set(e,.02,n),r.rotation.set(-Math.PI/2,0,s),r.renderOrder=1,r.raycast=()=>{},this.group.add(r);const c=new Ge(new S(e-i*.62,0,n-i*.62),new S(e+i*.62,.1,n+i*.62));this.trackZoneObject(r,this.zoneMaskForBounds(c))}buildFloorMarks(){this.addRubberMat(0,7.1,2.6,6.6),this.addRubberMat(-9.6,8.7,3.8,2.4),this.addRubberMat(8.8,6.1,7.6,1.9),this.addRubberMat(0,0,2,6.2),this.addRubberMat(8.1,-.4,3.4,2.2),this.addRubberMat(.7,-7.2,2.6,4.2),this.addFloorLabel("BAY 01",-2.55,8.6,1.55,.04),this.addFloorLabel("BAY 02",-8.5,6.55,1.5,-.05),this.addFloorLabel("BAY 03",8.7,8.55,1.5,.03),this.addFloorLabel("BAY 04",-8.5,2.72,1.45,.02),this.addFloorLabel("BAY 05",8.25,2.68,1.45,-.02),this.addFloorLabel("BAY 06",-8.6,-4.65,1.5,.02),this.addFloorLabel("BAY 07",2.2,-6.5,1.45,-.03),this.addFloorLabel("BAY 08",7.65,-5,1.45,.03);const t=this.decoBox(this.group,1.5,.006,1.15,2.72,.005,8.2,this.mats.hazard,.5);t.rotation.y=-.55,this.buildCladding(),this.buildProps(),this.buildOverhead(),this.buildLamps(),this.buildExitDoors(),this.buildSignage()}addCladding(t,e,n,i,s,a=.04,r=2.74){const c=r-a,l=new we(s,c),h=l.getAttribute("uv");for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*(s/1.15),h.getY(u)*(c/1.15));h.needsUpdate=!0;const d=new q(l,this.mats.rubberClad);t==="z"?(d.position.set(i,a+c/2,e+n*.014),d.rotation.y=n===1?0:Math.PI):(d.position.set(e+n*.014,a+c/2,i),d.rotation.y=n===1?Math.PI/2:-Math.PI/2),this.group.add(d),this.addSolid(d,"rubber",!1,!0),t==="z"?(this.decoBox(this.group,s+.05,.055,.036,i,r+.03,e+n*.032,this.mats.steel,.6),this.decoBox(this.group,s+.05,.05,.036,i,a-.022,e+n*.032,this.mats.steel,.6)):(this.decoBox(this.group,.036,.055,s+.05,e+n*.032,r+.03,i,this.mats.steel,.6),this.decoBox(this.group,.036,.05,s+.05,e+n*.032,a-.022,i,this.mats.steel,.6))}buildCladding(){this.addCladding("x",-13,1,8.65,4.3),this.addCladding("x",13,-1,5.6,4.4),this.addCladding("x",-13,1,1,4),this.addCladding("x",13,-1,-1,4),this.addCladding("x",-13,1,-6,4),this.addCladding("x",13,-1,-8.6,4),this.addCladding("z",-11,1,.9,3.2),this.addCladding("x",4.09,-1,.9,2.8)}addCrate(t,e,n,i,s,a,r=0,c=!1){const l=this.mats,h=new zt;h.position.set(t,r,e),h.rotation.y=a,this.group.add(h),this.solidBox(h,"plywood",n,i,s,0,i/2,0,c?l.plywoodPainted:l.plywood,1.35,{cast:!0});const d=.075;for(const m of[-1,1])for(const x of[-1,1])this.decoBox(h,d,i+.014,d,m*(n/2-d/2+.014),i/2,x*(s/2-d/2+.014),l.woodDark,.7,!0);for(const m of[.04,i-.04]){for(const x of[-1,1])this.decoBox(h,n+.032,.075,.035,0,m,x*(s/2+.012),l.woodDark,.7);for(const x of[-1,1])this.decoBox(h,.035,.075,s+.032,x*(n/2+.012),m,0,l.woodDark,.7)}const u=Math.atan2(i-.2,n-.2),f=this.decoBox(h,Math.hypot(n-.2,i-.2)+.04,.07,.03,0,i/2,s/2+.027,l.woodDark,.7);f.rotation.z=c?u:-u,this.decoBox(h,.16,.075,.012,n/2-.18,i*.64,s/2+.047,l.hazard,.35),this.addRotatedCollider(t,e,n,s,a,r,r+i)}addBarricade(t,e,n,i=1.8,s=1.04){const a=this.mats,r=new zt;r.position.set(t,0,e),r.rotation.y=n,this.group.add(r);const c=.085,l=.085;this.solidBox(r,"plywood",i,s,l,0,c+s/2,0,a.plywoodPainted,1.25,{cast:!0}),this.decoBox(r,i+.08,.075,.125,0,c+s+.032,0,a.woodDark,.7,!0);for(const h of[-1,1])for(const d of[-.36,.36])this.decoBox(r,.085,s,.028,d*i,c+s/2,h*(l/2+.014),a.woodDark,.6);for(const h of[-1,1]){const d=h*(i/2-.2);this.solidBox(r,"plywood",.12,.075,.78,d,.0375,0,a.woodDark,.7,{cast:!1});for(const u of[-1,1])this.strut(r,new S(d,.07,u*.34),new S(d,c+.82,u*(l/2+.02)),.07,.055,a.woodDark)}this.decoBox(r,i*.84,.075,.012,0,c+.16,l/2+.008,a.hazard,.45),this.addRotatedCollider(t,e,i+.04,.42,n,0,c+s)}addTireStack(t,e,n,i){const s=new zt;s.position.set(t,0,e),this.group.add(s);for(let r=0;r<n;r++){const c=new q(this.tireGeometry,this.mats.tire);c.rotation.order="YXZ",c.rotation.set(Math.PI/2,this.hash(i,r)*Math.PI*2,0);const l=(this.hash(i+3,r)-.5)*.075*(r>0?1:.3),h=(this.hash(i+9,r)-.5)*.075*(r>0?1:.3);c.position.set(l,.132+r*.232,h),s.add(c),this.addSolid(c,"rubber",!0,!0)}const a=.132+(n-1)*.232+.13;this.physics.addBox(t-.45,t+.45,0,a,e-.45,e+.45)}addDrum(t,e,n,i=0){const s=this.mats,a=n==="blue"?s.drumBlue:s.drumRed,r=new zt;r.position.set(t,0,e),r.rotation.y=i,this.group.add(r);const c=new q(new fe(.29,.29,.88,22,1),a);c.position.y=.44,r.add(c),this.addSolid(c,"metal",!0,!0);for(const l of[.27,.61]){const h=new q(new hn(.294,.012,6,26),s.steel);h.rotation.x=Math.PI/2,h.position.y=l,r.add(h)}for(const l of[.008,.878]){const h=new q(new fe(.3,.3,.02,22),s.steel);h.position.y=l,r.add(h)}this.physics.addBox(t-.27,t+.27,0,.9,e-.27,e+.27)}addColumn(t,e){const n=this.mats;this.solidBox(this.group,"concrete",.46,ue,.46,t,ue/2,e,n.concreteWall,2,{cast:!0}),this.physics.addBox(t-.23,t+.23,0,ue,e-.23,e+.23),this.decoBox(this.group,.474,.3,.474,t,.17,e,n.hazard,.42),this.decoBox(this.group,.5,.085,.5,t,2.46,e,n.darkSteel,.6),this.decoBox(this.group,.5,.085,.5,t,ue-.06,e,n.darkSteel,.6)}buildProps(){const t=[[-8.9,10],[6.6,9.6],[-11.6,-2.3],[11.2,-2.4],[-6.2,-6.2],[-10.6,-9.4],[-1,-9.55],[3,-6.6],[6,-9.7],[9.9,1.6]];for(const[e,n]of t)this.addColumn(e,n);this.addCrate(3.72,9.92,1,.8,.9,.12,0,!1),this.addCrate(3.7,9.98,.72,.52,.66,-.18,.8,!0),this.addCrate(6.1,4.25,1,.85,.85,-.08,0,!0),this.addCrate(11.8,6.8,.9,.8,.9,.3,0,!1),this.addCrate(-12.2,10.2,1.1,.9,.9,.05,0,!1),this.addCrate(-12.25,2.72,.95,.8,.8,-.06,0,!0),this.addCrate(12.14,2.55,1,.85,.85,.06,0,!1),this.addCrate(-4.6,-4.35,.95,.85,.85,.1,0,!1),this.addCrate(-2.4,-9.95,.95,.8,.85,-.12,0,!0),this.addCrate(5.3,-4.5,1,.85,.85,.15,0,!0),this.addBarricade(-3.05,6.35,.18),this.addBarricade(-8.2,7.2,-.22),this.addBarricade(7.4,7.3,-.35),this.addBarricade(-7,1.55,-.15),this.addBarricade(7.05,.85,.28),this.addBarricade(-6.6,-7.9,.25),this.addBarricade(-.95,-6.3,-.18),this.addBarricade(6.4,-7.9,-.3),this.addTireStack(-3.95,9.9,4,1),this.addTireStack(-6.1,4.25,4,2),this.addTireStack(11.15,9.95,4,3),this.addTireStack(12.05,9.55,3,4),this.addTireStack(-11.8,-.5,4,5),this.addTireStack(11.6,2.42,4,6),this.addTireStack(2.45,-10.4,3,7),this.addTireStack(-12.1,-10.15,4,8),this.addTireStack(11.55,-10.1,4,9),this.addDrum(3.95,7.15,"blue",.3),this.addDrum(-12.3,4.1,"red",.8),this.addDrum(-4.3,-10.32,"blue",.1),this.addDrum(12.1,1.35,"red",.5)}buildOverhead(){const t=this.mats,e=new He(26.2,.075,.075),n=new He(.055,.38,.055),i=new He(2.12,.045,.045),s=Math.atan2(.35,2);for(const f of[-8.4,-2.2,4.6,8.9]){const m=new q(e,t.steel);m.position.set(0,3.05,f),this.group.add(m);const x=new q(e,t.steel);x.position.set(0,3.47,f),this.group.add(x);for(let g=0;g<=13;g++){const p=new q(n,t.steel);p.position.set(-13+g*2,3.26,f),this.group.add(p)}for(let g=0;g<13;g++){const p=new q(i,t.steel);p.position.set(-13+g*2+1,3.26,f),p.rotation.z=g%2===0?s:-s,this.group.add(p)}}for(const f of[-10.5,-5.2,0,5.2,10.5])this.decoBox(this.group,.085,.085,21.9,f,3.505,0,t.darkSteel);this.decoBox(this.group,.64,.36,21.4,10.95,3.18,.35,t.galvanized);for(let f=-9.6;f<=10.41;f+=2.5)this.decoBox(this.group,.68,.4,.055,10.95,3.18,f,t.darkSteel);for(const f of[-9,-4.2,.5,5.4,9.8])for(const m of[-1,1])this.decoBox(this.group,.025,.2,.05,10.95+m*.335,3.44,f,t.darkSteel);const a=new q(new fe(.19,.19,21.6,16),t.galvanized);a.rotation.x=Math.PI/2,a.position.set(-11.55,3.28,0),this.group.add(a);for(const f of[-8,-3,2.2,7])this.decoBox(this.group,.48,.04,.08,-11.55,3.53,f,t.darkSteel);const r=Nn("red",1,1,8),c=new At({map:r.map,normalMap:r.normalMap,roughnessMap:r.roughnessMap,roughness:1,metalness:.45,envMap:this.env,envMapIntensity:.4}),l=new q(new fe(.07,.07,25.6,12),c);l.rotation.z=Math.PI/2,l.position.set(0,3.2,9.4),this.group.add(l);for(const f of[-10.5,-5.2,0,5.2,10.5])this.decoBox(this.group,.05,.26,.2,f,3.4,9.4,t.darkSteel);const h=Nn("green",1,1,8),d=new At({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,metalness:.4,envMap:this.env,envMapIntensity:.35}),u=new q(new fe(.055,.055,21.7,12),d);u.rotation.x=Math.PI/2,u.position.set(-12.55,3.3,0),this.group.add(u),this.decoBox(this.group,25.7,.06,1,0,2.56,-10.42,t.catwalk,.7);for(let f=-12.4;f<=12.41;f+=2.48)this.decoBox(this.group,.05,.86,.05,f,3.02,-9.95,t.darkSteel),this.decoBox(this.group,.05,.05,.92,f,2.505,-10.46,t.darkSteel),this.strut(this.group,new S(f,2.18,-10.92),new S(f,2.52,-10.3),.06,.055,t.darkSteel);this.decoBox(this.group,25.8,.05,.05,0,3.44,-9.95,t.steel),this.decoBox(this.group,25.8,.04,.04,0,3.05,-9.95,t.steel),this.decoBox(this.group,25.7,.13,.03,0,2.54,-9.92,t.darkSteel);for(const f of[12.48,12.8])this.decoBox(this.group,.05,2.56,.05,f,1.33,-9.85,t.darkSteel);for(let f=.32;f<=2.5;f+=.3){const m=new q(new fe(.018,.018,.32,8),t.steel);m.rotation.z=Math.PI/2,m.position.set(12.64,f,-9.85),this.group.add(m)}}addLamp(t,e,n,i,s,a,r=0){const c=this.mats,l=new zt;l.position.set(t,ue,e),this.group.add(l);const h=new q(new fe(.018,.018,.5,8),c.darkSteel);h.position.y=-.25,l.add(h);const d=new q(new fe(.085,.11,.05,14),c.darkSteel);d.position.y=-.025,l.add(d);const u=new q(new fe(.085,.315,.25,22,1,!0),c.lampShade);u.position.y=-.62,l.add(u);const f=new q(new fe(.062,.085,.075,16),c.lampShade);f.position.y=-.49,l.add(f);const m=new q(new hn(.315,.011,6,26),c.darkSteel);m.rotation.x=Math.PI/2,m.position.y=-.745,l.add(m);const x=new At({color:2368030,emissive:new gt(n),emissiveIntensity:3.2,roughness:.35,metalness:0}),g=new q(new vc(.07,16,12),x);g.position.y=-.71,l.add(g);for(let R=0;R<6;R++){const C=R/6*Math.PI*2;this.strut(l,new S(Math.cos(C)*.2,-.75,Math.sin(C)*.2),new S(Math.cos(C)*.075,-.875,Math.sin(C)*.075),.009,.009,c.darkSteel)}const p=new q(this.cageRingGeometry,c.darkSteel);p.rotation.x=Math.PI/2,p.position.y=-.79,l.add(p);const v=new q(new hn(.08,.007,5,18),c.darkSteel);v.rotation.x=Math.PI/2,v.position.y=-.875,l.add(v);const y=new Hi({map:this.glowTex,color:n,transparent:!0,opacity:.3,depthWrite:!1,blending:nn}),M=new ws(y);M.scale.set(1.5,1.5,1),M.position.y=-.72,l.add(M);const T=new Ge(new S(t-.55,.2,e-.55),new S(t+.55,ue,e+.55)),E=this.zoneMaskForBounds(T);this.trackZoneObject(l,E),this.lamps.push({root:l,bulb:g,bulbMat:x,glowMat:y,glow:M,color:new gt(n),base:i,mode:s,seed:a,sway:r,phase:a*3.1,f:1,zoneMask:E})}buildLamps(){this.addLamp(.25,6.2,16767404,11.5,0,1.1),this.addLamp(-8.6,7.5,16765600,10.5,2,2.3,.012),this.addLamp(8.7,7.3,15002868,10.5,1,3.7),this.addLamp(-8.2,.4,16767406,9,0,4.4,.01),this.addLamp(8.2,.3,15265782,10,2,5.9),this.addLamp(-8,-7.3,16764828,9.5,1,6.2,.008),this.addLamp(.9,-7,14542834,8.5,0,7.6),this.addLamp(8.5,-7.2,16766630,10.5,2,8.8)}addExitDoor(t,e,n){const i=this.mats,s=new zt;s.position.set(t,0,e),s.rotation.y=n===1?0:Math.PI,this.group.add(s);for(const h of[-1,1]){this.decoBox(s,.12,2.34,.15,h*1.14,1.17,.065,i.darkSteel,.6),this.solidBox(s,"metal",1.04,2.2,.07,h*.525,1.1,.075,i.doorPaint,1,{cast:!1}),this.decoBox(s,.96,.24,.012,h*.525,.2,.117,i.steel,.5),this.decoBox(s,.96,.035,.012,h*.525,1.98,.117,i.steel,.5);const d=new q(new fe(.026,.026,.86,10),i.steel);d.rotation.z=Math.PI/2,d.position.set(h*.525,1.07,.19),s.add(d);for(const m of[-.34,.34])this.decoBox(s,.045,.085,.1,h*.525+m,1.07,.145,i.darkSteel,.4);const u=new At({color:791574,roughness:.16,metalness:.35,emissive:1454116,emissiveIntensity:.55,envMap:this.env,envMapIntensity:.7}),f=new q(new we(.2,.52),u);f.position.set(h*.525,1.62,.114),s.add(f)}this.decoBox(s,2.36,.16,.16,0,2.3,.065,i.darkSteel,.6),this.decoBox(s,.024,2.2,.014,0,1.1,.113,i.darkSteel,.4);const a=new Oe({map:this.exitTexture,color:new gt(2,2,2),toneMapped:!1}),r=new q(new we(1.15,.36),a);r.position.set(0,2.72,.03),s.add(r);const c=new ws(new Hi({map:this.glowTex,color:4063110,transparent:!0,opacity:.22,depthWrite:!1,blending:nn}));c.scale.set(1.9,.95,1),c.position.set(0,2.72,.05),s.add(c);const l=new Ge(new S(t-1.3,0,e-.35),new S(t+1.3,2.9,e+.35));this.trackZoneObject(s,this.zoneMaskForBounds(l))}buildExitDoors(){this.addExitDoor(0,11,-1),this.addExitDoor(.9,-11,1)}addSignPlane(t,e,n,i,s,a,r){const c=new At({map:t,roughness:.78,metalness:.18,emissive:new gt(16777215),emissiveMap:t,emissiveIntensity:.1,envMap:this.env,envMapIntensity:.2}),l=new q(new we(e,n),c);l.position.set(i,s,a),l.rotation.y=r,this.group.add(l);const h=Math.max(e,n)*.55,d=new Ge(new S(i-h,s-n/2,a-h),new S(i+h,s+n/2,a+h));this.trackZoneObject(l,this.zoneMaskForBounds(d))}buildSignage(){this.addSignPlane(ze("KILLHOUSE // 03","LIVE FIRE RANGE  ·  BAY 01","#d8b258"),2.3,.72,0,3.02,3.526,0),this.addSignPlane(ze("RESTRICTED","AUTHORIZED PERSONNEL ONLY","#d65a3a"),1.5,.5,4.476,1.95,8.9,-Math.PI/2),this.addSignPlane(ze("DEEP RANGE","BAYS 06  ·  07  ·  08","#d8b258"),2,.64,2,3,-3.276,0)}buildDeepRange(){this.buildDeepMarks(),this.buildDeepCladding(),this.buildDeepProps(),this.buildDeepOverhead(),this.buildDeepLamps(),this.buildDeepSigns()}buildDeepMarks(){this.addRubberMat(0,-12.55,21,1.5),this.addRubberMat(-4,-14.9,2.4,2.6),this.addRubberMat(4,-14.9,2.4,2.6);for(const t of[-7.9,-2.65,2.65,7.9])this.decoBox(this.group,.07,.005,6.6,t,.0025,-15.8,this.mats.laneLine,1);for(const t of[-17.6,-21.4,-25.2])this.decoBox(this.group,15.9,.005,.05,0,.0025,t,this.mats.laneLine,1);this.addFloorLabel("BAY 09",-9.3,-13.5,1.5,.03),this.addFloorLabel("BAY 10",.4,-13.5,1.5,-.02),this.addFloorLabel("BAY 11",9.4,-13.5,1.5,.02),this.addFloorLabel("DEEP RANGE",0,-16.55,3,0),this.addFloorLabel("10 M",-11.2,-17.9,1.2,0),this.addFloorLabel("20 M",11.2,-21.7,1.2,0),this.addFloorLabel("25 M",0,-25.1,1.5,0)}buildDeepCladding(){const t=this.mats;this.addCladding("z",Tn,1,0,33.2,.16,3.3);const e=this.decoBox(this.group,33.2,.065,1.7,0,.45,-26,t.darkSteel,2.2,!0);e.rotation.x=.55,this.physics.addBox(-16.6,16.6,0,.9,-26.85,-25.2),this.decoBox(this.group,33.2,.14,.03,0,3.41,Tn+.185,t.hazard,.6)}addFiringBench(t,e,n){const i=this.mats,s=new zt;s.position.set(t,0,e),this.group.add(s);const a=.98;this.solidBox(s,"plywood",n,.05,.62,0,a-.025,0,i.plywoodPainted,1.2,{cast:!0}),this.decoBox(s,n+.04,.06,.03,0,a-.03,.32,i.woodDark,.6,!0),this.decoBox(s,n+.04,.06,.03,0,a-.03,-.32,i.woodDark,.6,!0);for(const r of[-1,1]){for(const c of[-1,1])this.decoBox(s,.055,a-.05,.055,r*(n/2-.1),(a-.05)/2,c*.26,i.darkSteel,.5,!0);this.decoBox(s,.04,.04,.56,r*(n/2-.1),.16,0,i.darkSteel,.5)}this.solidBox(s,"plywood",n-.24,.035,.5,0,.18,0,i.plywood,1.1,{cast:!1}),this.physics.addBox(t-n/2,t+n/2,0,a,e-.33,e+.33)}buildDeepProps(){const t=this.mats,e=[[-11.3,-13.5],[11.3,-13.5],[-11.3,-24.4],[11.3,-24.4],[-15.9,-19],[15.9,-19]];for(const[n,i]of e)this.addColumn(n,i);this.addFiringBench(-3.9,-13.25,2.8),this.addFiringBench(4.1,-13.25,2.6),this.addAmmoCan(this.group,-4.55,1.005,-13.2,.12),this.addAmmoCan(this.group,-4.2,1.005,-13.08,-.22),this.addAmmoCan(this.group,-4.4,1.219,-13.2,.05),this.addAmmoCan(this.group,4.55,1.005,-13.18,.18),this.addAmmoCan(this.group,3.7,1.005,-13.3,-.1),this.decoBox(this.group,.5,.045,.36,3.14,1.028,-13.3,t.woodDark,.5,!0),this.addAmmoCan(this.group,-4.95,0,-13.64,.3),this.addAmmoCan(this.group,-4.6,0,-13.66,-.15),this.addAmmoCan(this.group,4.92,0,-13.68,.2),this.addBarricade(-2.75,-15,Math.PI/2,2.5,1.02),this.addBarricade(2.75,-15,Math.PI/2,2.5,1.02),this.addBarricade(-8.2,-19.8,.12,2),this.addBarricade(8.4,-19.2,-.1,2),this.addCrate(13.5,-14,1,.85,.9,.16,0,!1),this.addCrate(13.42,-14.06,.72,.52,.66,-.2,.85,!0),this.addCrate(-13.6,-16.1,.95,.8,.85,-.1,0,!0),this.addDrum(-13.2,-12.5,"red",.4),this.addDrum(13.1,-23.3,"blue",.7),this.addDrum(-13.3,-21.6,"blue",.15),this.addTireStack(13.6,-12.6,3,21),this.addTireStack(-13.5,-24.5,4,22),this.addTireStack(12.5,-24.7,3,23)}buildDeepOverhead(){const t=this.mats,e=new He(Di*2-.4,.075,.075),n=new He(.055,.38,.055),i=new He(2.12,.045,.045),s=Math.atan2(.35,2);for(const h of[-14.8,-19.6,-24.4]){const d=new q(e,t.steel);d.position.set(0,3.05,h),this.group.add(d);const u=new q(e,t.steel);u.position.set(0,3.47,h),this.group.add(u);for(let f=0;f<=17;f++){const m=new q(n,t.steel);m.position.set(-16+f*2,3.26,h),this.group.add(m)}for(let f=0;f<17;f++){const m=new q(i,t.steel);m.position.set(-16+f*2+1,3.26,h),m.rotation.z=f%2===0?s:-s,this.group.add(m)}}for(const h of[-15.2,-10.4,-5.2,0,5.2,10.4,15.2])this.decoBox(this.group,.085,.085,15.6,h,3.505,-19,t.darkSteel);this.decoBox(this.group,.64,.36,14.6,14.4,3.18,-19,t.galvanized);for(let h=-25.8;h<=-12.21;h+=2.4)this.decoBox(this.group,.68,.4,.055,14.4,3.18,h,t.darkSteel);for(const h of[-24.6,-19.6,-14.6])for(const d of[-1,1])this.decoBox(this.group,.025,.2,.05,14.4+d*.335,3.44,h,t.darkSteel);const a=new q(new fe(.19,.19,15.4,16),t.galvanized);a.rotation.x=Math.PI/2,a.position.set(-15.3,3.28,-19),this.group.add(a);for(const h of[-24,-19,-14])this.decoBox(this.group,.48,.04,.08,-15.3,3.53,h,t.darkSteel);const r=Nn("red",1,1,8),c=new At({map:r.map,normalMap:r.normalMap,roughnessMap:r.roughnessMap,roughness:1,metalness:.45,envMap:this.env,envMapIntensity:.4}),l=new q(new fe(.07,.07,Di*2-.6,12),c);l.rotation.z=Math.PI/2,l.position.set(0,3.22,-26.55),this.group.add(l);for(const h of[-13.5,-6.8,0,6.8,13.5])this.decoBox(this.group,.05,.3,.2,h,3.4,-26.55,t.darkSteel);for(const h of[-12.9,-17.2]){const d=new q(new fe(.022,.022,Di*2-1.2,8),t.darkSteel);d.rotation.z=Math.PI/2,d.position.set(0,3.42,h),this.group.add(d)}}buildDeepLamps(){this.addLamp(-9.4,-16.6,16769211,11,0,9.1),this.addLamp(0,-15.2,15134197,10,1,10.3),this.addLamp(9.3,-17.2,16767408,11,2,11.4),this.addLamp(0,-22.6,16766632,12,0,12.6)}buildDeepSigns(){this.addSignPlane(ze("DEEP RANGE","25 METRE STEEL LANE  ·  LIVE FIRE","#d8b258"),2.6,.72,8.75,3.04,-11.12,Math.PI),this.addSignPlane(ze("BAY 09","DEEP RANGE ACCESS","#d8b258"),1.6,.5,-9.1,3,-11.12,Math.PI),this.addSignPlane(ze("BAY 10","10 M  ·  20 M  ·  25 M","#d8b258"),1.6,.5,-16.95,2.1,-15.6,Math.PI/2),this.addSignPlane(ze("DANGER","MUZZLE DOWNRANGE AT ALL TIMES","#d65a3a"),1.7,.5,16.95,2.1,-16.4,-Math.PI/2),this.addSignPlane(ze("DEEP RANGE","THROUGH THE NORTH DOORS","#d8b258"),1.6,.46,2.9,2.36,-10.875,0),this.addExitDoor(-15.35,-11.115,-1)}ammoStencilMat=null;getAmmoStencil(){return this.ammoStencilMat||(this.ammoStencilMat=new At({map:z_(),transparent:!0,roughness:.86,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.ammoStencilMat}addAmmoCrate(t,e,n,i=!0){const s=this.mats,a=new zt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);const r=.94,c=.56,l=.08,h=.42;for(const m of[-1,1])this.decoBox(a,.1,l,c-.06,m*(r/2-.16),l/2,0,s.woodDark,.5);this.solidBox(a,"plywood",r,h,c,0,l+h/2,0,s.ammoCrate,1.1,{cast:!0}),this.decoBox(a,r+.04,.05,c+.04,0,l+h+.025,0,s.ammoCrate,1.1,!0);for(const m of[-1,1])this.decoBox(a,r+.05,.035,.04,0,l+h+.066,m*(c/2-.08),s.woodDark,.6,!0);for(const m of[-1,1]){for(const x of[-1,1])this.decoBox(a,.07,h+.03,.012,m*(r/2-.035),l+h/2,x*(c/2+.007),s.darkSteel,.4);this.decoBox(a,.075,.085,.02,m*.26,l+h-.012,c/2+.012,s.steel,.4),this.decoBox(a,.03,.09,.2,m*(r/2+.016),l+h*.62,0,s.woodDark,.4)}const d=this.getAmmoStencil(),u=new q(new we(.76,.285),d);u.position.set(0,l+h/2+.005,c/2+.013),a.add(u);const f=new q(new we(.76,.285),d);f.rotation.x=-Math.PI/2,f.position.set(0,l+h+.053,.01),a.add(f),this.decoBox(a,.075,.05,.02,-r/2+.105,l+h-.085,c/2+.016,s.darkSteel,.4),this.decoBox(a,.036,.022,.014,-r/2+.105,l+h-.085,c/2+.03,s.ammoLed,.4),this.addRotatedCollider(t,e,r+.06,c+.06,n,0,l+h+.08),i&&this.ammoCrates.push({x:t,z:e})}addAmmoCan(t,e,n,i,s){const a=this.mats,r=new zt;r.position.set(e,n,i),r.rotation.y=s,t.add(r),this.decoBox(r,.3,.17,.15,0,.085,0,a.oliveMetal,.4),this.decoBox(r,.31,.028,.16,0,.184,0,a.oliveMetal,.4),this.decoBox(r,.13,.022,.035,0,.208,0,a.darkSteel,.4),this.decoBox(r,.045,.06,.018,.07,.175,.083,a.steel,.4)}addShelving(t,e,n,i,s){const a=this.mats,r=new zt;r.position.set(t,0,e),r.rotation.y=n,this.group.add(r);const c=.52,l=2.05;for(const d of[-1,1]){for(const u of[-1,1])this.decoBox(r,.055,l,.055,d*(i/2-.03),l/2,u*(c/2-.03),a.darkSteel,.5);this.decoBox(r,.03,.04,c,d*(i/2-.03),.35,0,a.darkSteel,.5)}const h=[.2,.76,1.32,1.86];for(let d=0;d<h.length;d++){const u=h[d];this.decoBox(r,i-.06,.035,c-.04,0,u,0,a.galvanized,.8);const f=Math.max(2,Math.floor((i-.2)/.44));for(let m=0;m<f;m++){const x=this.hash(s+d*7,m*3.1),g=-i/2+.28+m*(i-.56)/Math.max(1,f-1);if(x<.55)this.addAmmoCan(r,g,u+.018,.02,(this.hash(s,m)-.5)*.4),x<.22&&this.addAmmoCan(r,g+.02,u+.232,0,(this.hash(s+2,m)-.5)*.35);else if(x<.86){const p=.32+this.hash(s+4,m)*.1,v=.2+this.hash(s+5,m)*.12;this.decoBox(r,p,v,.3,g,u+.018+v/2,.01,a.plywood,.7)}}}this.addRotatedCollider(t,e,i,c+.04,n,0,l)}addLockerBank(t,e,n,i){const s=this.mats,a=new zt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);const r=.45,c=r*i,l=.48,h=1.92;this.decoBox(a,c+.02,.08,l,0,.04,0,s.darkSteel,.5),this.solidBox(a,"metal",c,h-.08,l,0,.08+(h-.08)/2,0,s.doorPaint,1,{cast:!0});for(let d=0;d<=i;d++)this.decoBox(a,.014,h-.16,.014,-c/2+d*r,.08+(h-.08)/2,l/2+.007,s.darkSteel,.4);for(let d=0;d<i;d++){const u=-c/2+r*(d+.5);for(let f=0;f<3;f++)this.decoBox(a,.24,.014,.01,u,1.52+f*.045,l/2+.006,s.darkSteel,.4);this.decoBox(a,.03,.13,.03,u+r*.3,1.02,l/2+.016,s.steel,.4),this.decoBox(a,.06,.045,.01,u,1.71,l/2+.006,s.hazard,.3)}this.decoBox(a,c+.04,.03,l+.04,0,h+.015,0,s.darkSteel,.5),this.addRotatedCollider(t,e,c+.02,l+.02,n,0,h)}addPallet(t,e,n,i){const s=this.mats,a=new zt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);for(const c of[-.42,0,.42])this.decoBox(a,1.06,.05,.09,0,.025,c,s.woodDark,.5);for(let c=0;c<6;c++)this.decoBox(a,.11,.03,1.06,-.46+c*.184,.065,0,s.plywood,.8);let r=.08;if(i==="ammo"){for(let c=0;c<3;c++)for(let l=0;l<3;l++){const h=-.36+c*.36,d=-.3+l*.3;this.addAmmoCan(a,h,.08,d,(c+l)%2===0?.05:-.08),(c+l)%2===0&&this.addAmmoCan(a,h,.08+.214,d,.03)}r=.08+.43}else i==="crates"&&(this.addCrate(t-.27,e-.27,.5,.4,.48,n+.04,.08,!0),this.addCrate(t+.27,e-.27,.5,.4,.48,n-.05,.08,!1),this.addCrate(t-.27,e+.27,.5,.4,.48,n+.07,.08,!1),this.addCrate(t+.27,e+.27,.5,.4,.48,n-.03,.08,!0),this.addCrate(t-.02,e+.02,.5*.92,.4*.9,.48*.92,n+.18,.08+.4,!0),r=.08+.4*1.9);this.addRotatedCollider(t,e,1.08,1.08,n,0,r)}addWorkbench(t,e,n,i){const s=this.mats,a=new zt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);const r=.92;this.solidBox(a,"plywood",i,.06,.72,0,r-.03,0,s.plywood,1.2,{cast:!0}),this.decoBox(a,i+.04,.05,.76,0,r-.055,0,s.darkSteel,.6,!0);for(const l of[-1,1])for(const h of[-1,1])this.decoBox(a,.06,r-.06,.06,l*(i/2-.12),(r-.06)/2,h*.3,s.darkSteel,.5,!0);this.decoBox(a,i-.3,.04,.06,0,.2,.29,s.darkSteel,.5),this.solidBox(a,"plywood",i-.28,.035,.6,0,.24,0,s.plywoodPainted,1.1,{cast:!1});const c=Math.max(2,Math.floor(i/.8));for(let l=0;l<c;l++){const h=-i/2+.45+l*.72;if(h>i/2-.3)break;this.decoBox(a,.44,.2,.44,h,.36,.02,s.plywoodPainted,.8)}this.decoBox(a,.16,.12,.22,i/2-.36,r+.06,.06,s.steel,.4,!0),this.decoBox(a,.1,.05,.1,i/2-.36,r+.055,.22,s.darkSteel,.4),this.addAmmoCan(a,-i/2+.42,r,.02,.12),this.addAmmoCan(a,-i/2+.76,r,-.05,-.1),this.addAmmoCan(a,-i/2+.58,r+.214,.02,.04),this.decoBox(a,i-.12,.78,.025,0,r+.44,-.34,s.plywoodPainted,.9),this.decoBox(a,i-.02,.05,.04,0,r+.86,-.34,s.woodDark,.5),this.addRotatedCollider(t,e,i,.82,n,0,r+.1)}addToolChest(t,e,n){const i=this.mats,s=new zt;s.position.set(t,0,e),s.rotation.y=n,this.group.add(s),this.solidBox(s,"metal",.62,.86,.46,0,.14+.43,0,i.drumRed,.9,{cast:!0});for(let a=0;a<4;a++)this.decoBox(s,.56,.16,.02,0,.26+a*.2,.235,i.drumRed,.7),this.decoBox(s,.3,.022,.03,0,.32+a*.2,.25,i.steel,.4);for(const a of[-1,1])for(const r of[-1,1]){const c=new q(new fe(.05,.05,.04,10),i.darkSteel);c.rotation.z=Math.PI/2,c.position.set(a*.24,.05,r*.16),s.add(c)}this.decoBox(s,.66,.03,.5,0,.14+.86+.015,0,i.darkSteel,.6),this.addAmmoCan(s,-.12,.14+.86+.03,.02,.08),this.addRotatedCollider(t,e,.66,.5,n,0,1.05)}addExtinguisher(t,e,n,i){const s=this.mats,a=new zt;a.position.set(t,e,n),a.rotation.y=i,this.group.add(a),this.decoBox(a,.16,.36,.03,0,-.06,.015,s.darkSteel,.4);const r=new q(new fe(.065,.065,.34,12),s.drumRed);r.position.set(0,-.05,.095),a.add(r),this.decoBox(a,.05,.09,.05,0,.16,.095,s.darkSteel,.4),this.decoBox(a,.13,.025,.03,.02,.2,.095,s.darkSteel,.4);const c=new q(new fe(.012,.012,.3,6),s.woodDark);c.position.set(.085,-.02,.1),c.rotation.z=.18,a.add(c)}buildWingSigns(){this.addSignPlane(ze("AMMO STORAGE","RESERVE AMMUNITION","#d8b258"),1.5,.44,-16.86,3,-14.8,Math.PI/2),this.addSignPlane(ze("GEAR STORE","PPE  ·  RANGE KITS","#9fb1bb"),1.5,.44,-16.86,3,-23.1,Math.PI/2),this.addSignPlane(ze("ARMORY","WEAPONS  ·  SERVICE","#d8b258"),1.5,.44,16.86,3,-14.6,-Math.PI/2),this.addSignPlane(ze("TARGET STORE","STEEL  ·  STANDS","#9fb1bb"),1.5,.44,16.86,3,-23.2,-Math.PI/2),this.addSignPlane(ze("AMMO STORAGE","NO OPEN FLAME  ·  LIVE ORDNANCE","#d8b258",!0),2,.6,-28.93,2.72,-14.7,Math.PI/2),this.addSignPlane(ze("GEAR STORE","PPE  ·  LOAD-BEARING  ·  RANGE KIT","#9fb1bb"),2,.6,-21.3,2.74,-26.93,0),this.addSignPlane(ze("ARMORY","WEAPON ISSUE  ·  CLEANING STATION","#d8b258"),2,.6,28.93,2.74,-16.9,-Math.PI/2),this.addSignPlane(ze("TARGET STORE","STEEL PLATES  ·  STANDS  ·  STORES","#9fb1bb"),2,.6,28.93,2.74,-25.6,-Math.PI/2)}buildWingOverhead(){const t=this.mats;for(const e of[-1,1]){const n=e*23;for(const a of[-13.4,-16.1,-20.6,-23.4,-26])this.decoBox(this.group,11.4,.14,.075,n,3.3,a,t.darkSteel);const i=new q(new fe(.04,.04,15.4,10),t.drumRed);i.rotation.x=Math.PI/2,i.position.set(e*24.6,3.36,-19),this.group.add(i);const s=new q(new fe(.02,.02,15.4,8),t.darkSteel);s.rotation.x=Math.PI/2,s.position.set(e*20.6,3.4,-19),this.group.add(s)}}buildWingLamps(){this.addLamp(-22.6,-14.8,16769211,10,0,15.1),this.addLamp(-22.8,-23.6,15002610,9.5,1,16.3),this.addLamp(22.5,-14.6,16767408,9.5,2,17.4),this.addLamp(22.7,-23.4,15134197,10,0,18.6)}buildWings(){const t=this.mats;this.buildWingOverhead(),this.buildWingLamps(),this.buildWingSigns(),this.addShelving(-28.65,-13,Math.PI/2,2.5,11),this.addShelving(-28.65,-16.4,Math.PI/2,2.5,12),this.addShelving(-21.4,-11.42,0,2.8,13),this.addPallet(-25.3,-15.6,.08,"ammo"),this.addPallet(-24.9,-12.55,-.1,"crates"),this.addAmmoCrate(-19.3,-17.7,.12,!0),this.addDrum(-27.5,-18.25,"blue",.4),this.addExtinguisher(-17.125,1.15,-16.7,-Math.PI/2),this.addFloorLabel("AMMO",-21.6,-14.25,1.7,.04),this.addLockerBank(-28.72,-25.3,Math.PI/2,5),this.addLockerBank(-28.72,-21.7,Math.PI/2,4),this.addShelving(-21.3,-26.68,0,2.8,21),this.addPallet(-22,-20.2,.1,"ammo"),this.addWorkbench(-27,-19.52,Math.PI,2.4),this.addTireStack(-27.6,-23.35,3,31),this.addAmmoCrate(-19.9,-20.5,-.15,!0),this.addExtinguisher(-17.125,1.15,-21.2,-Math.PI/2),this.addFloorLabel("GEAR",-22.6,-24.6,1.7,-.03),this.addWorkbench(28.62,-13,-Math.PI/2,2.6),this.addToolChest(28.55,-16.6,-Math.PI/2),this.addLockerBank(24.6,-11.52,Math.PI,4),this.addShelving(26.6,-18.55,Math.PI,2.4,31),this.addCrate(19.4,-17.9,.95,.82,.85,.1,0,!0),this.addCrate(19.43,-17.94,.68,.5,.6,-.12,.82,!1),this.addAmmoCrate(19.6,-12.4,.12,!0),this.addDrum(28.4,-15.3,"blue",.3),this.addExtinguisher(17.125,1.15,-16.4,Math.PI/2),this.addFloorLabel("ARMORY",22.7,-15.4,1.9,.02);for(let e=0;e<4;e++){const n=this.decoBox(this.group,1.9,1.45,.035,24.9+e*.065,.72,-26.5-e*.045,t.plywood,1.3,!0);n.rotation.x=-.16}this.physics.addBox(23.85,25.95,0,1.5,-26.95,-25.95),this.addShelving(28.6,-22.6,-Math.PI/2,2.6,41),this.addPallet(26.8,-25.8,.1,"crates"),this.addCrate(20.9,-25.8,1,.82,.88,.08,0,!0),this.addCrate(20.86,-25.84,.7,.5,.62,-.12,.82,!1),this.addTireStack(27.4,-20.2,3,43),this.addAmmoCrate(19.7,-20.4,-.14,!0),this.addExtinguisher(17.125,1.15,-25.5,Math.PI/2),this.addFloorLabel("TARGETS",23.4,-22.4,1.9,-.02),this.addAmmoCrate(-9.8,8.6,.3,!0),this.addAmmoCrate(6.3,5.6,-.35,!0),this.addAmmoCrate(-5.5,.2,.12,!0),this.addAmmoCrate(6.5,-2.65,.2,!0),this.addAmmoCrate(-9.6,-7.4,-.2,!0),this.addAmmoCrate(7.9,-5.15,.3,!0),this.addAmmoCrate(1.9,-13.15,.05,!0),this.addAmmoCrate(12.6,-16.9,-.2,!0),this.addAmmoCrate(-12.7,-18.4,.25,!0),this.addAmmoCrate(-2.9,-23.7,.4,!0)}addStainPlane(t,e,n,i,s,a,r,c,l=0){const h=this.mats,d=t==="oil"?h.stainOil:t==="damp"?h.stainDamp:t==="rust"?h.stainRust:h.puddle,u=new q(new we(s,a),d);u.position.set(e,n,i),u.rotation.set(r,c,l),this.group.add(u)}addBreakerPanel(t,e,n,i,s,a){const r=this.mats,c=new zt;c.position.set(t,e,n),c.rotation.y=i,this.group.add(c),this.decoBox(c,.6,.8,.025,0,0,.012,r.darkSteel,.5),this.decoBox(c,.53,.71,.11,0,0,.07,r.galvanized,.8,!0),this.decoBox(c,.47,.63,.012,0,0,.131,r.galvanized,.8),this.decoBox(c,.018,.6,.02,.248,0,.132,r.darkSteel,.4),this.decoBox(c,.04,.17,.04,.17,-.03,.15,r.steel,.4);for(const m of[-.24,.24])this.decoBox(c,.055,.085,.03,-.252,m,.13,r.darkSteel,.4);for(let m=0;m<5;m++)this.decoBox(c,.035,.05,.02,-.2+m*0,0,0,r.grilleDark,.3);const l=ze(s,a,"#d8b258",!0),h=new At({map:l,roughness:.82,metalness:.12,emissive:new gt(16777215),emissiveMap:l,emissiveIntensity:.06}),d=new q(new we(.36,.12),h);d.position.set(0,.215,.139),c.add(d);const u=ue-e,f=Math.max(.3,u-.39);for(const m of[-.16,.16]){const x=new q(new fe(.02,.02,f,8),r.darkSteel);x.position.set(m,.39+f/2,.035),c.add(x),this.decoBox(c,.075,.028,.06,m,.78,.035,r.darkSteel,.4),this.decoBox(c,.075,.028,.06,m,Math.min(u-.3,1.7),.035,r.darkSteel,.4)}this.decoBox(c,.22,.16,.09,0,Math.min(u-.18,1.92),.045,r.galvanized,.6)}addVentGrille(t,e,n,i,s=.82,a=.46){const r=this.mats,c=new zt;c.position.set(t,e,n),c.rotation.y=i,this.group.add(c),this.decoBox(c,s,a,.02,0,0,.012,r.grilleDark,.5),this.decoBox(c,s+.09,.05,.07,0,a/2+.022,.033,r.darkSteel,.4),this.decoBox(c,s+.09,.05,.07,0,-a/2-.022,.033,r.darkSteel,.4),this.decoBox(c,.05,a+.09,.07,-s/2-.022,0,.033,r.darkSteel,.4),this.decoBox(c,.05,a+.09,.07,s/2+.022,0,.033,r.darkSteel,.4);const l=Math.max(3,Math.round(a/.068));for(let h=0;h<l;h++){const d=-a/2+(h+.5)*a/l,u=this.decoBox(c,s-.03,.012,.05,0,d,.036,r.steel,.4);u.rotation.x=-.62}}addNoticeBoard(t,e,n,i){const s=this.mats,a=new zt;a.position.set(t,e,n),a.rotation.y=i,this.group.add(a),this.decoBox(a,1.26,.94,.03,0,0,.015,s.woodDark,.7,!0),this.decoBox(a,1.14,.82,.022,0,0,.038,s.plywood,1),this.decoBox(a,1.32,.055,.05,0,.48,.032,s.woodDark,.6),this.decoBox(a,1.32,.055,.05,0,-.48,.032,s.woodDark,.6);const r=[[-.37,.16,.035],[-.04,.18,-.045],[.33,.14,.055],[-.3,-.2,-.03],[.07,-.19,.04],[.38,-.22,-.055]];for(let c=0;c<r.length;c++){const[l,h,d]=r[c],u=new q(new we(.21,.297),s.paper);u.position.set(l,h,.052+c*9e-4),u.rotation.z=d,a.add(u),this.decoBox(a,.022,.022,.02,l,h+.132,.062,c%2===0?s.drumRed:s.drumBlue,.2)}}addFloorDrain(t,e){const n=this.mats;this.decoBox(this.group,.52,.012,.52,t,.006,e,n.darkSteel,.5),this.decoBox(this.group,.42,.014,.42,t,.007,e,n.grilleDark,.5);for(let i=-2;i<=2;i++)this.decoBox(this.group,.37,.016,.03,t+i*.072,.011,e,n.steel,.3);this.decoBox(this.group,.45,.02,.032,t,.011,e,n.steel,.3)}addHangingChain(t,e,n,i,s){const a=this.mats,r=new zt;r.position.set(t,n,e),this.group.add(r);for(let l=0;l<i;l++){const h=new q(this.chainLinkGeometry,a.darkSteel);h.position.set(0,-.03-l*.047,0),h.rotation.set(.03*Math.sin(l+s),l%2===0?0:Math.PI/2,0),r.add(h)}const c=new q(new hn(.06,.012,6,14,Math.PI*1.45),a.darkSteel);c.position.set(0,-.05-i*.047,0),c.rotation.set(Math.PI/2,.3+s,.5),r.add(c)}addCableRun(t,e,n,i=6){let s=t.clone();for(let a=1;a<=i;a++){const r=a/i,c=new S().lerpVectors(t,e,r);c.y-=n*4*r*(1-r),this.strut(this.group,s,c,.016,.016,this.mats.grilleDark),s=c}}buildRealismDetails(){const t=this.mats;this.addStainPlane("oil",3.85,.004,7,1.35,1.3,-Math.PI/2,0,.4),this.addStainPlane("oil",-12.1,.004,3.95,1.15,1.05,-Math.PI/2,0,1.1),this.addStainPlane("oil",11.75,.004,1.05,1.25,1.15,-Math.PI/2,0,.2),this.addStainPlane("oil",13.25,.004,-14.45,1.5,1.3,-Math.PI/2,0,.6),this.addStainPlane("oil",-13.05,.004,-21.85,1.55,1.4,-Math.PI/2,0,1.6),this.addStainPlane("oil",12.9,.004,-22.95,1.35,1.2,-Math.PI/2,0,2.1),this.addStainPlane("oil",27.85,.004,-16.75,1.15,1.05,-Math.PI/2,0,.5),this.addStainPlane("puddle",-10.9,.0045,-14.75,2.4,1.7,-Math.PI/2,0,.5),this.addStainPlane("puddle",7.9,.0045,-23.3,2.8,1.9,-Math.PI/2,0,-.4),this.addStainPlane("puddle",-11.15,.0045,-8.65,1.85,1.3,-Math.PI/2,0,.9),this.addStainPlane("puddle",10.05,.0045,9.55,1.9,1.3,-Math.PI/2,0,1.3),this.addStainPlane("puddle",-25.8,.0045,-24,1.8,1.4,-Math.PI/2,0,.2),this.addStainPlane("damp",-12.992,1.35,-5.6,2.2,1.7,0,Math.PI/2,.1),this.addStainPlane("damp",12.992,1.4,1.8,1.85,1.5,0,-Math.PI/2,.3),this.addStainPlane("damp",-7.4,1.3,10.992,2.4,1.8,0,Math.PI,.05),this.addStainPlane("damp",5.9,1.2,3.516,1.8,1.5,0,0,0),this.addStainPlane("damp",-.9,1.3,-3.516,2,1.6,0,Math.PI,0),this.addStainPlane("damp",-10.6,1.4,-10.884,2,1.6,0,0,0),this.addStainPlane("damp",-16.884,1.4,-18,2.1,1.7,0,Math.PI/2,.15),this.addStainPlane("damp",16.884,1.45,-18.7,2.2,1.7,0,-Math.PI/2,.1),this.addStainPlane("damp",-11.4,1.3,-11.116,1.7,1.5,0,Math.PI,.05),this.addStainPlane("damp",-19.3,1.4,-11.116,1.8,1.5,0,Math.PI,0),this.addStainPlane("damp",26.5,1.4,-11.116,1.9,1.55,0,Math.PI,-.05),this.addStainPlane("rust",-12.992,2.45,-4.2,.55,1.2,0,Math.PI/2,0),this.addStainPlane("rust",12.992,2.5,-5,.6,1.2,0,-Math.PI/2,0),this.addStainPlane("rust",-16.884,2.42,-21.5,.6,1.3,0,Math.PI/2,0),this.addStainPlane("rust",16.884,2.45,-13.3,.55,1.2,0,-Math.PI/2,0),this.addStainPlane("rust",-24,2.55,-26.992,.5,1.1,0,0,0),this.addStainPlane("rust",28.992,2.55,-15.4,.5,1.2,0,-Math.PI/2,0),this.addStainPlane("rust",-11.2,2.5,3.526,.5,1.15,0,0,0),this.addStainPlane("rust",7,2.5,-10.884,.55,1.2,0,0,0),this.addBreakerPanel(-5.8,1.48,-3.516,Math.PI,"DANGER","400V DISTRIBUTION"),this.addBreakerPanel(-16.884,1.48,-20.85,Math.PI/2,"MAIN SWITCH","ISOLATE BEFORE SERVICE"),this.addBreakerPanel(-26.6,1.48,-26.992,0,"DANGER","LIVE CIRCUIT"),this.addBreakerPanel(28.992,1.48,-17.7,-Math.PI/2,"SUB PANEL","LIGHTING · SOCKETS"),this.addVentGrille(-16.884,2.78,-13.1,Math.PI/2,.82,.44),this.addVentGrille(6.2,2.82,3.516,0,.74,.4),this.addVentGrille(-26,2.74,-26.992,0,.8,.42),this.addVentGrille(16.884,2.74,-21,-Math.PI/2,.82,.44),this.addVentGrille(23.9,2.74,-11.116,Math.PI,.8,.42),this.addNoticeBoard(-6.4,1.72,3.546,0),this.addNoticeBoard(-13.05,1.72,-11.146,Math.PI),this.addFloorDrain(-4.2,-17.6),this.addFloorDrain(7.6,-20.6),this.addFloorDrain(-22.6,-14.4),this.addFloorDrain(4.1,-6.2),this.addExtinguisher(-11.8,1.15,-11.135,Math.PI),this.addExtinguisher(28.985,1.15,-12.6,-Math.PI/2),this.addExtinguisher(-9.4,1.15,10.985,Math.PI),this.addHangingChain(-5.6,-14.8,3.05,11,1.3),this.addHangingChain(8.2,-19.6,3.05,15,2.1),this.addHangingChain(-11.4,-24.4,3.05,9,3.7),this.addHangingChain(3.4,-8.4,3.05,8,4.2),this.addHangingChain(-7.1,4.6,3.05,10,5.4),this.addCableRun(new S(10.5,3.02,-14.8),new S(16.8,2.66,-17.4),.34,6),this.addCableRun(new S(2.4,3.02,-8.4),new S(4.2,2.92,-10.84),.28,5),this.addCableRun(new S(20.1,3.02,-19),new S(22.2,2.72,-11.3),.4,7),this.addCableRun(new S(-20.4,3.02,-19),new S(-22.6,2.7,-26.8),.42,7),this.strut(this.group,new S(15.6,.04,-25.8),new S(16.62,1.65,-25.9),.05,.05,t.galvanized),this.strut(this.group,new S(15.4,.04,-25.55),new S(16.56,1.5,-25.7),.04,.04,t.darkSteel),this.strut(this.group,new S(9,.04,10.62),new S(9.9,1.65,10.68),.045,.045,t.galvanized)}meshWorldBox(t,e){const n=t.geometry;return n.boundingBox||n.computeBoundingBox(),e.copy(n.boundingBox).applyMatrix4(t.matrixWorld)}zoneMaskForBounds(t){let e=0;const n=.12;for(const i of As)t.max.x>=i.minX-n&&t.min.x<=i.maxX+n&&t.max.z>=i.minZ-n&&t.min.z<=i.maxZ+n&&(e|=1<<i.id);return e===0&&(e=Rs((t.min.x+t.max.x)*.5,(t.min.z+t.max.z)*.5)),e}trackZoneObject(t,e){t.userData.zoneMask=e,this.zoneObjects.push({obj:t,mask:e}),this.visibleZoneMask!==ld&&(t.visible=(e&this.visibleZoneMask)!==0)}applyZoneMask(t){for(const e of this.zoneObjects){const n=(e.mask&t)!==0;e.obj.visible!==n&&(e.obj.visible=n)}}updateVisibility(t){t.updateMatrixWorld();const e=t.matrixWorld.elements;this.visCam.setFromMatrixPosition(t.matrixWorld);const n=this.visCam.x,i=this.visCam.z;let s=e[0],a=e[2];const r=Math.hypot(s,a)||1;s/=r,a/=r;let c=-e[8],l=-e[10];const h=Math.hypot(c,l);h<.05?(c=a,l=-s):(c/=h,l/=h);const d=t.projectionMatrix.elements[0],u=Math.atan2(1,Math.max(.2,d))*1.07,f=Array.from({length:As.length},()=>[]),m=[];let x=0;for(const p of As)n>=p.minX-.28&&n<=p.maxX+.28&&i>=p.minZ-.28&&i<=p.maxZ+.28&&(x|=1<<p.id,f[p.id].push({lo:-u,hi:u}),m.push({zone:p.id,lo:-u,hi:u}));if(x===0){const p=Iu(n,i);x=1<<p,f[p].push({lo:-u,hi:u}),m.push({zone:p,lo:-u,hi:u})}const g=(p,v,y)=>{for(const M of p)if(M.lo<=v+1e-4&&M.hi>=y-1e-4)return!0;return!1};for(let p=0;p<m.length;p++){const v=m[p];for(const y of N_){let M;if(y.a===v.zone)M=y.b;else if(y.b===v.zone)M=y.a;else continue;let T,E,R,C;y.along==="x"?(T=y.min,E=y.pos,R=y.max,C=y.pos):(T=y.pos,E=y.min,R=y.pos,C=y.max);let _=(T-n)*c+(E-i)*l,b=(T-n)*s+(E-i)*a,P=(R-n)*c+(C-i)*l,D=(R-n)*s+(C-i)*a;const F=.02;if(_<F&&P<F)continue;if(_<F){const z=(F-_)/(P-_);_=F,b+=(D-b)*z}else if(P<F){const z=(F-P)/(_-P);P=F,D+=(b-D)*z}const O=Math.atan2(b,_),H=Math.atan2(D,P),V=Math.max(Math.min(O,H),v.lo),Z=Math.min(Math.max(O,H),v.hi);Z-V<1e-4||(x|=1<<M,!g(f[M],V,Z)&&(f[M].push({lo:V,hi:Z}),m.push({zone:M,lo:V,hi:Z})))}}return x!==this.visibleZoneMask&&(this.visibleZoneMask=x,this.applyZoneMask(x)),x}get visibleZones(){return this.visibleZoneMask}batchStaticGeometry(){this.group.updateMatrixWorld(!0);const t=new Set;for(const d of this.lamps)t.add(d.root);const e=new qt,n=(d,u)=>{const f=d.geometry;if(!f.getAttribute("position")||!f.getAttribute("normal")||!f.getAttribute("uv"))return null;const m=f.index?f.toNonIndexed():f.clone();for(const x of Object.keys(m.attributes))x!=="position"&&x!=="normal"&&x!=="uv"&&m.deleteAttribute(x);return m.applyMatrix4(u),m};for(const d of this.lamps){const u=new qt().copy(d.root.matrixWorld).invert(),f=new Map;d.root.traverse(m=>{const x=m;if(!x.isMesh||x===d.bulb)return;const g=Array.isArray(x.material)?null:x.material;if(!g||g.isMeshBasicMaterial)return;e.multiplyMatrices(u,x.matrixWorld);const p=n(x,e);if(!p)return;let v=f.get(g.uuid);v||(v={mat:g,geos:[],meshes:[],mask:d.zoneMask},f.set(g.uuid,v)),v.geos.push(p),v.meshes.push(x)});for(const m of f.values()){const x=Mo(m.geos,!1);for(const p of m.geos)p.dispose();if(!x)continue;const g=new q(x,m.mat);g.castShadow=!1,g.receiveShadow=!0,d.root.add(g);for(const p of m.meshes)p.parent?.remove(p)}}this.group.updateMatrixWorld(!0);const i=new qt().copy(this.group.matrixWorld).invert(),s=new Set(this.solids),a=new Map;this.group.traverse(d=>{const u=d;if(!u.isMesh||s.has(u))return;let f=u;for(;f;){if(t.has(f))return;f=f.parent}const m=this.zoneMaskForBounds(this.meshWorldBox(u,this.visWorldBox)),x=Array.isArray(u.material)?null:u.material;if(!x||x.isMeshBasicMaterial){this.trackZoneObject(u,m);return}e.multiplyMatrices(i,u.matrixWorld);const g=n(u,e);if(!g){this.trackZoneObject(u,m);return}const p=`${x.uuid}|${m}`;let v=a.get(p);v||(v={mat:x,geos:[],meshes:[],mask:m},a.set(p,v)),v.geos.push(g),v.meshes.push(u)});for(const d of a.values()){if(d.meshes.length<2){for(const m of d.geos)m.dispose();this.trackZoneObject(d.meshes[0],d.mask);continue}const u=Mo(d.geos,!1);for(const m of d.geos)m.dispose();if(!u){for(const m of d.meshes)this.trackZoneObject(m,d.mask);continue}for(const m of d.meshes)m.parent?.remove(m);const f=new q(u,d.mat);f.castShadow=!1,f.receiveShadow=!0,this.group.add(f),this.trackZoneObject(f,d.mask)}const r=[...this.solids],c=new Map,l=[];for(const d of r){const u=Array.isArray(d.material)?null:d.material;if(!u){l.push(d);continue}const f=d.userData.surface??"concrete",m=this.zoneMaskForBounds(this.meshWorldBox(d,this.visWorldBox)),x=`${u.uuid}|${f}|${d.castShadow?1:0}|${d.receiveShadow?1:0}|${m}`;e.multiplyMatrices(i,d.matrixWorld);const g=n(d,e);if(!g){l.push(d);continue}let p=c.get(x);p||(p={mat:u,surface:f,cast:d.castShadow,receive:d.receiveShadow,geos:[],meshes:[],mask:m},c.set(x,p)),p.geos.push(g),p.meshes.push(d)}const h=[];for(const d of c.values()){const u=Mo(d.geos,!1);for(const m of d.geos)m.dispose();if(!u){for(const m of d.meshes)l.push(m);continue}for(const m of d.meshes)m.parent?.remove(m);const f=new q(u,d.mat);f.castShadow=d.cast,f.receiveShadow=d.receive,f.userData.surface=d.surface,this.group.add(f),this.trackZoneObject(f,d.mask),h.push(f)}this.solids.length=0;for(const d of l)this.solids.push(d),this.trackZoneObject(d,this.zoneMaskForBounds(this.meshWorldBox(d,this.visWorldBox)));for(const d of h)this.solids.push(d)}update(t,e,n){const i=e;n&&this.viewPos.copy(n);for(const s of this.lamps){let a=.94+.06*Math.sin(i*1.7+s.seed*5.1);if(s.mode===1)a=.8+.2*(Math.sin(i*(31+s.seed*9)+s.seed*4)*Math.sin(i*(11.3+s.seed*2)+s.seed)),this.hash(Math.floor(i*9+s.seed*17),3+s.seed)>.9&&(a*=.38);else if(s.mode===2){const c=Math.floor(i*13+s.seed*29),l=this.hash(c,11+s.seed*3),h=this.hash(c*7+3,5+s.seed);l>.68?a=.06+.2*h*(.6+.4*Math.sin(i*55+s.seed)):a=.88+.12*Math.sin(i*23+s.seed*9),l<.07&&(a=1.12)}s.f=a,s.bulbMat.emissiveIntensity=.2+1.9*a,s.glowMat.opacity=.02+.09*a;const r=.95+a*.28;s.glow.scale.set(r,r,1),s.sway>0&&(s.root.rotation.z=Math.sin(i*.55+s.phase)*s.sway,s.root.rotation.x=Math.sin(i*.43+s.phase*1.7)*s.sway*.6)}if(this.poolTimer-=t,this.poolTimer<=0){this.poolTimer=.08;const s=[];for(let c=0;c<this.lamps.length;c++){const l=this.lamps[c];(l.zoneMask&this.visibleZoneMask)!==0&&s.push({i:c,d:Math.hypot(l.root.position.x-this.viewPos.x,l.root.position.z-this.viewPos.z)-(this.poolOwner.includes(c)?1.6:0)})}s.sort((c,l)=>c.d-l.d);const a=s.slice(0,Math.min(this.lampBudget,s.length)).map(c=>c.i),r=new Set;for(let c=0;c<this.lampPool.length;c++){const l=this.poolOwner[c];c<this.lampBudget&&l>=0&&a.includes(l)&&!r.has(l)?r.add(l):this.poolOwner[c]=-1}for(let c=0;c<this.lampBudget;c++){if(this.poolOwner[c]>=0)continue;const l=a.find(h=>!r.has(h));if(l===void 0)break;r.add(l),this.poolOwner[c]=l}}for(let s=0;s<this.lampPool.length;s++){const a=this.lampPool[s],r=s<this.lampBudget?this.poolOwner[s]:-1;if(r<0){a.intensity=0;continue}const c=this.lamps[r];a.position.set(c.root.position.x,ue-.78,c.root.position.z),a.color.copy(c.color),a.intensity=c.base*c.f*this.lampGain}}setQuality(t){const e=t==="potato",n=e?2:t==="balanced"?4:kr;if(this.lampGain=.68,this.fogRef.density=.052,this.hemiLight.color.setHex(e?9148838:2832708),this.hemiLight.groundColor.setHex(e?5919820:395016),this.hemiLight.intensity=e?2:.032,n!==this.lampBudget){this.lampBudget=n;for(let i=0;i<this.lampPool.length;i++){const s=this.lampPool[i];i>=n&&(this.poolOwner[i]=-1,s.intensity=0),s.visible=i<n}}this.poolTimer=0}getNearbyAmmoCrate(t,e){let n=-1,i=D_;for(let s=0;s<this.ammoCrates.length;s++){const a=this.ammoCrates[s],r=Math.hypot(a.x-t,a.z-e);r<i&&(i=r,n=s)}return n}getFloorSurface(t,e){for(const n of this.rubberRects)if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return"rubber";return"concrete"}}const G_=28,_i=.0047,Vl=.0096,V_=9.81,W_=.42,X_=.16,q_=.36,hd=3.05,Y_=7,j_=1/240,K_=.5*_i*_i,$_=(3*_i*_i+2*Vl*(2*Vl))/12,Z_=1/K_,dd=1/$_,ma=new S(0,1,0),pi=new S,Ni=new S,ga=new S,Mi=new S,ud=new S,xa=new S,fd=new se,lo=new se,pd=new se,md=new fn;function Wl(o,t,e){return fd.copy(o).invert(),e.copy(t).applyQuaternion(fd),e.x*=dd,e.y*=Z_,e.z*=dd,e.applyQuaternion(o)}function gd(o,t,e){return Mi.crossVectors(t,e),Wl(o,Mi,ud),Mi.crossVectors(ud,t),1+Mi.dot(e)}class Q_{casings=[];physics;audio;next=0;constructor(t,e,n,i,s){this.physics=i,this.audio=s;for(let a=0;a<G_;a++){const r=new q(e,n);r.visible=!1,r.frustumCulled=!1,r.castShadow=!1,r.receiveShadow=!1,t.add(r),this.casings.push({mesh:r,velocity:new S,spin:new S,quat:new se,life:0,resting:!1,quietTime:0,soundCooldown:0,restYaw:0,bounces:0})}}eject(t,e,n,i=1){const s=this.casings[this.next];this.next=(this.next+1)%this.casings.length;const a=s.mesh;a.position.copy(t),a.scale.setScalar(.94+Math.random()*.12),s.quat.setFromEuler(md.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI)),a.quaternion.copy(s.quat),s.velocity.copy(e).multiplyScalar((1.55+Math.random()*.75)*i).addScaledVector(ma,(1.05+Math.random()*.65)*i).addScaledVector(n,-.22-Math.random()*.42);const r=26+Math.random()*34;s.spin.copy(n).multiplyScalar((Math.random()-.55)*r).addScaledVector(e,(Math.random()-.5)*r*.7).addScaledVector(ma,(Math.random()-.5)*r*.5),s.life=Y_,s.resting=!1,s.quietTime=0,s.soundCooldown=0,s.restYaw=Math.random()*Math.PI*2,s.bounces=0,a.visible=!0}update(t){const e=Math.min(Math.max(t,1e-4),.05);for(const n of this.casings){if(n.life<=0)continue;if(n.life-=e,n.life<=0){n.mesh.visible=!1;continue}if(n.soundCooldown=Math.max(0,n.soundCooldown-e),n.resting)continue;let i=e;for(;i>1e-6;){const s=Math.min(i,j_);if(i-=s,this.subStep(n,s),n.resting)break}n.mesh.quaternion.copy(n.quat)}}subStep(t,e){const i=t.mesh.position,s=i.x,a=i.z;t.velocity.y-=V_*e,t.velocity.multiplyScalar(Math.exp(-.24*e)),t.spin.multiplyScalar(Math.exp(-.08*e)),i.addScaledVector(t.velocity,e),pd.set(t.spin.x,t.spin.y,t.spin.z,0),lo.copy(pd).multiply(t.quat),t.quat.x+=.5*e*lo.x,t.quat.y+=.5*e*lo.y,t.quat.z+=.5*e*lo.z,t.quat.w+=.5*e*lo.w,t.quat.normalize();let r=0,c=!1,l=0;for(let f=-1;f<=1;f+=2){const m=f*Vl;for(let x=0;x<6;x++){const g=x/6*Math.PI*2+(f>0?Math.PI/6:0);pi.set(Math.cos(g)*_i,m,Math.sin(g)*_i).applyQuaternion(t.quat);const p=i.y+pi.y;if(p>=0)continue;const v=-p;if(v>r&&(r=v),c=!0,Ni.copy(t.spin).cross(pi).add(t.velocity),Ni.y>=0)continue;const y=-Ni.y;y>l&&(l=y);const M=y>.55?W_:y>.22?X_:0,T=gd(t.quat,pi,ma),E=-(1+M)*Ni.y/T;if(E<=0)continue;t.velocity.y+=E,Mi.crossVectors(pi,ma).multiplyScalar(E),Wl(t.quat,Mi,xa),t.spin.add(xa),Ni.copy(t.spin).cross(pi).add(t.velocity);const R=Ni.x,C=Ni.z,_=Math.hypot(R,C);if(_>1e-4){ga.set(R/_,0,C/_);const b=gd(t.quat,pi,ga);let P=-_/b;const D=q_*E;P<-D&&(P=-D),t.velocity.addScaledVector(ga,P),Mi.crossVectors(pi,ga).multiplyScalar(P),Wl(t.quat,Mi,xa),t.spin.add(xa)}}}if(r>0){i.y+=r;const f=Math.exp(-.55*e);t.velocity.x*=f,t.velocity.z*=f,t.spin.multiplyScalar(Math.exp(-.9*e))}if(c&&l>.32&&t.soundCooldown<=0){const f=Math.min(.17,.045+l*.03);this.audio.shellTinkle(f,(.82+Math.random()*.5)*(1.28-Math.min(.45,l*.12))),t.soundCooldown=.05,t.bounces+=1}if(i.y>hd&&t.velocity.y>0&&(i.y=hd,t.velocity.y*=-.34,t.spin.multiplyScalar(.7)),!this.physics.canOccupy(i.x,i.z,.02)){const f=this.physics.canOccupy(i.x,a,.02),m=this.physics.canOccupy(s,i.z,.02);f&&!m?(i.z=a,t.velocity.z*=-.34):m&&!f?(i.x=s,t.velocity.x*=-.34):(i.x=s,i.z=a,t.velocity.x*=-.34,t.velocity.z*=-.34),t.spin.multiplyScalar(.7)}const h=t.velocity.length(),d=t.spin.length();i.y<_i+.012&&h<.14&&d<3.4?(t.quietTime+=e,t.quietTime>.14&&(t.quat.setFromEuler(md.set(Math.PI/2,t.restYaw,0,"YXZ")),i.y=_i,t.velocity.set(0,0,0),t.spin.set(0,0,0),t.resting=!0)):t.quietTime=0,i.y<-2&&(t.life=0)}}function Oa(o){let t=o>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bi(o){const t=document.createElement("canvas");t.width=o,t.height=o;const e=t.getContext("2d");return{canvas:t,ctx:e}}function zn(o,t,e=4){const n=new We(o);return n.colorSpace=t?Ee:An,n.anisotropy=e,n.needsUpdate=!0,n}function J_(o,t,e){const{canvas:n,ctx:i}=bi(t),s=i.createImageData(t,t),a=s.data,r=(c,l)=>{const h=c<0?0:c>=t?t-1:c,d=l<0?0:l>=t?t-1:l;return o[d*t+h]};for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=(r(l+1,c)-r(l-1,c))*e,d=(r(l,c+1)-r(l,c-1))*e,u=1/Math.sqrt(h*h+d*d+1),f=(c*t+l)*4;a[f]=Math.round((-h*u*.5+.5)*255),a[f+1]=Math.round((d*u*.5+.5)*255),a[f+2]=Math.round((u*.5+.5)*255),a[f+3]=255}return i.putImageData(s,0,0),n}function cn(o,t,e,n,i,s){const a=o.createRadialGradient(t,e,n,t,e,i);for(const[r,c]of s)a.addColorStop(r,c);o.fillStyle=a,o.beginPath(),o.arc(t,e,i,0,Math.PI*2),o.fill()}function tM(o,t,e,n,i,s,a,r,c){o.lineCap="round";for(let l=0;l<a;l++){let h=t()*Math.PI*2,d=i,u=e+Math.cos(h)*d,f=n+Math.sin(h)*d;const m=i+s*(.35+t()*.65);o.strokeStyle=r,o.lineWidth=c*(.6+t()*.8),o.beginPath(),o.moveTo(u,f);let x=0;for(;d<m&&x++<24;){const g=4+t()*7;h+=(t()-.5)*.75,u+=Math.cos(h)*g,f+=Math.sin(h)*g,d+=g,o.lineTo(u,f),t()<.16&&(o.moveTo(u,f),o.lineTo(u+Math.cos(h+.9)*g*1.4,f+Math.sin(h+.9)*g*1.4),o.moveTo(u,f))}o.stroke()}}function eM(o,t,e,n,i,s,a=1){const r=t/2,c=26,l=[e()*6,e()*6,e()*6];o.beginPath();for(let h=0;h<=c;h++){const d=h/c*Math.PI*2,u=t*.2*a*(.86+.2*Math.sin(d*3+l[0])+.12*Math.sin(d*5+l[1])+.08*Math.sin(d*9+l[2])),f=r+Math.cos(d)*u,m=r+Math.sin(d)*u;h===0?o.moveTo(f,m):o.lineTo(f,m)}o.closePath(),o.fillStyle=i,o.fill(),cn(o,r,r,0,t*.095*a,[[0,n],[.62,n],[1,s]])}const nM={concrete:{roughness:.94,metalness:.02,worldSize:.135,albedo:(o,t,e)=>{const n=t/2;cn(o,n,n,t*.08,t*.48,[[0,"rgba(205,198,186,0.34)"],[.45,"rgba(190,183,172,0.16)"],[1,"rgba(180,174,164,0)"]]),tM(o,e,n,n,t*.1,t*.4,7,"rgba(30,28,26,0.62)",1.6),eM(o,t,e,"rgba(6,6,7,1)","rgba(58,55,51,0.96)","rgba(84,79,73,0.9)");for(let i=0;i<26;i++){const s=e()*Math.PI*2,a=t*(.07+e()*.13);o.fillStyle=`rgba(178,170,158,${.25+e()*.45})`,o.beginPath(),o.arc(n+Math.cos(s)*a,n+Math.sin(s)*a,1+e()*3.2,0,Math.PI*2),o.fill()}cn(o,n,n,0,t*.075,[[0,"rgba(0,0,0,1)"],[.7,"rgba(2,2,2,0.92)"],[1,"rgba(6,6,6,0)"]])},height:(o,t,e)=>{const n=t/2,i=[e()*6,e()*6];for(let s=0;s<t;s++)for(let a=0;a<t;a++){const r=a-n,c=s-n,l=Math.hypot(r,c)/t,h=Math.atan2(c,r),d=.2*(.88+.16*Math.sin(h*4+i[0])+.09*Math.sin(h*7+i[1]));let u=.62;l<d&&(u=.62-.5*Math.pow(1-l/d,.7));const f=Math.exp(-Math.pow((l-d)/.025,2));u+=f*.13,o[s*t+a]=u}}},plywood:{roughness:.86,metalness:.02,worldSize:.15,albedo:(o,t,e,n)=>{const i=t/2;cn(o,i,i,t*.04,t*.42,[[0,"rgba(28,22,16,0.55)"],[.5,"rgba(34,27,20,0.2)"],[1,"rgba(30,24,18,0)"]]),o.save(),o.translate(i,i),o.rotate(n===0?.12:-.28);for(let s=0;s<38;s++){const a=e()*Math.PI*2,r=t*(.1+e()*e()*.38),c=t*(.008+e()*.028),l=Math.cos(a)*t*.05,h=Math.sin(a)*t*.05,d=Math.cos(a)*r,u=Math.sin(a)*r,f=-Math.sin(a)*c,m=Math.cos(a)*c,x=e(),g=x<.45?`rgba(214,182,138,${.5+e()*.4})`:x<.8?`rgba(150,113,72,${.55+e()*.35})`:`rgba(92,64,38,${.6+e()*.3})`;o.fillStyle=g,o.beginPath(),o.moveTo(l,h),o.quadraticCurveTo((l+d)*.5+f,(h+u)*.5+m,d,u),o.quadraticCurveTo((l+d)*.5-f*.4,(h+u)*.5-m*.4,l,h),o.fill()}o.restore(),o.save(),o.translate(i,i),o.rotate(n===0?.12:-.28),o.scale(1,.72),cn(o,0,0,0,t*.11,[[0,"rgba(3,2,1,1)"],[.55,"rgba(10,7,4,0.98)"],[.8,"rgba(32,22,12,0.7)"],[1,"rgba(32,22,12,0)"]]),o.restore()},height:(o,t,e)=>{const n=t/2,i=e()*6.28;for(let s=0;s<t;s++)for(let a=0;a<t;a++){const r=a-n,c=s-n,l=Math.hypot(r,c)/t,h=Math.atan2(c,r),d=.5+.5*Math.sin(h*23+i+Math.sin(h*7+i));let u=.58+(d-.5)*.06;l<.17&&(u-=(1-l/.17)*.42*(.7+.3*d));const f=Math.exp(-Math.pow((l-.175)/.02,2))*(.06+.1*d);u+=f,o[s*t+a]=u}}},metal:{roughness:.48,metalness:.72,worldSize:.105,albedo:(o,t,e)=>{const n=t/2;cn(o,n,n,t*.03,t*.45,[[0,"rgba(12,12,14,0.82)"],[.35,"rgba(20,20,22,0.4)"],[1,"rgba(24,24,26,0)"]]),cn(o,n,n,0,t*.24,[[0,"rgba(150,155,162,0)"],[.34,"rgba(176,180,186,0.86)"],[.62,"rgba(132,136,142,0.6)"],[1,"rgba(60,62,66,0)"]]);for(let i=0;i<34;i++){const s=e()*Math.PI*2,a=t*(.045+e()*.03),r=a+t*(.03+e()*.17);o.strokeStyle=`rgba(${200+Math.floor(e()*40)},${205+Math.floor(e()*40)},${212+Math.floor(e()*40)},${.35+e()*.5})`,o.lineWidth=.8+e()*2.4,o.beginPath(),o.moveTo(n+Math.cos(s)*a,n+Math.sin(s)*a),o.lineTo(n+Math.cos(s)*r,n+Math.sin(s)*r),o.stroke()}cn(o,n,n,t*.03,t*.075,[[0,"rgba(0,0,0,1)"],[.55,"rgba(4,4,5,1)"],[.82,"rgba(146,150,156,0.9)"],[1,"rgba(90,92,96,0)"]]),cn(o,n,n,0,t*.052,[[0,"rgba(0,0,0,1)"],[.8,"rgba(2,2,3,1)"],[1,"rgba(4,4,5,0)"]])},height:(o,t,e)=>{const n=t/2,i=e()*6.28;for(let s=0;s<t;s++)for(let a=0;a<t;a++){const r=a-n,c=s-n,l=Math.hypot(r,c)/t,h=Math.atan2(c,r);let d=.6;l<.15&&(d-=(1-l/.15)*.5),d+=Math.exp(-Math.pow((l-.15)/.028,2))*.17,d+=Math.sin(h*17+i)*.012*Math.min(1,l*6),o[s*t+a]=d}}},rubber:{roughness:.78,metalness:.02,worldSize:.12,albedo:(o,t,e)=>{const n=t/2;cn(o,n,n,t*.05,t*.4,[[0,"rgba(18,18,20,0.6)"],[.6,"rgba(14,14,16,0.2)"],[1,"rgba(12,12,14,0)"]]);const i=34,s=[e()*6,e()*6];o.beginPath();for(let a=0;a<=i;a++){const r=a/i*Math.PI*2,c=t*.19*(.8+.16*Math.sin(r*5+s[0])+.1*Math.sin(r*11+s[1])),l=n+Math.cos(r)*c,h=n+Math.sin(r)*c;a===0?o.moveTo(l,h):o.lineTo(l,h)}o.closePath(),o.fillStyle="rgba(66,68,72,0.95)",o.fill(),cn(o,n,n,0,t*.175,[[0,"rgba(8,8,9,1)"],[.45,"rgba(22,22,24,0.95)"],[.7,"rgba(88,90,94,0.8)"],[.86,"rgba(52,54,58,0.55)"],[1,"rgba(40,42,46,0)"]]),cn(o,n,n,0,t*.07,[[0,"rgba(0,0,0,1)"],[.8,"rgba(2,2,2,0.95)"],[1,"rgba(4,4,4,0)"]])},height:(o,t,e)=>{const n=t/2,i=[e()*6,e()*6];for(let s=0;s<t;s++)for(let a=0;a<t;a++){const r=a-n,c=s-n,l=Math.hypot(r,c)/t,h=Math.atan2(c,r),d=.19*(.85+.15*Math.sin(h*5+i[0])+.09*Math.sin(h*11+i[1]));let u=.6;l<d&&(u-=(1-l/d)*.46),u+=Math.exp(-Math.pow((l-d)/.024,2))*.15,o[s*t+a]=u}}}};function xd(o,t,e=256){const n=nM[o],i=(t+1)*7919+o.length*104729,s=bi(e),a=Oa(i);n.albedo(s.ctx,e,a,t);const r=new Float32Array(e*e);n.height(r,e,Oa(i^2654435769),t);const c=J_(r,e,o==="metal"?9.5:13.5),l=zn(s.canvas,!0,4),h=zn(c,!1,4);return{map:l,normalMap:h,roughness:n.roughness,metalness:n.metalness,worldSize:n.worldSize}}function iM(o=64,t=128){const{canvas:e,ctx:n}=bi(1);e.width=o,e.height=t;const i=n.createImageData(o,t),s=i.data;for(let a=0;a<t;a++){const r=1-a/(t-1);for(let c=0;c<o;c++){const l=(c+.5)/o-.5,h=Math.exp(-Math.pow(l/.085,2))*.85+Math.exp(-Math.pow(l/.24,2))*.3+Math.exp(-Math.pow(l/.48,2))*.08,d=Math.pow(r,2.1),u=Math.exp(-Math.pow((r-.94)/.09,2))*1.5,f=Math.min(1,(d+u)*h),m=(a*o+c)*4;s[m]=255,s[m+1]=Math.round(200+55*Math.min(1,r*1.25)),s[m+2]=Math.round(120+120*Math.min(1,r*1.35)),s[m+3]=Math.round(f*255)}}return n.putImageData(i,0,0),zn(e,!0,1)}function sM(o=32){const{canvas:t,ctx:e}=bi(o);t.width=o,t.height=4;const n=e.createImageData(o,4),i=n.data;for(let s=0;s<4;s++)for(let a=0;a<o;a++){const r=(a+.5)/o-.5,c=Math.exp(-Math.pow(r/.045,2))*1+Math.exp(-Math.pow(r/.16,2))*.34+Math.exp(-Math.pow(r/.42,2))*.09,l=(s*o+a)*4;i[l]=255,i[l+1]=255,i[l+2]=255,i[l+3]=Math.round(Math.min(1,c)*255)}return e.putImageData(n,0,0),zn(t,!0,1)}function oM(o=128){const{canvas:t,ctx:e}=bi(o),n=e.createImageData(o,o),i=n.data,s=o/2,a=(r,c,l)=>{const h=Math.min(1,Math.max(0,(l-r)/(c-r)));return h*h*(3-2*h)};for(let r=0;r<o;r++)for(let c=0;c<o;c++){const l=(c+.5-s)/s,h=(r+.5-s)/s,d=Math.hypot(l,h),u=Math.atan2(h,l),f=.92+.08*Math.cos(u*2-.5)+.05*Math.cos(u*3+1.1),m=Math.exp(-Math.pow(d/.075,2))*1.35,x=Math.exp(-Math.pow(d/.17,2))*.5*f,g=Math.exp(-Math.pow(d/.42,2))*.16*f,p=1-a(.78,1,d),v=Math.min(1,m+x+g)*p,y=Math.min(1,m),M=(r*o+c)*4;i[M]=255,i[M+1]=Math.round(205+50*y),i[M+2]=Math.round(170+85*y),i[M+3]=Math.round(v*255)}return e.putImageData(n,0,0),zn(t,!0,1)}function Xl(o=128){const{canvas:t,ctx:e}=bi(o),n=o/2;return cn(e,n,n,0,n,[[0,"rgba(255,255,255,1)"],[.2,"rgba(255,250,236,0.94)"],[.44,"rgba(255,214,150,0.42)"],[.72,"rgba(255,150,60,0.12)"],[1,"rgba(255,120,30,0)"]]),zn(t,!0,1)}function aM(o,t,e=192){const n=(c,l,h)=>{let d=c*374761393+l*668265263+h*1442695041|0;return d=Math.imul(d^d>>>13,1274126177),d^=d>>>16,(d>>>0)/4294967296},i=(c,l,h)=>{const d=Math.floor(c),u=Math.floor(l),f=c-d,m=l-u,x=f*f*(3-2*f),g=m*m*(3-2*m),p=n(d,u,h),v=n(d+1,u,h),y=n(d,u+1,h),M=n(d+1,u+1,h);return p+(v-p)*x+(y-p)*g+(p-v-y+M)*x*g},s=(c,l,h)=>{let d=0,u=.5,f=1;for(let m=0;m<4;m++)d+=u*i(c*f,l*f,h+m*37),f*=2.07,u*=.5;return d},a=(c,l,h)=>{const d=Math.max(0,Math.min(1,(h-c)/(l-c)));return d*d*(3-2*d)},r=[];for(let c=0;c<t;c++){const l=c/(t-1),{canvas:h,ctx:d}=bi(e),u=d.createImageData(e,e),f=u.data,m=.46+.46*l,x=.66+.5*l,g=Math.pow(1-l*.82,1.15),p=l*3.1,v=Math.max(0,1-l*2.4);for(let y=0;y<e;y++){const M=(y+.5)/e-.5,T=a(.5,.42,Math.abs(M));for(let E=0;E<e;E++){const R=(E+.5)/e,C=R/m,_=(y*e+E)*4;if(C>1.06||T<=.001){f[_+3]=0;continue}const b=(Math.sin(C*2.7+o*.53+l*.8)*.055+Math.sin(C*5.4+o*.19+1.3)*.02)*C,P=M-b,D=(.05+.185*Math.pow(Math.max(0,C),.72))*x,F=P/D,O=Math.max(0,1-F*F),H=a(0,.035,C)*(1-a(.42,1,C)),V=O*H,Z=s(C*3.8-p,P*8.6+l*.9+o*.07,o+c*53),z=s(C*9.5-p*1.9,P*21+4.7+o*.03,o+701+c*17),nt=(Z-.5)*1.25+(z-.5)*.55,st=V+nt*(.28+.72*Math.min(1,V*1.8)),et=a(.035,.66,st),wt=a(.5,.8,z*.62+Z*.38)*O*H*.4,Wt=Math.exp(-(Math.pow(R*6.2,2)+Math.pow(P*13.5,2)))*v,kt=Math.exp(-(Math.pow(R*3,2)+Math.pow(P*5.4,2)))*v,St=Math.min(1,et+wt+kt*.7+Wt),j=et*(.45+1.2*Math.exp(-Math.max(0,C)*2.3))*1.45+wt*.5+kt*.78+Wt*1.5,J=Math.min(1.7,j*g),Mt=Math.min(1,a(.03,.42,St*(.72+.5*g))*1.08)*T;if(Mt<=.004){f[_+3]=0;continue}let Ft,G,it;if(J<.3){const Ct=J/.3;Ft=.38+.46*Ct,G=.06+.24*Ct,it=.01+.04*Ct}else if(J<.68){const Ct=(J-.3)/.38;Ft=.84+.16*Ct,G=.3+.44*Ct,it=.05+.12*Ct}else{const Ct=Math.min(1,(J-.68)/.6);Ft=1,G=.74+.25*Ct,it=.17+.75*Ct}f[_]=Math.round(Ft*255),f[_+1]=Math.round(G*255),f[_+2]=Math.round(it*255),f[_+3]=Math.round(Mt*255)}}d.putImageData(u,0,0),r.push(zn(h,!0,1))}return r}function rM(){const e=Oa(637525),n=()=>{const h=document.createElement("canvas");h.width=128,h.height=64;const d=h.getContext("2d");return{canvas:h,ctx:d}},i=n(),s=n(),a=[{y0:0,y1:.14,color:"#b89440",roughness:.34},{y0:.14,y1:.66,color:"#d9b055",roughness:.19},{y0:.66,y1:.8,color:"#7d6226",roughness:.5},{y0:.8,y1:.94,color:"#cfa64d",roughness:.24},{y0:.94,y1:1,color:"#8a6f36",roughness:.4}];for(const h of a){i.ctx.fillStyle=h.color,i.ctx.fillRect(0,h.y0*64,128,(h.y1-h.y0)*64);const d=Math.round(Math.pow(1-h.roughness,1)*255);s.ctx.fillStyle=`rgb(${d},${d},${d})`,s.ctx.fillRect(0,h.y0*64,128,(h.y1-h.y0)*64)}for(let h=0;h<90;h++){const d=e()*128,u=e()*64,f=3+e()*22,m=e()<.5;i.ctx.strokeStyle=m?`rgba(255,238,180,${.05+e()*.09})`:`rgba(60,42,14,${.05+e()*.09})`,i.ctx.lineWidth=.6+e()*1.2,i.ctx.beginPath(),i.ctx.moveTo(d,u),i.ctx.lineTo(d+(e()-.5)*2,u+f),i.ctx.stroke()}for(let h=0;h<64;h+=2)i.ctx.fillStyle=`rgba(0,0,0,${.02+e()*.04})`,i.ctx.fillRect(0,h,128,1);const r=i.ctx.createLinearGradient(0,.66*64,0,.8*64);r.addColorStop(0,"rgba(30,20,6,0.55)"),r.addColorStop(.5,"rgba(30,20,6,0.15)"),r.addColorStop(1,"rgba(30,20,6,0.5)"),i.ctx.fillStyle=r,i.ctx.fillRect(0,.66*64,128,.14*64);const c=zn(i.canvas,!0,4),l=zn(s.canvas,!1,4);return{map:c,roughnessMap:l}}function vd(o,t=128){const{canvas:e,ctx:n}=bi(t),i=Oa(o),s=t/2;n.clearRect(0,0,t,t);for(let r=0;r<22;r++){const c=i()*Math.PI*2,l=Math.pow(i(),.7)*t*.24,h=s+Math.cos(c)*l,d=s+Math.sin(c)*l,u=t*(.1+i()*.18),f=n.createRadialGradient(h,d,0,h,d,u);f.addColorStop(0,`rgba(255,255,255,${.14+i()*.12})`),f.addColorStop(.55,"rgba(255,255,255,0.07)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.arc(h,d,u,0,Math.PI*2),n.fill()}const a=n.createRadialGradient(s,s,t*.24,s,s,t*.5);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.85)"),n.globalCompositeOperation="destination-out",n.fillStyle=a,n.fillRect(0,0,t,t),n.globalCompositeOperation="source-over",zn(e,!0,1)}const lM=new S(0,0,1),co=new S(0,1,0),Fr=.00745,xs=356,cM=9.81,hM=.00185,dM=48,uM=.5,fM=24,_d=.085,Md=.055,pM=2,vs=340,_s=280,yd=46;class mM{raycaster=new f0;audio;targets;physics;solids;scene;camera;options;hitObjects;shotsFired=0;targetHits=0;worldHits=0;lastReport={surface:"concrete",distance:0,speed:xs,energyJ:.5*Fr*xs*xs,timeOfFlightMs:0,targetId:null};decalGroup=new zt;decalGeometry=new we(1,1);decals=[];decalAssets;decalMaterials;maxDecals=120;projectiles=[];nextProjectile=0;tracerTexture;sparks=[];sparkPositions;sparkColors;sparkGeometry;sparkPoints;nextSpark=0;debris=[];debrisPositions;debrisColors;debrisAlpha;debrisGeometry;debrisPoints;debrisMaterial;nextDebris=0;smokePuffs=[];nextSmoke=0;flashGroup=new zt;flashLight;flashHalo;flashCore;flashCone;flashConeMaterial;flashConePositions=new Float32Array(12);flashFrames;flashFrame=-1;flashTime=0;flashPeak=0;flashDuration=.14;flashBurstTime=.055;flashScale=1;flashPlumeLen=.34;flashPlumeWidth=.22;impactLights=[];nextImpactLight=0;shellGeometry;shellMaterial;casings;quality="high";visibleMask=-1;tmpNormalMatrix=new Qt;tmpVecA=new S;tmpVecB=new S;tmpVecC=new S;tmpVecD=new S;tmpSmoke=new S;tmpCamPos=new S;tmpColor=new gt;tmpMatrix=new qt;constructor(t){this.options=t,this.scene=t.scene,this.camera=t.camera,this.audio=t.audio,this.targets=t.targets,this.physics=t.physics,this.solids=t.solids,this.hitObjects=[...this.solids,...this.targets.getHitMeshes()],this.scene.add(this.decalGroup);const e=["concrete","plywood","rubber","metal"];this.decalAssets={},this.decalMaterials={};for(const l of e){const h=[xd(l,0),xd(l,1)];this.decalAssets[l]=h,this.decalMaterials[l]=h.map(d=>new At({map:d.map,normalMap:d.normalMap,normalScale:new dt(1.05,1.05),roughness:d.roughness,metalness:d.metalness,transparent:!0,opacity:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:Pe,envMap:t.environment??null,envMapIntensity:.28}))}this.tracerTexture=iM(64,128);for(let l=0;l<fM;l++){const h=new Float32Array(12),d=new Te;d.setAttribute("position",new le(h,3).setUsage(gi)),d.setAttribute("uv",new le(new Float32Array([0,0,1,0,1,1,0,1]),2)),d.setIndex([0,1,2,0,2,3]);const u=new Oe({map:this.tracerTexture,color:new gt(2.7,1.75,.95),transparent:!0,opacity:0,blending:nn,depthWrite:!1,side:Pe}),f=new q(d,u);f.frustumCulled=!1,f.visible=!1,f.renderOrder=5,this.scene.add(f),this.projectiles.push({active:!1,position:new S,velocity:new S,muzzle:new S,traveled:0,time:0,tracer:f,tracerPositions:h,tracerMaterial:u,tracerHead:new S,tracerTail:new S,echoLife:0})}this.sparkPositions=new Float32Array(vs*3),this.sparkColors=new Float32Array(vs*3);for(let l=0;l<vs;l++)this.sparkPositions[l*3+1]=-50,this.sparks.push({position:new S(0,-50,0),velocity:new S,life:0,maxLife:0,color:new gt(1,.5,.1),gravity:9.5,drag:1.1});this.sparkGeometry=new Te,this.sparkGeometry.setAttribute("position",new le(this.sparkPositions,3).setUsage(gi)),this.sparkGeometry.setAttribute("color",new le(this.sparkColors,3).setUsage(gi));const n=new gc({map:Xl(32),size:.028,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:nn,alphaTest:.01});this.sparkPoints=new Fa(this.sparkGeometry,n),this.sparkPoints.frustumCulled=!1,this.sparkPoints.renderOrder=4,this.scene.add(this.sparkPoints),this.debrisPositions=new Float32Array(_s*3),this.debrisColors=new Float32Array(_s*3),this.debrisAlpha=new Float32Array(_s);for(let l=0;l<_s;l++)this.debrisPositions[l*3+1]=-50,this.debris.push({position:new S(0,-50,0),velocity:new S,life:0,maxLife:1,color:new gt(.6,.6,.6),gravity:9.81,bounce:0});this.debrisGeometry=new Te,this.debrisGeometry.setAttribute("position",new le(this.debrisPositions,3).setUsage(gi)),this.debrisGeometry.setAttribute("aColor",new le(this.debrisColors,3).setUsage(gi)),this.debrisGeometry.setAttribute("aAlpha",new le(this.debrisAlpha,1).setUsage(gi)),this.debrisMaterial=new Je({uniforms:{uSize:{value:.012},uViewScale:{value:window.innerHeight/2/Math.tan(Dt.degToRad(this.camera.fov*.5))}},transparent:!0,depthWrite:!1,vertexShader:`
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
      `}),this.debrisPoints=new Fa(this.debrisGeometry,this.debrisMaterial),this.debrisPoints.frustumCulled=!1,this.debrisPoints.renderOrder=3,this.scene.add(this.debrisPoints);const i=[vd(3,128),vd(17,128)];for(let l=0;l<yd;l++){const h=new Hi({map:i[l%i.length],color:10461596,transparent:!0,opacity:0,depthWrite:!1}),d=new ws(h);d.visible=!1,d.renderOrder=3,this.scene.add(d),this.smokePuffs.push({sprite:d,velocity:new S,life:0,maxLife:1,startScale:.05,endScale:.3,peakOpacity:.35,rise:.14,drag:1.9,phase:Math.random()*6.28,spin:(Math.random()-.5)*.8})}const s=Xl(128);this.flashHalo=new ws(new Hi({map:s,color:new gt(.92,.62,.36),transparent:!0,depthWrite:!1,blending:nn,opacity:.9})),this.flashHalo.renderOrder=8,this.flashGroup.add(this.flashHalo),this.flashCore=new ws(new Hi({map:s,color:new gt(2.3,2.05,1.6),transparent:!0,depthWrite:!1,blending:nn,opacity:1})),this.flashCore.renderOrder=10,this.flashGroup.add(this.flashCore),this.flashGroup.visible=!1,this.scene.add(this.flashGroup),this.flashFrames=aM(7,6,128);const a=new Te;a.setAttribute("position",new le(this.flashConePositions,3).setUsage(gi)),a.setAttribute("uv",new le(new Float32Array([0,0,1,0,1,1,0,1]),2)),a.setIndex([0,1,2,0,2,3]),this.flashConeMaterial=new Oe({map:this.flashFrames[0],color:new gt(1.58,1.3,.98),transparent:!0,depthWrite:!1,blending:nn,side:Pe,opacity:0}),this.flashCone=new q(a,this.flashConeMaterial),this.flashCone.frustumCulled=!1,this.flashCone.renderOrder=8,this.flashCone.visible=!1,this.scene.add(this.flashCone),this.flashLight=new Si(16757865,0,10,2),this.flashLight.position.set(0,-10,0),this.scene.add(this.flashLight);for(let l=0;l<pM;l++){const h=new Si(16756832,0,4.5,2);h.position.set(0,-10,0),this.scene.add(h),this.impactLights.push({light:h,time:0,maxTime:.1,peak:0})}const r=[new dt(0,-.0096),new dt(.0049,-.0096),new dt(.0049,-.0089),new dt(.00415,-.0086),new dt(.00415,-.0078),new dt(.00455,-.0074),new dt(.0047,.0058),new dt(.00415,.0069),new dt(.00415,.0092),new dt(.00385,.0096),new dt(0,.0096)];this.shellGeometry=new xc(r,12);const c=rM();this.shellMaterial=new At({map:c.map,roughnessMap:c.roughnessMap,color:9211020,roughness:1,metalness:1,envMap:t.environment??null,envMapIntensity:1.2,side:Pe}),this.casings=new Q_(this.scene,this.shellGeometry,this.shellMaterial,this.physics,this.audio)}setQuality(t){this.quality=t;const e=t!=="potato";this.flashLight.visible=e,e||(this.flashLight.intensity=0);for(const n of this.impactLights)n.light.visible=t==="high",t!=="high"&&(n.light.intensity=0)}setVisibilityMask(t){if(t!==this.visibleMask){this.visibleMask=t;for(const e of this.decals){const n=e.userData.zoneMask??-1;e.visible=(n&t)!==0}}}findHit(t,e,n){this.raycaster.set(t,e),this.raycaster.far=n;const i=this.raycaster.intersectObjects(this.hitObjects,!0);for(const s of i){if(!s.face)continue;const a=this.targets.resolveTargetId(s.object),r=this.targets.isResetObject(s.object),c=s.object.userData.surface??null;if(a===null&&!r&&c===null)continue;const l=s.face.normal.clone().applyMatrix3(this.tmpNormalMatrix.getNormalMatrix(s.object.matrixWorld)).normalize();return{distance:s.distance,point:s.point.clone(),normal:l,object:s.object,targetId:a,isReset:r,surface:c}}return null}probe(t,e,n=42){const i=this.findHit(t,e,n);return i?{distance:i.distance,point:i.point,normal:i.normal,object:i.object,targetId:i.targetId,isReset:i.isReset}:null}fire(t,e,n,i=0,s=1){const a=this.projectiles[this.nextProjectile];this.nextProjectile=(this.nextProjectile+1)%this.projectiles.length;const r=this.tmpVecA.copy(e).normalize();if(i>1e-5){const c=this.tmpVecB.crossVectors(r,co);c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize();const l=this.tmpVecC.crossVectors(c,r).normalize(),h=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*i;r.addScaledVector(c,Math.cos(h)*d).addScaledVector(l,Math.sin(h)*d).normalize()}a.active=!0,a.position.copy(t),a.velocity.copy(r).multiplyScalar(xs),a.muzzle.copy(n),a.traveled=0,a.time=0,a.echoLife=0,a.tracerHead.copy(n),a.tracerTail.copy(n),a.tracer.visible=!1,s>=0&&(this.spawnMuzzleFlash(n,r,s),this.shotsFired+=1)}ejectCasing(t,e,n,i=1){this.casings.eject(t,e,n,i),this.tmpVecA.copy(co).addScaledVector(e,.38).normalize(),this.spawnSmoke(t,this.tmpVecA,1,9408136,.22,.46,.9)}spawnMuzzleFlash(t,e,n){const i=e.clone();if(n<.2){this.spawnMuzzleSmoke(t,i);return}const s=(.86+Math.random()*.42)*n;this.flashScale=s,this.flashGroup.position.copy(t).addScaledVector(i,.02),this.flashGroup.visible=!0,this.flashTime=this.flashDuration*(.9+Math.random()*.22),this.flashPeak=34*s,this.flashFrame=-1;const a=Math.random()*Math.PI*2;this.flashHalo.scale.set(.15*s,.15*s,1),this.flashHalo.material.rotation=a,this.flashHalo.material.opacity=.62,this.flashCore.scale.set(.072*s,.072*s,1),this.flashCore.material.opacity=1;const r=this.camera.getWorldPosition(new S).sub(t).normalize(),c=i.clone().addScaledVector(r,-i.dot(r));c.lengthSq()<1e-6&&c.copy(i),c.normalize();const l=new S().crossVectors(r,c).normalize();this.tmpMatrix.makeBasis(c,l,r);const h=new se().setFromRotationMatrix(this.tmpMatrix);h.multiply(new se().setFromAxisAngle(new S(1,0,0),(Math.random()-.5)*2.2)),this.flashCone.quaternion.copy(h),this.flashCone.position.copy(t).addScaledVector(i,.004),this.flashPlumeLen=.17*s+Math.random()*.05*s,this.flashPlumeWidth=.085*s+Math.random()*.025*s,this.flashCone.visible=!0,this.flashConeMaterial.opacity=1,this.flashLight.position.copy(t).addScaledVector(i,.9),this.flashLight.intensity=this.flashPeak;const d=9+Math.floor(Math.random()*6);for(let u=0;u<d;u++){const f=1.6+Math.random()*4.8;this.tmpVecC.copy(i).multiplyScalar(f).add(this.tmpVecD.set((Math.random()-.5)*2.4,(Math.random()-.2)*1.8,(Math.random()-.5)*2.4)),this.spawnSpark(t,this.tmpVecC,16757850,.05+Math.random()*.2,2.8,2.3)}this.spawnMuzzleSmoke(t,i)}spawnMuzzleSmoke(t,e){const n=e.clone().multiplyScalar(.95).addScaledVector(co,.22).normalize();this.spawnSmoke(t,n,1,9144964,.2,.5,1.3),n.copy(e).multiplyScalar(.4).addScaledVector(co,.55).normalize(),this.spawnSmoke(t,n,1,7829103,.14,.85,1.7)}updateProjectiles(t){const e=.016666666666666666;for(const n of this.projectiles){if(n.active){let i=t;for(;i>1e-6&&n.active;){const s=Math.min(i,e),a=this.tmpVecA.copy(n.position),r=n.velocity.length(),c=Math.max(0,1-hM*r*s);n.velocity.multiplyScalar(c),n.velocity.y-=cM*s,n.position.addScaledVector(n.velocity,s);const l=this.tmpVecB.copy(n.position).sub(a),h=l.length(),d=n.traveled,u=n.time;if(n.traveled+=h,n.time+=s,h>1e-7){l.multiplyScalar(1/h);const f=this.findHit(a,l,h);if(f){const m=d+f.distance,x=u+s*Math.min(1,f.distance/h);this.resolveImpact(n,f,m,x),n.active=!1;break}}if(n.traveled>=dM||n.time>=uM){n.active=!1;break}i-=s}}this.updateTracer(n,t)}}updateTracer(t,e){let n=0;if(t.active&&t.time<=_d){const f=Math.min(1,t.traveled/5.5),m=this.tmpVecA.copy(t.velocity).normalize(),x=Math.min(t.traveled,2.3);t.tracerHead.copy(t.muzzle).lerp(t.position,f);const g=this.tmpVecC.copy(t.position).addScaledVector(m,-x);t.tracerTail.copy(t.muzzle).lerp(g,f);const p=t.time/_d;n=Math.min(1,.7+p*4)*Math.pow(1-p,1.25)}else if(!t.active&&t.echoLife>0){t.echoLife-=e;const f=Math.max(0,t.echoLife/Md);n=.75*f*f}if(n<=.012){t.tracer.visible&&(t.tracer.visible=!1,t.tracerMaterial.opacity=0),t.active||(t.echoLife=0);return}const i=t.tracerHead,s=t.tracerTail,a=this.tmpVecA.copy(i).sub(s);if(a.lengthSq()<1e-8){t.tracer.visible=!1;return}const r=this.tmpCamPos;this.camera.getWorldPosition(r);const c=this.tmpVecB.copy(s).lerp(i,.5),l=this.tmpVecC.copy(r).sub(c),h=l.length();l.multiplyScalar(1/Math.max(h,1e-4));const d=this.tmpVecD.crossVectors(a,l);d.lengthSq()<1e-10&&d.copy(co),d.normalize().multiplyScalar(.011+h*8e-4);const u=t.tracerPositions;u[0]=s.x-d.x,u[1]=s.y-d.y,u[2]=s.z-d.z,u[3]=i.x-d.x,u[4]=i.y-d.y,u[5]=i.z-d.z,u[6]=i.x+d.x,u[7]=i.y+d.y,u[8]=i.z+d.z,u[9]=s.x+d.x,u[10]=s.y+d.y,u[11]=s.z+d.z,t.tracer.geometry.getAttribute("position").needsUpdate=!0,t.tracerMaterial.opacity=n,t.tracer.visible=!0}resolveImpact(t,e,n,i){t.echoLife=Md;const s=e.point,a=e.normal,r=t.velocity.length(),c=.5*Fr*r*r,l=this.tmpVecC.copy(t.velocity).normalize().clone();if(e.isReset){this.targets.resetAll(),this.audio.resetClunk(),this.audio.resetBeep(),this.audio.resetMechanism(),this.options.onReset?.(),this.spawnSparks(s,a,16,16757594,1.25),this.spawnDebris(s,a,[14211282,9079430],8,1),this.spawnImpactLight(s,a,16756832,20,.1),this.spawnSmoke(s,a,2,9342344,.4,.8);const d={surface:"metal",distance:n,speed:r,energyJ:c,timeOfFlightMs:i*1e3,targetId:null};this.finishImpact(d);return}if(e.targetId!==null){const d=Dt.clamp(c/(.5*Fr*xs*xs),.65,1.25),u=this.targets.hit(e.targetId,s,a,l,d);if(u?.kind==="dummy"){this.spawnDebris(s,a,[14273976,12167564,4867648],12,.8),this.spawnSmoke(s,a,2,11050120,.4,.8),this.audio.impact("rubber",n),this.options.onTargetHit?.(u,u.label),this.targetHits+=1,this.finishImpact({surface:"target",distance:n,speed:r,energyJ:c,timeOfFlightMs:i*1e3,targetId:e.targetId});return}this.spawnSparks(s,a,26,16766596,1.55),this.spawnDebris(s,a,[15263455,13618630,3815996,14988090],9,1.25),this.spawnSmoke(s,a,2,7829103,.55,.85),this.spawnImpactLight(s,a,16757854,30*d,.12),this.audio.targetPing(n,u?.kind??"torso",u?.pitchScale??1),u&&this.options.onTargetHit?.(u,u.label),this.targetHits+=1,this.finishImpact({surface:"target",distance:n,speed:r,energyJ:c,timeOfFlightMs:i*1e3,targetId:e.targetId});return}const h=e.surface??"concrete";this.audio.impact(h,n),this.addDecal(s,a,h),h==="plywood"?(this.spawnSparks(s,a,4,16758629,.7),this.spawnDebris(s,a,[13215095,11109983,8149560,5914406],18,1),this.spawnImpactLight(s,a,16751954,5,.07),this.spawnSmoke(s,a,3,10126181,.5,1.05)):h==="rubber"?(this.spawnSparks(s,a,2,16751450,.55),this.spawnDebris(s,a,[4145476,5593180,2895408],10,.8),this.spawnImpactLight(s,a,16747082,2,.05),this.spawnSmoke(s,a,1,3948096,.4,.7)):h==="metal"?(this.spawnSparks(s,a,18,16764810,1.35),this.spawnDebris(s,a,[14014426,10462120,5658973],8,1.1),this.spawnImpactLight(s,a,16756828,16,.09),this.spawnSmoke(s,a,2,9342086,.5,.85)):(this.spawnSparks(s,a,7,16761466,.9),this.spawnDebris(s,a,[12038308,9998726,8222316,13683391],20,1),this.spawnImpactLight(s,a,16756848,7,.07),this.spawnSmoke(s,a,3,9736843,.5,1.15)),this.options.onWorldHit?.(h),this.worldHits+=1,this.finishImpact({surface:h,distance:n,speed:r,energyJ:c,timeOfFlightMs:i*1e3,targetId:null})}finishImpact(t){this.lastReport=t,this.options.onImpact?.(t)}getStats(){let t=0;for(const e of this.projectiles)e.active&&(t+=1);return{shots:this.shotsFired,targetHits:this.targetHits,worldHits:this.worldHits,roundsInFlight:t,accuracy:this.shotsFired>0?this.targetHits/this.shotsFired:0,lastDistance:this.lastReport.distance,lastSpeed:this.lastReport.speed,lastEnergyJ:this.lastReport.energyJ,lastTimeOfFlightMs:this.lastReport.timeOfFlightMs}}getTelemetry(){const t=this.getStats(),e=Math.round(t.accuracy*100);return`BALL ${t.targetHits}/${t.shots} · ${e}% · ${Math.round(t.lastEnergyJ)} J · ${Math.round(t.lastSpeed)} M/S`}decalSamples(){return Object.values(this.decalMaterials).flat().map(t=>new q(this.decalGeometry,t))}addDecal(t,e,n){const i=this.decalAssets[n],s=Math.random()<.5?0:1,a=i[s],r=this.decalMaterials[n][s],c=new q(this.decalGeometry,r);c.position.copy(t).addScaledVector(e,.0035+Math.random()*.0018),c.quaternion.setFromUnitVectors(lM,e),c.rotateZ(Math.random()*Math.PI*2);const l=a.worldSize*(.82+Math.random()*.46),h=Math.random()<.5?-1:1;c.scale.set(l*h,l,1),c.renderOrder=1,c.raycast=()=>{};const d=Rs(t.x,t.z)|Rs(t.x+e.x*.25,t.z+e.z*.25);for(c.userData.zoneMask=d,(d&this.visibleMask)===0&&(c.visible=!1),this.decalGroup.add(c),this.decals.push(c);this.decals.length>this.maxDecals;){const u=this.decals.shift();u&&this.decalGroup.remove(u)}}spawnImpactLight(t,e,n,i,s){const a=this.impactLights[this.nextImpactLight];this.nextImpactLight=(this.nextImpactLight+1)%this.impactLights.length,a.light.position.copy(t).addScaledVector(e,.055),a.light.color.setHex(n),a.time=s,a.maxTime=s,a.peak=i,a.light.intensity=i}spawnSpark(t,e,n,i,s,a){const r=this.sparks[this.nextSpark];this.nextSpark=(this.nextSpark+1)%vs,r.position.copy(t),r.velocity.copy(e),r.maxLife=Math.max(.02,i),r.life=r.maxLife,r.gravity=s,r.drag=a,r.color.setHex(n)}spawnSparks(t,e,n,i,s=1){const a=this.tmpColor.setHex(i);for(let r=0;r<n;r++){const c=this.sparks[this.nextSpark];this.nextSpark=(this.nextSpark+1)%vs,c.position.copy(t).addScaledVector(e,.014);const l=this.tmpVecA.set(Math.random()-.5,Math.random()-.5,Math.random()-.5);l.addScaledVector(e,-l.dot(e)),l.lengthSq()>1e-6&&l.normalize();const h=(1.3+Math.random()*4.6)*s;c.velocity.copy(e).multiplyScalar(h*(.3+Math.random()*.8)).addScaledVector(l,h*(.3+Math.random()*.95)),c.maxLife=.16+Math.random()*.44,c.life=c.maxLife,c.gravity=9.8,c.drag=1.1+Math.random()*.8,c.color.copy(a).lerp(this.tmpColor.setHex(16777190),Math.random()*.6)}}spawnDebris(t,e,n,i,s=1){for(let a=0;a<i;a++){const r=this.debris[this.nextDebris];this.nextDebris=(this.nextDebris+1)%_s,r.position.copy(t).addScaledVector(e,.006);const c=this.tmpVecA.set(Math.random()-.5,Math.random()-.5,Math.random()-.5);c.addScaledVector(e,-c.dot(e)),c.lengthSq()>1e-6&&c.normalize();const l=(.8+Math.random()*3.4)*s;r.velocity.copy(e).multiplyScalar(l*(.35+Math.random()*.9)).addScaledVector(c,l*(.25+Math.random()*.85)),r.velocity.y+=.4+Math.random()*1.3,r.maxLife=.45+Math.random()*.95,r.life=r.maxLife,r.gravity=9.8,r.bounce=.15+Math.random()*.3;const h=n[Math.floor(Math.random()*n.length)]??10132116;r.color.setHex(h).multiplyScalar(.72+Math.random()*.4)}}spawnSmoke(t,e,n,i,s,a=1,r=1){if(this.quality!=="potato")for(let c=0;c<n;c++){const l=this.smokePuffs[this.nextSmoke];this.nextSmoke=(this.nextSmoke+1)%yd,l.sprite.position.copy(t).addScaledVector(e,.05+Math.random()*.09),l.velocity.copy(e).multiplyScalar((.3+Math.random()*.55)*r).add(this.tmpSmoke.set((Math.random()-.5)*.36,.08+Math.random()*.28,(Math.random()-.5)*.36)),l.maxLife=(.8+Math.random()*.75)*a,l.life=l.maxLife,l.startScale=.07+Math.random()*.06,l.endScale=(.36+Math.random()*.34)*(a<.6?.85:1),l.peakOpacity=s*(.62+Math.random()*.34),l.rise=.1+Math.random()*.16,l.drag=1.5+Math.random()*1,l.phase=Math.random()*Math.PI*2,l.spin=(Math.random()-.5)*.9;const h=l.sprite.material;h.color.setHex(i),h.rotation=Math.random()*Math.PI*2,h.opacity=0,l.sprite.scale.set(l.startScale,l.startScale,1),l.sprite.visible=!0}}update(t){const e=Math.min(Math.max(t,1e-4),.05);if(this.updateProjectiles(e),this.flashTime>0)if(this.flashTime-=e,this.flashTime<=0)this.flashTime=0,this.flashGroup.visible=!1,this.flashCone.visible=!1,this.flashLight.intensity=0;else{const n=Math.min(1,this.flashTime/this.flashDuration),i=1-n,s=.62+.38*Math.random();this.flashLight.intensity=this.flashPeak*Math.pow(n,1.35)*(.55+.45*s);const a=Dt.clamp(this.flashTime/this.flashBurstTime,0,1),r=a*a;this.flashHalo.material.opacity=.62*r;const c=.15*this.flashScale*(1+i*.4);this.flashHalo.scale.set(c,c,1),this.flashCore.material.opacity=Math.min(1,r*1.8);const l=.072*this.flashScale*(.9+i*.35);this.flashCore.scale.set(l,l,1);const h=Math.min(this.flashFrames.length-1,Math.floor(i*this.flashFrames.length));h!==this.flashFrame&&(this.flashFrame=h,this.flashConeMaterial.map=this.flashFrames[h]);const d=this.flashPlumeLen*(.7+.75*i),u=this.flashPlumeWidth*(.72+.62*i),f=this.flashConePositions;f[0]=0,f[1]=-u*.5,f[2]=0,f[3]=d,f[4]=-u*.5,f[5]=0,f[6]=d,f[7]=u*.5,f[8]=0,f[9]=0,f[10]=u*.5,f[11]=0,this.flashCone.geometry.getAttribute("position").needsUpdate=!0;const m=Math.min(1,.5+i*10)*(1-i*i);this.flashConeMaterial.opacity=Math.min(1,m*1.15)*(.82+.18*s),this.flashCone.visible=!0}for(const n of this.impactLights){if(n.time<=0){n.light.intensity!==0&&(n.light.intensity=0);continue}if(n.time-=e,n.time<=0)n.time=0,n.light.intensity=0;else{const i=n.time/n.maxTime;n.light.intensity=n.peak*i*i*(.85+.15*Math.random())}}for(let n=0;n<vs;n++){const i=this.sparks[n],s=n*3;if(i.life<=0){this.sparkColors[s]=0,this.sparkColors[s+1]=0,this.sparkColors[s+2]=0;continue}if(i.life-=e,i.life<=0){this.sparkPositions[s+1]=-50,this.sparkColors[s]=0,this.sparkColors[s+1]=0,this.sparkColors[s+2]=0;continue}i.velocity.y-=i.gravity*e,i.velocity.multiplyScalar(Math.exp(-i.drag*e)),i.position.addScaledVector(i.velocity,e),i.position.y<.008&&(i.position.y=.008,i.velocity.y=Math.abs(i.velocity.y)*.24,i.velocity.x*=.55,i.velocity.z*=.55,i.life=Math.min(i.life,.1)),this.sparkPositions[s]=i.position.x,this.sparkPositions[s+1]=i.position.y,this.sparkPositions[s+2]=i.position.z;const a=Math.max(0,i.life/i.maxLife),r=Math.pow(a,.65),c=Dt.clamp((i.position.distanceTo(this.camera.position)-.12)/.28,0,1),l=a*(.4+2.9*r)*c;this.sparkColors[s]=i.color.r*l,this.sparkColors[s+1]=i.color.g*l*(.42+.58*r),this.sparkColors[s+2]=i.color.b*l*(.18+.82*r*r)}this.sparkGeometry.getAttribute("position").needsUpdate=!0,this.sparkGeometry.getAttribute("color").needsUpdate=!0;for(let n=0;n<_s;n++){const i=this.debris[n],s=n*3;if(i.life<=0){this.debrisAlpha[n]=0,this.debrisPositions[s+1]=-50;continue}if(i.life-=e,i.life<=0){this.debrisAlpha[n]=0,this.debrisPositions[s+1]=-50;continue}i.velocity.y-=i.gravity*e,i.velocity.multiplyScalar(Math.exp(-.55*e)),i.position.addScaledVector(i.velocity,e),i.position.y<.004&&(i.position.y=.004,i.velocity.y=Math.abs(i.velocity.y)*i.bounce,i.velocity.x*=.55,i.velocity.z*=.55,i.velocity.y<.08&&(i.velocity.set(0,0,0),i.life=Math.min(i.life,.4+Math.random()*.4))),this.debrisPositions[s]=i.position.x,this.debrisPositions[s+1]=i.position.y,this.debrisPositions[s+2]=i.position.z,this.debrisColors[s]=i.color.r,this.debrisColors[s+1]=i.color.g,this.debrisColors[s+2]=i.color.b;const a=i.life/i.maxLife;this.debrisAlpha[n]=Math.min(1,a*3.2)*Math.min(1,(1-a)*14+.2)}this.debrisGeometry.getAttribute("position").needsUpdate=!0,this.debrisGeometry.getAttribute("aColor").needsUpdate=!0,this.debrisGeometry.getAttribute("aAlpha").needsUpdate=!0;for(const n of this.smokePuffs){if(n.life<=0)continue;n.life-=e;const i=n.sprite.material;if(n.life<=0){n.sprite.visible=!1,i.opacity=0;continue}n.velocity.multiplyScalar(Math.exp(-n.drag*e)),n.velocity.y+=n.rise*e,n.phase+=e*1.7,n.sprite.position.x+=(n.velocity.x+Math.sin(n.phase)*.045)*e,n.sprite.position.y+=(n.velocity.y+Math.cos(n.phase*.8)*.03)*e,n.sprite.position.z+=(n.velocity.z+Math.sin(n.phase*.6+1.7)*.045)*e;const s=1-n.life/n.maxLife,a=Dt.lerp(n.startScale,n.endScale,Math.sqrt(s));n.sprite.scale.set(a,a,1),i.opacity=n.peakOpacity*Math.sin(Math.min(1,s*4.5)*(Math.PI/2))*(1-s)*(1-s*.25),i.rotation+=n.spin*e}this.casings.update(e)}dispose(){this.tracerTexture.dispose(),this.shellGeometry.dispose(),this.shellMaterial.map?.dispose(),this.shellMaterial.roughnessMap?.dispose(),this.shellMaterial.dispose(),this.decalGeometry.dispose();for(const t of Object.keys(this.decalAssets)){for(const e of this.decalAssets[t])e.map.dispose(),e.normalMap.dispose();for(const e of this.decalMaterials[t])e.dispose()}this.sparkGeometry.dispose(),this.sparkPoints.material.dispose(),this.debrisGeometry.dispose(),this.debrisMaterial.dispose(),this.flashCone.geometry.dispose();for(const t of this.flashFrames)t.dispose();this.flashConeMaterial.dispose(),this.flashHalo.material.map?.dispose(),this.flashHalo.material.dispose(),this.flashCore.material.dispose();for(const t of this.projectiles)t.tracer.geometry.dispose(),t.tracerMaterial.dispose()}}const gM=5,xM=12,Sd=.022,vM=new S(1,0,0),bd=new S(0,1,0);class _M{constructor(t,e){this.scene=t,this.onLand=e}scene;onLand;items=[];tmp=new S;tmpQ=new se;drop(t,e){t.updateWorldMatrix(!0,!0);const n=new Ge().setFromObject(t).getCenter(new S),i=new zt;i.position.copy(n),t.getWorldQuaternion(i.quaternion),t.getWorldScale(i.scale);const s=t.clone(!0);s.visible=!0,s.quaternion.identity(),s.scale.setScalar(1),s.position.copy(t.worldToLocal(n)).negate(),i.add(s),this.scene.add(i);const a=vM.clone().applyQuaternion(i.quaternion),r=new se().setFromUnitVectors(a,a.y<0?bd.clone().negate():bd).multiply(i.quaternion);this.items.push({holder:i,flat:r,velocity:e.clone(),age:0,resting:!1,spin:new S((Math.random()-.5)*5,(Math.random()-.5)*3,(Math.random()-.5)*5)}),this.items.length>gM&&this.items.shift().holder.removeFromParent()}update(t){for(let e=this.items.length-1;e>=0;e--){const n=this.items[e];if(n.age+=t,n.age>xM){n.holder.removeFromParent(),this.items.splice(e,1);continue}if(!n.resting){n.velocity.y-=9.81*t,n.holder.position.addScaledVector(n.velocity,t);const i=this.tmp.copy(n.spin).multiplyScalar(t),s=i.length();s>1e-5&&n.holder.quaternion.premultiply(this.tmpQ.setFromAxisAngle(i.divideScalar(s),s)),n.holder.position.y<Sd&&n.velocity.y<0&&(n.holder.position.y=Sd,n.velocity.y<-1.2&&this.onLand(),n.resting=n.velocity.y>-1.2,n.velocity.set(n.velocity.x*.45,-n.velocity.y*.22,n.velocity.z*.45),n.spin.multiplyScalar(.3))}n.holder.position.y<.12&&n.holder.quaternion.slerp(n.flat,1-Math.exp(-14*t))}}}const MM=new gt(2.9,.16,.08),yM=new gt(3.2,.3,.14);class SM{beam;beamPositions;beamMaterial;dot;dotMaterial;light;enabled=!0;lowRes=!1;axis=new S;toCam=new S;side=new S;mid=new S;start=new S;end=new S;cam=new S;normal=new S(0,0,1);zAxis=new S(0,0,1);constructor(t){this.beamPositions=new Float32Array(12);const e=new Te;e.setAttribute("position",new le(this.beamPositions,3).setUsage(gi)),e.setAttribute("uv",new le(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setIndex([0,1,2,0,2,3]),this.beamMaterial=new Oe({map:sM(32),color:MM,transparent:!0,opacity:.7,blending:nn,depthWrite:!1,side:Pe}),this.beam=new q(e,this.beamMaterial),this.beam.frustumCulled=!1,this.beam.renderOrder=6,this.beam.visible=!1,t.add(this.beam),this.dotMaterial=new Oe({map:oM(128),color:yM,transparent:!0,opacity:.95,blending:nn,depthWrite:!1,depthTest:!1,side:Pe}),this.dot=new q(new we(1,1),this.dotMaterial),this.dot.renderOrder=9,this.dot.frustumCulled=!1,this.dot.visible=!1,t.add(this.dot),this.light=new Si(16720918,0,1.25,2),this.light.position.set(0,-10,0),t.add(this.light)}setEnabled(t){this.enabled=t,t||(this.beam.visible=!1,this.dot.visible=!1,this.light.intensity=0)}setQuality(t){this.light.visible=t==="high",this.lowRes=t==="potato";for(const e of[this.beamMaterial,this.dotMaterial])e.toneMapped=!this.lowRes,e.needsUpdate=!0;t!=="high"&&(this.light.intensity=0)}update(t,e,n,i){if(!this.enabled)return;const{camera:s,elapsed:a}=t,r=.9+.06*Math.sin(a*47+1.1)+.04*Math.sin(a*29.3),c=.04,l=this.start.copy(e).addScaledVector(n,c),h=45;let d;i?(d=Math.max(.05,Math.min(h,i.distance-c)),this.end.copy(l).addScaledVector(n,d)):(d=h,this.end.copy(l).addScaledVector(n,d));const u=1-Dt.clamp((d-18)/34,0,.55);s.getWorldPosition(this.cam);const f=this.axis.copy(this.end).sub(l);this.mid.copy(l).addScaledVector(f,.5),this.toCam.copy(this.cam).sub(this.mid).normalize();const m=this.side.crossVectors(f,this.toCam);m.lengthSq()<1e-10&&m.set(0,1,0).cross(f),m.normalize();const x=this.cam.distanceTo(l),g=this.cam.distanceTo(this.end),p=this.lowRes?7:1,v=Dt.clamp(x*55e-5,.0011,.02)*p,y=Dt.clamp(g*72e-5,.0014,.032)*p,M=this.beamPositions;if(M[0]=l.x-m.x*v,M[1]=l.y-m.y*v,M[2]=l.z-m.z*v,M[3]=this.end.x-m.x*y,M[4]=this.end.y-m.y*y,M[5]=this.end.z-m.z*y,M[6]=this.end.x+m.x*y,M[7]=this.end.y+m.y*y,M[8]=this.end.z+m.z*y,M[9]=l.x+m.x*v,M[10]=l.y+m.y*v,M[11]=l.z+m.z*v,this.beam.geometry.getAttribute("position").needsUpdate=!0,this.beamMaterial.opacity=Math.min(1,.62*u*r*(this.lowRes?1.25:1)),this.beam.visible=!0,i){const T=this.normal.copy(i.normal).normalize();this.dot.position.copy(i.point).addScaledVector(T,.0045),this.dot.quaternion.setFromUnitVectors(this.zAxis,T),this.dot.rotateZ(a*.7);const E=Dt.clamp(i.distance/.55,.32,1),R=Dt.clamp(.02+i.distance*.0016,.022,.1)*(.95+.05*r)*E*(this.lowRes?5.5:1);this.dot.scale.set(R,R,1);const C=Math.abs(T.dot(this.toCam.copy(this.cam).sub(i.point).normalize()));this.dotMaterial.opacity=(.35+.6*Math.pow(C,.6))*(.8+.2*u)*r,this.dot.visible=!0;const _=Dt.clamp((i.distance-.25)/1.4,0,1);this.light.position.copy(i.point).addScaledVector(T,.06),this.light.intensity=.34*u*r*_}else this.dot.visible=!1,this.light.intensity=0}getBeam(t,e){return!this.enabled||!this.beam.visible?!1:(t.copy(this.start),e.copy(this.end),!0)}dispose(){this.beam.geometry.dispose(),this.beamMaterial.map?.dispose(),this.beamMaterial.dispose(),this.dot.geometry.dispose(),this.dotMaterial.map?.dispose(),this.dotMaterial.dispose()}}const wc=["optic","muzzle","magazine","underbarrel","side"],wd={optic:"Optic",muzzle:"Muzzle",magazine:"Magazine",underbarrel:"Underbarrel",side:"Side rail"},Ui=["light","combo"],yi={g17:{id:"g17",name:"G17",kind:"Pistol",auto:!1,pellets:1,reloadStyle:"swap",pitch:1,stats:{magSize:17,reserve:68,rpm:535,recoil:1,spread:1,aimTime:1,mobility:1,loudness:1,flash:1,reload:1.6,zoom:1},slots:{optic:["reddot"],muzzle:["comp","suppressor"],magazine:["extmag"]}},mp5:{id:"mp5",name:"MP5SD",kind:"Suppressed submachine gun",auto:!0,pellets:1,reloadStyle:"mag",pitch:1.06,stats:{magSize:30,reserve:120,rpm:700,recoil:.4,spread:1.1,aimTime:1.05,mobility:.97,loudness:.3,flash:.08,reload:2,zoom:1},slots:{optic:["reddot","holo","scope2"],side:Ui}},ak47:{id:"ak47",name:"AK-47",kind:"Assault rifle",auto:!0,pellets:1,reloadStyle:"mag",pitch:.79,stats:{magSize:30,reserve:120,rpm:600,recoil:.95,spread:.88,aimTime:1.3,mobility:.9,loudness:1.28,flash:1.4,reload:2.4,zoom:1},slots:{muzzle:["comp","suppressor"],side:Ui}},akt:{id:"akt",name:"AK Tactical",kind:"Assault rifle",auto:!0,pellets:1,reloadStyle:"mag",pitch:.82,stats:{magSize:30,reserve:150,rpm:640,recoil:.86,spread:.8,aimTime:1.2,mobility:.93,loudness:1.25,flash:1.3,reload:2.2,zoom:1},slots:{muzzle:["comp","suppressor"],underbarrel:["vgrip","agrip"],side:Ui}},aug:{id:"aug",name:"AUG A1",kind:"Bullpup rifle, 1.5x scope",auto:!0,pellets:1,reloadStyle:"mag",pitch:.92,stats:{magSize:30,reserve:150,rpm:700,recoil:.56,spread:.72,aimTime:1.2,mobility:.95,loudness:1.15,flash:1.1,reload:2.6,zoom:1.5},slots:{muzzle:["suppressor"],side:Ui}},garand:{id:"garand",name:"M1 Garand",kind:"Battle rifle",auto:!1,pellets:1,reloadStyle:"clip",pitch:.72,stats:{magSize:8,reserve:56,rpm:280,recoil:1.6,spread:.35,aimTime:1.4,mobility:.87,loudness:1.4,flash:1.5,reload:2.1,zoom:1},slots:{side:Ui}},m4s:{id:"m4s",name:"M4 Super 90",kind:"Semi-auto shotgun",auto:!1,pellets:8,reloadStyle:"shell",pitch:.72,stats:{magSize:7,reserve:35,rpm:190,recoil:1.75,spread:18,aimTime:1.25,mobility:.91,loudness:1.35,flash:1.6,reload:.55,zoom:1},slots:{optic:["reddot","holo"],side:Ui}},r870:{id:"r870",name:"Model 870",kind:"Pump shotgun",auto:!1,pellets:8,reloadStyle:"shell",pump:!0,pitch:.7,stats:{magSize:7,reserve:42,rpm:80,recoil:1.9,spread:15,aimTime:1.2,mobility:.93,loudness:1.35,flash:1.6,reload:.5,zoom:1},slots:{side:Ui}}},Bs=["g17","mp5","ak47","akt","aug","garand","m4s","r870"],bM=[{id:"reddot",name:"Micro dot",note:"Open window, fastest to aim",mult:{aimTime:.92}},{id:"holo",name:"Holo sight",note:"Big window with ring reticle",mult:{aimTime:.96,recoil:.97}},{id:"scope2",name:"2x scope",note:"Mid range glass",zoom:2,mult:{aimTime:1.1}},{id:"comp",name:"Compensator",note:"Less climb, louder, more flash",mult:{recoil:.76,loudness:1.12,flash:1.25}},{id:"suppressor",name:"Suppressor",note:"Quiet, hides the flash",mult:{loudness:.3,flash:.08,recoil:.92,aimTime:1.08}},{id:"extmag",name:"Extended mag",note:"Half again the rounds",mult:{magSize:1.5,reload:1.1,mobility:.99}},{id:"vgrip",name:"Vertical grip",note:"Best recoil control",mult:{recoil:.82,aimTime:1.05}},{id:"agrip",name:"Angled grip",note:"Faster aim, some control",mult:{recoil:.92,aimTime:.9}},{id:"light",name:"Weapon light",note:"F to toggle"},{id:"combo",name:"Light + laser",note:"F toggles both, tighter hip fire",mult:{spread:.9}}],ql=Object.fromEntries(bM.map(o=>[o.id,o]));function Du(o,t){const e={};if(!t||typeof t!="object")return e;for(const n of wc){const i=t[n];typeof i=="string"&&yi[o].slots[n]?.includes(i)&&(e[n]=i)}return e}function za(o,t){const e={...yi[o].stats};for(const n of wc){const i=ql[t[n]??""];if(i){for(const[s,a]of Object.entries(i.add??{}))e[s]+=a;for(const[s,a]of Object.entries(i.mult??{}))e[s]*=a;i.zoom&&(e.zoom=i.zoom)}}return e.magSize=Math.round(e.magSize),e}const wM={mp5:{mount:{optic:[0,1.9,.45],muzzle:[0,1.49,4.36],under:[0,1.2,2],side:[-.26,1.5,2.45]},bore:.1,slideTravel:0,eject:[-.25,1.5,.6],ironY:2.09,support:[0,1.24,1.95],magHand:[0,.1,1.12],boltHand:[.3,1.78,2.05]},ak47:{mount:{optic:[0,1.6,0],muzzle:[0,1.17,5.3],under:[0,1,2.3],side:[-.22,1.16,3.05]},bore:.075,slideTravel:0,eject:[-.22,1.35,.9],ironY:1.655,support:[0,.98,2.35],magHand:[0,.05,1.2],boltHand:[.2,1.4,.8]},akt:{mount:{optic:[0,1.5,0],muzzle:[0,1.13,4.95],under:[0,.91,2.35],side:[-.24,1.1,2.7]},bore:.075,slideTravel:.5,eject:[-.22,1.3,.9],ironY:1.565,support:[0,.92,2.1],magHand:[0,.1,1.1],boltHand:[.2,1.35,.8]},aug:{mount:{optic:[0,1.85,0],muzzle:[0,1.15,3.86],under:[0,.8,1.3],side:[-.16,1.15,1.75]},bore:.075,slideTravel:0,eject:[-.3,1.28,-1.95],ironY:1.85,support:[0,.42,1.31],magHand:[0,.1,-1.85],boltHand:[.34,1.3,1]},garand:{mount:{optic:[0,1.6,0],muzzle:[0,1.45,7.2],under:[0,1,2.3],side:[-.24,1.36,4.1]},bore:.08,slideTravel:.9,eject:[-.1,1.6,.9],ironY:1.7,support:[0,.94,2.1],magHand:[0,1.78,.85],boltHand:[0,1.7,.9]},m4s:{mount:{optic:[0,1.46,.9],muzzle:[0,1.24,5.68],under:[0,.9,3],side:[-.2,1.02,3.75]},bore:.125,slideTravel:.75,eject:[-.2,1.25,1.2],ironY:1.525,support:[0,.8,2.6],magHand:[0,.66,1.15],boltHand:[0,.7,1.15]},r870:{mount:{optic:[0,1.35,.5],muzzle:[0,1.28,6.1],under:[0,.8,3],side:[-.17,.95,4.75]},bore:.12,slideTravel:.55,eject:[-.2,1.2,1.1],ironY:1.385,support:[0,.68,3.1],magHand:[0,.62,.95],boltHand:[0,.62,.95]}},Cs=new Map;async function EM(o,t){const e=new Wa,n=new _u,i=["parts",...Bs.filter(a=>a!=="g17")];let s=0;return await Promise.all(i.map(async a=>{if(Cs.has(a))return;const r=`./models/guns/${a}`,[c,l]=await Promise.all([e.loadAsync(`${r}.glb`),a==="parts"?n.loadAsync(`${r}.webp`):null]),h=new Set;l?(l.flipY=!1,l.anisotropy=4,h.add(l)):c.scene.traverse(d=>{if(!(d instanceof q))return;const u=d.material;u.envMap=o,u.envMapIntensity=.75;for(const f of[u.map,u.normalMap,u.roughnessMap,u.metalnessMap,u.alphaMap,u.emissiveMap])f&&(f.anisotropy=4,h.add(f))}),Cs.set(a,{parts:new Map(c.scene.children.map(d=>[d.name,d])),mask:l,textures:[...h]}),t?.(++s/i.length)})),[...Cs.values()].flatMap(a=>a.textures)}function TM(o){const t=Cs.get(o);if(!t?.mask)throw new Error(`guns: ${o} has no mask`);return t.mask}function Br(o,t){return!!Cs.get(o)?.parts.has(t)}function Os(o,t,e){const n=Cs.get(o)?.parts.get(t);if(!n)throw new Error(`guns: ${o} has no part ${t}`);const i=new zt;return i.name=t,i.position.copy(n.position),n.traverse(s=>{if(!(s instanceof q))return;const a=new q(s.geometry,e?e[s.material.name]??e.black:s.material);a.name=`${t}_${s.material.name}`,i.add(a)}),i}let Or=null;function AM(o){if(!Or){const t=e=>{const n=document.createElement("canvas");n.width=n.height=128;const i=n.getContext("2d");if(i.strokeStyle=i.fillStyle="#ff2a1c",i.shadowColor="#ff2a1c",i.shadowBlur=5,i.beginPath(),i.arc(64,64,e?4:11,0,7),i.fill(),e){i.lineWidth=2.5,i.beginPath(),i.arc(64,64,44,0,7),i.stroke();for(let s=0;s<4;s++)i.save(),i.translate(64,64),i.rotate(s*Math.PI/2),i.fillRect(44,-2,12,4),i.restore()}return new We(n)};Or={dot:t(!1),ring:t(!0)}}return Or[o]}function zr(o,t,e,n){const i=new q(new we(t,t),new Oe({map:AM(o),color:new gt(1.6,1.6,1.6),transparent:!0,depthWrite:!1,blending:nn,side:Pe,toneMapped:!1}));return i.position.set(0,e,n),i.renderOrder=8,i.name="reticle",i}function Ed(o,t,e,n){const i=new q(new we(o,t),new Oe({color:7317704,transparent:!0,opacity:.02,depthWrite:!1,side:Pe}));return i.position.set(0,e,n),i.renderOrder=7,i}const RM={reddot:.4,reddot_low:.22,holo:.4,scope2:.4,scope4:.43,scope8:.5};function Nu(o,t,e=!1,n=null){if(n){const l=zr("dot",.045,2.2,.3);return n.add(l),{group:n,axis:0,reticle:l}}const i=o==="reddot"&&e?"reddot_low":o,s=Os("parts",i,t),a=RM[i];if(o.startsWith("scope"))return{group:s,axis:a,reticle:null};const r=o==="holo",c=r?zr("ring",.15,a,.24):zr("dot",.045,a,.08);return s.add(r?Ed(.36,.41,.385,.38):Ed(.25,.28,a,.14),c),{group:s,axis:a,reticle:c}}const CM={suppressor:["suppressor",1.65],comp:["comp",.55],choke:["choke",.36]},Td=.085;function Uu(o,t,e,n=1.65){const[i,s]=CM[o??""]??["birdcage",.4],a=Math.min(s,n),r=Os("parts",i,t);return r.scale.set(e/Td,e/Td,a/s),{group:r,length:a}}function PM(o,t){return{group:Os("parts",o,t),lens:new S(-.11,0,.56),laser:new S(-.11,.19,.3)}}const Bt=512;let va=null,ho=null;function ku(o){let t=o;return()=>(t=t*16807%2147483647)/2147483647}function Yl(o,t){const e=document.createElement("canvas");e.width=e.height=Bt;const n=e.getContext("2d"),i=n.createImageData(Bt,Bt);for(let a=0;a<Bt;a++)for(let r=0;r<Bt;r++)i.data.set([...o(r,a),255],(a*Bt+r)*4);n.putImageData(i,0,0);const s=new We(e);return s.wrapS=s.wrapT=sn,s.repeat.set(t,t),s.anisotropy=4,s.channel=1,s}function LM(o,t,e,n){for(const[i,s]of t)for(let a=-Math.ceil(e);a<=e;a++)for(let r=-Math.ceil(e);r<=e;r++){const c=Math.hypot(r,a)/e;if(c>=1)continue;const l=(Math.floor(s+a)+Bt)%Bt*Bt+(Math.floor(i+r)+Bt)%Bt;o[l]=Math.max(o[l],n*(1-c*c))}}function Fu(o,t,e){const n=new Float32Array(Bt*Bt);let i=.5,s=0;for(let a=0;a<e;a++,t*=2,i*=.55){const r=Float32Array.from({length:t*t},o);s+=i;for(let c=0;c<Bt;c++){const l=c/Bt*t,h=Math.floor(l),d=(l-h)**2*(3-2*(l-h));for(let u=0;u<Bt;u++){const f=u/Bt*t,m=Math.floor(f),x=(f-m)**2*(3-2*(f-m)),g=(y,M)=>r[M%t*t+y%t],p=g(m,h)+(g(m+1,h)-g(m,h))*x,v=g(m,h+1)+(g(m+1,h+1)-g(m,h+1))*x;n[c*Bt+u]+=(p+(v-p)*d)*i}}}return n.map(a=>Math.min(1,Math.max(0,(a/s-.5)*2.1+.5)))}function Ad(o,t,e){const n=new Float32Array(Bt*Bt);for(let i=0;i<t+e;i++){const s=i<t,a=s?(o()-.5)*.35:o()*Math.PI,r=s?40+o()*220:8+o()*46,c=.35+o()*.65;let l=o()*Bt,h=o()*Bt;const d=(o()-.5)*.004;for(let u=0;u<r;u++){const f=Math.sin(Math.PI*u/r),m=(Math.floor(h)%Bt+Bt)%Bt*Bt+(Math.floor(l)%Bt+Bt)%Bt;n[m]=Math.max(n[m],c*f),l+=Math.cos(a+d*u),h+=Math.sin(a+d*u)}}return n}function Hr(o,t,e,n,i,s,a){const r=(c,l)=>o[(l+Bt)%Bt*Bt+(c+Bt)%Bt];return{normal:Yl((c,l)=>[128+(r(c-1,l)-r(c+1,l))*t,128+(r(c,l-1)-r(c,l+1))*t,255],e),rough:Yl((c,l)=>[s[l*Bt+c]*255,n+(r(c,l)-.5)*i,a[l*Bt+c]*255],e)}}function IM(){if(va)return va;const o=ku(7),t=Fu(o,6,5),e=Ad(o,70,150),n=Ad(o,16,130),i=new Float32Array(Bt*Bt).map((c,l)=>.42+o()*.22-e[l]*.4),s=new Float32Array(Bt*Bt).map(()=>o()*.15);LM(s,Array.from({length:6e3},()=>[o()*Bt,o()*Bt]),5,1);const a=32,r=new Float32Array(Bt*Bt).map((c,l)=>{const h=l%Bt/Bt*a,d=Math.floor(l/Bt)/Bt*a,u=Math.abs((h+d)%1-.5)*2,f=Math.abs(((h-d)%1+1)%1-.5)*2;return Math.min(1,Math.min(1-u,1-f)*1.7)});return va={metal:Hr(i,70,.9,205,80,e,t),polymer:Hr(s,70,1.6,215,50,n,t),grip:Hr(r,200,1.2,215,50,n,t)},va}function Rd(){if(ho)return ho;const o=ku(31),t=Fu(o,3,3),e=new Float32Array(Bt*Bt);for(let i=0;i<5200;i++){const s=Math.floor(o()*Bt),a=Math.floor(o()*Bt),r=12+o()*90,c=.15+o()*.5;for(let l=0;l<r;l++){const h=s*Bt+(a+l)%Bt;e[h]=Math.max(e[h],c*Math.sin(Math.PI*l/r))}}const n=Math.PI*2/Bt;return ho=Yl((i,s)=>{const a=s*n+(t[s*Bt+i]-.5)*.9,r=.5+.3*Math.sin(a*11)+.2*Math.sin(a*29+1.3),c=(.6+r*.4)*(1-e[s*Bt+i]*.6)*(.85+t[s*Bt+i]*.3);return[158*c,70*c*(.86+r*.2),27*c]},.45),ho.colorSpace=Ee,ho}function DM(o,t,e){const n=new At({...t,aoMap:o,aoMapIntensity:1}),i={wearColor:{value:new gt(e.color)},wearAmount:{value:e.amount},wearMetal:{value:e.metal}};return n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.fragmentShader=s.fragmentShader.replace("void main() {",`uniform vec3 wearColor;
uniform float wearAmount;
uniform float wearMetal;
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 gunMask = texture2D(aoMap, vAoMapUv).rgb;
        vec3 fine = texture2D(roughnessMap, vRoughnessMapUv).rgb;
        vec3 broad = texture2D(roughnessMap, vRoughnessMapUv.yx * 0.21).rgb;
        // The edge mask saturates on thin raised parts: only the band is an edge.
        float edge = smoothstep(0.3, 0.52, gunMask.g) * (1.0 - smoothstep(0.76, 0.92, gunMask.g));
        float chip = broad.b * 0.62 + fine.b * 0.38;
        float worn = smoothstep(0.5, 0.78, edge * 0.62 + chip * 0.55) * edge * wearAmount;
        // Handling scratches come in patches, never evenly.
        worn = max(worn, fine.r * smoothstep(0.46, 0.72, broad.b) * 0.5 * wearAmount);
        float grime = gunMask.b * gunMask.b * (0.45 + 0.5 * broad.b);
        diffuseColor.rgb *= mix(0.4, 1.0, gunMask.r) * (0.84 + 0.32 * broad.b);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.026, 0.023, 0.018), grime * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, wearColor, worn);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        // Oily finger marks and dry patches.
        roughnessFactor = clamp(roughnessFactor + (broad.b - 0.5) * 0.26 + (fine.b - 0.5) * 0.1, 0.05, 1.0);
        roughnessFactor = clamp(mix(roughnessFactor, 0.34, worn * wearMetal) + grime * 0.3, 0.05, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor * (1.0 - grime * 0.8), 0.9, worn * wearMetal);`)},n.customProgramCacheKey=()=>"gun",n}function NM(o,t,e){const n=IM(),i=(h,d,u,f,m,x,g,p=null)=>DM(o,{color:h,roughness:d,metalness:u,map:p,envMap:t,envMapIntensity:f,normalMap:n[m].normal,normalScale:new dt(x,x),roughnessMap:n[m].rough},g),s={color:new gt(e.receiver).lerp(new gt(9276552),.72).getHex(),amount:.85,metal:1},a={color:8223864,amount:.9,metal:1},r={color:new gt(e.furniture).lerp(new gt(9210500),.32).getHex(),amount:.7,metal:0},c={color:0,amount:0,metal:0},l=e.steel??2763307;return{receiver:i(e.receiver,.6,.6,.5,"metal",.35,s),furniture:i(e.furniture,.8,0,.26,"polymer",.5,r),steel:i(l,.52,.8,.6,"metal",.3,a),blued:i(1514016,.27,.95,1.05,"metal",.1,{...a,amount:.7}),black:i(1776412,.64,.35,.36,"metal",.35,{...a,amount:.5}),rubber:i(1184274,.95,0,.14,"grip",.9,c),bright:i(8750730,.38,1,.7,"metal",.25,{color:3947321,amount:.5,metal:0}),brass:i(11041844,.36,.95,.65,"metal",.15,{color:6178079,amount:.4,metal:0}),copper:i(9654574,.38,.95,.6,"metal",.15,c),glass:i(1451054,.05,1,.55,"metal",0,c),red:i(11020314,.5,0,.35,"polymer",.2,c),clear:i(5917230,.34,0,.6,"polymer",.12,{color:9075288,amount:.5,metal:0}),mark:i(7039590,.6,.5,.45,"metal",.3,c),wood:e.black?i(1513498,.8,0,.26,"polymer",.55,r):i(16777215,.42,0,.55,"metal",.08,{color:9067060,amount:.7,metal:0},Rd()),checker:e.black?i(1184532,.9,0,.2,"grip",.9,c):i(11901586,.6,0,.35,"grip",1,{color:9067060,amount:.6,metal:0},Rd()),paint:i(11119010,.8,0,.2,"metal",.2,c),paintred:i(11019290,.8,0,.2,"metal",.2,c)}}const UM={receiver:2566184,furniture:2039584},Pa=.1,Bu=new S(0,-.06,-.045);function Qn(o,t,e){return new S(-o*Pa,t*Pa,-e*Pa).add(Bu)}let kM=null;function Ou(o){return kM??=NM(TM("parts"),o,UM)}function go(o,t,e,n,i){const s=new he;return s.name=t,s.position.set(e,n,i),o.add(s),s}function zu(o){o.traverse(t=>{if(!(t instanceof q))return;const e=t.material.transparent;t.castShadow=!1,t.receiveShadow=!e})}function FM(o,t){o.updateMatrixWorld(!0);const e=o.matrixWorld.clone().invert(),n=new Map,i=[],s=a=>{if(!t.includes(a)){if(a instanceof q&&!a.material.transparent&&(i.push(a),BM(a,o))){const r=n.get(a.material)??[];r.push(a.geometry.clone().applyMatrix4(new qt().multiplyMatrices(e,a.matrixWorld))),n.set(a.material,r)}for(const r of a.children)s(r)}};s(o);for(const a of i)a.removeFromParent();for(const[a,r]of n){const c=Mo(r,!1);for(const h of r)h.dispose();if(!c)throw new Error("guns: static merge failed");const l=new q(c,a);l.userData.own=!0,o.add(l)}}function BM(o,t){for(let e=o;e&&e!==t;e=e.parent)if(!e.visible)return!1;return!0}function Hu(o){o.traverse(t=>{t instanceof q&&((t.userData.own||t.material instanceof Oe)&&t.geometry.dispose(),t.material instanceof Oe&&t.material.dispose())})}function Gu(o,t,e){const n=Ou(e),i=wM[o],s=yi[o].reloadStyle,a=E=>Os(o,E),r=new zt;r.name=`gun_${o}`,r.scale.setScalar(Pa),r.rotation.y=Math.PI,r.position.copy(Bu);const c=Br(o,"slide")?a("slide"):new zt,l=a(s==="shell"?"shell":"mag");s!=="mag"&&l.position.set(0,i.magHand[1]+(s==="shell"?.16:-.6),i.magHand[2]);const h=a("trigger");r.add(a("body"),c,l,h);const{optic:d,muzzle:u,under:f,side:m}=i.mount;let x=i.ironY,g=null;if(t.optic){const E=t.optic==="reddot"&&Br(o,"optic")?a("optic"):null,R=Nu(t.optic,n,!1,E);E||R.group.position.set(...d),r.add(R.group),x=E?OM:d[1]+R.axis,g=R.reticle}let p=0;if(t.muzzle==="suppressor"&&Br(o,"suppressor"))r.add(a("suppressor")),p=zM;else if(t.muzzle){const E=Uu(t.muzzle,n,i.bore);E.group.position.set(...u),r.add(E.group),p=E.length}if(t.underbarrel){const E=Os("parts",t.underbarrel,n);E.position.set(...f),r.add(E)}const v=new S(...m),y=v.clone();if(t.side){const E=PM(t.side,n);E.group.position.set(...m),r.add(E.group),v.add(E.lens),y.add(E.laser)}FM(r,[c,l,h]),s!=="mag"&&(l.visible=!1),zu(r);const M=t.underbarrel==="vgrip"||o==="aug",T=t.underbarrel==="vgrip"?Qn(f[0],f[1]-.42,f[2]):Qn(...i.support);return{id:o,loadout:t,stats:za(o,t),root:r,slide:c,slideTravel:i.slideTravel,magazine:l,triggerPivot:h,muzzle:go(r,"muzzle",u[0],u[1],u[2]+p+.08),flashlightLens:go(r,"lens",v.x,v.y,v.z),laserEmitter:go(r,"laser",y.x,y.y,y.z),ejectPort:go(r,"eject",...i.eject),sightY:Qn(0,x,0).y,reticle:g,hasLight:!!t.side,hasLaser:t.side==="combo",long:!0,support:T,magHand:Qn(...i.magHand),verticalGrip:M,boltHand:Qn(...i.boltHand),magWell:new S(0,s==="mag"?.9:l.position.y,i.magHand[2]),magRake:s==="mag"?.1:0,dispose:()=>Hu(r)}}const OM=2.2,zM=1.87,HM=new S(-.015,-.042,-.006);function Vu(o,t,e){const n=Ou(e),i=[],s=o.root,a=o.slide.userData.baseZ??=o.slide.position.z;o.slide.position.z=a;const r=(m,x=!1)=>{s.add(m),zu(m),x&&(s.updateMatrixWorld(!0),o.slide.attach(m)),i.push(m)},c=o.muzzle.position.clone();let l=null,h=.0625;if(t.optic){const m=Nu(t.optic,n,!0);m.group.position.set(0,uo.slideTop,uo.opticZ),h=Qn(0,uo.slideTop+m.axis,0).y,l=m.reticle,r(m.group,!0)}if(t.muzzle){const m=Uu(t.muzzle,n,.05,1.3);m.group.position.set(0,c.y,c.z-.1),c.z+=m.length,r(m.group)}o.magazine.geometry.computeBoundingBox();const d=o.magazine.geometry.boundingBox.clone().applyMatrix4(o.magazine.matrix);if(t.magazine){const m=Os("parts","pistol_mag",n);m.position.set(0,d.min.y,d.min.z+.27),m.rotation.x=uo.magTilt,r(m),o.magazine.attach(m)}const u=go(s,"fitted_muzzle",c.x,c.y,c.z),f=new he;return f.position.set(-.15,1.188,.26),o.slide.add(f),i.push(u,f),{id:"g17",loadout:t,stats:za("g17",t),root:s,slide:o.slide,slideTravel:.36,magazine:o.magazine,triggerPivot:o.triggerPivot,muzzle:u,flashlightLens:o.flashlightLens,laserEmitter:o.laserEmitter,ejectPort:f,sightY:h,reticle:l,hasLight:!0,hasLaser:!0,long:!1,support:HM.clone(),verticalGrip:!1,magHand:Qn(0,d.min.y+.1,d.min.z+.27),boltHand:new S,magWell:new S(0,d.max.y,d.max.z-.2),magRake:Math.tan(uo.magTilt),dispose:()=>{for(const m of i)m.removeFromParent(),Hu(m)}}}const uo={slideTop:1.2,opticZ:-.62,magTilt:.2},Cd={high:2e3,balanced:1100,potato:450},Pd=12,Ld=3.3,Id=12;function GM(o){let t=o>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}class VM{points;geometry;material;maxCount;constructor(t){this.maxCount=Cd.high;const e=GM(1592643671),n=new Float32Array(this.maxCount*3),i=new Float32Array(this.maxCount*3),s=new Float32Array(this.maxCount),a=new Float32Array(this.maxCount);for(let r=0;r<this.maxCount;r++){n[r*3]=(e()-.5)*Pd,n[r*3+1]=e()*Ld,n[r*3+2]=(e()-.5)*Id,i[r*3]=e(),i[r*3+1]=e(),i[r*3+2]=e();const c=e(),l=e();c<.68?(a[r]=0,s[r]=.0032+l*l*.0095):c<.86?(a[r]=1,s[r]=.007+l*.012):(a[r]=2,s[r]=.0055+l*.009)}this.geometry=new Te,this.geometry.setAttribute("position",new le(n,3)),this.geometry.setAttribute("aSeed",new le(i,3)),this.geometry.setAttribute("aSize",new le(s,1)),this.geometry.setAttribute("aKind",new le(a,1)),this.geometry.boundingSphere=new Ln(new S(0,1.7,0),13),this.material=new Je({transparent:!0,depthWrite:!1,depthTest:!0,blending:nn,uniforms:{uTime:{value:0},uCamPos:{value:new S},uWake:{value:new S},uBox:{value:new S(Pd,Ld,Id)},uPointScale:{value:520},uAmbient:{value:.022},uFlashPos:{value:new S},uFlashDir:{value:new S(0,0,-1)},uFlashColor:{value:new gt(1,1,1)},uFlashOn:{value:1},uFlashRange:{value:16},uCosInner:{value:.996},uCosOuter:{value:.896},uLaserPos:{value:new S},uLaserDir:{value:new S(0,0,-1)},uLaserColor:{value:new gt(4.4,.34,.15)},uLaserLen:{value:20},uLaserOn:{value:1}},vertexShader:`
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
          // The gun sits by the lens, so motes at arm's length would all flare red.
          float laserNear = smoothstep(0.9, 2.4, dist);
          light += uLaserColor * (uLaserOn * laserNear * (core + 0.22 * mist) * albedo);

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
            p.y *= 2.3; // squeeze rather than stretch: the sprite square would clip it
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
      `}),this.points=new Fa(this.geometry,this.material),this.points.name="dust_field",this.points.frustumCulled=!1,this.points.renderOrder=5,this.points.matrixAutoUpdate=!1,t.add(this.points),this.setQuality("high")}setQuality(t){const e=Math.min(this.maxCount,Cd[t]);this.geometry.setDrawRange(0,e)}update(t,e,n,i,s){const a=this.material.uniforms;a.uTime.value=s,t.getWorldPosition(a.uCamPos.value),a.uWake.value.copy(i),a.uPointScale.value=t.projectionMatrix.elements[5]*e*.5,a.uFlashOn.value=n.flashOn?1:0,a.uFlashPos.value.copy(n.flashPos),a.uFlashDir.value.copy(n.flashDir),a.uFlashColor.value.copy(n.flashColor),a.uCosInner.value=n.cosInner,a.uCosOuter.value=n.cosOuter,a.uLaserOn.value=n.laserOn?1:0,a.uLaserPos.value.copy(n.laserStart),a.uLaserDir.value.copy(n.laserDir),a.uLaserLen.value=n.laserLen}dispose(){this.geometry.dispose(),this.material.dispose()}}const xi=.029,La=.057,Wu=.022,WM=xi+La+Wu,XM=.72,Dd=[.12,-.34,.62,-.78,.92,-.55,.36,-.2];function $n(o){return o<0?0:o>1?1:o}function ki(o,t,e){return o+(t-o)*e}const _a=new S(.082,-.072,-.2),Ma={x:0,y:.1,z:.2},qM=-.205,YM=new S(.092,-.182,-.2),jM={x:.012,y:.062,z:.075},KM=-.185,Nd=.42,Ud=58;function Fe(o,t,e){const n=$n((o-t)/(e-t));return n*n*(3-2*n)}const fo={dropY:-.58,dropZ:.03,dropPitch:.42,dropYaw:.08,dropRoll:-.3},$M={grab:.13,release:.15,out:.24,fresh:.35,below:.53,seat:.61,bolt:.8,early:.84},ZM={grab:.2,release:.15,out:.22,fresh:.24,below:.48,seat:.57,bolt:.72,early:.8},Gr=new S(.055,-.045,-.25),Vr={x:.3,y:.3,z:-.3},ya=.32,QM=new S(1,0,0);class JM{weaponRoot=new zt;gunPivot=new zt;arms;magazineSize=17;reserveMax=68;ammo=17;reserve=68;flashlightOn=!0;laserOn=!0;isReloading=!1;reloadTime=0;reloadProgress=0;shotsFired=0;dryFires=0;lastShotStrength=1;onShotFired;onDryFire;camera;rig;physics;audio;ballistics;pistol;gun;def;stats;carried=new Map;built=new Map;raise=1;probeEvery=1;probeTick=0;aimDistance=60;laserHit=null;tip=0;supportHand=new S;magBase=new S;magBaseQuat=new se;droppedMags;handFrom="under";handTo="under";handMix=0;handBack=ya;handLast=new S;spotLight;fillLight;laser;dust;renderHeightPx=800;dustFlashPos=new S;dustFlashDir=new S;dustLaserA=new S;dustLaserB=new S;dustLaserDir=new S;dustCamPrev=new S;dustWake=new S;dustWakeTarget=new S;dustCamInit=!1;dustLight={flashOn:!0,flashPos:new S,flashDir:new S(0,0,-1),flashColor:new gt(1,1,1),cosInner:.996,cosOuter:.896,laserOn:!0,laserStart:new S,laserDir:new S(0,0,-1),laserLen:20};lensGlow;lensGlowMaterial;kickBack=new be(0,290,24,1);kickPitch=new be(0,220,21,1);kickYaw=new be(0,190,19,1);kickRoll=new be(0,210,20,1);triggerSpring=new be(0,520,30,1);cooldown=0;fireBuffer=0;triggerHold=0;elapsed=0;slideBase=new S;slideCycleTimer=-1;slideLocked=!1;ejectedThisCycle=!1;reloadRounds=0;reloadTotal=1;burstIndex=0;lastShotAt=-10;reloadEmpty=!1;reloadReleased=!1;reloadDropped=!1;reloadSeated=!1;reloadBolted=!1;tmpV1=new S;tmpV2=new S;tmpLaserDir=new S;tmpQuat=new se;tmpBody=new qt;tmpEye=new S;tmpAimPoint=new S;tmpPortPos=new S;tmpPortRight=new S;tmpPortForward=new S;constructor(t,e,n,i,s,a,r,c){this.camera=e,this.rig=n,this.physics=i,this.audio=s,this.ballistics=a,this.pistol=r,this.weaponRoot.name="weapon_root",this.weaponRoot.rotation.order="YXZ",e.add(this.weaponRoot),this.gunPivot.name="gun_pivot",this.gunPivot.rotation.order="YXZ",this.weaponRoot.add(this.gunPivot),this.arms=c,this.weaponRoot.add(this.arms.root),this.arms.setMount(new S,new se),this.spotLight=new yu(15003647,Ud,30,.46,.82,2),this.spotLight.castShadow=!0,this.spotLight.shadow.mapSize.set(1024,1024),this.spotLight.shadow.camera.near=.14,this.spotLight.shadow.camera.far=24,this.spotLight.shadow.bias=-45e-5,this.spotLight.shadow.normalBias=.022,this.spotLight.shadow.radius=2.2,this.spotLight.shadow.camera.updateProjectionMatrix(),this.fillLight=new Si(10335176,.05,2.6,2),this.fillLight.position.set(.1,.16,.1),e.add(this.fillLight);const l=Xl(96);this.lensGlowMaterial=new Hi({map:l,color:new gt(1.2,1.45,1.8),transparent:!0,opacity:.42,depthWrite:!1,blending:nn}),this.lensGlow=new ws(this.lensGlowMaterial),this.lensGlow.scale.set(.06,.06,1),this.lensGlow.renderOrder=7,this.laser=new SM(t),this.dust=new VM(t),this.droppedMags=new _M(t,()=>this.audio.magDrop()),this.equip("g17",{}),this.raise=1}equip(t,e){const n=this.gun;n&&(this.carried.set(n.id,{ammo:this.ammo,reserve:this.reserve}),this.restoreMag(),this.gunPivot.remove(n.root),n.id==="g17"&&n.dispose());const i=t==="g17"?Vu(this.pistol,e,this.pistol.environment):this.builtGun(t,e);this.gun=i,this.def=yi[t],this.stats=i.stats,this.gunPivot.add(i.root),this.slideBase.copy(i.slide.position),this.magBase.copy(i.magazine.position),this.magBaseQuat.copy(i.magazine.quaternion),this.magazineSize=i.stats.magSize,this.reserveMax=i.stats.reserve;const s=this.carried.get(t);this.ammo=Math.min(s?.ammo??this.magazineSize,this.magazineSize),this.reserve=Math.min(s?.reserve??this.reserveMax,this.reserveMax);const a=i.flashlightLens.position;this.spotLight.position.copy(Qn(a.x,a.y,Math.max(a.z,i.long||e.muzzle?i.muzzle.position.z:a.z))),this.spotLight.target.position.copy(Qn(a.x,a.y,a.z+80)),this.lensGlow.position.set(a.x,a.y,a.z+.06),this.weaponRoot.add(this.spotLight,this.spotLight.target),i.root.add(this.lensGlow),this.rig.adsZoom=i.stats.zoom,this.rig.adsTime=i.stats.aimTime,this.handBack=ya,this.isReloading=!1,this.reloadProgress=0,this.slideLocked=this.ammo===0&&this.def.reloadStyle!=="shell",this.slideCycleTimer=-1,this.cooldown=Nd*.8,this.fireBuffer=0,this.raise=0,this.syncLightVisuals()}builtGun(t,e){const n=JSON.stringify(e),i=this.built.get(t);if(i?.key===n)return i.gun;i?.gun.dispose();const s=Gu(t,e,this.pistol.environment);return this.built.set(t,{key:n,gun:s}),s}prebuild(t){return Bs.flatMap(e=>e==="g17"||e===this.gun.id?[]:[this.builtGun(e,t[e]).root])}get gunId(){return this.gun.id}get hasLight(){return this.gun.hasLight}get lightLit(){return this.spotLight.intensity>0}get hasLaser(){return this.gun.hasLaser}get zoom(){return this.stats.zoom}get scopeBlend(){return this.gun.stats.zoom>1?Fe(this.rig.adsBlend,.72,.92):0}getAdsRequest(t,e,n){return this.isReloading||!t.isMouseDown(2)?0:1}getSpeedScale(t){const e=this.stats.mobility;return this.isReloading?.86*e:t?.64*e:e}get reloadFraction(){return this.isReloading?this.reloadProgress:0}get canReload(){return!this.isReloading&&this.ammo<this.magazineSize&&this.reserve>0}toggleLight(){this.gun.hasLight&&(this.flashlightOn=!this.flashlightOn,this.laserOn=this.flashlightOn,this.syncLightVisuals(),this.audio.flashlightClick())}update(t,e){const n=Math.min(Math.max(t,1e-4),.05);this.elapsed+=n,this.cooldown=Math.max(0,this.cooldown-n),this.triggerHold=Math.max(0,this.triggerHold-n),e.wasPressed("KeyF")&&this.toggleLight(),e.wasPressed("KeyR")&&this.tryStartReload(),this.isReloading&&this.updateReload(n,e),this.raise=Math.min(1,this.raise+n/Nd),this.kickBack.step(n,0),this.kickPitch.step(n,0),this.kickYaw.step(n,0),this.kickRoll.step(n,0),this.updatePose(n),this.updateSlideAndTrigger(n),this.weaponRoot.updateMatrix(),this.arms.pose(this.tmpBody.copy(this.weaponRoot.matrix).invert(),this.updateSupportHand(n),this.handFrom,this.handTo,this.handMix),this.droppedMags.update(n),this.camera.updateMatrixWorld(!0),e.wasPressed("Mouse0")||this.def.auto&&this.ammo>0&&e.isMouseDown(0)?this.fireBuffer=.14:this.fireBuffer=Math.max(0,this.fireBuffer-n),this.fireBuffer>0&&this.cooldown<=0&&!this.isReloading&&(this.fireBuffer=0,this.ammo>0?this.shoot():(this.cooldown=.19,this.triggerHold=.07,this.dryFires+=1,this.audio.dryFire(),this.onDryFire?.())),this.updateLaser(),this.gun.reticle&&(this.gun.reticle.visible=this.rig.adsBlend>.6),this.gunPivot.visible=this.arms.root.visible=this.scopeBlend<.6,this.updateDust(n)}setRenderHeight(t){t>0&&(this.renderHeightPx=t)}updateDust(t){if(this.spotLight.getWorldPosition(this.dustFlashPos),this.spotLight.target.getWorldPosition(this.dustLaserA),this.dustFlashDir.copy(this.dustLaserA).sub(this.dustFlashPos).normalize(),this.camera.getWorldPosition(this.tmpV1),this.dustCamInit){const r=1/Math.max(t,.001);this.dustWakeTarget.copy(this.tmpV1).sub(this.dustCamPrev).multiplyScalar(-r*.055);const c=this.dustWakeTarget.length();c>.45&&this.dustWakeTarget.multiplyScalar(.45/c)}else this.dustWakeTarget.set(0,0,0),this.dustCamInit=!0;this.dustCamPrev.copy(this.tmpV1),this.dustWake.lerp(this.dustWakeTarget,1-Math.exp(-t*5));const e=this.laser.getBeam(this.dustLaserA,this.dustLaserB);this.dustLaserDir.copy(this.dustLaserB).sub(this.dustLaserA);const n=this.dustLaserDir.length();n>1e-4?this.dustLaserDir.multiplyScalar(1/n):this.dustLaserDir.set(0,0,-1);const i=this.spotLight.angle,s=this.spotLight.penumbra,a=this.dustLight;a.flashOn=this.lightLit,a.flashPos.copy(this.dustFlashPos),a.flashDir.copy(this.dustFlashDir),a.flashColor.copy(this.spotLight.color),a.cosOuter=Math.cos(i),a.cosInner=Math.cos(i*(1-s)),a.laserOn=e,e&&(a.laserStart.copy(this.dustLaserA),a.laserDir.copy(this.dustLaserDir),a.laserLen=n),this.dust.update(this.camera,this.renderHeightPx,a,this.dustWake,this.elapsed)}shoot(){const t=this.camera.getWorldPosition(new S),e=this.camera.getWorldDirection(new S),n=this.gun.muzzle.getWorldPosition(new S);this.ammo-=1,this.cooldown+=60/this.stats.rpm,this.triggerHold=Math.min(.075,30/this.stats.rpm),this.shotsFired+=1,this.lastShotStrength=1+Math.random()*.25,this.slideLocked=this.ammo===0&&this.def.reloadStyle!=="shell",this.slideCycleTimer=0,this.ejectedThisCycle=!1;const i=$n(this.rig.adsBlend),s=this.stats.recoil,a=(1-.26*i)*s,r=()=>Math.random()*2-1;this.elapsed-this.lastShotAt>.28&&(this.burstIndex=0),this.lastShotAt=this.elapsed;const c=Dd[this.burstIndex%Dd.length];this.burstIndex+=1;const l=(c*.2+r()*.16)*a,h=(c*.34+r()*.4)*a;this.kickBack.impulse(.72*a),this.kickPitch.impulse((.7+Math.random()*.16)*a),this.kickYaw.impulse(l),this.kickRoll.impulse(r()*.46*a),this.rig.addRecoil((1.95+Math.random()*.34)*s,h,r()*1*a),this.rig.addPositionJolt(r()*.055*s,(.032+Math.random()*.018)*s);const d=$n(this.physics.groundSpeed/this.physics.walkSpeed),{pellets:u,pitch:f}=this.def,x=(u>1?.0011:ki(.0011,35e-5,i))*this.stats.spread+95e-5*d*(1-.45*i);for(let g=0;g<u;g++)this.ballistics.fire(t,e,n,x,g===0?this.stats.flash:-1);this.audio.shot(this.stats.loudness,f),this.onShotFired?.()}ejectCasing(){this.camera.updateMatrixWorld(!0),this.gun.ejectPort.getWorldPosition(this.tmpPortPos),this.tmpPortRight.setFromMatrixColumn(this.camera.matrixWorld,0).normalize(),this.camera.getWorldDirection(this.tmpPortForward),this.ballistics.ejectCasing(this.tmpPortPos,this.tmpPortRight,this.tmpPortForward,.92+Math.random()*.2)}refillReserve(){this.reserve=this.reserveMax,this.carried.clear()}tryStartReload(){this.canReload&&(this.isReloading=!0,this.reloadTime=this.def.reloadStyle==="shell"?-.28:0,this.reloadProgress=0,this.reloadRounds=Math.min(this.magazineSize-(this.def.reloadStyle==="shell"?this.ammo:0),this.reserve),this.reloadTotal=this.reloadRounds,this.reloadEmpty=this.ammo===0,this.reloadReleased=!1,this.reloadDropped=!1,this.reloadSeated=!1,this.reloadBolted=!1,this.fireBuffer=0,this.triggerHold=0)}updateReload(t,e){this.reloadTime+=t;const n=this.reloadTime/this.stats.reload;if(this.def.reloadStyle==="shell"){if(this.reloadProgress=$n((this.reloadTotal-this.reloadRounds+Math.min(n,1))/this.reloadTotal),n<1)return;this.ammo+=1,this.reserve-=1,this.reloadRounds-=1,this.audio.magInsert(),this.kickPitch.impulse(.22),this.reloadRounds>0&&!e.isMouseDown(0)?this.reloadTime=0:this.endReload();return}const i=this.magTimes,s=this.reloadEmpty?1:i.early;if(this.reloadProgress=$n(n/s),!this.reloadReleased&&n>=i.release&&(this.reloadReleased=!0,this.audio.magRelease(),this.kickRoll.impulse(-.25)),!this.reloadDropped&&n>=i.out){this.reloadDropped=!0,this.ammo=0;const a=this.gun.long?.7:.15,r=this.tmpV1.setFromMatrixColumn(this.camera.matrixWorld,0).multiplyScalar(-a);r.y=this.gun.long?-.7:-1.4,this.droppedMags.drop(this.gun.magazine,r)}!this.reloadSeated&&n>=i.seat&&(this.reloadSeated=!0,this.ammo=this.reloadRounds,this.reserve-=this.reloadRounds,this.audio.magInsert(),this.kickPitch.impulse(.6),this.kickRoll.impulse(.4)),this.reloadEmpty&&!this.reloadBolted&&n>=i.bolt&&(this.reloadBolted=!0,this.slideLocked=!1,this.slideCycleTimer=xi,this.ejectedThisCycle=!0,this.audio.slideForward(),this.kickPitch.impulse(-.35),this.kickBack.impulse(-.12)),n>=s&&this.endReload()}get magTimes(){return this.gun.long?$M:ZM}endReload(){this.isReloading=!1,this.reloadProgress=0,this.arms.keepPose(),this.handBack=0,this.restoreMag(),this.def.reloadStyle==="shell"&&(this.slideCycleTimer=0,this.ejectedThisCycle=!0)}restoreMag(){const t=this.gun.magazine;t.position.copy(this.magBase),t.quaternion.copy(this.magBaseQuat),t.visible=this.def.reloadStyle==="mag"||this.def.reloadStyle==="swap"}placeMag(t,e,n=0){const{magazine:i,magWell:s,magRake:a}=this.gun,r=this.tmpQuat.setFromAxisAngle(QM,e);i.quaternion.copy(r).multiply(this.magBaseQuat),i.position.copy(this.magBase).sub(s).applyQuaternion(r).add(s),i.position.x+=n,i.position.y-=t,i.position.z-=t*a}updateSupportHand(t){const{long:e,support:n,magHand:i,boltHand:s}=this.gun,a=e?this.gun.verticalGrip?"vertical":"under":"cup",r=this.supportHand.copy(n);this.def.pump&&(r.z+=(this.slideBase.z-this.gun.slide.position.z)*.1);const c=(_,b,P)=>{this.handFrom=_,this.handTo=b,this.handMix=P};if(!this.isReloading){this.handBack=Math.min(ya,this.handBack+t);const _=Fe(this.handBack,0,ya);return c("last",a,_),_<1?r.lerp(this.handLast,1-_):r}const l=this.reloadTime/this.stats.reload;if(this.def.reloadStyle==="shell"){const _=this.reloadRounds===this.reloadTotal,b=Fe(l,_?-.28/this.stats.reload:0,.34),P=Fe(l,.36,.72),D=Fe(l,.74,.97);this.gun.magazine.visible=l>.34&&l<.97,this.placeMag(1.9*(1-P)+.1*(1-D),-.5*(1-Fe(l,.5,.76)),.5*(1-P)),this.gun.magazine.position.z+=.32*D;const F=b*(1-P),O=this.tmpV2.copy(i);O.x-=.05*F,O.y-=.19*F,O.z+=.05*F-.032*(_?D:Math.max(D,1-b));const H=_?b:1;return c(a,"mag",H),this.handLast.copy(r.lerp(O,H))}const h=this.magTimes,d=this.gun.magazine,u=Fe(l,h.release,h.out),f=Fe(l,h.fresh,h.below),m=$n((l-h.below)/(h.seat-h.below))**2,x=l>=h.fresh,g=x?ki(ki(3.6,.75,f),0,m):1.2*u,p=x?.9*(1-f):0,v=this.def.reloadStyle==="clip";v?this.placeMag(-.42*g,0,p*1.6):this.placeMag(g,x?-.32*(1-f)-.1*(1-m):0,p),d.visible=v?l>h.release&&l<h.seat&&(l<h.out||x):l<h.out||x;const y=this.tmpV2.copy(i),M=x?g:e?ki(1.2*u,3.6,Fe(l,h.out,h.fresh)):3.6;y.x-=(x?p:e?.9*Fe(l,h.out,h.fresh):.9)*(v?.16:.1);const T=v?"slap":"mag";y.y+=M*(v?.042:-.1),y.z+=M*.1*this.gun.magRake;const E=Fe(l,0,h.grab);r.lerp(y,E),c(a,T,E);const R=this.reloadEmpty&&e,C=Fe(l,h.seat+.03,R?h.bolt-.02:h.early);if(C>0){const _=this.tmpAimPoint.copy(r);r.copy(n);let b=a;if(R){const D=this.tmpEye.copy(r);r.copy(s),b="slap";const F=Fe(l,h.bolt+.03,1);if(r.lerp(D,F),F>0)return c(b,a,F),this.handLast.copy(r)}r.lerpVectors(_,r,C);const P=Math.sin(Math.PI*C);r.x-=.07*P,c(T,b,C)}return this.handLast.copy(r)}updatePose(t){const e=this.rig.getWeaponLag(),n=$n(this.rig.adsBlend)*(1-$n(this.rig.sprintBlend)),i=$n(this.rig.sprintBlend),s=this.rig.bobBlendValue*this.rig.bobScale*(1-.72*n)*(1+.38*i),a=this.physics.bobPhase,r=Math.sin(a)*.006*s+Math.sin(this.elapsed*.7)*9e-4,c=Math.sin(a*2)*.0065*s+Math.sin(this.elapsed*1.32)*.0014,l=1-n,h=this.gun.long,d=(1-this.raise)**3,u=this.reloadTime/this.stats.reload,f=this.def.reloadStyle==="shell",m=this.reloadEmpty?1:this.magTimes.early,x=this.isReloading?f?this.reloadRounds===this.reloadTotal?Fe(u,-.28/this.stats.reload,.35):1:Fe(u,0,.14)*(1-Fe(u,m-.12,m)):0;this.tip+=(x-this.tip)*(1-Math.exp(-14*t));const g=h?YM:_a,p=h?jM:Ma,v=-this.gun.sightY,y=h?KM:qM,M=h?null:this.tip,T=ki(g.x,0,n)+r+.03*i+.015*d+(M??0)*(Gr.x-_a.x),E=ki(g.y,v,n)+c-(h?.03:.088)*i+(M===null?(f?.12:.095)*this.tip:M*(Gr.y-_a.y))+fo.dropY*d,R=ki(g.z,y,n)+this.kickBack.value+.036*i+fo.dropZ*d+(M??0)*(Gr.z-_a.z),C=this.gun.id==="aug"?this.tip:0,_=1-.42*n,b=p.x*l+i*(h?-.24:-.36)+(M===null?.24*this.tip:M*(Vr.x-Ma.x))+e.pitch*_+this.kickPitch.value*(1-.15*n)+fo.dropPitch*d,P=p.y*l+i*(h?.62:.2)+(M===null?.1*this.tip:M*(Vr.y-Ma.y))+e.yaw*_+this.kickYaw.value+fo.dropYaw*d,D=p.z*l+i*.25+(M===null?(f?-.75:-.34)*this.tip:M*(Vr.z-Ma.z))+e.roll*_+this.kickRoll.value+fo.dropRoll*d;this.weaponRoot.position.set(T-.02*C,E+.07*C,R-.27*C),this.weaponRoot.rotation.set(b+.12*C,P+.35*C,D)}updateSlideAndTrigger(t){if(this.triggerSpring.step(t,this.triggerHold>0&&!this.isReloading?1:0),this.gun.triggerPivot.rotation.x=this.triggerSpring.value*.38,this.slideCycleTimer>=0&&this.def.pump){this.slideCycleTimer+=t;const e=this.slideCycleTimer,n=Fe(e,.16,.33)*(1-Fe(e,.37,.56));!this.ejectedThisCycle&&e>=.31&&(this.ejectedThisCycle=!0,this.ejectCasing()),e>=.56&&(this.slideCycleTimer=-1,this.audio.slideForward()),this.gun.slide.position.z=this.slideBase.z-n*this.gun.slideTravel}else if(this.slideCycleTimer>=0){this.slideCycleTimer+=t;const e=this.slideCycleTimer;let n;if(e<xi){const i=e/xi;n=1-(1-i)*(1-i)*(1-i)}else if(this.slideLocked)n=1,e>xi+.075&&(this.slideCycleTimer=-1);else if(e<xi+La){const i=(e-xi)/La;n=1-i*i}else if(e<WM){const i=(e-xi-La)/Wu;n=.045*Math.sin(Math.PI*i)*(1-i)}else n=0,this.slideCycleTimer=-1;!this.ejectedThisCycle&&n>=XM&&(this.ejectedThisCycle=!0,this.ejectCasing()),this.gun.slide.position.z=this.slideBase.z-n*this.gun.slideTravel}else this.gun.slide.position.z=this.slideBase.z-(this.slideLocked?this.gun.slideTravel:0)}updateLaser(){const t=this.laserOn&&this.gun.hasLaser&&!this.isReloading&&this.raise>=1&&this.scopeBlend<.5;if(this.laser.setEnabled(t),t){const e=this.gun.laserEmitter.getWorldPosition(this.tmpV1),n=this.camera.getWorldPosition(this.tmpEye),i=this.camera.getWorldDirection(this.tmpV2),s=this.probeTick++%this.probeEvery===0;s&&(this.aimDistance=this.ballistics.probe(n,i,60)?.distance??60),this.tmpAimPoint.copy(n).addScaledVector(i,this.aimDistance),this.tmpLaserDir.copy(this.tmpAimPoint).sub(e).normalize(),s?this.laserHit=this.ballistics.probe(e,this.tmpLaserDir,62):this.laserHit?.point.copy(e).addScaledVector(this.tmpLaserDir,this.laserHit.distance),this.laser.update({camera:this.camera,elapsed:this.elapsed},e,this.tmpLaserDir,this.laserHit)}if(this.flashlightOn){const e=.92+.05*Math.sin(this.elapsed*23)+.03*Math.sin(this.elapsed*47.3+1.1);this.lensGlowMaterial.opacity=.42*e;const n=.06+.005*Math.sin(this.elapsed*31);this.lensGlow.scale.set(n,n,1)}}getAimDirection(t){return this.camera.getWorldDirection(t)}syncLightVisuals(){const t=this.flashlightOn&&this.gun.hasLight;this.spotLight.intensity=t?Ud:0,this.lensGlow.visible=t,this.laser.setEnabled(this.laserOn&&this.gun.hasLaser&&!this.isReloading)}setQuality(t){const e=t!=="potato",n=t==="high"?1024:512;this.spotLight.castShadow!==e&&(this.spotLight.castShadow=e),e&&this.spotLight.shadow.mapSize.x!==n&&(this.spotLight.shadow.mapSize.set(n,n),this.spotLight.shadow.map?.dispose(),this.spotLight.shadow.map=null),this.spotLight.shadow.camera.far!==(t==="high"?24:17)&&(this.spotLight.shadow.camera.far=t==="high"?24:17,this.spotLight.shadow.camera.updateProjectionMatrix()),this.fillLight.visible=t==="high",this.probeEvery=t==="high"?1:t==="balanced"?2:3,this.laser.setQuality(t),this.dust.setQuality(t)}}class ty{constructor(t){this.roots=t}roots;swaps=[];on=!1;set(t){if(t!==this.on){this.on=t,t&&!this.swaps.length&&this.collect();for(const e of this.swaps)e.mesh.material=t?e.simple:e.full}}collect(){const t=new Map;for(const e of this.roots)e.traverse(n=>{if(!(n instanceof q)||!(n.material instanceof At))return;const i=n.material;if(i.emissiveMap||i.emissive.getHex()!==0)return;let s=t.get(i);s||(s=new mu({map:i.map,color:i.color.clone().multiplyScalar(1+i.metalness*.25),vertexColors:i.vertexColors,transparent:i.transparent,opacity:i.opacity,alphaMap:i.alphaMap,alphaTest:i.alphaTest,side:i.side,depthWrite:i.depthWrite,polygonOffset:i.polygonOffset,polygonOffsetFactor:i.polygonOffsetFactor,polygonOffsetUnits:i.polygonOffsetUnits}),t.set(i,s)),this.swaps.push({mesh:n,full:i,simple:s})})}}const jl={imposter:[1.55,6.1,.12],rumi:[1.9,4.1,-.1],mita:[-1.85,4.1,.1],male:[-3.5,4.3,.35]};async function ey(o){const t=new Wa,e=Object.keys(jl),n=await Promise.all(e.map(async i=>{const s=await t.loadAsync(`./models/dummies/${i}.glb`),a=new zt,r=l=>s.scene.getObjectByName(l);a.add(r("skin")),a.traverse(l=>{if(!(l instanceof q))return;l.castShadow=l.receiveShadow=!0,l.raycast=()=>{};const h=l.material;h.envMap=o,h.envMapIntensity=.4});const c=r("hit");return c.visible=!1,c.name="dummy_hit",[i,{skin:a,hit:c}]}));return Object.fromEntries(n)}function ny(o){const t=[];o.traverse(e=>t.push(e));for(const e of t){const n=new Map;for(const i of e.children){if(!(i instanceof q)||i.children.length||!i.visible||Array.isArray(i.material)||Object.keys(i.userData).length||Object.hasOwn(i,"raycast")||i.renderOrder!==0)continue;const s=Object.keys(i.geometry.attributes).sort().join(),a=[i.material.uuid,i.castShadow,i.receiveShadow,s].join("|");n.set(a,[...n.get(a)??[],i])}for(const i of n.values()){if(i.length<2)continue;const s=i.map(c=>(c.updateMatrix(),(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(c.matrix))),a=Mo(s,!1);for(const c of s)c.dispose();if(!a)continue;const r=new q(a,i[0].material);r.name=`${e.name}_batch`,r.castShadow=i[0].castShadow,r.receiveShadow=i[0].receiveShadow,e.remove(...i),e.add(r)}}}const Sa=3.48,kd=3,iy=1.4,sy=[{kind:"gong",x:0,centerY:2.26,z:2.1,yaw:0,paint:"white",size:.25},{kind:"popper",x:3.2,centerY:.76,z:5.2,yaw:.15,paint:"yellow",size:.34},{kind:"torso",x:-11.4,centerY:1.4,z:8.7,yaw:Math.PI/2,paint:"white",size:.48},{kind:"gong",x:-8.4,centerY:1.95,z:5.3,yaw:.72,paint:"yellow",size:.23},{kind:"torso",x:12.3,centerY:1.38,z:5.2,yaw:-Math.PI/2,paint:"white",size:.48},{kind:"popper",x:8.6,centerY:.78,z:9.3,yaw:-2.25,paint:"yellow",size:.34},{kind:"gong",x:-8.6,centerY:2.12,z:-.2,yaw:1.1,paint:"white",size:.24},{kind:"torso",x:-12.3,centerY:1.36,z:1,yaw:Math.PI/2,paint:"white",size:.48},{kind:"popper",x:-5.2,centerY:.74,z:2.35,yaw:2.45,paint:"yellow",size:.34},{kind:"torso",x:3.68,centerY:1.35,z:.6,yaw:-Math.PI/2,paint:"white",size:.46},{kind:"popper",x:-2.3,centerY:.74,z:-2.55,yaw:.65,paint:"yellow",size:.34},{kind:"gong",x:8.9,centerY:2.02,z:.35,yaw:0,paint:"white",size:.24},{kind:"torso",x:12.3,centerY:1.36,z:-1,yaw:-Math.PI/2,paint:"yellow",size:.48},{kind:"popper",x:6.1,centerY:.74,z:2.3,yaw:1.15,paint:"white",size:.34},{kind:"gong",x:-7.2,centerY:1.92,z:-8.2,yaw:.08,paint:"white",size:.25},{kind:"torso",x:-12.25,centerY:1.36,z:-6,yaw:Math.PI/2,paint:"yellow",size:.46},{kind:"popper",x:.9,centerY:.75,z:-8.8,yaw:0,paint:"yellow",size:.34},{kind:"torso",x:-2.6,centerY:1.35,z:-5.2,yaw:Math.PI/2,paint:"white",size:.44},{kind:"gong",x:8.8,centerY:2,z:-7,yaw:.1,paint:"yellow",size:.23},{kind:"torso",x:12.25,centerY:1.35,z:-8.6,yaw:-Math.PI/2,paint:"white",size:.48},{kind:"popper",x:-8.8,centerY:.76,z:-16.2,yaw:.12,paint:"white",size:.34},{kind:"popper",x:8.9,centerY:.76,z:-15.8,yaw:-.15,paint:"yellow",size:.34},{kind:"popper",x:.3,centerY:.76,z:-18.4,yaw:.05,paint:"yellow",size:.34},{kind:"gong",x:-4.4,centerY:2.08,z:-19.6,yaw:.05,paint:"yellow",size:.25},{kind:"gong",x:4.5,centerY:1.95,z:-21.2,yaw:-.08,paint:"white",size:.23},{kind:"gong",x:0,centerY:2.05,z:-24.8,yaw:0,paint:"yellow",size:.21},{kind:"torso",x:-9.2,centerY:1.4,z:-21.6,yaw:.14,paint:"white",size:.46},{kind:"torso",x:9,centerY:1.38,z:-22.6,yaw:-.16,paint:"yellow",size:.46}];function oy(){const o=document.createElement("canvas");o.width=128,o.height=128;const t=o.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(18,18,18,0.86)",t.fillStyle="rgba(18,18,18,0.86)",t.lineWidth=5,t.beginPath(),t.arc(64,64,35,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(64,64,9,0,Math.PI*2),t.fill(),t.lineWidth=4;for(const[n,i,s,a]of[[64,12,64,36],[64,92,64,116],[12,64,36,64],[92,64,116,64]])t.beginPath(),t.moveTo(n,i),t.lineTo(s,a),t.stroke();t.font="bold 12px monospace",t.textAlign="center",t.fillText("STEEL",64,121);const e=new We(o);return e.colorSpace=Ee,e.needsUpdate=!0,e}function ay(){const o=document.createElement("canvas");o.width=512,o.height=96;const t=o.getContext("2d");t.fillStyle="#0f1210",t.fillRect(0,0,512,96),t.strokeStyle="#d8a927",t.lineWidth=4,t.strokeRect(4,4,504,88),t.fillStyle="#e8d48c",t.font="bold 46px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("RANGE RESET",256,45),t.fillStyle="#b7c2b9",t.font="bold 18px monospace",t.fillText("PRESS  [ X ]  OR  SHOOT BUTTON",256,78);const e=new We(o);return e.colorSpace=Ee,e.needsUpdate=!0,e}function Wr(o,t,e,n){const i=new S().subVectors(t,o),s=Math.max(.002,i.length()),a=new q(new fe(e,e,s,8),n);return a.position.copy(o).addScaledVector(i,.5),a.quaternion.setFromUnitVectors(new S(0,1,0),i.multiplyScalar(1/s)),a}class ry{group=new zt;resetSwitch=new zt;resetSwitchPosition=new S(2.62,0,8.18);buttonWorldPosition=new S;targets=[];targetsById=new Map;leadMaterial;stencilMaterial;splashGeometry=new we(1,1);stencilGeometry=new we(1,1);buttonMesh;buttonMaterial;buttonRingMaterial;resetLight;resetMask=0;visibleMask=-1;buttonPress=new be(0,380,24,1);resetPulse=0;labelTexture;hitCountTotal=0;solids=[];constructor(t,e,n,i){this.group.name="steel_target_range",t.add(this.group),this.leadMaterial=new At({map:L_(128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,roughness:.72,metalness:.18,side:Pe,alphaTest:.008}),this.stencilMaterial=new At({map:oy(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:.82,metalness:.1,side:Pe,alphaTest:.04}),this.labelTexture=ay(),sy.forEach((s,a)=>{this.targets.push(this.buildTarget(a,s,e,n))});for(const s of Object.keys(jl))this.buildDummy(s,i);this.buildResetSwitch(t,e),this.buttonMesh.getWorldPosition(this.buttonWorldPosition)}buildDummy(t,e){const[n,i,s]=jl[t],{skin:a,hit:r}=e[t],c=this.targets.length,l=new zt;l.name=`dummy_${t}`,l.position.set(n,0,i);const h=new zt;h.userData.targetId=c,a.rotation.y=r.rotation.y=s,h.add(a,r),l.add(h),this.group.add(l);const d=t==="imposter";d&&this.solids.push([n-.33,n+.33,i-.36,i+.36,.95]);const u={id:c,label:t.toUpperCase(),kind:"dummy",root:l,plateGroup:h,facingGroup:l,spec:{kind:"dummy",x:n,centerY:1,z:i,yaw:s,paint:"white",size:.4},plateHalfThickness:0,halfWidth:.4,halfHeight:.9,isRound:!1,tilt:{spring:new be(0,60,9,1),axis:new S(1,0,0),health:d?1/0:kd},knocked:!1,marks:[],hitCount:0,pitchScale:1,zoneMask:Rs(n,i)};this.targets.push(u),this.targetsById.set(c,u)}hitDummy(t,e,n,i,s){const a=t.tilt,r=t.plateGroup,c=new q(this.splashGeometry,this.leadMaterial);c.scale.setScalar(.045),c.position.copy(e).addScaledVector(n,.006),c.quaternion.setFromUnitVectors(new S(0,0,1),n),c.raycast=()=>{},c.renderOrder=2,this.group.add(c),r.attach(c),t.marks.push(c),t.marks.length>24&&t.marks.shift().removeFromParent();let l=!1;if(!t.knocked&&Number.isFinite(a.health)){a.axis.set(i.z,0,-i.x).normalize();const h=r.worldToLocal(e.clone()).y;a.health-=s*(h>iy?3:1),a.health<=0&&(t.knocked=l=!0,a.spring.configure(11,3.4,1),a.spring.target=Math.PI/2-.09),a.spring.impulse(l?1.6:.5*s)}return{kind:"dummy",pitchScale:1,knockedNow:l,label:t.label}}buildTarget(t,e,n,i){const s=`${e.kind.toUpperCase()}-${String(t+1).padStart(2,"0")}`,a=new zt;a.name=`target_${s}`,a.position.set(e.x,0,e.z),a.rotation.y=e.yaw,this.group.add(a);const r=A_(e.paint,1,1,i),c=new At({map:r.map,normalMap:r.normalMap,roughnessMap:r.roughnessMap,normalScale:new dt(.7,.7),roughness:.92,metalness:.3,envMap:n,envMapIntensity:.35}),l=new At({color:3159096,roughness:.42,metalness:.86,envMap:n,envMapIntensity:.6}),h=new At({color:1842978,roughness:.55,metalness:.8,envMap:n,envMapIntensity:.5}),d=new At({color:1381911,roughness:.9,metalness:.02}),u=new At({color:12622370,roughness:.6,metalness:.3});let f,m,x,g,p,v=!1,y,M,T,E;const R=(_,b,P)=>{const D=new q(this.stencilGeometry,this.stencilMaterial);D.scale.set(P,P,1),D.position.z=b,D.raycast=()=>{},_.add(D)};if(e.kind==="gong"){const _=e.size,b=.028,P=Sa-e.centerY;a.position.set(e.x,Sa,e.z),m=a,y=new zt,y.name="gong_swing",a.add(y),M=new be(0,30,1.65,1),T=new be(0,26,1.55,1);const D=new q(new Be(.3,.055,.3,2,.012),l);D.position.set(0,.045,0),a.add(D);const F=new q(new hn(.042,.014,10,20),l);F.position.set(0,0,0),a.add(F),f=new zt,f.name="gong_plate",f.userData.targetId=t,f.position.set(0,-P,0),y.add(f);const O=new q(new fe(_,_,b,44),l);O.rotation.x=Math.PI/2,O.castShadow=!0,f.add(O);const H=new q(new Ba(_*.985,44),c);H.position.z=b/2+8e-4,H.castShadow=!0,f.add(H);const V=new q(new Ba(_*.985,44),c);V.position.z=-b/2-8e-4,V.rotation.y=Math.PI,f.add(V);const Z=new q(new hn(_,.009,8,44),l);Z.position.z=b/2+.001,f.add(Z);for(const st of[-1,1]){const et=new S(st*.035,-.02,0),wt=new S(st*_*.34,-P+_+.06,0),Wt=Wr(et,wt,.0085,h);y.add(Wt);for(let kt=1;kt<=9;kt++){const St=kt/10,j=new q(new hn(.015,.0045,6,10),h);j.position.lerpVectors(et,wt,St),j.rotation.y=kt%2===0?Math.PI/2:0,j.rotation.x=.3,y.add(j)}}const z=Wr(new S(0,-P+_+.015,0),new S(0,-P+_+.13,0),.011,h);y.add(z);const nt=new q(new Be(.09,.06,.05,2,.012),l);nt.position.set(0,-P+_+.035,0),f.add(nt),nt.position.set(0,_+.035,0),R(f,b/2+.0025,Math.min(.2,_*.9)),x=b/2,g=_,p=_,v=!0,a.position.y=Sa,M.snap(0),T.snap(0)}else if(e.kind==="torso"){const _=e.size,b=_*1.38,P=.022;a.position.set(e.x,0,e.z),m=a;const D=new q(new Be(_+.2,.045,.44,2,.015),l);D.position.y=.0225,a.add(D);for(const nt of[-1,1]){const st=new q(new Be(.11,.055,.44,2,.012),u);st.position.set(nt*(_/2+.04),.03,0),a.add(st)}y=new zt,y.name="torso_sway",y.position.y=.045,a.add(y),M=new be(0,72,4.2,1),T=new be(0,64,4.2,1);const F=e.centerY-y.position.y,O=F-b*.42,H=new q(new Be(.065,O+.05,.065,2,.014),l);H.position.set(0,O/2,0),H.castShadow=!0,y.add(H);for(const nt of[-1,1]){const st=Wr(new S(nt*(_*.34),.02,0),new S(nt*.02,.34,0),.018,l);a.add(st)}f=new zt,f.name="torso_plate",f.position.set(0,F,0),f.userData.targetId=t,y.add(f);const V=new q(new Be(_,b,P,3,.035),l);V.castShadow=!0,f.add(V);const Z=new q(new we(_*.965,b*.965),c);Z.position.z=P/2+.001,Z.castShadow=!0,f.add(Z);const z=new q(new we(_*.965,b*.965),c);z.position.z=-P/2-.001,z.rotation.y=Math.PI,f.add(z);for(const nt of[-1,1])for(const st of[-1,1]){const et=new q(new fe(.012,.012,.012,10),l);et.rotation.x=Math.PI/2,et.position.set(nt*_*.41,st*b*.425,P/2+.006),f.add(et)}R(f,P/2+.0028,Math.min(.23,_*.48)),x=P/2,g=_/2,p=b/2,M.snap(0),T.snap(0)}else{const _=e.size,b=_*1.64,P=.022;a.position.set(e.x,0,e.z),m=a;const D=new q(new Be(_+.16,.035,.42,2,.012),l);D.position.y=.0175,a.add(D);const F=new q(new He(_+.18,.022,.03),u);F.position.set(0,.032,.205),a.add(F);const O=new q(new Be(.3,.06,.07,2,.018),d);O.position.set(0,.065,-.19),a.add(O);const H=.115,V=new q(new fe(.022,.022,_*.76,16),l);V.rotation.z=Math.PI/2,V.position.set(0,H,0),a.add(V);for(const St of[-1,1]){const j=new q(new Be(.04,.13,.14,2,.012),l);j.position.set(St*(_*.37),.08,0),j.castShadow=!0,a.add(j)}y=new zt,y.name="popper_hinge",y.position.set(0,H,0),a.add(y),E=new be(0,26,5.8,1);const Z=e.centerY-H,z=Math.max(.1,Z-b/2+.07),nt=new q(new Be(.062,z,.032,2,.01),l);nt.position.set(0,z/2-.02,0),nt.castShadow=!0,y.add(nt);const st=new q(new fe(.045,.045,.06,16),l);st.rotation.z=Math.PI/2,st.position.set(0,0,0),y.add(st),f=new zt,f.name="popper_plate",f.position.set(0,Z,0),f.userData.targetId=t,y.add(f);const et=new q(new Be(_,b,P,3,.028),l);et.castShadow=!0,f.add(et);const wt=new q(new we(_*.955,b*.96),c);wt.position.z=P/2+.001,wt.castShadow=!0,f.add(wt);const Wt=new q(new we(_*.955,b*.96),c);Wt.position.z=-P/2-.001,Wt.rotation.y=Math.PI,f.add(Wt);const kt=new q(new Be(_*.62,.09,P+.006,2,.012),l);kt.position.set(0,-b/2+.055,0),f.add(kt),R(f,P/2+.0028,Math.min(.2,_*.58)),x=P/2,g=_/2,p=b/2,E.snap(0)}const C={id:t,label:s,spec:e,kind:e.kind,root:a,plateGroup:f,facingGroup:m,plateHalfThickness:x,halfWidth:g,halfHeight:p,isRound:v,swing:y,swingX:M,swingZ:T,popperSpring:E,knocked:!1,marks:[],hitCount:0,pitchScale:e.kind==="gong"?Dt.clamp(.235/e.size,.82,1.2):1+t%5*.035-.06,zoneMask:Rs(e.x,e.z)};return ny(a),this.targetsById.set(t,C),C}buildResetSwitch(t,e){const n=this.resetSwitch;n.name="range_reset_switch",n.position.copy(this.resetSwitchPosition),n.rotation.y=-.55,this.group.add(n);const i=new At({color:2896943,roughness:.55,metalness:.6,envMap:e,envMapIntensity:.5}),s=new At({color:1119251,roughness:.5,metalness:.55,envMap:e,envMapIntensity:.4}),a=new At({color:12622370,roughness:.55,metalness:.35}),r=new q(new Be(.58,.055,.42,2,.018),s);r.position.y=.0275,r.castShadow=!0,n.add(r);const c=new q(new Be(.4,.92,.26,3,.03),i);c.position.y=.51,c.castShadow=!0,n.add(c);const l=new q(new He(.405,.05,.265),a);l.position.y=.33,n.add(l);const h=new q(new fe(.028,.028,.92,10),s);h.position.set(-.235,.5,-.03),n.add(h);const d=new zt;d.name="reset_console",d.position.set(0,1.06,.06),d.rotation.x=-.72,n.add(d);const u=new q(new Be(.5,.37,.075,3,.022),i);u.castShadow=!0,d.add(u),this.buttonRingMaterial=new At({color:1714720,emissive:3342229,emissiveIntensity:1.6,roughness:.35,metalness:.4});const f=new q(new hn(.105,.019,12,36),this.buttonRingMaterial);f.position.set(0,-.015,.043),d.add(f);const m=new q(new fe(.125,.135,.025,32),s);m.rotation.x=Math.PI/2,m.position.set(0,-.015,.04),d.add(m),this.buttonMaterial=new At({color:998181,emissive:3800988,emissiveIntensity:2.2,roughness:.28,metalness:.2}),this.buttonMesh=new q(new fe(.083,.092,.058,32),this.buttonMaterial),this.buttonMesh.rotation.x=Math.PI/2,this.buttonMesh.position.set(0,-.015,.068),this.buttonMesh.userData.resetButton=!0,this.buttonMesh.castShadow=!0,d.add(this.buttonMesh);const x=new q(new we(.42,.079),new Oe({map:this.labelTexture,toneMapped:!1}));x.position.set(0,.127,.039),d.add(x),x.raycast=()=>{},this.resetLight=new Si(4652962,.7,2.2,2),this.resetLight.position.set(0,1.12,.3),n.add(this.resetLight),t.updateMatrixWorld(!0),t.attach(this.resetLight),d.updateWorldMatrix(!0,!0),this.buttonMesh.getWorldPosition(this.buttonWorldPosition),this.resetMask=Rs(this.resetSwitchPosition.x,this.resetSwitchPosition.z)}setVisibilityMask(t){if(t===this.visibleMask)return;this.visibleMask=t;for(const n of this.targets){const i=(n.zoneMask&t)!==0;n.root.visible!==i&&(n.root.visible=i)}const e=(this.resetMask&t)!==0;this.resetSwitch.visible!==e&&(this.resetSwitch.visible=e)}update(t,e){const n=Math.min(t,.05);for(const s of this.targets)if(s.kind==="gong"&&s.swing&&s.swingX&&s.swingZ)s.swingX.step(n,0),s.swingZ.step(n,0),s.swing.rotation.x=Dt.clamp(s.swingX.value,-1.15,1.15),s.swing.rotation.z=Dt.clamp(s.swingZ.value,-1.15,1.15);else if(s.kind==="torso"&&s.swing&&s.swingX&&s.swingZ)s.swingX.step(n,0),s.swingZ.step(n,0),s.swing.rotation.x=Dt.clamp(s.swingX.value,-.3,.3),s.swing.rotation.z=Dt.clamp(s.swingZ.value,-.3,.3);else if(s.kind==="popper"&&s.swing&&s.popperSpring)s.popperSpring.step(n),s.swing.rotation.x=Dt.clamp(s.popperSpring.value,-1.36,.08);else if(s.tilt){const{spring:a,axis:r}=s.tilt;a.step(n);const c=Dt.clamp(a.value,-.3,Math.PI/2-.06);s.plateGroup.quaternion.setFromAxisAngle(r,c),s.plateGroup.position.y=Math.max(0,Math.sin(c))*.12}this.resetPulse=Math.max(0,this.resetPulse-n*1.5),this.buttonPress.step(n,0);const i=1.6+this.resetPulse*5.5+Math.sin(e*2.8)*.35;this.buttonMaterial.emissiveIntensity=1.8+i*.7,this.buttonRingMaterial.emissiveIntensity=1.2+this.resetPulse*4+Math.sin(e*2.8+.6)*.28,this.resetLight.intensity=.65+this.resetPulse*2.4+Math.sin(e*2.8)*.18,this.buttonMesh.position.z=.068-Math.min(.024,this.buttonPress.value*.014)}resolveTargetId(t){let e=t;for(;e;){const n=e.userData.targetId;if(typeof n=="number")return n;e=e.parent}return null}isResetObject(t){let e=t;for(;e;){if(e.userData.resetButton===!0)return!0;e=e.parent}return!1}markSample(){return new q(this.splashGeometry,this.leadMaterial)}getHitMeshes(){return[...this.targets.map(t=>t.plateGroup),this.buttonMesh]}setQuality(t){this.resetLight.visible=t==="high"}hit(t,e,n,i,s=1){const a=this.targetsById.get(t);if(!a)return null;if(this.hitCountTotal+=1,a.hitCount+=1,a.tilt)return this.hitDummy(a,e,n,i,s);const r=a.plateGroup.worldToLocal(e.clone()),c=a.facingGroup.getWorldQuaternion(new se).invert(),l=i.clone().applyQuaternion(c).normalize(),h=a.plateGroup.getWorldQuaternion(new se).invert(),u=n.clone().applyQuaternion(h).normalize().z>=0?1:-1;let f=r.x,m=r.y;if(a.isRound){const M=Math.hypot(f,m),T=Math.max(.02,a.halfWidth-.035);if(M>T){const E=T/M;f*=E,m*=E}}else f=Dt.clamp(f,-a.halfWidth+.025,a.halfWidth-.025),m=Dt.clamp(m,-a.halfHeight+.03,a.halfHeight-.03);const x=new q(this.splashGeometry,this.leadMaterial),g=(a.kind==="gong"?.12:.112)*(.9+Math.random()*.25);for(x.scale.set(g,g,1),x.position.set(f,m,u*(a.plateHalfThickness+.0052)),x.rotation.y=u>0?0:Math.PI,x.rotation.z=Math.random()*Math.PI*2,x.raycast=()=>{},x.renderOrder=2,a.plateGroup.add(x),a.marks.push(x);a.marks.length>7;){const M=a.marks.shift();M&&a.plateGroup.remove(M)}const p=(1+Math.min(.5,a.hitCount*.015))*Dt.clamp(s,.6,1.35);let v=!1;return a.kind==="gong"&&a.swingX&&a.swingZ?(a.swingX.impulse(-l.z*(1.42/Math.sqrt(Math.max(.6,Sa-a.spec.centerY)))*p),a.swingZ.impulse(l.x*.92*p)):a.kind==="torso"&&a.swingX&&a.swingZ?(a.swingX.impulse(l.z*1.22*p),a.swingZ.impulse(-l.x*.82*p)):a.kind==="popper"&&a.popperSpring&&(a.knocked?a.popperSpring.impulse(-.55):(a.knocked=!0,v=!0,a.popperSpring.configure(14.5,3.9,1),a.popperSpring.target=-1.33,a.popperSpring.impulse((-5.4-Math.min(2.2,Math.abs(l.z)*1.4))*Dt.clamp(s,.85,1.12)))),{kind:a.kind,pitchScale:a.pitchScale*(1+(Math.random()-.5)*.025),knockedNow:v,label:a.label}}resetAll(){this.resetPulse=1,this.buttonPress.impulse(4.4),this.hitCountTotal=0;for(const t of this.targets){for(const e of t.marks)e.removeFromParent();if(t.marks.length=0,t.hitCount=0,t.tilt)t.knocked=!1,Number.isFinite(t.tilt.health)&&(t.tilt.health=kd),t.tilt.spring.configure(27,7,1),t.tilt.spring.target=0;else if(t.kind==="popper"&&t.popperSpring){const e=t.knocked||Math.abs(t.popperSpring.value)>.08;t.knocked=!1,t.popperSpring.configure(27,5.2,1),t.popperSpring.target=0,e&&t.popperSpring.impulse(2.4)}else t.swingX&&t.swingZ&&(t.swingZ.impulse((Math.random()-.5)*.25),t.swingX.impulse((Math.random()-.5)*.18))}}isNearResetSwitch(t){const e=t.x-this.resetSwitchPosition.x,n=t.z-this.resetSwitchPosition.z;return e*e+n*n<2.15*2.15}getButtonWorldPosition(t){return this.buttonMesh.getWorldPosition(t)}get knockedCount(){return this.targets.reduce((t,e)=>t+(e.knocked?1:0),0)}get totalHits(){return this.hitCountTotal}get targetCount(){return this.targets.length}}const ly=`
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
        <div class="hud-gun" id="hud-gun"></div>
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

      <div class="overlay-actions">
        <button class="overlay-begin" id="overlay-begin" type="button" disabled>Loading</button>
        <button class="overlay-gunsmith" id="overlay-gunsmith" type="button" disabled>Customise guns</button>
      </div>

      <div class="overlay-keys">
        <div><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>Move</span></div>
        <div><kbd>Mouse</kbd><span>Look</span></div>
        <div><kbd>LMB</kbd><span>Fire</span></div>
        <div><kbd>RMB</kbd><span>Aim down sights</span></div>
        <div><kbd>R</kbd><span>Reload</span></div>
        <div><kbd>F</kbd><span>Weapon light / laser</span></div>
        <div><kbd>1</kbd>-<kbd>5</kbd><span>Switch gun</span></div>
        <div><kbd>G</kbd><span>Gunsmith</span></div>
        <div><kbd>Q</kbd><kbd>E</kbd><span>Lean</span></div>
        <div><kbd>Shift</kbd><span>Sprint</span></div>
        <div><kbd>X</kbd><span>Reset targets at console</span></div>
        <div><kbd>\`</kbd><span>Settings menu (also H)</span></div>
        <div><kbd>P</kbd><span>Potato mode (low graphics)</span></div>
      </div>
      <div class="overlay-note" id="overlay-note">Headphones recommended. Click the viewport to capture the mouse. Esc pauses.</div>
    </div>
  </div>
`;class cy{onBegin;onCycleQuality;onGunsmith;hud;overlay;overlayTitle;overlaySub;overlayError;loadFill;loadMsg;loadPct;beginButton;note;gunsmithButton;gunEl;timeEl;dateEl;fpsEl;feedEl;toastEl;resetEl;lightChip;lightState;laserChip;laserState;stanceEl;reloadEl;reloadFill;reloadPct;hitsEl;knockedEl;ammoEl;ammoCurrent;ammoReserve;qualityEl;feed=[];toastTimer=0;toastToken=0;lastSecond=-1;mode="loading";constructor(t){const e=document.createElement("div");e.id="hud-layer",e.innerHTML=ly,t.appendChild(e),this.hud=this.el("hud"),this.overlay=this.el("overlay"),this.overlayTitle=this.el("overlay-title"),this.overlaySub=this.el("overlay-sub"),this.overlayError=this.el("overlay-error"),this.loadFill=this.el("overlay-load-fill"),this.loadMsg=this.el("overlay-load-msg"),this.loadPct=this.el("overlay-load-pct"),this.beginButton=this.el("overlay-begin"),this.note=this.el("overlay-note"),this.gunsmithButton=this.el("overlay-gunsmith"),this.gunsmithButton.addEventListener("click",()=>this.onGunsmith?.()),this.gunEl=this.el("hud-gun"),this.timeEl=this.el("hud-time"),this.dateEl=this.el("hud-date"),this.fpsEl=this.el("hud-fps"),this.feedEl=this.el("hud-feed"),this.toastEl=this.el("hud-toast"),this.resetEl=this.el("hud-reset"),this.lightChip=this.el("hud-light"),this.lightState=this.el("hud-light-state"),this.laserChip=this.el("hud-laser"),this.laserState=this.el("hud-laser-state"),this.stanceEl=this.el("hud-stance"),this.reloadEl=this.el("hud-reload"),this.reloadFill=this.el("hud-reload-fill"),this.reloadPct=this.el("hud-reload-pct"),this.hitsEl=this.el("hud-hits"),this.knockedEl=this.el("hud-knocked"),this.ammoEl=this.el("hud-ammo"),this.ammoCurrent=this.el("hud-ammo-current"),this.ammoReserve=this.el("hud-ammo-reserve"),this.qualityEl=this.el("hud-quality"),this.beginButton.addEventListener("click",()=>{this.beginButton.disabled||this.onBegin?.()}),this.qualityEl.addEventListener("mousedown",n=>{n.stopPropagation(),n.preventDefault()}),this.qualityEl.addEventListener("click",n=>{n.stopPropagation(),this.onCycleQuality?.()})}setQualityLabel(t){const e=t==="potato"?"Potato":t==="balanced"?"Balanced":"High";this.setText(this.qualityEl,`Quality: ${e}`),this.qualityEl.dataset.mode=t}get isPlayingVisible(){return this.mode==="hidden"}get overlayMode(){return this.mode}el(t){const e=document.getElementById(t);if(!e)throw new Error(`BodycamHUD: missing #${t}`);return e}setText(t,e){t.textContent!==e&&(t.textContent=e)}showOverlay(t){this.mode=t,this.overlay.dataset.mode=t,this.overlay.classList.remove("is-hidden"),this.hud.classList.add("is-hidden")}showLoading(t,e="INITIALIZING"){this.showOverlay("loading"),this.setProgress(t,e)}setProgress(t,e){const n=Math.min(1,Math.max(0,t)),i=`${Math.round(n*100)}%`;this.loadFill.style.width=i,this.setText(this.loadPct,i),e&&this.setText(this.loadMsg,e)}showReady(t="Start recording",e="Live-fire training range"){this.showOverlay("ready"),this.overlayTitle.textContent="Killhouse 03",this.setText(this.overlaySub,e),this.setProgress(1,"Range ready"),this.gunsmithButton.disabled=!1,this.overlayError.textContent="",this.beginButton.disabled=!1,this.beginButton.textContent=t,this.setText(this.note,"Headphones recommended. Click the viewport to capture the mouse. Esc pauses.")}showPaused(t="Pointer released. Session is frozen.",e="Resume recording"){this.showOverlay("paused"),this.overlayTitle.textContent="Recording paused",this.setText(this.overlaySub,t),this.overlayError.textContent="",this.beginButton.disabled=!1,this.beginButton.textContent=e,this.setText(this.note,"Press ` (or H) for the settings panel while paused.")}showError(t){this.showOverlay("error"),this.overlayTitle.textContent="Camera unavailable",this.setText(this.overlaySub,"The body-worn camera could not start."),this.overlayError.textContent=t,this.beginButton.disabled=!0,this.beginButton.textContent="Unavailable"}hideAll(){this.hideOverlay(),this.hud.classList.add("is-hidden")}hideOverlay(){this.mode="hidden",this.overlay.dataset.mode="hidden",this.overlay.classList.add("is-hidden"),this.hud.classList.remove("is-hidden")}pushHit(t,e,n){const i=performance.now(),s=document.createElement("div");s.className=`hud-hit${n?" is-down":""}`;const a=document.createElement("span");a.className="hud-hit-label",a.textContent=t;const r=document.createElement("span");for(r.className="hud-hit-tag",r.textContent=n?"DOWN":"HIT",s.append(a,r),this.feedEl.appendChild(s),this.feed.push({el:s,removeAt:i+2600});this.feed.length>5;)this.feed.shift()?.el.remove()}flashToast(t,e="info"){this.toastToken+=1;const n=this.toastToken;window.clearTimeout(this.toastTimer),this.toastEl.textContent=t,this.toastEl.dataset.tone=e,this.toastEl.classList.add("is-on"),this.toastTimer=window.setTimeout(()=>{n===this.toastToken&&this.toastEl.classList.remove("is-on")},1700)}clearFeed(){for(const t of this.feed)t.el.remove();this.feed.length=0}update(t,e){const n=new Date(Date.now()),i=n.getSeconds();if(i!==this.lastSecond){this.lastSecond=i;const l=String(n.getHours()).padStart(2,"0"),h=String(n.getMinutes()).padStart(2,"0"),d=String(i).padStart(2,"0");this.setText(this.timeEl,`${l}:${h}:${d}`),this.setText(this.dateEl,`${n.getFullYear()}.${String(n.getMonth()+1).padStart(2,"0")}.${String(n.getDate()).padStart(2,"0")}`)}this.setText(this.fpsEl,`${Math.round(t.fps)} FPS`);const s=Math.max(1,t.magazineSize),a=Math.max(0,Math.min(100,Math.round(t.ammo/s*4)*25));this.setText(this.ammoCurrent,`${a}%`),this.setText(this.ammoReserve,String(t.reserve));const r=a===0&&!t.isReloading;this.ammoEl.classList.toggle("is-low",a>0&&a<=25&&!t.isReloading),this.ammoEl.classList.toggle("is-empty",r),this.ammoEl.classList.toggle("is-loading",t.isReloading),this.setText(this.gunEl,t.gunName),this.lightChip.classList.toggle("is-on",t.flashlightOn===!0),this.laserChip.classList.toggle("is-on",t.laserOn===!0),this.setText(this.lightState,t.flashlightOn===null?"NONE":t.flashlightOn?"ON":"OFF"),this.setText(this.laserState,t.laserOn===null?"NONE":t.laserOn?"ON":"OFF"),this.setText(this.stanceEl,t.stance),this.stanceEl.dataset.stance=t.stance;const c=t.isReloading;if(this.reloadEl.classList.toggle("is-active",c),c){const l=`${Math.round(Math.max(0,Math.min(1,t.reloadProgress))*100)}%`;this.reloadFill.style.width=l,this.setText(this.reloadPct,l)}this.setText(this.hitsEl,String(t.hits)),this.setText(this.knockedEl,`${t.knocked}/${t.popperTotal}`),this.knockedEl.classList.toggle("is-alert",t.popperTotal>0&&t.knocked>=t.popperTotal),this.resetEl.classList.toggle("is-visible",t.nearReset&&!c);for(let l=this.feed.length-1;l>=0;l--){const h=this.feed[l];e>=h.removeAt&&(h.el.remove(),this.feed.splice(l,1))}}}const hy=[{label:"Recoil control",value:o=>1/(1+o.recoil)},{label:"Accuracy",value:o=>1/(1+o.spread*.8)},{label:"Aim speed",value:o=>1.3-o.aimTime*.55},{label:"Movement",value:o=>(o.mobility-.7)/.35},{label:"Quietness",value:o=>1-o.loudness/1.7}];function dy(o){const t=o.root.clone(!0),e=n=>t.getObjectByName(n);return{...o,root:t,slide:e("pistol_slide"),magazine:e("pistol_magazine"),triggerPivot:e("trigger_pivot"),muzzle:e("muzzle_anchor"),flashlightLens:e("flashlight_lens_anchor"),laserEmitter:e("laser_emitter_anchor")}}class uy{constructor(t,e,n,i,s){this.renderer=e,this.saved=i,this.onChange=s,this.pistol=dy(n),this.scene.background=new gt(2896694);const a=new kl(16773596,5.5);a.position.set(1.4,2.4,1.6);const r=new kl(10471654,5);r.position.set(-1.6,1,-2),this.scene.add(a,r,new Mu(12175052,4866616,3),this.turntable),this.root.className="gunsmith",this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-label","Gunsmith"),this.root.hidden=!0,t.appendChild(this.root),this.root.addEventListener("click",c=>this.click(c)),this.root.addEventListener("pointerdown",c=>{c.target.closest("button")||(this.drag={x:c.clientX,y:c.clientY},this.root.setPointerCapture(c.pointerId))}),this.root.addEventListener("pointermove",c=>{this.drag&&(this.yaw+=(c.clientX-this.drag.x)*.008,this.pitch=Dt.clamp(this.pitch+(c.clientY-this.drag.y)*.006,-.7,.9),this.drag={x:c.clientX,y:c.clientY},this.idle=0)});for(const c of["pointerup","pointercancel"])this.root.addEventListener(c,()=>this.drag=null);for(const c of["mousedown","mouseup"])this.root.addEventListener(c,l=>l.stopPropagation());window.addEventListener("keydown",c=>{!this.isOpen||c.repeat||(c.code==="Escape"||c.code==="KeyG")&&(c.stopImmediatePropagation(),this.close())},!0)}renderer;saved;onChange;isOpen=!1;root=document.createElement("section");scene=new dc;camera=new Ye(26,1,.05,20);turntable=new zt;pistol;size=new dt;gun="g17";slot="optic";asset=null;onClose=null;yaw=.5;pitch=.12;idle=0;span=.8;drag=null;open(t,e){this.gun=t,this.onClose=e,this.isOpen=!0,this.root.hidden=!1,this.yaw=.5,this.pitch=.12,this.refresh(),this.root.querySelector('[data-gun][aria-pressed="true"]')?.focus()}close(){this.isOpen=!1,this.root.hidden=!0,this.asset?.dispose(),this.asset?.root.removeFromParent(),this.asset=null,this.onClose?.()}click(t){const e=t.target.closest("button");if(!e)return;const{gun:n,slot:i,part:s,act:a}=e.dataset;if(a==="done")return this.close();if(a==="strip")this.saved.fitted[this.gun]={};else if(n)this.gun=n;else if(i)this.slot=i;else if(s!==void 0){const l={...this.saved.fitted[this.gun]};s?l[this.slot]=s:delete l[this.slot],this.saved.fitted[this.gun]=l}i||this.onChange(this.gun);const r=e.dataset;this.refresh(!!i),[...this.root.querySelectorAll("button")].find(l=>l.dataset.gun===r.gun&&l.dataset.slot===r.slot&&l.dataset.part===r.part&&l.dataset.act===r.act)?.focus()}refresh(t=!1){const e=yi[this.gun],n=this.saved.fitted[this.gun],i=wc.filter(u=>e.slots[u]);i.includes(this.slot)||(this.slot=i[0]);const s=za(this.gun,{}),a=za(this.gun,n),r=Bs.map((u,f)=>`
      <button type="button" data-gun="${u}" aria-pressed="${u===this.gun}">
        <kbd>${f+1}</kbd><b>${yi[u].name}</b><span>${yi[u].kind}</span>
      </button>`).join(""),c=i.map(u=>`
      <button type="button" data-slot="${u}" aria-pressed="${u===this.slot}">
        <span>${wd[u]}</span><b>${n[u]?ql[n[u]].name:"Standard"}</b>
      </button>`).join(""),l=["",...e.slots[this.slot]??[]].map(u=>{const f=ql[u],m=(n[this.slot]??"")===u;return`<button type="button" data-part="${u}" aria-pressed="${m}"><b>${f?.name??"Standard"}</b><span>${f?.note??"As it left the bench"}</span></button>`}).join(""),h=hy.map(({label:u,value:f})=>{const m=y=>Math.round(Dt.clamp(y,.03,1)*100),x=m(f(s)),g=m(f(a)),p=g-x,v=p>0?"up":p<0?"down":"";return`<div class="gs-bar"><span>${u}</span><i style="--a:${Math.min(x,g)}%;--b:${Math.max(x,g)}%" class="${v}"></i><em class="${v}">${p?(p>0?"+":"")+p:""}</em></div>`}).join("");if(this.root.innerHTML=`
      <header><h2>Gunsmith</h2><p>Drag to turn the gun. Changes save as you make them.</p>
        <button type="button" data-act="strip">Remove all parts</button><button type="button" data-act="done" class="gs-done">Done <kbd>G</kbd></button></header>
      <nav aria-label="Guns">${r}</nav>
      <div class="gs-slots" role="group" aria-label="Slots">${c}</div>
      <div class="gs-parts" role="group" aria-label="${wd[this.slot]} options">${l}</div>
      <div class="gs-stats"><h3>${e.name}</h3>
        <p>${a.magSize} rounds, ${e.auto?"full auto":e.reloadStyle==="shell"?"pump action":"semi auto"}, ${Math.round(a.rpm)} rpm, ${a.zoom}x sight</p>${h}</div>`,t&&this.asset)return;this.asset?.dispose(),this.asset?.root.removeFromParent(),this.asset=this.gun==="g17"?Vu(this.pistol,n,this.pistol.environment):Gu(this.gun,n,this.pistol.environment),this.turntable.position.set(0,0,0),this.turntable.rotation.set(0,0,0),this.turntable.add(this.asset.root),this.asset.root.position.set(0,-.06,-.045),this.turntable.updateMatrixWorld(!0);const d=new Ge().setFromObject(this.asset.root);this.asset.root.position.sub(d.getCenter(new S)),this.span=Math.max(.34,d.getSize(new S).z)}render(t){const e=this.renderer;this.drag||(this.idle+=t),this.idle>3&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.yaw+=t*.12),this.turntable.rotation.set(0,this.yaw+Math.PI/2,0),e.getSize(this.size),this.camera.aspect=this.size.x/this.size.y;const n=Math.tan(Dt.degToRad(this.camera.fov/2)),i=this.span/(2*n*this.camera.aspect*.5);this.camera.position.set(0,Math.sin(this.pitch)*i,Math.cos(this.pitch)*i),this.camera.lookAt(0,0,0),this.camera.setViewOffset(this.size.x,this.size.y,0,this.size.y*.07,this.size.x,this.size.y);const s=e.toneMapping,a=e.shadowMap.enabled;e.setRenderTarget(null),e.toneMapping=Ql,e.shadowMap.enabled=!1,e.render(this.scene,this.camera),e.toneMapping=s,e.shadowMap.enabled=a}}class fy{root=document.createElement("div");lens;reticle;shown=!1;constructor(t){this.root.className="scope",this.root.setAttribute("aria-hidden","true");let e="";for(let n=1;n<=5;n++){const i=n*9,s=n%5===0?4:2.2;e+=`M${-i} ${-s}V${s}M${i} ${-s}V${s}M${-s} ${i}H${s}`,n<4&&(e+=`M${-s} ${-i}H${s}`)}this.root.innerHTML=`
      <div class="scope-lens"></div>
      <svg class="scope-reticle" viewBox="-100 -100 200 200">
        <path class="scope-fine" d="M-60 0H-3M3 0H60M0 -60V-3M0 3V60${e}"/>
        <path class="scope-post" d="M-100 0H-60M60 0H100M0 60V100"/>
        <circle r="0.9"/>
      </svg>`,this.lens=this.root.querySelector(".scope-lens"),this.reticle=this.root.querySelector(".scope-reticle"),t.appendChild(this.root)}update(t,e,n){const i=t>0;if(i!==this.shown&&(this.shown=i,this.root.classList.toggle("is-on",i)),!i)return;this.root.style.opacity=t.toFixed(3);const s=(-n.yaw*520).toFixed(1),a=(n.pitch*520).toFixed(1);this.lens.style.transform=`translate(${s}px, ${a}px) scale(${(1.12-.12*t).toFixed(3)})`,this.reticle.style.transform=`rotate(${(-n.roll*20).toFixed(2)}deg)`,this.root.dataset.zoom=String(e)}}const Xu="killhouse.loadouts",py={g17:{},mp5:{side:"light",optic:"reddot"},ak47:{side:"light"},akt:{side:"light",muzzle:"suppressor"},aug:{side:"light"},garand:{side:"light"},m4s:{side:"light"},r870:{side:"light"}};function my(){const o={last:"g17",fitted:structuredClone(py)};try{const t=JSON.parse(window.localStorage.getItem(Xu)??"null");for(const e of Bs)t?.fitted?.[e]&&(o.fitted[e]=Du(e,t.fitted[e])),t?.last===e&&(o.last=e)}catch{}return o}function Fd(o,t){o.last=t;try{window.localStorage.setItem(Xu,JSON.stringify(o))}catch{}}const Kl={fisheye:.72,deadzone:4.5,sensitivity:1,aimSensitivity:1,volume:.82,exposure:0,grain:.55,chromatic:.5,vignette:.62,motionBlur:.75,bloom:.55,bob:1,fov:96,autoExposure:!0},mi=o=>`${Math.round(o*100)}%`,gy=o=>`${o>=0?"+":"−"}${Math.abs(o).toFixed(2)} EV`,Bd=[{key:"sensitivity",label:"MOUSE SENSITIVITY",min:.1,max:4,step:.05,format:o=>`${o.toFixed(2)}x`},{key:"aimSensitivity",label:"AIMED SENSITIVITY",min:.2,max:2,step:.05,format:o=>`${o.toFixed(2)}x`},{key:"volume",label:"VOLUME",min:0,max:1,step:.01,format:mi},{key:"fisheye",label:"FISHEYE LENS",min:0,max:1,step:.01,format:mi},{key:"deadzone",label:"AIM DEADZONE",min:0,max:12,step:.1,format:o=>`${o.toFixed(1)}°`},{key:"exposure",label:"EXPOSURE BIAS",min:-2,max:2,step:.05,format:gy},{key:"grain",label:"SENSOR GRAIN",min:0,max:1.5,step:.01,format:mi},{key:"chromatic",label:"CHROMATIC ABERRATION",min:0,max:1,step:.01,format:mi},{key:"vignette",label:"VIGNETTE",min:0,max:1,step:.01,format:mi},{key:"motionBlur",label:"MOTION BLUR",min:0,max:1.5,step:.01,format:mi},{key:"bloom",label:"HIGHLIGHT BLOOM",min:0,max:1.5,step:.01,format:mi},{key:"bob",label:"HEAD BOB SCALE",min:0,max:2,step:.01,format:mi},{key:"fov",label:"BASE FOV",min:78,max:112,step:1,format:o=>`${o.toFixed(0)}°`}];class xy{onChange;onOpen;onClose;onQuality;root;settings;valueEls=new Map;inputEls=new Map;qualityBtns=new Map;autoInput;fpsEl;evEl;modeEl;openState=!1;constructor(t,e,n){this.settings=e,this.onChange=n;const i=document.createElement("aside");i.id="debug-panel",i.className="debug-panel",i.setAttribute("aria-hidden","true"),i.innerHTML=`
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
    `,t.appendChild(i),this.root=i;const s=i.querySelector(".debug-rows");if(!s)throw new Error("DebugPanel: missing rows container");for(const d of Bd){const u=document.createElement("label");u.className="debug-row";const f=document.createElement("span");f.className="debug-row-head";const m=document.createElement("span");m.textContent=d.label;const x=document.createElement("output");x.className="debug-row-value",f.append(m,x);const g=document.createElement("input");g.type="range",g.min=String(d.min),g.max=String(d.max),g.step=String(d.step),g.value=String(this.settings[d.key]),g.dataset.key=d.key,g.addEventListener("input",()=>{const p=Number(g.value);this.settings[d.key]=p,x.textContent=d.format(p),this.emit()}),u.append(f,g),s.appendChild(u),this.valueEls.set(d.key,x),this.inputEls.set(d.key,g)}const a=document.createElement("label");a.className="debug-row debug-toggle";const r=document.createElement("span");r.textContent="AUTO EXPOSURE";const c=document.createElement("input");c.type="checkbox",c.checked=this.settings.autoExposure,c.addEventListener("change",()=>{this.settings.autoExposure=c.checked,this.emit()}),a.append(r,c),s.appendChild(a),this.autoInput=c,this.fpsEl=i.querySelector("#debug-fps")??i.appendChild(document.createElement("span")),this.evEl=i.querySelector("#debug-ev")??i.appendChild(document.createElement("span")),this.modeEl=i.querySelector("#debug-mode")??i.appendChild(document.createElement("span")),i.querySelector(".debug-close")?.addEventListener("click",()=>this.close()),i.querySelector(".debug-reset")?.addEventListener("click",()=>this.restoreDefaults()),i.querySelectorAll(".debug-quality-opts button").forEach(d=>{const u=d.dataset.quality;u&&(this.qualityBtns.set(u,d),d.addEventListener("click",()=>this.onQuality?.(u)))}),this.syncControls()}setQuality(t){for(const[e,n]of this.qualityBtns){const i=e===t;n.classList.toggle("is-active",i),n.setAttribute("aria-pressed",i?"true":"false")}}get isOpen(){return this.openState}emit(){this.onChange?.({...this.settings})}syncControls(){for(const t of Bd){const e=this.inputEls.get(t.key),n=this.valueEls.get(t.key);e&&(e.value=String(this.settings[t.key])),n&&(n.textContent=t.format(this.settings[t.key]))}this.autoInput.checked=this.settings.autoExposure}restoreDefaults(){Object.assign(this.settings,Kl),this.syncControls(),this.emit()}open(){this.openState||(this.openState=!0,this.root.classList.add("is-open"),this.root.setAttribute("aria-hidden","false"),this.syncControls(),this.onOpen?.())}close(){this.openState&&(this.openState=!1,this.root.classList.remove("is-open"),this.root.setAttribute("aria-hidden","true"),this.onClose?.())}toggle(){this.openState?this.close():this.open()}setReadout(t,e,n){if(!this.openState)return;const i=`${Math.round(t)} FPS`;this.fpsEl.textContent!==i&&(this.fpsEl.textContent=i);const s=`AE ${e>=0?"+":"−"}${Math.abs(e).toFixed(2)} EV`;this.evEl.textContent!==s&&(this.evEl.textContent=s),this.modeEl.textContent!==n&&(this.modeEl.textContent=n),this.root.dataset.mode=n}}const qu="killhouse.quality",Xr=["high","balanced","potato"],vy={high:"High",balanced:"Balanced",potato:"Potato"};function _y(o){const t=o.getContext(),e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER));return/swiftshader|llvmpipe|basic render/i.test(n)?"potato":/arc\(?(tm)?\)? ?[ab]\d|radeon (rx|pro)|geforce|nvidia/i.test(n)?"high":/intel|iris|uhd|radeon|vega|mali|adreno|powervr/i.test(n)?"balanced":"high"}function My(){try{const o=window.localStorage.getItem(qu);if(o==="high"||o==="balanced"||o==="potato")return o}catch{}return null}function yy(o){try{window.localStorage.setItem(qu,o)}catch{}}const Yu="killhouse.settings";function Sy(){const o={...Kl};try{const t=JSON.parse(window.localStorage.getItem(Yu)??"{}");for(const[e,n]of Object.entries(Kl))typeof t[e]==typeof n&&Object.assign(o,{[e]:t[e]})}catch{}return o}function by(o){try{window.localStorage.setItem(Yu,JSON.stringify(o))}catch{}}const qr={x:0,y:0,amount:0};function wy(o){const t=window.devicePixelRatio||1;return o==="potato"?Math.min(t,1)*.55:o==="balanced"?Math.min(t,1)*.85:Math.min(t,1.25)}function Ms(){return new Promise(o=>{window.requestAnimationFrame(()=>o())})}async function Ey(){const o=document.querySelector("#app");if(!o)throw new Error("KILLHOUSE: #app container is missing");const t=new URLSearchParams(window.location.search),e=t.get("autostart")==="1",n=document.createElement("canvas");n.id="viewport",n.tabIndex=0,n.setAttribute("role","application"),n.setAttribute("aria-label","Killhouse first-person viewport"),o.appendChild(n);const i=new cy(o);i.showLoading(.01,"Starting renderer");const s=My();let a=s??"high",r=a==="balanced"?"balanced":"high",c=!1,l=1;const h={warm:0,time:0,frames:0,goodWindows:0},d={warm:0,time:0,frames:0};function u(){return wy(a)*l}function f(){return a==="potato"?.55:.6}const m=Sy(),x=new gv,g=new Qx(n);e&&g.setUnlockedInput(!0),n.addEventListener("mousedown",()=>{g.isLocked||g.requestPointerLock()});let p=null,v=!1,y=0,M=!1,T=null;const E=my(),R=new fy(o),C=new xy(o,m,G=>{b(G)});C.onOpen=()=>{p&&v&&!e&&g.exitPointerLock()};let _;try{_=new $x({canvas:n,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(G){const it=G instanceof Error?G.message:String(G);i.showError(`WebGL2 could not be initialised in this browser.
${it}`);return}s||(a=_y(_)),a!=="potato"&&(r=a),_.setPixelRatio(u()),_.setSize(window.innerWidth,window.innerHeight,!1),_.shadowMap.enabled=!0,_.shadowMap.type=zd,_.toneMapping=Bn,_.outputColorSpace=Ee,_.setClearColor(263687,1);function b(G){if(!p)return;p.rig.setDeadzoneDegrees(G.deadzone),p.rig.sensitivityScale=G.sensitivity,p.rig.aimSensitivity=G.aimSensitivity,x.setVolume(G.volume),by(G),p.rig.setBobScale(G.bob),p.rig.setBaseFov(G.fov);const it=a==="balanced";p.post.setParams({fisheye:G.fisheye,chromatic:it?G.chromatic*.6:G.chromatic,vignette:G.vignette,grain:it?G.grain*.7:G.grain,bloom:it?0:G.bloom,motionBlur:it?0:G.motionBlur,exposureBias:G.exposure,autoExposure:G.autoExposure})}function P(){const G=window.innerWidth,it=window.innerHeight,Ct=u();_.setPixelRatio(Ct),_.setSize(G,it,!1),p&&(p.camera.aspect=G/it,p.camera.updateProjectionMatrix(),p.post.setSize(G,it,Ct),p.weapon.setRenderHeight(_.domElement.height))}function D(){P(),h.warm=0,h.time=0,h.frames=0,h.goodWindows=0}function F(G){return G==="potato"?"Potato mode on — 0.55x resolution, no shadows, no post FX (P to undo)":G==="balanced"?"Balanced mode — 0.85x resolution, no MSAA, bloom and motion blur off":"High quality — full bodycam post FX and shadows"}function O(G,it,Ct=!0){if(a=G,G!=="potato"&&(r=G),l=1,d.warm=0,d.time=0,d.frames=0,h.warm=0,h.time=0,h.frames=0,h.goodWindows=0,!p)return;const I=p;_.shadowMap.enabled=G!=="potato",_.shadowMap.autoUpdate=!1,_.shadowMap.needsUpdate=!0,I.weapon.setQuality(G),I.ballistics.setQuality(G),I.map.setQuality(G),I.targets.setQuality(G),T?.set(G==="potato"),I.post.setQuality(G),b(I.settings),P(),I.post.compile(),I.hud.setQualityLabel(G),I.debugPanel.setQuality(G),Ct&&yy(G),it&&I.hud.flashToast(F(G),"info")}function H(G){const it=[];G.scene.traverse(Ct=>{Ct instanceof Io||(it.push([Ct,Ct.visible,Ct.frustumCulled]),Ct.visible=!0,Ct.frustumCulled=!1)}),_.shadowMap.needsUpdate=!0,G.post.render(1/60,qr,0),_.getContext().finish();for(const[Ct,I,Kt]of it)Ct.visible=I,Ct.frustumCulled=Kt}function V(G){c=!0,O(G,!0)}i.onCycleQuality=()=>{if(!p)return;const G=Xr[(Xr.indexOf(a)+1)%Xr.length];V(G)},C.onQuality=G=>{p&&(c=!0,O(G,!0))};function Z(){C.isOpen?C.close():C.open()}i.onBegin=()=>{if(x.unlock(),!!p){if(e){v=!0,i.hideOverlay();return}if(g.isLocked){v=!0,i.hideOverlay();return}g.requestPointerLock(),window.clearTimeout(y),y=window.setTimeout(()=>{g.isLocked||v||(nt(),M||(M=!0,i.flashToast("Free-mouse mode: park the cursor on an edge to keep turning","info")))},650)}},g.onLockChange=G=>{if(p)if(G){if(M=!1,e){g.consumeMouseDelta();return}window.clearTimeout(y),v=!0,C.isOpen&&C.close(),i.hideOverlay(),g.consumeMouseDelta()}else!e&&v&&!g.hasUnlockedInput&&(v=!1,i.showPaused())},g.onLockError=()=>{!p||g.isLocked||(e||nt(),M||(M=!0,i.flashToast("Free-mouse mode: park the cursor on an edge to keep turning","info")))};function z(){if(!p||p.gunsmith.isOpen)return;const G=v;v=!1,C.isOpen&&C.close(),i.hideAll(),p.gunsmith.open(p.weapon.gunId,()=>{p&&(G?i.onBegin?.():i.showPaused("Loadout saved.","Start recording"))}),g.isLocked&&g.exitPointerLock()}i.onGunsmith=z;function nt(){!p||v||(g.setUnlockedInput(!0),v=!0,C.isOpen&&C.close(),i.hideOverlay())}window.addEventListener("resize",()=>{P(),d.warm=0,d.time=0,d.frames=0,h.warm=0,h.time=0,h.frames=0,h.goodWindows=0}),document.addEventListener("visibilitychange",()=>{document.hidden&&v&&!e&&g.exitPointerLock()});function st(G){G.targets.resetAll(),G.audio.resetClunk(),G.audio.resetBeep(),G.audio.resetMechanism(),G.rig.addPositionJolt(.02,.012),G.hud.clearFeed(),G.hud.flashToast("Targets reset","info")}try{const G=x.preload();i.setProgress(.03,"Loading pistol");const it=await t_(_,ot=>{i.setProgress(.03+Math.min(1,Math.max(0,ot))*.42,"Loading pistol")});i.setProgress(.46,"Loading guns");const Ct=await EM(it.environment,ot=>i.setProgress(.46+ot*.17,"Loading guns"));i.setProgress(.64,"Loading dummies");const I=await ey(it.environment);i.setProgress(.67,"Loading arms");const Kt=await bc.load(it.environment);await Ms();const Pt=window.innerWidth,Nt=window.innerHeight,ct=new dc,$t=new Ye(96,Pt/Nt,.025,70);ct.add($t);const pt=new tv($t),yt=new Jx,te=new pv(_,ct,$t);te.setSize(Pt,Nt,u());const re=_.capabilities.getMaxAnisotropy();i.setProgress(.78,"Building range"),await Ms();const L=new H_(ct,yt,it.environment,re);yt.setSpawn(L.spawn.x,L.spawn.z),i.setProgress(.84,"Setting targets"),await Ms();const w=new ry(ct,it.environment,re,I);for(const[ot,ft,Yt,N,at]of w.solids)yt.addBox(ot,ft,0,at,Yt,N);yt.addBox(w.resetSwitchPosition.x-.36,w.resetSwitchPosition.x+.36,0,1.5,w.resetSwitchPosition.z-.36,w.resetSwitchPosition.z+.36),T=new ty(["killhouse_map","steel_target_range"].flatMap(ot=>ct.getObjectByName(ot)??[]));const B=w.targets.reduce((ot,ft)=>ot+(ft.kind==="popper"||ft.kind==="dummy"?1:0),0);i.setProgress(.88,"Preparing ballistics"),await Ms();const K=new mM({scene:ct,camera:$t,audio:x,targets:w,physics:yt,solids:L.solids,environment:it.environment,onTargetHit:ot=>{i.pushHit(ot.label,ot.kind,ot.knockedNow)},onReset:()=>{i.clearFeed(),i.flashToast("Targets reset","info")}}),Q=new JM(ct,$t,pt,yt,x,K,it,Kt);Q.onShotFired=()=>{te.kickExposure(.32+Q.lastShotStrength*.14)},Q.onDryFire=()=>{i.flashToast("Slide locked — press R to reload","warn")};const Y=new uy(o,_,it,E,ot=>{Fd(E,ot),Q.equip(ot,E.fitted[ot])}),Tt=Bs.find(ot=>ot===t.get("gun"));Tt?Q.equip(Tt,Du(Tt,Object.fromEntries(t))):Q.equip(E.last,E.fitted[E.last]),p={renderer:_,scene:ct,camera:$t,rig:pt,physics:yt,map:L,targets:w,ballistics:K,weapon:Q,post:te,input:g,audio:x,hud:i,debugPanel:C,settings:m,testMode:e,gunsmith:Y,popperTotal:B,...{equip(ot,ft){Q.equip(ot,ft??E.fitted[ot])},teleport(ot,ft,Yt=0,N=0){yt.setSpawn(ot,ft),pt.reset(Yt,N)},aimAt(ot,ft,Yt){const N=$t.getWorldPosition(new S),at=ot-N.x,mt=ft-N.y,bt=Yt-N.z,rt=Math.atan2(-at,-bt),tt=Math.atan2(mt,Math.hypot(at,bt));pt.reset(rt,tt)},resetTargets(){p&&st(p)},setQuality(ot,ft=!0){ft&&(c=!0),O(ot,!1)},getQuality(){return a},getRenderScale(){return l}}},window.__killhouse=p,O(a,!1,!1),pt.update(1/60,yt,{lean:0,ads:0,sprinting:!1}),Q.update(1/60,g),g.consumeMouseDelta(),g.endFrame(),i.setProgress(.94,"Calibrating camera"),await Ms(),Ct.forEach(ot=>_.initTexture(ot));const Rt=Q.prebuild(E.fitted),Lt=[...K.decalSamples(),w.markSample()];ct.add(...Rt,...Lt);const lt=a,vt=["high","balanced","potato"],Gt=[...vt.slice(vt.indexOf(lt)+1),lt];for(let ot=0;ot<Gt.length;ot++)i.setProgress(.94+.05*ot/Gt.length,"Loading every room"),await Ms(),O(Gt[ot],!1,!1),await te.precompile(),H(p);await G,ct.remove(...Lt),Rt.forEach(ot=>ot.removeFromParent()),te.render(1/60,qr,0),te.autoExpose.reset(_,1.2),e?(v=!0,i.hideOverlay()):i.showReady("Start recording")}catch(G){console.error("[KILLHOUSE] Boot failed",G),i.showError(G instanceof Error?G.message:String(G));return}let et=0;function wt(G,it,Ct){const{rig:I,physics:Kt,weapon:Pt,targets:Nt,audio:ct,map:$t,ballistics:pt,hud:yt}=G,te=g.consumeMouseDelta(),re=g.getEdgeTurn();if(re.x!==0||re.y!==0){const Y=780*it;te.x+=re.x*Y,te.y+=re.y*Y}I.applyLook(te.x,te.y);const L=g.getMoveAxes(),w=g.sprintHeld,B=Pt.getAdsRequest(g,L.forward,w),K=B>.5,Q=w&&!K&&!Pt.isReloading;Kt.update(it,{forward:L.forward,strafe:L.strafe,sprint:Q,speedScale:Pt.getSpeedScale(K),yaw:I.getAimYaw()}),I.update(it,Kt,{lean:g.getLeanAxis(),ads:B,sprinting:Kt.sprinting}),Bs.forEach((Y,Tt)=>{!g.wasPressed(`Digit${Tt+1}`)||Pt.gunId===Y||(Pt.equip(Y,E.fitted[Y]),Fd(E,Y),ct.magInsert())}),Pt.update(it,g),g.wasPressed("KeyX")&&(Nt.isNearResetSwitch(Kt.position)?st(G):yt.flashToast("Reset console is in the entry bay","warn")),Kt.justStepped&&ct.footstep($t.getFloorSurface(Kt.position.x,Kt.position.z),Kt.sprinting),et=Math.max(0,et-it),et<=0&&Pt.reserve<Pt.reserveMax&&$t.getNearbyAmmoCrate(Kt.position.x,Kt.position.z)>=0&&(Pt.refillReserve(),et=3,ct.uiClick(),yt.flashToast(`Ammo crate — reserve ${Pt.reserve}`,"info")),$t.update(it,Ct,G.camera.position),Nt.update(it,Ct),pt.update(it)}let Wt=performance.now(),kt=0,St=60,j=1e3/60,J=1.2,Mt=0;function Ft(G){if(window.requestAnimationFrame(Ft),!p)return;const it=p;n.classList.toggle("is-playing",v);const Ct=Math.min(Math.max((G-Wt)/1e3,0),.1);Wt=G,j+=(Ct*1e3-j)*.08,St=1e3/Math.max(j,.001);const I=Math.min(Ct,.05);if(it.gunsmith.isOpen){it.gunsmith.render(Ct),g.consumeMouseDelta(),g.endFrame();return}if(g.wasPressed("KeyG")&&v){z(),g.endFrame();return}(g.wasPressed("KeyH")||g.wasPressed("Backquote"))&&Z(),g.wasPressed("KeyP")&&V(a==="potato"?r:"potato");const Kt=v&&document.visibilityState!=="hidden";if(Kt){if(h.warm+=Ct,h.warm>.8&&(h.time+=Ct,h.frames+=1,h.time>=.5)){const pt=h.frames/Math.max(h.time,1e-4);h.time=0,h.frames=0;const yt=f();pt<53&&l>yt?(l=Math.max(yt,l*(pt<36?.82:.9)),D()):pt>59.2&&l<1?(h.goodWindows+=1,h.goodWindows>=8&&(l=Math.min(1,l*1.06),D())):pt<=59.2&&(h.goodWindows=0)}}else h.warm=0,h.time=0,h.frames=0,h.goodWindows=0;if(Kt){if(d.warm+=Ct,d.warm>1.5&&!c&&a!=="potato"&&(d.time+=Ct,d.frames+=1,d.time>=2)){const pt=d.frames/d.time;if(d.time=0,d.frames=0,pt<26){const yt=a==="high"?"balanced":"potato";O(yt,!1),it.hud.flashToast(`Low FPS (${Math.round(pt)}) — switched to ${vy[yt]} mode. P toggles potato.`,"info")}}}else d.warm=0,d.time=0,d.frames=0;let Pt=qr;v&&(kt+=I,wt(it,I,kt),Pt=it.rig.getMotionBlur());const Nt=it.map.updateVisibility(it.camera);it.targets.setVisibilityMask(Nt),it.ballistics.setVisibilityMask(Nt),_.shadowMap.needsUpdate=it.weapon.lightLit&&(a==="high"||Mt++%2===0),it.post.render(v?I:0,Pt,kt),R.update(it.weapon.scopeBlend,it.weapon.zoom,it.rig.getWeaponLag());const ct=it.weapon,$t=ct.isReloading?"RELOAD":it.rig.adsBlend>.55?"ADS":it.rig.sprintBlend>.45?"SPRINT":"HIP";it.hud.update({ammo:ct.ammo,magazineSize:ct.magazineSize,reserve:ct.reserve,gunName:yi[ct.gunId].name,flashlightOn:ct.hasLight?ct.flashlightOn:null,laserOn:ct.hasLaser?ct.laserOn:null,isReloading:ct.isReloading,reloadProgress:ct.reloadFraction,stance:$t,hits:it.targets.totalHits,knocked:it.targets.knockedCount,popperTotal:it.popperTotal,nearReset:it.targets.isNearResetSwitch(it.physics.position),fps:St},G),C.isOpen&&(J=it.post.readExposureEv()),C.setReadout(St,Number.isFinite(J)?J:0,v?"LIVE":"PAUSED"),g.endFrame()}Wt=performance.now(),window.requestAnimationFrame(Ft)}Ey().catch(o=>{console.error("[KILLHOUSE] Fatal error",o)});

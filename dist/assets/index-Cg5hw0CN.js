(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Ml="180",jd=0,Ql=1,Kd=2,qh=1,Yh=2,jn=3,Jn=0,je=1,Ie=2,$n=0,ms=1,mn=2,Jl=3,tc=4,Zd=5,Ii=100,$d=101,Qd=102,Jd=103,tu=104,eu=200,nu=201,iu=202,su=203,Sa=204,ba=205,ru=206,ou=207,au=208,lu=209,cu=210,hu=211,du=212,uu=213,fu=214,wa=0,Ea=1,Ta=2,ys=3,Aa=4,Ra=5,Ca=6,Pa=7,yl=0,pu=1,mu=2,Fn=0,gu=1,xu=2,_u=3,jh=4,vu=5,Mu=6,yu=7,ec="attached",Su="detached",Kh=300,Ss=301,bs=302,La=303,Ia=304,_o=306,vn=1e3,ui=1001,ho=1002,Ke=1003,Zh=1004,Qs=1005,Oe=1006,no=1007,Kn=1008,Bn=1009,$h=1010,Qh=1011,ir=1012,Sl=1013,Ni=1014,on=1015,ti=1016,bl=1017,wl=1018,sr=1020,Jh=35902,td=35899,ed=1021,nd=1022,xn=1023,rr=1026,or=1027,El=1028,Tl=1029,id=1030,Al=1031,Rl=1033,io=33776,so=33777,ro=33778,oo=33779,Da=35840,Ua=35841,Na=35842,Fa=35843,Ba=36196,ka=37492,Oa=37496,za=37808,Ha=37809,Va=37810,Ga=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,ja=37816,Ka=37817,Za=37818,$a=37819,Qa=37820,Ja=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,rl=36285,ol=36286,ar=2300,lr=2301,wo=2302,nc=2400,ic=2401,sc=2402,bu=2500,wu=0,sd=1,al=2,Eu=3200,Tu=3201,Cl=0,Au=1,En="",be="srgb",Ze="srgb-linear",uo="linear",fe="srgb",Gi=7680,rc=519,Ru=512,Cu=513,Pu=514,rd=515,Lu=516,Iu=517,Du=518,Uu=519,ll=35044,di=35048,oc="300 es",Nn=2e3,fo=2001;class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ac=1234567;const tr=Math.PI/180,ws=180/Math.PI;function Cn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[r&255]+ze[r>>8&255]+ze[r>>16&255]+ze[r>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function $t(r,t,e){return Math.max(t,Math.min(e,r))}function Pl(r,t){return(r%t+t)%t}function Nu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Fu(r,t,e){return r!==t?(e-r)/(t-r):0}function er(r,t,e){return(1-e)*r+e*t}function Bu(r,t,e,n){return er(r,t,1-Math.exp(-e*n))}function ku(r,t=1){return t-Math.abs(Pl(r,t*2)-t)}function Ou(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function zu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Hu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Vu(r,t){return r+Math.random()*(t-r)}function Gu(r){return r*(.5-Math.random())}function Wu(r){r!==void 0&&(ac=r);let t=ac+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xu(r){return r*tr}function qu(r){return r*ws}function Yu(r){return(r&r-1)===0&&r!==0}function ju(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ku(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Zu(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),u=o((t-n)/2),f=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*d,c*u,a*l);break;case"YZY":r.set(c*u,a*h,c*d,a*l);break;case"ZXZ":r.set(c*d,c*u,a*h,a*l);break;case"XZX":r.set(a*h,c*m,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*m,a*l);break;case"ZYZ":r.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function he(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ot={DEG2RAD:tr,RAD2DEG:ws,generateUUID:Cn,clamp:$t,euclideanModulo:Pl,mapLinear:Nu,inverseLerp:Fu,lerp:er,damp:Bu,pingpong:ku,smoothstep:Ou,smootherstep:zu,randInt:Hu,randFloat:Vu,randFloatSpread:Gu,seededRandom:Wu,degToRad:Xu,radToDeg:qu,isPowerOfTwo:Yu,ceilPowerOfTwo:ju,floorPowerOfTwo:Ku,setQuaternionFromProperEuler:Zu,normalize:he,denormalize:Tn};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Se{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==m){let g=1-a;const p=c*u+l*f+h*m+d*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),A=Math.atan2(E,p*_);g=Math.sin(g*A)/E,a=Math.sin(a*A)/E}const v=a*_;if(c=c*g+u*v,l=l*g+f*v,h=h*g+m*v,d=d*g+x*v,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],m=s[o+3];return t[e]=a*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-a*f,t[e+2]=l*m+h*f+a*u-c*d,t[e+3]=h*m-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=c(n/2),f=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Eo=new T,lc=new Se;class Yt{constructor(t,e,n,i,s,o,a,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],y=i[4],v=i[7],E=i[2],A=i[5],R=i[8];return s[0]=o*x+a*_+c*E,s[3]=o*g+a*y+c*A,s[6]=o*p+a*v+c*R,s[1]=l*x+h*_+d*E,s[4]=l*g+h*y+d*A,s[7]=l*p+h*v+d*R,s[2]=u*x+f*_+m*E,s[5]=u*g+f*y+m*A,s[8]=u*p+f*v+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,m=e*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(To.makeScale(t,e)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,e){return this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const To=new Yt;function od(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function cr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function $u(){const r=cr("canvas");return r.style.display="block",r}const cc={};function hr(r){r in cc||(cc[r]=!0,console.warn(r))}function Qu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const hc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ju(){const r={enabled:!0,workingColorSpace:Ze,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===fe&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===En?uo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ze]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:hc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:hc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),r}const ee=Ju();function Qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Wi;class tf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wi===void 0&&(Wi=cr("canvas")),Wi.width=t.width,Wi.height=t.height;const i=Wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=cr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Qn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ef=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Cn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ao(i[o].image)):s.push(Ao(i[o]))}else s=Ao(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ao(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?tf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nf=0;const Ro=new T;class De extends Cs{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=ui,i=ui,s=Oe,o=Kn,a=xn,c=Bn,l=De.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Cn(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Kh;De.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,i=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,E=(p+1)/2,A=(h+u)/4,R=(d+x)/4,L=(m+g)/4;return y>v&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=R/n):v>E?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=A/i,s=L/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=R/s,i=L/s),this.set(n,i,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sf extends Cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new De(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ll(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends sf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ad extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rf extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ye{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(s,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),vr.subVectors(this.max,Fs),Xi.subVectors(t.a,Fs),qi.subVectors(t.b,Fs),Yi.subVectors(t.c,Fs),ni.subVectors(qi,Xi),ii.subVectors(Yi,qi),vi.subVectors(Xi,Yi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-vi.z,vi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,vi.z,0,-vi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-vi.y,vi.x,0];return!Co(e,Xi,qi,Yi,vr)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,Xi,qi,Yi,vr))?!1:(Mr.crossVectors(ni,ii),e=[Mr.x,Mr.y,Mr.z],Co(e,Xi,qi,Yi,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vn=[new T,new T,new T,new T,new T,new T,new T,new T],yn=new T,_r=new Ye,Xi=new T,qi=new T,Yi=new T,ni=new T,ii=new T,vi=new T,Fs=new T,vr=new T,Mr=new T,Mi=new T;function Co(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Mi.fromArray(r,s);const a=i.x*Math.abs(Mi.x)+i.y*Math.abs(Mi.y)+i.z*Math.abs(Mi.z),c=t.dot(Mi),l=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const of=new Ye,Bs=new T,Po=new T;class On{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):of.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Po)),this.expandByPoint(Bs.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Gn=new T,Lo=new T,yr=new T,si=new T,Io=new T,Sr=new T,Do=new T;class fr{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lo.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Lo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(yr),a=si.dot(this.direction),c=-si.dot(yr),l=si.lengthSq(),h=Math.abs(1-o*o);let d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=s*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Lo).addScaledVector(yr,u),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,s){Io.subVectors(e,t),Sr.subVectors(n,t),Do.crossVectors(Io,Sr);let o=this.direction.dot(Do),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);const c=a*this.direction.dot(Sr.crossVectors(si,Sr));if(c<0)return null;const l=a*this.direction.dot(Io.cross(si));if(l<0||c+l>o)return null;const h=-a*si.dot(Do);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(t,e,n,i,s,o,a,c,l,h,d,u,f,m,x,g){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,d,u,f,m,x,g)}set(t,e,n,i,s,o,a,c,l,h,d,u,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ji.setFromMatrixColumn(t,0).length(),s=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,m=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,m=a*h,x=a*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){const u=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,lf)}lookAt(t,e,n){const i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),br.crossVectors(nn,ri),i[0]=ri.x,i[4]=br.x,i[8]=nn.x,i[1]=ri.y,i[5]=br.y,i[9]=nn.y,i[2]=ri.z,i[6]=br.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],E=n[15],A=i[0],R=i[4],L=i[8],M=i[12],S=i[1],C=i[5],D=i[9],k=i[13],H=i[2],V=i[6],G=i[10],j=i[14],z=i[3],N=i[7],Y=i[11],J=i[15];return s[0]=o*A+a*S+c*H+l*z,s[4]=o*R+a*C+c*V+l*N,s[8]=o*L+a*D+c*G+l*Y,s[12]=o*M+a*k+c*j+l*J,s[1]=h*A+d*S+u*H+f*z,s[5]=h*R+d*C+u*V+f*N,s[9]=h*L+d*D+u*G+f*Y,s[13]=h*M+d*k+u*j+f*J,s[2]=m*A+x*S+g*H+p*z,s[6]=m*R+x*C+g*V+p*N,s[10]=m*L+x*D+g*G+p*Y,s[14]=m*M+x*k+g*j+p*J,s[3]=_*A+y*S+v*H+E*z,s[7]=_*R+y*C+v*V+E*N,s[11]=_*L+y*D+v*G+E*Y,s[15]=_*M+y*k+v*j+E*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*c*d-i*l*d-s*a*u+n*l*u+i*a*f-n*c*f)+x*(+e*c*f-e*l*u+s*o*u-i*o*f+i*l*h-s*c*h)+g*(+e*l*d-e*a*f-s*o*d+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=d*g*l-x*u*l+x*c*f-a*g*f-d*c*p+a*u*p,y=m*u*l-h*g*l-m*c*f+o*g*f+h*c*p-o*u*p,v=h*x*l-m*d*l+m*a*f-o*x*f-h*a*p+o*d*p,E=m*d*c-h*x*c-m*a*u+o*x*u+h*a*g-o*d*g,A=e*_+n*y+i*v+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=_*R,t[1]=(x*u*s-d*g*s-x*i*f+n*g*f+d*i*p-n*u*p)*R,t[2]=(a*g*s-x*c*s+x*i*l-n*g*l-a*i*p+n*c*p)*R,t[3]=(d*c*s-a*u*s-d*i*l+n*u*l+a*i*f-n*c*f)*R,t[4]=y*R,t[5]=(h*g*s-m*u*s+m*i*f-e*g*f-h*i*p+e*u*p)*R,t[6]=(m*c*s-o*g*s-m*i*l+e*g*l+o*i*p-e*c*p)*R,t[7]=(o*u*s-h*c*s+h*i*l-e*u*l-o*i*f+e*c*f)*R,t[8]=v*R,t[9]=(m*d*s-h*x*s-m*n*f+e*x*f+h*n*p-e*d*p)*R,t[10]=(o*x*s-m*a*s+m*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(h*a*s-o*d*s-h*n*l+e*d*l+o*n*f-e*a*f)*R,t[12]=E*R,t[13]=(h*x*i-m*d*i+m*n*u-e*x*u-h*n*g+e*d*g)*R,t[14]=(m*a*i-o*x*i-m*n*c+e*x*c+o*n*g-e*a*g)*R,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,m=s*d,x=o*h,g=o*d,p=a*d,_=c*l,y=c*h,v=c*d,E=n.x,A=n.y,R=n.z;return i[0]=(1-(x+p))*E,i[1]=(f+v)*E,i[2]=(m-y)*E,i[3]=0,i[4]=(f-v)*A,i[5]=(1-(u+p))*A,i[6]=(g+_)*A,i[7]=0,i[8]=(m+y)*R,i[9]=(g-_)*R,i[10]=(1-(u+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ji.set(i[0],i[1],i[2]).length();const o=ji.set(i[4],i[5],i[6]).length(),a=ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Sn.copy(this);const l=1/s,h=1/o,d=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Nn,c=!1){const l=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===Nn)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===fo)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Nn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===Nn)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===fo)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new T,Sn=new Gt,af=new T(0,0,0),lf=new T(1,1,1),ri=new T,br=new T,nn=new T,uc=new Gt,fc=new Se;class ln{constructor(t=0,e=0,n=0,i=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fc.setFromEuler(this),this.setFromQuaternion(fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class Il{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cf=0;const pc=new T,Ki=new Se,Wn=new Gt,wr=new T,ks=new T,hf=new T,df=new Se,mc=new T(1,0,0),gc=new T(0,1,0),xc=new T(0,0,1),_c={type:"added"},uf={type:"removed"},Zi={type:"childadded",child:null},Uo={type:"childremoved",child:null};class ae extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ae.DEFAULT_UP.clone();const t=new T,e=new ln,n=new Se,i=new T(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Yt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(mc,t)}rotateY(t){return this.rotateOnAxis(gc,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return pc.copy(t).applyQuaternion(this.quaternion),this.position.add(pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mc,t)}translateY(t){return this.translateOnAxis(gc,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(ks,wr,this.up):Wn.lookAt(wr,ks,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),Ki.setFromRotationMatrix(Wn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_c),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_c),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ae.DEFAULT_UP=new T(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new T,Xn=new T,No=new T,qn=new T,$i=new T,Qi=new T,vc=new T,Fo=new T,Bo=new T,ko=new T,Oo=new re,zo=new re,Ho=new re;class gn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){bn.subVectors(i,e),Xn.subVectors(n,e),No.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(Xn),c=bn.dot(No),l=Xn.dot(Xn),h=Xn.dot(No),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return Oo.setScalar(0),zo.setScalar(0),Ho.setScalar(0),Oo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Oo,s.x),o.addScaledVector(zo,s.y),o.addScaledVector(Ho,s.z),o}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Xn.subVectors(t,e),bn.cross(Xn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;$i.subVectors(i,n),Qi.subVectors(s,n),Fo.subVectors(t,n);const c=$i.dot(Fo),l=Qi.dot(Fo);if(c<=0&&l<=0)return e.copy(n);Bo.subVectors(t,i);const h=$i.dot(Bo),d=Qi.dot(Bo);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector($i,o);ko.subVectors(t,s);const f=$i.dot(ko),m=Qi.dot(ko);if(m>=0&&f<=m)return e.copy(s);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Qi,a);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return vc.subVectors(s,i),a=(d-h)/(d-h+(f-m)),e.copy(i).addScaledVector(vc,a);const p=1/(g+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector($i,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Vo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Pl(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Vo(o,s,t+1/3),this.g=Vo(o,s,t),this.b=Vo(o,s,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=be){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return ee.workingToColorSpace(He.copy(this),t),Math.round($t(He.r*255,0,255))*65536+Math.round($t(He.g*255,0,255))*256+Math.round($t(He.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(He.copy(this),e);const n=He.r,i=He.g,s=He.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=be){ee.workingToColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Er);const n=er(oi.h,Er.h,e),i=er(oi.s,Er.s,e),s=er(oi.l,Er.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Mt;Mt.NAMES=ld;let ff=0;class _n extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=ms,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ba,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Qe extends _n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new T,Tr=new at;let pf=0;class pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ll&&(t.usage=this.usage),t}}class cd extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hd extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let mf=0;const dn=new Gt,Go=new ae,Ji=new T,sn=new Ye,Os=new Ye,Fe=new T;class Ae extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?hd:cd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Go.lookAt(t),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ye);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(sn.min,Os.min),sn.expandByPoint(Fe),Fe.addVectors(sn.max,Os.max),sn.expandByPoint(Fe)):(sn.expandByPoint(Os.min),sn.expandByPoint(Os.max))}sn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Fe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(Ji.fromBufferAttribute(t,l),Fe.add(Ji)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new T,c[L]=new T;const l=new T,h=new T,d=new T,u=new at,f=new at,m=new at,x=new T,g=new T;function p(L,M,S){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,S),u.fromBufferAttribute(s,L),f.fromBufferAttribute(s,M),m.fromBufferAttribute(s,S),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(C),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[L].add(x),a[M].add(x),a[S].add(x),c[L].add(g),c[M].add(g),c[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,M=_.length;L<M;++L){const S=_[L],C=S.start,D=S.count;for(let k=C,H=C+D;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new T,v=new T,E=new T,A=new T;function R(L){E.fromBufferAttribute(i,L),A.copy(E);const M=a[L];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(A,M);const C=v.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,M=_.length;L<M;++L){const S=_[L],C=S.start,D=S.count;for(let k=C,H=C+D;k<H;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new T,s=new T,o=new T,a=new T,c=new T,l=new T,h=new T,d=new T;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new pe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mc=new Gt,yi=new fr,Ar=new On,yc=new T,Rr=new T,Cr=new T,Pr=new T,Wo=new T,Lr=new T,Sc=new T,Ir=new T;class tt extends ae{constructor(t=new Ae,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Lr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],d=s[c];h!==0&&(Wo.fromBufferAttribute(d,t),o?Lr.addScaledVector(Wo,h):Lr.addScaledVector(Wo.sub(e),h))}e.add(Lr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(s),yi.copy(t.ray).recast(t.near),!(Ar.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Ar,yc)===null||yi.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(Mc.copy(s).invert(),yi.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,E=y;v<E;v+=3){const A=a.getX(v),R=a.getX(v+1),L=a.getX(v+2);i=Dr(this,p,t,n,l,h,d,A,R,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=Dr(this,o,t,n,l,h,d,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,E=y;v<E;v+=3){const A=v,R=v+1,L=v+2;i=Dr(this,p,t,n,l,h,d,A,R,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const _=g,y=g+1,v=g+2;i=Dr(this,o,t,n,l,h,d,_,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function gf(r,t,e,n,i,s,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Jn,a),c===null)return null;Ir.copy(a),Ir.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Ir);return l<e.near||l>e.far?null:{distance:l,point:Ir.clone(),object:r}}function Dr(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,Rr),r.getVertexPosition(c,Cr),r.getVertexPosition(l,Pr);const h=gf(r,t,e,n,Rr,Cr,Pr,Sc);if(h){const d=new T;gn.getBarycoord(Sc,Rr,Cr,Pr,d),i&&(h.uv=gn.getInterpolatedAttribute(i,a,c,l,d,new at)),s&&(h.uv1=gn.getInterpolatedAttribute(s,a,c,l,d,new at)),o&&(h.normal=gn.getInterpolatedAttribute(o,a,c,l,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new T,materialIndex:0};gn.getNormal(Rr,Cr,Pr,u.normal),h.face=u,h.barycoord=d}return h}class ke extends Ae{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(d,2));function m(x,g,p,_,y,v,E,A,R,L,M){const S=v/R,C=E/L,D=v/2,k=E/2,H=A/2,V=R+1,G=L+1;let j=0,z=0;const N=new T;for(let Y=0;Y<G;Y++){const J=Y*C-k;for(let lt=0;lt<V;lt++){const yt=lt*S-D;N[x]=yt*_,N[g]=J*y,N[p]=H,l.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[p]=A>0?1:-1,h.push(N.x,N.y,N.z),d.push(lt/R),d.push(1-Y/L),j+=1}}for(let Y=0;Y<L;Y++)for(let J=0;J<R;J++){const lt=u+J+V*Y,yt=u+J+V*(Y+1),mt=u+(J+1)+V*(Y+1),ht=u+(J+1)+V*Y;c.push(lt,yt,ht),c.push(yt,mt,ht),z+=6}a.addGroup(f,z,M),f+=z,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(r){const t={};for(let e=0;e<r.length;e++){const n=Es(r[e]);for(const i in n)t[i]=n[i]}return t}function xf(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function dd(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const ud={clone:Es,merge:Xe};var _f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends _n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fd extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new T,bc=new at,wc=new at;class qe extends fd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,bc,wc),e.subVectors(wc,bc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(tr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class Mf extends ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qe(ts,es,t,e);i.layers=this.layers,this.add(i);const s=new qe(ts,es,t,e);s.layers=this.layers,this.add(s);const o=new qe(ts,es,t,e);o.layers=this.layers,this.add(o);const a=new qe(ts,es,t,e);a.layers=this.layers,this.add(a);const c=new qe(ts,es,t,e);c.layers=this.layers,this.add(c);const l=new qe(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class pd extends De{constructor(t=[],e=Ss,n,i,s,o,a,c,l,h){super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yf extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ke(5,5,5),s=new Je({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:$n});s.uniforms.tEquirect.value=e;const o=new tt(i,s),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=Oe),new Mf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class jt extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sf={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Dl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new Dl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class md extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new T;class dr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new dr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ui extends _n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ns;const zs=new T,is=new T,ss=new T,rs=new at,Hs=new at,xd=new Gt,Ur=new T,Vs=new T,Nr=new T,Ec=new at,qo=new at,Tc=new at;class xs extends ae{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gd(e,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new dr(n,3,0,!1)),ns.setAttribute("uv",new dr(n,2,3,!1))}this.geometry=ns,this.material=t,this.center=new at(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ss.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Fr(Ur.set(-.5,-.5,0),ss,o,is,i,s),Fr(Vs.set(.5,-.5,0),ss,o,is,i,s),Fr(Nr.set(.5,.5,0),ss,o,is,i,s),Ec.set(0,0),qo.set(1,0),Tc.set(1,1);let a=t.ray.intersectTriangle(Ur,Vs,Nr,!1,zs);if(a===null&&(Fr(Vs.set(-.5,.5,0),ss,o,is,i,s),qo.set(0,1),a=t.ray.intersectTriangle(Ur,Nr,Vs,!1,zs),a===null))return;const c=t.ray.origin.distanceTo(zs);c<t.near||c>t.far||e.push({distance:c,point:zs.clone(),uv:gn.getInterpolation(zs,Ur,Vs,Nr,Ec,qo,Tc,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fr(r,t,e,n,i,s){rs.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Hs.x=s*rs.x-i*rs.y,Hs.y=i*rs.x+s*rs.y):Hs.copy(rs),r.copy(t),r.x+=Hs.x,r.y+=Hs.y,r.applyMatrix4(xd)}const Ac=new T,Rc=new re,Cc=new re,bf=new T,Pc=new Gt,Br=new T,Yo=new On,Lc=new Gt,jo=new fr;class _d extends tt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ec,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ye),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),t.ray.intersectsSphere(Yo)!==!1&&(Lc.copy(i).invert(),jo.copy(t.ray).applyMatrix4(Lc),!(this.boundingBox!==null&&jo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,jo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ec?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Su?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Rc.fromBufferAttribute(i.attributes.skinIndex,t),Cc.fromBufferAttribute(i.attributes.skinWeight,t),Ac.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Cc.getComponent(s);if(o!==0){const a=Rc.getComponent(s);Pc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(bf.copy(Ac).applyMatrix4(Pc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Ul extends ae{constructor(){super(),this.isBone=!0,this.type="Bone"}}class vd extends De{constructor(t=null,e=1,n=1,i,s,o,a,c,l=Ke,h=Ke,d,u){super(null,o,a,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ic=new Gt,wf=new Gt;class Nl{constructor(t=[],e=[]){this.uuid=Cn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:wf;Ic.multiplyMatrices(a,e[s]),Ic.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Nl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new vd(e,t,t,xn,on);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ul),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class cl extends pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new Gt,Dc=new Gt,kr=[],Uc=new Ye,Ef=new Gt,Gs=new tt,Ws=new On;class Md extends tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ef)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Uc.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(Uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Ws.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,os),Dc.multiplyMatrices(n,os),Gs.matrixWorld=Dc,Gs.raycast(t,kr);for(let o=0,a=kr.length;o<a;o++){const c=kr[o];c.instanceId=s,c.object=this,e.push(c)}kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vd(new Float32Array(i*this.count),i,this.count,El,on));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ko=new T,Tf=new T,Af=new Yt;class Ci{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ko.subVectors(n,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ko),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Af.getNormalMatrix(t),i=this.coplanarPoint(Ko).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new On,Rf=new at(.5,.5),Or=new T;class Fl{constructor(t=new Ci,e=new Ci,n=new Ci,i=new Ci,s=new Ci,o=new Ci){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const i=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],_=s[12],y=s[13],v=s[14],E=s[15];if(i[0].setComponents(l-o,f-h,p-m,E-_).normalize(),i[1].setComponents(l+o,f+h,p+m,E+_).normalize(),i[2].setComponents(l+a,f+d,p+x,E+y).normalize(),i[3].setComponents(l-a,f-d,p-x,E-y).normalize(),n)i[4].setComponents(c,u,g,v).normalize(),i[5].setComponents(l-c,f-u,p-g,E-v).normalize();else if(i[4].setComponents(l-c,f-u,p-g,E-v).normalize(),e===Nn)i[5].setComponents(l+c,f+u,p+g,E+v).normalize();else if(e===fo)i[5].setComponents(c,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){Si.center.set(0,0,0);const e=Rf.distanceTo(t.center);return Si.radius=.7071067811865476+e,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Or.x=i.normal.x>0?t.max.x:t.min.x,Or.y=i.normal.y>0?t.max.y:t.min.y,Or.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yd extends _n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const po=new T,mo=new T,Nc=new Gt,Xs=new fr,zr=new On,Zo=new T,Fc=new T;class Bl extends ae{constructor(t=new Ae,e=new yd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)po.fromBufferAttribute(e,i-1),mo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=po.distanceTo(mo);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(i),zr.radius+=s,t.ray.intersectsSphere(zr)===!1)return;Nc.copy(i).invert(),Xs.copy(t.ray).applyMatrix4(Nc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){const p=h.getX(x),_=h.getX(x+1),y=Hr(this,t,Xs,c,p,_,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=Hr(this,t,Xs,c,x,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){const p=Hr(this,t,Xs,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Hr(this,t,Xs,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hr(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(po.fromBufferAttribute(a,i),mo.fromBufferAttribute(a,s),e.distanceSqToSegment(po,mo,Zo,Fc)>n)return;Zo.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Zo);if(!(l<t.near||l>t.far))return{distance:l,point:Fc.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Bc=new T,kc=new T;class Cf extends Bl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Bc.fromBufferAttribute(e,i),kc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bc.distanceTo(kc);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pf extends Bl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class kl extends _n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Oc=new Gt,hl=new fr,Vr=new On,Gr=new T;class dl extends ae{constructor(t=new Ae,e=new kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Vr.radius+=s,t.ray.intersectsSphere(Vr)===!1)return;Oc.copy(i).invert(),hl.copy(t.ray).applyMatrix4(Oc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,x=f;m<x;m++){const g=l.getX(m);Gr.fromBufferAttribute(d,g),zc(Gr,g,c,i,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,x=f;m<x;m++)Gr.fromBufferAttribute(d,m),zc(Gr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zc(r,t,e,n,i,s,o){const a=hl.distanceSqToPoint(r);if(a<e){const c=new T;hl.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Mn extends De{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sd extends De{constructor(t,e,n=Ni,i,s,o,a=Ke,c=Ke,l,h=rr,d=1){if(h!==rr&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class bd extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class go extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new T,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ce extends Ae{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=n/2;let p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function _(){const v=new T,E=new T;let A=0;const R=(e-t)/n;for(let L=0;L<=s;L++){const M=[],S=L/s,C=S*(e-t)+t;for(let D=0;D<=i;D++){const k=D/i,H=k*c+a,V=Math.sin(H),G=Math.cos(H);E.x=C*V,E.y=-S*n+g,E.z=C*G,d.push(E.x,E.y,E.z),v.set(V,R,G).normalize(),u.push(v.x,v.y,v.z),f.push(k,1-S),M.push(m++)}x.push(M)}for(let L=0;L<i;L++)for(let M=0;M<s;M++){const S=x[M][L],C=x[M+1][L],D=x[M+1][L+1],k=x[M][L+1];(t>0||M!==0)&&(h.push(S,C,k),A+=3),(e>0||M!==s-1)&&(h.push(C,D,k),A+=3)}l.addGroup(p,A,0),p+=A}function y(v){const E=m,A=new at,R=new T;let L=0;const M=v===!0?t:e,S=v===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;const C=m;for(let D=0;D<=i;D++){const H=D/i*c+a,V=Math.cos(H),G=Math.sin(H);R.x=M*G,R.y=g*S,R.z=M*V,d.push(R.x,R.y,R.z),u.push(0,S,0),A.x=V*.5+.5,A.y=G*.5*S+.5,f.push(A.x,A.y),m++}for(let D=0;D<i;D++){const k=E+D,H=C+D;v===!0?h.push(H,H+1,k):h.push(H+1,H,k),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ol extends Ae{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=$t(i,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/e,d=new T,u=new at,f=new T,m=new T,x=new T;let g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=e;_++){const y=n+_*h*i,v=Math.sin(y),E=Math.cos(y);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*v,d.y=t[A].y,d.z=t[A].x*E,o.push(d.x,d.y,d.z),u.x=_/e,u.y=A/(t.length-1),a.push(u.x,u.y);const R=c[3*A+0]*v,L=c[3*A+1],M=c[3*A+0]*E;l.push(R,L,M)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const v=y+_*t.length,E=v,A=v+t.length,R=v+t.length+1,L=v+1;s.push(E,A,L),s.push(R,L,A)}this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.points,t.segments,t.phiStart,t.phiLength)}}class Pe extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const _=p*u-o;for(let y=0;y<l;y++){const v=y*d-s;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const y=_+l*p,v=_+l*(p+1),E=_+1+l*(p+1),A=_+1+l*p;f.push(y,v,A),f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.widthSegments,t.heightSegments)}}class zl extends Ae{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new T,u=new T,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const A=E/e;d.x=-t*Math.cos(i+A*s)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(i+A*s)*Math.sin(o+y*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(A+v,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const y=h[p][_+1],v=h[p][_],E=h[p+1][_],A=h[p+1][_+1];(p!==0||o>0)&&f.push(y,v,A),(p!==n-1||c<Math.PI)&&f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class An extends Ae{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new T,d=new T,u=new T;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const x=m/i*s,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,_=(i+1)*f+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nt extends _n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zn extends Nt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Lf extends _n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class If extends _n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Df extends _n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Wr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Uf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Nf(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Hc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function wd(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class pr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ff extends pr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:s=t,a=2*e-n;break;case sc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ic:o=t,c=2*n-e;break;case sc:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+_*o[l+E]+y*o[c+E]+v*o[d+E];return s}}class Bf extends pr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}}class kf extends pr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Pn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ff(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case lr:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return wo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Uf(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wo,s=t.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=lr;class Ps extends Pn{constructor(t,e,n){super(t,e,n)}}Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=ar;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Ed extends Pn{constructor(t,e,n,i){super(t,e,n,i)}}Ed.prototype.ValueTypeName="color";class Ts extends Pn{constructor(t,e,n,i){super(t,e,n,i)}}Ts.prototype.ValueTypeName="number";class Of extends pr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)Se.slerpFlat(s,0,o,l-a,o,l,c);return s}}class As extends Pn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Of(this.times,this.values,this.getValueSize(),t)}}As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;class Ls extends Pn{constructor(t,e,n){super(t,e,n)}}Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=ar;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Rs extends Pn{constructor(t,e,n,i){super(t,e,n,i)}}Rs.prototype.ValueTypeName="vector";class zf{constructor(t="",e=-1,n=[],i=bu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Vf(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(Pn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=Nf(c);c=Hc(c,1,h),l=Hc(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Ts(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,x){if(f.length!==0){const g=[],p=[];wd(f,g,p,m),g.length!==0&&x.push(new d(u,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)f[u[m].morphTargets[x]]=-1;for(const x in f){const g=[],p=[];for(let _=0;_!==u[m].morphTargets.length;++_){const y=u[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Ts(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{const f=".bones["+e[d].name+"]";n(Rs,f+".position",u,"pos",i),n(As,f+".quaternion",u,"rot",i),n(Rs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function Hf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ts;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return Ed;case"quaternion":return As;case"bool":case"boolean":return Ps;case"string":return Ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Vf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Hf(r.type);if(r.times===void 0){const e=[],n=[];wd(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Zn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Gf{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Wf=new Gf;class Is{constructor(t){this.manager=t!==void 0?t:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Is.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yn={};class Xf extends Error{constructor(t,e){super(t),this.response=e}}class Td extends Is{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Zn.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Yn[t]!==void 0){Yn[t].push({onLoad:e,onProgress:n,onError:i});return}Yn[t]=[],Yn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Yn[t],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let x=0;const g=new ReadableStream({start(p){_();function _(){d.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;const E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let A=0,R=h.length;A<R;A++){const L=h[A];L.onProgress&&L.onProgress(E)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Xf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Zn.add(`file:${t}`,l);const h=Yn[t];delete Yn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Yn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Yn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const as=new WeakMap;class qf extends Is{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Zn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let d=as.get(o);d===void 0&&(d=[],as.set(o,d)),d.push({onLoad:e,onError:i})}return o}const a=cr("img");function c(){h(),e&&e(this);const d=as.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}as.delete(this),s.manager.itemEnd(t)}function l(d){h(),i&&i(d),Zn.remove(`image:${t}`);const u=as.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}as.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zn.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class Yf extends Is{constructor(t){super(t)}load(t,e,n,i){const s=new De,o=new qf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class vo extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jf extends vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $o=new Gt,Vc=new T,Gc=new T;class Hl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Kf extends Hl{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ws*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ad extends vo{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Kf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Wc=new Gt,qs=new T,Qo=new T;class Zf extends Hl{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),qs.setFromMatrixPosition(t.matrixWorld),n.position.copy(qs),Qo.copy(n.position),Qo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qo),n.updateMatrixWorld(),i.makeTranslation(-qs.x,-qs.y,-qs.z),Wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,n.coordinateSystem,n.reversedDepth)}}class mi extends vo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Mo extends fd{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $f extends Hl{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qf extends vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new $f}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nr{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Jo=new WeakMap;class Jf extends Is{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Zn.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{if(Jo.has(o)===!0)i&&i(Jo.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(l),s.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Zn.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Jo.set(c,l),Zn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Zn.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class tp extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class ep{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Vl="\\[\\]\\.:\\/",np=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",ip="[^"+Vl.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Gl),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"];class hp{constructor(t,e,n){const i=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class de{constructor(t,e,n){this.path=e,this.parsedPath=n||de.parseTrackName(e),this.node=de.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new de.Composite(t,e,n):new de(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){const e=lp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);cp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=de.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}de.Composite=hp;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Xc=new Gt;class dp{constructor(t,e,n=0,i=1/0){this.ray=new fr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(t,e=!0,n=[]){return ul(t,this,n,e),n.sort(qc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)ul(t[i],this,n,e);return n.sort(qc),n}}function qc(r,t){return r.distance-t.distance}function ul(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)ul(s[o],t,e,!0)}}function Yc(r,t,e,n){const i=up(n);switch(e){case ed:return r*t;case El:return r*t/i.components*i.byteLength;case Tl:return r*t/i.components*i.byteLength;case id:return r*t*2/i.components*i.byteLength;case Al:return r*t*2/i.components*i.byteLength;case nd:return r*t*3/i.components*i.byteLength;case xn:return r*t*4/i.components*i.byteLength;case Rl:return r*t*4/i.components*i.byteLength;case io:case so:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Fa:return Math.max(r,16)*Math.max(t,8)/4;case Da:case Na:return Math.max(r,8)*Math.max(t,8)/2;case Ba:case ka:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Oa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case tl:case el:case nl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case il:case sl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case rl:case ol:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function up(r){switch(r){case Bn:case $h:return{byteLength:1,components:1};case ir:case Qh:case ti:return{byteLength:2,components:1};case bl:case wl:return{byteLength:2,components:4};case Ni:case Sl:case on:return{byteLength:4,components:1};case Jh:case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);function Rd(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function fp(r){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(r.bindBuffer(l,a),d.length===0)r.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,z0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:Mp,aomap_pars_fragment:yp,batching_pars_vertex:Sp,batching_vertex:bp,begin_vertex:wp,beginnormal_vertex:Ep,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Ip,color_fragment:Dp,color_pars_fragment:Up,color_pars_vertex:Np,color_vertex:Fp,common:Bp,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Op,displacementmap_pars_vertex:zp,displacementmap_vertex:Hp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Gp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:om,envmap_vertex:Zp,fog_vertex:$p,fog_pars_vertex:Qp,fog_fragment:Jp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:dm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:vm,map_fragment:Mm,map_pars_fragment:ym,map_particle_fragment:Sm,map_particle_pars_fragment:bm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Im,normal_pars_fragment:Dm,normal_pars_vertex:Um,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Om,iridescence_pars_fragment:zm,opaque_fragment:Hm,packing:Vm,premultiplied_alpha_fragment:Gm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Zm,shadowmap_vertex:$m,shadowmask_pars_fragment:Qm,skinbase_vertex:Jm,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:d0,worldpos_vertex:u0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:_0,depth_vert:v0,depth_frag:M0,distanceRGBA_vert:y0,distanceRGBA_frag:S0,equirect_vert:b0,equirect_frag:w0,linedashed_vert:E0,linedashed_frag:T0,meshbasic_vert:A0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:P0,meshmatcap_vert:L0,meshmatcap_frag:I0,meshnormal_vert:D0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:F0,meshphysical_vert:B0,meshphysical_frag:k0,meshtoon_vert:O0,meshtoon_frag:z0,points_vert:H0,points_frag:V0,shadow_vert:G0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},pt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Un={basic:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Xe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Xe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Xe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Xe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Xe([pt.points,pt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Xe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Xe([pt.common,pt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Xe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Xe([pt.sprite,pt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Xe([pt.common,pt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Xe([pt.lights,pt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Un.physical={uniforms:Xe([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Xr={r:0,b:0,g:0},bi=new ln,Y0=new Gt;function j0(r,t,e,n,i,s,o){const a=new Mt(0);let c=s===!0?0:1,l,h,d=null,u=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const E=m(y);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,v){const E=m(v);E&&(E.isCubeTexture||E.mapping===_o)?(h===void 0&&(h=new tt(new ke(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Es(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bi.copy(v.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(bi)),h.material.toneMapped=ee.getTransfer(E.colorSpace)!==fe,(d!==E||u!==E.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new tt(new Pe(2,2),new Je({name:"BackgroundMaterial",uniforms:Es(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(E.colorSpace)!==fe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,d=E,u=E.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Xr,dd(r)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:_}}function K0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(S,C,D,k,H){let V=!1;const G=d(k,D,C);s!==G&&(s=G,l(s.object)),V=f(S,k,D,H),V&&m(S,k,D,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(S,C,D,k),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function d(S,C,D){const k=D.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let V=H[C.id];V===void 0&&(V={},H[C.id]=V);let G=V[k];return G===void 0&&(G=u(c()),V[k]=G),G}function u(S){const C=[],D=[],k=[];for(let H=0;H<e;H++)C[H]=0,D[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,C,D,k){const H=s.attributes,V=C.attributes;let G=0;const j=D.getAttributes();for(const z in j)if(j[z].location>=0){const Y=H[z];let J=V[z];if(J===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;G++}return s.attributesNum!==G||s.index!==k}function m(S,C,D,k){const H={},V=C.attributes;let G=0;const j=D.getAttributes();for(const z in j)if(j[z].location>=0){let Y=V[z];Y===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),H[z]=J,G++}s.attributes=H,s.attributesNum=G,s.index=k}function x(){const S=s.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const D=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;D[S]=1,k[S]===0&&(r.enableVertexAttribArray(S),k[S]=1),H[S]!==C&&(r.vertexAttribDivisor(S,C),H[S]=C)}function _(){const S=s.newAttributes,C=s.enabledAttributes;for(let D=0,k=C.length;D<k;D++)C[D]!==S[D]&&(r.disableVertexAttribArray(D),C[D]=0)}function y(S,C,D,k,H,V,G){G===!0?r.vertexAttribIPointer(S,C,D,H,V):r.vertexAttribPointer(S,C,D,k,H,V)}function v(S,C,D,k){x();const H=k.attributes,V=D.getAttributes(),G=C.defaultAttributeValues;for(const j in V){const z=V[j];if(z.location>=0){let N=H[j];if(N===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(N=S.instanceColor)),N!==void 0){const Y=N.normalized,J=N.itemSize,lt=t.get(N);if(lt===void 0)continue;const yt=lt.buffer,mt=lt.type,ht=lt.bytesPerElement,W=mt===r.INT||mt===r.UNSIGNED_INT||N.gpuType===Sl;if(N.isInterleavedBufferAttribute){const $=N.data,ft=$.stride,wt=N.offset;if($.isInstancedInterleavedBuffer){for(let ut=0;ut<z.locationSize;ut++)p(z.location+ut,$.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ut=0;ut<z.locationSize;ut++)g(z.location+ut);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let ut=0;ut<z.locationSize;ut++)y(z.location+ut,J/z.locationSize,mt,Y,ft*ht,(wt+J/z.locationSize*ut)*ht,W)}else{if(N.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)p(z.location+$,N.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let $=0;$<z.locationSize;$++)g(z.location+$);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let $=0;$<z.locationSize;$++)y(z.location+$,J/z.locationSize,mt,Y,J*ht,J/z.locationSize*$*ht,W)}}else if(G!==void 0){const Y=G[j];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(z.location,Y);break;case 3:r.vertexAttrib3fv(z.location,Y);break;case 4:r.vertexAttrib4fv(z.location,Y);break;default:r.vertexAttrib1fv(z.location,Y)}}}}_()}function E(){L();for(const S in n){const C=n[S];for(const D in C){const k=C[D];for(const H in k)h(k[H].object),delete k[H];delete C[D]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const D in C){const k=C[D];for(const H in k)h(k[H].object),delete k[H];delete C[D]}delete n[S.id]}function R(S){for(const C in n){const D=n[C];if(D[S.id]===void 0)continue;const k=D[S.id];for(const H in k)h(k[H].object),delete k[H];delete D[S.id]}}function L(){M(),o=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Z0(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(r.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==xn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==on&&!L)}function c(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function Q0(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Ci,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{const _=s?0:n,y=_*4;let v=p.clippingState||null;c.value=v,v=h(m,u,y,f);for(let E=0;E!==y;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function J0(r){let t=new WeakMap;function e(o,a){return a===La?o.mapping=Ss:a===Ia&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===La||a===Ia)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new yf(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ps=4,jc=[.125,.215,.35,.446,.526,.582],Di=20,ta=new Mo,Kc=new Mt;let ea=null,na=0,ia=0,sa=!1;const Pi=(1+Math.sqrt(5))/2,ls=1/Pi,Zc=[new T(-Pi,ls,0),new T(Pi,ls,0),new T(-ls,0,Pi),new T(ls,0,Pi),new T(0,Pi,-ls),new T(0,Pi,ls),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],tg=new T;class fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=tg}=s;ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ea,na,ia),this._renderer.xr.enabled=sa,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:ti,format:xn,colorSpace:Ze,depthBuffer:!1},i=$c(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(s)),this._blurMaterial=ng(s,t,e)}return i}_compileMaterial(t){const e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,ta)}_sceneToCubeUV(t,e,n,i,s){const c=new qe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Kc),d.toneMapping=Fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const x=new Qe({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new tt(new ke,x);let p=!1;const _=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Kc),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));const E=this._cubeSize;qr(i,v*E,y>2?E:0,E,E),d.setRenderTarget(i),p&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ss||t.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ta)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zc[(i-s-1)%Zc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new tt(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Di-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Di;g>Di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Di}`);const p=[];let _=0;for(let R=0;R<Di;++R){const L=R/x,M=Math.exp(-L*L/2);p.push(M),R===0?_+=M:R<g&&(_+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const v=this._sizeLods[i],E=3*v*(i>y-ps?i-y+ps:0),A=4*(this._cubeSize-v);qr(e,E,A,3*v,2*v),c.setRenderTarget(e),c.render(d,ta)}}function eg(r){const t=[],e=[],n=[];let i=r;const s=r-ps+1+jc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>r-ps?c=jc[o-r+ps-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,L=A>2?0:-1,M=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];_.set(M,x*m*A),y.set(u,g*m*A);const S=[A,A,A,A,A,A];v.set(S,p*m*A)}const E=new Ae;E.setAttribute("position",new pe(_,x)),E.setAttribute("uv",new pe(y,g)),E.setAttribute("faceIndex",new pe(v,p)),t.push(E),i>ps&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $c(r,t,e){const n=new an(r,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ng(r,t,e){const n=new Float32Array(Di),i=new T(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Qc(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Jc(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function ig(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===La||c===Ia,h=c===Ss||c===bs;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new fl(r)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new fl(r)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function rg(r,t,e,n){const i={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],r.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){const E=_[y+0],A=_[y+1],R=_[y+2];u.push(E,A,A,R,R,E)}}else if(m!==void 0){const _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const E=y+0,A=y+1,R=y+2;u.push(E,A,A,R,R,E)}}else return;const g=new(od(u)?hd:cd)(u,1);g.version=x;const p=s.get(d);p&&t.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function og(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function l(u,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ag(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lg(r,t,e){const n=new WeakMap,i=new re;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let S=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const R=new Float32Array(E*A*4*d),L=new ad(R,E,A,d);L.type=on,L.needsUpdate=!0;const M=v*4;for(let C=0;C<d;C++){const D=p[C],k=_[C],H=y[C],V=E*A*4*C;for(let G=0;G<D.count;G++){const j=G*M;m===!0&&(i.fromBufferAttribute(D,G),R[V+j+0]=i.x,R[V+j+1]=i.y,R[V+j+2]=i.z,R[V+j+3]=0),x===!0&&(i.fromBufferAttribute(k,G),R[V+j+4]=i.x,R[V+j+5]=i.y,R[V+j+6]=i.z,R[V+j+7]=0),g===!0&&(i.fromBufferAttribute(H,G),R[V+j+8]=i.x,R[V+j+9]=i.y,R[V+j+10]=i.z,R[V+j+11]=H.itemSize===4?i.w:1)}}u={count:d,texture:L,size:new at(E,A)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(r,"morphTargetBaseInfluence",x),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function cg(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Cd=new De,th=new Sd(1,1),Pd=new ad,Ld=new rf,Id=new pd,eh=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Ds(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=eh[i];if(s===void 0&&(s=new Float32Array(i),eh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ue(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ne(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function yo(r,t){let e=nh[t];e===void 0&&(e=new Int32Array(t),nh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function hg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2fv(this.addr,t),Ne(e,t)}}function ug(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;r.uniform3fv(this.addr,t),Ne(e,t)}}function fg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4fv(this.addr,t),Ne(e,t)}}function pg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;rh.set(n),r.uniformMatrix2fv(this.addr,!1,rh),Ne(e,n)}}function mg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;sh.set(n),r.uniformMatrix3fv(this.addr,!1,sh),Ne(e,n)}}function gg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ih.set(n),r.uniformMatrix4fv(this.addr,!1,ih),Ne(e,n)}}function xg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function _g(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2iv(this.addr,t),Ne(e,t)}}function vg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;r.uniform3iv(this.addr,t),Ne(e,t)}}function Mg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4iv(this.addr,t),Ne(e,t)}}function yg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Sg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;r.uniform2uiv(this.addr,t),Ne(e,t)}}function bg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;r.uniform3uiv(this.addr,t),Ne(e,t)}}function wg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;r.uniform4uiv(this.addr,t),Ne(e,t)}}function Eg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(th.compareFunction=rd,s=th):s=Cd,e.setTexture2D(t||s,i)}function Tg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ld,i)}function Ag(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Id,i)}function Rg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pd,i)}function Cg(r){switch(r){case 5126:return hg;case 35664:return dg;case 35665:return ug;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return yg;case 36294:return Sg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(r,t){r.uniform1fv(this.addr,t)}function Lg(r,t){const e=Ds(t,this.size,2);r.uniform2fv(this.addr,e)}function Ig(r,t){const e=Ds(t,this.size,3);r.uniform3fv(this.addr,e)}function Dg(r,t){const e=Ds(t,this.size,4);r.uniform4fv(this.addr,e)}function Ug(r,t){const e=Ds(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Ng(r,t){const e=Ds(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Fg(r,t){const e=Ds(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Bg(r,t){r.uniform1iv(this.addr,t)}function kg(r,t){r.uniform2iv(this.addr,t)}function Og(r,t){r.uniform3iv(this.addr,t)}function zg(r,t){r.uniform4iv(this.addr,t)}function Hg(r,t){r.uniform1uiv(this.addr,t)}function Vg(r,t){r.uniform2uiv(this.addr,t)}function Gg(r,t){r.uniform3uiv(this.addr,t)}function Wg(r,t){r.uniform4uiv(this.addr,t)}function Xg(r,t,e){const n=this.cache,i=t.length,s=yo(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Cd,s[o])}function qg(r,t,e){const n=this.cache,i=t.length,s=yo(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ld,s[o])}function Yg(r,t,e){const n=this.cache,i=t.length,s=yo(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Id,s[o])}function jg(r,t,e){const n=this.cache,i=t.length,s=yo(e,i);Ue(n,s)||(r.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Pd,s[o])}function Kg(r){switch(r){case 5126:return Pg;case 35664:return Lg;case 35665:return Ig;case 35666:return Dg;case 35674:return Ug;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return Og;case 35669:case 35673:return zg;case 5125:return Hg;case 36294:return Vg;case 36295:return Gg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return jg}}class Zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}}class $g{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function oh(r,t){r.seq.push(t),r.map[t.id]=t}function Jg(r,t,e){const n=r.name,i=n.length;for(ra.lastIndex=0;;){const s=ra.exec(n),o=ra.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){oh(e,l===void 0?new Zg(a,r,t):new $g(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Qg(a),oh(e,d)),e=d}}}class ao{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Jg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ah(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const tx=37297;let ex=0;function nx(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const lh=new Yt;function ix(r){ee._getMatrix(lh,ee.workingColorSpace,r);const t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(r)){case uo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ch(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+nx(r.getShaderSource(t),a)}else return s}function sx(r,t){const e=ix(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rx(r,t){let e;switch(t){case gu:e="Linear";break;case xu:e="Reinhard";break;case _u:e="Cineon";break;case jh:e="ACESFilmic";break;case Mu:e="AgX";break;case yu:e="Neutral";break;case vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new T;function ox(){ee.getLuminanceCoefficients(Yr);const r=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function lx(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Js(r){return r!==""}function hh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(r){return r.replace(hx,ux)}const dx=new Map;function ux(r,t){let e=Zt[t];if(e===void 0){const n=dx.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}const fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(r){return r.replace(fx,px)}function px(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function fh(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function mx(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function gx(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xx(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function _x(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case yl:t="ENVMAP_BLENDING_MULTIPLY";break;case pu:t="ENVMAP_BLENDING_MIX";break;case mu:t="ENVMAP_BLENDING_ADD";break}return t}function vx(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mx(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=mx(e),l=gx(e),h=xx(e),d=_x(e),u=vx(e),f=ax(e),m=lx(s),x=i.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Js).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(g=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,sx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=pl(o),o=hh(o,e),o=dh(o,e),a=pl(a),a=hh(a,e),a=dh(a,e),o=uh(o),a=uh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+g+o,v=_+p+a,E=ah(i,i.VERTEX_SHADER,y),A=ah(i,i.FRAGMENT_SHADER,v);i.attachShader(x,E),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(C){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(E)||"",H=i.getShaderInfoLog(A)||"",V=D.trim(),G=k.trim(),j=H.trim();let z=!0,N=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,E,A);else{const Y=ch(i,E,"vertex"),J=ch(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+Y+`
`+J)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||j==="")&&(N=!1);N&&(C.diagnostics={runnable:z,programLog:V,vertexShader:{log:G,prefix:g},fragmentShader:{log:j,prefix:p}})}i.deleteShader(E),i.deleteShader(A),L=new ao(i,x),M=cx(i,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,tx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ex++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}let yx=0;class Sx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bx(t),e.set(t,n)),n}}class bx{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}}function wx(r,t,e,n,i,s,o){const a=new Il,c=new Sx,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,S,C,D,k){const H=D.fog,V=k.geometry,G=M.isMeshStandardMaterial?D.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),z=j&&j.mapping===_o?j.image.height:null,N=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,J=Y!==void 0?Y.length:0;let lt=0;V.morphAttributes.position!==void 0&&(lt=1),V.morphAttributes.normal!==void 0&&(lt=2),V.morphAttributes.color!==void 0&&(lt=3);let yt,mt,ht,W;if(N){const oe=Un[N];yt=oe.vertexShader,mt=oe.fragmentShader}else yt=M.vertexShader,mt=M.fragmentShader,c.update(M),ht=c.getVertexShaderID(M),W=c.getFragmentShaderID(M);const $=r.getRenderTarget(),ft=r.state.buffers.depth.getReversed(),wt=k.isInstancedMesh===!0,ut=k.isBatchedMesh===!0,kt=!!M.map,Wt=!!M.matcap,I=!!j,te=!!M.aoMap,Tt=!!M.lightMap,Ct=!!M.bumpMap,vt=!!M.normalMap,ne=!!M.displacementMap,bt=!!M.emissiveMap,Xt=!!M.metalnessMap,we=!!M.roughnessMap,Me=M.anisotropy>0,P=M.clearcoat>0,b=M.dispersion>0,O=M.iridescence>0,Q=M.sheen>0,nt=M.transmission>0,K=Me&&!!M.anisotropyMap,Pt=P&&!!M.clearcoatMap,ct=P&&!!M.clearcoatNormalMap,Lt=P&&!!M.clearcoatRoughnessMap,It=O&&!!M.iridescenceMap,rt=O&&!!M.iridescenceThicknessMap,_t=Q&&!!M.sheenColorMap,Ht=Q&&!!M.sheenRoughnessMap,Dt=!!M.specularMap,gt=!!M.specularColorMap,Kt=!!M.specularIntensityMap,U=nt&&!!M.transmissionMap,ot=nt&&!!M.thicknessMap,dt=!!M.gradientMap,Et=!!M.alphaMap,it=M.alphaTest>0,et=!!M.alphaHash,Rt=!!M.extensions;let qt=Fn;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(qt=r.toneMapping);const xe={shaderID:N,shaderType:M.type,shaderName:M.name,vertexShader:yt,fragmentShader:mt,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ut,batchingColor:ut&&k._colorsTexture!==null,instancing:wt,instancingColor:wt&&k.instanceColor!==null,instancingMorph:wt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?r.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ze,alphaToCoverage:!!M.alphaToCoverage,map:kt,matcap:Wt,envMap:I,envMapMode:I&&j.mapping,envMapCubeUVHeight:z,aoMap:te,lightMap:Tt,bumpMap:Ct,normalMap:vt,displacementMap:u&&ne,emissiveMap:bt,normalMapObjectSpace:vt&&M.normalMapType===Au,normalMapTangentSpace:vt&&M.normalMapType===Cl,metalnessMap:Xt,roughnessMap:we,anisotropy:Me,anisotropyMap:K,clearcoat:P,clearcoatMap:Pt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Lt,dispersion:b,iridescence:O,iridescenceMap:It,iridescenceThicknessMap:rt,sheen:Q,sheenColorMap:_t,sheenRoughnessMap:Ht,specularMap:Dt,specularColorMap:gt,specularIntensityMap:Kt,transmission:nt,transmissionMap:U,thicknessMap:ot,gradientMap:dt,opaque:M.transparent===!1&&M.blending===ms&&M.alphaToCoverage===!1,alphaMap:Et,alphaTest:it,alphaHash:et,combine:M.combine,mapUv:kt&&x(M.map.channel),aoMapUv:te&&x(M.aoMap.channel),lightMapUv:Tt&&x(M.lightMap.channel),bumpMapUv:Ct&&x(M.bumpMap.channel),normalMapUv:vt&&x(M.normalMap.channel),displacementMapUv:ne&&x(M.displacementMap.channel),emissiveMapUv:bt&&x(M.emissiveMap.channel),metalnessMapUv:Xt&&x(M.metalnessMap.channel),roughnessMapUv:we&&x(M.roughnessMap.channel),anisotropyMapUv:K&&x(M.anisotropyMap.channel),clearcoatMapUv:Pt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(M.sheenRoughnessMap.channel),specularMapUv:Dt&&x(M.specularMap.channel),specularColorMapUv:gt&&x(M.specularColorMap.channel),specularIntensityMapUv:Kt&&x(M.specularIntensityMap.channel),transmissionMapUv:U&&x(M.transmissionMap.channel),thicknessMapUv:ot&&x(M.thicknessMap.channel),alphaMapUv:Et&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(vt||Me),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(kt||Et),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:lt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:qt,decodeVideoTexture:kt&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===fe,decodeVideoTextureEmissive:bt&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ie,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Rt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&M.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(_(S,M),y(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const S=m[M.type];let C;if(S){const D=Un[S];C=ud.clone(D.uniforms)}else C=M.uniforms;return C}function E(M,S){let C;for(let D=0,k=h.length;D<k;D++){const H=h[D];if(H.cacheKey===S){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Mx(r,S,M,s),h.push(C)),C}function A(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function Ex(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Tx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ph(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function mh(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,m,x,g){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,u,f,m,x,g){const p=o(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,m,x,g){const p=o(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Tx),n.length>1&&n.sort(u||ph),i.length>1&&i.sort(u||ph)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function Ax(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new mh,r.set(n,[o])):i>=s.length?(o=new mh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Rx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Mt};break;case"SpotLight":e={position:new T,direction:new T,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new T,halfWidth:new T,halfHeight:new T};break}return r[t.id]=e,e}}}function Cx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Px=0;function Lx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ix(r){const t=new Rx,e=Cx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const i=new T,s=new Gt,o=new Gt;function a(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,E=0,A=0,R=0;l.sort(Lx);for(let M=0,S=l.length;M<S;M++){const C=l[M],D=C.color,k=C.intensity,H=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*k,d+=D.g*k,u+=D.b*k;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],k);R++}else if(C.isDirectionalLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,z=e.get(C);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=G,f++}else if(C.isSpotLight){const G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(D).multiplyScalar(k),G.distance=H,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[x]=G;const j=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,j.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=j.matrix,C.castShadow){const z=e.get(C);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=V,v++}x++}else if(C.isRectAreaLight){const G=t.get(C);G.color.copy(D).multiplyScalar(k),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=G,g++}else if(C.isPointLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const j=C.shadow,z=e.get(C);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=G,m++}else if(C.isHemisphereLight){const G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(k),G.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[p]=G,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==y||L.numSpotShadows!==v||L.numSpotMaps!==E||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=f,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=y,L.numSpotShadows=v,L.numSpotMaps=E,L.numLightProbes=R,n.version=Px++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function gh(r){const t=new Ix(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Dx(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new gh(r),t.set(i,[a])):s>=o.length?(a=new gh(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`;function Fx(r,t,e){let n=new Fl;const i=new at,s=new at,o=new re,a=new If({depthPacking:Tu}),c=new Df,l={},h=e.maxTextureSize,d={[Jn]:je,[je]:Jn,[Ie]:Ie},u=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ae;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new tt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let p=this.type;this.render=function(A,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const M=r.getRenderTarget(),S=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),D=r.state;D.setBlending($n),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=p!==jn&&this.type===jn,H=p===jn&&this.type!==jn;for(let V=0,G=A.length;V<G;V++){const j=A[V],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const N=z.getFrameExtents();if(i.multiply(N),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/N.x),i.x=s.x*N.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/N.y),i.y=s.y*N.y,z.mapSize.y=s.y)),z.map===null||k===!0||H===!0){const J=this.type!==jn?{minFilter:Ke,magFilter:Ke}:{};z.map!==null&&z.map.dispose(),z.map=new an(i.x,i.y,J),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const Y=z.getViewportCount();for(let J=0;J<Y;J++){const lt=z.getViewport(J);o.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),D.viewport(o),z.updateMatrices(j,J),n=z.getFrustum(),v(R,L,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===jn&&_(z,L),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(M,S,C)};function _(A,R){const L=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new an(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(R,null,L,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(R,null,L,f,x,null)}function y(A,R,L,M){let S=null;const C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)S=C;else if(S=L.isPointLight===!0?c:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=S.uuid,k=R.uuid;let H=l[D];H===void 0&&(H={},l[D]=H);let V=H[k];V===void 0&&(V=S.clone(),H[k]=V,R.addEventListener("dispose",E)),S=V}if(S.visible=R.visible,S.wireframe=R.wireframe,M===jn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=r.properties.get(S);D.light=L}return S}function v(A,R,L,M,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const k=t.update(A),H=A.material;if(Array.isArray(H)){const V=k.groups;for(let G=0,j=V.length;G<j;G++){const z=V[G],N=H[z.materialIndex];if(N&&N.visible){const Y=y(A,N,M,S);A.onBeforeShadow(r,A,R,L,k,Y,z),r.renderBufferDirect(L,null,k,Y,A,z),A.onAfterShadow(r,A,R,L,k,Y,z)}}}else if(H.visible){const V=y(A,H,M,S);A.onBeforeShadow(r,A,R,L,k,V,null),r.renderBufferDirect(L,null,k,V,A,null),A.onAfterShadow(r,A,R,L,k,V,null)}}const D=A.children;for(let k=0,H=D.length;k<H;k++)v(D[k],R,L,M,S)}function E(A){A.target.removeEventListener("dispose",E);for(const L in l){const M=l[L],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Bx={[wa]:Ea,[Ta]:Ca,[Aa]:Pa,[ys]:Ra,[Ea]:wa,[Ca]:Ta,[Pa]:Aa,[Ra]:ys};function kx(r,t){function e(){let U=!1;const ot=new re;let dt=null;const Et=new re(0,0,0,0);return{setMask:function(it){dt!==it&&!U&&(r.colorMask(it,it,it,it),dt=it)},setLocked:function(it){U=it},setClear:function(it,et,Rt,qt,xe){xe===!0&&(it*=qt,et*=qt,Rt*=qt),ot.set(it,et,Rt,qt),Et.equals(ot)===!1&&(r.clearColor(it,et,Rt,qt),Et.copy(ot))},reset:function(){U=!1,dt=null,Et.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,dt=null,Et=null,it=null;return{setReversed:function(et){if(ot!==et){const Rt=t.get("EXT_clip_control");et?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ot=et;const qt=it;it=null,this.setClear(qt)}},getReversed:function(){return ot},setTest:function(et){et?$(r.DEPTH_TEST):ft(r.DEPTH_TEST)},setMask:function(et){dt!==et&&!U&&(r.depthMask(et),dt=et)},setFunc:function(et){if(ot&&(et=Bx[et]),Et!==et){switch(et){case wa:r.depthFunc(r.NEVER);break;case Ea:r.depthFunc(r.ALWAYS);break;case Ta:r.depthFunc(r.LESS);break;case ys:r.depthFunc(r.LEQUAL);break;case Aa:r.depthFunc(r.EQUAL);break;case Ra:r.depthFunc(r.GEQUAL);break;case Ca:r.depthFunc(r.GREATER);break;case Pa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Et=et}},setLocked:function(et){U=et},setClear:function(et){it!==et&&(ot&&(et=1-et),r.clearDepth(et),it=et)},reset:function(){U=!1,dt=null,Et=null,it=null,ot=!1}}}function i(){let U=!1,ot=null,dt=null,Et=null,it=null,et=null,Rt=null,qt=null,xe=null;return{setTest:function(oe){U||(oe?$(r.STENCIL_TEST):ft(r.STENCIL_TEST))},setMask:function(oe){ot!==oe&&!U&&(r.stencilMask(oe),ot=oe)},setFunc:function(oe,Hn,Ln){(dt!==oe||Et!==Hn||it!==Ln)&&(r.stencilFunc(oe,Hn,Ln),dt=oe,Et=Hn,it=Ln)},setOp:function(oe,Hn,Ln){(et!==oe||Rt!==Hn||qt!==Ln)&&(r.stencilOp(oe,Hn,Ln),et=oe,Rt=Hn,qt=Ln)},setLocked:function(oe){U=oe},setClear:function(oe){xe!==oe&&(r.clearStencil(oe),xe=oe)},reset:function(){U=!1,ot=null,dt=null,Et=null,it=null,et=null,Rt=null,qt=null,xe=null}}}const s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,E=null,A=null,R=new Mt(0,0,0),L=0,M=!1,S=null,C=null,D=null,k=null,H=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=j>=2);let N=null,Y={};const J=r.getParameter(r.SCISSOR_BOX),lt=r.getParameter(r.VIEWPORT),yt=new re().fromArray(J),mt=new re().fromArray(lt);function ht(U,ot,dt,Et){const it=new Uint8Array(4),et=r.createTexture();r.bindTexture(U,et),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Rt=0;Rt<dt;Rt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ot,0,r.RGBA,1,1,Et,0,r.RGBA,r.UNSIGNED_BYTE,it):r.texImage2D(ot+Rt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,it);return et}const W={};W[r.TEXTURE_2D]=ht(r.TEXTURE_2D,r.TEXTURE_2D,1),W[r.TEXTURE_CUBE_MAP]=ht(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[r.TEXTURE_2D_ARRAY]=ht(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),W[r.TEXTURE_3D]=ht(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(r.DEPTH_TEST),o.setFunc(ys),Ct(!1),vt(Ql),$(r.CULL_FACE),te($n);function $(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function ft(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function wt(U,ot){return d[U]!==ot?(r.bindFramebuffer(U,ot),d[U]=ot,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=ot),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=ot),!0):!1}function ut(U,ot){let dt=f,Et=!1;if(U){dt=u.get(ot),dt===void 0&&(dt=[],u.set(ot,dt));const it=U.textures;if(dt.length!==it.length||dt[0]!==r.COLOR_ATTACHMENT0){for(let et=0,Rt=it.length;et<Rt;et++)dt[et]=r.COLOR_ATTACHMENT0+et;dt.length=it.length,Et=!0}}else dt[0]!==r.BACK&&(dt[0]=r.BACK,Et=!0);Et&&r.drawBuffers(dt)}function kt(U){return m!==U?(r.useProgram(U),m=U,!0):!1}const Wt={[Ii]:r.FUNC_ADD,[$d]:r.FUNC_SUBTRACT,[Qd]:r.FUNC_REVERSE_SUBTRACT};Wt[Jd]=r.MIN,Wt[tu]=r.MAX;const I={[eu]:r.ZERO,[nu]:r.ONE,[iu]:r.SRC_COLOR,[Sa]:r.SRC_ALPHA,[cu]:r.SRC_ALPHA_SATURATE,[au]:r.DST_COLOR,[ru]:r.DST_ALPHA,[su]:r.ONE_MINUS_SRC_COLOR,[ba]:r.ONE_MINUS_SRC_ALPHA,[lu]:r.ONE_MINUS_DST_COLOR,[ou]:r.ONE_MINUS_DST_ALPHA,[hu]:r.CONSTANT_COLOR,[du]:r.ONE_MINUS_CONSTANT_COLOR,[uu]:r.CONSTANT_ALPHA,[fu]:r.ONE_MINUS_CONSTANT_ALPHA};function te(U,ot,dt,Et,it,et,Rt,qt,xe,oe){if(U===$n){x===!0&&(ft(r.BLEND),x=!1);return}if(x===!1&&($(r.BLEND),x=!0),U!==Zd){if(U!==g||oe!==M){if((p!==Ii||v!==Ii)&&(r.blendEquation(r.FUNC_ADD),p=Ii,v=Ii),oe)switch(U){case ms:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mn:r.blendFunc(r.ONE,r.ONE);break;case Jl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ms:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,E=null,A=null,R.set(0,0,0),L=0,g=U,M=oe}return}it=it||ot,et=et||dt,Rt=Rt||Et,(ot!==p||it!==v)&&(r.blendEquationSeparate(Wt[ot],Wt[it]),p=ot,v=it),(dt!==_||Et!==y||et!==E||Rt!==A)&&(r.blendFuncSeparate(I[dt],I[Et],I[et],I[Rt]),_=dt,y=Et,E=et,A=Rt),(qt.equals(R)===!1||xe!==L)&&(r.blendColor(qt.r,qt.g,qt.b,xe),R.copy(qt),L=xe),g=U,M=!1}function Tt(U,ot){U.side===Ie?ft(r.CULL_FACE):$(r.CULL_FACE);let dt=U.side===je;ot&&(dt=!dt),Ct(dt),U.blending===ms&&U.transparent===!1?te($n):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const Et=U.stencilWrite;a.setTest(Et),Et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(r.SAMPLE_ALPHA_TO_COVERAGE):ft(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(U){S!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),S=U)}function vt(U){U!==jd?($(r.CULL_FACE),U!==C&&(U===Ql?r.cullFace(r.BACK):U===Kd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ft(r.CULL_FACE),C=U}function ne(U){U!==D&&(G&&r.lineWidth(U),D=U)}function bt(U,ot,dt){U?($(r.POLYGON_OFFSET_FILL),(k!==ot||H!==dt)&&(r.polygonOffset(ot,dt),k=ot,H=dt)):ft(r.POLYGON_OFFSET_FILL)}function Xt(U){U?$(r.SCISSOR_TEST):ft(r.SCISSOR_TEST)}function we(U){U===void 0&&(U=r.TEXTURE0+V-1),N!==U&&(r.activeTexture(U),N=U)}function Me(U,ot,dt){dt===void 0&&(N===null?dt=r.TEXTURE0+V-1:dt=N);let Et=Y[dt];Et===void 0&&(Et={type:void 0,texture:void 0},Y[dt]=Et),(Et.type!==U||Et.texture!==ot)&&(N!==dt&&(r.activeTexture(dt),N=dt),r.bindTexture(U,ot||W[U]),Et.type=U,Et.texture=ot)}function P(){const U=Y[N];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(U){yt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),yt.copy(U))}function Ht(U){mt.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function Dt(U,ot){let dt=l.get(ot);dt===void 0&&(dt=new WeakMap,l.set(ot,dt));let Et=dt.get(U);Et===void 0&&(Et=r.getUniformBlockIndex(ot,U.name),dt.set(U,Et))}function gt(U,ot){const Et=l.get(ot).get(U);c.get(ot)!==Et&&(r.uniformBlockBinding(ot,Et,U.__bindingPointIndex),c.set(ot,Et))}function Kt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},N=null,Y={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,E=null,A=null,R=new Mt(0,0,0),L=0,M=!1,S=null,C=null,D=null,k=null,H=null,yt.set(0,0,r.canvas.width,r.canvas.height),mt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:ft,bindFramebuffer:wt,drawBuffers:ut,useProgram:kt,setBlending:te,setMaterial:Tt,setFlipSided:Ct,setCullFace:vt,setLineWidth:ne,setPolygonOffset:bt,setScissorTest:Xt,activeTexture:we,bindTexture:Me,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:O,texImage2D:It,texImage3D:rt,updateUBOMapping:Dt,uniformBlockBinding:gt,texStorage2D:ct,texStorage3D:Lt,texSubImage2D:Q,texSubImage3D:nt,compressedTexSubImage2D:K,compressedTexSubImage3D:Pt,scissor:_t,viewport:Ht,reset:Kt}}function Ox(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return f?new OffscreenCanvas(P,b):cr("canvas")}function x(P,b,O){let Q=1;const nt=Me(P);if((nt.width>O||nt.height>O)&&(Q=O/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(Q*nt.width),Pt=Math.floor(Q*nt.height);d===void 0&&(d=m(K,Pt));const ct=b?m(K,Pt):d;return ct.width=K,ct.height=Pt,ct.getContext("2d").drawImage(P,0,0,K,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Pt+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(P,b,O,Q,nt=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=b;if(b===r.RED&&(O===r.FLOAT&&(K=r.R32F),O===r.HALF_FLOAT&&(K=r.R16F),O===r.UNSIGNED_BYTE&&(K=r.R8)),b===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(K=r.R8UI),O===r.UNSIGNED_SHORT&&(K=r.R16UI),O===r.UNSIGNED_INT&&(K=r.R32UI),O===r.BYTE&&(K=r.R8I),O===r.SHORT&&(K=r.R16I),O===r.INT&&(K=r.R32I)),b===r.RG&&(O===r.FLOAT&&(K=r.RG32F),O===r.HALF_FLOAT&&(K=r.RG16F),O===r.UNSIGNED_BYTE&&(K=r.RG8)),b===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(K=r.RG8UI),O===r.UNSIGNED_SHORT&&(K=r.RG16UI),O===r.UNSIGNED_INT&&(K=r.RG32UI),O===r.BYTE&&(K=r.RG8I),O===r.SHORT&&(K=r.RG16I),O===r.INT&&(K=r.RG32I)),b===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(K=r.RGB8UI),O===r.UNSIGNED_SHORT&&(K=r.RGB16UI),O===r.UNSIGNED_INT&&(K=r.RGB32UI),O===r.BYTE&&(K=r.RGB8I),O===r.SHORT&&(K=r.RGB16I),O===r.INT&&(K=r.RGB32I)),b===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),O===r.UNSIGNED_INT&&(K=r.RGBA32UI),O===r.BYTE&&(K=r.RGBA8I),O===r.SHORT&&(K=r.RGBA16I),O===r.INT&&(K=r.RGBA32I)),b===r.RGB&&(O===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),b===r.RGBA){const Pt=nt?uo:ee.getTransfer(Q);O===r.FLOAT&&(K=r.RGBA32F),O===r.HALF_FLOAT&&(K=r.RGBA16F),O===r.UNSIGNED_BYTE&&(K=Pt===fe?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(P,b){let O;return P?b===null||b===Ni||b===sr?O=r.DEPTH24_STENCIL8:b===on?O=r.DEPTH32F_STENCIL8:b===ir&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ni||b===sr?O=r.DEPTH_COMPONENT24:b===on?O=r.DEPTH_COMPONENT32F:b===ir&&(O=r.DEPTH_COMPONENT16),O}function E(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ke&&P.minFilter!==Oe?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),L(b),b.isVideoTexture&&h.delete(b)}function R(P){const b=P.target;b.removeEventListener("dispose",R),S(b)}function L(P){const b=n.get(P);if(b.__webglInit===void 0)return;const O=P.source,Q=u.get(O);if(Q){const nt=Q[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(P),Object.keys(Q).length===0&&u.delete(O)}n.remove(P)}function M(P){const b=n.get(P);r.deleteTexture(b.__webglTexture);const O=P.source,Q=u.get(O);delete Q[b.__cacheKey],o.memory.textures--}function S(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let nt=0;nt<b.__webglFramebuffer[Q].length;nt++)r.deleteFramebuffer(b.__webglFramebuffer[Q][nt]);else r.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)r.deleteFramebuffer(b.__webglFramebuffer[Q]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=P.textures;for(let Q=0,nt=O.length;Q<nt;Q++){const K=n.get(O[Q]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(O[Q])}n.remove(P)}let C=0;function D(){C=0}function k(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function V(P,b){const O=n.get(P);if(P.isVideoTexture&&Xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,P,b);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+b)}function G(P,b){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){W(O,P,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+b)}function j(P,b){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){W(O,P,b);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+b)}function z(P,b){const O=n.get(P);if(P.version>0&&O.__version!==P.version){$(O,P,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+b)}const N={[vn]:r.REPEAT,[ui]:r.CLAMP_TO_EDGE,[ho]:r.MIRRORED_REPEAT},Y={[Ke]:r.NEAREST,[Zh]:r.NEAREST_MIPMAP_NEAREST,[Qs]:r.NEAREST_MIPMAP_LINEAR,[Oe]:r.LINEAR,[no]:r.LINEAR_MIPMAP_NEAREST,[Kn]:r.LINEAR_MIPMAP_LINEAR},J={[Ru]:r.NEVER,[Uu]:r.ALWAYS,[Cu]:r.LESS,[rd]:r.LEQUAL,[Pu]:r.EQUAL,[Du]:r.GEQUAL,[Lu]:r.GREATER,[Iu]:r.NOTEQUAL};function lt(P,b){if(b.type===on&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Oe||b.magFilter===no||b.magFilter===Qs||b.magFilter===Kn||b.minFilter===Oe||b.minFilter===no||b.minFilter===Qs||b.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,N[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,N[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,N[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Y[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Y[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,J[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ke||b.minFilter!==Qs&&b.minFilter!==Kn||b.type===on&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function yt(P,b){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const Q=b.source;let nt=u.get(Q);nt===void 0&&(nt={},u.set(Q,nt));const K=H(b);if(K!==P.__cacheKey){nt[K]===void 0&&(nt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),nt[K].usedTimes++;const Pt=nt[P.__cacheKey];Pt!==void 0&&(nt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(b)),P.__cacheKey=K,P.__webglTexture=nt[K].texture}return O}function mt(P,b,O){return Math.floor(Math.floor(P/O)/b)}function ht(P,b,O,Q){const K=P.updateRanges;if(K.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,O,Q,b.data);else{K.sort((rt,_t)=>rt.start-_t.start);let Pt=0;for(let rt=1;rt<K.length;rt++){const _t=K[Pt],Ht=K[rt],Dt=_t.start+_t.count,gt=mt(Ht.start,b.width,4),Kt=mt(_t.start,b.width,4);Ht.start<=Dt+1&&gt===Kt&&mt(Ht.start+Ht.count-1,b.width,4)===gt?_t.count=Math.max(_t.count,Ht.start+Ht.count-_t.start):(++Pt,K[Pt]=Ht)}K.length=Pt+1;const ct=r.getParameter(r.UNPACK_ROW_LENGTH),Lt=r.getParameter(r.UNPACK_SKIP_PIXELS),It=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let rt=0,_t=K.length;rt<_t;rt++){const Ht=K[rt],Dt=Math.floor(Ht.start/4),gt=Math.ceil(Ht.count/4),Kt=Dt%b.width,U=Math.floor(Dt/b.width),ot=gt,dt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Kt),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),e.texSubImage2D(r.TEXTURE_2D,0,Kt,U,ot,dt,O,Q,b.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ct),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Lt),r.pixelStorei(r.UNPACK_SKIP_ROWS,It)}}function W(P,b,O){let Q=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=r.TEXTURE_3D);const nt=yt(P,b),K=b.source;e.bindTexture(Q,P.__webglTexture,r.TEXTURE0+O);const Pt=n.get(K);if(K.version!==Pt.__version||nt===!0){e.activeTexture(r.TEXTURE0+O);const ct=ee.getPrimaries(ee.workingColorSpace),Lt=b.colorSpace===En?null:ee.getPrimaries(b.colorSpace),It=b.colorSpace===En||ct===Lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let rt=x(b.image,!1,i.maxTextureSize);rt=we(b,rt);const _t=s.convert(b.format,b.colorSpace),Ht=s.convert(b.type);let Dt=y(b.internalFormat,_t,Ht,b.colorSpace,b.isVideoTexture);lt(Q,b);let gt;const Kt=b.mipmaps,U=b.isVideoTexture!==!0,ot=Pt.__version===void 0||nt===!0,dt=K.dataReady,Et=E(b,rt);if(b.isDepthTexture)Dt=v(b.format===or,b.type),ot&&(U?e.texStorage2D(r.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(r.TEXTURE_2D,0,Dt,rt.width,rt.height,0,_t,Ht,null));else if(b.isDataTexture)if(Kt.length>0){U&&ot&&e.texStorage2D(r.TEXTURE_2D,Et,Dt,Kt[0].width,Kt[0].height);for(let it=0,et=Kt.length;it<et;it++)gt=Kt[it],U?dt&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,gt.width,gt.height,_t,Ht,gt.data):e.texImage2D(r.TEXTURE_2D,it,Dt,gt.width,gt.height,0,_t,Ht,gt.data);b.generateMipmaps=!1}else U?(ot&&e.texStorage2D(r.TEXTURE_2D,Et,Dt,rt.width,rt.height),dt&&ht(b,rt,_t,Ht)):e.texImage2D(r.TEXTURE_2D,0,Dt,rt.width,rt.height,0,_t,Ht,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&ot&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,Dt,Kt[0].width,Kt[0].height,rt.depth);for(let it=0,et=Kt.length;it<et;it++)if(gt=Kt[it],b.format!==xn)if(_t!==null)if(U){if(dt)if(b.layerUpdates.size>0){const Rt=Yc(gt.width,gt.height,b.format,b.type);for(const qt of b.layerUpdates){const xe=gt.data.subarray(qt*Rt/gt.data.BYTES_PER_ELEMENT,(qt+1)*Rt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,qt,gt.width,gt.height,1,_t,xe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,gt.width,gt.height,rt.depth,_t,gt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,Dt,gt.width,gt.height,rt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?dt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,gt.width,gt.height,rt.depth,_t,Ht,gt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,Dt,gt.width,gt.height,rt.depth,0,_t,Ht,gt.data)}else{U&&ot&&e.texStorage2D(r.TEXTURE_2D,Et,Dt,Kt[0].width,Kt[0].height);for(let it=0,et=Kt.length;it<et;it++)gt=Kt[it],b.format!==xn?_t!==null?U?dt&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,gt.width,gt.height,_t,gt.data):e.compressedTexImage2D(r.TEXTURE_2D,it,Dt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?dt&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,gt.width,gt.height,_t,Ht,gt.data):e.texImage2D(r.TEXTURE_2D,it,Dt,gt.width,gt.height,0,_t,Ht,gt.data)}else if(b.isDataArrayTexture)if(U){if(ot&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,Dt,rt.width,rt.height,rt.depth),dt)if(b.layerUpdates.size>0){const it=Yc(rt.width,rt.height,b.format,b.type);for(const et of b.layerUpdates){const Rt=rt.data.subarray(et*it/rt.data.BYTES_PER_ELEMENT,(et+1)*it/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,rt.width,rt.height,1,_t,Ht,Rt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,_t,Ht,rt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,_t,Ht,rt.data);else if(b.isData3DTexture)U?(ot&&e.texStorage3D(r.TEXTURE_3D,Et,Dt,rt.width,rt.height,rt.depth),dt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,_t,Ht,rt.data)):e.texImage3D(r.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,_t,Ht,rt.data);else if(b.isFramebufferTexture){if(ot)if(U)e.texStorage2D(r.TEXTURE_2D,Et,Dt,rt.width,rt.height);else{let it=rt.width,et=rt.height;for(let Rt=0;Rt<Et;Rt++)e.texImage2D(r.TEXTURE_2D,Rt,Dt,it,et,0,_t,Ht,null),it>>=1,et>>=1}}else if(Kt.length>0){if(U&&ot){const it=Me(Kt[0]);e.texStorage2D(r.TEXTURE_2D,Et,Dt,it.width,it.height)}for(let it=0,et=Kt.length;it<et;it++)gt=Kt[it],U?dt&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,_t,Ht,gt):e.texImage2D(r.TEXTURE_2D,it,Dt,_t,Ht,gt);b.generateMipmaps=!1}else if(U){if(ot){const it=Me(rt);e.texStorage2D(r.TEXTURE_2D,Et,Dt,it.width,it.height)}dt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,Ht,rt)}else e.texImage2D(r.TEXTURE_2D,0,Dt,_t,Ht,rt);g(b)&&p(Q),Pt.__version=K.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function $(P,b,O){if(b.image.length!==6)return;const Q=yt(P,b),nt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+O);const K=n.get(nt);if(nt.version!==K.__version||Q===!0){e.activeTexture(r.TEXTURE0+O);const Pt=ee.getPrimaries(ee.workingColorSpace),ct=b.colorSpace===En?null:ee.getPrimaries(b.colorSpace),Lt=b.colorSpace===En||Pt===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const It=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let et=0;et<6;et++)!It&&!rt?_t[et]=x(b.image[et],!0,i.maxCubemapSize):_t[et]=rt?b.image[et].image:b.image[et],_t[et]=we(b,_t[et]);const Ht=_t[0],Dt=s.convert(b.format,b.colorSpace),gt=s.convert(b.type),Kt=y(b.internalFormat,Dt,gt,b.colorSpace),U=b.isVideoTexture!==!0,ot=K.__version===void 0||Q===!0,dt=nt.dataReady;let Et=E(b,Ht);lt(r.TEXTURE_CUBE_MAP,b);let it;if(It){U&&ot&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,Kt,Ht.width,Ht.height);for(let et=0;et<6;et++){it=_t[et].mipmaps;for(let Rt=0;Rt<it.length;Rt++){const qt=it[Rt];b.format!==xn?Dt!==null?U?dt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,qt.width,qt.height,Dt,qt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,Kt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,qt.width,qt.height,Dt,gt,qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,Kt,qt.width,qt.height,0,Dt,gt,qt.data)}}}else{if(it=b.mipmaps,U&&ot){it.length>0&&Et++;const et=Me(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,Kt,et.width,et.height)}for(let et=0;et<6;et++)if(rt){U?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,_t[et].width,_t[et].height,Dt,gt,_t[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,_t[et].width,_t[et].height,0,Dt,gt,_t[et].data);for(let Rt=0;Rt<it.length;Rt++){const xe=it[Rt].image[et].image;U?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,xe.width,xe.height,Dt,gt,xe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,Kt,xe.width,xe.height,0,Dt,gt,xe.data)}}else{U?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Dt,gt,_t[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,Dt,gt,_t[et]);for(let Rt=0;Rt<it.length;Rt++){const qt=it[Rt];U?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,Dt,gt,qt.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,Kt,Dt,gt,qt.image[et])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),K.__version=nt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ft(P,b,O,Q,nt,K){const Pt=s.convert(O.format,O.colorSpace),ct=s.convert(O.type),Lt=y(O.internalFormat,Pt,ct,O.colorSpace),It=n.get(b),rt=n.get(O);if(rt.__renderTarget=b,!It.__hasExternalTextures){const _t=Math.max(1,b.width>>K),Ht=Math.max(1,b.height>>K);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,Lt,_t,Ht,b.depth,0,Pt,ct,null):e.texImage2D(nt,K,Lt,_t,Ht,0,Pt,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),bt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,nt,rt.__webglTexture,0,ne(b)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,nt,rt.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function wt(P,b,O){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const Q=b.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,K=v(b.stencilBuffer,nt),Pt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=ne(b);bt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,K,b.width,b.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,K,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,K,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pt,r.RENDERBUFFER,P)}else{const Q=b.textures;for(let nt=0;nt<Q.length;nt++){const K=Q[nt],Pt=s.convert(K.format,K.colorSpace),ct=s.convert(K.type),Lt=y(K.internalFormat,Pt,ct,K.colorSpace),It=ne(b);O&&bt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,It,Lt,b.width,b.height):bt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,It,Lt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Lt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ut(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);const nt=Q.__webglTexture,K=ne(b);if(b.depthTexture.format===rr)bt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(b.depthTexture.format===or)bt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function kt(P){const b=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=Q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const Q=P.texture.mipmaps;Q&&Q.length>0?ut(b.__webglFramebuffer[0],P):ut(b.__webglFramebuffer,P)}else if(O){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=r.createRenderbuffer(),wt(b.__webglDepthbuffer[Q],P,!1);else{const nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,K)}}else{const Q=P.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),wt(b.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,K)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Wt(P,b,O){const Q=n.get(P);b!==void 0&&ft(Q.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&kt(P)}function I(P){const b=P.texture,O=n.get(P),Q=n.get(b);P.addEventListener("dispose",R);const nt=P.textures,K=P.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=b.version,o.memory.textures++),K){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)O.__webglFramebuffer[ct][Lt]=r.createFramebuffer()}else O.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)O.__webglFramebuffer[ct]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(Pt)for(let ct=0,Lt=nt.length;ct<Lt;ct++){const It=n.get(nt[ct]);It.__webglTexture===void 0&&(It.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&bt(P)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){const Lt=nt[ct];O.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const It=s.convert(Lt.format,Lt.colorSpace),rt=s.convert(Lt.type),_t=y(Lt.internalFormat,It,rt,Lt.colorSpace,P.isXRRenderTarget===!0),Ht=ne(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ht,_t,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),wt(O.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),lt(r.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)ft(O.__webglFramebuffer[ct][Lt],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt);else ft(O.__webglFramebuffer[ct],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ct=0,Lt=nt.length;ct<Lt;ct++){const It=nt[ct],rt=n.get(It);let _t=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(_t,rt.__webglTexture),lt(_t,It),ft(O.__webglFramebuffer,P,It,r.COLOR_ATTACHMENT0+ct,_t,0),g(It)&&p(_t)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),lt(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)ft(O.__webglFramebuffer[Lt],P,b,r.COLOR_ATTACHMENT0,ct,Lt);else ft(O.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,ct,0);g(b)&&p(ct),e.unbindTexture()}P.depthBuffer&&kt(P)}function te(P){const b=P.textures;for(let O=0,Q=b.length;O<Q;O++){const nt=b[O];if(g(nt)){const K=_(P),Pt=n.get(nt).__webglTexture;e.bindTexture(K,Pt),p(K),e.unbindTexture()}}}const Tt=[],Ct=[];function vt(P){if(P.samples>0){if(bt(P)===!1){const b=P.textures,O=P.width,Q=P.height;let nt=r.COLOR_BUFFER_BIT;const K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pt=n.get(P),ct=b.length>1;if(ct)for(let It=0;It<b.length;It++)e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let It=0;It<b.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pt.__webglColorRenderbuffer[It]);const rt=n.get(b[It]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,rt,0)}r.blitFramebuffer(0,0,O,Q,0,0,O,Q,nt,r.NEAREST),c===!0&&(Tt.length=0,Ct.length=0,Tt.push(r.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Tt.push(K),Ct.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ct)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let It=0;It<b.length;It++){e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,Pt.__webglColorRenderbuffer[It]);const rt=n.get(b[It]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,rt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function ne(P){return Math.min(i.maxSamples,P.samples)}function bt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xt(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function we(P,b){const O=P.colorSpace,Q=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==Ze&&O!==En&&(ee.getTransfer(O)===fe?(Q!==xn||nt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=Wt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=bt}function zx(r,t){function e(n,i=En){let s;const o=ee.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===bl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return r.BYTE;if(n===Qh)return r.SHORT;if(n===ir)return r.UNSIGNED_SHORT;if(n===Sl)return r.INT;if(n===Ni)return r.UNSIGNED_INT;if(n===on)return r.FLOAT;if(n===ti)return r.HALF_FLOAT;if(n===ed)return r.ALPHA;if(n===nd)return r.RGB;if(n===xn)return r.RGBA;if(n===rr)return r.DEPTH_COMPONENT;if(n===or)return r.DEPTH_STENCIL;if(n===El)return r.RED;if(n===Tl)return r.RED_INTEGER;if(n===id)return r.RG;if(n===Al)return r.RG_INTEGER;if(n===Rl)return r.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ua||n===Na||n===Fa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Da)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===ka||n===Oa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ba||n===ka)return o===fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oa)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===ja||n===Ka||n===Za||n===$a||n===Qa||n===Ja)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===za)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===el||n===nl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===tl)return o===fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===rl||n===ol)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===il)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`;class Gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new bd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Je({vertexShader:Hx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wx extends Cs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Gx,p={},_=e.getContextAttributes();let y=null,v=null;const E=[],A=[],R=new at;let L=null;const M=new qe;M.viewport=new re;const S=new qe;S.viewport=new re;const C=[M,S],D=new tp;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=E[W];return $===void 0&&($=new Xo,E[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=E[W];return $===void 0&&($=new Xo,E[W]=$),$.getGripSpace()},this.getHand=function(W){let $=E[W];return $===void 0&&($=new Xo,E[W]=$),$.getHandSpace()};function V(W){const $=A.indexOf(W.inputSource);if($===-1)return;const ft=E[$];ft!==void 0&&(ft.update(W.inputSource,W.frame,l||o),ft.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",j);for(let W=0;W<E.length;W++){const $=A[W];$!==null&&(A[W]=null,E[W].disconnect($))}k=null,H=null,g.reset();for(const W in p)delete p[W];t.setRenderTarget(y),f=null,u=null,d=null,i=null,v=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",G),i.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,wt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?or:rr,wt=_.stencil?sr:Ni);const kt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(kt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new an(u.textureWidth,u.textureHeight,{format:xn,type:Bn,depthTexture:new Sd(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new an(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(W){for(let $=0;$<W.removed.length;$++){const ft=W.removed[$],wt=A.indexOf(ft);wt>=0&&(A[wt]=null,E[wt].disconnect(ft))}for(let $=0;$<W.added.length;$++){const ft=W.added[$];let wt=A.indexOf(ft);if(wt===-1){for(let kt=0;kt<E.length;kt++)if(kt>=A.length){A.push(ft),wt=kt;break}else if(A[kt]===null){A[kt]=ft,wt=kt;break}if(wt===-1)break}const ut=E[wt];ut&&ut.connect(ft)}}const z=new T,N=new T;function Y(W,$,ft){z.setFromMatrixPosition($.matrixWorld),N.setFromMatrixPosition(ft.matrixWorld);const wt=z.distanceTo(N),ut=$.projectionMatrix.elements,kt=ft.projectionMatrix.elements,Wt=ut[14]/(ut[10]-1),I=ut[14]/(ut[10]+1),te=(ut[9]+1)/ut[5],Tt=(ut[9]-1)/ut[5],Ct=(ut[8]-1)/ut[0],vt=(kt[8]+1)/kt[0],ne=Wt*Ct,bt=Wt*vt,Xt=wt/(-Ct+vt),we=Xt*-Ct;if($.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(we),W.translateZ(Xt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ut[10]===-1)W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Me=Wt+Xt,P=I+Xt,b=ne-we,O=bt+(wt-we),Q=te*I/P*Me,nt=Tt*I/P*Me;W.projectionMatrix.makePerspective(b,O,Q,nt,Me,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function J(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let $=W.near,ft=W.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),D.near=S.near=M.near=$,D.far=S.far=M.far=ft,(k!==D.near||H!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,H=D.far),D.layers.mask=W.layers.mask|6,M.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;const wt=W.parent,ut=D.cameras;J(D,wt);for(let kt=0;kt<ut.length;kt++)J(ut[kt],wt);ut.length===2?Y(D,M,S):D.projectionMatrix.copy(M.projectionMatrix),lt(W,D,wt)};function lt(W,$,ft){ft===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(ft.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ws*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(W){return p[W]};let yt=null;function mt(W,$){if(h=$.getViewerPose(l||o),m=$,h!==null){const ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let wt=!1;ft.length!==D.cameras.length&&(D.cameras.length=0,wt=!0);for(let I=0;I<ft.length;I++){const te=ft[I];let Tt=null;if(f!==null)Tt=f.getViewport(te);else{const vt=d.getViewSubImage(u,te);Tt=vt.viewport,I===0&&(t.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(v))}let Ct=C[I];Ct===void 0&&(Ct=new qe,Ct.layers.enable(I),Ct.viewport=new re,C[I]=Ct),Ct.matrix.fromArray(te.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(te.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),I===0&&(D.matrix.copy(Ct.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),wt===!0&&D.cameras.push(Ct)}const ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const I=d.getDepthInformation(ft[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let I=0;I<ft.length;I++){const te=ft[I].camera;if(te){let Tt=p[te];Tt||(Tt=new bd,p[te]=Tt);const Ct=d.getCameraImage(te);Tt.sourceTexture=Ct}}}}for(let ft=0;ft<E.length;ft++){const wt=A[ft],ut=E[ft];wt!==null&&ut!==void 0&&ut.update(wt,$,l||o)}yt&&yt(W,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}const ht=new Rd;ht.setAnimationLoop(mt),this.setAnimationLoop=function(W){yt=W},this.dispose=function(){}}}const wi=new ln,Xx=new Gt;function qx(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,dd(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,wi.copy(v),wi.x*=-1,wi.y*=-1,wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),g.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(wi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yx(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=i[_.id];v===void 0&&(m(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));const E=y.program;n.updateUBOMapping(_,E);const A=t.render.frame;s[_.id]!==A&&(u(_),s[_.id]=A)}function h(_){const y=d();_.__bindingPointIndex=y;const v=r.createBuffer(),E=_.__size,A=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,E,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const y=i[_.id],v=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,R=v.length;A<R;A++){const L=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,S=L.length;M<S;M++){const C=L[M];if(f(C,A,M,E)===!0){const D=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let V=0;V<k.length;V++){const G=k[V],j=x(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,D+H,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,y,v,E){const A=_.value,R=y+"_"+v;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{const L=E[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return E[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(_){const y=_.uniforms;let v=0;const E=16;for(let R=0,L=y.length;R<L;R++){const M=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,C=M.length;S<C;S++){const D=M[S],k=Array.isArray(D.value)?D.value:[D.value];for(let H=0,V=k.length;H<V;H++){const G=k[H],j=x(G),z=v%E,N=z%j.boundary,Y=z+N;v+=N,Y!==0&&E-Y<j.storage&&(v+=E-Y),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=j.storage}}}const A=v%E;return A>0&&(v+=E-A),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class jx{constructor(t={}){const{canvas:e=$u(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=be;let A=0,R=0,L=null,M=-1,S=null;const C=new re,D=new re;let k=null;const H=new Mt(0);let V=0,G=e.width,j=e.height,z=1,N=null,Y=null;const J=new re(0,0,G,j),lt=new re(0,0,G,j);let yt=!1;const mt=new Fl;let ht=!1,W=!1;const $=new Gt,ft=new T,wt=new re,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Wt(){return L===null?z:1}let I=n;function te(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ml}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",it,!1),I===null){const F="webgl2";if(I=te(F,w),I===null)throw te(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Tt,Ct,vt,ne,bt,Xt,we,Me,P,b,O,Q,nt,K,Pt,ct,Lt,It,rt,_t,Ht,Dt,gt,Kt;function U(){Tt=new sg(I),Tt.init(),Dt=new zx(I,Tt),Ct=new $0(I,Tt,t,Dt),vt=new kx(I,Tt),Ct.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),ne=new ag(I),bt=new Ex,Xt=new Ox(I,Tt,vt,bt,Ct,Dt,ne),we=new J0(v),Me=new ig(v),P=new fp(I),gt=new K0(I,P),b=new rg(I,P,ne,gt),O=new cg(I,b,P,ne),rt=new lg(I,Ct,Xt),ct=new Q0(bt),Q=new wx(v,we,Me,Tt,Ct,gt,ct),nt=new qx(v,bt),K=new Ax,Pt=new Dx(Tt),It=new j0(v,we,Me,vt,O,f,c),Lt=new Fx(v,O,Ct),Kt=new Yx(I,ne,Ct,vt),_t=new Z0(I,Tt,ne),Ht=new og(I,Tt,ne),ne.programs=Q.programs,v.capabilities=Ct,v.extensions=Tt,v.properties=bt,v.renderLists=K,v.shadowMap=Lt,v.state=vt,v.info=ne}U();const ot=new Wx(v,I);this.xr=ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=Tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(G,j,!1))},this.getSize=function(w){return w.set(G,j)},this.setSize=function(w,F,X=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,j=F,e.width=Math.floor(w*z),e.height=Math.floor(F*z),X===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(G*z,j*z).floor()},this.setDrawingBufferSize=function(w,F,X){G=w,j=F,z=X,e.width=Math.floor(w*X),e.height=Math.floor(F*X),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(J)},this.setViewport=function(w,F,X,q){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,F,X,q),vt.viewport(C.copy(J).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(lt)},this.setScissor=function(w,F,X,q){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,F,X,q),vt.scissor(D.copy(lt).multiplyScalar(z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(w){vt.setScissorTest(yt=w)},this.setOpaqueSort=function(w){N=w},this.setTransparentSort=function(w){Y=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,X=!0){let q=0;if(w){let B=!1;if(L!==null){const st=L.texture.format;B=st===Rl||st===Al||st===Tl}if(B){const st=L.texture.type,xt=st===Bn||st===Ni||st===ir||st===sr||st===bl||st===wl,At=It.getClearColor(),St=It.getClearAlpha(),zt=At.r,Vt=At.g,Ft=At.b;xt?(m[0]=zt,m[1]=Vt,m[2]=Ft,m[3]=St,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=zt,x[1]=Vt,x[2]=Ft,x[3]=St,I.clearBufferiv(I.COLOR,0,x))}else q|=I.COLOR_BUFFER_BIT}F&&(q|=I.DEPTH_BUFFER_BIT),X&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",it,!1),It.dispose(),K.dispose(),Pt.dispose(),bt.dispose(),we.dispose(),Me.dispose(),O.dispose(),gt.dispose(),Kt.dispose(),Q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Ln),ot.removeEventListener("sessionend",ql),xi.stop()};function dt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=ne.autoReset,F=Lt.enabled,X=Lt.autoUpdate,q=Lt.needsUpdate,B=Lt.type;U(),ne.autoReset=w,Lt.enabled=F,Lt.autoUpdate=X,Lt.needsUpdate=q,Lt.type=B}function it(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){const F=w.target;F.removeEventListener("dispose",et),Rt(F)}function Rt(w){qt(w),bt.remove(w)}function qt(w){const F=bt.get(w).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,X,q,B,st){F===null&&(F=ut);const xt=B.isMesh&&B.matrixWorld.determinant()<0,At=Vd(w,F,X,q,B);vt.setMaterial(q,xt);let St=X.index,zt=1;if(q.wireframe===!0){if(St=b.getWireframeAttribute(X),St===void 0)return;zt=2}const Vt=X.drawRange,Ft=X.attributes.position;let Jt=Vt.start*zt,ue=(Vt.start+Vt.count)*zt;st!==null&&(Jt=Math.max(Jt,st.start*zt),ue=Math.min(ue,(st.start+st.count)*zt)),St!==null?(Jt=Math.max(Jt,0),ue=Math.min(ue,St.count)):Ft!=null&&(Jt=Math.max(Jt,0),ue=Math.min(ue,Ft.count));const Re=ue-Jt;if(Re<0||Re===1/0)return;gt.setup(B,q,At,X,St);let ye,ge=_t;if(St!==null&&(ye=P.get(St),ge=Ht,ge.setIndex(ye)),B.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*Wt()),ge.setMode(I.LINES)):ge.setMode(I.TRIANGLES);else if(B.isLine){let Bt=q.linewidth;Bt===void 0&&(Bt=1),vt.setLineWidth(Bt*Wt()),B.isLineSegments?ge.setMode(I.LINES):B.isLineLoop?ge.setMode(I.LINE_LOOP):ge.setMode(I.LINE_STRIP)}else B.isPoints?ge.setMode(I.POINTS):B.isSprite&&ge.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))ge.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Bt=B._multiDrawStarts,Ee=B._multiDrawCounts,ie=B._multiDrawCount,tn=St?P.get(St).bytesPerElement:1,Vi=bt.get(q).currentProgram.getUniforms();for(let en=0;en<ie;en++)Vi.setValue(I,"_gl_DrawID",en),ge.render(Bt[en]/tn,Ee[en])}else if(B.isInstancedMesh)ge.renderInstances(Jt,Re,B.count);else if(X.isInstancedBufferGeometry){const Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,Bt);ge.renderInstances(Jt,Re,Ee)}else ge.render(Jt,Re)};function xe(w,F,X){w.transparent===!0&&w.side===Ie&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,xr(w,F,X),w.side=Jn,w.needsUpdate=!0,xr(w,F,X),w.side=Ie):xr(w,F,X)}this.compile=function(w,F,X=null){X===null&&(X=w),p=Pt.get(X),p.init(F),y.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==X&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const st=B.material;if(st)if(Array.isArray(st))for(let xt=0;xt<st.length;xt++){const At=st[xt];xe(At,X,B),q.add(At)}else xe(st,X,B),q.add(st)}),p=y.pop(),q},this.compileAsync=function(w,F,X=null){const q=this.compile(w,F,X);return new Promise(B=>{function st(){if(q.forEach(function(xt){bt.get(xt).currentProgram.isReady()&&q.delete(xt)}),q.size===0){B(w);return}setTimeout(st,10)}Tt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let oe=null;function Hn(w){oe&&oe(w)}function Ln(){xi.stop()}function ql(){xi.start()}const xi=new Rd;xi.setAnimationLoop(Hn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(w){oe=w,ot.setAnimationLoop(w),w===null?xi.stop():xi.start()},ot.addEventListener("sessionstart",Ln),ot.addEventListener("sessionend",ql),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(F),F=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,L),p=Pt.get(w,y.length),p.init(F),y.push(p),$.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),mt.setFromProjectionMatrix($,Nn,F.reversedDepth),W=this.localClippingEnabled,ht=ct.init(this.clippingPlanes,W),g=K.get(w,_.length),g.init(),_.push(g),ot.enabled===!0&&ot.isPresenting===!0){const st=v.xr.getDepthSensingMesh();st!==null&&So(st,F,-1/0,v.sortObjects)}So(w,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(N,Y),kt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,kt&&It.addToRenderList(g,w),this.info.render.frame++,ht===!0&&ct.beginShadows();const X=p.state.shadowsArray;Lt.render(X,w,F),ht===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,B=g.transmissive;if(p.setupLights(),F.isArrayCamera){const st=F.cameras;if(B.length>0)for(let xt=0,At=st.length;xt<At;xt++){const St=st[xt];jl(q,B,w,St)}kt&&It.render(w);for(let xt=0,At=st.length;xt<At;xt++){const St=st[xt];Yl(g,w,St,St.viewport)}}else B.length>0&&jl(q,B,w,F),kt&&It.render(w),Yl(g,w,F);L!==null&&R===0&&(Xt.updateMultisampleRenderTarget(L),Xt.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(v,w,F),gt.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],ht===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function So(w,F,X,q){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||mt.intersectsSprite(w)){q&&wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4($);const xt=O.update(w),At=w.material;At.visible&&g.push(w,xt,At,X,wt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||mt.intersectsObject(w))){const xt=O.update(w),At=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),wt.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),wt.copy(xt.boundingSphere.center)),wt.applyMatrix4(w.matrixWorld).applyMatrix4($)),Array.isArray(At)){const St=xt.groups;for(let zt=0,Vt=St.length;zt<Vt;zt++){const Ft=St[zt],Jt=At[Ft.materialIndex];Jt&&Jt.visible&&g.push(w,xt,Jt,X,wt.z,Ft)}}else At.visible&&g.push(w,xt,At,X,wt.z,null)}}const st=w.children;for(let xt=0,At=st.length;xt<At;xt++)So(st[xt],F,X,q)}function Yl(w,F,X,q){const B=w.opaque,st=w.transmissive,xt=w.transparent;p.setupLightsView(X),ht===!0&&ct.setGlobalState(v.clippingPlanes,X),q&&vt.viewport(C.copy(q)),B.length>0&&gr(B,F,X),st.length>0&&gr(st,F,X),xt.length>0&&gr(xt,F,X),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function jl(w,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new an(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?ti:Bn,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const st=p.state.transmissionRenderTarget[q.id],xt=q.viewport||C;st.setSize(xt.z*v.transmissionResolutionScale,xt.w*v.transmissionResolutionScale);const At=v.getRenderTarget(),St=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(st),v.getClearColor(H),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),kt&&It.render(X);const Vt=v.toneMapping;v.toneMapping=Fn;const Ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ht===!0&&ct.setGlobalState(v.clippingPlanes,q),gr(w,X,q),Xt.updateMultisampleRenderTarget(st),Xt.updateRenderTargetMipmap(st),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ue=0,Re=F.length;ue<Re;ue++){const ye=F[ue],ge=ye.object,Bt=ye.geometry,Ee=ye.material,ie=ye.group;if(Ee.side===Ie&&ge.layers.test(q.layers)){const tn=Ee.side;Ee.side=je,Ee.needsUpdate=!0,Kl(ge,X,q,Bt,Ee,ie),Ee.side=tn,Ee.needsUpdate=!0,Jt=!0}}Jt===!0&&(Xt.updateMultisampleRenderTarget(st),Xt.updateRenderTargetMipmap(st))}v.setRenderTarget(At,St,zt),v.setClearColor(H,V),Ft!==void 0&&(q.viewport=Ft),v.toneMapping=Vt}function gr(w,F,X){const q=F.isScene===!0?F.overrideMaterial:null;for(let B=0,st=w.length;B<st;B++){const xt=w[B],At=xt.object,St=xt.geometry,zt=xt.group;let Vt=xt.material;Vt.allowOverride===!0&&q!==null&&(Vt=q),At.layers.test(X.layers)&&Kl(At,F,X,St,Vt,zt)}}function Kl(w,F,X,q,B,st){w.onBeforeRender(v,F,X,q,B,st),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,F,X,q,w,st),B.transparent===!0&&B.side===Ie&&B.forceSinglePass===!1?(B.side=je,B.needsUpdate=!0,v.renderBufferDirect(X,F,q,B,w,st),B.side=Jn,B.needsUpdate=!0,v.renderBufferDirect(X,F,q,B,w,st),B.side=Ie):v.renderBufferDirect(X,F,q,B,w,st),w.onAfterRender(v,F,X,q,B,st)}function xr(w,F,X){F.isScene!==!0&&(F=ut);const q=bt.get(w),B=p.state.lights,st=p.state.shadowsArray,xt=B.state.version,At=Q.getParameters(w,B.state,st,F,X),St=Q.getProgramCacheKey(At);let zt=q.programs;q.environment=w.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(w.isMeshStandardMaterial?Me:we).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",et),zt=new Map,q.programs=zt);let Vt=zt.get(St);if(Vt!==void 0){if(q.currentProgram===Vt&&q.lightsStateVersion===xt)return $l(w,At),Vt}else At.uniforms=Q.getUniforms(w),w.onBeforeCompile(At,v),Vt=Q.acquireProgram(At,St),zt.set(St,Vt),q.uniforms=At.uniforms;const Ft=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=ct.uniform),$l(w,At),q.needsLights=Wd(w),q.lightsStateVersion=xt,q.needsLights&&(Ft.ambientLightColor.value=B.state.ambient,Ft.lightProbe.value=B.state.probe,Ft.directionalLights.value=B.state.directional,Ft.directionalLightShadows.value=B.state.directionalShadow,Ft.spotLights.value=B.state.spot,Ft.spotLightShadows.value=B.state.spotShadow,Ft.rectAreaLights.value=B.state.rectArea,Ft.ltc_1.value=B.state.rectAreaLTC1,Ft.ltc_2.value=B.state.rectAreaLTC2,Ft.pointLights.value=B.state.point,Ft.pointLightShadows.value=B.state.pointShadow,Ft.hemisphereLights.value=B.state.hemi,Ft.directionalShadowMap.value=B.state.directionalShadowMap,Ft.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ft.spotShadowMap.value=B.state.spotShadowMap,Ft.spotLightMatrix.value=B.state.spotLightMatrix,Ft.spotLightMap.value=B.state.spotLightMap,Ft.pointShadowMap.value=B.state.pointShadowMap,Ft.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Vt,q.uniformsList=null,Vt}function Zl(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=ao.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function $l(w,F){const X=bt.get(w);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Vd(w,F,X,q,B){F.isScene!==!0&&(F=ut),Xt.resetTextureUnits();const st=F.fog,xt=q.isMeshStandardMaterial?F.environment:null,At=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ze,St=(q.isMeshStandardMaterial?Me:we).get(q.envMap||xt),zt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Vt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,ue=!!X.morphAttributes.color;let Re=Fn;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Re=v.toneMapping);const ye=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ge=ye!==void 0?ye.length:0,Bt=bt.get(q),Ee=p.state.lights;if(ht===!0&&(W===!0||w!==S)){const Ge=w===S&&q.id===M;ct.setState(q,w,Ge)}let ie=!1;q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ee.state.version||Bt.outputColorSpace!==At||B.isBatchedMesh&&Bt.batching===!1||!B.isBatchedMesh&&Bt.batching===!0||B.isBatchedMesh&&Bt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Bt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Bt.instancing===!1||!B.isInstancedMesh&&Bt.instancing===!0||B.isSkinnedMesh&&Bt.skinning===!1||!B.isSkinnedMesh&&Bt.skinning===!0||B.isInstancedMesh&&Bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Bt.instancingMorph===!1&&B.morphTexture!==null||Bt.envMap!==St||q.fog===!0&&Bt.fog!==st||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==Vt||Bt.morphTargets!==Ft||Bt.morphNormals!==Jt||Bt.morphColors!==ue||Bt.toneMapping!==Re||Bt.morphTargetsCount!==ge)&&(ie=!0):(ie=!0,Bt.__version=q.version);let tn=Bt.currentProgram;ie===!0&&(tn=xr(q,F,B));let Vi=!1,en=!1,Ns=!1;const Te=tn.getUniforms(),cn=Bt.uniforms;if(vt.useProgram(tn.program)&&(Vi=!0,en=!0,Ns=!0),q.id!==M&&(M=q.id,en=!0),Vi||S!==w){vt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Te.setValue(I,"projectionMatrix",w.projectionMatrix),Te.setValue(I,"viewMatrix",w.matrixWorldInverse);const $e=Te.map.cameraPosition;$e!==void 0&&$e.setValue(I,ft.setFromMatrixPosition(w.matrixWorld)),Ct.logarithmicDepthBuffer&&Te.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,en=!0,Ns=!0)}if(B.isSkinnedMesh){Te.setOptional(I,B,"bindMatrix"),Te.setOptional(I,B,"bindMatrixInverse");const Ge=B.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Te.setValue(I,"boneTexture",Ge.boneTexture,Xt))}B.isBatchedMesh&&(Te.setOptional(I,B,"batchingTexture"),Te.setValue(I,"batchingTexture",B._matricesTexture,Xt),Te.setOptional(I,B,"batchingIdTexture"),Te.setValue(I,"batchingIdTexture",B._indirectTexture,Xt),Te.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Te.setValue(I,"batchingColorTexture",B._colorsTexture,Xt));const hn=X.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&rt.update(B,X,tn),(en||Bt.receiveShadow!==B.receiveShadow)&&(Bt.receiveShadow=B.receiveShadow,Te.setValue(I,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(cn.envMap.value=St,cn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(cn.envMapIntensity.value=F.environmentIntensity),en&&(Te.setValue(I,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Gd(cn,Ns),st&&q.fog===!0&&nt.refreshFogUniforms(cn,st),nt.refreshMaterialUniforms(cn,q,z,j,p.state.transmissionRenderTarget[w.id]),ao.upload(I,Zl(Bt),cn,Xt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ao.upload(I,Zl(Bt),cn,Xt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(I,"center",B.center),Te.setValue(I,"modelViewMatrix",B.modelViewMatrix),Te.setValue(I,"normalMatrix",B.normalMatrix),Te.setValue(I,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ge=q.uniformsGroups;for(let $e=0,bo=Ge.length;$e<bo;$e++){const _i=Ge[$e];Kt.update(_i,tn),Kt.bind(_i,tn)}}return tn}function Gd(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Wd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,F,X){const q=bt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),bt.get(w.texture).__webglTexture=F,bt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const X=bt.get(w);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const Xd=I.createFramebuffer();this.setRenderTarget=function(w,F=0,X=0){L=w,A=F,R=X;let q=!0,B=null,st=!1,xt=!1;if(w){const St=bt.get(w);if(St.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(St.__webglFramebuffer===void 0)Xt.setupRenderTarget(w);else if(St.__hasExternalTextures)Xt.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ft=w.depthTexture;if(St.__boundDepthTexture!==Ft){if(Ft!==null&&bt.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(w)}}const zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(xt=!0);const Vt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[F])?B=Vt[F][X]:B=Vt[F],st=!0):w.samples>0&&Xt.useMultisampledRTT(w)===!1?B=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?B=Vt[X]:B=Vt,C.copy(w.viewport),D.copy(w.scissor),k=w.scissorTest}else C.copy(J).multiplyScalar(z).floor(),D.copy(lt).multiplyScalar(z).floor(),k=yt;if(X!==0&&(B=Xd),vt.bindFramebuffer(I.FRAMEBUFFER,B)&&q&&vt.drawBuffers(w,B),vt.viewport(C),vt.scissor(D),vt.setScissorTest(k),st){const St=bt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,X)}else if(xt){const St=F;for(let zt=0;zt<w.textures.length;zt++){const Vt=bt.get(w.textures[zt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+zt,Vt.__webglTexture,X,St)}}else if(w!==null&&X!==0){const St=bt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,St.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(w,F,X,q,B,st,xt,At=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){vt.bindFramebuffer(I.FRAMEBUFFER,St);try{const zt=w.textures[At],Vt=zt.format,Ft=zt.type;if(!Ct.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-q&&X>=0&&X<=w.height-B&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+At),I.readPixels(F,X,q,B,Dt.convert(Vt),Dt.convert(Ft),st))}finally{const zt=L!==null?bt.get(L).__webglFramebuffer:null;vt.bindFramebuffer(I.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,F,X,q,B,st,xt,At=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St)if(F>=0&&F<=w.width-q&&X>=0&&X<=w.height-B){vt.bindFramebuffer(I.FRAMEBUFFER,St);const zt=w.textures[At],Vt=zt.format,Ft=zt.type;if(!Ct.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Jt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+At),I.readPixels(F,X,q,B,Dt.convert(Vt),Dt.convert(Ft),0);const ue=L!==null?bt.get(L).__webglFramebuffer:null;vt.bindFramebuffer(I.FRAMEBUFFER,ue);const Re=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qu(I,Re,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Jt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Jt),I.deleteSync(Re),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,X=0){const q=Math.pow(2,-X),B=Math.floor(w.image.width*q),st=Math.floor(w.image.height*q),xt=F!==null?F.x:0,At=F!==null?F.y:0;Xt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,xt,At,B,st),vt.unbindTexture()};const qd=I.createFramebuffer(),Yd=I.createFramebuffer();this.copyTextureToTexture=function(w,F,X=null,q=null,B=0,st=null){st===null&&(B!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=B,B=0):st=0);let xt,At,St,zt,Vt,Ft,Jt,ue,Re;const ye=w.isCompressedTexture?w.mipmaps[st]:w.image;if(X!==null)xt=X.max.x-X.min.x,At=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,Vt=X.min.y,Ft=X.isBox3?X.min.z:0;else{const hn=Math.pow(2,-B);xt=Math.floor(ye.width*hn),At=Math.floor(ye.height*hn),w.isDataArrayTexture?St=ye.depth:w.isData3DTexture?St=Math.floor(ye.depth*hn):St=1,zt=0,Vt=0,Ft=0}q!==null?(Jt=q.x,ue=q.y,Re=q.z):(Jt=0,ue=0,Re=0);const ge=Dt.convert(F.format),Bt=Dt.convert(F.type);let Ee;F.isData3DTexture?(Xt.setTexture3D(F,0),Ee=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xt.setTexture2DArray(F,0),Ee=I.TEXTURE_2D_ARRAY):(Xt.setTexture2D(F,0),Ee=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const ie=I.getParameter(I.UNPACK_ROW_LENGTH),tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vi=I.getParameter(I.UNPACK_SKIP_PIXELS),en=I.getParameter(I.UNPACK_SKIP_ROWS),Ns=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ft);const Te=w.isDataArrayTexture||w.isData3DTexture,cn=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const hn=bt.get(w),Ge=bt.get(F),$e=bt.get(hn.__renderTarget),bo=bt.get(Ge.__renderTarget);vt.bindFramebuffer(I.READ_FRAMEBUFFER,$e.__webglFramebuffer),vt.bindFramebuffer(I.DRAW_FRAMEBUFFER,bo.__webglFramebuffer);for(let _i=0;_i<St;_i++)Te&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,B,Ft+_i),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,st,Re+_i)),I.blitFramebuffer(zt,Vt,xt,At,Jt,ue,xt,At,I.DEPTH_BUFFER_BIT,I.NEAREST);vt.bindFramebuffer(I.READ_FRAMEBUFFER,null),vt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||bt.has(w)){const hn=bt.get(w),Ge=bt.get(F);vt.bindFramebuffer(I.READ_FRAMEBUFFER,qd),vt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yd);for(let $e=0;$e<St;$e++)Te?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,hn.__webglTexture,B,Ft+$e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,hn.__webglTexture,B),cn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ge.__webglTexture,st,Re+$e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ge.__webglTexture,st),B!==0?I.blitFramebuffer(zt,Vt,xt,At,Jt,ue,xt,At,I.COLOR_BUFFER_BIT,I.NEAREST):cn?I.copyTexSubImage3D(Ee,st,Jt,ue,Re+$e,zt,Vt,xt,At):I.copyTexSubImage2D(Ee,st,Jt,ue,zt,Vt,xt,At);vt.bindFramebuffer(I.READ_FRAMEBUFFER,null),vt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else cn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Ee,st,Jt,ue,Re,xt,At,St,ge,Bt,ye.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,st,Jt,ue,Re,xt,At,St,ge,ye.data):I.texSubImage3D(Ee,st,Jt,ue,Re,xt,At,St,ge,Bt,ye):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,Jt,ue,xt,At,ge,Bt,ye.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,Jt,ue,ye.width,ye.height,ge,ye.data):I.texSubImage2D(I.TEXTURE_2D,st,Jt,ue,xt,At,ge,Bt,ye);I.pixelStorei(I.UNPACK_ROW_LENGTH,ie),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vi),I.pixelStorei(I.UNPACK_SKIP_ROWS,en),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ns),st===0&&F.generateMipmaps&&I.generateMipmap(Ee),vt.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&Xt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Xt.setTextureCube(w,0):w.isData3DTexture?Xt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xt.setTexture2DArray(w,0):Xt.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,vt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Kx=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","KeyR","KeyF","KeyH","KeyX","ShiftLeft","ShiftRight","Space","Tab"]);class Zx{constructor(t){this.element=t,window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("mousedown",this.handleMouseDown),document.addEventListener("mouseup",this.handleMouseUp),document.addEventListener("pointerlockchange",this.handlePointerLockChange),document.addEventListener("pointerlockerror",this.handlePointerLockError),this.element.addEventListener("contextmenu",this.handleContextMenu),this.element.addEventListener("mouseleave",this.handleMouseLeave)}element;keys=new Set;pressed=new Set;buttons=new Set;deltaX=0;deltaY=0;pointerNx=0;pointerNy=0;locked=!1;unlockedInput=!1;disposed=!1;onLockChange;onLockError;get isLocked(){return this.locked}setUnlockedInput(t){this.unlockedInput=t,!t&&!this.locked&&(this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0)}getEdgeTurn(){if(this.locked||!this.unlockedInput)return{x:0,y:0};const t=.07,e=n=>{const i=Math.abs(n);return i<=1-t?0:Math.sign(n)*Math.min(1,(i-(1-t))/t)};return{x:e(this.pointerNx),y:e(this.pointerNy)}}get hasUnlockedInput(){return this.unlockedInput}injectMouseButton(t,e){e?(this.buttons.has(t)||this.pressed.add(`Mouse${t}`),this.buttons.add(t)):this.buttons.delete(t)}injectMouseDelta(t,e){this.deltaX+=t,this.deltaY+=e}requestPointerLock(){if(!this.locked)try{const t=this.element.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>this.onLockError?.())}catch{this.onLockError?.()}}exitPointerLock(){document.pointerLockElement===this.element&&document.exitPointerLock()}consumeMouseDelta(){const t={x:this.deltaX,y:this.deltaY};return this.deltaX=0,this.deltaY=0,t}peekMouseDelta(){return{x:this.deltaX,y:this.deltaY}}isDown(t){return this.keys.has(t)}isMouseDown(t){return this.buttons.has(t)}wasPressed(t){return this.pressed.has(t)}getMoveAxes(){let t=0,e=0;return this.isDown("KeyW")&&(t+=1),this.isDown("KeyS")&&(t-=1),this.isDown("KeyD")&&(e+=1),this.isDown("KeyA")&&(e-=1),{forward:t,strafe:e}}getLeanAxis(){return(this.isDown("KeyE")?1:0)-(this.isDown("KeyQ")?1:0)}get sprintHeld(){return this.isDown("ShiftLeft")||this.isDown("ShiftRight")}endFrame(){this.pressed.clear()}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mousedown",this.handleMouseDown),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("pointerlockchange",this.handlePointerLockChange),document.removeEventListener("pointerlockerror",this.handlePointerLockError),this.element.removeEventListener("contextmenu",this.handleContextMenu),this.element.removeEventListener("mouseleave",this.handleMouseLeave))}handleKeyDown=t=>{t.code!=="Escape"&&(this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code),this.locked&&(Kx.has(t.code)||t.code.startsWith("Arrow"))&&t.preventDefault())};handleKeyUp=t=>{this.keys.delete(t.code)};handleBlur=()=>{this.keys.clear(),this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0};handleMouseLeave=()=>{this.pointerNx=0,this.pointerNy=0};handleMouseMove=t=>{if(!this.locked){if(!this.unlockedInput||t.target!==this.element)return;const i=this.element.getBoundingClientRect();i.width>0&&i.height>0&&(this.pointerNx=Math.max(-1,Math.min(1,(t.clientX-i.left)/i.width*2-1)),this.pointerNy=Math.max(-1,Math.min(1,(t.clientY-i.top)/i.height*2-1)))}const e=Math.max(-320,Math.min(320,t.movementX||0)),n=Math.max(-320,Math.min(320,t.movementY||0));this.deltaX+=e,this.deltaY+=n};handleMouseDown=t=>{!this.locked&&(!this.unlockedInput||t.target!==this.element)||(this.buttons.add(t.button),this.pressed.add(`Mouse${t.button}`),t.button===2&&t.preventDefault())};handleMouseUp=t=>{this.buttons.delete(t.button)};handlePointerLockChange=()=>{const t=document.pointerLockElement===this.element;t!==this.locked&&(this.locked=t,t||(this.keys.clear(),this.buttons.clear(),this.deltaX=0,this.deltaY=0,this.pointerNx=0,this.pointerNy=0),this.onLockChange?.(t))};handlePointerLockError=()=>{this.onLockError?.()};handleContextMenu=t=>{t.preventDefault()}}class $x{position=new T(0,0,8.7);velocity=new T;colliders=[];radius=.28;height=1.72;walkSpeed=2.65;sprintSpeed=4.65;bobPhase=0;justStepped=!1;sprinting=!1;isMoving=!1;groundSpeed=0;stepCounter=0;addCollider(t){this.colliders.push(t.clone())}addBox(t,e,n,i,s,o){this.colliders.push(new Ye(new T(Math.min(t,e),Math.min(n,i),Math.min(s,o)),new T(Math.max(t,e),Math.max(n,i),Math.max(s,o))))}setSpawn(t,e){this.position.set(t,0,e),this.velocity.set(0,0,0),this.bobPhase=0,this.stepCounter=0,this.groundSpeed=0,this.sprinting=!1,this.isMoving=!1}canOccupy(t,e,n=this.radius){const s=this.height;for(const o of this.colliders){if(o.max.y<=.12||o.min.y>=s)continue;const a=Math.max(o.min.x,Math.min(t,o.max.x)),c=Math.max(o.min.z,Math.min(e,o.max.z)),l=t-a,h=e-c;if(l*l+h*h<n*n)return!1}return!0}raycastDistance(t,e,n){let i=n;for(const s of this.colliders){const o=this.rayBox(t,e,s,i);o!==null&&o<i&&(i=o)}return i}rayBox(t,e,n,i){let s=0,o=i;const a=["x","y","z"];for(const c of a){const l=t[c],h=e[c],d=n.min[c],u=n.max[c];if(Math.abs(h)<1e-8){if(l<d||l>u)return null;continue}let f=(d-l)/h,m=(u-l)/h;if(f>m){const x=f;f=m,m=x}if(s=Math.max(s,f),o=Math.min(o,m),s>o)return null}return s>=0?s:null}update(t,e){const n=Math.min(t,.05);this.justStepped=!1;const i=Math.sin(e.yaw),s=Math.cos(e.yaw);let o=-i*e.forward+s*e.strafe,a=-s*e.forward-i*e.strafe;const c=Math.hypot(o,a);c>1&&(o/=c,a/=c);const l=c>.01;this.sprinting=e.sprint&&e.forward>.1&&e.speedScale>.72&&l;const h=(this.sprinting?this.sprintSpeed:this.walkSpeed)*e.speedScale,d=o*h,u=a*h,f=l?this.sprinting?10.5:14:12.5,m=1-Math.exp(-f*n);this.velocity.x+=(d-this.velocity.x)*m,this.velocity.z+=(u-this.velocity.z)*m;const x=this.position.x+this.velocity.x*n;this.canOccupy(x,this.position.z)?this.position.x=x:this.velocity.x=0;const g=this.position.z+this.velocity.z*n;if(this.canOccupy(this.position.x,g)?this.position.z=g:this.velocity.z=0,this.position.y=0,this.groundSpeed=Math.hypot(this.velocity.x,this.velocity.z),this.isMoving=this.groundSpeed>.18,this.isMoving){const p=this.sprinting?1.08:.78,_=this.groundSpeed/p*Math.PI*n;this.bobPhase+=_;const y=Math.floor(this.bobPhase/Math.PI);y!==this.stepCounter&&(this.stepCounter=y,this.justStepped=!0)}else{const p=Math.round(this.bobPhase/Math.PI)*Math.PI;this.bobPhase+=(p-this.bobPhase)*(1-Math.exp(-8*n)),this.stepCounter=Math.round(this.bobPhase/Math.PI)}}}class _e{value;target;velocity=0;stiffness;damping;mass;constructor(t=0,e=120,n=18,i=1){this.value=t,this.target=t,this.stiffness=e,this.damping=n,this.mass=i}step(t,e){if(e!==void 0&&(this.target=e),t<=0)return this.value;const n=Math.min(t,.05),i=Math.max(1,Math.ceil(n/(1/140))),s=n/i,o=1/this.mass;for(let a=0;a<i;a++){const c=(this.target-this.value)*this.stiffness,l=-this.velocity*this.damping,h=(c+l)*o;this.velocity+=h*s,this.value+=this.velocity*s}return this.value}impulse(t){this.velocity+=t}snap(t){this.value=t,this.target=t,this.velocity=0}configure(t,e,n=this.mass){this.stiffness=t,this.damping=e,this.mass=n}}class Qx{camera;targetYaw=0;targetPitch=0;yawSpring=new _e(0,150,20,1);pitchSpring=new _e(0,150,20,1);bodyYawSpring=new _e(0,46,12,1);recoilPitch=new _e(0,105,13,1);recoilYaw=new _e(0,88,11.5,1);recoilRoll=new _e(0,96,12,1);leanSpring=new _e(0,78,12.5,1);adsSpring=new _e(0,78,13.5,1);sprintSpring=new _e(0,44,13,1);bobBlend=new _e(0,48,13,1);fovSpring=new _e(96,70,14,1);swayX=new _e(0,84,15,1);swayY=new _e(0,84,15,1);inertiaRoll=new _e(0,58,10.5,1);inertiaPitch=new _e(0,52,11,1);chestOffset=new T(.1,1.385,-.055);tmpPosition=new T;baseFov=96;adsFov=67;deadzoneRad=Ot.degToRad(4.5);sensitivity=.00205;bobScale=1;springStiffness=150;bodyYaw=0;adsBlend=0;sprintBlend=0;lean=0;bobBlendValue=0;viewYaw=0;viewPitch=0;lookSensitivityNow=1;lookSpeed=0;recoilMotion=0;motionDirX=0;motionDirY=0;cameraHeight=1.385;leanOffsetApplied=0;pendingLookX=0;pendingLookY=0;elapsed=0;breathPitch=0;breathYaw=0;breathRoll=0;shakeX=0;shakeY=0;shakeRoll=0;trauma=0;constructor(t){this.camera=t,this.camera.rotation.order="YXZ",this.camera.fov=this.baseFov,this.camera.near=.025,this.camera.far=70,this.camera.updateProjectionMatrix(),this.fovSpring.snap(this.baseFov)}reset(t=0,e=0){this.targetYaw=t,this.targetPitch=e,this.yawSpring.snap(t),this.pitchSpring.snap(e),this.bodyYawSpring.snap(t),this.bodyYaw=t,this.viewYaw=t,this.viewPitch=e,this.recoilPitch.snap(0),this.recoilYaw.snap(0),this.recoilRoll.snap(0),this.leanSpring.snap(0),this.adsSpring.snap(0),this.sprintSpring.snap(0),this.bobBlend.snap(0),this.swayX.snap(0),this.swayY.snap(0),this.inertiaRoll.snap(0),this.inertiaPitch.snap(0),this.breathPitch=0,this.breathYaw=0,this.breathRoll=0,this.shakeX=0,this.shakeY=0,this.shakeRoll=0,this.trauma=0,this.pendingLookX=0,this.pendingLookY=0,this.lookSpeed=0,this.recoilMotion=0,this.adsBlend=0,this.sprintBlend=0,this.lean=0,this.fovSpring.target=this.baseFov}applyLook(t,e){if(t===0&&e===0)return;const n=1-.32*this.adsBlend;this.lookSensitivityNow=n;const i=this.sensitivity*n;this.targetYaw-=t*i,this.targetPitch-=e*i,this.targetPitch=Ot.clamp(this.targetPitch,-1.12,1.04),this.pendingLookX+=t,this.pendingLookY+=e,this.targetYaw>Math.PI*4&&(this.targetYaw-=Math.PI*2),this.targetYaw<-Math.PI*4&&(this.targetYaw+=Math.PI*2)}addRecoil(t,e,n){this.recoilPitch.impulse(t),this.recoilYaw.impulse(e),this.recoilRoll.impulse(n),this.recoilMotion=Math.min(1.4,this.recoilMotion+Math.abs(t)*.095),this.swayY.impulse(t*.055),this.addTrauma(Math.min(.6,Math.abs(t)*.082))}addPositionJolt(t,e){this.swayX.impulse(t),this.swayY.impulse(e),this.addTrauma(Math.min(.2,(Math.abs(t)+Math.abs(e))*.9))}addTrauma(t){this.trauma=Ot.clamp(this.trauma+t,0,1)}setSpringStiffness(t){this.springStiffness=Ot.clamp(t,35,360);const e=2*Math.sqrt(this.springStiffness)*.86;this.yawSpring.configure(this.springStiffness,e,1),this.pitchSpring.configure(this.springStiffness,e,1)}setDeadzoneDegrees(t){this.deadzoneRad=Ot.degToRad(Ot.clamp(t,0,14))}setBobScale(t){this.bobScale=Ot.clamp(t,0,2.5)}setBaseFov(t){this.baseFov=Ot.clamp(t,72,118)}update(t,e,n){const i=Math.min(Math.max(t,1e-4),.05);this.elapsed+=i,this.adsSpring.step(i,n.ads),this.adsBlend=Ot.clamp(this.adsSpring.value,0,1.05),this.sprintSpring.step(i,n.sprinting?1:0),this.sprintBlend=Ot.clamp(this.sprintSpring.value,0,1.1);const s=this.targetYaw-this.bodyYaw,o=Ot.clamp(s,-this.deadzoneRad,this.deadzoneRad),a=this.targetYaw-o;this.bodyYawSpring.step(i,a),this.bodyYaw=this.bodyYawSpring.value,this.yawSpring.step(i,this.targetYaw),this.pitchSpring.step(i,this.targetPitch),this.viewYaw=this.yawSpring.value,this.viewPitch=this.pitchSpring.value,this.recoilPitch.step(i,0),this.recoilYaw.step(i,0),this.recoilRoll.step(i,0);const c=this.pendingLookX,l=this.pendingLookY;this.pendingLookX=0,this.pendingLookY=0;const h=Math.hypot(c,l)/i,d=1-Math.exp(-14*i);if(this.lookSpeed+=(h-this.lookSpeed)*d,h>1){const P=1/Math.hypot(c,l),b=-c*P,O=l*P;this.motionDirX+=(b-this.motionDirX)*d,this.motionDirY+=(O-this.motionDirY)*d}this.recoilMotion=Math.max(0,this.recoilMotion-i*2.4);const f=(1-.55*Ot.clamp(this.adsBlend,0,1))*(1-.35*Math.min(1,Math.max(0,this.sprintBlend))),m=this.elapsed;this.breathPitch=(Math.sin(m*1.15)*.0026+Math.sin(m*2.3+.7)*9e-4)*f,this.breathYaw=(Math.sin(m*.63+1.1)*.0019+Math.sin(m*1.71)*7e-4)*f,this.breathRoll=Math.sin(m*.47+.3)*.0024*f,this.trauma=Math.max(0,this.trauma-i*(.9+this.trauma*1.4));const x=this.trauma*this.trauma,g=m*29;this.shakeX=(Math.sin(g*1+.3)+Math.sin(g*1.73+2.1)*.6+Math.sin(g*2.61+4.2)*.35)*x*.026,this.shakeY=(Math.sin(g*1.19+1.4)+Math.sin(g*2.11+.2)*.6+Math.sin(g*2.83+3.3)*.35)*x*.022,this.shakeRoll=(Math.sin(g*.87+2.7)+Math.sin(g*1.61+.9)*.5)*x*.034;const p=Ot.clamp(-c*.0011,-.026,.026),_=Ot.clamp(l*9e-4,-.02,.02);this.swayX.step(i,p),this.swayY.step(i,_);const y=Ot.clamp(n.lean,-1,1);this.leanSpring.step(i,y),this.lean=Ot.clamp(this.leanSpring.value,-1.15,1.15);let E=this.lean*.34;if(Math.abs(E)>.001){const P=Math.sin(this.bodyYaw),b=Math.cos(this.bodyYaw),O=e.position.x+b*E,Q=e.position.z-P*E;if(!e.canOccupy(O,Q,.13)){const nt=Math.sign(E),K=E*.45,Pt=e.position.x+b*K,ct=e.position.z-P*K;E=e.canOccupy(Pt,ct,.13)?K:nt*.04}}this.leanOffsetApplied=E;const A=Ot.clamp(e.groundSpeed/e.walkSpeed,0,1.5);this.bobBlend.step(i,A>.04?Math.min(A,1.25):0),this.bobBlendValue=this.bobBlend.value;const R=1-.62*Ot.clamp(this.adsBlend,0,1),L=1-.3*Math.min(1,Math.abs(this.lean)),M=this.bobBlendValue*this.bobScale*R*L,S=1+.36*this.sprintBlend,C=e.bobPhase,D=Math.sin(C*2)*.021*M*S,k=Math.sin(C)*.0145*M*S,H=Math.sin(C*2+.85)*.0055*M,V=Math.sin(C+.6)*.004*M,G=Math.sin(this.elapsed*1.35)*.0034,j=Math.sin(this.elapsed*.72+.8)*.0022,z=-.042*this.sprintBlend,N=.022*Ot.clamp(this.adsBlend,0,1),Y=D+H+G+z,J=k+V+j,lt=Math.sin(C)*.0085*M*S+Math.sin(this.elapsed*.6)*.0018,yt=(Math.sin(C*2+.35)*.0042+Math.sin(this.elapsed*1.05)*.0012)*M,mt=Math.sin(C)*.0048*M*S,ht=e.velocity.x*Math.cos(this.viewYaw)-e.velocity.z*Math.sin(this.viewYaw),W=Ot.clamp(ht/e.walkSpeed,-1.2,1.2)*.012,$=Math.sin(this.bodyYaw),ft=Math.cos(this.bodyYaw),wt=this.chestOffset.x+E,ut=this.chestOffset.z,kt=e.position.x+ft*wt+$*ut,Wt=e.position.z-$*wt+ft*ut,I=Math.sin(this.viewYaw),Tt=Math.cos(this.viewYaw),Ct=-I,vt=J+this.swayX.value+this.shakeY*.42+this.breathYaw*1.1,ne=this.chestOffset.y-Math.abs(this.lean)*.052+N+Y+this.swayY.value+this.shakeX*.36+this.breathPitch*.9;this.tmpPosition.set(kt+Tt*vt,Math.max(.55,ne),Wt+Ct*vt),this.cameraHeight=this.tmpPosition.y,this.camera.position.copy(this.tmpPosition);const bt=this.viewPitch+this.recoilPitch.value+yt+this.breathPitch+this.shakeX,Xt=this.viewYaw+this.recoilYaw.value+mt+this.breathYaw+this.shakeY,we=-this.lean*.215+this.recoilRoll.value+lt+W+this.breathRoll+this.shakeRoll;this.camera.rotation.set(bt,Xt,we);const Me=this.baseFov+(this.adsFov-this.baseFov)*Ot.clamp(this.adsBlend,0,1);this.fovSpring.step(i,Me),Math.abs(this.camera.fov-this.fovSpring.value)>.002&&(this.camera.fov=this.fovSpring.value,this.camera.updateProjectionMatrix()),this.camera.updateMatrixWorld()}getWeaponLag(){const t=Ot.clamp(this.targetYaw-this.bodyYaw,-this.deadzoneRad,this.deadzoneRad),e=this.targetYaw-this.viewYaw,n=this.targetPitch-this.viewPitch;return{yaw:Ot.clamp(t*.62+e*.95,-.17,.17),pitch:Ot.clamp(n*.95,-.12,.12),roll:Ot.clamp((this.targetYaw-this.bodyYaw)*.035+this.swayX.value*.5,-.09,.09)}}getAimRay(t,e){t.copy(this.camera.position),this.camera.getWorldDirection(e)}getAimYaw(){return this.viewYaw}getMotionBlur(){const t=Ot.clamp(this.lookSpeed/2600,0,1),e=Ot.clamp(t+this.recoilMotion*.75,0,1.35);return{x:this.motionDirX,y:this.motionDirY,amount:e}}getForwardHorizontal(t){return t.set(-Math.sin(this.viewYaw),0,-Math.cos(this.viewYaw)),t}getRightHorizontal(t){return t.set(Math.cos(this.viewYaw),0,-Math.sin(this.viewYaw)),t}getTargetYaw(){return this.targetYaw}getTargetPitch(){return this.targetPitch}getDeadzoneDegrees(){return Ot.radToDeg(this.deadzoneRad)}}const Jx={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class mr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const t_=new Mo(-1,1,1,-1,0,1);class e_ extends Ae{constructor(){super(),this.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ve([0,2,0,0,2,0],2))}}const n_=new e_;class Dd{constructor(t){this._mesh=new tt(n_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,t_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ud extends mr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ud.clone(t.uniforms),this.material=new Je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Dd(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xh extends mr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class i_ extends mr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class s_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ti}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ud(Jx),this.copyPass.material.blending=$n,this.clock=new ep}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xh!==void 0&&(o instanceof xh?n=!0:o instanceof i_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class r_ extends mr{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const o_={fisheye:.55,chromatic:.5,vignette:.62,grain:.55,bloom:.48,motionBlur:.75,exposureBias:0,autoExposure:!0},lo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_s=16,a_=`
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
        vec2 uv = (cell + sub) / ${_s}.0;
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
`,l_=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tMeter;

  void main() {
    float sum = 0.0;
    float wsum = 0.0;
    for (int y = 0; y < ${_s}; y++) {
      for (int x = 0; x < ${_s}; x++) {
        vec4 m = texture2D(tMeter, (vec2(float(x), float(y)) + 0.5) / ${_s}.0);
        sum += m.r * m.g;
        wsum += m.g;
      }
    }
    gl_FragColor = vec4(sum / max(wsum, 0.0001), wsum, 0.0, 1.0);
  }
`,c_=`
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
`;class h_ extends mr{key=.04;minEv=-3;maxEv=3.5;speedUp=1.45;speedDown=4.6;meterTarget;reduceTarget;history;meterMat;reduceMat;adaptMat;quad;readBuffer=new Float32Array(4);index=0;frame=0;constructor(){super(),this.needsSwap=!1;const t={minFilter:Oe,magFilter:Oe,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.meterTarget=new an(_s,_s,{...t,type:ti}),this.reduceTarget=new an(1,1,{...t,type:ti});const e=new an(1,1,{...t,type:on}),n=new an(1,1,{...t,type:on});this.history=[e,n];for(const i of[this.meterTarget,this.reduceTarget,e,n])i.texture.colorSpace=En;this.meterMat=new Je({name:"BodycamMeterShader",uniforms:{tScene:{value:null}},vertexShader:lo,fragmentShader:a_,depthTest:!1,depthWrite:!1}),this.reduceMat=new Je({name:"BodycamReduceShader",uniforms:{tMeter:{value:null}},vertexShader:lo,fragmentShader:l_,depthTest:!1,depthWrite:!1}),this.adaptMat=new Je({name:"BodycamAdaptShader",uniforms:{tPrev:{value:null},tCurrent:{value:null},uDelta:{value:.016},uKey:{value:this.key},uMinEv:{value:this.minEv},uMaxEv:{value:this.maxEv},uSpeedUp:{value:this.speedUp},uSpeedDown:{value:this.speedDown},uSnap:{value:1}},vertexShader:lo,fragmentShader:c_,depthTest:!1,depthWrite:!1}),this.quad=new Dd(this.meterMat)}get texture(){return this.history[this.index].texture}reset(t,e=0){const n=t.getRenderTarget(),i=t.getClearColor(new Mt),s=t.getClearAlpha();t.setClearColor(new Mt(e,0,0),1);for(const o of this.history)t.setRenderTarget(o),t.clear(!0,!1,!1);t.setClearColor(i,s),t.setRenderTarget(n),this.frame=0}readEv(t){try{return t.readRenderTargetPixels(this.history[this.index],0,0,1,1,this.readBuffer),this.readBuffer[0]}catch{return Number.NaN}}render(t,e,n,i,s){const o=t.getRenderTarget(),a=t.autoClear;t.autoClear=!1,this.meterMat.uniforms.tScene.value=n.texture,this.quad.material=this.meterMat,t.setRenderTarget(this.meterTarget),this.quad.render(t),this.reduceMat.uniforms.tMeter.value=this.meterTarget.texture,this.quad.material=this.reduceMat,t.setRenderTarget(this.reduceTarget),this.quad.render(t);const c=this.history[this.index],l=this.history[1-this.index],h=this.adaptMat.uniforms;h.tPrev.value=c.texture,h.tCurrent.value=this.reduceTarget.texture,h.uDelta.value=Math.min(Math.max(i,0),.1),h.uKey.value=this.key,h.uMinEv.value=this.minEv,h.uMaxEv.value=this.maxEv,h.uSpeedUp.value=this.speedUp,h.uSpeedDown.value=this.speedDown,h.uSnap.value=this.frame<20?1:0,this.quad.material=this.adaptMat,t.setRenderTarget(l),this.quad.render(t),this.index=1-this.index,this.frame+=1,t.autoClear=a,t.setRenderTarget(o)}dispose(){this.meterTarget.dispose(),this.reduceTarget.dispose(),this.history[0].dispose(),this.history[1].dispose(),this.meterMat.dispose(),this.reduceMat.dispose(),this.adaptMat.dispose(),this.quad.dispose(),super.dispose()}}const d_={name:"BodycamShader",uniforms:{tDiffuse:{value:null},tExposure:{value:null},uResolution:{value:new at(1920,1080)},uAspect:{value:16/9},uTime:{value:0},uFisheye:{value:.55},uChromatic:{value:.5},uVignette:{value:.62},uGrain:{value:.55},uBloom:{value:.55},uMotionDir:{value:new at(0,0)},uMotionAmount:{value:0},uExposureBias:{value:0},uKick:{value:0},uAutoExposure:{value:1},uManualEv:{value:1.2}},vertexShader:lo,fragmentShader:`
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
      float k1 = 0.21 * uFisheye;
      float k2 = 0.065 * uFisheye;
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

      // --- Highlight halation (cheap ring bloom on blown pixels) ------------
      if (uBloom > 0.002) {
        vec3 halo = vec3(0.0);
        for (int i = 0; i < 6; i++) {
          float a = (float(i) + 0.5) * 1.04719755;
          vec2 off = vec2(cos(a) / uAspect, sin(a)) * 0.0115;
          vec3 s = sampleLens(vUv + off) * exposure;
          vec3 hi = max(s - vec3(1.0), vec3(0.0));
          halo += hi;
        }
        halo *= 0.1667 * uBloom * 2.9;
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
  `};class u_{composer;autoExpose;renderer;scene;camera;finalPass;params={...o_};quality="high";kick=0;evTimer=0;lastEv=0;constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n;const i=t.getDrawingBufferSize(new at),s=new an(Math.max(1,i.x),Math.max(1,i.y),{type:ti,minFilter:Oe,magFilter:Oe,depthBuffer:!0,stencilBuffer:!1,samples:2});this.composer=new s_(t,s);const o=new r_(e,n);this.autoExpose=new h_,this.finalPass=new Ud(d_),this.finalPass.uniforms.tExposure.value=this.autoExpose.texture,this.composer.addPass(o),this.composer.addPass(this.autoExpose),this.composer.addPass(this.finalPass)}setParams(t){Object.assign(this.params,t)}setQuality(t){if(this.quality===t)return;this.quality=t;const e=t==="high"?2:0;for(const n of[this.composer.renderTarget1,this.composer.renderTarget2])n.samples!==e&&(n.samples=e,n.dispose());this.renderer.toneMapping=t==="potato"?jh:Fn}get qualityMode(){return this.quality}setSize(t,e,n){const i=Math.max(1,Math.round(t)),s=Math.max(1,Math.round(e)),o=Math.max(.5,n);this.composer.setPixelRatio(o),this.composer.setSize(i,s),this.finalPass.uniforms.uResolution.value.set(Math.max(1,Math.round(i*o)),Math.max(1,Math.round(s*o))),this.finalPass.uniforms.uAspect.value=i/s}kickExposure(t=1.3){this.kick=Math.min(2.15,this.kick*.55+t)}render(t,e,n){const i=Math.min(Math.max(t,0),.1),s=this.params;if(this.quality==="potato"){const a=Math.min(3,Math.max(-3,s.exposureBias));this.renderer.toneMappingExposure=.9*Math.pow(2,a),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera);return}this.kick*=Math.exp(-i*6.2),this.kick<.002&&(this.kick=0),this.evTimer=Math.max(0,this.evTimer-i);const o=this.finalPass.uniforms;o.uTime.value=n,o.uFisheye.value=s.fisheye,o.uChromatic.value=s.chromatic,o.uVignette.value=s.vignette,o.uGrain.value=s.grain,o.uBloom.value=s.bloom,o.uMotionDir.value.set(e.x,e.y),o.uMotionAmount.value=Math.min(1.6,Math.max(0,e.amount)*s.motionBlur),o.uExposureBias.value=s.exposureBias,o.uKick.value=this.kick,o.uAutoExposure.value=s.autoExposure?1:0,this.composer.render(i)}readExposureEv(){if(this.evTimer>0)return this.lastEv;this.evTimer=.2;const t=this.autoExpose.readEv(this.renderer);return Number.isFinite(t)&&(this.lastEv=t),t}dispose(){this.finalPass.dispose(),this.autoExpose.dispose(),this.composer.dispose()}}class f_{ctx=null;master=null;dry=null;reverbIn=null;noiseWhite=null;noiseBrown=null;ambientStarted=!1;unlockPromise=null;volume=.82;muted=!1;get isReady(){return this.ctx!==null&&this.ctx.state==="running"}unlock(){return this.unlockPromise?this.ctx&&this.ctx.state==="suspended"?this.ctx.resume().then(()=>{}).catch(()=>{}):this.unlockPromise:(this.unlockPromise=this.initialize().catch(t=>{console.warn("[SoundSynth] Audio initialization failed",t),this.unlockPromise=null}),this.unlockPromise)}async initialize(){const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=new t({latencyHint:"interactive"});this.ctx=e,e.state==="suspended"&&await e.resume().catch(()=>{});const n=e.createGain();n.gain.value=this.muted?0:this.volume;const i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=5.5,i.attack.value=.002,i.release.value=.22,n.connect(i),i.connect(e.destination),this.master=n;const s=e.createGain();s.gain.value=1,s.connect(n),this.dry=s;const o=e.createGain();o.gain.value=1;const a=e.createConvolver();a.buffer=this.createIndoorImpulse(e,2.6);const c=e.createGain();c.gain.value=.62,o.connect(a),a.connect(c),c.connect(n),this.reverbIn=o,this.noiseWhite=this.createNoiseBuffer(e,2.5,!1),this.noiseBrown=this.createNoiseBuffer(e,4,!0),this.startAmbientBed()}createNoiseBuffer(t,e,n){const i=Math.floor(t.sampleRate*e),s=t.createBuffer(1,i,t.sampleRate),o=s.getChannelData(0);let a=0;for(let c=0;c<i;c++){const l=Math.random()*2-1;n?(a=(a+.02*l)/1.02,o[c]=a*3.5):o[c]=l}return s}createIndoorImpulse(t,e){const n=t.sampleRate,i=Math.floor(n*e),s=t.createBuffer(2,i,n),o=[.007,.013,.021,.034,.049,.071,.096,.128],a=[.8,.55,.66,.42,.36,.3,.22,.16];for(let c=0;c<2;c++){const l=s.getChannelData(c);let h=0;for(let d=0;d<i;d++){const u=d/n,f=Math.exp(-u*2.25)*(1-Math.exp(-u*280)),m=(Math.random()*2-1)*f*.34,x=.16+.45*Math.exp(-u*2.8);h+=(m-h)*x,l[d]=h}for(let d=0;d<o.length;d++){const u=Math.floor((o[d]+c*.0025)*n);if(u<i){const f=(d+c)%2===0?1:-1;l[u]+=f*a[d]*(c===0?.72:.64)}}}return s}startAmbientBed(){if(!this.ctx||!this.master||!this.noiseBrown||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.currentTime,n=t.createGain();n.gain.value=.055,n.connect(this.master);const i=t.createBufferSource();i.buffer=this.noiseBrown,i.loop=!0;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=150,s.Q.value=.6;const o=t.createGain();o.gain.value=.85,i.connect(s),s.connect(o),o.connect(n),i.start(e);for(const[a,c]of[[60,.09],[120,.035],[180,.012]]){const l=t.createOscillator();l.type="sine",l.frequency.value=a;const h=t.createGain();h.gain.value=c,l.connect(h),h.connect(n),l.start(e)}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.02)}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.02)}get now(){return this.ctx?this.ctx.currentTime:0}route(t,e,n){if(!(!this.ctx||!this.dry||!this.reverbIn)&&(t.connect(this.dry),e>.001)){const i=this.ctx.createGain();i.gain.value=e,t.connect(i),i.connect(this.reverbIn)}}tone(t,e,n,i,s,o,a,c=.002,l=.28){if(!this.ctx)return;const h=this.ctx,d=h.createOscillator();d.type=t,d.frequency.setValueAtTime(Math.max(1,e),o),n!==e&&d.frequency.exponentialRampToValueAtTime(Math.max(1,n),o+i*l);const u=h.createGain();u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),o+c),u.gain.exponentialRampToValueAtTime(1e-4,o+i),d.connect(u),this.route(u,a,o),d.start(o),d.stop(o+i+.03)}noiseBurst(t,e,n){if(!this.ctx)return;const i=this.ctx,s=i.createBufferSource();s.buffer=n.brown?this.noiseBrown:this.noiseWhite,s.loop=!0,n.playbackRate&&(s.playbackRate.value=n.playbackRate);const o=i.createBiquadFilter();o.type=n.type??"bandpass",o.frequency.setValueAtTime(n.freq??1200,t),n.freqEnd!==void 0&&o.frequency.exponentialRampToValueAtTime(Math.max(20,n.freqEnd),t+e*.7),o.Q.value=n.q??.8;const a=i.createGain(),c=n.attack??.002;a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,n.peak),t+c),a.gain.exponentialRampToValueAtTime(1e-4,t+e),s.connect(o),o.connect(a),this.route(a,n.wet,t);const l=Math.random()*1.4;s.start(t,l),s.stop(t+e+.03)}shot(){if(!this.ctx)return;const t=this.now+.001;this.noiseBurst(t,.045,{type:"highpass",freq:2800,q:.7,peak:1,wet:.35,attack:8e-4}),this.noiseBurst(t,.15,{type:"bandpass",freq:1650,freqEnd:520,q:.62,peak:.95,wet:.62,attack:.001}),this.tone("sine",185,46,.19,1.15,t,.36,.002,.42),this.tone("triangle",310,72,.085,.5,t,.3,.001,.5),this.noiseBurst(t+.012,.32,{type:"bandpass",freq:720,freqEnd:290,q:.7,peak:.36,wet:.9,attack:.02}),this.noiseBurst(t+.028,.035,{type:"bandpass",freq:3100,q:2.2,peak:.26,wet:.18,attack:.001}),this.tone("square",1400,720,.045,.12,t+.03,.15,.001,.5)}dryFire(){const t=this.now+.001;this.tone("square",1100,620,.018,.22,t,.12,.001,.4),this.noiseBurst(t,.025,{type:"highpass",freq:2600,q:.8,peak:.25,wet:.15,attack:.001})}flashlightClick(){const t=this.now+.001;this.tone("square",2100,1500,.015,.12,t,.08,.001,.5),this.noiseBurst(t,.018,{type:"highpass",freq:3800,q:1.2,peak:.15,wet:.08,attack:.001})}magRelease(){const t=this.now+.001;this.tone("square",1680,780,.035,.2,t,.15,.001,.45),this.noiseBurst(t,.04,{type:"bandpass",freq:2400,q:1.8,peak:.3,wet:.18,attack:.001}),this.noiseBurst(t+.02,.11,{type:"bandpass",freq:1300,freqEnd:640,q:1.2,peak:.13,wet:.12,attack:.01})}magInsert(){const t=this.now+.001;this.tone("sine",160,72,.08,.55,t,.15,.002,.6),this.noiseBurst(t,.055,{type:"bandpass",freq:1750,q:1.4,peak:.48,wet:.2,attack:.001}),this.tone("square",2100,900,.025,.15,t+.006,.15,.001,.4),this.noiseBurst(t+.045,.035,{type:"bandpass",freq:2900,q:2,peak:.24,wet:.2,attack:.001})}slideRack(){const t=this.now+.001;this.noiseBurst(t,.13,{type:"bandpass",freq:2100,freqEnd:3400,q:1.1,peak:.3,wet:.18,attack:.02}),this.tone("sawtooth",480,690,.12,.07,t,.1,.02,.7),this.noiseBurst(t+.135,.04,{type:"bandpass",freq:2600,q:1.5,peak:.46,wet:.25,attack:.001}),this.tone("square",1200,520,.04,.18,t+.135,.2,.001,.4)}slideForward(){const t=this.now+.001;this.noiseBurst(t,.035,{type:"bandpass",freq:3300,q:1.4,peak:.32,wet:.2,attack:.001}),this.tone("square",1500,580,.045,.24,t,.22,.001,.4),this.tone("sine",240,110,.06,.28,t,.2,.001,.5),this.noiseBurst(t+.012,.08,{type:"bandpass",freq:1900,freqEnd:900,q:1.2,peak:.14,wet:.35,attack:.008})}targetPing(t,e,n=1){if(!this.ctx)return;const i=Math.min(.35,Math.max(0,t/343)),s=this.now+i+.001,o=n,a=e==="gong"?392:e==="torso"?610:830,c=e==="gong"?1.25:e==="torso"?.72:.42,l=e==="gong"?[1,2.31,3.86,5.62,7.48]:e==="torso"?[1,2.56,4.21,6.4,8.1]:[1,2.78,4.95,7.3],h=e==="gong"?[.5,.34,.24,.15,.09]:e==="torso"?[.42,.3,.18,.1,.06]:[.4,.24,.14,.08],d=e==="gong"?.55:.4,u=1/(1+t*.055);for(let f=0;f<l.length;f++){const m=a*l[f]*o*(1+(f%2===0?.004:-.003)),x=c/(1+f*.36);this.tone(f===0?"triangle":"sine",m,m*.997,x,h[f]*u,s+f*.002,d,.0015,.9)}this.noiseBurst(s,.022,{type:"bandpass",freq:4200*o,q:2.4,peak:.62*u,wet:.25,attack:5e-4}),this.noiseBurst(s+.004,.09,{type:"bandpass",freq:2600*o,freqEnd:1500*o,q:2.8,peak:.2*u,wet:.35,attack:.004}),this.tone("sine",120,62,.08,.22*u,s,.18,.002,.5)}resetClunk(){const t=this.now+.001;this.tone("sine",130,58,.12,.55,t,.16,.002,.5),this.noiseBurst(t,.05,{type:"bandpass",freq:900,q:1.1,peak:.32,wet:.2,attack:.001})}resetBeep(){const t=this.now+.06;this.tone("square",880,880,.07,.08,t,.25,.003,.9),this.tone("square",1320,1320,.11,.08,t+.09,.35,.003,.9)}resetMechanism(){const t=this.now+.08;this.noiseBurst(t,.9,{type:"bandpass",freq:360,freqEnd:520,q:.8,peak:.22,wet:.3,attack:.08}),this.tone("sawtooth",62,94,.8,.12,t,.2,.08,.9);for(let e=0;e<7;e++){const n=t+.05+e*.105+Math.random()*.03;this.noiseBurst(n,.05,{type:"bandpass",freq:2600+Math.random()*1300,q:3,peak:.12,wet:.35,attack:.002}),this.tone("sine",1700+Math.random()*1400,1500,.1,.045,n,.35,.002,.9)}}footstep(t,e){if(!this.ctx)return;const n=this.now+.001+Math.random()*.01,i=(e?.34:.22)*(.85+Math.random()*.3),s=t==="rubber"?95:t==="plywood"?130:108;this.tone("sine",s,48,.085,i*1.05,n,.22,.002,.5);const o=t==="concrete"?720:t==="plywood"?410:300;this.noiseBurst(n,.085,{type:"bandpass",freq:o*(.85+Math.random()*.3),freqEnd:o*.55,q:t==="plywood"?2.1:1.1,peak:i*.72,wet:.22,attack:.002}),t==="concrete"&&this.noiseBurst(n+.012,.07,{type:"highpass",freq:2300,q:.7,peak:i*.2,wet:.15,attack:.004}),t==="plywood"&&this.tone("triangle",210,150,.1,i*.35,n,.25,.003,.8)}impact(t,e){if(!this.ctx)return;const n=this.now+Math.min(.2,e/343),i=1/(1+e*.06);t==="plywood"?(this.noiseBurst(n,.06,{type:"bandpass",freq:780,q:2.2,peak:.34*i,wet:.25,attack:.001}),this.tone("triangle",190,120,.07,.16*i,n,.25,.001,.7)):t==="rubber"?this.noiseBurst(n,.045,{type:"lowpass",freq:620,q:.8,peak:.3*i,wet:.12,attack:.001}):(this.noiseBurst(n,.05,{type:"bandpass",freq:1700,freqEnd:600,q:.9,peak:.34*i,wet:.3,attack:.001}),this.noiseBurst(n,.025,{type:"highpass",freq:3500,q:.8,peak:.15*i,wet:.2,attack:.001}))}shellTinkle(t=.12,e=1){if(!this.ctx)return;const n=this.now+.001,i=(3200+Math.random()*1900)*e;this.tone("sine",i,i*.94,.09,t,n,.25,.001,.9),this.tone("sine",i*2.41,i*2.3,.045,t*.45,n,.2,.001,.9)}uiClick(){if(!this.ctx)return;const t=this.now+.001;this.tone("sine",760,520,.05,.1,t,.12,.002,.5),this.noiseBurst(t,.025,{type:"highpass",freq:2400,q:.8,peak:.08,wet:.08,attack:.001})}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.unlockPromise=null,this.ambientStarted=!1)}}function oa(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new Ae;let l=0;for(let h=0;h<r.length;++h){const d=r[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<r.length;++u){const f=r[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=r[u].attributes.position.count}c.setIndex(d)}for(const h in s){const d=_h(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);const m=_h(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function _h(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new pe(o,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){const x=h.getComponent(u,m);a.setComponent(u+d,m,x)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function vh(r,t){if(t===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===al||t===sd){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===al)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class Nd extends Is{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new __(e)}),this.register(function(e){return new v_(e)}),this.register(function(e){return new R_(e)}),this.register(function(e){return new C_(e)}),this.register(function(e){return new P_(e)}),this.register(function(e){return new y_(e)}),this.register(function(e){return new S_(e)}),this.register(function(e){return new b_(e)}),this.register(function(e){return new w_(e)}),this.register(function(e){return new x_(e)}),this.register(function(e){return new E_(e)}),this.register(function(e){return new M_(e)}),this.register(function(e){return new A_(e)}),this.register(function(e){return new T_(e)}),this.register(function(e){return new m_(e)}),this.register(function(e){return new L_(e)}),this.register(function(e){return new I_(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=nr.extractUrlBase(t);o=nr.resolveURL(l,this.path)}else o=nr.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new Td(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Fd){try{o[Qt.KHR_BINARY_GLTF]=new D_(t)}catch(d){i&&i(d);return}s=JSON.parse(o[Qt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new q_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case Qt.KHR_MATERIALS_UNLIT:o[d]=new g_;break;case Qt.KHR_DRACO_MESH_COMPRESSION:o[d]=new U_(s,this.dracoLoader);break;case Qt.KHR_TEXTURE_TRANSFORM:o[d]=new N_;break;case Qt.KHR_MESH_QUANTIZATION:o[d]=new F_;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function p_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class m_{constructor(t){this.parser=t,this.name=Qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new Mt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ze);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Qf(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new mi(h),l.distance=d;break;case"spot":l=new Ad(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Dn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class g_{constructor(){this.name=Qt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qe}extendParams(t,e,n){const i=[];t.color=new Mt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ze),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,be))}return Promise.all(i)}}class x_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class __{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new at(a,a)}return Promise.all(s)}}class v_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class M_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class y_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Mt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ze)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,be)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class S_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class b_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Mt().setRGB(a[0],a[1],a[2],Ze),Promise.all(s)}}class w_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class E_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Mt().setRGB(a[0],a[1],a[2],Ze),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,be)),Promise.all(s)}}class T_{constructor(t){this.parser=t,this.name=Qt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class A_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class R_{constructor(t){this.parser=t,this.name=Qt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class C_{constructor(t){this.parser=t,this.name=Qt.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}}class P_{constructor(t){this.parser=t,this.name=Qt.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}}class L_{constructor(t){this.name=Qt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class I_{constructor(t){this.name=Qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==pn.TRIANGLES&&l.mode!==pn.TRIANGLE_STRIP&&l.mode!==pn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const m of d){const x=new Gt,g=new T,p=new Se,_=new T(1,1,1),y=new Md(m.geometry,m.material,u);for(let v=0;v<u;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(g,p,_));for(const v in c)if(v==="_COLOR_0"){const E=c[v];y.instanceColor=new cl(E.array,E.itemSize,E.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);ae.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Fd="glTF",Ys=12,Mh={JSON:1313821514,BIN:5130562};class D_{constructor(t){this.name=Qt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Ys),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Fd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ys,s=new DataView(t,Ys);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===Mh.JSON){const l=new Uint8Array(t,Ys+o,a);this.content=n.decode(l)}else if(c===Mh.BIN){const l=Ys+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class U_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const d=ml[h]||h.toLowerCase();a[d]=o[h]}for(const h in t.attributes){const d=ml[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[t.attributes[h]],f=vs[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}d(f)},a,l,Ze,u)})})}}class N_{constructor(){this.name=Qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class F_{constructor(){this.name=Qt.KHR_MESH_QUANTIZATION}}class Bd extends pr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,d=(n-e)/h,u=d*d,f=u*d,m=t*l,x=m-l,g=-2*f+3*u,p=f-u,_=1-g,y=p-u+d;for(let v=0;v!==a;v++){const E=o[x+v+a],A=o[x+v+c]*h,R=o[m+v+a],L=o[m+v]*h;s[v]=_*E+y*A+g*R+p*L}return s}}const B_=new Se;class k_ extends Bd{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return B_.fromArray(s).normalize().toArray(s),s}}const pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yh={9728:Ke,9729:Oe,9984:Zh,9985:no,9986:Qs,9987:Kn},Sh={33071:ui,33648:ho,10497:vn},aa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ml={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O_={CUBICSPLINE:void 0,LINEAR:lr,STEP:ar},la={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function z_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),r.DefaultMaterial}function Ei(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Dn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function H_(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const d=t[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){const d=t[l];if(n){const u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):r.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(u)}if(s){const u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function V_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G_(r){let t;const e=r.extensions&&r.extensions[Qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ca(e.attributes):t=r.indices+":"+ca(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+ca(r.targets[n]);return t}function ca(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function gl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function W_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const X_=new Gt;class q_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new p_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Yf(this.options.manager):this.textureLoader=new Jf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Td(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ei(s,a,i),Dn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Qt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(nr.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=aa[i.type],a=vs[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new pe(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=aa[i.type],l=vs[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(f&&f!==d){const p=Math.floor(u/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=e.cache.get(_);y||(x=new l(a,p*f,i.count*f/h),y=new gd(x,f/h),e.cache.add(_,y)),g=new dr(y,c,u%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,u,i.count*c),g=new pe(x,c,m);if(i.sparse!==void 0){const p=aa.SCALAR,_=vs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,E=new _(o[1],y,i.sparse.count*p),A=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new pe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,L=E.length;R<L;R++){const M=E[R];if(g.setX(M,A[R*c]),c>=2&&g.setY(M,A[R*c+1]),c>=3&&g.setZ(M,A[R*c+2]),c>=4&&g.setW(M,A[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(s.samplers||{})[o.sampler]||{};return h.magFilter=yh[u.magFilter]||Oe,h.minFilter=yh[u.minFilter]||Kn,h.wrapS=Sh[u.wrapS]||vn,h.wrapT=Sh[u.wrapT]||vn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ke&&h.minFilter!==Oe,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const o=i.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let m=u;e.isImageBitmapLoader===!0&&(m=function(x){const g=new De(x);g.needsUpdate=!0,u(g)}),e.load(nr.resolveURL(d,s.path),m,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Dn(d,o),d.userData.mimeType=o.mimeType||W_(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Qt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Qt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[Qt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new kl,_n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new yd,_n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Nt}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},c=s.extensions||{},l=[];if(c[Qt.KHR_MATERIALS_UNLIT]){const d=i[Qt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,s,e))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new Mt(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Ze),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",d.baseColorTexture,be)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Ie);const h=s.alphaMode||la.OPAQUE;if(h===la.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===la.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Qe&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new at(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Qe&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Qe){const d=s.emissiveFactor;a.emissive=new Mt().setRGB(d[0],d[1],d[2],Ze)}return s.emissiveTexture!==void 0&&o!==Qe&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,be)),Promise.all(l).then(function(){const d=new o(a);return s.name&&(d.name=s.name),Dn(d,s),e.associations.set(d,{materials:t}),s.extensions&&Ei(i,d,s),d})}createUniqueName(t){const e=de.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return bh(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],h=G_(l),d=i[h];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[Qt.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=bh(new Ae,l,e),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?z_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,m=h.length;f<m;f++){const x=h[f],g=o[f];let p;const _=l[f];if(g.mode===pn.TRIANGLES||g.mode===pn.TRIANGLE_STRIP||g.mode===pn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new _d(x,_):new tt(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===pn.TRIANGLE_STRIP?p.geometry=vh(p.geometry,sd):g.mode===pn.TRIANGLE_FAN&&(p.geometry=vh(p.geometry,al));else if(g.mode===pn.LINES)p=new Cf(x,_);else if(g.mode===pn.LINE_STRIP)p=new Bl(x,_);else if(g.mode===pn.LINE_LOOP)p=new Pf(x,_);else if(g.mode===pn.POINTS)p=new dl(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&V_(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Dn(p,s),g.extensions&&Ei(i,p,g),e.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return s.extensions&&Ei(i,d[0],s),d[0];const u=new jt;s.extensions&&Ei(i,u,s),e.associations.set(u,{meshes:t});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new qe(Ot.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Mo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Dn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const d=o[l];if(d){a.push(d);const u=new Gt;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Nl(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],m=d[2],x=d[3],g=d[4],p=[];for(let y=0,v=u.length;y<v;y++){const E=u[y],A=f[y],R=m[y],L=x[y],M=g[y];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const S=n._createAnimationTracks(E,A,R,L,M);if(S)for(let C=0;C<S.length;C++)p.push(S[C])}const _=new zf(s,void 0,p);return Dn(_,i),_})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,X_)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Ul:l.length>1?h=new jt:l.length===1?h=l[0]:h=new ae,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=o),Dn(h,s),s.extensions&&Ei(n,h,s),s.matrix!==void 0){const d=new Gt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new jt;n.name&&(s.name=i.createUniqueName(n.name)),Dn(s,n),n.extensions&&Ei(e,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++)s.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof _n||u instanceof De)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,c=[];li[s.path]===li.weights?t.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(li[s.path]){case li.weights:l=Ts;break;case li.rotation:l=As;break;case li.translation:case li.scale:l=Rs;break;default:n.itemSize===1?l=Ts:l=Rs;break}const h=i.interpolation!==void 0?O_[i.interpolation]:lr,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const m=new l(c[u]+"."+li[s.path],e.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=gl(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof As?k_:Bd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Y_(r,t,e){const n=t.attributes,i=new Ye;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),a.normalized){const h=gl(vs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new T,c=new T;for(let l=0,h=s.length;l<h;l++){const d=s[l];if(d.POSITION!==void 0){const u=e.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const x=gl(vs[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new On;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function bh(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=ml[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ee.workingColorSpace!==Ze&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ee.workingColorSpace}" not supported.`),Dn(r,t),Y_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?H_(r,t.targets,e):r})}class j_ extends md{constructor(){super();const t=new ke;t.deleteAttribute("uv");const e=new Nt({side:je}),n=new Nt,i=new mi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new tt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Md(t,n,6),a=new ae;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new tt(t,cs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new tt(t,cs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new tt(t,cs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const d=new tt(t,cs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new tt(t,cs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new tt(t,cs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function cs(r){return new Lf({color:0,emissive:16777215,emissiveIntensity:r})}const js=new T;function un(r,t,e,n,i,s){const o=2*Math.PI*i/4,a=Math.max(s-2*i,0),c=Math.PI/4;js.copy(t),js[n]=0,js.normalize();const l=.5*o/(o+a),h=1-js.angleTo(r)/c;return Math.sign(js[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Be extends ke{constructor(t=1,e=1,n=1,i=2,s=.1){const o=i*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new T,l=new T,h=new T(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new T,g=.5/o;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*s,d[p+1]=h.y*Math.sign(c.y)+l.y*s,d[p+2]=h.z*Math.sign(c.z)+l.z*s,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[_+0]=un(x,l,"z","y",s,n),f[_+1]=1-un(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),f[_+0]=1-un(x,l,"z","y",s,n),f[_+1]=1-un(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),f[_+0]=1-un(x,l,"x","z",s,t),f[_+1]=un(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),f[_+0]=1-un(x,l,"x","z",s,t),f[_+1]=1-un(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),f[_+0]=1-un(x,l,"x","y",s,t),f[_+1]=1-un(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),f[_+0]=un(x,l,"x","y",s,t),f[_+1]=1-un(x,l,"y","x",s,e);break}}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.segments,t.radius)}}const K_=Math.PI;function Z_(r){return(Array.isArray(r.material)?r.material[0]:r.material)?.name??""}function wh(r,t,e,n,i=Math.min(t[0],t[1],t[2])*.22,s=2){const o=Math.max(2e-4,Math.min(i,Math.min(t[0],t[1],t[2])*.48)),a=new tt(new Be(t[0],t[1],t[2],s,o),n);return a.position.set(e[0],e[1],e[2]),r.add(a),a}async function $_(r,t){const e=Math.min(8,r.capabilities.getMaxAnisotropy()),o=(await new Nd().loadAsync("./models/g17.glb",J=>{t&&J.total>0&&t(Math.min(1,J.loaded/J.total))})).scene;o.updateMatrixWorld(!0);const a={},c=[];if(o.traverse(J=>{if(!(J instanceof tt))return;const lt=Z_(J).toLowerCase(),yt=J.name.toLowerCase();if(lt.includes("slide"))a.slide=J;else if(lt.includes("frame"))a.frame=J;else if(lt.includes("lens"))a.lens=J;else if(lt.includes("olight"))a.light=J;else if(lt.includes("mag_fde")||yt.includes("mag_fde")){const mt=new T().setFromMatrixPosition(J.matrixWorld);(J.geometry.attributes.position?.count??0)>12e3&&mt.z>-1&&c.push(J)}}),!a.slide||!a.frame||!a.light||!a.lens)throw new Error("Could not locate G17 frame/slide/Olight parts inside models/g17.glb");const l=c[0];if(!l)throw new Error("Could not locate the inserted full magazine inside models/g17.glb");a.magazine=l;const h=a,d=new fl(r),u=new j_,f=d.fromScene(u,.04).texture;d.dispose();const m=new WeakSet,x=(J,lt)=>{const yt=Array.isArray(J.material)?J.material:[J.material];for(const mt of yt){if(m.has(mt)||(m.add(mt),!(mt instanceof Nt)))continue;const ht=mt;for(const W of["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"]){const $=ht[W];$&&($.anisotropy=e)}ht.envMap=f,lt==="frame"?(ht.envMapIntensity=.62,ht.roughness=1,ht.metalness=.92,ht.normalMap&&ht.normalScale.set(1.25,1.25)):lt==="slide"?(ht.envMapIntensity=1.05,ht.roughness=.94,ht.metalness=1,ht.normalMap&&ht.normalScale.set(1.15,1.15)):lt==="lens"?(ht.envMapIntensity=.9,ht.roughness=.2,ht.metalness=.55,ht.emissive=new Mt(10336214),ht.emissiveIntensity=.55,ht.color=new Mt(10991817)):(ht.envMapIntensity=.85,ht.roughness=.95,ht.metalness=.85),ht.needsUpdate=!0}};x(h.frame,"frame"),x(h.slide,"slide"),x(h.light,"light"),x(h.lens,"lens");const g=new Nt({name:"killhouse_dark_mag",color:2369322,roughness:.48,metalness:.62,envMap:f,envMapIntensity:.85}),p=(J,lt,yt)=>{const mt=new tt(J.geometry,yt??(Array.isArray(J.material)?J.material[0]:J.material));return mt.name=lt,J.matrixWorld.decompose(mt.position,mt.quaternion,mt.scale),mt.castShadow=!0,mt.receiveShadow=!0,mt},_={position:new T(0,-.06,-.045),quaternion:new Se().setFromEuler(new ln(0,K_,0)),scale:.1},y=new jt;y.name="g17_normalized_model",y.scale.setScalar(_.scale),y.quaternion.copy(_.quaternion),y.position.copy(_.position);const v=p(h.frame,"pistol_frame"),E=p(h.slide,"pistol_slide"),A=p(h.light,"pistol_olight"),R=p(h.lens,"pistol_olight_lens"),L=p(h.magazine,"pistol_magazine",g);y.add(v,E,A,R,L),y.updateMatrixWorld(!0);const M=new Nt({color:1052946,roughness:.4,metalness:.75,envMap:f,envMapIntensity:.7}),S=J=>(J.geometry.computeBoundingBox(),J.geometry.boundingBox.clone().applyMatrix4(J.matrix)),C=S(E),D=new jt;D.name="trigger_pivot",D.position.set(0,.825,-.165);const k=wh(D,[.06,.17,.05],[0,-.085,0],M,.016,3);k.rotation.x=-.12,wh(D,[.052,.065,.048],[0,-.045,.03],M,.012,2),y.add(D);const H=new ae;H.name="muzzle_anchor",H.position.set(0,C.min.y+(C.max.y-C.min.y)*.48,C.max.z+.11),y.add(H);const V=S(R),G=V.getCenter(new T),j=new ae;j.name="flashlight_lens_anchor",j.position.set(G.x,G.y,V.max.z+.02),y.add(j);const z=new ae;z.name="laser_emitter_anchor",z.position.set(.06,V.max.y+.03,V.max.z+.03),y.add(z);const N=new jt;N.name="spare_magazine_holder";const Y=new jt;return Y.scale.setScalar(_.scale),Y.quaternion.copy(_.quaternion),Y.position.copy(_.position),Y.add(p(h.magazine,"spare_magazine",g)),N.add(Y),N.visible=!1,{root:y,slide:E,magazine:L,spareMagazine:N,triggerPivot:D,muzzle:H,flashlightLens:j,laserEmitter:z,environment:f,modelPose:_}}const ha=new T(0,-1.33,.3),da={shoulder:"Arm_1R_021",elbow:"Arm_2R_022",wrist:"Hand_1R_023"},Q_=[da.shoulder,da.elbow,da.wrist],J_=new T(.012,-.026,.09),tv=new T(.205,-.345,.165),ev=new Se(.01748,.71092,-.66287,.23429).normalize(),nv={2:{curl:[.1,.55,.4],tilt:[-.1,0,0]},3:{curl:[.55,.65,-.4]},4:{curl:[.73,.09,-.36],tilt:[-.42,.15,0],roll:[-.23,.49,-.04]},5:{curl:[.73,-.31,-.66],tilt:[.61,-.22,0],roll:[-.17,-.02,-.13]}},ua={yaw:.2,pitch:-.2,curl:[-.12,0,0]},fa=new T(0,1,0),Eh=new T(1,0,0),iv=new T(0,0,1);function sv(r){const t=/^(?:(?:Arm|Hand)_\d|Finger_\d_\d)([LR])_\d+$/.exec(r);return t?t[1]:null}function Th(r,t,e){switch(e){case 0:return r.getX(t);case 1:return r.getY(t);case 2:return r.getZ(t);default:return r.getW(t)}}function rv(r){const t=r.geometry,e=t.getIndex(),n=t.getAttribute("skinIndex"),i=t.getAttribute("skinWeight"),s=r.skeleton?.bones;if(!e||!n||!i||!s)return;const o=new Uint8Array(n.count);for(let h=0;h<n.count;h++){let d=0,u=-1;for(let x=0;x<4;x++){const g=Th(i,h,x);g>u&&(u=g,d=x)}const f=Th(n,h,d),m=s[f];o[h]=m&&sv(m.name)==="R"?1:0}const a=e.array,c=[];for(let h=0;h<a.length;h+=3){const d=a[h],u=a[h+1],f=a[h+2];o[d]===1&&o[u]===1&&o[f]===1&&c.push(d,u,f)}const l=n.count>65535?Uint32Array:Uint16Array;t.setIndex(new pe(new l(c),1))}class Xl{root=new jt;bones=new Map;restQuats=new Map;fingerBonesR=[];tmpA=new Se;tmpB=new Se;tmpQw=new Se;tmpQp=new Se;tmpP=new T;tmpE=new T;tmpDirA=new T;tmpDirB=new T;constructor(t,e){this.root.name="fps_arms_rig",this.root.add(t),t.traverse(n=>{if(n instanceof Ul&&(this.bones.set(n.name,n),this.restQuats.set(n.name,n.quaternion.clone()),/^Finger_\d_\dR_\d+$/.test(n.name)&&this.fingerBonesR.push(n)),n instanceof tt){n instanceof _d&&rv(n),n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!1;const i=Array.isArray(n.material)?n.material:[n.material];for(const s of i)s instanceof Nt&&(s.envMap=e,s.envMapIntensity=.16,s.roughness=Math.max(s.roughness,.78),s.color.setRGB(.4,.36,.34),s.needsUpdate=!0)}})}static async load(t){const i=await new Nd().loadAsync("./models/arms.glb");return new Xl(i.scene,t)}setMount(t,e){this.root.position.copy(ha).applyQuaternion(e).add(t),this.root.quaternion.copy(e)}pose(){this.root.updateWorldMatrix(!0,!0),this.solveArm(J_,tv,ev),this.poseRightFingers()}resetBones(t){for(const e of t){const n=this.restQuats.get(e.name);n&&e.quaternion.copy(n)}}rotateInRigSpace(t,e,n){this.root.updateMatrixWorld(!0);const i=new Se;t.getWorldQuaternion(i);const s=new Se;t.parent.getWorldQuaternion(s),this.root.getWorldQuaternion(this.tmpQw),this.tmpDirA.copy(e).applyQuaternion(this.tmpQw),this.tmpB.setFromAxisAngle(this.tmpDirA,n).multiply(i),t.quaternion.copy(s.invert().multiply(this.tmpB))}preRotateRig(t,e){t.updateWorldMatrix(!0,!1),t.getWorldQuaternion(this.tmpQw),t.parent.getWorldQuaternion(this.tmpQp),this.tmpB.copy(e).multiply(this.tmpQw),t.quaternion.copy(this.tmpQp.invert().multiply(this.tmpB)),t.updateMatrixWorld(!0),this.root.updateMatrixWorld(!0)}boneRigPoint(t,e){return t.updateWorldMatrix(!0,!1),this.root.worldToLocal(t.getWorldPosition(e))}fingerBone(t,e,n){for(const[i,s]of this.bones){const o=/^Finger_(\d)_(\d)([LR])_\d+$/.exec(i);if(o&&o[3]===t&&parseInt(o[1],10)===e&&parseInt(o[2],10)===n)return s}}setRigQuat(t,e){this.root.parent.getWorldQuaternion(this.tmpQw),this.tmpQw.multiply(e),t.parent.getWorldQuaternion(this.tmpQp),t.quaternion.copy(this.tmpQp.invert().multiply(this.tmpQw))}solveArm(t,e,n){const[i,s,o]=Q_,a=this.bones.get(i),c=this.bones.get(s),l=this.bones.get(o);if(!a||!c||!l)return;for(const C of[a,c,l]){const D=this.restQuats.get(C.name);D&&C.quaternion.copy(D)}this.root.updateWorldMatrix(!0,!0);const h=this.boneRigPoint(a,this.tmpP).clone(),d=this.boneRigPoint(c,this.tmpE).clone(),u=this.boneRigPoint(l,new T),f=d.distanceTo(h),m=u.distanceTo(d),x=t.clone().sub(ha),g=e.clone().sub(ha),p=x.clone().sub(h),_=p.length(),y=Math.min(Math.max(_,Math.abs(f-m)*1.0005+1e-4),(f+m)*.9995),v=p.clone().normalize(),E=(f*f-m*m+y*y)/(2*y),A=Math.sqrt(Math.max(0,f*f-E*E)),R=g.sub(h);R.addScaledVector(v,-R.dot(v)),R.lengthSq()<1e-8&&R.set(0,-1,0),R.normalize();const L=h.clone().addScaledVector(v,E).addScaledVector(R,A);this.root.getWorldQuaternion(this.tmpQw),this.tmpDirA.copy(d).sub(h).normalize().applyQuaternion(this.tmpQw),this.tmpDirB.copy(L).sub(h).normalize().applyQuaternion(this.tmpQw),this.preRotateRig(a,this.tmpA.setFromUnitVectors(this.tmpDirA,this.tmpDirB));const M=this.boneRigPoint(c,this.tmpE).clone(),S=this.boneRigPoint(l,this.tmpP).clone();this.root.getWorldQuaternion(this.tmpQw),this.tmpDirA.copy(S).sub(M).normalize().applyQuaternion(this.tmpQw),this.tmpDirB.copy(x).sub(M).normalize().applyQuaternion(this.tmpQw),this.preRotateRig(c,this.tmpA.setFromUnitVectors(this.tmpDirA,this.tmpDirB)),this.setRigQuat(l,n),this.root.updateMatrixWorld(!0)}poseRightFingers(){this.resetBones(this.fingerBonesR);for(const e of[2,3,4,5]){const n=nv[e],i=n.curl,s=n.tilt,o=n.roll;for(let a=1;a<=3;a++){const c=this.fingerBone("R",e,a);c&&(i[a-1]!==0&&this.rotateInRigSpace(c,fa,i[a-1]),s&&s[a-1]!==0&&this.rotateInRigSpace(c,Eh,s[a-1]),o&&o[a-1]!==0&&this.rotateInRigSpace(c,iv,o[a-1]))}}const t=this.fingerBone("R",1,1);t&&(this.rotateInRigSpace(t,fa,ua.yaw),this.rotateInRigSpace(t,Eh,ua.pitch));for(let e=1;e<=3;e++){const n=ua.curl[e-1];if(n===0)continue;const i=this.fingerBone("R",1,e+1);i&&this.rotateInRigSpace(i,fa,n)}}}const Z=256,Ah=new Map;function Us(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function jr(r,t,e){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function Rh(r){return r*r*(3-2*r)}function ov(r,t,e,n){const i=Math.floor(r),s=Math.floor(t),o=Rh(r-i),a=Rh(t-s),c=(i%n+n)%n,l=(s%n+n)%n,h=(c+1)%n,d=(l+1)%n,u=jr(c,l,e),f=jr(h,l,e),m=jr(c,d,e),x=jr(h,d,e),g=u+(f-u)*o,p=m+(x-m)*o;return g+(p-g)*a}function me(r,t,e,n,i){let s=0,o=.5,a=0,c=n,l=r,h=t;for(let d=0;d<i;d++)s+=ov(l,h,e+d*17,c)*o,a+=o,o*=.5,l*=2,h*=2,c*=2;return s/a}function ei(){const r=document.createElement("canvas");return r.width=Z,r.height=Z,r}function Rn(r){return r<0?0:r>255?255:r|0}function Fi(r,t,e,n,i,s=255){r[t]=Rn(e),r[t+1]=Rn(n),r[t+2]=Rn(i),r[t+3]=Rn(s)}function Bi(r,t){const e=ei(),n=e.getContext("2d"),i=n.createImageData(Z,Z),s=i.data,o=(a,c)=>r[(c+Z)%Z*Z+(a+Z)%Z];for(let a=0;a<Z;a++)for(let c=0;c<Z;c++){const l=(o(c+1,a)-o(c-1,a))*t,h=(o(c,a+1)-o(c,a-1))*t;let d=-l,u=-h,f=1;const m=1/Math.sqrt(d*d+u*u+f*f);d*=m,u*=m,f*=m;const x=(a*Z+c)*4;s[x]=Rn((d*.5+.5)*255),s[x+1]=Rn((u*.5+.5)*255),s[x+2]=Rn((f*.5+.5)*255),s[x+3]=255}return n.putImageData(i,0,0),e}function ki(r){const t=ei(),e=t.getContext("2d"),n=e.createImageData(Z,Z),i=n.data;for(let s=0;s<Z*Z;s++){const o=Rn(r[s]*255);i[s*4]=o,i[s*4+1]=o,i[s*4+2]=o,i[s*4+3]=255}return e.putImageData(n,0,0),t}function pa(r,t,e,n,i){const s=new Mn(r);return s.wrapS=vn,s.wrapT=vn,s.repeat.set(e,n),s.anisotropy=i,s.colorSpace=t==="srgb"?be:En,s.needsUpdate=!0,s}function Oi(r,t,e,n){return{map:pa(r.map,"srgb",t,e,n),normalMap:pa(r.normal,"data",t,e,n),roughnessMap:pa(r.roughness,"data",t,e,n)}}function av(){const r=ei(),t=r.getContext("2d"),e=t.createImageData(Z,Z),n=e.data,i=new Float32Array(Z*Z),s=new Float32Array(Z*Z),o=Us(1337);for(let c=0;c<Z;c++)for(let l=0;l<Z;l++){const h=l/Z,d=c/Z,u=me(h,d,11,4,4),f=me(h,d,29,12,3),m=me(h,d,53,40,2),x=o(),g=x>.94?(x-.94)*900:x<.05?-(.05-x)*500:0,p=u*.58+f*.27+m*.15;i[c*Z+l]=p;const _=86+p*54+g*.24;let y=_*1.02,v=_*1,E=_*.95;const A=me(h+.3,d+.1,97,3,3);if(A<.42){const M=(.42-A)*1.9;y*=1-M*.4,v*=1-M*.37,E*=1-M*.3}const R=(me(h,d,71,7,2)-.5)*16;y+=R,E-=R*.6;const L=(c*Z+l)*4;Fi(n,L,y,v,E),s[c*Z+l]=.72+(1-p)*.2+(x-.5)*.05}t.putImageData(e,0,0),t.save(),t.globalAlpha=.28,t.strokeStyle="#17191a",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,1),t.lineTo(Z,1),t.moveTo(1,0),t.lineTo(1,Z),t.stroke(),t.globalAlpha=.5,t.strokeStyle="#1c1e20",t.lineWidth=1;const a=[[22,112,52,96,74,132,108,146],[108,146,136,154,164,132,196,138],[182,42,196,64,214,72,236,54]];for(const c of a)t.beginPath(),t.moveTo(c[0],c[1]),t.bezierCurveTo(c[2],c[3],c[4],c[5],c[6],c[7]),t.stroke();return t.restore(),{map:r,normal:Bi(i,9),roughness:ki(s)}}function lv(){const r=ei(),t=r.getContext("2d"),e=t.createImageData(Z,Z),n=e.data,i=new Float32Array(Z*Z),s=new Float32Array(Z*Z),o=Us(4242),a=Array.from({length:4},()=>({x:o()*Z,y:o()*Z,rx:10+o()*16,ry:4+o()*6}));for(let c=0;c<Z;c++)for(let l=0;l<Z;l++){const h=l/Z,d=c/Z,u=me(h,d,7,3,3)*.11,f=Math.sin((d*46+u*28+me(h,d,21,9,2)*2.4)*Math.PI*2),m=me(h*.35,d*3,33,20,2);let x=.48+f*.09+(m-.5)*.28+(me(h,d,5,4,3)-.5)*.3,g=0;for(const L of a){const M=(l-L.x)/L.rx,S=(c-L.y)/L.ry,C=M*M+S*S;C<2.2&&(g=Math.max(g,Math.exp(-C*1.7)*(.75+.25*Math.sin(C*10))))}x-=g*.32;let p=142*(.62+x)+12,_=108*(.62+x)+4,y=68*(.62+x);const v=me(h+.7,d+.4,131,5,3);if(v>.63){const L=(v-.63)*2.4;p*=1-L*.6,_*=1-L*.6,y*=1-L*.56}const E=Math.min(l,c,Z-1-l,Z-1-c),A=E<6?.8+E*.032:1,R=(c*Z+l)*4;Fi(n,R,p*A,_*A,y*A),i[c*Z+l]=x+g*.25-(E<2?.35:0),s[c*Z+l]=.62+(1-x)*.18+(v>.63?.1:0)}return t.putImageData(e,0,0),{map:r,normal:Bi(i,8),roughness:ki(s)}}function cv(){const r=ei(),t=r.getContext("2d"),e=t.createImageData(Z,Z),n=e.data,i=new Float32Array(Z*Z),s=new Float32Array(Z*Z),o=Us(909),a=[[24,26,27],[37,39,40],[52,54,55],[68,69,68],[58,44,38],[44,48,56]];for(let l=0;l<Z;l++)for(let h=0;h<Z;h++){const d=me(h/Z,l/Z,41,8,3),u=19+d*15,f=(l*Z+h)*4;Fi(n,f,u,u*1.02,u*1.04),i[l*Z+h]=d*.35,s[l*Z+h]=.88+(o()-.5)*.08}t.putImageData(e,0,0);for(let l=0;l<5200;l++){const h=o()*Z,d=o()*Z,u=.8+o()*2.6,f=.7+o()*1.8,m=a[o()*a.length|0],x=.65+o()*.7,g=o()*Math.PI;t.fillStyle=`rgba(${Rn(m[0]*x)},${Rn(m[1]*x)},${Rn(m[2]*x)},${.55+o()*.4})`;for(let p=-Z;p<=Z;p+=Z)for(let _=-Z;_<=Z;_+=Z)h+p<-4||h+p>Z+4||d+_<-4||d+_>Z+4||(t.beginPath(),t.ellipse(h+p,d+_,u,f,g,0,Math.PI*2),t.fill())}const c=t.getImageData(0,0,Z,Z).data;for(let l=0;l<Z*Z;l++)i[l]=c[l*4]/255;return{map:r,normal:Bi(i,5.5),roughness:ki(s)}}function hv(r){const t=ei(),e=t.getContext("2d"),n=e.createImageData(Z,Z),i=n.data,s=new Float32Array(Z*Z),o=new Float32Array(Z*Z),a=r==="white"?[224,220,205]:[213,172,44];for(let c=0;c<Z;c++)for(let l=0;l<Z;l++){const h=l/Z,d=c/Z,u=me(h,d,5,4,3),f=me(h,d,37,9,3),m=me(h,d,73,30,2),x=Math.min(h,d,1-h,1-d),g=Math.max(0,.18-x)*3.2,p=.61-g*.22,_=f+g*.22+(m-.5)*.25>p;let y=a[0]*(.8+u*.22),v=a[1]*(.8+u*.22),E=a[2]*(.8+u*.22);if(_){const L=42+m*26;y=L,v=L*1.02,E=L*1.05}const A=Math.abs(me(h*.5,d*3.1,91,12,2)-.5)<.012&&u>.46;A&&(y*=.58,v*=.58,E*=.58);const R=(c*Z+l)*4;Fi(i,R,y,v,E),s[c*Z+l]=_?.2:.62+u*.12-(A?.3:0),o[c*Z+l]=_?.46:.52+u*.25}return e.putImageData(n,0,0),{map:t,normal:Bi(s,3),roughness:ki(o)}}function dv(){const r=ei(),t=r.getContext("2d"),e=t.createImageData(Z,Z),n=e.data,i=new Float32Array(Z*Z),s=new Float32Array(Z*Z),o=Us(2468);for(let a=0;a<Z;a++)for(let c=0;c<Z;c++){const l=c/Z,h=a/Z,d=6,u=Math.min(d-1,Math.floor(h*d)),f=h*d-u,m=u%2===0?0:.5,x=l*2+m,g=x-Math.floor(x),p=f<.075||f>.925||g<.03||g>.97,_=me(l,h,31,5,3),y=me(l*2,h*.4,57,6,3),v=me(l,h,77,14,3),E=me(l,h,91,36,2),A=f<.16||f>.84||g<.06||g>.94,R=!p&&v+(A?.16:0)+(E-.5)*.2>.63;let L,M,S,C,D;if(p){const H=.8+_*.4;L=96*H,M=94*H,S=88*H,C=.28+E*.08,D=.9}else if(R){const H=.75+E*.5;L=122*H,M=120*H,S=112*H,C=.5+E*.15,D=.92}else{const H=y<.44?(.44-y)*2.2:0,V=.78+_*.22+(E-.5)*.08;L=(128-H*46)*V,M=(131-H*44)*V,S=(122-H*38)*V,C=.68+_*.1+(E-.5)*.06,D=.66+_*.22+(o()-.5)*.04}const k=(a*Z+c)*4;Fi(n,k,L,M,S),i[a*Z+c]=C,s[a*Z+c]=D}return t.putImageData(e,0,0),{map:r,normal:Bi(i,16),roughness:ki(s)}}function uv(){const r=ei(),t=r.getContext("2d"),e=t.createImageData(Z,Z),n=e.data,i=new Float32Array(Z*Z),s=new Float32Array(Z*Z),o=Us(8642),a=8;for(let c=0;c<Z;c++)for(let l=0;l<Z;l++){const h=l/Z,d=c/Z,u=Math.sin(h*a*Math.PI*2),f=.66+.32*(u*.5+.5),m=me(h,d,13,4,3),x=me(h*3,d*.35,43,7,3),g=me(h,d,71,10,4),p=me(h,d,101,30,2),_=g>.62?Math.min(1,(g-.62)*5.5):0,y=Math.max(0,.5-x)*.9+Math.max(0,.42-m)*.7;let v=(128+(p-.5)*14)*f,E=(136+(p-.5)*14)*f,A=(142+(p-.5)*12)*f;v*=1-y*.42,E*=1-y*.4,A*=1-y*.36,_>0&&(v=v*(1-_)+126*_*f,E=E*(1-_)+66*_*f,A=A*(1-_)+32*_*f);const R=(c*Z+l)*4;Fi(n,R,v,E,A),i[c*Z+l]=.5+.42*u,s[c*Z+l]=.4+_*.35+y*.3+m*.1+(o()-.5)*.03}return t.putImageData(e,0,0),{map:r,normal:Bi(i,18),roughness:ki(s)}}function fv(r,t){const e=ei(),n=e.getContext("2d"),i=n.createImageData(Z,Z),s=i.data,o=new Float32Array(Z*Z),a=new Float32Array(Z*Z);for(let c=0;c<Z;c++)for(let l=0;l<Z;l++){const h=l/Z,d=c/Z,u=me(h,d,t+1,5,3),f=me(h,d,t+2,26,2),x=Math.abs(me(h*.35,d*2.8,t+3,10,2)-.5)<.012,g=me(h,d,t+4,9,4),p=Math.max(0,.12-Math.min(h,1-h))+Math.max(0,.12-Math.min(d,1-d)),_=g+p*.45>.66,y=me(h,d,t+5,7,4),v=!_&&y>.63,E=.78+u*.3;let A=r[0]*E,R=r[1]*E,L=r[2]*E;if(v){const S=Math.min(1,(y-.63)*5)*.6;A=A*(1-S)+118*S,R=R*(1-S)+62*S,L=L*(1-S)+30*S}if(_){const S=56+f*34;A=S,R=S*1.02,L=S*1.06}x&&(A*=.66,R*=.66,L*=.66);const M=(c*Z+l)*4;Fi(s,M,A,R,L),o[c*Z+l]=_?.26:x?.46:.62+u*.12,a[c*Z+l]=pv(_,v,u,f)}return n.putImageData(i,0,0),{map:e,normal:Bi(o,5),roughness:ki(a)}}function pv(r,t,e,n){return r?.52:t?.84:.38+e*.24+(n-.5)*.08}function zi(r,t){const e=Ah.get(r);if(e)return e;const n=t();return Ah.set(r,n),n}function Ch(r=1,t=1,e=8){return Oi(zi("concrete",av),r,t,e)}function mv(r=1,t=1,e=8){return Oi(zi("plywood",lv),r,t,e)}function gv(r=1,t=1,e=8){return Oi(zi("rubber",cv),r,t,e)}function xv(r,t=1,e=1,n=8){return Oi(zi(`plate-${r}`,()=>hv(r)),t,e,n)}function _v(r=1,t=1,e=8){return Oi(zi("cinderblock",dv),r,t,e)}function vv(r=1,t=1,e=8){return Oi(zi("corrugated",uv),r,t,e)}const Mv={slate:{base:[92,102,110],seed:101},dark:{base:[44,50,56],seed:211},zinc:{base:[152,158,162],seed:307},green:{base:[70,96,84],seed:401},blue:{base:[58,92,120],seed:503},red:{base:[128,58,46],seed:601},olive:{base:[82,88,60],seed:701}};function In(r,t=1,e=1,n=8){const i=Mv[r];return Oi(zi(`painted-${r}`,()=>fv(i.base,i.seed)),t,e,n)}function yv(r=128){const t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d"),n=Us(8821),i=r/2,s=r/2;e.clearRect(0,0,r,r);const o=e.createRadialGradient(i,s,0,i,s,r*.3);o.addColorStop(0,"rgba(22,22,23,0.98)"),o.addColorStop(.35,"rgba(34,34,35,0.9)"),o.addColorStop(.62,"rgba(38,38,39,0.45)"),o.addColorStop(1,"rgba(40,40,42,0)"),e.fillStyle=o,e.fillRect(0,0,r,r);for(let c=0;c<46;c++){const l=n()*Math.PI*2,h=n()*r*.24,d=2+n()*9,u=i+Math.cos(l)*h*(.75+n()*.5),f=s+Math.sin(l)*h*(.75+n()*.5);e.fillStyle=`rgba(28,28,30,${.18+n()*.35})`,e.beginPath(),e.ellipse(u,f,d*(.8+n()*.8),d*(.6+n()*.6),n()*Math.PI,0,Math.PI*2),e.fill()}e.fillStyle="rgba(17,17,19,0.98)",e.beginPath(),e.ellipse(i,s,r*.105,r*.09,n()*Math.PI,0,Math.PI*2),e.fill();for(let c=0;c<30;c++){const l=n()*Math.PI*2,h=r*.07,d=h+r*(.05+n()*.18),u=1.2+n()*3.8;e.strokeStyle=`rgba(24,24,26,${.65+n()*.35})`,e.lineWidth=u,e.lineCap="round",e.beginPath(),e.moveTo(i+Math.cos(l)*h,s+Math.sin(l)*h),e.lineTo(i+Math.cos(l)*d,s+Math.sin(l)*d),e.stroke()}const a=new Mn(t);return a.colorSpace=be,a.needsUpdate=!0,a}const le=3.55,fn=.22,Ti=17,Le=29,wn=-27,Sv=[{axis:"x",pos:3.4,a:-10.8,b:-9.2},{axis:"x",pos:3.4,a:-1,b:1},{axis:"x",pos:3.4,a:8.2,b:9.8},{axis:"x",pos:-3.4,a:-10,b:-8.4},{axis:"x",pos:-3.4,a:1.2,b:2.8},{axis:"x",pos:-3.4,a:8.4,b:10},{axis:"z",pos:-4.6,a:7.4,b:8.8},{axis:"z",pos:4.6,a:5.2,b:6.8},{axis:"z",pos:-3.2,a:-8,b:-6.4},{axis:"z",pos:4.4,a:-9.2,b:-7.8},{axis:"z",pos:-3,a:-1.2,b:.4},{axis:"z",pos:4.2,a:-2.2,b:-.6},{axis:"x",pos:-11,a:-9.9,b:-8.3},{axis:"x",pos:-11,a:-6.9,b:-5.5},{axis:"x",pos:-11,a:7.95,b:9.55},{axis:"z",pos:-17,a:-15.6,b:-14},{axis:"z",pos:-17,a:-23.9,b:-22.3},{axis:"z",pos:17,a:-15.4,b:-13.8},{axis:"z",pos:17,a:-24,b:-22.4},{axis:"x",pos:-19,a:-24.9,b:-23.3},{axis:"x",pos:-19,a:22.9,b:24.5}],hs=[[-9.9,-8.3],[-6.9,-5.5],[7.95,9.55]],ma=6,bv=1.5,Ut={FrontWest:0,FrontCentre:1,FrontEast:2,MidWest:3,MidCentre:4,MidEast:5,BackWest:6,BackCentre:7,BackEast:8,Deep:9,WingAmmo:10,WingGear:11,WingArmory:12,WingStore:13},Ms=[{id:Ut.FrontWest,minX:-13,maxX:-4.6,minZ:3.4,maxZ:11},{id:Ut.FrontCentre,minX:-4.6,maxX:4.6,minZ:3.4,maxZ:11},{id:Ut.FrontEast,minX:4.6,maxX:13,minZ:3.4,maxZ:11},{id:Ut.MidWest,minX:-13,maxX:-3,minZ:-3.4,maxZ:3.4},{id:Ut.MidCentre,minX:-3,maxX:4.2,minZ:-3.4,maxZ:3.4},{id:Ut.MidEast,minX:4.2,maxX:13,minZ:-3.4,maxZ:3.4},{id:Ut.BackWest,minX:-13,maxX:-3.2,minZ:-11,maxZ:-3.4},{id:Ut.BackCentre,minX:-3.2,maxX:4.4,minZ:-11,maxZ:-3.4},{id:Ut.BackEast,minX:4.4,maxX:13,minZ:-11,maxZ:-3.4},{id:Ut.Deep,minX:-17,maxX:17,minZ:-27,maxZ:-11},{id:Ut.WingAmmo,minX:-29,maxX:-17,minZ:-19,maxZ:-11},{id:Ut.WingGear,minX:-29,maxX:-17,minZ:-27,maxZ:-19},{id:Ut.WingArmory,minX:17,maxX:29,minZ:-19,maxZ:-11},{id:Ut.WingStore,minX:17,maxX:29,minZ:-27,maxZ:-19}],wv=[{a:Ut.FrontWest,b:Ut.MidWest,along:"x",pos:3.4,min:-10.8,max:-9.2},{a:Ut.FrontCentre,b:Ut.MidCentre,along:"x",pos:3.4,min:-1,max:1},{a:Ut.FrontEast,b:Ut.MidEast,along:"x",pos:3.4,min:8.2,max:9.8},{a:Ut.MidWest,b:Ut.BackWest,along:"x",pos:-3.4,min:-10,max:-8.4},{a:Ut.MidCentre,b:Ut.BackCentre,along:"x",pos:-3.4,min:1.2,max:2.8},{a:Ut.MidEast,b:Ut.BackEast,along:"x",pos:-3.4,min:8.4,max:10},{a:Ut.FrontWest,b:Ut.FrontCentre,along:"z",pos:-4.6,min:7.4,max:8.8},{a:Ut.FrontCentre,b:Ut.FrontEast,along:"z",pos:4.6,min:5.2,max:6.8},{a:Ut.MidWest,b:Ut.MidCentre,along:"z",pos:-3,min:-1.2,max:.4},{a:Ut.MidCentre,b:Ut.MidEast,along:"z",pos:4.2,min:-2.2,max:-.6},{a:Ut.BackWest,b:Ut.BackCentre,along:"z",pos:-3.2,min:-8,max:-6.4},{a:Ut.BackCentre,b:Ut.BackEast,along:"z",pos:4.4,min:-9.2,max:-7.8},{a:Ut.BackWest,b:Ut.Deep,along:"x",pos:-11,min:-9.9,max:-8.3},{a:Ut.BackCentre,b:Ut.Deep,along:"x",pos:-11,min:-6.9,max:-5.5},{a:Ut.BackEast,b:Ut.Deep,along:"x",pos:-11,min:7.95,max:9.55},{a:Ut.Deep,b:Ut.WingAmmo,along:"z",pos:-17,min:-15.6,max:-14},{a:Ut.Deep,b:Ut.WingGear,along:"z",pos:-17,min:-23.9,max:-22.3},{a:Ut.Deep,b:Ut.WingArmory,along:"z",pos:17,min:-15.4,max:-13.8},{a:Ut.Deep,b:Ut.WingStore,along:"z",pos:17,min:-24,max:-22.4},{a:Ut.WingAmmo,b:Ut.WingGear,along:"x",pos:-19,min:-24.9,max:-23.3},{a:Ut.WingArmory,b:Ut.WingStore,along:"x",pos:-19,min:22.9,max:24.5}],Ph=(1<<Ms.length)-1;function kd(r,t){for(const i of Ms)if(r>=i.minX&&r<=i.maxX&&t>=i.minZ&&t<=i.maxZ)return i.id;let e=0,n=1/0;for(const i of Ms){const s=r-(i.minX+i.maxX)*.5,o=t-(i.minZ+i.maxZ)*.5,a=s*s+o*o;a<n&&(n=a,e=i.id)}return e}function ur(r,t){return 1<<kd(r,t)}function Hi(r,t){return r.colorSpace=be,r.needsUpdate=!0,r}function Ev(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#c9991f",e.fillRect(0,0,256,256),e.fillStyle="#13130f";for(let i=-256;i<256*2;i+=64)e.beginPath(),e.moveTo(i,0),e.lineTo(i+32,0),e.lineTo(i+32+256,256),e.lineTo(i+256,256),e.closePath(),e.fill();e.fillStyle="rgba(10,10,8,0.22)";for(let i=0;i<180;i++)e.fillRect((Math.sin(i*12.9898)*43758.5453%1+1)%1*256,(Math.sin(i*78.233)*12543.21%1+1)%1*256,1+i%4,1+i*3%3);const n=new Mn(t);return n.wrapS=vn,n.wrapT=vn,n.anisotropy=4,Hi(n)}function Tv(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#3a4044",e.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let s=0;s<8;s++){const o=s*16+(i%2===0?4:12),a=i*16+8,c=(s+i)%2===0;e.strokeStyle=c?"rgba(146,156,162,0.8)":"rgba(20,23,25,0.85)",e.lineWidth=2.4,e.beginPath(),e.moveTo(o-4,a-4),e.lineTo(o+4,a+4),e.stroke()}const n=new Mn(t);return n.wrapS=vn,n.wrapT=vn,Hi(n)}function Av(){const e=document.createElement("canvas");e.width=512,e.height=160;const n=e.getContext("2d");n.fillStyle="#03130a",n.fillRect(0,0,512,160),n.strokeStyle="#4dff90",n.lineWidth=9,n.strokeRect(9,9,494,142),n.fillStyle="#a8ffcb",n.font='900 108px "Arial Black", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("EXIT",218,86),n.fillStyle="#74ffa9",n.fillRect(388,69,52,22),n.beginPath(),n.moveTo(432,46),n.lineTo(488,80),n.lineTo(432,114),n.closePath(),n.fill();const i=new Mn(e);return Hi(i)}function Ve(r,t,e,n=!1){const o=document.createElement("canvas");o.width=1024,o.height=340;const a=o.getContext("2d");a.fillStyle="#0b0f10",a.fillRect(0,0,1024,340),a.strokeStyle=e,a.lineWidth=9,a.strokeRect(10,10,1004,320),a.lineWidth=3,a.strokeRect(26,26,972,288),n&&(a.fillStyle=e,a.fillRect(26,26,190,42)),a.fillStyle="#f1ecdc",a.textAlign="center",a.textBaseline="middle";const c=Math.min(104,Math.floor(900/Math.max(6,r.length*.6)));a.font=`900 ${c}px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif`,a.fillText(r,1024/2,t?140:170),t&&(a.fillStyle=e,a.font='700 42px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif',a.fillText(t,1024/2,252)),a.fillStyle="rgba(190,196,192,0.55)";for(const h of[44,980])for(const d of[44,296])a.beginPath(),a.arc(h,d,8,0,Math.PI*2),a.fill();const l=new Mn(o);return l.anisotropy=8,Hi(l)}function Rv(r){const n=document.createElement("canvas");n.width=512,n.height=160;const i=n.getContext("2d");i.clearRect(0,0,512,160),i.globalAlpha=.82,i.strokeStyle="#d8b258",i.lineWidth=6,i.strokeRect(10,10,492,140),i.fillStyle="#d8b258",i.textAlign="center",i.textBaseline="middle",i.font='900 92px Bahnschrift, "DIN Alternate", "Arial Narrow", Arial, sans-serif',i.fillText(r,512/2,84),i.globalCompositeOperation="destination-out",i.fillStyle="rgba(0,0,0,0.55)";for(let o=0;o<140;o++){const a=(Math.sin(o*12.9898)*43758.5453%1+1)%1*512,c=(Math.sin(o*78.233)*12543.21%1+1)%1*160;i.fillRect(a,c,2+o%5,1+o%3)}i.globalCompositeOperation="source-over";const s=new Mn(n);return s.anisotropy=8,Hi(s)}let Kr=null;function Cv(){if(Kr)return Kr;const r=512,t=192,e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d");n.clearRect(0,0,r,t),n.fillStyle="#e4d9a8",n.textAlign="left",n.textBaseline="middle",n.font='900 44px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("AMMUNITION",18,46),n.font='700 32px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("9 x 19 MM   68 RDS",18,96),n.font='600 26px Bahnschrift, "DIN Alternate", Arial, sans-serif',n.fillText("LOT 04-26   AXON RANGE SUPPLY",18,144),n.globalCompositeOperation="destination-out",n.fillStyle="rgba(0,0,0,0.55)";for(let s=0;s<260;s++){const o=(Math.sin(s*12.9898)*43758.5453%1+1)%1*r,a=(Math.sin(s*78.233)*12543.21%1+1)%1*t;n.fillRect(o,a,1+s%5,1+s%3)}n.globalCompositeOperation="source-over";const i=new Mn(e);return i.anisotropy=8,Kr=Hi(i),Kr}class Pv{group=new jt;solids=[];spawn=new T(0,0,8.7);ammoCrates=[];physics;mats;glowTex;exitTexture;lamps=[];lampPool=[];poolOwner=[];poolTimer=0;lampBudget=ma;lampGain=1;viewPos=new T(0,1.6,8.7);zoneObjects=[];visWorldBox=new Ye;visCam=new T;visibleZoneMask=Ph;fogRef;hemiLight;rubberRects=[];tireGeometry=new An(.33,.13,10,24);cageRingGeometry=new An(.17,.008,5,20);env;constructor(t,e,n,i=8){this.physics=e,this.env=n??null,this.group.name="killhouse_map",t.add(this.group),t.background=new Mt(197637);const s=new Dl(329738,.037);t.fog=s,this.fogRef=s;const o=new jf(2832708,395016,.07);this.group.add(o),this.hemiLight=o;const a=Math.min(8,i),c=Ch(1,1,a),l=Ch(1,1,a),h=mv(1,1,a),d=gv(1,1,a),u=_v(1,1,a),f=vv(1,1,a),m=In("slate",1,1,a),x=In("dark",1,1,a),g=In("zinc",1,1,a),p=In("green",1,1,a),_=In("blue",1,1,a),y=In("red",1,1,a),v=In("olive",1,1,a),E=Tv(),A=Ev(),R=this.env,L=new Nt({map:c.map,normalMap:c.normalMap,roughnessMap:c.roughnessMap,normalScale:new at(.8,.8),color:8751756,roughness:.9,metalness:.04,envMap:R,envMapIntensity:.16}),M=new Nt({map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:new at(1,1),color:8160134,roughness:.95,metalness:.02,envMap:R,envMapIntensity:.1}),S=new Nt({map:f.map,normalMap:f.normalMap,roughnessMap:f.roughnessMap,normalScale:new at(1.15,1.15),color:8226188,roughness:1,metalness:.55,envMap:R,envMapIntensity:.3}),C=new Nt({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,normalScale:new at(1.05,1.05),color:16052712,roughness:1,metalness:.02,envMap:R,envMapIntensity:.08}),D=new Nt({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new at(.85,.85),color:12037533,roughness:.86,metalness:.02,envMap:R,envMapIntensity:.1}),k=new Nt({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new at(.9,.9),color:8885899,roughness:.9,metalness:.04,envMap:R,envMapIntensity:.1}),H=new Nt({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new at(.8,.8),color:7298892,roughness:1,metalness:.02,envMap:R,envMapIntensity:.06}),V=new Nt({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,normalScale:new at(1.15,1.15),color:11119017,roughness:.96,metalness:.02,envMap:R,envMapIntensity:.1}),G=new Nt({map:d.map,normalMap:d.normalMap,roughnessMap:d.roughnessMap,normalScale:new at(.9,.9),color:10132638,roughness:1,metalness:.02,envMap:R,envMapIntensity:.05}),j=new Nt({map:d.map,normalMap:d.normalMap,normalScale:new at(1.5,1.5),color:7171437,roughness:.94,metalness:.02}),z=new Nt({map:m.map,normalMap:m.normalMap,roughnessMap:m.roughnessMap,normalScale:new at(.8,.8),roughness:1,metalness:.78,envMap:R,envMapIntensity:.55}),N=new Nt({map:x.map,normalMap:x.normalMap,roughnessMap:x.roughnessMap,normalScale:new at(.8,.8),roughness:1,metalness:.74,envMap:R,envMapIntensity:.5}),Y=new Nt({map:g.map,normalMap:g.normalMap,roughnessMap:g.roughnessMap,normalScale:new at(.9,.9),color:12896973,roughness:1,metalness:.78,envMap:R,envMapIntensity:.42}),J=new Nt({map:A,color:14277081,roughness:.72,metalness:.14,envMap:R,envMapIntensity:.18}),lt=new Nt({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,normalScale:new at(.7,.7),color:12174524,roughness:1,metalness:.5,side:Ie,envMap:R,envMapIntensity:.5}),yt=new Nt({map:p.map,normalMap:p.normalMap,roughnessMap:p.roughnessMap,normalScale:new at(.8,.8),color:13094853,roughness:1,metalness:.42,envMap:R,envMapIntensity:.4}),mt=new Nt({map:_.map,normalMap:_.normalMap,roughnessMap:_.roughnessMap,normalScale:new at(.9,.9),roughness:1,metalness:.52,envMap:R,envMapIntensity:.5}),ht=new Nt({map:y.map,normalMap:y.normalMap,roughnessMap:y.roughnessMap,normalScale:new at(.9,.9),roughness:1,metalness:.48,envMap:R,envMapIntensity:.42}),W=new Nt({map:E,bumpMap:E,bumpScale:.025,color:9410458,roughness:.5,metalness:.72,envMap:R,envMapIntensity:.5}),$=new Nt({color:1513755,roughness:.94,metalness:.04}),ft=new Nt({color:11843758,roughness:.86,metalness:.02}),wt=new Nt({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,normalScale:new at(.9,.9),color:7174733,roughness:.92,metalness:.05,envMap:R,envMapIntensity:.1}),ut=new Nt({map:v.map,normalMap:v.normalMap,roughnessMap:v.roughnessMap,normalScale:new at(.8,.8),roughness:1,metalness:.5,envMap:R,envMapIntensity:.42}),kt=new Nt({color:794386,emissive:4063108,emissiveIntensity:1.9,roughness:.4,metalness:0});this.mats={concreteFloor:L,concreteWall:M,concreteCeil:S,brickWall:C,plywood:D,plywoodPainted:k,woodDark:H,rubberMat:V,rubberClad:G,tire:j,steel:z,darkSteel:N,galvanized:Y,hazard:J,lampShade:lt,doorPaint:yt,drumBlue:mt,drumRed:ht,catwalk:W,floorJoint:$,laneLine:ft,ammoCrate:wt,oliveMetal:ut,ammoLed:kt},this.glowTex=Hi((()=>{const Wt=document.createElement("canvas");Wt.width=128,Wt.height=128;const I=Wt.getContext("2d"),te=I.createRadialGradient(64,64,0,64,64,64);return te.addColorStop(0,"rgba(255,255,255,1)"),te.addColorStop(.18,"rgba(255,255,255,0.72)"),te.addColorStop(.45,"rgba(255,255,255,0.2)"),te.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=te,I.fillRect(0,0,128,128),new Mn(Wt)})()),this.exitTexture=Av();for(let Wt=0;Wt<ma;Wt++){const I=new mi(16777215,0,11,2);I.position.set(0,le-.78,0),this.group.add(I),this.lampPool.push(I),this.poolOwner.push(-1)}this.buildShell(),this.buildInnerWalls(),this.buildWainscot(),this.buildDoorFrames(),this.buildFloorMarks(),this.buildDeepRange(),this.buildWings(),this.batchStaticGeometry()}box(t,e,n,i){const s=new ke(t,e,n),o=s.getAttribute("uv"),a=s.getAttribute("normal");for(let c=0;c<o.count;c++){const l=Math.abs(a.getX(c)),h=Math.abs(a.getY(c));let d,u;l>.5?(d=n/i,u=e/i):h>.5?(d=t/i,u=n/i):(d=t/i,u=e/i),o.setXY(c,o.getX(c)*d,o.getY(c)*u)}return o.needsUpdate=!0,s}addSolid(t,e,n=!0,i=!0){return t.userData.surface=e,t.castShadow=n,t.receiveShadow=i,this.solids.push(t),t}solidBox(t,e,n,i,s,o,a,c,l,h,d={}){const u=new tt(this.box(n,i,s,h),l);return u.position.set(o,a,c),d.rotY&&(u.rotation.y=d.rotY),d.rotX&&(u.rotation.x=d.rotX),d.rotZ&&(u.rotation.z=d.rotZ),t.add(u),this.addSolid(u,e,d.cast??!0,d.receive??!0)}decoBox(t,e,n,i,s,o,a,c,l=1,h=!1){const d=new tt(this.box(e,n,i,l),c);return d.position.set(s,o,a),d.castShadow=h,t.add(d),d}strut(t,e,n,i,s,o){const a=new T().subVectors(n,e),c=Math.max(.001,a.length()),l=new tt(new ke(i,c,s),o);return l.position.copy(e).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new T(0,1,0),a.multiplyScalar(1/c)),t.add(l),l}addRotatedCollider(t,e,n,i,s,o,a){const c=Math.abs(Math.cos(s)),l=Math.abs(Math.sin(s)),h=(n*c+i*l)/2,d=(n*l+i*c)/2;this.physics.addBox(t-h,t+h,o,a,e-d,e+d)}hash(t,e){const n=Math.sin(t*127.1+e*311.7)*43758.5453;return n-Math.floor(n)}buildShell(){const t=this.mats;this.solidBox(this.group,"concrete",26.6,.25,22,0,-.125,0,t.concreteFloor,3.2,{cast:!1}),this.solidBox(this.group,"concrete",26.6,.25,22,0,le+.125,0,t.concreteCeil,2,{cast:!1}),this.solidBox(this.group,"concrete",Le*2+.6,.25,16.4,0,-.125,-19,t.concreteFloor,3.2,{cast:!1}),this.solidBox(this.group,"concrete",Le*2+.6,.25,16.4,0,le+.125,-19,t.concreteCeil,2,{cast:!1});const e=3.8,n=.34;this.solidBox(this.group,"concrete",n,e,22,-13-n/2,e/2,0,t.concreteWall,2.8),this.physics.addBox(-13-n,-13,0,e,-11,11),this.solidBox(this.group,"concrete",n,e,22,13+n/2,e/2,0,t.concreteWall,2.8),this.physics.addBox(13,13+n,0,e,-11,11),this.solidBox(this.group,"concrete",26.68,e,n,0,e/2,11+n/2,t.concreteWall,2.8),this.physics.addBox(-13.34,13.34,0,e,11,11+n),this.solidBox(this.group,"concrete",n,e,16.34,-Le-n/2,e/2,-19,t.brickWall,1.25),this.physics.addBox(-Le-n,-Le,0,e,wn,-11),this.solidBox(this.group,"concrete",n,e,16.34,Le+n/2,e/2,-19,t.brickWall,1.25),this.physics.addBox(Le,Le+n,0,e,wn,-11),this.solidBox(this.group,"concrete",Le*2+.68,e,n,0,e/2,wn-n/2,t.brickWall,1.25),this.physics.addBox(-Le-.34,Le+.34,0,e,wn-n,wn);const i=[{x:-Ti,gaps:[[-23.9,-22.3],[-15.6,-14]]},{x:Ti,gaps:[[-24,-22.4],[-15.4,-13.8]]}];for(const h of i){let d=wn;for(const[u,f]of[...h.gaps,[wn+16,wn+16]]){const m=Math.min(u,-11);if(m-d>.02&&(this.solidBox(this.group,"concrete",fn,le,m-d,h.x,le/2,(d+m)/2,t.brickWall,1.25,{cast:!1}),this.physics.addBox(h.x-fn/2,h.x+fn/2,0,le,d,m)),d=f,d>=-11)break}}const s=[[-Le,-24.9],[-23.3,-Ti],[Ti,22.9],[24.5,Le]];for(const[h,d]of s)this.solidBox(this.group,"concrete",d-h,le,fn,(h+d)/2,le/2,-19,t.concreteWall,2.2,{cast:!1}),this.physics.addBox(h,d,0,le,-19-fn/2,-19+fn/2);const o=[[-Le,hs[0][0]],[hs[0][1],hs[1][0]],[hs[1][1],hs[2][0]],[hs[2][1],Le]];for(const[h,d]of o){const u=d-h;u<=.01||(this.solidBox(this.group,"concrete",u,le,fn,(h+d)/2,le/2,-11,t.brickWall,1.25,{cast:!1}),this.physics.addBox(h,d,0,le,-11-fn/2,-11+fn/2))}const a=.24;this.decoBox(this.group,.05,a,21.9,-12.975,a/2,0,t.concreteWall,1.2),this.decoBox(this.group,.05,a,21.9,12.975,a/2,0,t.concreteWall,1.2),this.decoBox(this.group,25.9,a,.05,0,a/2,10.975,t.concreteWall,1.2),this.decoBox(this.group,.05,a,15.7,-Le+.025,a/2,-19,t.brickWall,1.2),this.decoBox(this.group,.05,a,15.7,Le-.025,a/2,-19,t.brickWall,1.2),this.decoBox(this.group,Le*2-.1,a,.05,0,a/2,wn+.025,t.brickWall,1.2);const c=.035,l=.006;for(const h of[-16.4,-21.6])this.decoBox(this.group,Le*2-.8,l,c,0,l/2,h,t.floorJoint,1);for(const h of[-23.2,-8.5,0,8.5,23.2])this.decoBox(this.group,c,l,15.4,h,l/2,-19.2,t.floorJoint,1);for(const h of[7,0,-7])this.decoBox(this.group,25.4,l,c,0,l/2,h,t.floorJoint,1)}buildInnerWalls(){const t=this.mats,e=fn,n=[[3.4,-13,-10.8],[3.4,-9.2,-1],[3.4,1,8.2],[3.4,9.8,13],[-3.4,-13,-10],[-3.4,-8.4,1.2],[-3.4,2.8,8.4],[-3.4,10,13]];for(const[s,o,a]of n){const c=a-o,l=(o+a)/2;this.solidBox(this.group,"concrete",c,le,e,l,le/2,s,t.concreteWall,2.4),this.physics.addBox(o,a,0,le,s-e/2,s+e/2)}const i=[[-4.6,3.4,7.4],[-4.6,8.8,11],[4.6,3.4,5.2],[4.6,6.8,11],[-3.2,-11,-8],[-3.2,-6.4,-3.4],[4.4,-11,-9.2],[4.4,-7.8,-3.4],[-3,-3.4,-1.2],[-3,.4,3.4],[4.2,-3.4,-2.2],[4.2,-.6,3.4]];for(const[s,o,a]of i){const c=a-o,l=(o+a)/2;this.solidBox(this.group,"concrete",e,le,c,s,le/2,l,t.concreteWall,2.4),this.physics.addBox(s-e/2,s+e/2,0,le,o,a)}}wallPanelX(t,e,n,i){const s=this.mats,o=n-e,a=(e+n)/2,c=1.12,l=.04,h=.04;this.solidBox(this.group,"plywood",o,c,h,a,l+c/2,t+i*(h/2),s.plywood,1.4,{cast:!1}),this.decoBox(this.group,o+.02,.075,.075,a,l+c+.035,t+i*.035,s.woodDark,.7,!0),this.decoBox(this.group,o+.01,.09,.022,a,l+.05,t+i*(h+.01),s.hazard,.5);const d=Math.max(2,Math.round(o/1.5)+1);for(let u=0;u<d;u++){const f=e+(u+.5)/d*o;this.decoBox(this.group,.08,c,.035,f,l+c/2,t+i*(h+.016),s.woodDark,.7)}}wallPanelZ(t,e,n,i){const s=this.mats,o=n-e,a=(e+n)/2,c=1.12,l=.04,h=.04;this.solidBox(this.group,"plywood",h,c,o,t+i*(h/2),l+c/2,a,s.plywood,1.4,{cast:!1}),this.decoBox(this.group,.075,.075,o+.02,t+i*.035,l+c+.035,a,s.woodDark,.7,!0),this.decoBox(this.group,.022,.09,o+.01,t+i*(h+.01),l+.05,a,s.hazard,.5);const d=Math.max(2,Math.round(o/1.5)+1);for(let u=0;u<d;u++){const f=e+(u+.5)/d*o;this.decoBox(this.group,.035,c,.08,t+i*(h+.016),l+c/2,f,s.woodDark,.7)}}buildWainscot(){this.wallPanelX(3.51,-9.14,-1.06,1),this.wallPanelX(3.51,1.06,8.14,1),this.wallPanelX(3.29,-9.1,-4.78,-1),this.wallPanelX(3.29,4.78,8.1,-1),this.wallPanelZ(-4.49,3.62,7.3,1),this.wallPanelZ(-4.49,8.9,10.9,1),this.wallPanelZ(4.49,3.62,5.1,-1),this.wallPanelZ(4.49,6.9,10.9,-1),this.wallPanelX(-3.29,-12.85,-10.1,1),this.wallPanelX(-3.29,-8.3,-3.2,1),this.wallPanelX(-3.29,2.95,8.3,1),this.wallPanelX(-3.29,10.1,12.8,1)}buildDoorFrames(){const t=this.mats;for(const e of Sv){const n=e.b-e.a,i=(e.a+e.b)/2;if(e.axis==="x"){this.solidBox(this.group,"metal",n+.14,.24,.27,i,2.54,e.pos,t.hazard,.62);for(const s of[e.a,e.b])this.solidBox(this.group,"metal",.075,2.44,.27,s,1.22,e.pos,t.hazard,.5,{cast:!1});this.solidBox(this.group,"metal",n,.008,.24,i,.004,e.pos,t.hazard,.4,{cast:!1,receive:!0}),this.solidBox(this.group,"concrete",n,le-2.66,fn,i,2.66+(le-2.66)/2,e.pos,t.concreteWall,2.4,{cast:!1})}else{this.solidBox(this.group,"metal",.27,.24,n+.14,e.pos,2.54,i,t.hazard,.62);for(const s of[e.a,e.b])this.solidBox(this.group,"metal",.27,2.44,.075,e.pos,1.22,s,t.hazard,.5,{cast:!1});this.solidBox(this.group,"metal",.24,.008,n,e.pos,.004,i,t.hazard,.4,{cast:!1,receive:!0}),this.solidBox(this.group,"concrete",fn,le-2.66,n,e.pos,2.66+(le-2.66)/2,i,t.concreteWall,2.4,{cast:!1})}}}addRubberMat(t,e,n,i){this.solidBox(this.group,"rubber",n,.012,i,t,.006,e,this.mats.rubberMat,.85,{cast:!1,receive:!0}),this.rubberRects.push({minX:t-n/2,maxX:t+n/2,minZ:e-i/2,maxZ:e+i/2})}addFloorLabel(t,e,n,i=1.7,s=0){const o=Rv(t),a=new tt(new Pe(i,i*.3125),new Qe({map:o,transparent:!0,depthWrite:!1,opacity:.62,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));a.position.set(e,.02,n),a.rotation.set(-Math.PI/2,0,s),a.renderOrder=1,a.raycast=()=>{},this.group.add(a);const c=new Ye(new T(e-i*.62,0,n-i*.62),new T(e+i*.62,.1,n+i*.62));this.trackZoneObject(a,this.zoneMaskForBounds(c))}buildFloorMarks(){this.addRubberMat(0,7.1,2.6,6.6),this.addRubberMat(-9.6,8.7,3.8,2.4),this.addRubberMat(8.8,6.1,7.6,1.9),this.addRubberMat(0,0,2,6.2),this.addRubberMat(8.1,-.4,3.4,2.2),this.addRubberMat(.7,-7.2,2.6,4.2),this.addFloorLabel("BAY 01",-2.55,8.6,1.55,.04),this.addFloorLabel("BAY 02",-8.5,6.55,1.5,-.05),this.addFloorLabel("BAY 03",8.7,8.55,1.5,.03),this.addFloorLabel("BAY 04",-8.5,2.72,1.45,.02),this.addFloorLabel("BAY 05",8.25,2.68,1.45,-.02),this.addFloorLabel("BAY 06",-8.6,-4.65,1.5,.02),this.addFloorLabel("BAY 07",2.2,-6.5,1.45,-.03),this.addFloorLabel("BAY 08",7.65,-5,1.45,.03);const t=this.decoBox(this.group,1.5,.006,1.15,2.72,.005,8.2,this.mats.hazard,.5);t.rotation.y=-.55,this.buildCladding(),this.buildProps(),this.buildOverhead(),this.buildLamps(),this.buildExitDoors(),this.buildSignage()}addCladding(t,e,n,i,s,o=.04,a=2.74){const c=a-o,l=new Pe(s,c),h=l.getAttribute("uv");for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*(s/1.15),h.getY(u)*(c/1.15));h.needsUpdate=!0;const d=new tt(l,this.mats.rubberClad);t==="z"?(d.position.set(i,o+c/2,e+n*.014),d.rotation.y=n===1?0:Math.PI):(d.position.set(e+n*.014,o+c/2,i),d.rotation.y=n===1?Math.PI/2:-Math.PI/2),this.group.add(d),this.addSolid(d,"rubber",!1,!0),t==="z"?(this.decoBox(this.group,s+.05,.055,.036,i,a+.03,e+n*.032,this.mats.steel,.6),this.decoBox(this.group,s+.05,.05,.036,i,o-.022,e+n*.032,this.mats.steel,.6)):(this.decoBox(this.group,.036,.055,s+.05,e+n*.032,a+.03,i,this.mats.steel,.6),this.decoBox(this.group,.036,.05,s+.05,e+n*.032,o-.022,i,this.mats.steel,.6))}buildCladding(){this.addCladding("x",-13,1,8.65,4.3),this.addCladding("x",13,-1,5.6,4.4),this.addCladding("x",-13,1,1,4),this.addCladding("x",13,-1,-1,4),this.addCladding("x",-13,1,-6,4),this.addCladding("x",13,-1,-8.6,4),this.addCladding("z",-11,1,.9,3.2),this.addCladding("x",4.09,-1,.9,2.8)}addCrate(t,e,n,i,s,o,a=0,c=!1){const l=this.mats,h=new jt;h.position.set(t,a,e),h.rotation.y=o,this.group.add(h),this.solidBox(h,"plywood",n,i,s,0,i/2,0,c?l.plywoodPainted:l.plywood,1.35,{cast:!0});const d=.075;for(const m of[-1,1])for(const x of[-1,1])this.decoBox(h,d,i+.014,d,m*(n/2-d/2+.014),i/2,x*(s/2-d/2+.014),l.woodDark,.7,!0);for(const m of[.04,i-.04]){for(const x of[-1,1])this.decoBox(h,n+.032,.075,.035,0,m,x*(s/2+.012),l.woodDark,.7);for(const x of[-1,1])this.decoBox(h,.035,.075,s+.032,x*(n/2+.012),m,0,l.woodDark,.7)}const u=Math.atan2(i-.2,n-.2),f=this.decoBox(h,Math.hypot(n-.2,i-.2)+.04,.07,.03,0,i/2,s/2+.027,l.woodDark,.7);f.rotation.z=c?u:-u,this.decoBox(h,.16,.075,.012,n/2-.18,i*.64,s/2+.047,l.hazard,.35),this.addRotatedCollider(t,e,n,s,o,a,a+i)}addBarricade(t,e,n,i=1.8,s=1.04){const o=this.mats,a=new jt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);const c=.085,l=.085;this.solidBox(a,"plywood",i,s,l,0,c+s/2,0,o.plywoodPainted,1.25,{cast:!0}),this.decoBox(a,i+.08,.075,.125,0,c+s+.032,0,o.woodDark,.7,!0);for(const h of[-1,1])for(const d of[-.36,.36])this.decoBox(a,.085,s,.028,d*i,c+s/2,h*(l/2+.014),o.woodDark,.6);for(const h of[-1,1]){const d=h*(i/2-.2);this.solidBox(a,"plywood",.12,.075,.78,d,.0375,0,o.woodDark,.7,{cast:!1});for(const u of[-1,1])this.strut(a,new T(d,.07,u*.34),new T(d,c+.82,u*(l/2+.02)),.07,.055,o.woodDark)}this.decoBox(a,i*.84,.075,.012,0,c+.16,l/2+.008,o.hazard,.45),this.addRotatedCollider(t,e,i+.04,.42,n,0,c+s)}addTireStack(t,e,n,i){const s=new jt;s.position.set(t,0,e),this.group.add(s);for(let a=0;a<n;a++){const c=new tt(this.tireGeometry,this.mats.tire);c.rotation.order="YXZ",c.rotation.set(Math.PI/2,this.hash(i,a)*Math.PI*2,0);const l=(this.hash(i+3,a)-.5)*.075*(a>0?1:.3),h=(this.hash(i+9,a)-.5)*.075*(a>0?1:.3);c.position.set(l,.132+a*.232,h),s.add(c),this.addSolid(c,"rubber",!0,!0)}const o=.132+(n-1)*.232+.13;this.physics.addBox(t-.45,t+.45,0,o,e-.45,e+.45)}addDrum(t,e,n,i=0){const s=this.mats,o=n==="blue"?s.drumBlue:s.drumRed,a=new jt;a.position.set(t,0,e),a.rotation.y=i,this.group.add(a);const c=new tt(new ce(.29,.29,.88,22,1),o);c.position.y=.44,a.add(c),this.addSolid(c,"metal",!0,!0);for(const l of[.27,.61]){const h=new tt(new An(.294,.012,6,26),s.steel);h.rotation.x=Math.PI/2,h.position.y=l,a.add(h)}for(const l of[.008,.878]){const h=new tt(new ce(.3,.3,.02,22),s.steel);h.position.y=l,a.add(h)}this.physics.addBox(t-.27,t+.27,0,.9,e-.27,e+.27)}addColumn(t,e){const n=this.mats;this.solidBox(this.group,"concrete",.46,le,.46,t,le/2,e,n.concreteWall,2,{cast:!0}),this.physics.addBox(t-.23,t+.23,0,le,e-.23,e+.23),this.decoBox(this.group,.474,.3,.474,t,.17,e,n.hazard,.42),this.decoBox(this.group,.5,.085,.5,t,2.46,e,n.darkSteel,.6),this.decoBox(this.group,.5,.085,.5,t,le-.06,e,n.darkSteel,.6)}buildProps(){const t=[[-8.9,10],[6.6,9.6],[-9,-2.4],[11.2,-2.4],[-6.2,-6.2],[-10.6,-9.4],[-1,-9.55],[3,-6.6],[6,-9.7],[9.9,1.6]];for(const[e,n]of t)this.addColumn(e,n);this.addCrate(3.72,9.92,1,.8,.9,.12,0,!1),this.addCrate(3.7,9.98,.72,.52,.66,-.18,.8,!0),this.addCrate(6.1,4.25,1,.85,.85,-.08,0,!0),this.addCrate(11.8,6.8,.9,.8,.9,.3,0,!1),this.addCrate(-12.2,10.2,1.1,.9,.9,.05,0,!1),this.addCrate(-12.25,2.72,.95,.8,.8,-.06,0,!0),this.addCrate(12.14,2.55,1,.85,.85,.06,0,!1),this.addCrate(-4.6,-4.35,.95,.85,.85,.1,0,!1),this.addCrate(-2.4,-9.95,.95,.8,.85,-.12,0,!0),this.addCrate(5.3,-4.5,1,.85,.85,.15,0,!0),this.addBarricade(-3.05,6.35,.18),this.addBarricade(-8.2,7.2,-.22),this.addBarricade(7.4,7.3,-.35),this.addBarricade(-7,1.55,-.15),this.addBarricade(7.05,.85,.28),this.addBarricade(-6.6,-7.9,.25),this.addBarricade(-.95,-6.3,-.18),this.addBarricade(6.4,-7.9,-.3),this.addTireStack(-3.95,9.9,4,1),this.addTireStack(-6.1,4.25,4,2),this.addTireStack(11.15,9.95,4,3),this.addTireStack(12.05,9.55,3,4),this.addTireStack(-10.4,-2.55,4,5),this.addTireStack(11.6,2.42,4,6),this.addTireStack(3.45,-9.9,3,7),this.addTireStack(-12.1,-10.15,4,8),this.addTireStack(11.55,-10.1,4,9),this.addDrum(3.95,7.15,"blue",.3),this.addDrum(-12.3,4.1,"red",.8),this.addDrum(-4.3,-10.32,"blue",.1),this.addDrum(12.1,1.35,"red",.5)}buildOverhead(){const t=this.mats,e=new ke(26.2,.075,.075),n=new ke(.055,.38,.055),i=new ke(2.12,.045,.045),s=Math.atan2(.35,2);for(const f of[-8.4,-2.2,4.6,8.9]){const m=new tt(e,t.steel);m.position.set(0,3.05,f),this.group.add(m);const x=new tt(e,t.steel);x.position.set(0,3.47,f),this.group.add(x);for(let g=0;g<=13;g++){const p=new tt(n,t.steel);p.position.set(-13+g*2,3.26,f),this.group.add(p)}for(let g=0;g<13;g++){const p=new tt(i,t.steel);p.position.set(-13+g*2+1,3.26,f),p.rotation.z=g%2===0?s:-s,this.group.add(p)}}for(const f of[-10.5,-5.2,0,5.2,10.5])this.decoBox(this.group,.085,.085,21.9,f,3.505,0,t.darkSteel);this.decoBox(this.group,.64,.36,21.4,10.95,3.18,.35,t.galvanized);for(let f=-9.6;f<=10.41;f+=2.5)this.decoBox(this.group,.68,.4,.055,10.95,3.18,f,t.darkSteel);for(const f of[-9,-4.2,.5,5.4,9.8])for(const m of[-1,1])this.decoBox(this.group,.025,.2,.05,10.95+m*.335,3.44,f,t.darkSteel);const o=new tt(new ce(.19,.19,21.6,16),t.galvanized);o.rotation.x=Math.PI/2,o.position.set(-11.55,3.28,0),this.group.add(o);for(const f of[-8,-3,2.2,7])this.decoBox(this.group,.48,.04,.08,-11.55,3.53,f,t.darkSteel);const a=In("red",1,1,8),c=new Nt({map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,roughness:1,metalness:.45,envMap:this.env,envMapIntensity:.4}),l=new tt(new ce(.07,.07,25.6,12),c);l.rotation.z=Math.PI/2,l.position.set(0,3.2,9.4),this.group.add(l);for(const f of[-10.5,-5.2,0,5.2,10.5])this.decoBox(this.group,.05,.26,.2,f,3.4,9.4,t.darkSteel);const h=In("green",1,1,8),d=new Nt({map:h.map,normalMap:h.normalMap,roughnessMap:h.roughnessMap,roughness:1,metalness:.4,envMap:this.env,envMapIntensity:.35}),u=new tt(new ce(.055,.055,21.7,12),d);u.rotation.x=Math.PI/2,u.position.set(-12.55,3.3,0),this.group.add(u),this.decoBox(this.group,25.7,.06,1,0,2.56,-10.42,t.catwalk,.7);for(let f=-12.4;f<=12.41;f+=2.48)this.decoBox(this.group,.05,.86,.05,f,3.02,-9.95,t.darkSteel),this.decoBox(this.group,.05,.05,.92,f,2.505,-10.46,t.darkSteel),this.strut(this.group,new T(f,2.18,-10.92),new T(f,2.52,-10.3),.06,.055,t.darkSteel);this.decoBox(this.group,25.8,.05,.05,0,3.44,-9.95,t.steel),this.decoBox(this.group,25.8,.04,.04,0,3.05,-9.95,t.steel),this.decoBox(this.group,25.7,.13,.03,0,2.54,-9.92,t.darkSteel);for(const f of[12.48,12.8])this.decoBox(this.group,.05,2.56,.05,f,1.33,-9.85,t.darkSteel);for(let f=.32;f<=2.5;f+=.3){const m=new tt(new ce(.018,.018,.32,8),t.steel);m.rotation.z=Math.PI/2,m.position.set(12.64,f,-9.85),this.group.add(m)}}addLamp(t,e,n,i,s,o,a=0){const c=this.mats,l=new jt;l.position.set(t,le,e),this.group.add(l);const h=new tt(new ce(.018,.018,.5,8),c.darkSteel);h.position.y=-.25,l.add(h);const d=new tt(new ce(.085,.11,.05,14),c.darkSteel);d.position.y=-.025,l.add(d);const u=new tt(new ce(.085,.315,.25,22,1,!0),c.lampShade);u.position.y=-.62,l.add(u);const f=new tt(new ce(.062,.085,.075,16),c.lampShade);f.position.y=-.49,l.add(f);const m=new tt(new An(.315,.011,6,26),c.darkSteel);m.rotation.x=Math.PI/2,m.position.y=-.745,l.add(m);const x=new Nt({color:2368030,emissive:new Mt(n),emissiveIntensity:3.2,roughness:.35,metalness:0}),g=new tt(new zl(.07,16,12),x);g.position.y=-.71,l.add(g);for(let R=0;R<6;R++){const L=R/6*Math.PI*2;this.strut(l,new T(Math.cos(L)*.2,-.75,Math.sin(L)*.2),new T(Math.cos(L)*.075,-.875,Math.sin(L)*.075),.009,.009,c.darkSteel)}const p=new tt(this.cageRingGeometry,c.darkSteel);p.rotation.x=Math.PI/2,p.position.y=-.79,l.add(p);const _=new tt(new An(.08,.007,5,18),c.darkSteel);_.rotation.x=Math.PI/2,_.position.y=-.875,l.add(_);const y=new Ui({map:this.glowTex,color:n,transparent:!0,opacity:.3,depthWrite:!1,blending:mn}),v=new xs(y);v.scale.set(1.5,1.5,1),v.position.y=-.72,l.add(v);const E=new Ye(new T(t-.55,.2,e-.55),new T(t+.55,le,e+.55)),A=this.zoneMaskForBounds(E);this.trackZoneObject(l,A),this.lamps.push({root:l,bulb:g,bulbMat:x,glowMat:y,glow:v,color:new Mt(n),base:i,mode:s,seed:o,sway:a,phase:o*3.1,f:1,zoneMask:A})}buildLamps(){this.addLamp(.25,6.2,16767404,11.5,0,1.1),this.addLamp(-8.6,7.5,16765600,10.5,2,2.3,.012),this.addLamp(8.7,7.3,15002868,10.5,1,3.7),this.addLamp(-8.2,.4,16767406,9,0,4.4,.01),this.addLamp(8.2,.3,15265782,10,2,5.9),this.addLamp(-8,-7.3,16764828,9.5,1,6.2,.008),this.addLamp(.9,-7,14542834,8.5,0,7.6),this.addLamp(8.5,-7.2,16766630,10.5,2,8.8)}addExitDoor(t,e,n){const i=this.mats,s=new jt;s.position.set(t,0,e),s.rotation.y=n===1?0:Math.PI,this.group.add(s);for(const h of[-1,1]){this.decoBox(s,.12,2.34,.15,h*1.14,1.17,.065,i.darkSteel,.6),this.solidBox(s,"metal",1.04,2.2,.07,h*.525,1.1,.075,i.doorPaint,1,{cast:!1}),this.decoBox(s,.96,.24,.012,h*.525,.2,.117,i.steel,.5),this.decoBox(s,.96,.035,.012,h*.525,1.98,.117,i.steel,.5);const d=new tt(new ce(.026,.026,.86,10),i.steel);d.rotation.z=Math.PI/2,d.position.set(h*.525,1.07,.19),s.add(d);for(const m of[-.34,.34])this.decoBox(s,.045,.085,.1,h*.525+m,1.07,.145,i.darkSteel,.4);const u=new Nt({color:791574,roughness:.16,metalness:.35,emissive:1454116,emissiveIntensity:.55,envMap:this.env,envMapIntensity:.7}),f=new tt(new Pe(.2,.52),u);f.position.set(h*.525,1.62,.114),s.add(f)}this.decoBox(s,2.36,.16,.16,0,2.3,.065,i.darkSteel,.6),this.decoBox(s,.024,2.2,.014,0,1.1,.113,i.darkSteel,.4);const o=new Qe({map:this.exitTexture,color:new Mt(2,2,2),toneMapped:!1}),a=new tt(new Pe(1.15,.36),o);a.position.set(0,2.72,.03),s.add(a);const c=new xs(new Ui({map:this.glowTex,color:4063110,transparent:!0,opacity:.22,depthWrite:!1,blending:mn}));c.scale.set(1.9,.95,1),c.position.set(0,2.72,.05),s.add(c);const l=new Ye(new T(t-1.3,0,e-.35),new T(t+1.3,2.9,e+.35));this.trackZoneObject(s,this.zoneMaskForBounds(l))}buildExitDoors(){this.addExitDoor(0,11,-1),this.addExitDoor(.9,-11,1)}addSignPlane(t,e,n,i,s,o,a){const c=new Nt({map:t,roughness:.78,metalness:.18,emissive:new Mt(16777215),emissiveMap:t,emissiveIntensity:.1,envMap:this.env,envMapIntensity:.2}),l=new tt(new Pe(e,n),c);l.position.set(i,s,o),l.rotation.y=a,this.group.add(l);const h=Math.max(e,n)*.55,d=new Ye(new T(i-h,s-n/2,o-h),new T(i+h,s+n/2,o+h));this.trackZoneObject(l,this.zoneMaskForBounds(d))}buildSignage(){this.addSignPlane(Ve("KILLHOUSE // 03","LIVE FIRE RANGE  ·  BAY 01","#d8b258"),2.3,.72,0,3.02,3.526,0),this.addSignPlane(Ve("RESTRICTED","AUTHORIZED PERSONNEL ONLY","#d65a3a"),1.5,.5,4.476,1.95,8.9,-Math.PI/2),this.addSignPlane(Ve("DEEP RANGE","BAYS 06  ·  07  ·  08","#d8b258"),2,.64,2,3,-3.276,0)}buildDeepRange(){this.buildDeepMarks(),this.buildDeepCladding(),this.buildDeepProps(),this.buildDeepOverhead(),this.buildDeepLamps(),this.buildDeepSigns()}buildDeepMarks(){this.addRubberMat(0,-12.55,21,1.5),this.addRubberMat(-4,-14.9,2.4,2.6),this.addRubberMat(4,-14.9,2.4,2.6);for(const t of[-7.9,-2.65,2.65,7.9])this.decoBox(this.group,.07,.005,6.6,t,.0025,-15.8,this.mats.laneLine,1);for(const t of[-17.6,-21.4,-25.2])this.decoBox(this.group,15.9,.005,.05,0,.0025,t,this.mats.laneLine,1);this.addFloorLabel("BAY 09",-9.3,-13.5,1.5,.03),this.addFloorLabel("BAY 10",.4,-13.5,1.5,-.02),this.addFloorLabel("BAY 11",9.4,-13.5,1.5,.02),this.addFloorLabel("DEEP RANGE",0,-16.55,3,0),this.addFloorLabel("10 M",-11.2,-17.9,1.2,0),this.addFloorLabel("20 M",11.2,-21.7,1.2,0),this.addFloorLabel("25 M",0,-25.1,1.5,0)}buildDeepCladding(){const t=this.mats;this.addCladding("z",wn,1,0,33.2,.16,3.3);const e=this.decoBox(this.group,33.2,.065,1.7,0,.45,-26,t.darkSteel,2.2,!0);e.rotation.x=.55,this.physics.addBox(-16.6,16.6,0,.9,-26.85,-25.2),this.decoBox(this.group,33.2,.14,.03,0,3.41,wn+.185,t.hazard,.6)}addFiringBench(t,e,n){const i=this.mats,s=new jt;s.position.set(t,0,e),this.group.add(s);const o=.98;this.solidBox(s,"plywood",n,.05,.62,0,o-.025,0,i.plywoodPainted,1.2,{cast:!0}),this.decoBox(s,n+.04,.06,.03,0,o-.03,.32,i.woodDark,.6,!0),this.decoBox(s,n+.04,.06,.03,0,o-.03,-.32,i.woodDark,.6,!0);for(const a of[-1,1]){for(const c of[-1,1])this.decoBox(s,.055,o-.05,.055,a*(n/2-.1),(o-.05)/2,c*.26,i.darkSteel,.5,!0);this.decoBox(s,.04,.04,.56,a*(n/2-.1),.16,0,i.darkSteel,.5)}this.solidBox(s,"plywood",n-.24,.035,.5,0,.18,0,i.plywood,1.1,{cast:!1}),this.physics.addBox(t-n/2,t+n/2,0,o,e-.33,e+.33)}buildDeepProps(){const t=this.mats,e=[[-11.3,-13.5],[11.3,-13.5],[-11.3,-24.4],[11.3,-24.4],[-15.9,-19],[15.9,-19]];for(const[n,i]of e)this.addColumn(n,i);this.addFiringBench(-3.9,-13.25,2.8),this.addFiringBench(4.1,-13.25,2.6),this.addAmmoCan(this.group,-4.55,1.005,-13.2,.12),this.addAmmoCan(this.group,-4.2,1.005,-13.08,-.22),this.addAmmoCan(this.group,-4.4,1.219,-13.2,.05),this.addAmmoCan(this.group,4.55,1.005,-13.18,.18),this.addAmmoCan(this.group,3.7,1.005,-13.3,-.1),this.decoBox(this.group,.5,.045,.36,3.14,1.028,-13.3,t.woodDark,.5,!0),this.addAmmoCan(this.group,-4.95,0,-13.64,.3),this.addAmmoCan(this.group,-4.6,0,-13.66,-.15),this.addAmmoCan(this.group,4.92,0,-13.68,.2),this.addBarricade(-2.75,-15,Math.PI/2,2.5,1.02),this.addBarricade(2.75,-15,Math.PI/2,2.5,1.02),this.addBarricade(-8.2,-19.8,.12,2),this.addBarricade(8.4,-19.2,-.1,2),this.addCrate(13.5,-14,1,.85,.9,.16,0,!1),this.addCrate(13.42,-14.06,.72,.52,.66,-.2,.85,!0),this.addCrate(-13.6,-16.1,.95,.8,.85,-.1,0,!0),this.addDrum(-13.2,-12.5,"red",.4),this.addDrum(13.1,-23.3,"blue",.7),this.addDrum(-13.3,-21.6,"blue",.15),this.addTireStack(13.6,-12.6,3,21),this.addTireStack(-13.5,-24.5,4,22),this.addTireStack(12.5,-24.7,3,23)}buildDeepOverhead(){const t=this.mats,e=new ke(Ti*2-.4,.075,.075),n=new ke(.055,.38,.055),i=new ke(2.12,.045,.045),s=Math.atan2(.35,2);for(const h of[-14.8,-19.6,-24.4]){const d=new tt(e,t.steel);d.position.set(0,3.05,h),this.group.add(d);const u=new tt(e,t.steel);u.position.set(0,3.47,h),this.group.add(u);for(let f=0;f<=17;f++){const m=new tt(n,t.steel);m.position.set(-16+f*2,3.26,h),this.group.add(m)}for(let f=0;f<17;f++){const m=new tt(i,t.steel);m.position.set(-16+f*2+1,3.26,h),m.rotation.z=f%2===0?s:-s,this.group.add(m)}}for(const h of[-15.2,-10.4,-5.2,0,5.2,10.4,15.2])this.decoBox(this.group,.085,.085,15.6,h,3.505,-19,t.darkSteel);this.decoBox(this.group,.64,.36,14.6,14.4,3.18,-19,t.galvanized);for(let h=-25.8;h<=-12.21;h+=2.4)this.decoBox(this.group,.68,.4,.055,14.4,3.18,h,t.darkSteel);for(const h of[-24.6,-19.6,-14.6])for(const d of[-1,1])this.decoBox(this.group,.025,.2,.05,14.4+d*.335,3.44,h,t.darkSteel);const o=new tt(new ce(.19,.19,15.4,16),t.galvanized);o.rotation.x=Math.PI/2,o.position.set(-15.3,3.28,-19),this.group.add(o);for(const h of[-24,-19,-14])this.decoBox(this.group,.48,.04,.08,-15.3,3.53,h,t.darkSteel);const a=In("red",1,1,8),c=new Nt({map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,roughness:1,metalness:.45,envMap:this.env,envMapIntensity:.4}),l=new tt(new ce(.07,.07,Ti*2-.6,12),c);l.rotation.z=Math.PI/2,l.position.set(0,3.22,-26.55),this.group.add(l);for(const h of[-13.5,-6.8,0,6.8,13.5])this.decoBox(this.group,.05,.3,.2,h,3.4,-26.55,t.darkSteel);for(const h of[-12.9,-17.2]){const d=new tt(new ce(.022,.022,Ti*2-1.2,8),t.darkSteel);d.rotation.z=Math.PI/2,d.position.set(0,3.42,h),this.group.add(d)}}buildDeepLamps(){this.addLamp(-9.4,-16.6,16769211,11,0,9.1),this.addLamp(0,-15.2,15134197,10,1,10.3),this.addLamp(9.3,-17.2,16767408,11,2,11.4),this.addLamp(0,-22.6,16766632,12,0,12.6)}buildDeepSigns(){this.addSignPlane(Ve("DEEP RANGE","25 METRE STEEL LANE  ·  LIVE FIRE","#d8b258"),2.6,.72,8.75,3.04,-11.12,Math.PI),this.addSignPlane(Ve("BAY 09","DEEP RANGE ACCESS","#d8b258"),1.6,.5,-9.1,3,-11.12,Math.PI),this.addSignPlane(Ve("BAY 10","10 M  ·  20 M  ·  25 M","#d8b258"),1.6,.5,-16.95,2.1,-15.6,Math.PI/2),this.addSignPlane(Ve("DANGER","MUZZLE DOWNRANGE AT ALL TIMES","#d65a3a"),1.7,.5,16.95,2.1,-16.4,-Math.PI/2),this.addSignPlane(Ve("DEEP RANGE","THROUGH THE NORTH DOORS","#d8b258"),1.6,.46,2.9,2.36,-10.875,0),this.addExitDoor(-15.35,-11.115,-1)}ammoStencilMat=null;getAmmoStencil(){return this.ammoStencilMat||(this.ammoStencilMat=new Nt({map:Cv(),transparent:!0,roughness:.86,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.ammoStencilMat}addAmmoCrate(t,e,n,i=!0){const s=this.mats,o=new jt;o.position.set(t,0,e),o.rotation.y=n,this.group.add(o);const a=.94,c=.56,l=.08,h=.42;for(const m of[-1,1])this.decoBox(o,.1,l,c-.06,m*(a/2-.16),l/2,0,s.woodDark,.5);this.solidBox(o,"plywood",a,h,c,0,l+h/2,0,s.ammoCrate,1.1,{cast:!0}),this.decoBox(o,a+.04,.05,c+.04,0,l+h+.025,0,s.ammoCrate,1.1,!0);for(const m of[-1,1])this.decoBox(o,a+.05,.035,.04,0,l+h+.066,m*(c/2-.08),s.woodDark,.6,!0);for(const m of[-1,1]){for(const x of[-1,1])this.decoBox(o,.07,h+.03,.012,m*(a/2-.035),l+h/2,x*(c/2+.007),s.darkSteel,.4);this.decoBox(o,.075,.085,.02,m*.26,l+h-.012,c/2+.012,s.steel,.4),this.decoBox(o,.03,.09,.2,m*(a/2+.016),l+h*.62,0,s.woodDark,.4)}const d=this.getAmmoStencil(),u=new tt(new Pe(.76,.285),d);u.position.set(0,l+h/2+.005,c/2+.013),o.add(u);const f=new tt(new Pe(.76,.285),d);f.rotation.x=-Math.PI/2,f.position.set(0,l+h+.053,.01),o.add(f),this.decoBox(o,.075,.05,.02,-a/2+.105,l+h-.085,c/2+.016,s.darkSteel,.4),this.decoBox(o,.036,.022,.014,-a/2+.105,l+h-.085,c/2+.03,s.ammoLed,.4),this.addRotatedCollider(t,e,a+.06,c+.06,n,0,l+h+.08),i&&this.ammoCrates.push({x:t,z:e})}addAmmoCan(t,e,n,i,s){const o=this.mats,a=new jt;a.position.set(e,n,i),a.rotation.y=s,t.add(a),this.decoBox(a,.3,.17,.15,0,.085,0,o.oliveMetal,.4),this.decoBox(a,.31,.028,.16,0,.184,0,o.oliveMetal,.4),this.decoBox(a,.13,.022,.035,0,.208,0,o.darkSteel,.4),this.decoBox(a,.045,.06,.018,.07,.175,.083,o.steel,.4)}addShelving(t,e,n,i,s){const o=this.mats,a=new jt;a.position.set(t,0,e),a.rotation.y=n,this.group.add(a);const c=.52,l=2.05;for(const d of[-1,1]){for(const u of[-1,1])this.decoBox(a,.055,l,.055,d*(i/2-.03),l/2,u*(c/2-.03),o.darkSteel,.5);this.decoBox(a,.03,.04,c,d*(i/2-.03),.35,0,o.darkSteel,.5)}const h=[.2,.76,1.32,1.86];for(let d=0;d<h.length;d++){const u=h[d];this.decoBox(a,i-.06,.035,c-.04,0,u,0,o.galvanized,.8);const f=Math.max(2,Math.floor((i-.2)/.44));for(let m=0;m<f;m++){const x=this.hash(s+d*7,m*3.1),g=-i/2+.28+m*(i-.56)/Math.max(1,f-1);if(x<.55)this.addAmmoCan(a,g,u+.018,.02,(this.hash(s,m)-.5)*.4),x<.22&&this.addAmmoCan(a,g+.02,u+.232,0,(this.hash(s+2,m)-.5)*.35);else if(x<.86){const p=.32+this.hash(s+4,m)*.1,_=.2+this.hash(s+5,m)*.12;this.decoBox(a,p,_,.3,g,u+.018+_/2,.01,o.plywood,.7)}}}this.addRotatedCollider(t,e,i,c+.04,n,0,l)}addLockerBank(t,e,n,i){const s=this.mats,o=new jt;o.position.set(t,0,e),o.rotation.y=n,this.group.add(o);const a=.45,c=a*i,l=.48,h=1.92;this.decoBox(o,c+.02,.08,l,0,.04,0,s.darkSteel,.5),this.solidBox(o,"metal",c,h-.08,l,0,.08+(h-.08)/2,0,s.doorPaint,1,{cast:!0});for(let d=0;d<=i;d++)this.decoBox(o,.014,h-.16,.014,-c/2+d*a,.08+(h-.08)/2,l/2+.007,s.darkSteel,.4);for(let d=0;d<i;d++){const u=-c/2+a*(d+.5);for(let f=0;f<3;f++)this.decoBox(o,.24,.014,.01,u,1.52+f*.045,l/2+.006,s.darkSteel,.4);this.decoBox(o,.03,.13,.03,u+a*.3,1.02,l/2+.016,s.steel,.4),this.decoBox(o,.06,.045,.01,u,1.71,l/2+.006,s.hazard,.3)}this.decoBox(o,c+.04,.03,l+.04,0,h+.015,0,s.darkSteel,.5),this.addRotatedCollider(t,e,c+.02,l+.02,n,0,h)}addPallet(t,e,n,i){const s=this.mats,o=new jt;o.position.set(t,0,e),o.rotation.y=n,this.group.add(o);for(const c of[-.42,0,.42])this.decoBox(o,1.06,.05,.09,0,.025,c,s.woodDark,.5);for(let c=0;c<6;c++)this.decoBox(o,.11,.03,1.06,-.46+c*.184,.065,0,s.plywood,.8);let a=.08;if(i==="ammo"){for(let c=0;c<3;c++)for(let l=0;l<3;l++){const h=-.36+c*.36,d=-.3+l*.3;this.addAmmoCan(o,h,.08,d,(c+l)%2===0?.05:-.08),(c+l)%2===0&&this.addAmmoCan(o,h,.08+.214,d,.03)}a=.08+.43}else i==="crates"&&(this.addCrate(t-.27,e-.27,.5,.4,.48,n+.04,.08,!0),this.addCrate(t+.27,e-.27,.5,.4,.48,n-.05,.08,!1),this.addCrate(t-.27,e+.27,.5,.4,.48,n+.07,.08,!1),this.addCrate(t+.27,e+.27,.5,.4,.48,n-.03,.08,!0),this.addCrate(t-.02,e+.02,.5*.92,.4*.9,.48*.92,n+.18,.08+.4,!0),a=.08+.4*1.9);this.addRotatedCollider(t,e,1.08,1.08,n,0,a)}addWorkbench(t,e,n,i){const s=this.mats,o=new jt;o.position.set(t,0,e),o.rotation.y=n,this.group.add(o);const a=.92;this.solidBox(o,"plywood",i,.06,.72,0,a-.03,0,s.plywood,1.2,{cast:!0}),this.decoBox(o,i+.04,.05,.76,0,a-.055,0,s.darkSteel,.6,!0);for(const l of[-1,1])for(const h of[-1,1])this.decoBox(o,.06,a-.06,.06,l*(i/2-.12),(a-.06)/2,h*.3,s.darkSteel,.5,!0);this.decoBox(o,i-.3,.04,.06,0,.2,.29,s.darkSteel,.5),this.solidBox(o,"plywood",i-.28,.035,.6,0,.24,0,s.plywoodPainted,1.1,{cast:!1});const c=Math.max(2,Math.floor(i/.8));for(let l=0;l<c;l++){const h=-i/2+.45+l*.72;if(h>i/2-.3)break;this.decoBox(o,.44,.2,.44,h,.36,.02,s.plywoodPainted,.8)}this.decoBox(o,.16,.12,.22,i/2-.36,a+.06,.06,s.steel,.4,!0),this.decoBox(o,.1,.05,.1,i/2-.36,a+.055,.22,s.darkSteel,.4),this.addAmmoCan(o,-i/2+.42,a,.02,.12),this.addAmmoCan(o,-i/2+.76,a,-.05,-.1),this.addAmmoCan(o,-i/2+.58,a+.214,.02,.04),this.decoBox(o,i-.12,.78,.025,0,a+.44,-.34,s.plywoodPainted,.9),this.decoBox(o,i-.02,.05,.04,0,a+.86,-.34,s.woodDark,.5),this.addRotatedCollider(t,e,i,.82,n,0,a+.1)}addToolChest(t,e,n){const i=this.mats,s=new jt;s.position.set(t,0,e),s.rotation.y=n,this.group.add(s),this.solidBox(s,"metal",.62,.86,.46,0,.14+.43,0,i.drumRed,.9,{cast:!0});for(let o=0;o<4;o++)this.decoBox(s,.56,.16,.02,0,.26+o*.2,.235,i.drumRed,.7),this.decoBox(s,.3,.022,.03,0,.32+o*.2,.25,i.steel,.4);for(const o of[-1,1])for(const a of[-1,1]){const c=new tt(new ce(.05,.05,.04,10),i.darkSteel);c.rotation.z=Math.PI/2,c.position.set(o*.24,.05,a*.16),s.add(c)}this.decoBox(s,.66,.03,.5,0,.14+.86+.015,0,i.darkSteel,.6),this.addAmmoCan(s,-.12,.14+.86+.03,.02,.08),this.addRotatedCollider(t,e,.66,.5,n,0,1.05)}addExtinguisher(t,e,n,i){const s=this.mats,o=new jt;o.position.set(t,e,n),o.rotation.y=i,this.group.add(o),this.decoBox(o,.16,.36,.03,0,-.06,.015,s.darkSteel,.4);const a=new tt(new ce(.065,.065,.34,12),s.drumRed);a.position.set(0,-.05,.095),o.add(a),this.decoBox(o,.05,.09,.05,0,.16,.095,s.darkSteel,.4),this.decoBox(o,.13,.025,.03,.02,.2,.095,s.darkSteel,.4);const c=new tt(new ce(.012,.012,.3,6),s.woodDark);c.position.set(.085,-.02,.1),c.rotation.z=.18,o.add(c)}buildWingSigns(){this.addSignPlane(Ve("AMMO STORAGE","RESERVE AMMUNITION","#d8b258"),1.5,.44,-16.86,3,-14.8,Math.PI/2),this.addSignPlane(Ve("GEAR STORE","PPE  ·  RANGE KITS","#9fb1bb"),1.5,.44,-16.86,3,-23.1,Math.PI/2),this.addSignPlane(Ve("ARMORY","WEAPONS  ·  SERVICE","#d8b258"),1.5,.44,16.86,3,-14.6,-Math.PI/2),this.addSignPlane(Ve("TARGET STORE","STEEL  ·  STANDS","#9fb1bb"),1.5,.44,16.86,3,-23.2,-Math.PI/2),this.addSignPlane(Ve("AMMO STORAGE","NO OPEN FLAME  ·  LIVE ORDNANCE","#d8b258",!0),2,.6,-28.93,2.72,-14.7,Math.PI/2),this.addSignPlane(Ve("GEAR STORE","PPE  ·  LOAD-BEARING  ·  RANGE KIT","#9fb1bb"),2,.6,-21.3,2.74,-26.93,0),this.addSignPlane(Ve("ARMORY","WEAPON ISSUE  ·  CLEANING STATION","#d8b258"),2,.6,28.93,2.74,-16.9,-Math.PI/2),this.addSignPlane(Ve("TARGET STORE","STEEL PLATES  ·  STANDS  ·  STORES","#9fb1bb"),2,.6,28.93,2.74,-25.6,-Math.PI/2)}buildWingOverhead(){const t=this.mats;for(const e of[-1,1]){const n=e*23;for(const o of[-13.4,-16.1,-20.6,-23.4,-26])this.decoBox(this.group,11.4,.14,.075,n,3.3,o,t.darkSteel);const i=new tt(new ce(.04,.04,15.4,10),t.drumRed);i.rotation.x=Math.PI/2,i.position.set(e*24.6,3.36,-19),this.group.add(i);const s=new tt(new ce(.02,.02,15.4,8),t.darkSteel);s.rotation.x=Math.PI/2,s.position.set(e*20.6,3.4,-19),this.group.add(s)}}buildWingLamps(){this.addLamp(-22.6,-14.8,16769211,10,0,15.1),this.addLamp(-22.8,-23.6,15002610,9.5,1,16.3),this.addLamp(22.5,-14.6,16767408,9.5,2,17.4),this.addLamp(22.7,-23.4,15134197,10,0,18.6)}buildWings(){const t=this.mats;this.buildWingOverhead(),this.buildWingLamps(),this.buildWingSigns(),this.addShelving(-28.65,-13,Math.PI/2,2.5,11),this.addShelving(-28.65,-16.4,Math.PI/2,2.5,12),this.addShelving(-21.4,-11.42,0,2.8,13),this.addPallet(-25.3,-15.6,.08,"ammo"),this.addPallet(-24.9,-12.55,-.1,"crates"),this.addAmmoCrate(-19.3,-17.7,.12,!0),this.addDrum(-27.5,-18.25,"blue",.4),this.addExtinguisher(-17.125,1.15,-16.7,-Math.PI/2),this.addFloorLabel("AMMO",-21.6,-14.25,1.7,.04),this.addLockerBank(-28.72,-25.3,Math.PI/2,5),this.addLockerBank(-28.72,-21.7,Math.PI/2,4),this.addShelving(-21.3,-26.68,0,2.8,21),this.addPallet(-22,-20.2,.1,"ammo"),this.addWorkbench(-27,-19.52,Math.PI,2.4),this.addTireStack(-27.6,-23.35,3,31),this.addAmmoCrate(-19.9,-20.5,-.15,!0),this.addExtinguisher(-17.125,1.15,-21.2,-Math.PI/2),this.addFloorLabel("GEAR",-22.6,-24.6,1.7,-.03),this.addWorkbench(28.62,-13,-Math.PI/2,2.6),this.addToolChest(28.55,-16.6,-Math.PI/2),this.addLockerBank(24.6,-11.52,Math.PI,4),this.addShelving(26.6,-18.55,Math.PI,2.4,31),this.addCrate(19.4,-17.9,.95,.82,.85,.1,0,!0),this.addCrate(19.43,-17.94,.68,.5,.6,-.12,.82,!1),this.addAmmoCrate(19.6,-12.4,.12,!0),this.addDrum(28.4,-15.3,"blue",.3),this.addExtinguisher(17.125,1.15,-16.4,Math.PI/2),this.addFloorLabel("ARMORY",22.7,-15.4,1.9,.02);for(let e=0;e<4;e++){const n=this.decoBox(this.group,1.9,1.45,.035,24.9+e*.065,.72,-26.5-e*.045,t.plywood,1.3,!0);n.rotation.x=-.16}this.physics.addBox(23.85,25.95,0,1.5,-26.95,-25.95),this.addShelving(28.6,-22.6,-Math.PI/2,2.6,41),this.addPallet(26.8,-25.8,.1,"crates"),this.addCrate(20.9,-25.8,1,.82,.88,.08,0,!0),this.addCrate(20.86,-25.84,.7,.5,.62,-.12,.82,!1),this.addTireStack(27.4,-20.2,3,43),this.addAmmoCrate(19.7,-20.4,-.14,!0),this.addExtinguisher(17.125,1.15,-25.5,Math.PI/2),this.addFloorLabel("TARGETS",23.4,-22.4,1.9,-.02),this.addAmmoCrate(-5.8,8.4,.25,!0),this.addAmmoCrate(6.3,5.6,-.35,!0),this.addAmmoCrate(-5.5,.2,.12,!0),this.addAmmoCrate(6.5,-2.65,.2,!0),this.addAmmoCrate(-8.9,-4.8,-.2,!0),this.addAmmoCrate(7.9,-5.15,.3,!0),this.addAmmoCrate(1.9,-13.15,.05,!0),this.addAmmoCrate(12.6,-16.9,-.2,!0),this.addAmmoCrate(-12.7,-18.4,.25,!0),this.addAmmoCrate(-2.9,-23.7,.4,!0)}meshWorldBox(t,e){const n=t.geometry;return n.boundingBox||n.computeBoundingBox(),e.copy(n.boundingBox).applyMatrix4(t.matrixWorld)}zoneMaskForBounds(t){let e=0;const n=.12;for(const i of Ms)t.max.x>=i.minX-n&&t.min.x<=i.maxX+n&&t.max.z>=i.minZ-n&&t.min.z<=i.maxZ+n&&(e|=1<<i.id);return e===0&&(e=ur((t.min.x+t.max.x)*.5,(t.min.z+t.max.z)*.5)),e}trackZoneObject(t,e){t.userData.zoneMask=e,this.zoneObjects.push({obj:t,mask:e}),this.visibleZoneMask!==Ph&&(t.visible=(e&this.visibleZoneMask)!==0)}applyZoneMask(t){for(const e of this.zoneObjects){const n=(e.mask&t)!==0;e.obj.visible!==n&&(e.obj.visible=n)}}updateVisibility(t){t.updateMatrixWorld();const e=t.matrixWorld.elements;this.visCam.setFromMatrixPosition(t.matrixWorld);const n=this.visCam.x,i=this.visCam.z;let s=e[0],o=e[2];const a=Math.hypot(s,o)||1;s/=a,o/=a;let c=-e[8],l=-e[10];const h=Math.hypot(c,l);h<.05?(c=o,l=-s):(c/=h,l/=h);const d=t.projectionMatrix.elements[0],u=Math.atan2(1,Math.max(.2,d))*1.07,f=Array.from({length:Ms.length},()=>[]),m=[];let x=0;for(const p of Ms)n>=p.minX-.28&&n<=p.maxX+.28&&i>=p.minZ-.28&&i<=p.maxZ+.28&&(x|=1<<p.id,f[p.id].push({lo:-u,hi:u}),m.push({zone:p.id,lo:-u,hi:u}));if(x===0){const p=kd(n,i);x=1<<p,f[p].push({lo:-u,hi:u}),m.push({zone:p,lo:-u,hi:u})}const g=(p,_,y)=>{for(const v of p)if(v.lo<=_+1e-4&&v.hi>=y-1e-4)return!0;return!1};for(let p=0;p<m.length;p++){const _=m[p];for(const y of wv){let v;if(y.a===_.zone)v=y.b;else if(y.b===_.zone)v=y.a;else continue;let E,A,R,L;y.along==="x"?(E=y.min,A=y.pos,R=y.max,L=y.pos):(E=y.pos,A=y.min,R=y.pos,L=y.max);let M=(E-n)*c+(A-i)*l,S=(E-n)*s+(A-i)*o,C=(R-n)*c+(L-i)*l,D=(R-n)*s+(L-i)*o;const k=.02;if(M<k&&C<k)continue;if(M<k){const z=(k-M)/(C-M);M=k,S+=(D-S)*z}else if(C<k){const z=(k-C)/(M-C);C=k,D+=(S-D)*z}const H=Math.atan2(S,M),V=Math.atan2(D,C),G=Math.max(Math.min(H,V),_.lo),j=Math.min(Math.max(H,V),_.hi);j-G<1e-4||(x|=1<<v,!g(f[v],G,j)&&(f[v].push({lo:G,hi:j}),m.push({zone:v,lo:G,hi:j})))}}return x!==this.visibleZoneMask&&(this.visibleZoneMask=x,this.applyZoneMask(x)),x}get visibleZones(){return this.visibleZoneMask}batchStaticGeometry(){this.group.updateMatrixWorld(!0);const t=new Set;for(const d of this.lamps)t.add(d.root);const e=new Gt,n=(d,u)=>{const f=d.geometry;if(!f.getAttribute("position")||!f.getAttribute("normal")||!f.getAttribute("uv"))return null;const m=f.index?f.toNonIndexed():f.clone();for(const x of Object.keys(m.attributes))x!=="position"&&x!=="normal"&&x!=="uv"&&m.deleteAttribute(x);return m.applyMatrix4(u),m};for(const d of this.lamps){const u=new Gt().copy(d.root.matrixWorld).invert(),f=new Map;d.root.traverse(m=>{const x=m;if(!x.isMesh||x===d.bulb)return;const g=Array.isArray(x.material)?null:x.material;if(!g||g.isMeshBasicMaterial)return;e.multiplyMatrices(u,x.matrixWorld);const p=n(x,e);if(!p)return;let _=f.get(g.uuid);_||(_={mat:g,geos:[],meshes:[],mask:d.zoneMask},f.set(g.uuid,_)),_.geos.push(p),_.meshes.push(x)});for(const m of f.values()){const x=oa(m.geos,!1);for(const p of m.geos)p.dispose();if(!x)continue;const g=new tt(x,m.mat);g.castShadow=!1,g.receiveShadow=!0,d.root.add(g);for(const p of m.meshes)p.parent?.remove(p)}}this.group.updateMatrixWorld(!0);const i=new Gt().copy(this.group.matrixWorld).invert(),s=new Set(this.solids),o=new Map;this.group.traverse(d=>{const u=d;if(!u.isMesh||s.has(u))return;let f=u;for(;f;){if(t.has(f))return;f=f.parent}const m=this.zoneMaskForBounds(this.meshWorldBox(u,this.visWorldBox)),x=Array.isArray(u.material)?null:u.material;if(!x||x.isMeshBasicMaterial){this.trackZoneObject(u,m);return}e.multiplyMatrices(i,u.matrixWorld);const g=n(u,e);if(!g){this.trackZoneObject(u,m);return}const p=`${x.uuid}|${m}`;let _=o.get(p);_||(_={mat:x,geos:[],meshes:[],mask:m},o.set(p,_)),_.geos.push(g),_.meshes.push(u)});for(const d of o.values()){if(d.meshes.length<2){for(const m of d.geos)m.dispose();this.trackZoneObject(d.meshes[0],d.mask);continue}const u=oa(d.geos,!1);for(const m of d.geos)m.dispose();if(!u){for(const m of d.meshes)this.trackZoneObject(m,d.mask);continue}for(const m of d.meshes)m.parent?.remove(m);const f=new tt(u,d.mat);f.castShadow=!1,f.receiveShadow=!0,this.group.add(f),this.trackZoneObject(f,d.mask)}const a=[...this.solids],c=new Map,l=[];for(const d of a){const u=Array.isArray(d.material)?null:d.material;if(!u){l.push(d);continue}const f=d.userData.surface??"concrete",m=this.zoneMaskForBounds(this.meshWorldBox(d,this.visWorldBox)),x=`${u.uuid}|${f}|${d.castShadow?1:0}|${d.receiveShadow?1:0}|${m}`;e.multiplyMatrices(i,d.matrixWorld);const g=n(d,e);if(!g){l.push(d);continue}let p=c.get(x);p||(p={mat:u,surface:f,cast:d.castShadow,receive:d.receiveShadow,geos:[],meshes:[],mask:m},c.set(x,p)),p.geos.push(g),p.meshes.push(d)}const h=[];for(const d of c.values()){const u=oa(d.geos,!1);for(const m of d.geos)m.dispose();if(!u){for(const m of d.meshes)l.push(m);continue}for(const m of d.meshes)m.parent?.remove(m);const f=new tt(u,d.mat);f.castShadow=d.cast,f.receiveShadow=d.receive,f.userData.surface=d.surface,this.group.add(f),this.trackZoneObject(f,d.mask),h.push(f)}this.solids.length=0;for(const d of l)this.solids.push(d),this.trackZoneObject(d,this.zoneMaskForBounds(this.meshWorldBox(d,this.visWorldBox)));for(const d of h)this.solids.push(d)}update(t,e,n){const i=e;n&&this.viewPos.copy(n);for(const s of this.lamps){let o=.94+.06*Math.sin(i*1.7+s.seed*5.1);if(s.mode===1)o=.8+.2*(Math.sin(i*(31+s.seed*9)+s.seed*4)*Math.sin(i*(11.3+s.seed*2)+s.seed)),this.hash(Math.floor(i*9+s.seed*17),3+s.seed)>.9&&(o*=.38);else if(s.mode===2){const c=Math.floor(i*13+s.seed*29),l=this.hash(c,11+s.seed*3),h=this.hash(c*7+3,5+s.seed);l>.68?o=.06+.2*h*(.6+.4*Math.sin(i*55+s.seed)):o=.88+.12*Math.sin(i*23+s.seed*9),l<.07&&(o=1.12)}s.f=o,s.bulbMat.emissiveIntensity=.2+1.9*o,s.glowMat.opacity=.02+.09*o;const a=.95+o*.28;s.glow.scale.set(a,a,1),s.sway>0&&(s.root.rotation.z=Math.sin(i*.55+s.phase)*s.sway,s.root.rotation.x=Math.sin(i*.43+s.phase*1.7)*s.sway*.6)}if(this.poolTimer-=t,this.poolTimer<=0){this.poolTimer=.08;const s=[];for(let c=0;c<this.lamps.length;c++){const l=this.lamps[c];(l.zoneMask&this.visibleZoneMask)!==0&&s.push({i:c,d:Math.hypot(l.root.position.x-this.viewPos.x,l.root.position.z-this.viewPos.z)-(this.poolOwner.includes(c)?1.6:0)})}s.sort((c,l)=>c.d-l.d);const o=s.slice(0,Math.min(this.lampBudget,s.length)).map(c=>c.i),a=new Set;for(let c=0;c<this.lampPool.length;c++){const l=this.poolOwner[c];c<this.lampBudget&&l>=0&&o.includes(l)&&!a.has(l)?a.add(l):this.poolOwner[c]=-1}for(let c=0;c<this.lampBudget;c++){if(this.poolOwner[c]>=0)continue;const l=o.find(h=>!a.has(h));if(l===void 0)break;a.add(l),this.poolOwner[c]=l}}for(let s=0;s<this.lampPool.length;s++){const o=this.lampPool[s],a=s<this.lampBudget?this.poolOwner[s]:-1;if(a<0){o.intensity=0;continue}const c=this.lamps[a];o.position.set(c.root.position.x,le-.78,c.root.position.z),o.color.copy(c.color),o.intensity=c.base*c.f*this.lampGain}}setQuality(t){const e=t==="potato",n=e?2:t==="balanced"?4:ma;if(this.lampGain=e?.68:1,this.hemiLight.intensity=e?.032:.07,this.fogRef.density=e?.052:.037,n!==this.lampBudget){this.lampBudget=n;for(let i=0;i<this.lampPool.length;i++){const s=this.lampPool[i];i>=n&&(this.poolOwner[i]=-1,s.intensity=0),s.visible=i<n}}this.poolTimer=0}getNearbyAmmoCrate(t,e){let n=-1,i=bv;for(let s=0;s<this.ammoCrates.length;s++){const o=this.ammoCrates[s],a=Math.hypot(o.x-t,o.z-e);a<i&&(i=a,n=s)}return n}getFloorSurface(t,e){for(const n of this.rubberRects)if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return"rubber";return"concrete"}}const Lv=28,fi=.0047,xl=.0096,Iv=9.81,Dv=.42,Uv=.16,Nv=.36,Lh=3.05,Fv=7,Bv=1/240,kv=.5*fi*fi,Ov=(3*fi*fi+2*xl*(2*xl))/12,zv=1/kv,Ih=1/Ov,Zr=new T(0,1,0),ci=new T,Ai=new T,$r=new T,pi=new T,Dh=new T,Qr=new T,Uh=new Se,Ks=new Se,Nh=new Se,Fh=new ln;function _l(r,t,e){return Uh.copy(r).invert(),e.copy(t).applyQuaternion(Uh),e.x*=Ih,e.y*=zv,e.z*=Ih,e.applyQuaternion(r)}function Bh(r,t,e){return pi.crossVectors(t,e),_l(r,pi,Dh),pi.crossVectors(Dh,t),1+pi.dot(e)}class Hv{casings=[];physics;audio;next=0;constructor(t,e,n,i,s){this.physics=i,this.audio=s;for(let o=0;o<Lv;o++){const a=new tt(e,n);a.visible=!1,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,t.add(a),this.casings.push({mesh:a,velocity:new T,spin:new T,quat:new Se,life:0,resting:!1,quietTime:0,soundCooldown:0,restYaw:0,bounces:0})}}eject(t,e,n,i=1){const s=this.casings[this.next];this.next=(this.next+1)%this.casings.length;const o=s.mesh;o.position.copy(t),o.scale.setScalar(.94+Math.random()*.12),s.quat.setFromEuler(Fh.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI)),o.quaternion.copy(s.quat),s.velocity.copy(e).multiplyScalar((1.55+Math.random()*.75)*i).addScaledVector(Zr,(1.05+Math.random()*.65)*i).addScaledVector(n,-.22-Math.random()*.42);const a=26+Math.random()*34;s.spin.copy(n).multiplyScalar((Math.random()-.55)*a).addScaledVector(e,(Math.random()-.5)*a*.7).addScaledVector(Zr,(Math.random()-.5)*a*.5),s.life=Fv,s.resting=!1,s.quietTime=0,s.soundCooldown=0,s.restYaw=Math.random()*Math.PI*2,s.bounces=0,o.visible=!0}update(t){const e=Math.min(Math.max(t,1e-4),.05);for(const n of this.casings){if(n.life<=0)continue;if(n.life-=e,n.life<=0){n.mesh.visible=!1;continue}if(n.soundCooldown=Math.max(0,n.soundCooldown-e),n.resting)continue;let i=e;for(;i>1e-6;){const s=Math.min(i,Bv);if(i-=s,this.subStep(n,s),n.resting)break}n.mesh.quaternion.copy(n.quat)}}subStep(t,e){const i=t.mesh.position,s=i.x,o=i.z;t.velocity.y-=Iv*e,t.velocity.multiplyScalar(Math.exp(-.24*e)),t.spin.multiplyScalar(Math.exp(-.08*e)),i.addScaledVector(t.velocity,e),Nh.set(t.spin.x,t.spin.y,t.spin.z,0),Ks.copy(Nh).multiply(t.quat),t.quat.x+=.5*e*Ks.x,t.quat.y+=.5*e*Ks.y,t.quat.z+=.5*e*Ks.z,t.quat.w+=.5*e*Ks.w,t.quat.normalize();let a=0,c=!1,l=0;for(let f=-1;f<=1;f+=2){const m=f*xl;for(let x=0;x<6;x++){const g=x/6*Math.PI*2+(f>0?Math.PI/6:0);ci.set(Math.cos(g)*fi,m,Math.sin(g)*fi).applyQuaternion(t.quat);const p=i.y+ci.y;if(p>=0)continue;const _=-p;if(_>a&&(a=_),c=!0,Ai.copy(t.spin).cross(ci).add(t.velocity),Ai.y>=0)continue;const y=-Ai.y;y>l&&(l=y);const v=y>.55?Dv:y>.22?Uv:0,E=Bh(t.quat,ci,Zr),A=-(1+v)*Ai.y/E;if(A<=0)continue;t.velocity.y+=A,pi.crossVectors(ci,Zr).multiplyScalar(A),_l(t.quat,pi,Qr),t.spin.add(Qr),Ai.copy(t.spin).cross(ci).add(t.velocity);const R=Ai.x,L=Ai.z,M=Math.hypot(R,L);if(M>1e-4){$r.set(R/M,0,L/M);const S=Bh(t.quat,ci,$r);let C=-M/S;const D=Nv*A;C<-D&&(C=-D),t.velocity.addScaledVector($r,C),pi.crossVectors(ci,$r).multiplyScalar(C),_l(t.quat,pi,Qr),t.spin.add(Qr)}}}if(a>0){i.y+=a;const f=Math.exp(-.55*e);t.velocity.x*=f,t.velocity.z*=f,t.spin.multiplyScalar(Math.exp(-.9*e))}if(c&&l>.32&&t.soundCooldown<=0){const f=Math.min(.17,.045+l*.03);this.audio.shellTinkle(f,(.82+Math.random()*.5)*(1.28-Math.min(.45,l*.12))),t.soundCooldown=.05,t.bounces+=1}if(i.y>Lh&&t.velocity.y>0&&(i.y=Lh,t.velocity.y*=-.34,t.spin.multiplyScalar(.7)),!this.physics.canOccupy(i.x,i.z,.02)){const f=this.physics.canOccupy(i.x,o,.02),m=this.physics.canOccupy(s,i.z,.02);f&&!m?(i.z=o,t.velocity.z*=-.34):m&&!f?(i.x=s,t.velocity.x*=-.34):(i.x=s,i.z=o,t.velocity.x*=-.34,t.velocity.z*=-.34),t.spin.multiplyScalar(.7)}const h=t.velocity.length(),d=t.spin.length();i.y<fi+.012&&h<.14&&d<3.4?(t.quietTime+=e,t.quietTime>.14&&(t.quat.setFromEuler(Fh.set(Math.PI/2,t.restYaw,0,"YXZ")),i.y=fi,t.velocity.set(0,0,0),t.spin.set(0,0,0),t.resting=!0)):t.quietTime=0,i.y<-2&&(t.life=0)}}function xo(r){let t=r>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gi(r){const t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d");return{canvas:t,ctx:e}}function kn(r,t,e=4){const n=new Mn(r);return n.colorSpace=t?be:En,n.anisotropy=e,n.needsUpdate=!0,n}function Vv(r,t,e){const{canvas:n,ctx:i}=gi(t),s=i.createImageData(t,t),o=s.data,a=(c,l)=>{const h=c<0?0:c>=t?t-1:c,d=l<0?0:l>=t?t-1:l;return r[d*t+h]};for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=(a(l+1,c)-a(l-1,c))*e,d=(a(l,c+1)-a(l,c-1))*e,u=1/Math.sqrt(h*h+d*d+1),f=(c*t+l)*4;o[f]=Math.round((-h*u*.5+.5)*255),o[f+1]=Math.round((d*u*.5+.5)*255),o[f+2]=Math.round((u*.5+.5)*255),o[f+3]=255}return i.putImageData(s,0,0),n}function rn(r,t,e,n,i,s){const o=r.createRadialGradient(t,e,n,t,e,i);for(const[a,c]of s)o.addColorStop(a,c);r.fillStyle=o,r.beginPath(),r.arc(t,e,i,0,Math.PI*2),r.fill()}function Gv(r,t,e,n,i,s,o,a,c){r.lineCap="round";for(let l=0;l<o;l++){let h=t()*Math.PI*2,d=i,u=e+Math.cos(h)*d,f=n+Math.sin(h)*d;const m=i+s*(.35+t()*.65);r.strokeStyle=a,r.lineWidth=c*(.6+t()*.8),r.beginPath(),r.moveTo(u,f);let x=0;for(;d<m&&x++<24;){const g=4+t()*7;h+=(t()-.5)*.75,u+=Math.cos(h)*g,f+=Math.sin(h)*g,d+=g,r.lineTo(u,f),t()<.16&&(r.moveTo(u,f),r.lineTo(u+Math.cos(h+.9)*g*1.4,f+Math.sin(h+.9)*g*1.4),r.moveTo(u,f))}r.stroke()}}function Wv(r,t,e,n,i,s,o=1){const a=t/2,c=26,l=[e()*6,e()*6,e()*6];r.beginPath();for(let h=0;h<=c;h++){const d=h/c*Math.PI*2,u=t*.2*o*(.86+.2*Math.sin(d*3+l[0])+.12*Math.sin(d*5+l[1])+.08*Math.sin(d*9+l[2])),f=a+Math.cos(d)*u,m=a+Math.sin(d)*u;h===0?r.moveTo(f,m):r.lineTo(f,m)}r.closePath(),r.fillStyle=i,r.fill(),rn(r,a,a,0,t*.095*o,[[0,n],[.62,n],[1,s]])}const Xv={concrete:{roughness:.94,metalness:.02,worldSize:.135,albedo:(r,t,e)=>{const n=t/2;rn(r,n,n,t*.08,t*.48,[[0,"rgba(205,198,186,0.34)"],[.45,"rgba(190,183,172,0.16)"],[1,"rgba(180,174,164,0)"]]),Gv(r,e,n,n,t*.1,t*.4,7,"rgba(30,28,26,0.62)",1.6),Wv(r,t,e,"rgba(6,6,7,1)","rgba(58,55,51,0.96)","rgba(84,79,73,0.9)");for(let i=0;i<26;i++){const s=e()*Math.PI*2,o=t*(.07+e()*.13);r.fillStyle=`rgba(178,170,158,${.25+e()*.45})`,r.beginPath(),r.arc(n+Math.cos(s)*o,n+Math.sin(s)*o,1+e()*3.2,0,Math.PI*2),r.fill()}rn(r,n,n,0,t*.075,[[0,"rgba(0,0,0,1)"],[.7,"rgba(2,2,2,0.92)"],[1,"rgba(6,6,6,0)"]])},height:(r,t,e)=>{const n=t/2,i=[e()*6,e()*6];for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=o-n,c=s-n,l=Math.hypot(a,c)/t,h=Math.atan2(c,a),d=.2*(.88+.16*Math.sin(h*4+i[0])+.09*Math.sin(h*7+i[1]));let u=.62;l<d&&(u=.62-.5*Math.pow(1-l/d,.7));const f=Math.exp(-Math.pow((l-d)/.025,2));u+=f*.13,r[s*t+o]=u}}},plywood:{roughness:.86,metalness:.02,worldSize:.15,albedo:(r,t,e,n)=>{const i=t/2;rn(r,i,i,t*.04,t*.42,[[0,"rgba(28,22,16,0.55)"],[.5,"rgba(34,27,20,0.2)"],[1,"rgba(30,24,18,0)"]]),r.save(),r.translate(i,i),r.rotate(n===0?.12:-.28);for(let s=0;s<38;s++){const o=e()*Math.PI*2,a=t*(.1+e()*e()*.38),c=t*(.008+e()*.028),l=Math.cos(o)*t*.05,h=Math.sin(o)*t*.05,d=Math.cos(o)*a,u=Math.sin(o)*a,f=-Math.sin(o)*c,m=Math.cos(o)*c,x=e(),g=x<.45?`rgba(214,182,138,${.5+e()*.4})`:x<.8?`rgba(150,113,72,${.55+e()*.35})`:`rgba(92,64,38,${.6+e()*.3})`;r.fillStyle=g,r.beginPath(),r.moveTo(l,h),r.quadraticCurveTo((l+d)*.5+f,(h+u)*.5+m,d,u),r.quadraticCurveTo((l+d)*.5-f*.4,(h+u)*.5-m*.4,l,h),r.fill()}r.restore(),r.save(),r.translate(i,i),r.rotate(n===0?.12:-.28),r.scale(1,.72),rn(r,0,0,0,t*.11,[[0,"rgba(3,2,1,1)"],[.55,"rgba(10,7,4,0.98)"],[.8,"rgba(32,22,12,0.7)"],[1,"rgba(32,22,12,0)"]]),r.restore()},height:(r,t,e)=>{const n=t/2,i=e()*6.28;for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=o-n,c=s-n,l=Math.hypot(a,c)/t,h=Math.atan2(c,a),d=.5+.5*Math.sin(h*23+i+Math.sin(h*7+i));let u=.58+(d-.5)*.06;l<.17&&(u-=(1-l/.17)*.42*(.7+.3*d));const f=Math.exp(-Math.pow((l-.175)/.02,2))*(.06+.1*d);u+=f,r[s*t+o]=u}}},metal:{roughness:.48,metalness:.72,worldSize:.105,albedo:(r,t,e)=>{const n=t/2;rn(r,n,n,t*.03,t*.45,[[0,"rgba(12,12,14,0.82)"],[.35,"rgba(20,20,22,0.4)"],[1,"rgba(24,24,26,0)"]]),rn(r,n,n,0,t*.24,[[0,"rgba(150,155,162,0)"],[.34,"rgba(176,180,186,0.86)"],[.62,"rgba(132,136,142,0.6)"],[1,"rgba(60,62,66,0)"]]);for(let i=0;i<34;i++){const s=e()*Math.PI*2,o=t*(.045+e()*.03),a=o+t*(.03+e()*.17);r.strokeStyle=`rgba(${200+Math.floor(e()*40)},${205+Math.floor(e()*40)},${212+Math.floor(e()*40)},${.35+e()*.5})`,r.lineWidth=.8+e()*2.4,r.beginPath(),r.moveTo(n+Math.cos(s)*o,n+Math.sin(s)*o),r.lineTo(n+Math.cos(s)*a,n+Math.sin(s)*a),r.stroke()}rn(r,n,n,t*.03,t*.075,[[0,"rgba(0,0,0,1)"],[.55,"rgba(4,4,5,1)"],[.82,"rgba(146,150,156,0.9)"],[1,"rgba(90,92,96,0)"]]),rn(r,n,n,0,t*.052,[[0,"rgba(0,0,0,1)"],[.8,"rgba(2,2,3,1)"],[1,"rgba(4,4,5,0)"]])},height:(r,t,e)=>{const n=t/2,i=e()*6.28;for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=o-n,c=s-n,l=Math.hypot(a,c)/t,h=Math.atan2(c,a);let d=.6;l<.15&&(d-=(1-l/.15)*.5),d+=Math.exp(-Math.pow((l-.15)/.028,2))*.17,d+=Math.sin(h*17+i)*.012*Math.min(1,l*6),r[s*t+o]=d}}},rubber:{roughness:.78,metalness:.02,worldSize:.12,albedo:(r,t,e)=>{const n=t/2;rn(r,n,n,t*.05,t*.4,[[0,"rgba(18,18,20,0.6)"],[.6,"rgba(14,14,16,0.2)"],[1,"rgba(12,12,14,0)"]]);const i=34,s=[e()*6,e()*6];r.beginPath();for(let o=0;o<=i;o++){const a=o/i*Math.PI*2,c=t*.19*(.8+.16*Math.sin(a*5+s[0])+.1*Math.sin(a*11+s[1])),l=n+Math.cos(a)*c,h=n+Math.sin(a)*c;o===0?r.moveTo(l,h):r.lineTo(l,h)}r.closePath(),r.fillStyle="rgba(66,68,72,0.95)",r.fill(),rn(r,n,n,0,t*.175,[[0,"rgba(8,8,9,1)"],[.45,"rgba(22,22,24,0.95)"],[.7,"rgba(88,90,94,0.8)"],[.86,"rgba(52,54,58,0.55)"],[1,"rgba(40,42,46,0)"]]),rn(r,n,n,0,t*.07,[[0,"rgba(0,0,0,1)"],[.8,"rgba(2,2,2,0.95)"],[1,"rgba(4,4,4,0)"]])},height:(r,t,e)=>{const n=t/2,i=[e()*6,e()*6];for(let s=0;s<t;s++)for(let o=0;o<t;o++){const a=o-n,c=s-n,l=Math.hypot(a,c)/t,h=Math.atan2(c,a),d=.19*(.85+.15*Math.sin(h*5+i[0])+.09*Math.sin(h*11+i[1]));let u=.6;l<d&&(u-=(1-l/d)*.46),u+=Math.exp(-Math.pow((l-d)/.024,2))*.15,r[s*t+o]=u}}}};function kh(r,t,e=256){const n=Xv[r],i=(t+1)*7919+r.length*104729,s=gi(e),o=xo(i);n.albedo(s.ctx,e,o,t);const a=new Float32Array(e*e);n.height(a,e,xo(i^2654435769),t);const c=Vv(a,e,r==="metal"?9.5:13.5),l=kn(s.canvas,!0,4),h=kn(c,!1,4);return{map:l,normalMap:h,roughness:n.roughness,metalness:n.metalness,worldSize:n.worldSize}}function qv(r=64,t=128){const{canvas:e,ctx:n}=gi(1);e.width=r,e.height=t;const i=n.createImageData(r,t),s=i.data;for(let o=0;o<t;o++){const a=1-o/(t-1);for(let c=0;c<r;c++){const l=(c+.5)/r-.5,h=Math.exp(-Math.pow(l/.085,2))*.85+Math.exp(-Math.pow(l/.24,2))*.3+Math.exp(-Math.pow(l/.48,2))*.08,d=Math.pow(a,2.1),u=Math.exp(-Math.pow((a-.94)/.09,2))*1.5,f=Math.min(1,(d+u)*h),m=(o*r+c)*4;s[m]=255,s[m+1]=Math.round(200+55*Math.min(1,a*1.25)),s[m+2]=Math.round(120+120*Math.min(1,a*1.35)),s[m+3]=Math.round(f*255)}}return n.putImageData(i,0,0),kn(e,!0,1)}function Yv(r=32){const{canvas:t,ctx:e}=gi(r);t.width=r,t.height=4;const n=e.createImageData(r,4),i=n.data;for(let s=0;s<4;s++)for(let o=0;o<r;o++){const a=(o+.5)/r-.5,c=Math.exp(-Math.pow(a/.045,2))*1+Math.exp(-Math.pow(a/.16,2))*.34+Math.exp(-Math.pow(a/.42,2))*.09,l=(s*r+o)*4;i[l]=255,i[l+1]=255,i[l+2]=255,i[l+3]=Math.round(Math.min(1,c)*255)}return e.putImageData(n,0,0),kn(t,!0,1)}function jv(r=128){const{canvas:t,ctx:e}=gi(r),n=e.createImageData(r,r),i=n.data,s=r/2,o=(a,c,l)=>{const h=Math.min(1,Math.max(0,(l-a)/(c-a)));return h*h*(3-2*h)};for(let a=0;a<r;a++)for(let c=0;c<r;c++){const l=(c+.5-s)/s,h=(a+.5-s)/s,d=Math.hypot(l,h),u=Math.atan2(h,l),f=.92+.08*Math.cos(u*2-.5)+.05*Math.cos(u*3+1.1),m=Math.exp(-Math.pow(d/.075,2))*1.35,x=Math.exp(-Math.pow(d/.17,2))*.5*f,g=Math.exp(-Math.pow(d/.42,2))*.16*f,p=1-o(.78,1,d),_=Math.min(1,m+x+g)*p,y=Math.min(1,m),v=(a*r+c)*4;i[v]=255,i[v+1]=Math.round(205+50*y),i[v+2]=Math.round(170+85*y),i[v+3]=Math.round(_*255)}return e.putImageData(n,0,0),kn(t,!0,1)}function vl(r=128){const{canvas:t,ctx:e}=gi(r),n=r/2;return rn(e,n,n,0,n,[[0,"rgba(255,255,255,1)"],[.2,"rgba(255,250,236,0.94)"],[.44,"rgba(255,214,150,0.42)"],[.72,"rgba(255,150,60,0.12)"],[1,"rgba(255,120,30,0)"]]),kn(t,!0,1)}function Kv(r,t,e=192){const n=(c,l,h)=>{let d=c*374761393+l*668265263+h*1442695041|0;return d=Math.imul(d^d>>>13,1274126177),d^=d>>>16,(d>>>0)/4294967296},i=(c,l,h)=>{const d=Math.floor(c),u=Math.floor(l),f=c-d,m=l-u,x=f*f*(3-2*f),g=m*m*(3-2*m),p=n(d,u,h),_=n(d+1,u,h),y=n(d,u+1,h),v=n(d+1,u+1,h);return p+(_-p)*x+(y-p)*g+(p-_-y+v)*x*g},s=(c,l,h)=>{let d=0,u=.5,f=1;for(let m=0;m<4;m++)d+=u*i(c*f,l*f,h+m*37),f*=2.07,u*=.5;return d},o=(c,l,h)=>{const d=Math.max(0,Math.min(1,(h-c)/(l-c)));return d*d*(3-2*d)},a=[];for(let c=0;c<t;c++){const l=c/(t-1),{canvas:h,ctx:d}=gi(e),u=d.createImageData(e,e),f=u.data,m=.46+.46*l,x=.66+.5*l,g=Math.pow(1-l*.82,1.15),p=l*3.1,_=Math.max(0,1-l*2.4);for(let y=0;y<e;y++){const v=(y+.5)/e-.5,E=o(.5,.42,Math.abs(v));for(let A=0;A<e;A++){const R=(A+.5)/e,L=R/m,M=(y*e+A)*4;if(L>1.06||E<=.001){f[M+3]=0;continue}const S=(Math.sin(L*2.7+r*.53+l*.8)*.055+Math.sin(L*5.4+r*.19+1.3)*.02)*L,C=v-S,D=(.05+.185*Math.pow(Math.max(0,L),.72))*x,k=C/D,H=Math.max(0,1-k*k),V=o(0,.035,L)*(1-o(.42,1,L)),G=H*V,j=s(L*3.8-p,C*8.6+l*.9+r*.07,r+c*53),z=s(L*9.5-p*1.9,C*21+4.7+r*.03,r+701+c*17),N=(j-.5)*1.25+(z-.5)*.55,Y=G+N*(.28+.72*Math.min(1,G*1.8)),J=o(.035,.66,Y),lt=o(.5,.8,z*.62+j*.38)*H*V*.4,yt=Math.exp(-(Math.pow(R*6.2,2)+Math.pow(C*13.5,2)))*_,mt=Math.exp(-(Math.pow(R*3,2)+Math.pow(C*5.4,2)))*_,ht=Math.min(1,J+lt+mt*.7+yt),W=J*(.45+1.2*Math.exp(-Math.max(0,L)*2.3))*1.45+lt*.5+mt*.78+yt*1.5,$=Math.min(1.7,W*g),ft=Math.min(1,o(.03,.42,ht*(.72+.5*g))*1.08)*E;if(ft<=.004){f[M+3]=0;continue}let wt,ut,kt;if($<.3){const Wt=$/.3;wt=.38+.46*Wt,ut=.06+.24*Wt,kt=.01+.04*Wt}else if($<.68){const Wt=($-.3)/.38;wt=.84+.16*Wt,ut=.3+.44*Wt,kt=.05+.12*Wt}else{const Wt=Math.min(1,($-.68)/.6);wt=1,ut=.74+.25*Wt,kt=.17+.75*Wt}f[M]=Math.round(wt*255),f[M+1]=Math.round(ut*255),f[M+2]=Math.round(kt*255),f[M+3]=Math.round(ft*255)}}d.putImageData(u,0,0),a.push(kn(h,!0,1))}return a}function Zv(){const e=xo(637525),n=()=>{const h=document.createElement("canvas");h.width=128,h.height=64;const d=h.getContext("2d");return{canvas:h,ctx:d}},i=n(),s=n(),o=[{y0:0,y1:.14,color:"#b89440",roughness:.34},{y0:.14,y1:.66,color:"#d9b055",roughness:.19},{y0:.66,y1:.8,color:"#7d6226",roughness:.5},{y0:.8,y1:.94,color:"#cfa64d",roughness:.24},{y0:.94,y1:1,color:"#8a6f36",roughness:.4}];for(const h of o){i.ctx.fillStyle=h.color,i.ctx.fillRect(0,h.y0*64,128,(h.y1-h.y0)*64);const d=Math.round(Math.pow(1-h.roughness,1)*255);s.ctx.fillStyle=`rgb(${d},${d},${d})`,s.ctx.fillRect(0,h.y0*64,128,(h.y1-h.y0)*64)}for(let h=0;h<90;h++){const d=e()*128,u=e()*64,f=3+e()*22,m=e()<.5;i.ctx.strokeStyle=m?`rgba(255,238,180,${.05+e()*.09})`:`rgba(60,42,14,${.05+e()*.09})`,i.ctx.lineWidth=.6+e()*1.2,i.ctx.beginPath(),i.ctx.moveTo(d,u),i.ctx.lineTo(d+(e()-.5)*2,u+f),i.ctx.stroke()}for(let h=0;h<64;h+=2)i.ctx.fillStyle=`rgba(0,0,0,${.02+e()*.04})`,i.ctx.fillRect(0,h,128,1);const a=i.ctx.createLinearGradient(0,.66*64,0,.8*64);a.addColorStop(0,"rgba(30,20,6,0.55)"),a.addColorStop(.5,"rgba(30,20,6,0.15)"),a.addColorStop(1,"rgba(30,20,6,0.5)"),i.ctx.fillStyle=a,i.ctx.fillRect(0,.66*64,128,.14*64);const c=kn(i.canvas,!0,4),l=kn(s.canvas,!1,4);return{map:c,roughnessMap:l}}function Oh(r,t=128){const{canvas:e,ctx:n}=gi(t),i=xo(r),s=t/2;n.clearRect(0,0,t,t);for(let a=0;a<22;a++){const c=i()*Math.PI*2,l=Math.pow(i(),.7)*t*.24,h=s+Math.cos(c)*l,d=s+Math.sin(c)*l,u=t*(.1+i()*.18),f=n.createRadialGradient(h,d,0,h,d,u);f.addColorStop(0,`rgba(255,255,255,${.14+i()*.12})`),f.addColorStop(.55,"rgba(255,255,255,0.07)"),f.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=f,n.beginPath(),n.arc(h,d,u,0,Math.PI*2),n.fill()}const o=n.createRadialGradient(s,s,t*.24,s,s,t*.5);return o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,0.85)"),n.globalCompositeOperation="destination-out",n.fillStyle=o,n.fillRect(0,0,t,t),n.globalCompositeOperation="source-over",kn(e,!0,1)}const $v=new T(0,0,1),Zs=new T(0,1,0),ga=.00745,ds=356,Qv=9.81,Jv=.00185,t1=48,e1=.5,n1=16,zh=.085,Hh=.055,i1=2,us=340,fs=280,Vh=46;class s1{raycaster=new dp;audio;targets;physics;solids;scene;camera;options;hitObjects;shotsFired=0;targetHits=0;worldHits=0;lastReport={surface:"concrete",distance:0,speed:ds,energyJ:.5*ga*ds*ds,timeOfFlightMs:0,targetId:null};decalGroup=new jt;decalGeometry=new Pe(1,1);decals=[];decalAssets;decalMaterials;maxDecals=120;projectiles=[];nextProjectile=0;tracerTexture;sparks=[];sparkPositions;sparkColors;sparkGeometry;sparkPoints;nextSpark=0;debris=[];debrisPositions;debrisColors;debrisAlpha;debrisGeometry;debrisPoints;debrisMaterial;nextDebris=0;smokePuffs=[];nextSmoke=0;flashGroup=new jt;flashLight;flashHalo;flashCore;flashCone;flashConeMaterial;flashConePositions=new Float32Array(12);flashFrames;flashFrame=-1;flashTime=0;flashPeak=0;flashDuration=.14;flashBurstTime=.055;flashScale=1;flashPlumeLen=.34;flashPlumeWidth=.22;impactLights=[];nextImpactLight=0;shellGeometry;shellMaterial;casings;quality="high";visibleMask=-1;tmpNormalMatrix=new Yt;tmpVecA=new T;tmpVecB=new T;tmpVecC=new T;tmpVecD=new T;tmpSmoke=new T;tmpCamPos=new T;tmpColor=new Mt;tmpMatrix=new Gt;constructor(t){this.options=t,this.scene=t.scene,this.camera=t.camera,this.audio=t.audio,this.targets=t.targets,this.physics=t.physics,this.solids=t.solids,this.hitObjects=[...this.solids,...this.targets.getHitMeshes()],this.scene.add(this.decalGroup);const e=["concrete","plywood","rubber","metal"];this.decalAssets={},this.decalMaterials={};for(const l of e){const h=[kh(l,0),kh(l,1)];this.decalAssets[l]=h,this.decalMaterials[l]=h.map(d=>new Nt({map:d.map,normalMap:d.normalMap,normalScale:new at(1.05,1.05),roughness:d.roughness,metalness:d.metalness,transparent:!0,opacity:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:Ie,envMap:t.environment??null,envMapIntensity:.28}))}this.tracerTexture=qv(64,128);for(let l=0;l<n1;l++){const h=new Float32Array(12),d=new Ae;d.setAttribute("position",new pe(h,3).setUsage(di)),d.setAttribute("uv",new pe(new Float32Array([0,0,1,0,1,1,0,1]),2)),d.setIndex([0,1,2,0,2,3]);const u=new Qe({map:this.tracerTexture,color:new Mt(2.7,1.75,.95),transparent:!0,opacity:0,blending:mn,depthWrite:!1,side:Ie}),f=new tt(d,u);f.frustumCulled=!1,f.visible=!1,f.renderOrder=5,this.scene.add(f),this.projectiles.push({active:!1,position:new T,velocity:new T,muzzle:new T,traveled:0,time:0,tracer:f,tracerPositions:h,tracerMaterial:u,tracerHead:new T,tracerTail:new T,echoLife:0})}this.sparkPositions=new Float32Array(us*3),this.sparkColors=new Float32Array(us*3);for(let l=0;l<us;l++)this.sparkPositions[l*3+1]=-50,this.sparks.push({position:new T(0,-50,0),velocity:new T,life:0,maxLife:0,color:new Mt(1,.5,.1),gravity:9.5,drag:1.1});this.sparkGeometry=new Ae,this.sparkGeometry.setAttribute("position",new pe(this.sparkPositions,3).setUsage(di)),this.sparkGeometry.setAttribute("color",new pe(this.sparkColors,3).setUsage(di));const n=new kl({map:vl(32),size:.028,sizeAttenuation:!0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:mn,alphaTest:.01});this.sparkPoints=new dl(this.sparkGeometry,n),this.sparkPoints.frustumCulled=!1,this.sparkPoints.renderOrder=4,this.scene.add(this.sparkPoints),this.debrisPositions=new Float32Array(fs*3),this.debrisColors=new Float32Array(fs*3),this.debrisAlpha=new Float32Array(fs);for(let l=0;l<fs;l++)this.debrisPositions[l*3+1]=-50,this.debris.push({position:new T(0,-50,0),velocity:new T,life:0,maxLife:1,color:new Mt(.6,.6,.6),gravity:9.81,bounce:0});this.debrisGeometry=new Ae,this.debrisGeometry.setAttribute("position",new pe(this.debrisPositions,3).setUsage(di)),this.debrisGeometry.setAttribute("aColor",new pe(this.debrisColors,3).setUsage(di)),this.debrisGeometry.setAttribute("aAlpha",new pe(this.debrisAlpha,1).setUsage(di)),this.debrisMaterial=new Je({uniforms:{uSize:{value:.012},uViewScale:{value:window.innerHeight/2/Math.tan(Ot.degToRad(this.camera.fov*.5))}},transparent:!0,depthWrite:!1,vertexShader:`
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
      `}),this.debrisPoints=new dl(this.debrisGeometry,this.debrisMaterial),this.debrisPoints.frustumCulled=!1,this.debrisPoints.renderOrder=3,this.scene.add(this.debrisPoints);const i=[Oh(3,128),Oh(17,128)];for(let l=0;l<Vh;l++){const h=new Ui({map:i[l%i.length],color:10461596,transparent:!0,opacity:0,depthWrite:!1}),d=new xs(h);d.visible=!1,d.renderOrder=3,this.scene.add(d),this.smokePuffs.push({sprite:d,velocity:new T,life:0,maxLife:1,startScale:.05,endScale:.3,peakOpacity:.35,rise:.14,drag:1.9,phase:Math.random()*6.28,spin:(Math.random()-.5)*.8})}const s=vl(128);this.flashHalo=new xs(new Ui({map:s,color:new Mt(.92,.62,.36),transparent:!0,depthWrite:!1,blending:mn,opacity:.9})),this.flashHalo.renderOrder=8,this.flashGroup.add(this.flashHalo),this.flashCore=new xs(new Ui({map:s,color:new Mt(2.3,2.05,1.6),transparent:!0,depthWrite:!1,blending:mn,opacity:1})),this.flashCore.renderOrder=10,this.flashGroup.add(this.flashCore),this.flashGroup.visible=!1,this.scene.add(this.flashGroup),this.flashFrames=Kv(7,6,128);const o=new Ae;o.setAttribute("position",new pe(this.flashConePositions,3).setUsage(di)),o.setAttribute("uv",new pe(new Float32Array([0,0,1,0,1,1,0,1]),2)),o.setIndex([0,1,2,0,2,3]),this.flashConeMaterial=new Qe({map:this.flashFrames[0],color:new Mt(1.58,1.3,.98),transparent:!0,depthWrite:!1,blending:mn,side:Ie,opacity:0}),this.flashCone=new tt(o,this.flashConeMaterial),this.flashCone.frustumCulled=!1,this.flashCone.renderOrder=8,this.flashCone.visible=!1,this.scene.add(this.flashCone),this.flashLight=new mi(16757865,0,10,2),this.flashLight.position.set(0,-10,0),this.scene.add(this.flashLight);for(let l=0;l<i1;l++){const h=new mi(16756832,0,4.5,2);h.position.set(0,-10,0),this.scene.add(h),this.impactLights.push({light:h,time:0,maxTime:.1,peak:0})}const a=[new at(0,-.0096),new at(.0049,-.0096),new at(.0049,-.0089),new at(.00415,-.0086),new at(.00415,-.0078),new at(.00455,-.0074),new at(.0047,.0058),new at(.00415,.0069),new at(.00415,.0092),new at(.00385,.0096),new at(0,.0096)];this.shellGeometry=new Ol(a,12);const c=Zv();this.shellMaterial=new Nt({map:c.map,roughnessMap:c.roughnessMap,color:16777215,roughness:1,metalness:1,envMap:t.environment??null,envMapIntensity:1.2,side:Ie}),this.casings=new Hv(this.scene,this.shellGeometry,this.shellMaterial,this.physics,this.audio)}setQuality(t){this.quality=t;const e=t!=="potato";this.flashLight.visible=e;for(const n of this.impactLights)n.light.visible=e;if(!e){this.flashLight.intensity=0;for(const n of this.impactLights)n.light.intensity=0}}setVisibilityMask(t){if(t!==this.visibleMask){this.visibleMask=t;for(const e of this.decals){const n=e.userData.zoneMask??-1;e.visible=(n&t)!==0}}}findHit(t,e,n){this.raycaster.set(t,e),this.raycaster.far=n;const i=this.raycaster.intersectObjects(this.hitObjects,!0);for(const s of i){if(!s.face)continue;const o=this.targets.resolveTargetId(s.object),a=this.targets.isResetObject(s.object),c=s.object.userData.surface??null;if(o===null&&!a&&c===null)continue;const l=s.face.normal.clone().applyMatrix3(this.tmpNormalMatrix.getNormalMatrix(s.object.matrixWorld)).normalize();return{distance:s.distance,point:s.point.clone(),normal:l,object:s.object,targetId:o,isReset:a,surface:c}}return null}probe(t,e,n=42){const i=this.findHit(t,e,n);return i?{distance:i.distance,point:i.point,normal:i.normal,object:i.object,targetId:i.targetId,isReset:i.isReset}:null}fire(t,e,n,i=0){const s=this.projectiles[this.nextProjectile];this.nextProjectile=(this.nextProjectile+1)%this.projectiles.length;const o=this.tmpVecA.copy(e).normalize();if(i>1e-5){const a=this.tmpVecB.crossVectors(o,Zs);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize();const c=this.tmpVecC.crossVectors(a,o).normalize(),l=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*i;o.addScaledVector(a,Math.cos(l)*h).addScaledVector(c,Math.sin(l)*h).normalize()}s.active=!0,s.position.copy(t),s.velocity.copy(o).multiplyScalar(ds),s.muzzle.copy(n),s.traveled=0,s.time=0,s.echoLife=0,s.tracerHead.copy(n),s.tracerTail.copy(n),s.tracer.visible=!1,this.spawnMuzzleFlash(n,o),this.shotsFired+=1}ejectCasing(t,e,n,i=1){this.casings.eject(t,e,n,i),this.tmpVecA.copy(Zs).addScaledVector(e,.38).normalize(),this.spawnSmoke(t,this.tmpVecA,1,9408136,.22,.46,.9)}spawnMuzzleFlash(t,e){const n=e.clone(),i=.86+Math.random()*.42;this.flashScale=i,this.flashGroup.position.copy(t).addScaledVector(n,.02),this.flashGroup.visible=!0,this.flashTime=this.flashDuration*(.9+Math.random()*.22),this.flashPeak=34*i,this.flashFrame=-1;const s=Math.random()*Math.PI*2;this.flashHalo.scale.set(.15*i,.15*i,1),this.flashHalo.material.rotation=s,this.flashHalo.material.opacity=.62,this.flashCore.scale.set(.072*i,.072*i,1),this.flashCore.material.opacity=1;const o=this.camera.getWorldPosition(new T).sub(t).normalize(),a=n.clone().addScaledVector(o,-n.dot(o));a.lengthSq()<1e-6&&a.copy(n),a.normalize();const c=new T().crossVectors(o,a).normalize();this.tmpMatrix.makeBasis(a,c,o);const l=new Se().setFromRotationMatrix(this.tmpMatrix);l.multiply(new Se().setFromAxisAngle(new T(1,0,0),(Math.random()-.5)*2.2)),this.flashCone.quaternion.copy(l),this.flashCone.position.copy(t).addScaledVector(n,.004),this.flashPlumeLen=.17*i+Math.random()*.05*i,this.flashPlumeWidth=.085*i+Math.random()*.025*i,this.flashCone.visible=!0,this.flashConeMaterial.opacity=1,this.flashLight.position.copy(t).addScaledVector(n,.35),this.flashLight.intensity=this.flashPeak;const h=9+Math.floor(Math.random()*6);for(let u=0;u<h;u++){const f=1.6+Math.random()*4.8;this.tmpVecC.copy(n).multiplyScalar(f).add(this.tmpVecD.set((Math.random()-.5)*2.4,(Math.random()-.2)*1.8,(Math.random()-.5)*2.4)),this.spawnSpark(t,this.tmpVecC,16757850,.05+Math.random()*.2,2.8,2.3)}const d=n.clone().multiplyScalar(.95).addScaledVector(Zs,.22).normalize();this.spawnSmoke(t,d,1,9144964,.2,.5,1.3),d.copy(n).multiplyScalar(.4).addScaledVector(Zs,.55).normalize(),this.spawnSmoke(t,d,1,7829103,.14,.85,1.7)}updateProjectiles(t){const e=.004166666666666667;for(const n of this.projectiles){if(n.active){let i=t;for(;i>1e-6&&n.active;){const s=Math.min(i,e),o=this.tmpVecA.copy(n.position),a=n.velocity.length(),c=Math.max(0,1-Jv*a*s);n.velocity.multiplyScalar(c),n.velocity.y-=Qv*s,n.position.addScaledVector(n.velocity,s);const l=this.tmpVecB.copy(n.position).sub(o),h=l.length(),d=n.traveled,u=n.time;if(n.traveled+=h,n.time+=s,h>1e-7){l.multiplyScalar(1/h);const f=this.findHit(o,l,h);if(f){const m=d+f.distance,x=u+s*Math.min(1,f.distance/h);this.resolveImpact(n,f,m,x),n.active=!1;break}}if(n.traveled>=t1||n.time>=e1){n.active=!1;break}i-=s}}this.updateTracer(n,t)}}updateTracer(t,e){let n=0;if(t.active&&t.time<=zh){const f=Math.min(1,t.traveled/5.5),m=this.tmpVecA.copy(t.velocity).normalize(),x=Math.min(t.traveled,2.3);t.tracerHead.copy(t.muzzle).lerp(t.position,f);const g=this.tmpVecC.copy(t.position).addScaledVector(m,-x);t.tracerTail.copy(t.muzzle).lerp(g,f);const p=t.time/zh;n=Math.min(1,.7+p*4)*Math.pow(1-p,1.25)}else if(!t.active&&t.echoLife>0){t.echoLife-=e;const f=Math.max(0,t.echoLife/Hh);n=.75*f*f}if(n<=.012){t.tracer.visible&&(t.tracer.visible=!1,t.tracerMaterial.opacity=0),t.active||(t.echoLife=0);return}const i=t.tracerHead,s=t.tracerTail,o=this.tmpVecA.copy(i).sub(s);if(o.lengthSq()<1e-8){t.tracer.visible=!1;return}const a=this.tmpCamPos;this.camera.getWorldPosition(a);const c=this.tmpVecB.copy(s).lerp(i,.5),l=this.tmpVecC.copy(a).sub(c),h=l.length();l.multiplyScalar(1/Math.max(h,1e-4));const d=this.tmpVecD.crossVectors(o,l);d.lengthSq()<1e-10&&d.copy(Zs),d.normalize().multiplyScalar(.011+h*8e-4);const u=t.tracerPositions;u[0]=s.x-d.x,u[1]=s.y-d.y,u[2]=s.z-d.z,u[3]=i.x-d.x,u[4]=i.y-d.y,u[5]=i.z-d.z,u[6]=i.x+d.x,u[7]=i.y+d.y,u[8]=i.z+d.z,u[9]=s.x+d.x,u[10]=s.y+d.y,u[11]=s.z+d.z,t.tracer.geometry.getAttribute("position").needsUpdate=!0,t.tracerMaterial.opacity=n,t.tracer.visible=!0}resolveImpact(t,e,n,i){t.echoLife=Hh;const s=e.point,o=e.normal,a=t.velocity.length(),c=.5*ga*a*a,l=this.tmpVecC.copy(t.velocity).normalize().clone();if(e.isReset){this.targets.resetAll(),this.audio.resetClunk(),this.audio.resetBeep(),this.audio.resetMechanism(),this.options.onReset?.(),this.spawnSparks(s,o,16,16757594,1.25),this.spawnDebris(s,o,[14211282,9079430],8,1),this.spawnImpactLight(s,o,16756832,20,.1),this.spawnSmoke(s,o,2,9342344,.4,.8);const d={surface:"metal",distance:n,speed:a,energyJ:c,timeOfFlightMs:i*1e3,targetId:null};this.finishImpact(d);return}if(e.targetId!==null){const d=Ot.clamp(c/(.5*ga*ds*ds),.65,1.25),u=this.targets.hit(e.targetId,s,o,l,d);this.spawnSparks(s,o,26,16766596,1.55),this.spawnDebris(s,o,[15263455,13618630,3815996,14988090],9,1.25),this.spawnSmoke(s,o,2,7829103,.55,.85),this.spawnImpactLight(s,o,16757854,30*d,.12),this.audio.targetPing(n,u?.kind??"torso",u?.pitchScale??1),u&&this.options.onTargetHit?.(u,u.label),this.targetHits+=1,this.finishImpact({surface:"target",distance:n,speed:a,energyJ:c,timeOfFlightMs:i*1e3,targetId:e.targetId});return}const h=e.surface??"concrete";this.audio.impact(h,n),this.addDecal(s,o,h),h==="plywood"?(this.spawnSparks(s,o,4,16758629,.7),this.spawnDebris(s,o,[13215095,11109983,8149560,5914406],18,1),this.spawnImpactLight(s,o,16751954,5,.07),this.spawnSmoke(s,o,3,10126181,.5,1.05)):h==="rubber"?(this.spawnSparks(s,o,2,16751450,.55),this.spawnDebris(s,o,[4145476,5593180,2895408],10,.8),this.spawnImpactLight(s,o,16747082,2,.05),this.spawnSmoke(s,o,1,3948096,.4,.7)):h==="metal"?(this.spawnSparks(s,o,18,16764810,1.35),this.spawnDebris(s,o,[14014426,10462120,5658973],8,1.1),this.spawnImpactLight(s,o,16756828,16,.09),this.spawnSmoke(s,o,2,9342086,.5,.85)):(this.spawnSparks(s,o,7,16761466,.9),this.spawnDebris(s,o,[12038308,9998726,8222316,13683391],20,1),this.spawnImpactLight(s,o,16756848,7,.07),this.spawnSmoke(s,o,3,9736843,.5,1.15)),this.options.onWorldHit?.(h),this.worldHits+=1,this.finishImpact({surface:h,distance:n,speed:a,energyJ:c,timeOfFlightMs:i*1e3,targetId:null})}finishImpact(t){this.lastReport=t,this.options.onImpact?.(t)}getStats(){let t=0;for(const e of this.projectiles)e.active&&(t+=1);return{shots:this.shotsFired,targetHits:this.targetHits,worldHits:this.worldHits,roundsInFlight:t,accuracy:this.shotsFired>0?this.targetHits/this.shotsFired:0,lastDistance:this.lastReport.distance,lastSpeed:this.lastReport.speed,lastEnergyJ:this.lastReport.energyJ,lastTimeOfFlightMs:this.lastReport.timeOfFlightMs}}getTelemetry(){const t=this.getStats(),e=Math.round(t.accuracy*100);return`BALL ${t.targetHits}/${t.shots} · ${e}% · ${Math.round(t.lastEnergyJ)} J · ${Math.round(t.lastSpeed)} M/S`}addDecal(t,e,n){const i=this.decalAssets[n],s=Math.random()<.5?0:1,o=i[s],a=this.decalMaterials[n][s],c=new tt(this.decalGeometry,a);c.position.copy(t).addScaledVector(e,.0035+Math.random()*.0018),c.quaternion.setFromUnitVectors($v,e),c.rotateZ(Math.random()*Math.PI*2);const l=o.worldSize*(.82+Math.random()*.46),h=Math.random()<.5?-1:1;c.scale.set(l*h,l,1),c.renderOrder=1,c.raycast=()=>{};const d=ur(t.x,t.z)|ur(t.x+e.x*.25,t.z+e.z*.25);for(c.userData.zoneMask=d,(d&this.visibleMask)===0&&(c.visible=!1),this.decalGroup.add(c),this.decals.push(c);this.decals.length>this.maxDecals;){const u=this.decals.shift();u&&this.decalGroup.remove(u)}}spawnImpactLight(t,e,n,i,s){const o=this.impactLights[this.nextImpactLight];this.nextImpactLight=(this.nextImpactLight+1)%this.impactLights.length,o.light.position.copy(t).addScaledVector(e,.055),o.light.color.setHex(n),o.time=s,o.maxTime=s,o.peak=i,o.light.intensity=i}spawnSpark(t,e,n,i,s,o){const a=this.sparks[this.nextSpark];this.nextSpark=(this.nextSpark+1)%us,a.position.copy(t),a.velocity.copy(e),a.maxLife=Math.max(.02,i),a.life=a.maxLife,a.gravity=s,a.drag=o,a.color.setHex(n)}spawnSparks(t,e,n,i,s=1){const o=this.tmpColor.setHex(i);for(let a=0;a<n;a++){const c=this.sparks[this.nextSpark];this.nextSpark=(this.nextSpark+1)%us,c.position.copy(t).addScaledVector(e,.014);const l=this.tmpVecA.set(Math.random()-.5,Math.random()-.5,Math.random()-.5);l.addScaledVector(e,-l.dot(e)),l.lengthSq()>1e-6&&l.normalize();const h=(1.3+Math.random()*4.6)*s;c.velocity.copy(e).multiplyScalar(h*(.3+Math.random()*.8)).addScaledVector(l,h*(.3+Math.random()*.95)),c.maxLife=.16+Math.random()*.44,c.life=c.maxLife,c.gravity=9.8,c.drag=1.1+Math.random()*.8,c.color.copy(o).lerp(this.tmpColor.setHex(16777190),Math.random()*.6)}}spawnDebris(t,e,n,i,s=1){for(let o=0;o<i;o++){const a=this.debris[this.nextDebris];this.nextDebris=(this.nextDebris+1)%fs,a.position.copy(t).addScaledVector(e,.006);const c=this.tmpVecA.set(Math.random()-.5,Math.random()-.5,Math.random()-.5);c.addScaledVector(e,-c.dot(e)),c.lengthSq()>1e-6&&c.normalize();const l=(.8+Math.random()*3.4)*s;a.velocity.copy(e).multiplyScalar(l*(.35+Math.random()*.9)).addScaledVector(c,l*(.25+Math.random()*.85)),a.velocity.y+=.4+Math.random()*1.3,a.maxLife=.45+Math.random()*.95,a.life=a.maxLife,a.gravity=9.8,a.bounce=.15+Math.random()*.3;const h=n[Math.floor(Math.random()*n.length)]??10132116;a.color.setHex(h).multiplyScalar(.72+Math.random()*.4)}}spawnSmoke(t,e,n,i,s,o=1,a=1){if(this.quality!=="potato")for(let c=0;c<n;c++){const l=this.smokePuffs[this.nextSmoke];this.nextSmoke=(this.nextSmoke+1)%Vh,l.sprite.position.copy(t).addScaledVector(e,.05+Math.random()*.09),l.velocity.copy(e).multiplyScalar((.3+Math.random()*.55)*a).add(this.tmpSmoke.set((Math.random()-.5)*.36,.08+Math.random()*.28,(Math.random()-.5)*.36)),l.maxLife=(.8+Math.random()*.75)*o,l.life=l.maxLife,l.startScale=.07+Math.random()*.06,l.endScale=(.36+Math.random()*.34)*(o<.6?.85:1),l.peakOpacity=s*(.62+Math.random()*.34),l.rise=.1+Math.random()*.16,l.drag=1.5+Math.random()*1,l.phase=Math.random()*Math.PI*2,l.spin=(Math.random()-.5)*.9;const h=l.sprite.material;h.color.setHex(i),h.rotation=Math.random()*Math.PI*2,h.opacity=0,l.sprite.scale.set(l.startScale,l.startScale,1),l.sprite.visible=!0}}update(t){const e=Math.min(Math.max(t,1e-4),.05);if(this.updateProjectiles(e),this.flashTime>0)if(this.flashTime-=e,this.flashTime<=0)this.flashTime=0,this.flashGroup.visible=!1,this.flashCone.visible=!1,this.flashLight.intensity=0;else{const n=Math.min(1,this.flashTime/this.flashDuration),i=1-n,s=.62+.38*Math.random();this.flashLight.intensity=this.flashPeak*Math.pow(n,1.35)*(.55+.45*s);const o=Ot.clamp(this.flashTime/this.flashBurstTime,0,1),a=o*o;this.flashHalo.material.opacity=.62*a;const c=.15*this.flashScale*(1+i*.4);this.flashHalo.scale.set(c,c,1),this.flashCore.material.opacity=Math.min(1,a*1.8);const l=.072*this.flashScale*(.9+i*.35);this.flashCore.scale.set(l,l,1);const h=Math.min(this.flashFrames.length-1,Math.floor(i*this.flashFrames.length));h!==this.flashFrame&&(this.flashFrame=h,this.flashConeMaterial.map=this.flashFrames[h]);const d=this.flashPlumeLen*(.7+.75*i),u=this.flashPlumeWidth*(.72+.62*i),f=this.flashConePositions;f[0]=0,f[1]=-u*.5,f[2]=0,f[3]=d,f[4]=-u*.5,f[5]=0,f[6]=d,f[7]=u*.5,f[8]=0,f[9]=0,f[10]=u*.5,f[11]=0,this.flashCone.geometry.getAttribute("position").needsUpdate=!0;const m=Math.min(1,.5+i*10)*(1-i*i);this.flashConeMaterial.opacity=Math.min(1,m*1.15)*(.82+.18*s),this.flashCone.visible=!0}for(const n of this.impactLights){if(n.time<=0){n.light.intensity!==0&&(n.light.intensity=0);continue}if(n.time-=e,n.time<=0)n.time=0,n.light.intensity=0;else{const i=n.time/n.maxTime;n.light.intensity=n.peak*i*i*(.85+.15*Math.random())}}for(let n=0;n<us;n++){const i=this.sparks[n],s=n*3;if(i.life<=0){this.sparkColors[s]=0,this.sparkColors[s+1]=0,this.sparkColors[s+2]=0;continue}if(i.life-=e,i.life<=0){this.sparkPositions[s+1]=-50,this.sparkColors[s]=0,this.sparkColors[s+1]=0,this.sparkColors[s+2]=0;continue}i.velocity.y-=i.gravity*e,i.velocity.multiplyScalar(Math.exp(-i.drag*e)),i.position.addScaledVector(i.velocity,e),i.position.y<.008&&(i.position.y=.008,i.velocity.y=Math.abs(i.velocity.y)*.24,i.velocity.x*=.55,i.velocity.z*=.55,i.life=Math.min(i.life,.1)),this.sparkPositions[s]=i.position.x,this.sparkPositions[s+1]=i.position.y,this.sparkPositions[s+2]=i.position.z;const o=Math.max(0,i.life/i.maxLife),a=Math.pow(o,.65),c=Ot.clamp((i.position.distanceTo(this.camera.position)-.12)/.28,0,1),l=o*(.4+2.9*a)*c;this.sparkColors[s]=i.color.r*l,this.sparkColors[s+1]=i.color.g*l*(.42+.58*a),this.sparkColors[s+2]=i.color.b*l*(.18+.82*a*a)}this.sparkGeometry.getAttribute("position").needsUpdate=!0,this.sparkGeometry.getAttribute("color").needsUpdate=!0;for(let n=0;n<fs;n++){const i=this.debris[n],s=n*3;if(i.life<=0){this.debrisAlpha[n]=0,this.debrisPositions[s+1]=-50;continue}if(i.life-=e,i.life<=0){this.debrisAlpha[n]=0,this.debrisPositions[s+1]=-50;continue}i.velocity.y-=i.gravity*e,i.velocity.multiplyScalar(Math.exp(-.55*e)),i.position.addScaledVector(i.velocity,e),i.position.y<.004&&(i.position.y=.004,i.velocity.y=Math.abs(i.velocity.y)*i.bounce,i.velocity.x*=.55,i.velocity.z*=.55,i.velocity.y<.08&&(i.velocity.set(0,0,0),i.life=Math.min(i.life,.4+Math.random()*.4))),this.debrisPositions[s]=i.position.x,this.debrisPositions[s+1]=i.position.y,this.debrisPositions[s+2]=i.position.z,this.debrisColors[s]=i.color.r,this.debrisColors[s+1]=i.color.g,this.debrisColors[s+2]=i.color.b;const o=i.life/i.maxLife;this.debrisAlpha[n]=Math.min(1,o*3.2)*Math.min(1,(1-o)*14+.2)}this.debrisGeometry.getAttribute("position").needsUpdate=!0,this.debrisGeometry.getAttribute("aColor").needsUpdate=!0,this.debrisGeometry.getAttribute("aAlpha").needsUpdate=!0;for(const n of this.smokePuffs){if(n.life<=0)continue;n.life-=e;const i=n.sprite.material;if(n.life<=0){n.sprite.visible=!1,i.opacity=0;continue}n.velocity.multiplyScalar(Math.exp(-n.drag*e)),n.velocity.y+=n.rise*e,n.phase+=e*1.7,n.sprite.position.x+=(n.velocity.x+Math.sin(n.phase)*.045)*e,n.sprite.position.y+=(n.velocity.y+Math.cos(n.phase*.8)*.03)*e,n.sprite.position.z+=(n.velocity.z+Math.sin(n.phase*.6+1.7)*.045)*e;const s=1-n.life/n.maxLife,o=Ot.lerp(n.startScale,n.endScale,Math.sqrt(s));n.sprite.scale.set(o,o,1),i.opacity=n.peakOpacity*Math.sin(Math.min(1,s*4.5)*(Math.PI/2))*(1-s)*(1-s*.25),i.rotation+=n.spin*e}this.casings.update(e)}dispose(){this.tracerTexture.dispose(),this.shellGeometry.dispose(),this.shellMaterial.map?.dispose(),this.shellMaterial.roughnessMap?.dispose(),this.shellMaterial.dispose(),this.decalGeometry.dispose();for(const t of Object.keys(this.decalAssets)){for(const e of this.decalAssets[t])e.map.dispose(),e.normalMap.dispose();for(const e of this.decalMaterials[t])e.dispose()}this.sparkGeometry.dispose(),this.sparkPoints.material.dispose(),this.debrisGeometry.dispose(),this.debrisMaterial.dispose(),this.flashCone.geometry.dispose();for(const t of this.flashFrames)t.dispose();this.flashConeMaterial.dispose(),this.flashHalo.material.map?.dispose(),this.flashHalo.material.dispose(),this.flashCore.material.dispose();for(const t of this.projectiles)t.tracer.geometry.dispose(),t.tracerMaterial.dispose()}}const r1=new Mt(2.9,.16,.08),o1=new Mt(3.2,.3,.14);class a1{beam;beamPositions;beamMaterial;dot;dotMaterial;light;enabled=!0;lowRes=!1;axis=new T;toCam=new T;side=new T;mid=new T;start=new T;end=new T;cam=new T;normal=new T(0,0,1);zAxis=new T(0,0,1);constructor(t){this.beamPositions=new Float32Array(12);const e=new Ae;e.setAttribute("position",new pe(this.beamPositions,3).setUsage(di)),e.setAttribute("uv",new pe(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setIndex([0,1,2,0,2,3]),this.beamMaterial=new Qe({map:Yv(32),color:r1,transparent:!0,opacity:.7,blending:mn,depthWrite:!1,side:Ie}),this.beam=new tt(e,this.beamMaterial),this.beam.frustumCulled=!1,this.beam.renderOrder=6,this.beam.visible=!1,t.add(this.beam),this.dotMaterial=new Qe({map:jv(128),color:o1,transparent:!0,opacity:.95,blending:mn,depthWrite:!1,depthTest:!1,side:Ie}),this.dot=new tt(new Pe(1,1),this.dotMaterial),this.dot.renderOrder=9,this.dot.frustumCulled=!1,this.dot.visible=!1,t.add(this.dot),this.light=new mi(16720918,0,1.25,2),this.light.position.set(0,-10,0),t.add(this.light)}setEnabled(t){this.enabled=t,t||(this.beam.visible=!1,this.dot.visible=!1,this.light.intensity=0)}setQuality(t){this.light.visible=t!=="potato",this.lowRes=t==="potato",t==="potato"&&(this.light.intensity=0)}update(t,e,n,i){if(!this.enabled)return;const{camera:s,elapsed:o}=t,a=.9+.06*Math.sin(o*47+1.1)+.04*Math.sin(o*29.3),c=.04,l=this.start.copy(e).addScaledVector(n,c),h=28;let d;i?(d=Math.max(.05,Math.min(h,i.distance-c)),this.end.copy(l).addScaledVector(n,d)):(d=h,this.end.copy(l).addScaledVector(n,d));const u=1-Ot.clamp((d-16)/14,0,.8);s.getWorldPosition(this.cam);const f=this.axis.copy(this.end).sub(l);this.mid.copy(l).addScaledVector(f,.5),this.toCam.copy(this.cam).sub(this.mid).normalize();const m=this.side.crossVectors(f,this.toCam);m.lengthSq()<1e-10&&m.set(0,1,0).cross(f),m.normalize();const x=this.cam.distanceTo(l),g=this.cam.distanceTo(this.end),p=this.lowRes?2:1,_=Ot.clamp(x*55e-5,.0011,.02)*p,y=Ot.clamp(g*72e-5,.0014,.032)*p,v=this.beamPositions;if(v[0]=l.x-m.x*_,v[1]=l.y-m.y*_,v[2]=l.z-m.z*_,v[3]=this.end.x-m.x*y,v[4]=this.end.y-m.y*y,v[5]=this.end.z-m.z*y,v[6]=this.end.x+m.x*y,v[7]=this.end.y+m.y*y,v[8]=this.end.z+m.z*y,v[9]=l.x+m.x*_,v[10]=l.y+m.y*_,v[11]=l.z+m.z*_,this.beam.geometry.getAttribute("position").needsUpdate=!0,this.beamMaterial.opacity=Math.min(1,.62*u*a*(this.lowRes?1.25:1)),this.beam.visible=!0,i){const E=this.normal.copy(i.normal).normalize();this.dot.position.copy(i.point).addScaledVector(E,.0045),this.dot.quaternion.setFromUnitVectors(this.zAxis,E),this.dot.rotateZ(o*.7);const A=Ot.clamp(i.distance/.55,.32,1),R=Ot.clamp(.02+i.distance*.0016,.022,.085)*(.95+.05*a)*A*(this.lowRes?2.2:1);this.dot.scale.set(R,R,1);const L=Math.abs(E.dot(this.toCam.copy(this.cam).sub(i.point).normalize()));this.dotMaterial.opacity=(.35+.6*Math.pow(L,.6))*(.8+.2*u)*a,this.dot.visible=!0;const M=Ot.clamp((i.distance-.25)/1.4,0,1);this.light.position.copy(i.point).addScaledVector(E,.06),this.light.intensity=.34*u*a*M}else this.dot.visible=!1,this.light.intensity=0}dispose(){this.beam.geometry.dispose(),this.beamMaterial.map?.dispose(),this.beamMaterial.dispose(),this.dot.geometry.dispose(),this.dotMaterial.map?.dispose(),this.dotMaterial.dispose()}}const Li=.029,co=.057,Od=.022,l1=Li+co+Od,c1=.72,Gh=[.12,-.34,.62,-.78,.92,-.55,.36,-.2];function hi(r){return r<0?0:r>1?1:r}function Jr(r,t,e){return r+(t-r)*e}const xa=new T(.1306,-.0373,-.1659),_a={x:-.0326,y:.2103,z:.679},va=new T(0,-.0625,-.205),se={duration:1.6,dipEnd:.11,dropEnd:.42,hideAt:.4,spawnAt:.72,raiseStart:.8,raiseEnd:1.6,dropY:-.58,dropZ:.03,dropPitch:.42,dropYaw:.08,dropRoll:-.3,dip:.035,overshoot:.04,slideReleaseAt:1.18,slideReleaseTime:.17,slideSettleTime:.04},to=.36;function h1(r){if(r<=0)return 0;if(r<se.dipEnd)return-.035*Math.sin(Math.PI/2*(r/se.dipEnd));if(r<se.dropEnd){const t=(r-se.dipEnd)/(se.dropEnd-se.dipEnd);return-.035+(1+se.dip)*t*t*t}if(r<se.raiseStart)return 1;if(r<se.raiseEnd){const t=(r-se.raiseStart)/(se.raiseEnd-se.raiseStart),e=1-t,n=t*t*t*(1-t)*(1-t)/.03456;return e*e*e-se.overshoot*n}return 0}class d1{weaponRoot=new jt;gunPivot=new jt;arms;magazineSize=17;reserveMax=68;ammo=17;reserve=68;flashlightOn=!0;laserOn=!0;isReloading=!1;reloadTime=0;reloadProgress=0;shotsFired=0;dryFires=0;lastShotStrength=1;onShotFired;onDryFire;camera;rig;physics;audio;ballistics;pistol;spotLight;fillLight;ejectAnchor=new ae;laser;lensGlow;lensGlowMaterial;kickBack=new _e(0,290,24,1);kickPitch=new _e(0,220,21,1);kickYaw=new _e(0,190,19,1);kickRoll=new _e(0,210,20,1);triggerSpring=new _e(0,520,30,1);cooldown=0;fireBuffer=0;triggerHold=0;elapsed=0;slideBase=new T;slideCycleTimer=-1;slideLocked=!1;ejectedThisCycle=!1;reloadRounds=0;burstIndex=0;lastShotAt=-10;reloadHidden=!1;reloadSpawned=!1;reloadSlideReleased=!1;tmpV1=new T;tmpV2=new T;tmpEye=new T;tmpAimPoint=new T;tmpLaserDir=new T;tmpPortPos=new T;tmpPortRight=new T;tmpPortForward=new T;constructor(t,e,n,i,s,o,a,c){this.camera=e,this.rig=n,this.physics=i,this.audio=s,this.ballistics=o,this.pistol=a,this.weaponRoot.name="weapon_root",this.weaponRoot.rotation.order="YXZ",e.add(this.weaponRoot),this.gunPivot.name="gun_pivot",this.gunPivot.rotation.order="YXZ",this.weaponRoot.add(this.gunPivot),this.arms=c,this.gunPivot.add(a.root),this.weaponRoot.add(this.arms.root),this.arms.setMount(new T,new Se),this.slideBase.copy(a.slide.position),this.ejectAnchor.position.set(-.15,1.188,.26),a.slide.add(this.ejectAnchor);const l=a.flashlightLens.position;this.spotLight=new Ad(15003647,58,30,.46,.82,2),this.spotLight.position.copy(l),this.spotLight.target.position.set(l.x,l.y,l.z+80),this.spotLight.castShadow=!0,this.spotLight.shadow.mapSize.set(1024,1024),this.spotLight.shadow.camera.near=.14,this.spotLight.shadow.camera.far=24,this.spotLight.shadow.bias=-45e-5,this.spotLight.shadow.normalBias=.022,this.spotLight.shadow.radius=2.2,this.spotLight.shadow.camera.updateProjectionMatrix(),a.root.add(this.spotLight),a.root.add(this.spotLight.target),this.fillLight=new mi(10335176,.05,2.6,2),this.fillLight.position.set(.1,.16,.1),e.add(this.fillLight);const h=vl(96);this.lensGlowMaterial=new Ui({map:h,color:new Mt(1.2,1.45,1.8),transparent:!0,opacity:.42,depthWrite:!1,blending:mn}),this.lensGlow=new xs(this.lensGlowMaterial),this.lensGlow.position.set(l.x,l.y,l.z+.06),this.lensGlow.scale.set(.06,.06,1),this.lensGlow.renderOrder=7,a.root.add(this.lensGlow),this.laser=new a1(t)}getAdsRequest(t,e,n){return this.isReloading||!t.isMouseDown(2)||n&&e>.5?0:1}getSpeedScale(t){return this.isReloading?.86:t?.64:1}get reloadFraction(){return this.isReloading?hi(this.reloadTime/se.duration):0}get canReload(){return!this.isReloading&&this.ammo<this.magazineSize&&this.reserve>0}toggleLight(){this.flashlightOn=!this.flashlightOn,this.laserOn=this.flashlightOn,this.spotLight.visible=this.flashlightOn,this.lensGlow.visible=this.flashlightOn,this.laser.setEnabled(this.laserOn&&!this.isReloading),this.audio.flashlightClick()}update(t,e){const n=Math.min(Math.max(t,1e-4),.05);this.elapsed+=n,this.cooldown=Math.max(0,this.cooldown-n),this.triggerHold=Math.max(0,this.triggerHold-n),e.wasPressed("KeyF")&&this.toggleLight(),e.wasPressed("KeyR")&&this.tryStartReload(),this.isReloading&&(this.reloadTime+=n,this.reloadProgress=hi(this.reloadTime/se.duration),this.processReloadEvents()),this.kickBack.step(n,0),this.kickPitch.step(n,0),this.kickYaw.step(n,0),this.kickRoll.step(n,0),this.updatePose(n),this.updateSlideAndTrigger(n),this.arms.pose(),this.camera.updateMatrixWorld(!0),e.wasPressed("Mouse0")?this.fireBuffer=.14:this.fireBuffer=Math.max(0,this.fireBuffer-n),this.fireBuffer>0&&this.cooldown<=0&&!this.isReloading&&(this.fireBuffer=0,this.ammo>0?this.shoot():(this.cooldown=.19,this.triggerHold=.07,this.dryFires+=1,this.audio.dryFire(),this.onDryFire?.())),this.updateLaser()}shoot(){const t=this.camera.getWorldPosition(new T),e=this.camera.getWorldDirection(new T),n=this.pistol.muzzle.getWorldPosition(new T);this.ammo-=1,this.cooldown=.112,this.triggerHold=.075,this.shotsFired+=1,this.lastShotStrength=1+Math.random()*.25,this.slideLocked=this.ammo===0,this.slideCycleTimer=0,this.ejectedThisCycle=!1;const i=hi(this.rig.adsBlend),s=1-.26*i,o=()=>Math.random()*2-1;this.elapsed-this.lastShotAt>.28&&(this.burstIndex=0),this.lastShotAt=this.elapsed;const a=Gh[this.burstIndex%Gh.length];this.burstIndex+=1;const c=(a*.2+o()*.16)*s,l=(a*.34+o()*.4)*s;this.kickBack.impulse(.72*s),this.kickPitch.impulse((.7+Math.random()*.16)*s),this.kickYaw.impulse(c),this.kickRoll.impulse(o()*.46*s),this.rig.addRecoil(1.95+Math.random()*.34,l,o()*1*s),this.rig.addPositionJolt(o()*.055,.032+Math.random()*.018);const h=hi(this.physics.groundSpeed/this.physics.walkSpeed),d=Jr(.0011,35e-5,i)+95e-5*h*(1-.45*i);this.ballistics.fire(t,e,n,d),this.audio.shot(),this.onShotFired?.()}ejectCasing(){this.camera.updateMatrixWorld(!0),this.ejectAnchor.getWorldPosition(this.tmpPortPos),this.tmpPortRight.setFromMatrixColumn(this.camera.matrixWorld,0).normalize(),this.camera.getWorldDirection(this.tmpPortForward),this.ballistics.ejectCasing(this.tmpPortPos,this.tmpPortRight,this.tmpPortForward,.92+Math.random()*.2)}refillReserve(){this.reserve=this.reserveMax}tryStartReload(){this.canReload&&(this.isReloading=!0,this.reloadTime=0,this.reloadProgress=0,this.reloadRounds=Math.min(this.magazineSize-this.ammo,this.reserve),this.reloadHidden=!1,this.reloadSpawned=!1,this.reloadSlideReleased=!1,this.fireBuffer=0,this.triggerHold=0)}processReloadEvents(){const t=this.reloadTime;!this.reloadHidden&&t>=se.hideAt&&(this.reloadHidden=!0,this.pistol.root.visible=!1,this.audio.magRelease()),!this.reloadSpawned&&t>=se.spawnAt&&(this.reloadSpawned=!0,this.ammo=Math.min(this.magazineSize,this.ammo+this.reloadRounds),this.reserve=Math.max(0,this.reserve-this.reloadRounds),this.slideLocked=!1,this.slideCycleTimer=-1,this.ejectedThisCycle=!1,this.pistol.slide.position.z=this.slideBase.z-to,this.pistol.magazine.visible=!0,this.pistol.root.visible=!0,this.audio.magInsert()),this.reloadSpawned&&!this.reloadSlideReleased&&t>=se.slideReleaseAt&&(this.reloadSlideReleased=!0,this.audio.slideForward()),t>=se.duration&&(this.isReloading=!1,this.reloadProgress=0,this.reloadTime=se.duration,this.pistol.root.visible=!0,this.pistol.magazine.visible=!0)}updatePose(t){const e=this.rig.getWeaponLag(),n=hi(this.rig.adsBlend)*(1-hi(this.rig.sprintBlend)),i=hi(this.rig.sprintBlend),s=this.rig.bobBlendValue*this.rig.bobScale*(1-.72*n)*(1+.38*i),o=this.physics.bobPhase,a=Math.sin(o)*.006*s+Math.sin(this.elapsed*.7)*9e-4,c=Math.sin(o*2)*.0065*s+Math.sin(this.elapsed*1.32)*.0014,l=1-n,h=this.isReloading?h1(this.reloadTime):0,d=Jr(xa.x,va.x,n)+a+.03*i+.015*h,u=Jr(xa.y,va.y,n)+c-.088*i+se.dropY*h,f=Jr(xa.z,va.z,n)+this.kickBack.value+.036*i+se.dropZ*h,m=1-.42*n,x=_a.x*l+i*-.36+e.pitch*m+this.kickPitch.value*(1-.15*n)+se.dropPitch*h,g=_a.y*l+i*.2+e.yaw*m+this.kickYaw.value+se.dropYaw*h,p=_a.z*l+i*.25+e.roll*m+this.kickRoll.value+se.dropRoll*h;this.weaponRoot.position.set(d,u,f),this.weaponRoot.rotation.set(x,g,p)}updateSlideAndTrigger(t){if(this.triggerSpring.step(t,this.triggerHold>0&&!this.isReloading?1:0),this.pistol.triggerPivot.rotation.x=this.triggerSpring.value*.38,this.isReloading){this.slideCycleTimer=-1;const e=this.reloadTime;let n;if(!this.reloadSpawned)n=this.slideLocked?1:0;else if(e<se.slideReleaseAt)n=1;else{const i=(e-se.slideReleaseAt)/se.slideReleaseTime;if(i<1)n=1-Math.pow(i,1.7);else{const s=hi((e-se.slideReleaseAt-se.slideReleaseTime)/se.slideSettleTime);n=s<1?.035*Math.sin(Math.PI*s)*(1-s):0}}this.pistol.slide.position.z=this.slideBase.z-n*to;return}if(this.slideCycleTimer>=0){this.slideCycleTimer+=t;const e=this.slideCycleTimer;let n;if(e<Li){const i=e/Li;n=1-(1-i)*(1-i)*(1-i)}else if(this.slideLocked)n=1,e>Li+.075&&(this.slideCycleTimer=-1);else if(e<Li+co){const i=(e-Li)/co;n=1-i*i}else if(e<l1){const i=(e-Li-co)/Od;n=.045*Math.sin(Math.PI*i)*(1-i)}else n=0,this.slideCycleTimer=-1;!this.ejectedThisCycle&&n>=c1&&(this.ejectedThisCycle=!0,this.ejectCasing()),this.pistol.slide.position.z=this.slideBase.z-n*to}else this.pistol.slide.position.z=this.slideBase.z-(this.slideLocked?to:0)}updateLaser(){const t=this.laserOn&&!this.isReloading;if(this.laser.setEnabled(t),t){const e=this.pistol.laserEmitter.getWorldPosition(this.tmpV1),n=this.camera.getWorldPosition(this.tmpEye),i=this.camera.getWorldDirection(this.tmpV2),s=this.ballistics.probe(n,i,46);s?this.tmpAimPoint.copy(s.point):this.tmpAimPoint.copy(n).addScaledVector(i,32),this.tmpLaserDir.copy(this.tmpAimPoint).sub(e),this.tmpLaserDir.lengthSq()<1e-4&&this.tmpLaserDir.copy(i),this.tmpLaserDir.normalize();const o=this.ballistics.probe(e,this.tmpLaserDir,34);this.laser.update({camera:this.camera,elapsed:this.elapsed},e,this.tmpLaserDir,o)}if(this.flashlightOn){const e=.92+.05*Math.sin(this.elapsed*23)+.03*Math.sin(this.elapsed*47.3+1.1);this.lensGlowMaterial.opacity=.42*e;const n=.06+.005*Math.sin(this.elapsed*31);this.lensGlow.scale.set(n,n,1)}}getAimDirection(t){return this.camera.getWorldDirection(t)}syncLightVisuals(){this.spotLight.visible=this.flashlightOn,this.lensGlow.visible=this.flashlightOn,this.laser.setEnabled(this.laserOn&&!this.isReloading)}setQuality(t){const e=t!=="potato",n=t==="high"?1024:512;this.spotLight.castShadow!==e&&(this.spotLight.castShadow=e),e&&this.spotLight.shadow.mapSize.x!==n&&(this.spotLight.shadow.mapSize.set(n,n),this.spotLight.shadow.map?.dispose(),this.spotLight.shadow.map=null),this.spotLight.shadow.camera.far!==(t==="high"?24:17)&&(this.spotLight.shadow.camera.far=t==="high"?24:17,this.spotLight.shadow.camera.updateProjectionMatrix()),this.fillLight.visible=t!=="potato",this.laser.setQuality(t)}}const eo=3.48,u1=[{kind:"gong",x:0,centerY:2.26,z:2.1,yaw:0,paint:"white",size:.25},{kind:"popper",x:3.2,centerY:.76,z:5.2,yaw:.15,paint:"yellow",size:.34},{kind:"torso",x:-11.4,centerY:1.4,z:8.7,yaw:Math.PI/2,paint:"white",size:.48},{kind:"gong",x:-8.4,centerY:1.95,z:5.3,yaw:.72,paint:"yellow",size:.23},{kind:"torso",x:12.3,centerY:1.38,z:5.2,yaw:-Math.PI/2,paint:"white",size:.48},{kind:"popper",x:8.6,centerY:.78,z:9.3,yaw:-2.25,paint:"yellow",size:.34},{kind:"gong",x:-8.6,centerY:2.12,z:-.2,yaw:1.1,paint:"white",size:.24},{kind:"torso",x:-12.3,centerY:1.36,z:1,yaw:Math.PI/2,paint:"white",size:.48},{kind:"popper",x:-5.2,centerY:.74,z:2.35,yaw:2.45,paint:"yellow",size:.34},{kind:"torso",x:3.68,centerY:1.35,z:.6,yaw:-Math.PI/2,paint:"white",size:.46},{kind:"popper",x:-2.3,centerY:.74,z:-2.55,yaw:.65,paint:"yellow",size:.34},{kind:"gong",x:8.9,centerY:2.02,z:.35,yaw:0,paint:"white",size:.24},{kind:"torso",x:12.3,centerY:1.36,z:-1,yaw:-Math.PI/2,paint:"yellow",size:.48},{kind:"popper",x:6.1,centerY:.74,z:2.3,yaw:1.15,paint:"white",size:.34},{kind:"gong",x:-7.2,centerY:1.92,z:-8.2,yaw:.08,paint:"white",size:.25},{kind:"torso",x:-12.25,centerY:1.36,z:-6,yaw:Math.PI/2,paint:"yellow",size:.46},{kind:"popper",x:.9,centerY:.75,z:-8.8,yaw:0,paint:"yellow",size:.34},{kind:"torso",x:-2.6,centerY:1.35,z:-5.2,yaw:Math.PI/2,paint:"white",size:.44},{kind:"gong",x:8.8,centerY:2,z:-7,yaw:.1,paint:"yellow",size:.23},{kind:"torso",x:12.25,centerY:1.35,z:-8.6,yaw:-Math.PI/2,paint:"white",size:.48},{kind:"popper",x:-8.8,centerY:.76,z:-16.2,yaw:.12,paint:"white",size:.34},{kind:"popper",x:8.9,centerY:.76,z:-15.8,yaw:-.15,paint:"yellow",size:.34},{kind:"popper",x:.3,centerY:.76,z:-18.4,yaw:.05,paint:"yellow",size:.34},{kind:"gong",x:-4.4,centerY:2.08,z:-19.6,yaw:.05,paint:"yellow",size:.25},{kind:"gong",x:4.5,centerY:1.95,z:-21.2,yaw:-.08,paint:"white",size:.23},{kind:"gong",x:0,centerY:2.05,z:-24.8,yaw:0,paint:"yellow",size:.21},{kind:"torso",x:-9.2,centerY:1.4,z:-21.6,yaw:.14,paint:"white",size:.46},{kind:"torso",x:9,centerY:1.38,z:-22.6,yaw:-.16,paint:"yellow",size:.46}];function f1(){const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(18,18,18,0.86)",t.fillStyle="rgba(18,18,18,0.86)",t.lineWidth=5,t.beginPath(),t.arc(64,64,35,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(64,64,9,0,Math.PI*2),t.fill(),t.lineWidth=4;for(const[n,i,s,o]of[[64,12,64,36],[64,92,64,116],[12,64,36,64],[92,64,116,64]])t.beginPath(),t.moveTo(n,i),t.lineTo(s,o),t.stroke();t.font="bold 12px monospace",t.textAlign="center",t.fillText("STEEL",64,121);const e=new Mn(r);return e.colorSpace=be,e.needsUpdate=!0,e}function p1(){const r=document.createElement("canvas");r.width=512,r.height=96;const t=r.getContext("2d");t.fillStyle="#0f1210",t.fillRect(0,0,512,96),t.strokeStyle="#d8a927",t.lineWidth=4,t.strokeRect(4,4,504,88),t.fillStyle="#e8d48c",t.font="bold 46px monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("RANGE RESET",256,45),t.fillStyle="#b7c2b9",t.font="bold 18px monospace",t.fillText("PRESS  [ X ]  OR  SHOOT BUTTON",256,78);const e=new Mn(r);return e.colorSpace=be,e.needsUpdate=!0,e}function Ma(r,t,e,n){const i=new T().subVectors(t,r),s=Math.max(.002,i.length()),o=new tt(new ce(e,e,s,8),n);return o.position.copy(r).addScaledVector(i,.5),o.quaternion.setFromUnitVectors(new T(0,1,0),i.multiplyScalar(1/s)),o}class m1{group=new jt;resetSwitch=new jt;resetSwitchPosition=new T(2.62,0,8.18);buttonWorldPosition=new T;targets=[];targetsById=new Map;leadMaterial;stencilMaterial;splashGeometry=new Pe(1,1);stencilGeometry=new Pe(1,1);buttonMesh;buttonMaterial;buttonRingMaterial;resetLight;resetMask=0;visibleMask=-1;buttonPress=new _e(0,380,24,1);resetPulse=0;labelTexture;hitCountTotal=0;constructor(t,e,n=8){this.group.name="steel_target_range",t.add(this.group),this.leadMaterial=new Nt({map:yv(128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,roughness:.72,metalness:.18,side:Ie,alphaTest:.008}),this.stencilMaterial=new Nt({map:f1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:.82,metalness:.1,side:Ie,alphaTest:.04}),this.labelTexture=p1(),u1.forEach((i,s)=>{this.targets.push(this.buildTarget(s,i,e,n))}),this.buildResetSwitch(t,e),this.buttonMesh.getWorldPosition(this.buttonWorldPosition)}buildTarget(t,e,n,i){const s=`${e.kind.toUpperCase()}-${String(t+1).padStart(2,"0")}`,o=new jt;o.name=`target_${s}`,o.position.set(e.x,0,e.z),o.rotation.y=e.yaw,this.group.add(o);const a=xv(e.paint,1,1,i),c=new Nt({map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,normalScale:new at(.7,.7),roughness:.92,metalness:.3,envMap:n,envMapIntensity:.35}),l=new Nt({color:3159096,roughness:.42,metalness:.86,envMap:n,envMapIntensity:.6}),h=new Nt({color:1842978,roughness:.55,metalness:.8,envMap:n,envMapIntensity:.5}),d=new Nt({color:1381911,roughness:.9,metalness:.02}),u=new Nt({color:12622370,roughness:.6,metalness:.3});let f,m,x,g,p,_=!1,y,v,E,A;const R=(M,S,C)=>{const D=new tt(this.stencilGeometry,this.stencilMaterial);D.scale.set(C,C,1),D.position.z=S,D.raycast=()=>{},M.add(D)};if(e.kind==="gong"){const M=e.size,S=.028,C=eo-e.centerY;o.position.set(e.x,eo,e.z),m=o,y=new jt,y.name="gong_swing",o.add(y),v=new _e(0,30,1.65,1),E=new _e(0,26,1.55,1);const D=new tt(new Be(.3,.055,.3,2,.012),l);D.position.set(0,.045,0),o.add(D);const k=new tt(new An(.042,.014,10,20),l);k.position.set(0,0,0),o.add(k),f=new jt,f.name="gong_plate",f.userData.targetId=t,f.position.set(0,-C,0),y.add(f);const H=new tt(new ce(M,M,S,44),l);H.rotation.x=Math.PI/2,H.castShadow=!0,f.add(H);const V=new tt(new go(M*.985,44),c);V.position.z=S/2+8e-4,V.castShadow=!0,f.add(V);const G=new tt(new go(M*.985,44),c);G.position.z=-S/2-8e-4,G.rotation.y=Math.PI,f.add(G);const j=new tt(new An(M,.009,8,44),l);j.position.z=S/2+.001,f.add(j);for(const Y of[-1,1]){const J=new T(Y*.035,-.02,0),lt=new T(Y*M*.34,-C+M+.06,0),yt=Ma(J,lt,.0085,h);y.add(yt);for(let mt=1;mt<=9;mt++){const ht=mt/10,W=new tt(new An(.015,.0045,6,10),h);W.position.lerpVectors(J,lt,ht),W.rotation.y=mt%2===0?Math.PI/2:0,W.rotation.x=.3,y.add(W)}}const z=Ma(new T(0,-C+M+.015,0),new T(0,-C+M+.13,0),.011,h);y.add(z);const N=new tt(new Be(.09,.06,.05,2,.012),l);N.position.set(0,-C+M+.035,0),f.add(N),N.position.set(0,M+.035,0),R(f,S/2+.0025,Math.min(.2,M*.9)),x=S/2,g=M,p=M,_=!0,o.position.y=eo,v.snap(0),E.snap(0)}else if(e.kind==="torso"){const M=e.size,S=M*1.38,C=.022;o.position.set(e.x,0,e.z),m=o;const D=new tt(new Be(M+.2,.045,.44,2,.015),l);D.position.y=.0225,o.add(D);for(const N of[-1,1]){const Y=new tt(new Be(.11,.055,.44,2,.012),u);Y.position.set(N*(M/2+.04),.03,0),o.add(Y)}y=new jt,y.name="torso_sway",y.position.y=.045,o.add(y),v=new _e(0,72,4.2,1),E=new _e(0,64,4.2,1);const k=e.centerY-y.position.y,H=k-S*.42,V=new tt(new Be(.065,H+.05,.065,2,.014),l);V.position.set(0,H/2,0),V.castShadow=!0,y.add(V);for(const N of[-1,1]){const Y=Ma(new T(N*(M*.34),.02,0),new T(N*.02,.34,0),.018,l);o.add(Y)}f=new jt,f.name="torso_plate",f.position.set(0,k,0),f.userData.targetId=t,y.add(f);const G=new tt(new Be(M,S,C,3,.035),l);G.castShadow=!0,f.add(G);const j=new tt(new Pe(M*.965,S*.965),c);j.position.z=C/2+.001,j.castShadow=!0,f.add(j);const z=new tt(new Pe(M*.965,S*.965),c);z.position.z=-C/2-.001,z.rotation.y=Math.PI,f.add(z);for(const N of[-1,1])for(const Y of[-1,1]){const J=new tt(new ce(.012,.012,.012,10),l);J.rotation.x=Math.PI/2,J.position.set(N*M*.41,Y*S*.425,C/2+.006),f.add(J)}R(f,C/2+.0028,Math.min(.23,M*.48)),x=C/2,g=M/2,p=S/2,v.snap(0),E.snap(0)}else{const M=e.size,S=M*1.64,C=.022;o.position.set(e.x,0,e.z),m=o;const D=new tt(new Be(M+.16,.035,.42,2,.012),l);D.position.y=.0175,o.add(D);const k=new tt(new ke(M+.18,.022,.03),u);k.position.set(0,.032,.205),o.add(k);const H=new tt(new Be(.3,.06,.07,2,.018),d);H.position.set(0,.065,-.19),o.add(H);const V=.115,G=new tt(new ce(.022,.022,M*.76,16),l);G.rotation.z=Math.PI/2,G.position.set(0,V,0),o.add(G);for(const ht of[-1,1]){const W=new tt(new Be(.04,.13,.14,2,.012),l);W.position.set(ht*(M*.37),.08,0),W.castShadow=!0,o.add(W)}y=new jt,y.name="popper_hinge",y.position.set(0,V,0),o.add(y),A=new _e(0,26,5.8,1);const j=e.centerY-V,z=Math.max(.1,j-S/2+.07),N=new tt(new Be(.062,z,.032,2,.01),l);N.position.set(0,z/2-.02,0),N.castShadow=!0,y.add(N);const Y=new tt(new ce(.045,.045,.06,16),l);Y.rotation.z=Math.PI/2,Y.position.set(0,0,0),y.add(Y),f=new jt,f.name="popper_plate",f.position.set(0,j,0),f.userData.targetId=t,y.add(f);const J=new tt(new Be(M,S,C,3,.028),l);J.castShadow=!0,f.add(J);const lt=new tt(new Pe(M*.955,S*.96),c);lt.position.z=C/2+.001,lt.castShadow=!0,f.add(lt);const yt=new tt(new Pe(M*.955,S*.96),c);yt.position.z=-C/2-.001,yt.rotation.y=Math.PI,f.add(yt);const mt=new tt(new Be(M*.62,.09,C+.006,2,.012),l);mt.position.set(0,-S/2+.055,0),f.add(mt),R(f,C/2+.0028,Math.min(.2,M*.58)),x=C/2,g=M/2,p=S/2,A.snap(0)}const L={id:t,label:s,spec:e,kind:e.kind,root:o,plateGroup:f,facingGroup:m,plateHalfThickness:x,halfWidth:g,halfHeight:p,isRound:_,swing:y,swingX:v,swingZ:E,popperSpring:A,knocked:!1,marks:[],hitCount:0,pitchScale:e.kind==="gong"?Ot.clamp(.235/e.size,.82,1.2):1+t%5*.035-.06,zoneMask:ur(e.x,e.z)};return this.targetsById.set(t,L),L}buildResetSwitch(t,e){const n=this.resetSwitch;n.name="range_reset_switch",n.position.copy(this.resetSwitchPosition),n.rotation.y=-.55,this.group.add(n);const i=new Nt({color:2896943,roughness:.55,metalness:.6,envMap:e,envMapIntensity:.5}),s=new Nt({color:1119251,roughness:.5,metalness:.55,envMap:e,envMapIntensity:.4}),o=new Nt({color:12622370,roughness:.55,metalness:.35}),a=new tt(new Be(.58,.055,.42,2,.018),s);a.position.y=.0275,a.castShadow=!0,n.add(a);const c=new tt(new Be(.4,.92,.26,3,.03),i);c.position.y=.51,c.castShadow=!0,n.add(c);const l=new tt(new ke(.405,.05,.265),o);l.position.y=.33,n.add(l);const h=new tt(new ce(.028,.028,.92,10),s);h.position.set(-.235,.5,-.03),n.add(h);const d=new jt;d.name="reset_console",d.position.set(0,1.06,.06),d.rotation.x=-.72,n.add(d);const u=new tt(new Be(.5,.37,.075,3,.022),i);u.castShadow=!0,d.add(u),this.buttonRingMaterial=new Nt({color:1714720,emissive:3342229,emissiveIntensity:1.6,roughness:.35,metalness:.4});const f=new tt(new An(.105,.019,12,36),this.buttonRingMaterial);f.position.set(0,-.015,.043),d.add(f);const m=new tt(new ce(.125,.135,.025,32),s);m.rotation.x=Math.PI/2,m.position.set(0,-.015,.04),d.add(m),this.buttonMaterial=new Nt({color:998181,emissive:3800988,emissiveIntensity:2.2,roughness:.28,metalness:.2}),this.buttonMesh=new tt(new ce(.083,.092,.058,32),this.buttonMaterial),this.buttonMesh.rotation.x=Math.PI/2,this.buttonMesh.position.set(0,-.015,.068),this.buttonMesh.userData.resetButton=!0,this.buttonMesh.castShadow=!0,d.add(this.buttonMesh);const x=new tt(new Pe(.42,.079),new Qe({map:this.labelTexture,toneMapped:!1}));x.position.set(0,.127,.039),d.add(x),x.raycast=()=>{},this.resetLight=new mi(4652962,.7,2.2,2),this.resetLight.position.set(0,1.12,.3),n.add(this.resetLight),t.updateMatrixWorld(!0),d.updateWorldMatrix(!0,!0),this.buttonMesh.getWorldPosition(this.buttonWorldPosition),this.resetMask=ur(this.resetSwitchPosition.x,this.resetSwitchPosition.z)}setVisibilityMask(t){if(t===this.visibleMask)return;this.visibleMask=t;for(const n of this.targets){const i=(n.zoneMask&t)!==0;n.root.visible!==i&&(n.root.visible=i)}const e=(this.resetMask&t)!==0;this.resetSwitch.visible!==e&&(this.resetSwitch.visible=e)}update(t,e){const n=Math.min(t,.05);for(const s of this.targets)s.kind==="gong"&&s.swing&&s.swingX&&s.swingZ?(s.swingX.step(n,0),s.swingZ.step(n,0),s.swing.rotation.x=Ot.clamp(s.swingX.value,-1.15,1.15),s.swing.rotation.z=Ot.clamp(s.swingZ.value,-1.15,1.15)):s.kind==="torso"&&s.swing&&s.swingX&&s.swingZ?(s.swingX.step(n,0),s.swingZ.step(n,0),s.swing.rotation.x=Ot.clamp(s.swingX.value,-.3,.3),s.swing.rotation.z=Ot.clamp(s.swingZ.value,-.3,.3)):s.kind==="popper"&&s.swing&&s.popperSpring&&(s.popperSpring.step(n),s.swing.rotation.x=Ot.clamp(s.popperSpring.value,-1.36,.08));this.resetPulse=Math.max(0,this.resetPulse-n*1.5),this.buttonPress.step(n,0);const i=1.6+this.resetPulse*5.5+Math.sin(e*2.8)*.35;this.buttonMaterial.emissiveIntensity=1.8+i*.7,this.buttonRingMaterial.emissiveIntensity=1.2+this.resetPulse*4+Math.sin(e*2.8+.6)*.28,this.resetLight.intensity=.65+this.resetPulse*2.4+Math.sin(e*2.8)*.18,this.buttonMesh.position.z=.068-Math.min(.024,this.buttonPress.value*.014)}resolveTargetId(t){let e=t;for(;e;){const n=e.userData.targetId;if(typeof n=="number")return n;e=e.parent}return null}isResetObject(t){let e=t;for(;e;){if(e.userData.resetButton===!0)return!0;e=e.parent}return!1}getHitMeshes(){return[...this.targets.map(t=>t.plateGroup),this.buttonMesh]}setQuality(t){this.resetLight.visible=t!=="potato"}hit(t,e,n,i,s=1){const o=this.targetsById.get(t);if(!o)return null;this.hitCountTotal+=1,o.hitCount+=1;const a=o.plateGroup.worldToLocal(e.clone()),c=o.facingGroup.getWorldQuaternion(new Se).invert(),l=i.clone().applyQuaternion(c).normalize(),h=o.plateGroup.getWorldQuaternion(new Se).invert(),u=n.clone().applyQuaternion(h).normalize().z>=0?1:-1;let f=a.x,m=a.y;if(o.isRound){const v=Math.hypot(f,m),E=Math.max(.02,o.halfWidth-.035);if(v>E){const A=E/v;f*=A,m*=A}}else f=Ot.clamp(f,-o.halfWidth+.025,o.halfWidth-.025),m=Ot.clamp(m,-o.halfHeight+.03,o.halfHeight-.03);const x=new tt(this.splashGeometry,this.leadMaterial),g=(o.kind==="gong"?.12:.112)*(.9+Math.random()*.25);for(x.scale.set(g,g,1),x.position.set(f,m,u*(o.plateHalfThickness+.0052)),x.rotation.y=u>0?0:Math.PI,x.rotation.z=Math.random()*Math.PI*2,x.raycast=()=>{},x.renderOrder=2,o.plateGroup.add(x),o.marks.push(x);o.marks.length>7;){const v=o.marks.shift();v&&o.plateGroup.remove(v)}const p=(1+Math.min(.5,o.hitCount*.015))*Ot.clamp(s,.6,1.35);let _=!1;return o.kind==="gong"&&o.swingX&&o.swingZ?(o.swingX.impulse(-l.z*(1.42/Math.sqrt(Math.max(.6,eo-o.spec.centerY)))*p),o.swingZ.impulse(l.x*.92*p)):o.kind==="torso"&&o.swingX&&o.swingZ?(o.swingX.impulse(l.z*1.22*p),o.swingZ.impulse(-l.x*.82*p)):o.kind==="popper"&&o.popperSpring&&(o.knocked?o.popperSpring.impulse(-.55):(o.knocked=!0,_=!0,o.popperSpring.configure(14.5,3.9,1),o.popperSpring.target=-1.33,o.popperSpring.impulse((-5.4-Math.min(2.2,Math.abs(l.z)*1.4))*Ot.clamp(s,.85,1.12)))),{kind:o.kind,pitchScale:o.pitchScale*(1+(Math.random()-.5)*.025),knockedNow:_,label:o.label}}resetAll(){this.resetPulse=1,this.buttonPress.impulse(4.4),this.hitCountTotal=0;for(const t of this.targets){for(const e of t.marks)t.plateGroup.remove(e);if(t.marks.length=0,t.hitCount=0,t.kind==="popper"&&t.popperSpring){const e=t.knocked||Math.abs(t.popperSpring.value)>.08;t.knocked=!1,t.popperSpring.configure(27,5.2,1),t.popperSpring.target=0,e&&t.popperSpring.impulse(2.4)}else t.swingX&&t.swingZ&&(t.swingZ.impulse((Math.random()-.5)*.25),t.swingX.impulse((Math.random()-.5)*.18))}}isNearResetSwitch(t){const e=t.x-this.resetSwitchPosition.x,n=t.z-this.resetSwitchPosition.z;return e*e+n*n<2.15*2.15}getButtonWorldPosition(t){return this.buttonMesh.getWorldPosition(t)}get knockedCount(){return this.targets.reduce((t,e)=>t+(e.knocked?1:0),0)}get totalHits(){return this.hitCountTotal}get targetCount(){return this.targets.length}}const g1=`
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
          <span class="hud-ammo-current" id="hud-ammo-current">17</span>
          <span class="hud-ammo-reserve">/ <span id="hud-ammo-reserve">68</span></span>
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
        <div><kbd>H</kbd><span>Diagnostics panel</span></div>
        <div><kbd>P</kbd><span>Potato mode (low graphics)</span></div>
      </div>
      <div class="overlay-note" id="overlay-note">Headphones recommended. Click the viewport to capture the mouse. Esc pauses.</div>
    </div>
  </div>
`;class x1{onBegin;onCycleQuality;hud;overlay;overlayTitle;overlaySub;overlayError;loadFill;loadMsg;loadPct;beginButton;note;timeEl;dateEl;fpsEl;feedEl;toastEl;resetEl;lightChip;lightState;laserChip;laserState;stanceEl;reloadEl;reloadFill;reloadPct;hitsEl;knockedEl;ammoEl;ammoCurrent;ammoReserve;qualityEl;feed=[];toastTimer=0;toastToken=0;lastSecond=-1;mode="loading";constructor(t){const e=document.createElement("div");e.id="hud-layer",e.innerHTML=g1,t.appendChild(e),this.hud=this.el("hud"),this.overlay=this.el("overlay"),this.overlayTitle=this.el("overlay-title"),this.overlaySub=this.el("overlay-sub"),this.overlayError=this.el("overlay-error"),this.loadFill=this.el("overlay-load-fill"),this.loadMsg=this.el("overlay-load-msg"),this.loadPct=this.el("overlay-load-pct"),this.beginButton=this.el("overlay-begin"),this.note=this.el("overlay-note"),this.timeEl=this.el("hud-time"),this.dateEl=this.el("hud-date"),this.fpsEl=this.el("hud-fps"),this.feedEl=this.el("hud-feed"),this.toastEl=this.el("hud-toast"),this.resetEl=this.el("hud-reset"),this.lightChip=this.el("hud-light"),this.lightState=this.el("hud-light-state"),this.laserChip=this.el("hud-laser"),this.laserState=this.el("hud-laser-state"),this.stanceEl=this.el("hud-stance"),this.reloadEl=this.el("hud-reload"),this.reloadFill=this.el("hud-reload-fill"),this.reloadPct=this.el("hud-reload-pct"),this.hitsEl=this.el("hud-hits"),this.knockedEl=this.el("hud-knocked"),this.ammoEl=this.el("hud-ammo"),this.ammoCurrent=this.el("hud-ammo-current"),this.ammoReserve=this.el("hud-ammo-reserve"),this.qualityEl=this.el("hud-quality"),this.beginButton.addEventListener("click",()=>{this.beginButton.disabled||this.onBegin?.()}),this.qualityEl.addEventListener("mousedown",n=>{n.stopPropagation(),n.preventDefault()}),this.qualityEl.addEventListener("click",n=>{n.stopPropagation(),this.onCycleQuality?.()})}setQualityLabel(t){const e=t==="potato"?"Potato":t==="balanced"?"Balanced":"High";this.setText(this.qualityEl,`Quality: ${e}`),this.qualityEl.dataset.mode=t}get isPlayingVisible(){return this.mode==="hidden"}get overlayMode(){return this.mode}el(t){const e=document.getElementById(t);if(!e)throw new Error(`BodycamHUD: missing #${t}`);return e}setText(t,e){t.textContent!==e&&(t.textContent=e)}showOverlay(t){this.mode=t,this.overlay.dataset.mode=t,this.overlay.classList.remove("is-hidden"),this.hud.classList.add("is-hidden")}showLoading(t,e="INITIALIZING"){this.showOverlay("loading"),this.setProgress(t,e)}setProgress(t,e){const n=Math.min(1,Math.max(0,t)),i=`${Math.round(n*100)}%`;this.loadFill.style.width=i,this.setText(this.loadPct,i),e&&this.setText(this.loadMsg,e)}showReady(t="Start recording",e="Live-fire training range"){this.showOverlay("ready"),this.overlayTitle.textContent="Killhouse 03",this.setText(this.overlaySub,e),this.setProgress(1,"Range ready"),this.overlayError.textContent="",this.beginButton.disabled=!1,this.beginButton.textContent=t,this.setText(this.note,"Headphones recommended. Click the viewport to capture the mouse. Esc pauses.")}showPaused(t="Pointer released. Session is frozen.",e="Resume recording"){this.showOverlay("paused"),this.overlayTitle.textContent="Recording paused",this.setText(this.overlaySub,t),this.overlayError.textContent="",this.beginButton.disabled=!1,this.beginButton.textContent=e,this.setText(this.note,"Press H for the diagnostics panel while paused.")}showError(t){this.showOverlay("error"),this.overlayTitle.textContent="Camera unavailable",this.setText(this.overlaySub,"The body-worn camera could not start."),this.overlayError.textContent=t,this.beginButton.disabled=!0,this.beginButton.textContent="Unavailable"}hideOverlay(){this.mode="hidden",this.overlay.dataset.mode="hidden",this.overlay.classList.add("is-hidden"),this.hud.classList.remove("is-hidden")}pushHit(t,e,n){const i=performance.now(),s=document.createElement("div");s.className=`hud-hit${n?" is-down":""}`;const o=document.createElement("span");o.className="hud-hit-label",o.textContent=t;const a=document.createElement("span");for(a.className="hud-hit-tag",a.textContent=n?"DOWN":"HIT",s.append(o,a),this.feedEl.appendChild(s),this.feed.push({el:s,removeAt:i+2600});this.feed.length>5;)this.feed.shift()?.el.remove()}flashToast(t,e="info"){this.toastToken+=1;const n=this.toastToken;window.clearTimeout(this.toastTimer),this.toastEl.textContent=t,this.toastEl.dataset.tone=e,this.toastEl.classList.add("is-on"),this.toastTimer=window.setTimeout(()=>{n===this.toastToken&&this.toastEl.classList.remove("is-on")},1700)}clearFeed(){for(const t of this.feed)t.el.remove();this.feed.length=0}update(t,e){const n=new Date(Date.now()),i=n.getSeconds();if(i!==this.lastSecond){this.lastSecond=i;const a=String(n.getHours()).padStart(2,"0"),c=String(n.getMinutes()).padStart(2,"0"),l=String(i).padStart(2,"0");this.setText(this.timeEl,`${a}:${c}:${l}`),this.setText(this.dateEl,`${n.getFullYear()}.${String(n.getMonth()+1).padStart(2,"0")}.${String(n.getDate()).padStart(2,"0")}`)}this.setText(this.fpsEl,`${Math.round(t.fps)} FPS`),this.setText(this.ammoCurrent,String(t.ammo)),this.setText(this.ammoReserve,String(t.reserve));const s=t.ammo===0;this.ammoEl.classList.toggle("is-low",t.ammo>0&&t.ammo<=4),this.ammoEl.classList.toggle("is-empty",s&&!t.isReloading),this.ammoEl.classList.toggle("is-loading",t.isReloading),this.lightChip.classList.toggle("is-on",t.flashlightOn),this.laserChip.classList.toggle("is-on",t.laserOn),this.setText(this.lightState,t.flashlightOn?"ON":"OFF"),this.setText(this.laserState,t.laserOn?"ON":"OFF"),this.setText(this.stanceEl,t.stance),this.stanceEl.dataset.stance=t.stance;const o=t.isReloading;if(this.reloadEl.classList.toggle("is-active",o),o){const a=`${Math.round(Math.max(0,Math.min(1,t.reloadProgress))*100)}%`;this.reloadFill.style.width=a,this.setText(this.reloadPct,a)}this.setText(this.hitsEl,String(t.hits)),this.setText(this.knockedEl,`${t.knocked}/${t.popperTotal}`),this.knockedEl.classList.toggle("is-alert",t.popperTotal>0&&t.knocked>=t.popperTotal),this.resetEl.classList.toggle("is-visible",t.nearReset&&!o);for(let a=this.feed.length-1;a>=0;a--){const c=this.feed[a];e>=c.removeAt&&(c.el.remove(),this.feed.splice(a,1))}}}const zd={fisheye:.55,deadzone:4.5,stiffness:150,exposure:0,grain:.55,chromatic:.5,vignette:.62,motionBlur:.75,bloom:.55,bob:1,fov:96,autoExposure:!0},Ri=r=>`${Math.round(r*100)}%`,_1=r=>`${r>=0?"+":"−"}${Math.abs(r).toFixed(2)} EV`,Wh=[{key:"fisheye",label:"FISHEYE LENS",min:0,max:1,step:.01,format:Ri},{key:"deadzone",label:"AIM DEADZONE",min:0,max:12,step:.1,format:r=>`${r.toFixed(1)}°`},{key:"stiffness",label:"SPRING STIFFNESS",min:40,max:360,step:1,format:r=>r.toFixed(0)},{key:"exposure",label:"EXPOSURE BIAS",min:-2,max:2,step:.05,format:_1},{key:"grain",label:"SENSOR GRAIN",min:0,max:1.5,step:.01,format:Ri},{key:"chromatic",label:"CHROMATIC ABERRATION",min:0,max:1,step:.01,format:Ri},{key:"vignette",label:"VIGNETTE",min:0,max:1,step:.01,format:Ri},{key:"motionBlur",label:"MOTION BLUR",min:0,max:1.5,step:.01,format:Ri},{key:"bloom",label:"HIGHLIGHT BLOOM",min:0,max:1.5,step:.01,format:Ri},{key:"bob",label:"HEAD BOB SCALE",min:0,max:2,step:.01,format:Ri},{key:"fov",label:"BASE FOV",min:78,max:112,step:1,format:r=>`${r.toFixed(0)}°`}];class v1{onChange;onOpen;onClose;onQuality;root;settings;valueEls=new Map;inputEls=new Map;qualityBtns=new Map;autoInput;fpsEl;evEl;modeEl;openState=!1;constructor(t,e,n){this.settings=e,this.onChange=n;const i=document.createElement("aside");i.id="debug-panel",i.className="debug-panel",i.setAttribute("aria-hidden","true"),i.innerHTML=`
      <header class="debug-head">
        <div>
          <span class="debug-kicker">AXON BODY 3 // FIELD SERVICE</span>
          <h2>DIAGNOSTICS <span>[H]</span></h2>
        </div>
        <button class="debug-close" type="button" aria-label="Close debug panel">×</button>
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
        <span>H · CLOSE</span>
      </footer>
    `,t.appendChild(i),this.root=i;const s=i.querySelector(".debug-rows");if(!s)throw new Error("DebugPanel: missing rows container");for(const d of Wh){const u=document.createElement("label");u.className="debug-row";const f=document.createElement("span");f.className="debug-row-head";const m=document.createElement("span");m.textContent=d.label;const x=document.createElement("output");x.className="debug-row-value",f.append(m,x);const g=document.createElement("input");g.type="range",g.min=String(d.min),g.max=String(d.max),g.step=String(d.step),g.value=String(this.settings[d.key]),g.dataset.key=d.key,g.addEventListener("input",()=>{const p=Number(g.value);this.settings[d.key]=p,x.textContent=d.format(p),this.emit()}),u.append(f,g),s.appendChild(u),this.valueEls.set(d.key,x),this.inputEls.set(d.key,g)}const o=document.createElement("label");o.className="debug-row debug-toggle";const a=document.createElement("span");a.textContent="AUTO EXPOSURE";const c=document.createElement("input");c.type="checkbox",c.checked=this.settings.autoExposure,c.addEventListener("change",()=>{this.settings.autoExposure=c.checked,this.emit()}),o.append(a,c),s.appendChild(o),this.autoInput=c,this.fpsEl=i.querySelector("#debug-fps")??i.appendChild(document.createElement("span")),this.evEl=i.querySelector("#debug-ev")??i.appendChild(document.createElement("span")),this.modeEl=i.querySelector("#debug-mode")??i.appendChild(document.createElement("span")),i.querySelector(".debug-close")?.addEventListener("click",()=>this.close()),i.querySelector(".debug-reset")?.addEventListener("click",()=>this.restoreDefaults()),i.querySelectorAll(".debug-quality-opts button").forEach(d=>{const u=d.dataset.quality;u&&(this.qualityBtns.set(u,d),d.addEventListener("click",()=>this.onQuality?.(u)))}),this.syncControls()}setQuality(t){for(const[e,n]of this.qualityBtns){const i=e===t;n.classList.toggle("is-active",i),n.setAttribute("aria-pressed",i?"true":"false")}}get isOpen(){return this.openState}emit(){this.onChange?.({...this.settings})}syncControls(){for(const t of Wh){const e=this.inputEls.get(t.key),n=this.valueEls.get(t.key);e&&(e.value=String(this.settings[t.key])),n&&(n.textContent=t.format(this.settings[t.key]))}this.autoInput.checked=this.settings.autoExposure}restoreDefaults(){Object.assign(this.settings,zd),this.syncControls(),this.emit()}open(){this.openState||(this.openState=!0,this.root.classList.add("is-open"),this.root.setAttribute("aria-hidden","false"),this.syncControls(),this.onOpen?.())}close(){this.openState&&(this.openState=!1,this.root.classList.remove("is-open"),this.root.setAttribute("aria-hidden","true"),this.onClose?.())}toggle(){this.openState?this.close():this.open()}setReadout(t,e,n){if(!this.openState)return;const i=`${Math.round(t)} FPS`;this.fpsEl.textContent!==i&&(this.fpsEl.textContent=i);const s=`AE ${e>=0?"+":"−"}${Math.abs(e).toFixed(2)} EV`;this.evEl.textContent!==s&&(this.evEl.textContent=s),this.modeEl.textContent!==n&&(this.modeEl.textContent=n),this.root.dataset.mode=n}}const Hd="killhouse.quality",ya=["high","balanced","potato"],M1={high:"High",balanced:"Balanced",potato:"Potato"};function y1(){try{const r=window.localStorage.getItem(Hd);if(r==="high"||r==="balanced"||r==="potato")return r}catch{}return"high"}function S1(r){try{window.localStorage.setItem(Hd,r)}catch{}}const Xh={x:0,y:0,amount:0};function b1(r){const t=window.devicePixelRatio||1;return r==="potato"?Math.min(t,1)*.55:r==="balanced"?Math.min(t,1)*.85:Math.min(t,1.25)}function $s(){return new Promise(r=>{window.requestAnimationFrame(()=>r())})}async function w1(){const r=document.querySelector("#app");if(!r)throw new Error("KILLHOUSE: #app container is missing");const e=new URLSearchParams(window.location.search).get("autostart")==="1",n=document.createElement("canvas");n.id="viewport",n.tabIndex=0,n.setAttribute("role","application"),n.setAttribute("aria-label","Killhouse first-person viewport"),r.appendChild(n);const i=new x1(r);i.showLoading(.01,"Starting renderer");let s=y1(),o=s==="balanced"?"balanced":"high",a=!1;const c={warm:0,time:0,frames:0};function l(){return b1(s)}const h={...zd},d=new f_,u=new Zx(n);e&&u.setUnlockedInput(!0),n.addEventListener("mousedown",()=>{u.isLocked||u.requestPointerLock()});let f=null,m=!1,x=0,g=!1;const p=new v1(r,h,N=>{y(N)});p.onOpen=()=>{f&&m&&!e&&u.exitPointerLock()};let _;try{_=new jx({canvas:n,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(N){const Y=N instanceof Error?N.message:String(N);i.showError(`WebGL2 could not be initialised in this browser.
${Y}`);return}_.setPixelRatio(l()),_.setSize(window.innerWidth,window.innerHeight,!1),_.shadowMap.enabled=!0,_.shadowMap.type=Yh,_.toneMapping=Fn,_.outputColorSpace=be,_.setClearColor(263687,1);function y(N){if(!f)return;f.rig.setDeadzoneDegrees(N.deadzone),f.rig.setSpringStiffness(N.stiffness),f.rig.setBobScale(N.bob),f.rig.setBaseFov(N.fov);const Y=s==="balanced";f.post.setParams({fisheye:N.fisheye,chromatic:Y?N.chromatic*.6:N.chromatic,vignette:N.vignette,grain:Y?N.grain*.7:N.grain,bloom:Y?0:N.bloom,motionBlur:Y?0:N.motionBlur,exposureBias:N.exposure,autoExposure:N.autoExposure})}function v(){const N=window.innerWidth,Y=window.innerHeight,J=l();_.setPixelRatio(J),_.setSize(N,Y,!1),f&&(f.camera.aspect=N/Y,f.camera.updateProjectionMatrix(),f.post.setSize(N,Y,J))}function E(N){return N==="potato"?"Potato mode on — 0.55x resolution, no shadows, no post FX (P to undo)":N==="balanced"?"Balanced mode — 0.85x resolution, no MSAA, bloom and motion blur off":"High quality — full bodycam post FX and shadows"}function A(N,Y,J=!0){if(s=N,N!=="potato"&&(o=N),c.warm=0,c.time=0,c.frames=0,!f)return;const lt=f;_.shadowMap.enabled=N!=="potato",lt.weapon.setQuality(N),lt.ballistics.setQuality(N),lt.map.setQuality(N),lt.targets.setQuality(N),lt.post.setQuality(N),y(lt.settings),v(),lt.hud.setQualityLabel(N),lt.debugPanel.setQuality(N),J&&S1(N),Y&&lt.hud.flashToast(E(N),"info")}function R(N){a=!0,A(N,!0)}i.onCycleQuality=()=>{if(!f)return;const N=ya[(ya.indexOf(s)+1)%ya.length];R(N)},p.onQuality=N=>{f&&(a=!0,A(N,!0))};function L(){p.isOpen?p.close():p.open()}i.onBegin=()=>{if(d.unlock(),!!f){if(e){m=!0,i.hideOverlay();return}if(u.isLocked){m=!0,i.hideOverlay();return}u.requestPointerLock(),window.clearTimeout(x),x=window.setTimeout(()=>{u.isLocked||m||(M(),g||(g=!0,i.flashToast("Free-mouse mode: park the cursor on an edge to keep turning","info")))},650)}},u.onLockChange=N=>{if(f)if(N){if(g=!1,e){u.consumeMouseDelta();return}window.clearTimeout(x),m=!0,p.isOpen&&p.close(),i.hideOverlay(),u.consumeMouseDelta()}else!e&&m&&!u.hasUnlockedInput&&(m=!1,i.showPaused())},u.onLockError=()=>{!f||u.isLocked||(e||M(),g||(g=!0,i.flashToast("Free-mouse mode: park the cursor on an edge to keep turning","info")))};function M(){!f||m||(u.setUnlockedInput(!0),m=!0,p.isOpen&&p.close(),i.hideOverlay())}window.addEventListener("resize",()=>{v(),c.warm=0,c.time=0,c.frames=0}),document.addEventListener("visibilitychange",()=>{document.hidden&&m&&!e&&u.exitPointerLock()});function S(N){N.targets.resetAll(),N.audio.resetClunk(),N.audio.resetBeep(),N.audio.resetMechanism(),N.rig.addPositionJolt(.02,.012),N.hud.clearFeed(),N.hud.flashToast("Targets reset","info")}try{i.setProgress(.03,"Loading pistol");const N=await $_(_,Tt=>{i.setProgress(.03+Math.min(1,Math.max(0,Tt))*.42,"Loading pistol")});i.setProgress(.46,"Loading arms");const Y=await Xl.load(N.environment);await $s();const J=window.innerWidth,lt=window.innerHeight,yt=new md,mt=new qe(96,J/lt,.025,70);yt.add(mt);const ht=new Qx(mt),W=new $x,$=new u_(_,yt,mt);$.setSize(J,lt,l());const ft=_.capabilities.getMaxAnisotropy();i.setProgress(.78,"Building range"),await $s();const wt=new Pv(yt,W,N.environment,ft);W.setSpawn(wt.spawn.x,wt.spawn.z),i.setProgress(.84,"Setting targets"),await $s();const ut=new m1(yt,N.environment,ft);W.addBox(ut.resetSwitchPosition.x-.36,ut.resetSwitchPosition.x+.36,0,1.5,ut.resetSwitchPosition.z-.36,ut.resetSwitchPosition.z+.36);const kt=ut.targets.reduce((Tt,Ct)=>Tt+(Ct.kind==="popper"?1:0),0);i.setProgress(.88,"Preparing ballistics"),await $s();const Wt=new s1({scene:yt,camera:mt,audio:d,targets:ut,physics:W,solids:wt.solids,environment:N.environment,onTargetHit:Tt=>{i.pushHit(Tt.label,Tt.kind,Tt.knockedNow)},onReset:()=>{i.clearFeed(),i.flashToast("Targets reset","info")}}),I=new d1(yt,mt,ht,W,d,Wt,N,Y);I.onShotFired=()=>{$.kickExposure(.32+I.lastShotStrength*.14)},I.onDryFire=()=>{i.flashToast("Slide locked — press R to reload","warn")},I.syncLightVisuals(),f={renderer:_,scene:yt,camera:mt,rig:ht,physics:W,map:wt,targets:ut,ballistics:Wt,weapon:I,post:$,input:u,audio:d,hud:i,debugPanel:p,settings:h,testMode:e,popperTotal:kt,...{teleport(Tt,Ct,vt=0,ne=0){W.setSpawn(Tt,Ct),ht.reset(vt,ne)},aimAt(Tt,Ct,vt){const ne=mt.getWorldPosition(new T),bt=Tt-ne.x,Xt=Ct-ne.y,we=vt-ne.z,Me=Math.atan2(-bt,-we),P=Math.atan2(Xt,Math.hypot(bt,we));ht.reset(Me,P)},resetTargets(){f&&S(f)},setQuality(Tt,Ct=!0){Ct&&(a=!0),A(Tt,!1)},getQuality(){return s}}},window.__killhouse=f,A(s,!1,!1),ht.update(1/60,W,{lean:0,ads:0,sprinting:!1}),I.update(1/60,u),u.consumeMouseDelta(),u.endFrame(),i.setProgress(.94,"Calibrating camera"),await $s(),$.render(1/60,Xh,0),$.autoExpose.reset(_,1.2),e?(m=!0,i.hideOverlay()):i.showReady("Start recording")}catch(N){console.error("[KILLHOUSE] Boot failed",N),i.showError(N instanceof Error?N.message:String(N));return}let C=0;function D(N,Y,J){const{rig:lt,physics:yt,weapon:mt,targets:ht,audio:W,map:$,ballistics:ft,hud:wt}=N,ut=u.consumeMouseDelta(),kt=u.getEdgeTurn();if(kt.x!==0||kt.y!==0){const vt=780*Y;ut.x+=kt.x*vt,ut.y+=kt.y*vt}lt.applyLook(ut.x,ut.y);const Wt=u.getMoveAxes(),I=u.sprintHeld,te=mt.getAdsRequest(u,Wt.forward,I),Tt=te>.5,Ct=I&&!Tt&&!mt.isReloading;yt.update(Y,{forward:Wt.forward,strafe:Wt.strafe,sprint:Ct,speedScale:mt.getSpeedScale(Tt),yaw:lt.getAimYaw()}),lt.update(Y,yt,{lean:u.getLeanAxis(),ads:te,sprinting:yt.sprinting}),mt.update(Y,u),u.wasPressed("KeyX")&&(ht.isNearResetSwitch(yt.position)?S(N):wt.flashToast("Reset console is in the entry bay","warn")),yt.justStepped&&W.footstep($.getFloorSurface(yt.position.x,yt.position.z),yt.sprinting),C=Math.max(0,C-Y),C<=0&&mt.reserve<mt.reserveMax&&$.getNearbyAmmoCrate(yt.position.x,yt.position.z)>=0&&(mt.refillReserve(),C=3,W.uiClick(),wt.flashToast(`Ammo crate — reserve ${mt.reserve}`,"info")),$.update(Y,J,N.camera.position),ht.update(Y,J),ft.update(Y)}let k=performance.now(),H=0,V=60,G=1e3/60,j=1.2;function z(N){if(window.requestAnimationFrame(z),!f)return;const Y=f;n.classList.toggle("is-playing",m);const J=Math.min(Math.max((N-k)/1e3,0),.1);k=N,G+=(J*1e3-G)*.08,V=1e3/Math.max(G,.001);const lt=Math.min(J,.05);if(u.wasPressed("KeyH")&&L(),u.wasPressed("KeyP")&&R(s==="potato"?o:"potato"),m&&document.visibilityState!=="hidden"){if(c.warm+=J,c.warm>3&&!a&&s!=="potato"&&(c.time+=J,c.frames+=1,c.time>=2.5)){const $=c.frames/c.time;if(c.time=0,c.frames=0,$<24){const ft=s==="high"?"balanced":"potato";A(ft,!1),Y.hud.flashToast(`Low FPS (${Math.round($)}) — switched to ${M1[ft]} mode. P toggles potato.`,"info")}}}else c.warm=0,c.time=0,c.frames=0;let yt=Xh;m&&(H+=lt,D(Y,lt,H),yt=Y.rig.getMotionBlur());const mt=Y.map.updateVisibility(Y.camera);Y.targets.setVisibilityMask(mt),Y.ballistics.setVisibilityMask(mt),Y.post.render(m?lt:0,yt,H);const ht=Y.weapon,W=ht.isReloading?"RELOAD":Y.rig.adsBlend>.55?"ADS":Y.rig.sprintBlend>.45?"SPRINT":"HIP";Y.hud.update({ammo:ht.ammo,magazineSize:ht.magazineSize,reserve:ht.reserve,flashlightOn:ht.flashlightOn,laserOn:ht.laserOn,isReloading:ht.isReloading,reloadProgress:ht.reloadFraction,stance:W,hits:Y.targets.totalHits,knocked:Y.targets.knockedCount,popperTotal:Y.popperTotal,nearReset:Y.targets.isNearResetSwitch(Y.physics.position),fps:V},N),p.isOpen&&(j=Y.post.readExposureEv()),p.setReadout(V,Number.isFinite(j)?j:0,m?"LIVE":"PAUSED"),u.endFrame()}k=performance.now(),window.requestAnimationFrame(z)}w1().catch(r=>{console.error("[KILLHOUSE] Fatal error",r)});

/* Splash English. Uses three.js (MIT) */
(()=>{var L0=Object.defineProperty;var k0=(n,e,t)=>e in n?L0(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Pf=(n,e,t)=>k0(n,typeof e!="symbol"?e+"":e,t);var _p=0,hu=1,wp=2;var za=1,Mp=2,Dr=3,Ni=0,Si=1,jt=2,Gs=0,Nr=1,Ga=2,uu=3,du=4,Sp=5;var Hs=100,Tp=101,Ap=102,Ep=103,Rp=104,Cp=200,Ip=201,Pp=202,Lp=203,fu=204,pu=205,kp=206,Dp=207,Np=208,Fp=209,Up=210,Op=211,Bp=212,zp=213,Gp=214,cl=0,hl=1,ul=2,mr=3,dl=4,fl=5,pl=6,ml=7,mu=0,Hp=1,Vp=2,rn=0,gu=1,bu=2,xu=3,vu=4,yu=5,_u=6,wu=7,Zh="attached",Wp="detached",Mu=300,rs=301,vs=302,Ha=303,Va=304,Pi=1e3,Qi=1001,gs=1002,gt=1003,Fr=1004;var Wa=1005;var mt=1006,Dl=1007;var ai=1008;var Fi=1009,Su=1010,Tu=1011,Ur=1012,Nl=1013,Ui=1014,Ti=1015,Ai=1016,Fl=1017,Ul=1018,Vs=1020,Au=35902,Eu=35899,Ru=1021,Cu=1022,Oi=1023,An=1026,In=1027,Or=1028,Ol=1029,ys=1030,Bl=1031;var zl=1033,qa=33776,Xa=33777,ja=33778,Ka=33779,Gl=35840,Hl=35841,Vl=35842,Wl=35843,ql=36196,Xl=37492,jl=37496,Kl=37488,Yl=37489,Ya=37490,$l=37491,Jl=37808,Zl=37809,Ql=37810,ec=37811,tc=37812,ic=37813,nc=37814,sc=37815,rc=37816,ac=37817,oc=37818,lc=37819,cc=37820,hc=37821,uc=36492,dc=36494,fc=36495,pc=36283,mc=36284,$a=36285,gc=36286;var Ns=2300,Fs=2301,ol=2302,Qh=2303,eu=2400,tu=2401,iu=2402,qp=2500;var Iu=0,Ja=1,Br=2,Xp=3200;var bc=0,jp=1,Gt="",Zt="srgb",hi="srgb-linear",xa="linear",ft="srgb";var ll=7680;var Kp=519,Yp=512,$p=513,Jp=514,Za=515,Zp=516,Qp=517,Pu=518,Lu=519,ku=35044,Qa=35048;var Du="300 es",en=2e3,gr=2001;function D0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var N0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N0.Float16Array=Float16Array);function F0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function em(){let n=br("canvas");return n.style.display="block",n}var Lf={},xr=null;function va(...n){let e="THREE."+n.shift();xr?xr("log",e,...n):console.log(e,...n)}function tm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=tm(n);let e="THREE."+n.shift();if(xr)xr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=tm(n);let e="THREE."+n.shift();if(xr)xr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function tn(...n){let e=n.join(" ");e in Lf||(Lf[e]=!0,Le(...n))}function im(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var nm={[cl]:cl,[ul]:pl,[dl]:dl,[mr]:fl,[hl]:hl,[pl]:ul,[ml]:ml,[fl]:mr},En=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,ga=Math.PI/180,Us=180/Math.PI;function Pn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gi[n&255]+gi[n>>8&255]+gi[n>>16&255]+gi[n>>24&255]+"-"+gi[e&255]+gi[e>>8&255]+"-"+gi[e>>16&15|64]+gi[e>>24&255]+"-"+gi[t&63|128]+gi[t>>8&255]+"-"+gi[t>>16&255]+gi[t>>24&255]+gi[i&255]+gi[i>>8&255]+gi[i>>16&255]+gi[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Nu(n,e){return(n%e+e)%e}function U0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function O0(n,e,t){return n!==e?(t-n)/(e-n):0}function ba(n,e,t){return(1-t)*n+t*e}function B0(n,e,t,i){return ba(n,e,1-Math.exp(-t*i))}function z0(n,e=1){return e-Math.abs(Nu(n,e*2)-e)}function G0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function H0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function V0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function W0(n,e){return n+Math.random()*(e-n)}function q0(n){return n*(.5-Math.random())}function X0(n){n!==void 0&&(kf=n);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j0(n){return n*ga}function K0(n){return n*Us}function Y0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function eo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function J0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Uu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var vc={DEG2RAD:ga,RAD2DEG:Us,generateUUID:Pn,clamp:Je,euclideanModulo:Nu,mapLinear:U0,inverseLerp:O0,lerp:ba,damp:B0,pingpong:z0,smoothstep:G0,smootherstep:H0,randInt:V0,randFloat:W0,randFloatSpread:q0,seededRandom:X0,degToRad:j0,radToDeg:K0,isPowerOfTwo:Y0,ceilPowerOfTwo:$0,floorPowerOfTwo:eo,setQuaternionFromProperEuler:J0,normalize:Uu,denormalize:Fu},Hu=class Hu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hu.prototype.isVector2=!0;var Ie=Hu,ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),w=Math.sin(x);p=Math.sin(p*x)/w,o=Math.sin(o*x)/w,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var I=Vu,Ah=new I,Df=new ri,Wu=class Wu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],x=s[1],w=s[4],M=s[7],A=s[2],S=s[5],b=s[8];return r[0]=a*v+o*x+l*A,r[3]=a*m+o*w+l*S,r[6]=a*p+o*M+l*b,r[1]=c*v+h*x+u*A,r[4]=c*m+h*w+u*S,r[7]=c*p+h*M+u*b,r[2]=d*v+f*x+g*A,r[5]=d*m+f*w+g*S,r[8]=d*p+f*M+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var He=Wu,Eh=new He,Nf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let n={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gt?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hi]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:Nf,fromXYZ:Ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Nf,fromXYZ:Ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}var $e=Z0();function Xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{er===void 0&&(er=br("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xn(t[i]/255)*255):t[i]=Xn(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q0=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rh(s[a].image)):r.push(Rh(s[a]))}else r=Rh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var eb=0,Ch=new I,Ot=class n extends En{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=mt,a=ai,o=Oi,l=Fi,c=n.DEFAULT_ANISOTROPY,h=Gt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=Pn(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Mu;Ot.DEFAULT_ANISOTROPY=1;var qu=class qu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,A=(p+1)/2,S=(h+d)/4,b=(u+v)/4,T=(g+m)/4;return w>M&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=S/i,r=b/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=b/r,s=T/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qu.prototype.isVector4=!0;var et=qu,bl=class extends En{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},jn=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var kl=class kl{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tb,e,ib)}lookAt(e,t,i){let s=this.elements;return Gi.subVectors(e,t),Gi.lengthSq()===0&&(Gi.z=1),Gi.normalize(),us.crossVectors(i,Gi),us.lengthSq()===0&&(Math.abs(i.z)===1?Gi.x+=1e-4:Gi.z+=1e-4,Gi.normalize(),us.crossVectors(i,Gi)),us.normalize(),Po.crossVectors(Gi,us),s[0]=us.x,s[4]=Po.x,s[8]=Gi.x,s[1]=us.y,s[5]=Po.y,s[9]=Gi.y,s[2]=us.z,s[6]=Po.z,s[10]=Gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],x=i[3],w=i[7],M=i[11],A=i[15],S=s[0],b=s[4],T=s[8],P=s[12],R=s[1],F=s[5],O=s[9],D=s[13],U=s[2],W=s[6],$=s[10],V=s[14],Q=s[3],q=s[7],ee=s[11],ve=s[15];return r[0]=a*S+o*R+l*U+c*Q,r[4]=a*b+o*F+l*W+c*q,r[8]=a*T+o*O+l*$+c*ee,r[12]=a*P+o*D+l*V+c*ve,r[1]=h*S+u*R+d*U+f*Q,r[5]=h*b+u*F+d*W+f*q,r[9]=h*T+u*O+d*$+f*ee,r[13]=h*P+u*D+d*V+f*ve,r[2]=g*S+v*R+m*U+p*Q,r[6]=g*b+v*F+m*W+p*q,r[10]=g*T+v*O+m*$+p*ee,r[14]=g*P+v*D+m*V+p*ve,r[3]=x*S+w*R+M*U+A*Q,r[7]=x*b+w*F+M*W+A*q,r[11]=x*T+w*O+M*$+A*ee,r[15]=x*P+w*D+M*V+A*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],x=l*f-c*d,w=o*f-c*u,M=o*d-l*u,A=a*f-c*h,S=a*d-l*h,b=a*u-o*h;return t*(v*x-m*w+p*M)-i*(g*x-m*A+p*S)+s*(g*w-v*A+p*b)-r*(g*M-v*S+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=t*o-i*a,w=t*l-s*a,M=t*c-r*a,A=i*l-s*o,S=i*c-r*o,b=s*c-r*l,T=h*v-u*g,P=h*m-d*g,R=h*p-f*g,F=u*m-d*v,O=u*p-f*v,D=d*p-f*m,U=x*D-w*O+M*F+A*R-S*P+b*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return e[0]=(o*D-l*O+c*F)*W,e[1]=(s*O-i*D-r*F)*W,e[2]=(v*b-m*S+p*A)*W,e[3]=(d*S-u*b-f*A)*W,e[4]=(l*R-a*D-c*P)*W,e[5]=(t*D-s*R+r*P)*W,e[6]=(m*M-g*b-p*w)*W,e[7]=(h*b-d*M+f*w)*W,e[8]=(a*O-o*R+c*T)*W,e[9]=(i*R-t*O-r*T)*W,e[10]=(g*S-v*M+p*x)*W,e[11]=(u*M-h*S-f*x)*W,e[12]=(o*P-a*F-l*T)*W,e[13]=(t*F-i*P+s*T)*W,e[14]=(v*w-g*A-m*x)*W,e[15]=(h*A-u*w+d*x)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=l*c,w=l*h,M=l*u,A=i.x,S=i.y,b=i.z;return s[0]=(1-(v+p))*A,s[1]=(f+M)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+w)*b,s[9]=(m-x)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);let c=1/a,h=1/o,u=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=en,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===en)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===gr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=en,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===en)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===gr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};kl.prototype.isMatrix4=!0;var Ne=kl,tr=new I,fn=new Ne,tb=new I(0,0,0),ib=new I(1,1,1),us=new I,Po=new I,Gi=new I,Uf=new Ne,Of=new ri,Vi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Of.setFromEuler(this),this.setFromQuaternion(Of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nb=0,Bf=new I,ir=new ri,zn=new Ne,Lo=new I,aa=new I,sb=new I,rb=new ri,zf=new I(1,0,0),Gf=new I(0,1,0),Hf=new I(0,0,1),Vf={type:"added"},ab={type:"removed"},nr={type:"childadded",child:null},Ih={type:"childremoved",child:null},Ph=!0,Lh=!0,zt=class n extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Vi,i=new ri,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new He}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Lh,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return Bf.copy(e).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lo.copy(e):Lo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(aa,Lo,this.up):zn.lookAt(Lo,aa,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(zn),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vf),nr.child=e,this.dispatchEvent(nr),nr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ab),Ih.child=e,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vf),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,sb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,rb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh=e}};zt.DEFAULT_UP=new I(0,1,0);var dt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ob={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ob)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function kh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=Nu(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=kh(a,r,e+1/3),this.g=kh(a,r,e),this.b=kh(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=sm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return $e.workingToColorSpace(bi.copy(this),e),Math.round(Je(bi.r*255,0,255))*65536+Math.round(Je(bi.g*255,0,255))*256+Math.round(Je(bi.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(bi.copy(this),t);let i=bi.r,s=bi.g,r=bi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=Zt){$e.workingToColorSpace(bi.copy(this),e);let t=bi.r,i=bi.g,s=bi.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(Is),pn.s===0&&(pn.h=Is.h),Is.s===0&&(Is.h=pn.h);let i=ba(pn.h,Is.h,t),s=ba(pn.s,Is.s,t),r=ba(pn.l,Is.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new ke;ke.NAMES=sm;var Kn=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mn=new I,Gn=new I,Dh=new I,Hn=new I,sr=new I,rr=new I,Wf=new I,Nh=new I,Fh=new I,Uh=new I,Oh=new et,Bh=new et,zh=new et,_a=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mn.subVectors(s,t),Gn.subVectors(i,t),Dh.subVectors(e,t);let a=mn.dot(mn),o=mn.dot(Gn),l=mn.dot(Dh),c=Gn.dot(Gn),h=Gn.dot(Dh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Oh.setScalar(0),Bh.setScalar(0),zh.setScalar(0),Oh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(Bh,r.y),a.addScaledVector(zh,r.z),a}static isFrontFacing(e,t,i,s){return mn.subVectors(i,t),Gn.subVectors(e,t),mn.cross(Gn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),mn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,i),rr.subVectors(r,i),Nh.subVectors(e,i);let l=sr.dot(Nh),c=rr.dot(Nh);if(l<=0&&c<=0)return t.copy(i);Fh.subVectors(e,s);let h=sr.dot(Fh),u=rr.dot(Fh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(sr,a);Uh.subVectors(e,r);let f=sr.dot(Uh),g=rr.dot(Uh);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(rr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Wf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Wf,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(sr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ko.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(e.matrixWorld),this.union(ko)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oa),Do.subVectors(this.max,oa),ar.subVectors(e.a,oa),or.subVectors(e.b,oa),lr.subVectors(e.c,oa),!Gh(lb,ar,or,lr,Do)))return!1;ds.subVectors(or,ar),fs.subVectors(lr,or),Ps.subVectors(ar,lr);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Ps.z,Ps.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Ps.z,0,-Ps.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Ps.y,Ps.x,0];return Gh(t,ar,or,lr,Do)?(No.crossVectors(ds,fs),t=[No.x,No.y,No.z],Gh(t,ar,or,lr,Do)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new I,new I,new I,new I,new I,new I,new I,new I],gn=new I,ko=new Wi,ar=new I,or=new I,lr=new I,ds=new I,fs=new I,Ps=new I,oa=new I,Do=new I,No=new I,Ls=new I,lb=[1,0,0,0,1,0,0,0,1];function Gh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ls.fromArray(n,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xt=new I,Fo=new Ie,cb=0,ht=class extends En{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.array)}};var _r=class extends ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wr=class extends ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},hb=new Wi,la=new I,Hh=new I,Li=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Hh)),this.expandByPoint(la.copy(e.center).sub(Hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ub=0,Zi=new Ne,Vh=new zt,cr=new I,Hi=new Wi,ca=new Wi,Mn=new I,Uo=new I,Oo=new I,yt=class n extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D0(e)?wr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zi.makeRotationFromQuaternion(e),this.applyMatrix4(Zi),this}rotateX(e){return Zi.makeRotationX(e),this.applyMatrix4(Zi),this}rotateY(e){return Zi.makeRotationY(e),this.applyMatrix4(Zi),this}rotateZ(e){return Zi.makeRotationZ(e),this.applyMatrix4(Zi),this}translate(e,t,i){return Zi.makeTranslation(e,t,i),this.applyMatrix4(Zi),this}scale(e,t,i){return Zi.makeScale(e,t,i),this.applyMatrix4(Zi),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Uo.addVectors(this.boundingBox.min,Hi.min),Oo.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(Uo),this.boundingBox.expandByPoint(Oo)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Uo.addVectors(Hi.min,ca.min),Oo.addVectors(Hi.max,ca.max),Hi.expandByPoint(Uo),Hi.expandByPoint(Oo)):(Hi.expandByPoint(ca.min),Hi.expandByPoint(ca.max))}Hi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mn.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(e,c),Mn.add(cr)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ht(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new I,l[P]=new I;let h=new I,u=new I,d=new I,f=new Ie,g=new Ie,v=new Ie,m=new I,p=new I;function x(P,R,F){c[P]=c[R]=c[F]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,F),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(O),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(O),o[P].add(m),o[R].add(m),o[F].add(m),l[P].add(p),l[R].add(p),l[F].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,R=w.length;P<R;++P){let F=w[P],O=F.start,D=F.count;for(let U=O,W=Math.min(e.count,O+D);U<W;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new I,A=new I,S=new I,b=new I;function T(P){S.fromBufferAttribute(s,P),b.copy(S);let R=o[P];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),A.crossVectors(b,R);let O=A.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,O)}for(let P=0,R=i.count;P<R;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ht(d,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ku,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function qf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Pn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var wi=new I,Sr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?xc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix4(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyNormalMatrix(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.transformDirection(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.data.array)}},Wh=new I,db=new I,fb=new He,bn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Wh.subVectors(i,t).cross(db.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fb.getNormalMatrix(e),s=this.coplanarPoint(Wh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pb=0,ki=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Nr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=pu,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new I,qh=new I,Bo=new I,zo=new I,Os=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qh.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(qh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bo),o=zo.dot(this.direction),l=-zo.dot(Bo),c=zo.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qh).addScaledVector(Bo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=i.x-a.x,x=i.y-a.y,w=i.z-a.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(h),b,T,P,R,F,O,D,U,W,$,V,Q;if(M>=A&&M>=S?(P=l,O=u,W=g,Q=p,l>=0?(b=c,T=h,R=d,F=f,D=v,U=m,$=x,V=w):(b=h,T=c,R=f,F=d,D=m,U=v,$=w,V=x)):A>=S?(P=c,O=d,W=v,Q=x,c>=0?(b=h,T=l,R=f,F=u,D=m,U=g,$=w,V=p):(b=l,T=h,R=u,F=f,D=g,U=m,$=p,V=w)):(P=h,O=f,W=m,Q=w,h>=0?(b=l,T=c,R=u,F=d,D=g,U=v,$=p,V=x):(b=c,T=l,R=d,F=u,D=v,U=g,$=x,V=p)),P===0)return null;let q=b/P,ee=T/P,ve=1/P,we=R-q*O,tt=F-ee*O,Y=D-q*W,ge=U-ee*W,Se=$-q*Q,Fe=V-ee*Q,be=Se*ge-Fe*Y,We=we*Fe-tt*Se,Wt=Y*tt-ge*we;if(s){if(be<0||We<0||Wt<0)return null}else if((be<0||We<0||Wt<0)&&(be>0||We>0||Wt>0))return null;let Ue=be+We+Wt;if(Ue===0)return null;let pt=ve*(be*O+We*W+Wt*Q);return(Ue>0?pt<0:pt>0)?null:this.at(pt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xf=new Ne,ks=new Os,Go=new Li,jf=new I,Ho=new I,Vo=new I,Wo=new I,Kf=new I,Yf=new I,$f=new I,qo=new Ie,Xo=new Ie,jo=new Ie,Xh=new et,Ko=new et,Jf=new I,Yo=new I,Ke=class extends zt{constructor(e=new yt,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ko.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Xh.fromBufferAttribute(a[c],t),o?Ko.addScaledVector(Xh,u):Ko.addScaledVector(Xh.sub(i),u))}i.add(Ko)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(Go.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Go,jf)===null||ks.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&(Xf.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Xf),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,A=w;M<A;M+=3){let S=o.getX(M),b=o.getX(M+1),T=o.getX(M+2);s=$o(this,p,e,i,c,h,u,S,b,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=$o(this,a,e,i,c,h,u,x,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,A=w;M<A;M+=3){let S=M,b=M+1,T=M+2;s=$o(this,p,e,i,c,h,u,S,b,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,w=m+1,M=m+2;s=$o(this,a,e,i,c,h,u,x,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mb(n,e,t,i,s,r,a,o){let l;if(e.side===Si?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ni,o),l===null)return null;Yo.copy(o),Yo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:n}}function $o(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ho),n.getVertexAttribute("position",l,Vo),n.getVertexAttribute("position",c,Wo);let h=mb(n,e,t,i,Ho,Vo,Wo,Jf);if(h){let u=new I;_a.getBarycoord(Jf,Ho,Vo,Wo,u),s&&(n.getVertexAttribute("uv",o,qo),n.getVertexAttribute("uv",l,Xo),n.getVertexAttribute("uv",c,jo),h.uv=new Ie().addScaledVector(qo,u.x).addScaledVector(Xo,u.y).addScaledVector(jo,u.z)),r&&(n.getVertexAttribute("uv1",o,qo),n.getVertexAttribute("uv1",l,Xo),n.getVertexAttribute("uv1",c,jo),h.uv1=new Ie().addScaledVector(qo,u.x).addScaledVector(Xo,u.y).addScaledVector(jo,u.z)),a&&(n.getVertexAttribute("normal",o,Kf),n.getVertexAttribute("normal",l,Yf),n.getVertexAttribute("normal",c,$f),h.normal=new I().addScaledVector(Kf,u.x).addScaledVector(Yf,u.y).addScaledVector($f,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};_a.getNormal(Ho,Vo,Wo,d.normal),h.face=d,h.barycoord=u}return h}var ha=new et,Zf=new et,Qf=new et,ep=new et,ua=new et,Jo=new I,jh=new Li,tp=new Ne,Kh=new Os,wa=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zh,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Jo),this.boundingBox.expandByPoint(Jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Jo),this.boundingSphere.expandByPoint(Jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jh.copy(this.boundingSphere),jh.applyMatrix4(s),e.ray.intersectsSphere(jh)!==!1&&(tp.copy(s).invert(),Kh.copy(e.ray).applyMatrix4(tp),!(this.boundingBox!==null&&Kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kh)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(ua.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,ua),i.x=ua.x,i.y=ua.y,i.z=ua.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Zf.fromBufferAttribute(s.attributes.skinIndex,e),Qf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ha.copy(t),t.set(0,0,0,0)):(ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Qf.getComponent(r);if(a!==0){let o=Zf.getComponent(r);ep.copy(ha).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(ep,a)}}return t.isVector4&&(t.w=ha.w),t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends Ot{constructor(e=null,t=1,i=1,s,r,a,o,l,c=gt,h=gt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ip=new Ne,gb=new Ne,Ma=class n{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:gb;ip.multiplyMatrices(o,t[r]),ip.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ar(t,e,e,Oi,Ti);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new Tr),this.bones.push(a),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},xn=class extends ht{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new Ne,np=new Ne,Zo=[],sp=new Wi,bb=new Ne,da=new Ke,fa=new Li,Yn=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hr),sp.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(sp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hr),fa.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),np.multiplyMatrices(i,hr),da.matrixWorld=np,da.raycast(e,Zo);for(let a=0,o=Zo.length;a<o;a++){let l=Zo[a];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Or,Ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ds=new Li,xb=new Ie(.5,.5),Qo=new I,bs=class{constructor(e=new bn,t=new bn,i=new bn,s=new bn,r=new bn,a=new bn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=en,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-g,A-x).normalize(),s[1].setComponents(c+a,f+h,p+g,A+x).normalize(),s[2].setComponents(c+o,f+u,p+v,A+w).normalize(),s[3].setComponents(c-o,f-u,p-v,A-w).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,A-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-M).normalize(),t===en)s[5].setComponents(c+l,f+d,p+m,A+M).normalize();else if(t===gr)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=xb.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qo.x=s.normal.x>0?e.max.x:e.min.x,Qo.y=s.normal.y>0?e.max.y:e.min.y,Qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rp=new Ne,vl=class n{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(rp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Er=class extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new I,_l=new I,ap=new Ne,pa=new Os,el=new Li,Yh=new I,op=new I,Bs=class extends zt{constructor(e=new yt,t=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yl.fromBufferAttribute(t,s-1),_l.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yl.distanceTo(_l);e.setAttribute("lineDistance",new wt(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;ap.copy(s).invert(),pa.copy(e.ray).applyMatrix4(ap);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=h.getX(v),x=h.getX(v+1),w=tl(this,e,pa,l,p,x,v);w&&t.push(w)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=tl(this,e,pa,l,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=tl(this,e,pa,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=tl(this,e,pa,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(yl.fromBufferAttribute(o,s),_l.fromBufferAttribute(o,r),t.distanceSqToSegment(yl,_l,Yh,op)>i)return;Yh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yh);if(!(c<e.near||c>e.far))return{distance:c,point:op.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var lp=new I,cp=new I,Sa=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)lp.fromBufferAttribute(t,s),cp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+lp.distanceTo(cp);e.setAttribute("lineDistance",new wt(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hp=new Ne,nu=new Os,il=new Li,nl=new I,Aa=class extends zt{constructor(e=new yt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;hp.copy(s).invert(),nu.copy(e.ray).applyMatrix4(hp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);nl.fromBufferAttribute(u,m),up(nl,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)nl.fromBufferAttribute(u,g),up(nl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function up(n,e,t,i,s,r,a){let o=nu.distanceSqToPoint(n);if(o<t){let l=new I;nu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ea=class extends Ot{constructor(e=[],t=rs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$n=class extends Ot{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sn=class extends Ot{constructor(e,t,i=Ui,s,r,a,o=gt,l=gt,c,h=An,u=1){if(h!==An&&h!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ra=class extends sn{constructor(e,t=Ui,i=rs,s,r,a=gt,o=gt,l,c=An){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ca=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cr=class n extends yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function g(v,m,p,x,w,M,A,S,b,T,P){let R=M/b,F=A/T,O=M/2,D=A/2,U=S/2,W=b+1,$=T+1,V=0,Q=0,q=new I;for(let ee=0;ee<$;ee++){let ve=ee*F-D;for(let we=0;we<W;we++){let tt=we*R-O;q[v]=tt*x,q[m]=ve*w,q[p]=U,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(we/b),u.push(1-ee/T),V+=1}}for(let ee=0;ee<T;ee++)for(let ve=0;ve<b;ve++){let we=d+ve+W*ee,tt=d+ve+W*(ee+1),Y=d+(ve+1)+W*(ee+1),ge=d+(ve+1)+W*ee;l.push(we,tt,ge),l.push(tt,Y,ge),Q+=6}o.addGroup(f,Q,P),f+=Q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ia=class n extends yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;x(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function x(){let M=new I,A=new I,S=0,b=(t-e)/i;for(let T=0;T<=r;T++){let P=[],R=T/r,F=R*(t-e)+e;for(let O=0;O<=s;O++){let D=O/s,U=D*l+o,W=Math.sin(U),$=Math.cos(U);A.x=F*W,A.y=-R*i+m,A.z=F*$,u.push(A.x,A.y,A.z),M.set(W,b,$).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-R),P.push(g++)}v.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let R=v[P][T],F=v[P+1][T],O=v[P+1][T+1],D=v[P][T+1];(e>0||P!==0)&&(h.push(R,F,D),S+=3),(t>0||P!==r-1)&&(h.push(F,O,D),S+=3)}c.addGroup(p,S,0),p+=S}function w(M){let A=g,S=new Ie,b=new I,T=0,P=M===!0?e:t,R=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),g++;let F=g;for(let O=0;O<=s;O++){let U=O/s*l+o,W=Math.cos(U),$=Math.sin(U);b.x=P*$,b.y=m*R,b.z=P*W,u.push(b.x,b.y,b.z),d.push(0,R,0),S.x=W*.5+.5,S.y=$*.5*R+.5,f.push(S.x,S.y),g++}for(let O=0;O<s;O++){let D=A+O,U=F+O;M===!0?h.push(U,U+1,D):h.push(U+1,U,D),T+=3}c.addGroup(p,T,M===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pa=class n extends yt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new Ie,f=new I,g=new I,v=new I,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){let w=i+x*h*s,M=Math.sin(w),A=Math.cos(w);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=S/(e.length-1),o.push(d.x,d.y);let b=l[3*S+0]*M,T=l[3*S+1],P=l[3*S+0]*A;c.push(b,T,P)}}for(let x=0;x<t;x++)for(let w=0;w<e.length-1;w++){let M=w+x*e.length,A=M,S=M+e.length,b=M+e.length+1,T=M+1;r.push(A,S,T),r.push(b,T,S)}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var xi=class n extends yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*d-a;for(let w=0;w<c;w++){let M=w*u-r;g.push(M,-x,0),v.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let w=x+c*p,M=x+c*(p+1),A=x+1+c*(p+1),S=x+1+c*p;f.push(w,M,S),f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var La=class n extends yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let x=[],w=p/i,M=a+w*o,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A),b=0;p===0&&a===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let P=T/t,R=s+P*r;u.x=-S*Math.cos(R),u.y=A,u.z=S*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(P+b,1-w),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let w=h[p][x+1],M=h[p][x],A=h[p+1][x],S=h[p+1][x+1];(p!==0||a>0)&&f.push(w,M,S),(p!==i-1||l<Math.PI)&&f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(dp(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function vi(n){let e={};for(let t=0;t<n.length;t++){let i=Ws(n[t]);for(let s in i)e[s]=i[s]}return e}function dp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var rm={clone:Ws,merge:vi},yb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yb,this.fragmentShader=_b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=vb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends st{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zs=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mi=class extends zs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ml=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ms(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ma(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function wb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function fp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function Mb(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Rn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends Rn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tu:r=e,o=2*t-i;break;case iu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:a=e,l=2*i-t;break;case iu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+x*a[c+A]+w*a[l+A]+M*a[u+A];return r}},Al=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},El=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends Rn{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=f*d+g*2,x=u[p],w=u[p+1],M=e*d+g*2,A=h[M],S=h[M+1],b=Tb(i,t,x,A,s);r[g]=am(b,v,w,S,m)}return r}};function am(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Sb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Tb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=am(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Sb(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ma(e.settings)&&(i.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case Qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ma(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ma(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&F0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function mp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Fs;var Jn=class extends Di{constructor(e,t,i){super(e,t,i)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Ns;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};ka.prototype.ValueTypeName="color";var Zn=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};Zn.prototype.ValueTypeName="number";var Cl=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qn=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};Qn.prototype.ValueTypeName="quaternion";Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Di{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ns;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Di{constructor(e,t,i,s){super(e,t,i,s)}};xs.prototype.ValueTypeName="vector";var Da=class{constructor(e="",t=-1,i=[],s=qp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Eb(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Di.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=wb(l);l=fp(l,1,h),c=fp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Zn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ab(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zn;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return ka;case"quaternion":return Qn;case"bool":case"boolean":return Jn;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Eb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ab(n.type);if(n.times===void 0){let i=[],s=[];Mb(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),ma(n.settings)&&(t.settings={inTangents:ms(n.settings.inTangents,Float32Array),outTangents:ms(n.settings.outTangents,Float32Array)}),t}var Tn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(gp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!gp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Il=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},om=new Il,Cn=class{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn={},su=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends Cn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Tn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:i,onError:s});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=qn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:w,value:M})=>{if(w)p.close();else{v+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let S=0,b=h.length;S<b;S++){let T=h[S];T.onProgress&&T.onProgress(A)}p.enqueue(M),x()}},w=>{p.error(w)})}}});return new Response(m)}else throw new su(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Tn.add(`file:${e}`,c);let h=qn[e];delete qn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=qn[e];if(h===void 0)throw this.manager.itemError(e),c;delete qn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=new WeakMap,Pl=class extends Cn{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Tn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ur.get(a);u===void 0&&(u=[],ur.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=br("img");function l(){h(),t&&t(this);let u=ur.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ur.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Tn.remove(`image:${e}`);let d=ur.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ts=class extends Cn{constructor(e){super(e)}load(e,t,i,s){let r=new Ot,a=new Pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Pr=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var $h=new Ne,bp=new I,xp=new I,Lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($h,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sl=new I,rl=new ri,Sn=new I,is=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,rl,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,Sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(sl,rl,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new I,vp=new Ie,yp=new Ie,Qt=class extends is{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,vp,yp),t.subVectors(yp,vp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ru=class extends Lr{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Na=class extends Pr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ru}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},au=class extends Lr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Fa=class extends Pr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ns=class extends is{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends Lr{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Oa=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Jh=new WeakMap,Ba=class extends Cn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Tn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Jh.has(a)===!0?(s&&s(Jh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Tn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Jh.set(l,c),Tn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Tn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=-90,fr=1,kr=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(dr,fr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(dr,fr,e,t);r.layers=this.layers,this.add(r);let a=new Qt(dr,fr,e,t);a.layers=this.layers,this.add(a);let o=new Qt(dr,fr,e,t);o.layers=this.layers,this.add(o);let l=new Qt(dr,fr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(dr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===en)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ll=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",Rb=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",Cb="[^"+Bu.replace("\\.","")+"]",Ib=/((?:WC+[\/:])*)/.source.replace("WC",zu),Pb=/(WCOD+)?/.source.replace("WCOD",Cb),Lb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),kb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),Db=new RegExp("^"+Ib+Pb+Lb+kb+"$"),Nb=["material","materials","bones","map"],al=["__proto__","constructor","prototype"],lu=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rb,"")}static parseTrackName(e){let t=Db.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Nb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(al.includes(i)||al.includes(t.objectIndex)||al.includes(s)||al.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=lu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aM=new Float32Array(1);var Xu=class Xu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Xu.prototype.isMatrix2=!0;var cu=Xu;function Gu(n,e,t,i){let s=Fb(i);switch(t){case Ru:return n*e;case Or:return n*e/s.components*s.byteLength;case Ol:return n*e/s.components*s.byteLength;case ys:return n*e*2/s.components*s.byteLength;case Bl:return n*e*2/s.components*s.byteLength;case Cu:return n*e*3/s.components*s.byteLength;case Oi:return n*e*4/s.components*s.byteLength;case zl:return n*e*4/s.components*s.byteLength;case qa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ja:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Wl:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case Vl:return Math.max(n,8)*Math.max(e,8)/2;case ql:case Xl:case Kl:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jl:case Ya:case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uc:case dc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $a:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fb(n){switch(n){case Fi:case Su:return{byteLength:1,components:1};case Ur:case Tu:case Ai:return{byteLength:2,components:1};case Fl:case Ul:return{byteLength:2,components:4};case Ui:case Nl:case Ti:return{byteLength:4,components:1};case Au:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ob(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let v=d[f],m=d[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,v=d.length;g<v;g++){let m=d[g];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zb=`#ifdef USE_ALPHAHASH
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
#endif`,Gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jb=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Kb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$b=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zb=`#ifdef USE_IRIDESCENCE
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
#endif`,Qb=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ix=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Fx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ux=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Mv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,jv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,iy=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ay=`#define PHONG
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
}`,oy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,hy=`#define TOON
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
}`,uy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,dy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,gy=`uniform float rotation;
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
}`,by=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Bb,alphahash_pars_fragment:zb,alphamap_fragment:Gb,alphamap_pars_fragment:Hb,alphatest_fragment:Vb,alphatest_pars_fragment:Wb,aomap_fragment:qb,aomap_pars_fragment:Xb,batching_pars_vertex:jb,batching_vertex:Kb,begin_vertex:Yb,beginnormal_vertex:$b,bsdfs:Jb,iridescence_fragment:Zb,bumpmap_pars_fragment:Qb,clipping_planes_fragment:ex,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:nx,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:dx,emissivemap_pars_fragment:fx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:bx,envmap_pars_fragment:xx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Ix,envmap_vertex:yx,fog_vertex:_x,fog_pars_vertex:wx,fog_fragment:Mx,fog_pars_fragment:Sx,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Px,lights_toon_pars_fragment:Lx,lights_phong_fragment:kx,lights_phong_pars_fragment:Dx,lights_physical_fragment:Nx,lights_physical_pars_fragment:Fx,lights_fragment_begin:Ux,lights_fragment_maps:Ox,lights_fragment_end:Bx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Wx,map_fragment:qx,map_pars_fragment:Xx,map_particle_fragment:jx,map_particle_pars_fragment:Kx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:$x,morphinstance_vertex:Jx,morphcolor_vertex:Zx,morphnormal_vertex:Qx,morphtarget_pars_vertex:ev,morphtarget_vertex:tv,normal_fragment_begin:iv,normal_fragment_maps:nv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:av,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:uv,opaque_fragment:dv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:bv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:_v,shadowmap_vertex:wv,shadowmask_pars_fragment:Mv,skinbase_vertex:Sv,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Ev,specularmap_fragment:Rv,specularmap_pars_fragment:Cv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Pv,transmission_fragment:Lv,transmission_pars_fragment:kv,uv_pars_fragment:Dv,uv_pars_vertex:Nv,uv_vertex:Fv,worldpos_vertex:Uv,background_vert:Ov,background_frag:Bv,backgroundCube_vert:zv,backgroundCube_frag:Gv,cube_vert:Hv,cube_frag:Vv,depth_vert:Wv,depth_frag:qv,distance_vert:Xv,distance_frag:jv,equirect_vert:Kv,equirect_frag:Yv,linedashed_vert:$v,linedashed_frag:Jv,meshbasic_vert:Zv,meshbasic_frag:Qv,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:iy,meshmatcap_frag:ny,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:ay,meshphong_frag:oy,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:by},no=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cr(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Si,blending:Gs});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=mt),new kr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new kr(1,10,null),this._boxMesh=new Ke(new Cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===rs||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mc(n,e,t){return new no(n,{minFilter:ai,generateMipmaps:e,type:Ai,colorSpace:hi,depthBuffer:t})}function Gr(n,e,t){return new st({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Si,blending:Gs,depthTest:!1,depthWrite:!1})}function lm(n){return Gr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cm(n){return Gr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xy=256,hm=256,vy=512,Yu=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(eo(6/r),16),xy),o=Math.min(2*a,hm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Mc(a,!1,!1),i.texture.minFilter=mt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(eo(s),hm),vy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yy(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},kn={basic:{uniforms:vi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:vi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:vi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:vi([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:vi([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:vi([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:vi([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:vi([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:vi([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:vi([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:vi([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:vi([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:vi([me.lights,me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};kn.physical={uniforms:vi([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var yc={r:0,b:0,g:0},_y=new Ne,Im=new He;Im.set(-1,0,0,0,1,0,0,0,1);function wy(n,e,t,i,s,r){let a=new ke(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let b=S.mapping;(b===rs||b===vs||b===Ha||b===Va)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,b=f.get(A);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(A,b));let T=A.backgroundBlurriness;if(b.texture!==S||b.version!==S.pmremVersion||b.blurriness!==T){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Yu(n)),b.renderTarget=g.fromTexture(S,T,b.renderTarget),b.texture!==S&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),S.addEventListener("dispose",b.onTextureDispose),b.texture=S),b.version=S.pmremVersion,b.blurriness=T}return b.renderTarget.texture}function p(A){let S=!1,b=v(A);b===null?w(a,o):b&&b.isColor&&(w(b,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,S){let b=v(S);b&&b.isCubeTexture?(c===void 0&&(c=new Ke(new Cr(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:Ws(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Im),c.material.toneMapped=$e.getTransfer(b.colorSpace)!==ft,(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ke(new xi(2,2),new st({name:"BackgroundMaterial",uniforms:Ws(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=$e.getTransfer(b.colorSpace)!==ft,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,S){A.getRGB(yc,Ou(n)),t.buffers.color.setClear(yc.r,yc.g,yc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:p,addToRenderList:x,dispose:M}}function My(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,O,D,U,W){let $=!1,V=u(F,U,D,O);r!==V&&(r=V,c(r.object)),$=f(F,U,D,W),$&&g(F,U,D,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(F,O,D,U),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,O,D,U){let W=U.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let V=F.isInstancedMesh===!0?F.id:0,Q=$[V];Q===void 0&&(Q={},$[V]=Q);let q=Q[D.id];q===void 0&&(q={},Q[D.id]=q);let ee=q[W];return ee===void 0&&(ee=d(l()),q[W]=ee),ee}function d(F){let O=[],D=[],U=[];for(let W=0;W<t;W++)O[W]=0,D[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:U,object:F,attributes:{},index:null}}function f(F,O,D,U){let W=r.attributes,$=O.attributes,V=0,Q=D.getAttributes();for(let q in Q)if(Q[q].location>=0){let ve=W[q],we=$[q];if(we===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(we=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(we=F.instanceColor)),ve===void 0||ve.attribute!==we||we&&ve.data!==we.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function g(F,O,D,U){let W={},$=O.attributes,V=0,Q=D.getAttributes();for(let q in Q)if(Q[q].location>=0){let ve=$[q];ve===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ve=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ve=F.instanceColor));let we={};we.attribute=ve,ve&&ve.data&&(we.data=ve.data),W[q]=we,V++}r.attributes=W,r.attributesNum=V,r.index=U}function v(){let F=r.newAttributes;for(let O=0,D=F.length;O<D;O++)F[O]=0}function m(F){p(F,0)}function p(F,O){let D=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;D[F]=1,U[F]===0&&(n.enableVertexAttribArray(F),U[F]=1),W[F]!==O&&(n.vertexAttribDivisor(F,O),W[F]=O)}function x(){let F=r.newAttributes,O=r.enabledAttributes;for(let D=0,U=O.length;D<U;D++)O[D]!==F[D]&&(n.disableVertexAttribArray(D),O[D]=0)}function w(F,O,D,U,W,$,V){V===!0?n.vertexAttribIPointer(F,O,D,W,$):n.vertexAttribPointer(F,O,D,U,W,$)}function M(F,O,D,U){v();let W=U.attributes,$=D.getAttributes(),V=O.defaultAttributeValues;for(let Q in $){let q=$[Q];if(q.location>=0){let ee=W[Q];if(ee===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){let ve=ee.normalized,we=ee.itemSize,tt=e.get(ee);if(tt===void 0)continue;let Y=tt.buffer,ge=tt.type,Se=tt.bytesPerElement,Fe=ge===n.INT||ge===n.UNSIGNED_INT||ee.gpuType===Nl;if(ee.isInterleavedBufferAttribute){let be=ee.data,We=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Wt=ee.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ue=0;Ue<q.locationSize;Ue++)p(q.location+Ue,be.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ue=0;Ue<q.locationSize;Ue++)m(q.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ue=0;Ue<q.locationSize;Ue++)w(q.location+Ue,we/q.locationSize,ge,ve,We*Se,(Wt+we/q.locationSize*Ue)*Se,Fe)}else{if(ee.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)p(q.location+be,ee.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<q.locationSize;be++)m(q.location+be);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let be=0;be<q.locationSize;be++)w(q.location+be,we/q.locationSize,ge,ve,we*Se,we/q.locationSize*be*Se,Fe)}}else if(V!==void 0){let ve=V[Q];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(q.location,ve);break;case 3:n.vertexAttrib3fv(q.location,ve);break;case 4:n.vertexAttrib4fv(q.location,ve);break;default:n.vertexAttrib1fv(q.location,ve)}}}}x()}function A(){P();for(let F in i){let O=i[F];for(let D in O){let U=O[D];for(let W in U){let $=U[W];for(let V in $)h($[V].object),delete $[V];delete U[W]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let O=i[F.id];for(let D in O){let U=O[D];for(let W in U){let $=U[W];for(let V in $)h($[V].object),delete $[V];delete U[W]}}delete i[F.id]}function b(F){for(let O in i){let D=i[O];for(let U in D){let W=D[U];if(W[F.id]===void 0)continue;let $=W[F.id];for(let V in $)h($[V].object),delete $[V];delete W[F.id]}}}function T(F){for(let O in i){let D=i[O],U=F.isInstancedMesh===!0?F.id:0,W=D[U];if(W!==void 0){for(let $ in W){let V=W[$];for(let Q in V)h(V[Q].object),delete V[Q];delete W[$]}delete D[U],Object.keys(D).length===0&&delete i[O]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Sy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ty(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Oi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Fi&&b!==Ti&&!T&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:S}}function Ay(n){let e=this,t=null,i=0,s=!1,r=!1,a=new bn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,w=x*4,M=p.clippingState||null;l.value=M,M=h(g,d,w,f);for(let A=0;A!==w;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==v;++w,M+=4)a.copy(u[w]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var um=256,Ey=3,Ry=20,Pm=256,Lm=16,Cy=3,Iy=new I,Py=new ke,Sc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Iy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Py));let m=new kr(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(um,eo(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===vs?this._setSize(e.image.length===0?um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mc(e,!1,!1),i=Math.log2(e)-Ey;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ly(),this._integrationMaterial=ky());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Cy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Pm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Ly(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ky(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dy(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ry}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ny(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ha||f===Va)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new no(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ha||f===Va,v=f===rs||f===vs;if(g||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Sc(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Sc(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ha?d.mapping=rs:f===Va&&(d.mapping=vs),d}function l(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Fy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&tn("WebGLRenderer: "+i+" extension not supported."),s}}}function Uy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,w=m.count>=65535?wr:_r,M=new w(Math.ceil(x/3)*6,1),A=M.array;if(v!==null){let b=v.array;p=v.version;for(let T=0,P=0;T<x;T+=3){let R=b[T+0],F=b[T+1],O=b[T+2];A[P++]=R,A[P++]=F,A[P++]=F,A[P++]=O,A[P++]=O,A[P++]=R}}else{p=m.version;for(let b=0,T=0;b<x;b+=3){let P=b+0,R=b+1,F=b+2;A[T++]=P,A[T++]=R,A[T++]=R,A[T++]=F,A[T++]=F,A[T++]=P}}M.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,M)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Oy(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function By(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zy(n,e,t){let i=new WeakMap,s=new et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*u),b=new jn(S,M,A,u);b.type=Ti,b.needsUpdate=!0;let T=w*4;for(let R=0;R<u;R++){let F=m[R],O=p[R],D=x[R],U=M*A*4*R;for(let W=0;W<F.count;W++){let $=W*T;f===!0&&(s.fromBufferAttribute(F,W),S[U+$+0]=s.x,S[U+$+1]=s.y,S[U+$+2]=s.z,S[U+$+3]=0),g===!0&&(s.fromBufferAttribute(O,W),S[U+$+4]=s.x,S[U+$+5]=s.y,S[U+$+6]=s.z,S[U+$+7]=0),v===!0&&(s.fromBufferAttribute(D,W),S[U+$+8]=s.x,S[U+$+9]=s.y,S[U+$+10]=s.z,S[U+$+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new Ie(M,A)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Gy(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Hy={[gu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[vu]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function Vy(n,e,t,i,s,r){let a=new Bt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new yt;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let u=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(h,u),f=new ns(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,w=[],M=!1,A=performance.now();this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let T=0;T<w.length;T++){let P=w[T];P.setSize&&P.setSize(S,b)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let b=a.width,T=a.height;w.length>0&&o===null&&(o=new Bt(b,T,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(b,T,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new sn(b,T),r===!0&&(c.format=In,c.type=Vs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let F=w[R];F.setSize&&F.setSize(b,T),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===rn&&w.length===0)return!1;if(x=b,b!==null){let T=b.width,P=b.height;(a.width!==T||a.height!==P)&&this.setSize(T,P)}return M===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=rn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,m=!0;let b=performance.now(),T=(b-A)/1e3;A=b;let P=a,R=o;for(let F=0;F<w.length;F++){let O=w[F];O.enabled!==!1&&(O.render(S,R,P,T),O.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},$e.getTransfer(g)===ft&&(u.defines.SRGB_TRANSFER="");let F=Hy[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(x),S.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var km=new Ot,Dm=new sn(1,1),Nm=new Ra(1),Fm=new jn,Um=new xl,Om=new Ea,dm=[],fm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function Hr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function ei(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ti(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=fm[e];t===void 0&&(t=new Int32Array(e),fm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2fv(this.addr,e),ti(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ei(t,e))return;n.uniform3fv(this.addr,e),ti(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4fv(this.addr,e),ti(t,e)}}function Ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;gm.set(i),n.uniformMatrix2fv(this.addr,!1,gm),ti(t,i)}}function Yy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;mm.set(i),n.uniformMatrix3fv(this.addr,!1,mm),ti(t,i)}}function $y(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;pm.set(i),n.uniformMatrix4fv(this.addr,!1,pm),ti(t,i)}}function Jy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2iv(this.addr,e),ti(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;n.uniform3iv(this.addr,e),ti(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4iv(this.addr,e),ti(t,e)}}function t_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2uiv(this.addr,e),ti(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;n.uniform3uiv(this.addr,e),ti(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4uiv(this.addr,e),ti(t,e)}}function Ec(n){return n.version===0&&(n.compareFunction=Lu,n.needsUpdate=!0),n}function r_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ec(Dm):r=km,t.setTexture2D(e||r,s)}function a_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Um,s)}function o_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ec(Nm):r=Om,t.setTextureCube(e||r,s)}function l_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fm,s)}function c_(n){switch(n){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return jy;case 35674:return Ky;case 35675:return Yy;case 35676:return $y;case 5124:case 35670:return Jy;case 35667:case 35671:return Zy;case 35668:case 35672:return Qy;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return i_;case 36295:return n_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(n,e){n.uniform1fv(this.addr,e)}function u_(n,e){let t=Hr(e,this.size,2);n.uniform2fv(this.addr,t)}function d_(n,e){let t=Hr(e,this.size,3);n.uniform3fv(this.addr,t)}function f_(n,e){let t=Hr(e,this.size,4);n.uniform4fv(this.addr,t)}function p_(n,e){let t=Hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m_(n,e){let t=Hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g_(n,e){let t=Hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b_(n,e){n.uniform1iv(this.addr,e)}function x_(n,e){n.uniform2iv(this.addr,e)}function v_(n,e){n.uniform3iv(this.addr,e)}function y_(n,e){n.uniform4iv(this.addr,e)}function __(n,e){n.uniform1uiv(this.addr,e)}function w_(n,e){n.uniform2uiv(this.addr,e)}function M_(n,e){n.uniform3uiv(this.addr,e)}function S_(n,e){n.uniform4uiv(this.addr,e)}function T_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ec(Dm):a=km;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Um,r[a])}function E_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ec(Nm):a=Om;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fm,r[a])}function C_(n){switch(n){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return b_;case 35667:case 35671:return x_;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return __;case 36294:return w_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return R_}}var $u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C_(t.type)}},Zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ju=/(\w+)(\])?(\[|\.)?/g;function bm(n,e){n.seq.push(e),n.map[e.id]=e}function I_(n,e,t){let i=n.name,s=i.length;for(ju.lastIndex=0;;){let r=ju.exec(i),a=ju.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bm(t,c===void 0?new $u(o,n,e):new Ju(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Zu(o),bm(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function xm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P_=37297,L_=0;function k_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var vm=new He;function D_(n){$e._getMatrix(vm,$e.workingColorSpace,n);let e=`mat3( ${vm.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ym(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+k_(n.getShaderSource(e),o)}else return r}function N_(n,e){let t=D_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F_={[gu]:"Linear",[bu]:"Reinhard",[xu]:"Cineon",[vu]:"ACESFilmic",[_u]:"AgX",[wu]:"Neutral",[yu]:"Custom"};function U_(n,e){let t=F_[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new I;function O_(){$e.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function z_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function io(n){return n!==""}function _m(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(n){return n.replace(H_,V_)}function V_(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qu(t)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mm(n){return n.replace(W_,q_)}function q_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var X_={[za]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function j_(n){return X_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K_={[vs]:"ENVMAP_MODE_REFRACTION"};function Y_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":K_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[mu]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};function J_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$_[n.combine]||"ENVMAP_BLENDING_NONE"}function Z_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Y_(t),u=J_(t),d=B_(t),f=z_(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(io).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(io).join(`
`),m.length>0&&(m+=`
`)):(v=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rn?"#define TONE_MAPPING":"",t.toneMapping!==rn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==rn?U_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,N_("linearToOutputTexel",t.outputColorSpace),O_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),a=Qu(a),a=_m(a,t),a=wm(a,t),o=Qu(o),o=_m(o,t),o=wm(o,t),a=Mm(a),o=Mm(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+a,w=p+m+o,M=xm(s,s.VERTEX_SHADER,x),A=xm(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",U=F.trim(),W=O.trim(),$=D.trim(),V=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let q=ym(s,M,"vertex"),ee=ym(s,A,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+q+`
`+ee)}else U!==""?Le("WebGLProgram: Program Info Log:",U):(W===""||$==="")&&(Q=!1);Q&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:W,prefix:v},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(A),b=new zr(s,g),T=G_(s,g)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,P_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var Q_=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new td(e),t.set(e,i)),i}},td=class{constructor(e){this.id=Q_++,this.code=e,this.usedTimes=0}};function ew(n){return n===ys||n===Ya||n===$a}function tw(n,e,t,i,s,r){let a=new ya,o=new ed,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,T,P,R,F,O){let D=R.fog,U=F.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||W,$),Q=d[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Le("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let ee=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ve=ee!==void 0?ee.length:0,we=0;U.morphAttributes.position!==void 0&&(we=1),U.morphAttributes.normal!==void 0&&(we=2),U.morphAttributes.color!==void 0&&(we=3);let tt,Y,ge,Se;if(Q){let pe=kn[Q];tt=pe.vertexShader,Y=pe.fragmentShader}else{tt=b.vertexShader,Y=b.fragmentShader;let pe=o.getVertexShaderStage(b),je=o.getFragmentShaderStage(b);o.update(b,pe,je),ge=pe.id,Se=je.id}let Fe=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,Wt=F.isBatchedMesh===!0,Ue=!!b.map,pt=!!b.matcap,At=!!V,it=At&&V.isPMREMTexture===!0,li=!!b.aoMap,kt=!!b.lightMap,Ki=!!b.bumpMap&&b.wireframe===!1,Et=!!b.normalMap,hn=!!b.displacementMap,ci=!!b.emissiveMap,zi=!!b.metalnessMap,Yi=!!b.roughnessMap,$i=b.anisotropy>0,N=b.clearcoat>0,Ji=b.diffuseRoughness>0,Rt=b.dispersion>0,Ct=b.retroreflectivity>0,le=b.iridescence>0,$t=b.sheen>0,Oe=b.transmission>0,Ve=$i&&!!b.anisotropyMap,E=N&&!!b.clearcoatMap,y=N&&!!b.clearcoatNormalMap,B=N&&!!b.clearcoatRoughnessMap,te=Ji&&!!b.diffuseRoughnessMap,J=le&&!!b.iridescenceMap,ae=le&&!!b.iridescenceThicknessMap,ce=$t&&!!b.sheenColorMap,j=$t&&!!b.sheenRoughnessMap,K=!!b.specularMap,oe=!!b.specularColorMap,Me=!!b.specularIntensityMap,C=Oe&&!!b.transmissionMap,X=Oe&&!!b.thicknessMap,ie=!!b.gradientMap,re=!!b.alphaMap,de=b.alphaTest>0,fe=!!b.alphaHash,Be=!!b.extensions,ne=rn;b.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Xe=it?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Pe={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:tt,fragmentShader:Y,defines:b.defines,customVertexShaderID:ge,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:Wt,batchingColor:Wt&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:pt,envMap:At,envMapMode:At&&V.mapping,envMapPMREM:it,envMapMaxLod:it?Xe.length-1:null,envMapSize:it?Xe[0].width:null,aoMap:li,lightMap:kt,bumpMap:Ki,normalMap:Et,displacementMap:hn,emissiveMap:ci,normalMapObjectSpace:Et&&b.normalMapType===jp,normalMapTangentSpace:Et&&b.normalMapType===bc,packedNormalMap:Et&&b.normalMapType===bc&&ew(b.normalMap.format),metalnessMap:zi,roughnessMap:Yi,anisotropy:$i,anisotropyMap:Ve,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:Ji,diffuseRoughnessMap:te,dispersion:Rt,retroreflection:Ct,iridescence:le,iridescenceMap:J,iridescenceThicknessMap:ae,sheen:$t,sheenColorMap:ce,sheenRoughnessMap:j,specularMap:K,specularColorMap:oe,specularIntensityMap:Me,transmission:Oe,transmissionMap:C,thicknessMap:X,gradientMap:ie,opaque:b.transparent===!1&&b.blending===Nr&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:fe,combine:b.combine,mapUv:Ue&&f(b.map.channel),aoMapUv:li&&f(b.aoMap.channel),lightMapUv:kt&&f(b.lightMap.channel),bumpMapUv:Ki&&f(b.bumpMap.channel),normalMapUv:Et&&f(b.normalMap.channel),displacementMapUv:hn&&f(b.displacementMap.channel),emissiveMapUv:ci&&f(b.emissiveMap.channel),metalnessMapUv:zi&&f(b.metalnessMap.channel),roughnessMapUv:Yi&&f(b.roughnessMap.channel),anisotropyMapUv:Ve&&f(b.anisotropyMap.channel),clearcoatMapUv:E&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(b.sheenRoughnessMap.channel),specularMapUv:K&&f(b.specularMap.channel),specularColorMapUv:oe&&f(b.specularColorMap.channel),specularIntensityMapUv:Me&&f(b.specularIntensityMap.channel),transmissionMapUv:C&&f(b.transmissionMap.channel),thicknessMapUv:X&&f(b.thicknessMap.channel),alphaMapUv:re&&f(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Et||$i),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Ue||re),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&Et===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:we,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:ci&&b.emissiveMap.isVideoTexture===!0&&$e.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jt,flipSided:b.side===Si,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function v(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)T.push(P),T.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(m(T,b),p(T,b)),T.push(b.customProgramCacheKey),T.join()}function m(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function p(b,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let T=d[b.type],P;if(T){let R=kn[T];P=rm.clone(R.uniforms)}else P=b.uniforms;return P}function w(b,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new Z_(n,T,b,s),c.push(P),h.set(T,P)),P}function M(b){if(--b.usedTimes===0){let T=c.indexOf(b);c[T]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function A(b){o.remove(b)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function iw(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function nw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Am(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,m,p){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function l(d,f,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let w=o(d,f,g,v,m,p);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(d,f,g,v,m,p){let x=o(d,f,g,v,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||nw),i.length>1&&i.sort(f||Tm),s.length>1&&s.sort(f||Tm)}function u(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function sw(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Am,n.set(i,[a])):s>=r.length?(a=new Am,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function rw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ke};break;case"SpotLight":t={position:new I,direction:new I,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function aw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ow=0;function lw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cw(n){let e=new rw,t=aw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ne,a=new Ne;function o(c){let h=0,u=0,d=0,f=0,g=0,v=0,m=0,p=0,x=0,w=0,M=0,A=0,S=0,b=0,T=0,P=0;c.sort(lw);for(let F=0,O=c.length;F<O;F++){let D=c[F],U=D.color,W=D.intensity,$=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ys?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*W,u+=U.g*W,d+=U.b*W;else if(D.isSunLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=ee,i.sunShadowMap[g]=V;let ve=q.getViewportCount();for(let we=0;we<ve;we++)i.sunShadowMatrix[v+we]=q.getMatrix(we),i.sunShadowCascade[v+we]=q._cascadeData[we];v+=ve,g++}i.sun[f]=Q,f++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=D.shadow.matrix,A++}i.directional[m]=Q,m++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(U).multiplyScalar(W),Q.distance=$,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[x]=Q;let q=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[x]=q.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.spotShadow[x]=ee,i.spotShadowMap[x]=V,b++}x++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(U).multiplyScalar(W),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=Q,w++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,i.pointShadow[p]=ee,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=Q,p++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(W),Q.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[M]=Q,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==b||R.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=w,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=p,R.spotLength=x,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=b,R.numSpotMaps=T,i.version=ow++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let M=c[x];if(M.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Em(n){let e=new cw(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hw(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Em(n),e.set(s,[o])):r>=a.length?(o=new Em(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var uw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fw=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],pw=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Rm=new Ne,to=new I,Ku=new I;function mw(n,e,t){let i=new bs,s=new Ie,r=new Ie,a=new et,o=new Ml,l=new Sl,c={},h=t.maxTextureSize,u={[Ni]:Si,[Si]:Ni,[jt]:jt},d=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:uw,fragmentShader:dw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ke(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let p=this.type;this.render=function(S,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Mp&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Gs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=p!==this.type;D&&b.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=S.length;U<W;U++){let $=S[U],V=$.shadow;if(V===void 0){Le("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Dr){if($.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Bt(s.x,s.y,{format:ys,type:Ai,minFilter:mt,magFilter:mt,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new sn(s.x,s.y,Ti),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=An,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=gt,V.map.depthTexture.magFilter=gt}else $.isPointLight?(V.map=new no(s.x),V.map.depthTexture=new Ra(s.x,Ui)):(V.map=new Bt(s.x,s.y),V.map.depthTexture=new sn(s.x,s.y,Ui)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=An,this.type===za?(V.map.depthTexture.compareFunction=q?Pu:Za,V.map.depthTexture.minFilter=mt,V.map.depthTexture.magFilter=mt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=gt,V.map.depthTexture.magFilter=gt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,T);let ve=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let we=0;we<ee;we++){let tt=V.getCamera(we);if($.isPointLight){let Y=V.camera,ge=V.matrix,Se=$.distance||Y.far;Se!==Y.far&&(Y.far=Se,Y.updateProjectionMatrix()),to.setFromMatrixPosition($.matrixWorld),Y.position.copy(to),Ku.copy(Y.position),Ku.add(fw[we]),Y.up.copy(pw[we]),Y.lookAt(Ku),Y.updateMatrixWorld(),ge.makeTranslation(-to.x,-to.y,-to.z),Rm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Rm,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,we),n.clear();else{we===0&&(n.setRenderTarget(V.map),n.clear());let Y=V.getViewport(we);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}i=V.getFrustum(we),M(b,T,tt,$,ve,this.type)}V.isPointLightShadow!==!0&&this.type===Dr&&x(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,F)};function x(S,b){let T=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Bt(s.x,s.y,{format:ys,type:Ai}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,T,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,T,f,v,null)}function w(S,b,T,P){let R=null,F=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let O=R.uuid,D=b.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let W=U[D];W===void 0&&(W=R.clone(),U[D]=W,b.addEventListener("dispose",A)),R=W}if(R.visible=b.visible,R.wireframe=b.wireframe,P===Dr?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:u[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=T}return R}function M(S,b,T,P,R,F){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Dr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let U=e.update(S),W=S.material;if(Array.isArray(W)){let $=U.groups;for(let V=0,Q=$.length;V<Q;V++){let q=$[V],ee=W[q.materialIndex];if(ee&&ee.visible){let ve=w(S,ee,P,F);S.onBeforeShadow(n,S,b,T,U,ve,q),n.renderBufferDirect(T,null,U,ve,S,q),S.onAfterShadow(n,S,b,T,U,ve,q)}}}else if(W.visible){let $=w(S,W,P,F);S.onBeforeShadow(n,S,b,T,U,$,null),n.renderBufferDirect(T,null,U,$,S,null),S.onAfterShadow(n,S,b,T,U,$,null)}}let D=S.children;for(let U=0,W=D.length;U<W;U++)M(D[U],b,T,P,R,F)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let P=c[T],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function gw(n,e){function t(){let C=!1,X=new et,ie=null,re=new et(0,0,0,0);return{setMask:function(de){ie!==de&&!C&&(n.colorMask(de,de,de,de),ie=de)},setLocked:function(de){C=de},setClear:function(de,fe,Be,ne,Xe){Xe===!0&&(de*=ne,fe*=ne,Be*=ne),X.set(de,fe,Be,ne),re.equals(X)===!1&&(n.clearColor(de,fe,Be,ne),re.copy(X))},reset:function(){C=!1,ie=null,re.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,ie=null,re=null,de=null;return{setReversed:function(fe){if(X!==fe){let Be=e.get("EXT_clip_control");fe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),X=fe;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return X},setTest:function(fe){fe?be(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(fe){ie!==fe&&!C&&(n.depthMask(fe),ie=fe)},setFunc:function(fe){if(X&&(fe=nm[fe]),re!==fe){switch(fe){case cl:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=fe}},setLocked:function(fe){C=fe},setClear:function(fe){de!==fe&&(de=fe,X&&(fe=1-fe),n.clearDepth(fe))},reset:function(){C=!1,ie=null,re=null,de=null,X=!1}}}function s(){let C=!1,X=null,ie=null,re=null,de=null,fe=null,Be=null,ne=null,Xe=null;return{setTest:function(Pe){C||(Pe?be(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Pe){X!==Pe&&!C&&(n.stencilMask(Pe),X=Pe)},setFunc:function(Pe,pe,je){(ie!==Pe||re!==pe||de!==je)&&(n.stencilFunc(Pe,pe,je),ie=Pe,re=pe,de=je)},setOp:function(Pe,pe,je){(fe!==Pe||Be!==pe||ne!==je)&&(n.stencilOp(Pe,pe,je),fe=Pe,Be=pe,ne=je)},setLocked:function(Pe){C=Pe},setClear:function(Pe){Xe!==Pe&&(n.clearStencil(Pe),Xe=Pe)},reset:function(){C=!1,X=null,ie=null,re=null,de=null,fe=null,Be=null,ne=null,Xe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,w=null,M=null,A=null,S=null,b=null,T=new ke(0,0,0),P=0,R=!1,F=null,O=null,D=null,U=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=Q>=2);let ee=null,ve={},we=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),Y=new et().fromArray(we),ge=new et().fromArray(tt);function Se(C,X,ie,re){let de=new Uint8Array(4),fe=n.createTexture();n.bindTexture(C,fe),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<ie;Be++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(X+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return fe}let Fe={};Fe[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(n.DEPTH_TEST),a.setFunc(mr),Et(!1),hn(hu),be(n.CULL_FACE),kt(Gs);function be(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function We(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Wt(C,X){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===X&&d[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),d[n.DRAW_FRAMEBUFFER]=X,d[n.READ_FRAMEBUFFER]=X,!0):d[C]===X?!1:(n.bindFramebuffer(C,X),d[C]=X,!0)}function Ue(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function pt(C,X){let ie=g,re=!1;if(C){ie=f.get(X),ie===void 0&&(ie=[],f.set(X,ie));let de=C.textures;if(ie.length!==de.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Be=de.length;fe<Be;fe++)ie[fe]=n.COLOR_ATTACHMENT0+fe;ie.length=de.length,re=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,re=!0);re&&n.drawBuffers(ie)}function At(C){return v!==C?(n.useProgram(C),v=C,!0):!1}let it={[Hs]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};it[Ep]=n.MIN,it[Rp]=n.MAX;let li={[Cp]:n.ZERO,[Ip]:n.ONE,[Pp]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Np]:n.DST_COLOR,[kp]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[pu]:n.ONE_MINUS_SRC_ALPHA,[Fp]:n.ONE_MINUS_DST_COLOR,[Dp]:n.ONE_MINUS_DST_ALPHA,[Op]:n.CONSTANT_COLOR,[Bp]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Gp]:n.ONE_MINUS_CONSTANT_ALPHA};function kt(C,X,ie,re,de,fe,Be,ne,Xe,Pe){if(C===Gs){m===!0&&(We(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),C!==Sp){if(C!==p||Pe!==R){if((x!==Hs||A!==Hs)&&(n.blendEquation(n.FUNC_ADD),x=Hs,A=Hs),Pe)switch(C){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ga:n.blendFunc(n.ONE,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",C);break}else switch(C){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uu:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",C);break}w=null,M=null,S=null,b=null,T.set(0,0,0),P=0,p=C,R=Pe}return}de=de||X,fe=fe||ie,Be=Be||re,(X!==x||de!==A)&&(n.blendEquationSeparate(it[X],it[de]),x=X,A=de),(ie!==w||re!==M||fe!==S||Be!==b)&&(n.blendFuncSeparate(li[ie],li[re],li[fe],li[Be]),w=ie,M=re,S=fe,b=Be),(ne.equals(T)===!1||Xe!==P)&&(n.blendColor(ne.r,ne.g,ne.b,Xe),T.copy(ne),P=Xe),p=C,R=!1}function Ki(C,X){C.side===jt?We(n.CULL_FACE):be(n.CULL_FACE);let ie=C.side===Si;X&&(ie=!ie),Et(ie),C.blending===Nr&&C.transparent===!1?kt(Gs):kt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let re=C.stencilWrite;o.setTest(re),re&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),zi(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(C){F!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),F=C)}function hn(C){C!==_p?(be(n.CULL_FACE),C!==O&&(C===hu?n.cullFace(n.BACK):C===wp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),O=C}function ci(C){C!==D&&(V&&n.lineWidth(C),D=C)}function zi(C,X,ie){C?(be(n.POLYGON_OFFSET_FILL),(U!==X||W!==ie)&&(U=X,W=ie,a.getReversed()&&(X=-X,ie=-ie),n.polygonOffset(X,ie))):We(n.POLYGON_OFFSET_FILL)}function Yi(C){C?be(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function $i(C){C===void 0&&(C=n.TEXTURE0+$-1),ee!==C&&(n.activeTexture(C),ee=C)}function N(C,X,ie){ie===void 0&&(ee===null?ie=n.TEXTURE0+$-1:ie=ee);let re=ve[ie];re===void 0&&(re={type:void 0,texture:void 0},ve[ie]=re),(re.type!==C||re.texture!==X)&&(ee!==ie&&(n.activeTexture(ie),ee=ie),n.bindTexture(C,X||Fe[C]),re.type=C,re.texture=X)}function Ji(){let C=ve[ee];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Rt(){try{n.compressedTexImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function le(){try{n.texSubImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function $t(){try{n.texSubImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function E(){try{n.texStorage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function B(){try{n.texImage2D(...arguments)}catch(C){ze("WebGLState:",C)}}function te(){try{n.texImage3D(...arguments)}catch(C){ze("WebGLState:",C)}}function J(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function ae(C,X){u[C]!==X&&(n.pixelStorei(C,X),u[C]=X)}function ce(C){Y.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function j(C){ge.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ge.copy(C))}function K(C,X){let ie=c.get(X);ie===void 0&&(ie=new WeakMap,c.set(X,ie));let re=ie.get(C);re===void 0&&(re=n.getUniformBlockIndex(X,C.name),n.uniformBlockBinding(X,re,re),ie.set(C,re))}function oe(C,X,ie){let de=c.get(X).get(C);l[de]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,ie),l[de]=ie)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ve={},d={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,w=null,M=null,A=null,S=null,b=null,T=new ke(0,0,0),P=0,R=!1,F=null,O=null,D=null,U=null,W=null,Y.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:We,bindFramebuffer:Wt,getBoundFramebuffer:Ue,drawBuffers:pt,useProgram:At,setBlending:kt,setMaterial:Ki,setFlipSided:Et,setCullFace:hn,setLineWidth:ci,setPolygonOffset:zi,setScissorTest:Yi,activeTexture:$i,bindTexture:N,unbindTexture:Ji,compressedTexImage2D:Rt,compressedTexImage3D:Ct,texImage2D:B,texImage3D:te,pixelStorei:ae,getParameter:J,updateUBOMapping:K,uniformBlockBinding:oe,texStorage2D:E,texStorage3D:y,texSubImage2D:le,texSubImage3D:$t,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ve,scissor:ce,viewport:j,reset:Me}}function bw(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return m?new OffscreenCanvas(E,y):br("canvas")}function x(E,y,B){let te=1,J=Ve(E);if((J.width>B||J.height>B)&&(te=B/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ae=Math.floor(te*J.width),ce=Math.floor(te*J.height);d===void 0&&(d=p(ae,ce));let j=y?p(ae,ce):d;return j.width=ae,j.height=ce,j.getContext("2d").drawImage(E,0,0,ae,ce),Le("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ae+"x"+ce+")."),j}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function w(E){return E.type===Ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,y,B,te,J,ae=!1){if(E!==null){if(n[E]!==void 0)return n[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8),B===n.UNSIGNED_SHORT&&ce&&(j=ce.R16_EXT),B===n.SHORT&&ce&&(j=ce.R16_SNORM_EXT)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),y===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8),B===n.UNSIGNED_SHORT&&ce&&(j=ce.RG16_EXT),B===n.SHORT&&ce&&(j=ce.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_SHORT&&ce&&(j=ce.RGB16_EXT),B===n.SHORT&&ce&&(j=ce.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),y===n.RGBA){let K=ae?xa:$e.getTransfer(J);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=K===ft?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&ce&&(j=ce.RGBA16_EXT),B===n.SHORT&&ce&&(j=ce.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(E,y){let B;return E?y===null||y===Ui||y===Vs?B=n.DEPTH24_STENCIL8:y===Ti?B=n.DEPTH32F_STENCIL8:y===Ur&&(B=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ui||y===Vs?B=n.DEPTH_COMPONENT24:y===Ti?B=n.DEPTH_COMPONENT32F:y===Ur&&(B=n.DEPTH_COMPONENT16),B}function T(E,y){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==gt&&E.minFilter!==mt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function P(E){let y=new WeakRef(E);i.get(E).__ref=y,g.add(y),v.register(E,y,y)}function R(E){let y=i.get(E).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function F(E){D(E.target)}function O(E){U(E.target)}function D(E){E.removeEventListener("dispose",F),R(E),$(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function U(E){E.removeEventListener("dispose",O),R(E),Q(E)}function W(){for(let E of g){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?U(y):D(y))}g.clear(),u.clear()}function $(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,te=f.get(B);if(te){let J=te[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(E),Object.keys(te).length===0&&f.delete(B)}i.remove(E)}function V(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,te=f.get(B);delete te[y.__cacheKey],a.memory.textures--}function Q(E){let y=i.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&D(B),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let ae=0;ae<y.__webglFramebuffer[J].length;ae++)n.deleteFramebuffer(y.__webglFramebuffer[J][ae]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let te=E.textures;for(let J=0,ae=te.length;J<ae;J++){let ce=i.get(te[J]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(te[J])}i.remove(E)}let q=0;function ee(){q=0}function ve(){return q}function we(E){q=E}function tt(){let E=q;return E>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function Y(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function ge(E,y){let B=i.get(E);if(E.isVideoTexture&&$t(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let te=E.image;if(te===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function Se(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){kt(B,E,y);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function Fe(E,y){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){kt(B,E,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function be(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Ki(B,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let We={[Pi]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[gs]:n.MIRRORED_REPEAT},Wt={[gt]:n.NEAREST,[Fr]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[mt]:n.LINEAR,[Dl]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},Ue={[Yp]:n.NEVER,[Lu]:n.ALWAYS,[$p]:n.LESS,[Za]:n.LEQUAL,[Jp]:n.EQUAL,[Pu]:n.GEQUAL,[Zp]:n.GREATER,[Qp]:n.NOTEQUAL};function pt(E,y){let B=y.magFilter,te=y.minFilter;if(y.type===Ti&&y.format!==An&&y.format!==In&&e.has("OES_texture_float_linear")===!1&&((B!==gt||te!==gt&&te!==Fr)&&tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=gt,te=te!==gt&&te!==mt&&y.mipmaps.length>0?Fr:gt),n.texParameteri(E,n.TEXTURE_WRAP_S,We[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,We[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,We[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Wt[B]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Wt[te]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===gt||y.minFilter!==Wa&&y.minFilter!==ai||y.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function At(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",F),P(y));let te=y.source,J=f.get(te);J===void 0&&(J={},f.set(te,J));let ae=Y(y);if(ae!==E.__cacheKey){J[ae]===void 0&&(J[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[ae].usedTimes++;let ce=J[E.__cacheKey];ce!==void 0&&(J[E.__cacheKey].usedTimes--,ce.usedTimes===0&&V(y)),E.__cacheKey=ae,E.__webglTexture=J[ae].texture}return B}function it(E,y,B){return Math.floor(Math.floor(E/B)/y)}function li(E,y,B,te){let ae=E.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,te,y.data);else{ae.sort((Me,C)=>Me.start-C.start);let ce=0;for(let Me=1;Me<ae.length;Me++){let C=ae[ce],X=ae[Me],ie=C.start+C.count,re=it(X.start,y.width,4),de=it(C.start,y.width,4);X.start<=ie+1&&re===de&&it(X.start+X.count-1,y.width,4)===re?C.count=Math.max(C.count,X.start+X.count-C.start):(++ce,ae[ce]=X)}ae.length=ce+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Me=0,C=ae.length;Me<C;Me++){let X=ae[Me],ie=Math.floor(X.start/4),re=Math.ceil(X.count/4),de=ie%y.width,fe=Math.floor(ie/y.width),Be=re,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(n.TEXTURE_2D,0,de,fe,Be,ne,B,te,y.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function kt(E,y,B){let te=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=n.TEXTURE_3D);let J=At(E,y),ae=y.source;t.bindTexture(te,E.__webglTexture,n.TEXTURE0+B);let ce=i.get(ae);if(ae.version!==ce.__version||J===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=$e.getPrimaries($e.workingColorSpace),Xe=y.colorSpace===Gt?null:$e.getPrimaries(y.colorSpace),Pe=y.colorSpace===Gt||ne===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let K=x(y.image,!1,s.maxTextureSize);K=Oe(y,K);let oe=r.convert(y.format,y.colorSpace),Me=r.convert(y.type),C=S(y.internalFormat,oe,Me,y.normalized,y.colorSpace,y.isVideoTexture);pt(te,y);let X,ie=y.mipmaps,re=y.isVideoTexture!==!0,de=ce.__version===void 0||J===!0,fe=ae.dataReady,Be=T(y,K);if(y.isDepthTexture)C=b(y.format===In,y.type),de&&(re?t.texStorage2D(n.TEXTURE_2D,1,C,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,oe,Me,null));else if(y.isDataTexture)if(ie.length>0){re&&de&&t.texStorage2D(n.TEXTURE_2D,Be,C,ie[0].width,ie[0].height);for(let ne=0,Xe=ie.length;ne<Xe;ne++)X=ie[ne],re?fe&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,oe,Me,X.data):t.texImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,oe,Me,X.data);y.generateMipmaps=!1}else re?(de&&t.texStorage2D(n.TEXTURE_2D,Be,C,K.width,K.height),fe&&li(y,K,oe,Me)):t.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,oe,Me,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){re&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,C,ie[0].width,ie[0].height,K.depth);for(let ne=0,Xe=ie.length;ne<Xe;ne++)if(X=ie[ne],y.format!==Oi)if(oe!==null)if(re){if(fe)if(y.layerUpdates.size>0){let Pe=Gu(X.width,X.height,y.format,y.type);for(let pe of y.layerUpdates){let je=X.data.subarray(pe*Pe/X.data.BYTES_PER_ELEMENT,(pe+1)*Pe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,pe,X.width,X.height,1,oe,je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,K.depth,oe,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,C,X.width,X.height,K.depth,0,X.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,K.depth,oe,Me,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,C,X.width,X.height,K.depth,0,oe,Me,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{re&&de&&t.texStorage2D(n.TEXTURE_2D,Be,C,ie[0].width,ie[0].height);for(let ne=0,Xe=ie.length;ne<Xe;ne++)X=ie[ne],y.format!==Oi?oe!==null?re?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,X.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?fe&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,oe,Me,X.data):t.texImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,oe,Me,X.data)}else if(y.isDataArrayTexture)if(re){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,C,K.width,K.height,K.depth),fe)if(y.layerUpdates.size>0){let ne=Gu(K.width,K.height,y.format,y.type);for(let Xe of y.layerUpdates){let Pe=K.data.subarray(Xe*ne/K.data.BYTES_PER_ELEMENT,(Xe+1)*ne/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,K.width,K.height,1,oe,Me,Pe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,Me,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,oe,Me,K.data);else if(y.isData3DTexture)re?(de&&t.texStorage3D(n.TEXTURE_3D,Be,C,K.width,K.height,K.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,Me,K.data)):t.texImage3D(n.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,oe,Me,K.data);else if(y.isFramebufferTexture){if(de)if(re)t.texStorage2D(n.TEXTURE_2D,Be,C,K.width,K.height);else{let ne=K.width,Xe=K.height;for(let Pe=0;Pe<Be;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,C,ne,Xe,0,oe,Me,null),ne>>=1,Xe>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ne){ne.appendChild(K),u.add(y),ne.onpaint=je=>{let qt=je.changedElements;for(let un of u)qt.includes(un.image)&&(un.needsUpdate=!0)},ne.requestPaint();return}let Xe;try{Xe=ne.getElementImageDefaultSize(K)}catch(je){if(je.name!=="InvalidStateError")throw je;ne.requestPaint();return}let Pe=Math.ceil(Xe.width),pe=Math.ceil(Xe.height);if(Pe===0||pe===0)return;(de||E.__width!==Pe||E.__height!==pe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,pe,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Pe,E.__height=pe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Pe,height:pe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&de){let ne=Ve(ie[0]);t.texStorage2D(n.TEXTURE_2D,Be,C,ne.width,ne.height)}for(let ne=0,Xe=ie.length;ne<Xe;ne++)X=ie[ne],re?fe&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,oe,Me,X):t.texImage2D(n.TEXTURE_2D,ne,C,oe,Me,X);y.generateMipmaps=!1}else if(re){if(de){let ne=Ve(K);t.texStorage2D(n.TEXTURE_2D,Be,C,ne.width,ne.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,Me,K)}else t.texImage2D(n.TEXTURE_2D,0,C,oe,Me,K);w(y)&&y.mipmapsAutoUpdate===!0&&M(te),ce.__version=ae.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Ki(E,y,B){if(y.image.length!==6)return;let te=At(E,y),J=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let ae=i.get(J);if(J.version!==ae.__version||te===!0){t.activeTexture(n.TEXTURE0+B);let ce=$e.getPrimaries($e.workingColorSpace),j=y.colorSpace===Gt?null:$e.getPrimaries(y.colorSpace),K=y.colorSpace===Gt||ce===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let oe=y.isCompressedTexture||y.image[0].isCompressedTexture,Me=y.image[0]&&y.image[0].isDataTexture,C=[];for(let pe=0;pe<6;pe++)!oe&&!Me?C[pe]=x(y.image[pe],!0,s.maxCubemapSize):C[pe]=Me?y.image[pe].image:y.image[pe],C[pe]=Oe(y,C[pe]);let X=C[0],ie=r.convert(y.format,y.colorSpace),re=r.convert(y.type),de=S(y.internalFormat,ie,re,y.normalized,y.colorSpace),fe=y.isVideoTexture!==!0,Be=ae.__version===void 0||te===!0,ne=J.dataReady,Xe=T(y,X);pt(n.TEXTURE_CUBE_MAP,y);let Pe;if(y.isDepthTexture){if(de=b(y.format===In,y.type),Be)if(fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,X.width,X.height);else for(let pe=0;pe<6;pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,X.width,X.height,0,ie,re,null)}else if(oe){fe&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,de,X.width,X.height);for(let pe=0;pe<6;pe++){Pe=C[pe].mipmaps;for(let je=0;je<Pe.length;je++){let qt=Pe[je];y.format!==Oi?ie!==null?fe?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,0,0,qt.width,qt.height,ie,qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,de,qt.width,qt.height,0,qt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,0,0,qt.width,qt.height,ie,re,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,de,qt.width,qt.height,0,ie,re,qt.data)}}}else{if(Pe=y.mipmaps,fe&&Be){Pe.length>0&&Xe++;let pe=Ve(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,de,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,C[pe].width,C[pe].height,ie,re,C[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,C[pe].width,C[pe].height,0,ie,re,C[pe].data);for(let je=0;je<Pe.length;je++){let un=Pe[je].image[pe].image;fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,0,0,un.width,un.height,ie,re,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,de,un.width,un.height,0,ie,re,un.data)}}else{fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ie,re,C[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,ie,re,C[pe]);for(let je=0;je<Pe.length;je++){let qt=Pe[je];fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,0,0,ie,re,qt.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,de,ie,re,qt.image[pe])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ae.__version=J.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Et(E,y,B,te,J,ae){let ce=r.convert(B.format,B.colorSpace),j=r.convert(B.type),K=S(B.internalFormat,ce,j,B.normalized,B.colorSpace),oe=i.get(y),Me=i.get(B);if(Me.__renderTarget=y,!oe.__hasExternalTextures){let C=Math.max(1,y.width>>ae),X=Math.max(1,y.height>>ae);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,ae,K,C,X,y.depth,0,ce,j,null):t.texImage2D(J,ae,K,C,X,0,ce,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,J,Me.__webglTexture,0,Ct(y)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,J,Me.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function hn(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let te=y.depthTexture,J=te&&te.isDepthTexture?te.type:null,ae=b(y.stencilBuffer,J),ce=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(y),ae,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(y),ae,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ae,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,E)}else{let te=y.textures;for(let J=0;J<te.length;J++){let ae=te[J],ce=r.convert(ae.format,ae.colorSpace),j=r.convert(ae.type),K=S(ae.internalFormat,ce,j,ae.normalized,ae.colorSpace);le(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(y),K,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(y),K,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,K,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ci(E,y,B){let te=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(y.depthTexture);J.__renderTarget=y;let ae=te?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||ae.width!==y.width||ae.height!==y.height)&&(ae.width=y.width,ae.height=y.height,y.depthTexture.needsUpdate=!0),te?be(y.depthTexture,0):ge(y.depthTexture,0);let ce=J.__webglTexture,j=Ct(y),K=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,oe=y.depthTexture.format===In?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===An)le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,K,ce,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,oe,K,ce,0);else if(y.depthTexture.format===In)le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,K,ce,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,oe,K,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zi(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let te=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=te}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)ci(y.__webglFramebuffer[te],E,te);else E.texture.mipmaps.length>0?ci(y.__webglFramebuffer[0],E,0):ci(y.__webglFramebuffer,E,0);else if(B){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=n.createRenderbuffer(),hn(y.__webglDepthbuffer[te],E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ae)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),hn(y.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yi(E,y,B){let te=i.get(E);y!==void 0&&Et(te.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&zi(E)}function $i(E){let y=E.texture,B=i.get(E),te=i.get(y);E.addEventListener("dispose",O),P(E);let J=E.textures,ae=E.isWebGLCubeRenderTarget===!0,ce=J.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=y.version,a.memory.textures++),ae){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let K=0;K<y.mipmaps.length;K++)B.__webglFramebuffer[j][K]=n.createFramebuffer()}else B.__webglFramebuffer[j]=n.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)B.__webglFramebuffer[j]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(ce)for(let j=0,K=J.length;j<K;j++){let oe=i.get(J[j]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&le(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){let K=J[j];B.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let oe=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),C=S(K.internalFormat,oe,Me,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),X=Ct(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,C,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,B.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),hn(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),pt(n.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)Et(B.__webglFramebuffer[j][K],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else Et(B.__webglFramebuffer[j],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let j=0,K=J.length;j<K;j++){let oe=J[j],Me=i.get(oe),C=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Me.__webglTexture),pt(C,oe),Et(B.__webglFramebuffer,E,oe,n.COLOR_ATTACHMENT0+j,C,0),w(oe)&&M(C)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,te.__webglTexture),pt(j,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)Et(B.__webglFramebuffer[K],E,y,n.COLOR_ATTACHMENT0,j,K);else Et(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,j,0);w(y)?M(j):y.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&zi(E)}function N(E){let y=E.textures;for(let B=0,te=y.length;B<te;B++){let J=y[B];if(w(J)&&J.mipmapsAutoUpdate===!0){let ae=A(E),ce=i.get(J).__webglTexture;t.bindTexture(ae,ce),M(ae),t.unbindTexture()}}}let Ji=[];function Rt(E){if(E.samples>0){if(le(E)===!1){let y=E.textures,B=E.width,te=E.height,J=n.COLOR_BUFFER_BIT,ae=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(E),j=y.length>1;if(j)for(let oe=0;oe<y.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<y.length;oe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let Me=i.get(y[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Me,0)}n.blitFramebuffer(0,0,B,te,0,0,B,te,J,n.NEAREST),l===!0&&(Ji.length=0,Ji.push(n.COLOR_ATTACHMENT0+oe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ji.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ji))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let oe=0;oe<y.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let Me=i.get(y[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,Me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ct(E){return Math.min(s.maxSamples,E.samples)}function le(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function $t(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Oe(E,y){let B=E.colorSpace,te=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==hi&&B!==Gt&&($e.getTransfer(B)===ft?(te!==Oi||J!==Fi)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",B)),y}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=ee,this.getTextureUnits=ve,this.setTextureUnits=we,this.setTexture2D=ge,this.setTexture2DArray=Se,this.setTexture3D=Fe,this.setTextureCube=be,this.rebindTextures=Yi,this.setupRenderTarget=$i,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=zi,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=le,this.dispose=W}function xw(n,e){function t(i,s=Gt){let r,a=$e.getTransfer(s);if(i===Fi)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Au)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Su)return n.BYTE;if(i===Tu)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Ai)return n.HALF_FLOAT;if(i===Ru)return n.ALPHA;if(i===Cu)return n.RGB;if(i===Oi)return n.RGBA;if(i===An)return n.DEPTH_COMPONENT;if(i===In)return n.DEPTH_STENCIL;if(i===Or)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===Bl)return n.RG_INTEGER;if(i===zl)return n.RGBA_INTEGER;if(i===qa||i===Xa||i===ja||i===Ka)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Hl||i===Vl||i===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ql||i===Xl||i===jl||i===Kl||i===Yl||i===Ya||i===$l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ql||i===Xl)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kl)return r.COMPRESSED_R11_EAC;if(i===Yl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ya)return r.COMPRESSED_RG11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jl||i===Zl||i===Ql||i===ec||i===tc||i===ic||i===nc||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ec)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ic)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===dc||i===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===mc||i===$a||i===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yw=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new st({vertexShader:vw,fragmentShader:yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends En{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new id,p={},x=t.getContextAttributes(),w=null,M=null,A=[],S=[],b=new Ie,T=null,P=null,R=new Qt;R.viewport=new et;let F=new Qt;F.viewport=new et;let O=[R,F],D=new Ll,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ge=A[Y];return ge===void 0&&(ge=new yr,A[Y]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Y){let ge=A[Y];return ge===void 0&&(ge=new yr,A[Y]=ge),ge.getGripSpace()},this.getHand=function(Y){let ge=A[Y];return ge===void 0&&(ge=new yr,A[Y]=ge),ge.getHandSpace()};function $(Y){let ge=S.indexOf(Y.inputSource);if(ge===-1)return;let Se=A[ge];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,c||a),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<A.length;Y++){let ge=S[Y];ge!==null&&(S[Y]=null,A[Y].disconnect(ge))}U=null,W=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Fe=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?In:An,Fe=x.stencil?Vs:Ui);let We={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Bt(d.textureWidth,d.textureHeight,{format:Oi,type:Fi,depthTexture:new sn(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Bt(f.framebufferWidth,f.framebufferHeight,{format:Oi,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Y){for(let ge=0;ge<Y.removed.length;ge++){let Se=Y.removed[ge],Fe=S.indexOf(Se);Fe>=0&&(S[Fe]=null,A[Fe].disconnect(Se))}for(let ge=0;ge<Y.added.length;ge++){let Se=Y.added[ge],Fe=S.indexOf(Se);if(Fe===-1){for(let We=0;We<A.length;We++)if(We>=S.length){S.push(Se),Fe=We;break}else if(S[We]===null){S[We]=Se,Fe=We;break}if(Fe===-1)break}let be=A[Fe];be&&be.connect(Se)}}function q(Y,ge){ge===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ge.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ge=Y.near,Se=Y.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),D.near=F.near=R.near=ge,D.far=F.far=R.far=Se,(U!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,W=D.far),D.layers.mask=Y.layers.mask|6,R.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let Fe=Y.parent,be=D.cameras;q(D,Fe);for(let We=0;We<be.length;We++)q(be[We],Fe);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,D,Fe)};function ee(Y,ge,Se){Se===null?Y.matrix.copy(ge.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ge.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ge.projectionMatrix),Y.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let ve=null;function we(Y,ge){if(h=ge.getViewerPose(c||a),g=ge,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Fe=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let Ue=0;Ue<Se.length;Ue++){let pt=Se[Ue],At=null;if(f!==null)At=f.getViewport(pt);else{let li=u.getViewSubImage(d,pt);At=li.viewport,Ue===0&&(e.setRenderTargetTextures(M,li.colorTexture,li.depthStencilTexture),e.setRenderTarget(M))}let it=O[Ue];it===void 0&&(it=new Qt,it.layers.enable(Ue),it.viewport=new et,O[Ue]=it),it.matrix.fromArray(pt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(pt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(At.x,At.y,At.width,At.height),Ue===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push(it)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ue=u.getDepthInformation(Se[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Ue=0;Ue<Se.length;Ue++){let pt=Se[Ue].camera;if(pt){let At=p[pt];At||(At=new Ca,p[pt]=At);let it=u.getCameraImage(pt);At.sourceTexture=it}}}}for(let Se=0;Se<A.length;Se++){let Fe=S[Se],be=A[Se];Fe!==null&&be!==void 0&&be.update(Fe,ge,c||a)}ve&&ve(Y,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),g=null}let tt=new Cm;tt.setAnimationLoop(we),this.setAnimationLoop=function(Y){ve=Y},this.dispose=function(){}}},_w=new Ne,Bm=new He;Bm.set(-1,0,0,0,1,0,0,0,1);function ww(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ou(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Si&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Si&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),w=x.envMap,M=x.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(_w.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Si&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mw(n,e,t,i){let s={},r={};function a(x,w){let M=w.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,w){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(x,A);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let w=n.createBuffer(),M=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(x){let w=s[x.id],M=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,b=M.length;S<b;S++){let T=M[S];if(Array.isArray(T))for(let P=0,R=T.length;P<R;P++)h(T[P],S,P,A);else h(T,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,w,M,A){if(d(x,w,M,A)===!0){let S=x.__offset,b=x.value;if(Array.isArray(b)){let T=0;for(let P=0;P<b.length;P++){let R=b[P],F=v(R,!0);u(R,x.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function u(x,w,M){typeof x=="number"||typeof x=="boolean"?w[M]=x:x.isMatrix3?(w[M]=x.elements[0],w[M+1]=x.elements[1],w[M+2]=x.elements[2],w[M+3]=0,w[M+4]=x.elements[3],w[M+5]=x.elements[4],w[M+6]=x.elements[5],w[M+7]=0,w[M+8]=x.elements[6],w[M+9]=x.elements[7],w[M+10]=x.elements[8],w[M+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-M),M):x.toArray(w,M)}function d(x,w,M,A){let S=x.value,b=w+"_"+M;if(Array.isArray(S)){A[b]===void 0&&(A[b]=[]);let T=A[b],P=!1;for(let R=0;R<S.length;R++)f(S[R],T,R)===!0&&(P=!0);return P}return f(S,A,b)}function f(x,w,M){if(w[M]===void 0)return typeof x=="number"||typeof x=="boolean"?w[M]=x:ArrayBuffer.isView(x)?w[M]=x.slice():w[M]=x.clone(),!0;{let A=w[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return w[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let w=x.uniforms,M=0,A=16;for(let b=0,T=w.length;b<T;b++){let P=Array.isArray(w[b])?w[b]:[w[b]];for(let R=0,F=P.length;R<F;R++){let O=P[R],D=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(w[b])||Array.isArray(O.value),W=M;for(let V=0,Q=D.length;V<Q;V++){let q=D[V],ee=v(q,U),ve=M%A,we=ve%ee.boundary,tt=ve+we;M+=we,tt!==0&&A-tt<ee.storage&&(M+=A-tt),V===0&&(W=M),M+=ee.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let S=M%A;return S>0&&(M+=A-S),x.__size=M,x.__cache={},this}function v(x,w){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let w=x.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var Sw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function Tw(){return Ln===null&&(Ln=new Ar(Sw,16,16,ys,Ai),Ln.name="DFG_LUT",Ln.minFilter=mt,Ln.magFilter=mt,Ln.wrapS=Qi,Ln.wrapT=Qi,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var Tc=class{constructor(e={}){let{canvas:t=em(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=f,m=new Set([zl,Bl,Ol]),p=new Set([Fi,Ui,Ur,Vs,Fl,Ul]),x=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,b=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,O=null,D=null,U=null,W=null;this._outputColorSpace=Zt;let $=0,V=0,Q=null,q=-1,ee=null,ve=new et,we=new et,tt=null,Y=new ke(0),ge=0,Se=t.width,Fe=t.height,be=1,We=null,Wt=null,Ue=new et(0,0,Se,Fe),pt=new et(0,0,Se,Fe),At=!1,it=new bs,li=new vl,kt=!1,Ki=!1,Et=new Ne,hn=new I,ci=new et,zi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yi=!1;function $i(){return Q===null?be:1}let N=i;function Ji(_,L){return t.getContext(_,L)}let Rt,Ct,le,$t,Oe,Ve,E,y,B,te,J,ae,ce,j,K,oe,Me,C,X,ie,re,de,fe;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",pe,!1),N===null){let L="webgl2";if(N=Ji(L,_),N===null)throw Ji(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(_){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ze("WebGLRenderer: "+_.message),_}function Be(){Rt=new Fy(N),Rt.init(),re=new xw(N,Rt),Ct=new Ty(N,Rt,e,re),le=new gw(N,Rt),Ct.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),D=N.createFramebuffer(),U=N.createFramebuffer(),W=N.createFramebuffer(),$t=new By(N),Oe=new iw,Ve=new bw(N,Rt,le,Oe,Ct,re,$t),E=new Ny(R),y=new Ob(N),de=new My(N,y),B=new Uy(N,y,$t,de),te=new Gy(N,B,y,de,$t),C=new zy(N,Ct,Ve),K=new Ay(Oe),J=new tw(R,E,Rt,Ct,de,K),ae=new ww(R,Oe),ce=new sw,j=new hw(Rt),Me=new wy(R,E,le,te,g,l),oe=new mw(R,te,Ct),fe=new Mw(N,$t,Ct,le),X=new Sy(N,Rt,$t),ie=new Oy(N,Rt,$t),$t.programs=J.programs,R.capabilities=Ct,R.extensions=Rt,R.properties=Oe,R.renderLists=ce,R.shadowMap=oe,R.state=le,R.info=$t}v!==Fi&&(P=new Vy(v,t.width,t.height,o,s,r));let ne=new nd(R,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=Rt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Rt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(_){_===void 0||_===be||(be=_,this.setSize(Se,Fe,!1))},this.getSize=function(_){return _.set(Se,Fe)},this.setSize=function(_,L,H=!0){if(ne.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=_,Fe=L,t.width=Math.floor(_*be),t.height=Math.floor(L*be),H===!0&&(t.style.width=_+"px",t.style.height=L+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(Se*be,Fe*be).floor()},this.setDrawingBufferSize=function(_,L,H){Se=_,Fe=L,be=H,t.width=Math.floor(_*H),t.height=Math.floor(L*H),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(v===Fi){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ve)},this.getViewport=function(_){return _.copy(Ue)},this.setViewport=function(_,L,H,z){_.isVector4?Ue.set(_.x,_.y,_.z,_.w):Ue.set(_,L,H,z),le.viewport(ve.copy(Ue).multiplyScalar($i()).round())},this.getScissor=function(_){return _.copy(pt)},this.setScissor=function(_,L,H,z){_.isVector4?pt.set(_.x,_.y,_.z,_.w):pt.set(_,L,H,z),le.scissor(we.copy(pt).multiplyScalar($i()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(_){le.setScissorTest(At=_)},this.setOpaqueSort=function(_){We=_},this.setTransparentSort=function(_){Wt=_},this.getClearColor=function(_){return _.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,H=!0){let z=0;if(_){let G=!1;if(Q!==null){let he=Q.texture.format;G=m.has(he)}if(G){let he=Q.texture.type,Te=p.has(he),ue=Me.getClearColor(),xe=Me.getClearAlpha(),De=ue.r,Ge=ue.g,nt=ue.b;Te?(x[0]=De,x[1]=Ge,x[2]=nt,x[3]=xe,N.clearBufferuiv(N.COLOR,0,x)):(w[0]=De,w[1]=Ge,w[2]=nt,w[3]=xe,N.clearBufferiv(N.COLOR,0,w))}else z|=N.COLOR_BUFFER_BIT}L&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),O=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),P!==null&&P.dispose(),Me.dispose(),ce.dispose(),j.dispose(),Ve.dispose(),Oe.dispose(),E.dispose(),te.dispose(),B.dispose(),de.dispose(),fe.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",_f),ne.removeEventListener("sessionend",wf),Es.stop()};function Xe(_){_.preventDefault(),va("WebGLRenderer: Context Lost."),F=!0}function Pe(){va("WebGLRenderer: Context Restored."),F=!1;let _=$t.autoReset,L=oe.enabled,H=oe.autoUpdate,z=oe.needsUpdate,G=oe.type;Be(),$t.autoReset=_,oe.enabled=L,oe.autoUpdate=H,oe.needsUpdate=z,oe.type=G}function pe(_){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function je(_){let L=_.target;L.removeEventListener("dispose",je),qt(L)}function qt(_){un(_),Oe.remove(_)}function un(_){let L=Oe.get(_).programs;L!==void 0&&(L.forEach(function(H){J.releaseProgram(H)}),(_.isShaderMaterial||_.isNodeMaterial)&&J.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,H,z,G,he){L===null&&(L=zi);let Te=G.isMesh&&G.matrixWorld.determinantAffine()<0,ue=C0(_,L,H,z,G);le.setMaterial(z,Te);let xe=H.index,De=1;if(z.wireframe===!0){if(xe=B.getWireframeAttribute(H),xe===void 0)return;De=2}let Ge=H.drawRange,nt=H.attributes.position,Ce=Ge.start*De,Qe=(Ge.start+Ge.count)*De;he!==null&&(Ce=Math.max(Ce,he.start*De),Qe=Math.min(Qe,(he.start+he.count)*De)),xe!==null?(Ce=Math.max(Ce,0),Qe=Math.min(Qe,xe.count)):nt!=null&&(Ce=Math.max(Ce,0),Qe=Math.min(Qe,nt.count));let Dt=Qe-Ce;if(Dt<0||Dt===1/0)return;de.setup(G,z,ue,H,xe);let _t,xt=X;if(xe!==null&&(_t=y.get(xe),xt=ie,xt.setIndex(_t)),G.isMesh)z.wireframe===!0?(le.setLineWidth(z.wireframeLinewidth*$i()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(G.isLine){let pi=z.linewidth;pi===void 0&&(pi=1),le.setLineWidth(pi*$i()),G.isLineSegments?xt.setMode(N.LINES):G.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else G.isPoints?xt.setMode(N.POINTS):G.isSprite&&xt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))xt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let pi=G._multiDrawStarts,Ae=G._multiDrawCounts,_i=G._multiDrawCount,ct=xe?y.get(xe).bytesPerElement:1,Rs=Oe.get(z).currentProgram.getUniforms();for(let mi=0;mi<_i;mi++)Rs.setValue(N,"_gl_DrawID",mi),xt.render(pi[mi]/ct,Ae[mi])}else if(G.isInstancedMesh)xt.renderInstances(Ce,Dt,G.count);else if(H.isInstancedBufferGeometry){let pi=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ae=Math.min(H.instanceCount,pi);xt.renderInstances(Ce,Dt,Ae)}else xt.render(Ce,Dt)};function yf(_,L,H,z){O!==null&&_.isNodeMaterial&&O.setObject(z,_),kt===!0&&K.setState(_,H,!1),_.transparent===!0&&_.side===jt&&_.forceSinglePass===!1?(_.side=Si,_.needsUpdate=!0,ra(_,L,z),_.side=Ni,_.needsUpdate=!0,ra(_,L,z),_.side=jt):ra(_,L,z)}this.compile=function(_,L,H=null){H===null&&(H=_),O!==null&&O.renderStart(_,L,H),S=j.get(H),S.init(L),T.push(S),H.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),_!==H&&_.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Ki=this.localClippingEnabled,kt=K.init(this.clippingPlanes,Ki),kt===!0&&K.setGlobalState(this.clippingPlanes,L),O!==null&&oe.render(S.state.shadowsArray,H,L);let z=new Set;return _.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let he=G.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let ue=he[Te];yf(ue,H,L,G),z.add(ue)}else yf(he,H,L,G),z.add(he)}),S=T.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(_,L,H=null){let z=this.compile(_,L,H);return new Promise(G=>{function he(){if(z.forEach(function(Te){let xe=Oe.get(Te).currentProgram;(xe===void 0||xe.isReady())&&z.delete(Te)}),z.size===0){G(_);return}setTimeout(he,10)}Rt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Sh=null;function E0(_){Sh&&Sh(_)}function _f(){Es.stop()}function wf(){Es.start()}let Es=new Cm;Es.setAnimationLoop(E0),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(_){Sh=_,ne.setAnimationLoop(_),_===null?Es.stop():Es.start()},ne.addEventListener("sessionstart",_f),ne.addEventListener("sessionend",wf),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(_,L);let H=ne.enabled===!0&&ne.isPresenting===!0,z=P!==null&&(Q===null||H)&&P.begin(R,Q);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(L),L=ne.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,L,Q),S=j.get(_,T.length),S.init(L),S.state.textureUnits=Ve.getTextureUnits(),T.push(S),Et.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?li.setFromArrayCamera(L):it.setFromProjectionMatrix(Et,en,L.reversedDepth),Ki=this.localClippingEnabled,kt=K.init(this.clippingPlanes,Ki),A=ce.get(_,b.length),A.init(),b.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&Th(Te,L,-1/0,R.sortObjects)}Th(_,L,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(We,Wt),Yi=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Yi&&Me.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),kt===!0&&K.beginShadows();let G=S.state.shadowsArray;if(oe.render(G,_,L),kt===!0&&K.endShadows(),(z&&P.hasRenderPass())===!1){let Te=A.opaque,ue=A.transmissive;if(S.setupLights(),L.isArrayCamera){let xe=L.cameras;if(ue.length>0)for(let De=0,Ge=xe.length;De<Ge;De++){let nt=xe[De];Sf(Te,ue,_,nt)}Yi&&Me.render(_);for(let De=0,Ge=xe.length;De<Ge;De++){let nt=xe[De];Mf(A,_,nt,nt.viewport)}}else ue.length>0&&Sf(Te,ue,_,L),Yi&&Me.render(_),Mf(A,_,L)}Q!==null&&V===0&&(Ve.updateMultisampleRenderTarget(Q),Ve.updateRenderTargetMipmap(Q)),z&&P.end(R),_.isScene===!0&&_.onAfterRender(R,_,L),de.resetDefaultState(),q=-1,ee=null,T.pop(),T.length>0?(S=T[T.length-1],Ve.setTextureUnits(S.state.textureUnits),kt===!0&&K.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?A=b[b.length-1]:A=null,O!==null&&O.renderEnd()};function Th(_,L,H,z){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let Te=L.isArrayCamera?li:it;if(!_.frustumCulled||_.intersectsFrustum(Te)){z&&ci.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Et);let ue=te.update(_),xe=_.material;xe.visible&&A.push(_,ue,xe,H,ci.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let Te=L.isArrayCamera?li:it;if(!_.frustumCulled||_.intersectsFrustum(Te)){let ue=te.update(_),xe=_.material;if(z&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ci.copy(_.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),ci.copy(ue.boundingSphere.center)),ci.applyMatrix4(_.matrixWorld).applyMatrix4(Et)),Array.isArray(xe)){let De=ue.groups;for(let Ge=0,nt=De.length;Ge<nt;Ge++){let Ce=De[Ge],Qe=xe[Ce.materialIndex];Qe&&Qe.visible&&A.push(_,ue,Qe,H,ci.z,Ce,L)}}else xe.visible&&A.push(_,ue,xe,H,ci.z,null,L)}}}let he=_.children;for(let Te=0,ue=he.length;Te<ue;Te++)Th(he[Te],L,H,z)}function Mf(_,L,H,z){let{opaque:G,transmissive:he,transparent:Te}=_;S.setupLightsView(H),kt===!0&&K.setGlobalState(R.clippingPlanes,H),z&&le.viewport(ve.copy(z)),G.length>0&&Co(G,L,H),he.length>0&&Co(he,L,H),Te.length>0&&Co(Te,L,H),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Sf(_,L,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Ce=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Bt(1,1,{generateMipmaps:!0,type:Ce?Ai:Fi,minFilter:ai,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let he=S.state.transmissionRenderTarget[z.id],Te=z.viewport||ve;he.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),xe=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(Y),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),Yi&&Me.render(H);let Ge=R.toneMapping;R.toneMapping=rn;let nt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),kt===!0&&K.setGlobalState(R.clippingPlanes,z),Co(_,H,z),Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Qe=0,Dt=L.length;Qe<Dt;Qe++){let _t=L[Qe],{object:xt,geometry:pi,material:Ae,group:_i}=_t;if(Ae.side===jt&&xt.layers.test(z.layers)){let ct=Ae.side;Ae.side=Si,Ae.needsUpdate=!0,Tf(xt,H,z,pi,Ae,_i),Ae.side=ct,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he))}R.setRenderTarget(ue,xe,De),R.setClearColor(Y,ge),nt!==void 0&&(z.viewport=nt),R.toneMapping=Ge}function Co(_,L,H){let z=L.isScene===!0?L.overrideMaterial:null;for(let G=0,he=_.length;G<he;G++){let Te=_[G],{object:ue,geometry:xe,group:De}=Te,Ge=Te.material;Ge.allowOverride===!0&&z!==null&&(Ge=z),ue.layers.test(H.layers)&&Tf(ue,L,H,xe,Ge,De)}}function Tf(_,L,H,z,G,he){O!==null&&G.isNodeMaterial&&O.setObject(_,G),_.onBeforeRender(R,L,H,z,G,he),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),G.onBeforeRender(R,L,H,z,_,he),G.transparent===!0&&G.side===jt&&G.forceSinglePass===!1?(G.side=Si,G.needsUpdate=!0,R.renderBufferDirect(H,L,z,G,_,he),G.side=Ni,G.needsUpdate=!0,R.renderBufferDirect(H,L,z,G,_,he),G.side=jt):R.renderBufferDirect(H,L,z,G,_,he),_.onAfterRender(R,L,H,z,G,he)}function Af(_){let L=0;for(let H of _)H.texture!==null&&L++;return L}function ra(_,L,H){L.isScene!==!0&&(L=zi);let z=Oe.get(_),G=S.state.lights,he=S.state.shadowsArray,Te=G.state.version,ue=J.getParameters(_,G.state,he,L,H,S.state.lightProbeGridArray),xe=J.getProgramCacheKey(ue),De=z.programs;z.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Ge=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;z.envMap=E.get(_.envMap||z.environment,Ge),z.envMapRotation=z.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,De===void 0&&(_.addEventListener("dispose",je),De=new Map,z.programs=De,z.programVariants=new Map);let nt=De.get(xe);if(nt!==void 0){if(z.currentProgram===nt&&z.lightsStateVersion===Te)return Rf(_,ue),nt}else ue.uniforms=J.getUniforms(_),O!==null&&_.isNodeMaterial&&O.build(_,H,ue),_.onBeforeCompile(ue,R),nt=J.acquireProgram(ue,xe),De.set(xe,nt),z.uniforms=ue.uniforms;let Ce=z.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ce.clippingPlanes=K.uniform),Rf(_,ue),z.needsLights=P0(_),z.lightsStateVersion=Te,z.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.sunLights.value=G.state.sun,Ce.sunLightShadows.value=G.state.sunShadow,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.sunShadowMatrix.value=G.state.sunShadowMatrix,Ce.sunShadowCascade.value=G.state.sunShadowCascade,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Af(S.state.lightProbeGridArray),z.currentProgram=nt,z.uniformsList=null,nt}function R0(_,L,H,z,G){let he=Oe.get(_),Te=he.currentProgram.id+","+z+","+G,ue=he.programVariants.get(Te);return ue===void 0?(ue=ra(_,L,H),he.programVariants.set(Te,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=z,he.toneMapping=G),ue}function Ef(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=zr.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Rf(_,L){let H=Oe.get(_);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function C0(_,L,H,z,G){L.isScene!==!0&&(L=zi),Ve.resetTextureUnits();let he=L.fog,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ue=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:$e.workingColorSpace,xe=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,De=E.get(z.envMap||Te,xe),Ge=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,nt=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ce=!!H.morphAttributes.position,Qe=!!H.morphAttributes.normal,Dt=!!H.morphAttributes.color,_t=rn;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_t=R.toneMapping);let xt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pi=xt!==void 0?xt.length:0,Ae=Oe.get(z),_i=S.state.lights;if(kt===!0&&(Ki===!0||_!==ee)){let St=_===ee&&z.id===q;K.setState(z,_,St)}let ct=!1,Rs=!1;z.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==_i.state.version||G.isBatchedMesh&&Ae.batching===!1||!G.isBatchedMesh&&Ae.batching===!0||G.isBatchedMesh&&Ae.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ae.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ae.instancing===!1||!G.isInstancedMesh&&Ae.instancing===!0||G.isSkinnedMesh&&Ae.skinning===!1||!G.isSkinnedMesh&&Ae.skinning===!0||G.isInstancedMesh&&Ae.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ae.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ae.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ae.instancingMorph===!1&&G.morphTexture!==null||Ae.envMap!==De||z.fog===!0&&Ae.fog!==he||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==K.numPlanes||Ae.numIntersection!==K.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==nt||Ae.morphTargets!==Ce||Ae.morphNormals!==Qe||Ae.morphColors!==Dt||Ae.morphTargetsCount!==pi||Ae.numLightProbeGrids!==Af(S.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==ue||Ae.toneMapping!==_t)&&(Rs=!0):(ct=!0,Ae.__version=z.version);let mi=Ae.currentProgram;(ct===!0||Rs===!0)&&(mi=Rs===!0?R0(z,L,G,ue,_t):ra(z,L,G),O&&z.isNodeMaterial&&O.onUpdateProgram(z,mi,Ae));let Io=!1,hs=!1,Cs=!1,at=mi.getUniforms(),si=Ae.uniforms;if(le.useProgram(mi.program)&&(Io=!0,hs=!0,Cs=!0),z.id!==q&&(q=z.id,hs=!0),Io||ee!==_){le.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),at.setValue(N,"projectionMatrix",_.projectionMatrix),at.setValue(N,"viewMatrix",_.matrixWorldInverse);let Jt=at.map.cameraPosition;Jt!==void 0&&Jt.setValue(N,hn.setFromMatrixPosition(_.matrixWorld)),Ct.logarithmicDepthBuffer&&at.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&at.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),ee!==_&&(ee=_,hs=!0,Cs=!0)}if(Ae.needsLights&&(_i.state.sunShadowMap.length>0&&at.setValue(N,"sunShadowMap",_i.state.sunShadowMap,Ve),_i.state.directionalShadowMap.length>0&&at.setValue(N,"directionalShadowMap",_i.state.directionalShadowMap,Ve),_i.state.spotShadowMap.length>0&&at.setValue(N,"spotShadowMap",_i.state.spotShadowMap,Ve),_i.state.pointShadowMap.length>0&&at.setValue(N,"pointShadowMap",_i.state.pointShadowMap,Ve)),G.isSkinnedMesh){at.setOptional(N,G,"bindMatrix"),at.setOptional(N,G,"bindMatrixInverse");let St=G.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),at.setValue(N,"boneTexture",St.boneTexture,Ve))}G.isBatchedMesh&&(at.setOptional(N,G,"batchingTexture"),at.setValue(N,"batchingTexture",G._matricesTexture,Ve),at.setOptional(N,G,"batchingIdTexture"),at.setValue(N,"batchingIdTexture",G._indirectTexture,Ve),at.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&at.setValue(N,"batchingColorTexture",G._colorsTexture,Ve));let dn=H.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&C.update(G,H,mi),(hs||Ae.receiveShadow!==G.receiveShadow)&&(Ae.receiveShadow=G.receiveShadow,at.setValue(N,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(si.envMapIntensity.value=L.environmentIntensity),si.dfgLUT!==void 0&&(si.dfgLUT.value=Tw()),hs){if(at.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&I0(si,Cs),he&&z.fog===!0&&ae.refreshFogUniforms(si,he),ae.refreshMaterialUniforms(si,z,be,Fe,S.state.transmissionRenderTarget[_.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let St=M,Jt=0;for(let wn of S.state.lightProbeGridArray)wn.texture!==null&&(St.textures[Jt]=wn.texture,St.min[Jt]=wn.boundingBox.min,St.max[Jt]=wn.boundingBox.max,St.resolution[Jt]=wn.resolution,St.intensity[Jt]=wn.intensity,Jt++);for(let wn in St)St[wn].length=Jt;si.probesSH.value=St.textures,si.probesMin.value=St.min,si.probesMax.value=St.max,si.probesResolution.value=St.resolution,si.probesIntensity.value=St.intensity}zr.upload(N,Ef(Ae),si,Ve)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(zr.upload(N,Ef(Ae),si,Ve),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&at.setValue(N,"center",G.center),at.setValue(N,"modelViewMatrix",G.modelViewMatrix),at.setValue(N,"normalMatrix",G.normalMatrix),at.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let St=z.uniformsGroups;for(let Jt=0,wn=St.length;Jt<wn;Jt++){let If=St[Jt];fe.update(If,mi),fe.bind(If,mi)}}return mi}function I0(_,L){_.ambientLightColor.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function P0(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(_,L,H){let z=Oe.get(_);z.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Oe.get(_.texture).__webglTexture=L,Oe.get(_.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let H=Oe.get(_);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,H=0){Q=_,$=L,V=H;let z=null,G=!1,he=!1;if(_){let ue=Oe.get(_);if(ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(N.FRAMEBUFFER,ue.__webglFramebuffer),ve.copy(_.viewport),we.copy(_.scissor),tt=_.scissorTest,le.viewport(ve),le.scissor(we),le.setScissorTest(tt),q=-1;return}else if(ue.__webglFramebuffer===void 0)Ve.setupRenderTarget(_);else if(ue.__hasExternalTextures)Ve.rebindTextures(_,Oe.get(_.texture).__webglTexture,Oe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ge=_.depthTexture;if(ue.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(_.width!==Ge.image.width||_.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(_)}}let xe=_.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(he=!0);let De=Oe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(De[L])?z=De[L][H]:z=De[L],G=!0):_.samples>0&&Ve.useMultisampledRTT(_)===!1?z=Oe.get(_).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[H]:z=De,ve.copy(_.viewport),we.copy(_.scissor),tt=_.scissorTest}else ve.copy(Ue).multiplyScalar(be).round(),we.copy(pt).multiplyScalar(be).round(),tt=At;if(H!==0&&(z=D),le.bindFramebuffer(N.FRAMEBUFFER,z)&&le.drawBuffers(_,z),le.viewport(ve),le.scissor(we),le.setScissorTest(tt),G){let ue=Oe.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,H)}else if(he){let ue=L;for(let xe=0;xe<_.textures.length;xe++){let De=Oe.get(_.textures[xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xe,De.__webglTexture,H,ue)}}else if(_!==null&&H!==0){let ue=Oe.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,H)}q=-1};function Cf(_){let L=Oe.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=Ct.textureFormatReadable(_.format),L.__typeReadable=Ct.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,H,z,G,he,Te,ue=0){if(!(_&&_.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe){let De=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,xe);try{let Ge=_.textures[ue],nt=Ge.format,Ce=Ge.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue);let Qe=Cf(Ge);if(Qe.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-z&&H>=0&&H<=_.height-G&&N.readPixels(L,H,z,G,re.convert(nt),re.convert(Ce),he)}finally{le.bindFramebuffer(N.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(_,L,H,z,G,he,Te,ue=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe)if(L>=0&&L<=_.width-z&&H>=0&&H<=_.height-G){let De=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,xe);let Ge=_.textures[ue],nt=Ge.format,Ce=Ge.type;_.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue);let Qe=Cf(Ge);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Dt),N.bufferData(N.PIXEL_PACK_BUFFER,he.byteLength,N.STREAM_READ),N.readPixels(L,H,z,G,re.convert(nt),re.convert(Ce),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(N.READ_FRAMEBUFFER,De);let _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await im(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Dt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,he),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Dt),N.deleteSync(_t),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,H=0){let z=Math.pow(2,-H),G=Math.floor(_.image.width*z),he=Math.floor(_.image.height*z),Te=L!==null?L.x:0,ue=L!==null?L.y:0;Ve.setTexture2D(_,0),le.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Te,ue,G,he),le.unbindTexture()},this.copyTextureToTexture=function(_,L,H=null,z=null,G=0,he=0){let Te,ue,xe,De,Ge,nt,Ce,Qe,Dt,_t=_.isCompressedTexture?_.mipmaps[he]:_.image;if(H!==null)Te=H.max.x-H.min.x,ue=H.max.y-H.min.y,xe=H.isBox3?H.max.z-H.min.z:1,De=H.min.x,Ge=H.min.y,nt=H.isBox3?H.min.z:0;else{let at=Math.pow(2,-G);Te=Math.floor(_.width*at),ue=Math.floor(_.height*at),_.isDataArrayTexture?xe=_t.depth:_.isData3DTexture?xe=Math.floor(_t.depth*at):xe=1,De=0,Ge=0,nt=0}z!==null?(Ce=z.x,Qe=z.y,Dt=z.z):(Ce=0,Qe=0,Dt=0);let xt=re.convert(L.format),pi=re.convert(L.type),Ae;L.isData3DTexture?(Ve.setTexture3D(L,0),Ae=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ve.setTexture2DArray(L,0),Ae=N.TEXTURE_2D_ARRAY):(Ve.setTexture2D(L,0),Ae=N.TEXTURE_2D),le.activeTexture(N.TEXTURE0),le.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),le.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),le.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let _i=le.getParameter(N.UNPACK_ROW_LENGTH),ct=le.getParameter(N.UNPACK_IMAGE_HEIGHT),Rs=le.getParameter(N.UNPACK_SKIP_PIXELS),mi=le.getParameter(N.UNPACK_SKIP_ROWS),Io=le.getParameter(N.UNPACK_SKIP_IMAGES);le.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),le.pixelStorei(N.UNPACK_SKIP_PIXELS,De),le.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),le.pixelStorei(N.UNPACK_SKIP_IMAGES,nt);let hs=_.isDataArrayTexture||_.isData3DTexture,Cs=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let at=Oe.get(_),si=Oe.get(L),dn=Oe.get(at.__renderTarget),St=Oe.get(si.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Jt=0;Jt<xe;Jt++)hs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(_).__webglTexture,G,nt+Jt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(L).__webglTexture,he,Dt+Jt)),N.blitFramebuffer(De,Ge,De+Te,Ge+ue,Ce,Qe,Ce+Te,Qe+ue,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||_.isRenderTargetTexture||Oe.has(_)){let at=Oe.get(_),si=Oe.get(L);le.bindFramebuffer(N.READ_FRAMEBUFFER,U),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let dn=0;dn<xe;dn++)hs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,at.__webglTexture,G,nt+dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,at.__webglTexture,G),Cs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,si.__webglTexture,he,Dt+dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,si.__webglTexture,he),G!==0?N.blitFramebuffer(De,Ge,De+Te,Ge+ue,Ce,Qe,Ce+Te,Qe+ue,N.COLOR_BUFFER_BIT,N.NEAREST):Cs?N.copyTexSubImage3D(Ae,he,Ce,Qe,Dt+dn,De,Ge,Te,ue):N.copyTexSubImage2D(Ae,he,Ce,Qe,De,Ge,Te,ue);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Cs?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(Ae,he,Ce,Qe,Dt,Te,ue,xe,xt,pi,_t.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ae,he,Ce,Qe,Dt,_t.width,_t.height,xe,xt,_t.data):N.texSubImage3D(Ae,he,Ce,Qe,Dt,Te,ue,xe,xt,pi,_t):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,he,Ce,Qe,Te,ue,xt,pi,_t.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,he,Ce,Qe,_t.width,_t.height,xt,_t.data):N.texSubImage2D(N.TEXTURE_2D,he,Ce,Qe,Te,ue,xt,pi,_t);le.pixelStorei(N.UNPACK_ROW_LENGTH,_i),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct),le.pixelStorei(N.UNPACK_SKIP_PIXELS,Rs),le.pixelStorei(N.UNPACK_SKIP_ROWS,mi),le.pixelStorei(N.UNPACK_SKIP_IMAGES,Io),he===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ae),le.unbindTexture()},this.initRenderTarget=function(_){Oe.get(_).__webglFramebuffer===void 0&&Ve.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ve.setTextureCube(_,0):_.isData3DTexture?Ve.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ve.setTexture2DArray(_,0):Ve.setTexture2D(_,0),le.unbindTexture()},this.resetState=function(){$=0,V=0,Q=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Ht=`
uniform vec2 uBend;
vec4 bend(vec4 mv){ float z = max(0., -mv.z - 7.); mv.xy += vec2(uBend.x, -uBend.y) * z * z; return mv; }
`,Aw=`
uniform vec3 uSun, uSunCol, uZenith, uHorizon, uGround; uniform float uTime;
vec3 skyCol(vec3 d, float rough){
  float h = d.y; vec3 c = mix(uHorizon, uZenith, pow(smoothstep(-.02, .85 + rough * .4, h), .62));
  c = mix(c, uGround, smoothstep(.0 + rough * .5, -.12 - rough * .6, h));
  float s = max(dot(d, uSun), 0.); return c + uSunCol * (pow(s, mix(1400., 6., sqrt(rough))) * mix(5., .16, sqrt(rough)));
}`,Nt=Aw+`
uniform vec3 uAmbUp, uAmbDn; uniform sampler2D uFoam; uniform sampler2DShadow uShadow; uniform mat4 uShadowMat; uniform float uShadowOn, uCausAmt, uFogK, uUnder; uniform vec3 uFogCol, uDeep;
float shadow(vec3 P){
  if (uShadowOn < .5) return 1.; vec4 q = uShadowMat * vec4(P, 1.); vec3 s = q.xyz / q.w * .5 + .5; if (s.x < .01 || s.y < .01 || s.x > .99 || s.y > .99 || s.z > 1.) return 1.;
  s.z -= .0022; float r = 1.15 / 1024., a = 0.; a += texture(uShadow, s + vec3(-r, -r * .4, 0)); a += texture(uShadow, s + vec3(r * .4, -r, 0)); a += texture(uShadow, s + vec3(r, r * .4, 0)); a += texture(uShadow, s + vec3(-r * .4, r, 0)); a *= .25;
  vec2 e = smoothstep(vec2(.5), vec2(.40), abs(s.xy - .5)); return mix(1., a, e.x * e.y);
}
float caustic(vec3 P){
  vec2 p = P.xz - uSun.xz / uSun.y * P.y; float a = texture(uFoam, p * .145 + uTime * vec2(.021, .014)).r, b = texture(uFoam, p.yx * .118 - uTime * vec2(.017, -.019) + .37).r; float c = min(a, b); return c * c * 5.2;
}
vec3 fog(vec3 c, float d, vec3 V){ return mix(c, mix(uFogCol, uDeep, uUnder), 1. - exp(-max(0., d - 14.) * uFogK)); }
struct Look { vec3 alb; float gloss, rough, sss, rim, emit; };
vec3 lit(Look m, vec3 N, vec3 V, vec3 P, float occ){
  float nl = dot(N, uSun), sh = shadow(P + N * .02); vec3 w = vec3(.46, .26, .20) * m.sss + .06, dif = clamp((nl + w) / (1. + w), 0., 1.); dif = dif * dif * (3. - 2. * dif) * .35 + dif * .65; dif *= mix(vec3(sh), vec3(1.), vec3(.16, .06, .03) * m.sss);
  float up = N.y * .5 + .5; vec3 amb = mix(uAmbDn, uAmbUp, up * up * (3. - 2. * up)); float wet = smoothstep(.03, -.10, P.y); if (P.y < .15) dif *= 1. + wet * uCausAmt * (caustic(P) - .42);
  vec3 c = m.alb * (uSunCol * dif + amb * occ); float nv = max(dot(N, V), 0.), fr = pow(1. - nv, 3.2);
  c += (uAmbUp * 1.15 + uSunCol * .20 * clamp(nl + .55, 0., 1.)) * fr * m.rim * (.25 + .75 * up) * (m.alb * .55 + .30) * occ;
  if (m.gloss > .001) { vec3 R = reflect(-V, N); float F = mix(.045, 1., pow(1. - nv, 5.)); c += skyCol(R, m.rough) * F * m.gloss * occ; vec3 H = normalize(V + uSun); c += uSunCol * pow(max(dot(N, H), 0.), mix(900., 14., sqrt(m.rough))) * m.gloss * mix(2.6, .22, sqrt(m.rough)) * sh * step(0., nl); }
  return c + m.alb * m.emit;
}`,zm=`
vec3 tone(vec3 c){
  float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); const float s = .74; if (p < s) return c; float d = 1. - s, np = 1. - d * d / (p + d - s); c *= np / p; return mix(c, vec3(np), 1. - 1. / (.12 * (p - np) + 1.));
}
vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c)); }`;var _s=(n,e,t)=>({value:new I(n,e,t)}),ii=n=>({value:n}),bt={uTime:ii(0),uBend:{value:new Ie(0,.0016)},uSun:{value:new I(-.42,.8,.3).normalize()},uSunCol:_s(1.1,.97,.78),uZenith:_s(.1,.36,.92),uHorizon:_s(.62,.88,1.05),uGround:_s(.16,.46,.52),uAmbUp:_s(.34,.44,.6),uAmbDn:_s(.2,.33,.34),uFoam:ii(null),uShadow:ii(null),uShadowMat:{value:new Ne},uShadowOn:ii(1),uCausAmt:ii(1.25),uFogK:ii(.0075),uFogCol:_s(.66,.88,1.02),uDeep:_s(.02,.3,.46),uUnder:ii(0),uFront:ii(.962),uDepth:ii(null),uRes:{value:new Ie},uNF:{value:new Ie(.1,400)}},It=(...n)=>Object.fromEntries(n.map(e=>[e,bt[e]])),Ft=["uTime","uBend","uSun","uSunCol","uZenith","uHorizon","uGround","uAmbUp","uAmbDn","uFoam","uShadow","uShadowMat","uShadowOn","uCausAmt","uFogK","uFogCol","uDeep","uUnder","uFront"],Ew="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Gm=new yt;Gm.setAttribute("position",new ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Vr=class{constructor(e,t,i={}){this.u=t,this.m=new st({vertexShader:Ew,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...i}),this.q=new Ke(Gm,this.m),this.q.frustumCulled=!1,this.s=new Kn,this.s.add(this.q),this.c=new is}run(e,t){e.setRenderTarget(t),e.render(this.s,this.c)}},so=[{px:1,ms:0,bloom:0,shadow:0},{px:1.35,ms:2,bloom:1,shadow:1},{px:1.8,ms:4,bloom:1,shadow:1},{px:2.4,ms:4,bloom:1,shadow:1}];function Hm(n){let e="";try{let i=n.getExtension("WEBGL_debug_renderer_info");e=String(i&&n.getParameter(i.UNMASKED_RENDERER_WEBGL)||n.getParameter(n.RENDERER)||"")}catch{}let t;if(/swiftshader|llvmpipe|software/i.test(e))return 0;if(t=e.match(/Adreno\D{0,8}(\d{3})/i)){let i=+t[1];return i>=830||i>=730&&i<800?3:i>=640?2:i>=612?1:0}if(t=e.match(/Xclipse\s*(\d{3})/i))return+t[1]>=920?3:1;if(/Immortalis/i.test(e))return 3;if(t=e.match(/Mali-G(\d{2,3})/i)){let i=+t[1];return i>=710||i>=77&&i<100?2:i>=610||i>=68&&i<100?1:0}return/Mali|PowerVR|Adreno/i.test(e)?0:/Apple M\d/i.test(e)?3:/Apple/i.test(e)?2:/RTX|Radeon RX|GTX 1[0-9]|Arc/i.test(e)?3:null}var Rc=class{constructor(e){let t=this.r=new Tc({canvas:e,antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:"high-performance"});t.autoClear=!1,t.toneMapping=rn,t.outputColorSpace=hi,t.setClearColor(0,1),t.info.autoReset=!1,this.scene=new Kn,this.over=new Kn,this.cam=new Qt(60,1,.1,400),this.scene.matrixWorldAutoUpdate=this.over.matrixWorldAutoUpdate=!0,this.pre=[],this.focus=new I,this.tier=2,this.boost=0,this.fade=0,this.w=this.h=1,this.adapt=!0,this.slow=0,this.good=0;let i={type:Ai,minFilter:mt,magFilter:mt,generateMipmaps:!1};this.a=new Bt(4,4,{...i,samples:4}),this.a.depthTexture=new sn(4,4,Ui),this.a.depthTexture.minFilter=this.a.depthTexture.magFilter=gt,this.b=new Bt(4,4,{...i,depthBuffer:!1}),this.mips=Array.from({length:5},()=>new Bt(4,4,{...i,depthBuffer:!1}));let s=this.sh=new Bt(1024,1024,{depthBuffer:!0});s.depthTexture=new sn(1024,1024,Ui),s.depthTexture.compareFunction=Za,s.depthTexture.minFilter=s.depthTexture.magFilter=mt,bt.uShadow.value=s.depthTexture,this.shCam=new ns(-8,8,8,-8,1,40),this.shCam.layers.set(1),this.shMat=new nn({colorWrite:!1}),this.shSize=8,this.res=bt.uRes,this.near=bt.uNF,bt.uDepth.value=this.a.depthTexture,this.copy=new Vr("uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }",{t:ii(this.a.texture)}),this.down=new Vr("uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += texture2D(t, vUv + px * vec2(1.,1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv - px).rgb; c /= 8.; if (first > .5) { c = min(c, vec3(9.)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.0, 2.2, l); } gl_FragColor = vec4(c, 1.); }",{t:ii(null),px:{value:new Ie},first:ii(0)}),this.up=new Vr("uniform sampler2D t; uniform vec2 px; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv + px * vec2(1.,0.)).rgb + texture2D(t, vUv - px * vec2(1.,0.)).rgb + texture2D(t, vUv + px * vec2(0.,1.)).rgb + texture2D(t, vUv - px * vec2(0.,1.)).rgb; c = c * 2. + texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb; gl_FragColor = vec4(c / 12. * .92, 1.); }",{t:ii(null),px:{value:new Ie}},{blending:Ga,transparent:!0}),this.end=new Vr(`uniform sampler2D t, bl; uniform float uBloom, uBoost, uTime, uUnder, uFade, uAsp; varying vec2 vUv; ${zm}
      void main(){ vec2 uv = vUv; if (uUnder > .01) uv += uUnder * .0035 * vec2(sin(uv.y * 21. + uTime * 2.1), cos(uv.x * 17. + uTime * 1.7)); vec3 c = texture2D(t, uv).rgb; vec2 q = (uv - vec2(.5, .42)); float r = length(q * vec2(uAsp, 1.));
      if (uBoost > .01) { vec3 a = c; for (int i = 1; i < 7; i++) a += texture2D(t, uv - q * float(i) * .018 * uBoost * smoothstep(.10, .55, r)).rgb; c = a / 7.; }
      c += texture2D(bl, uv).rgb * uBloom; c *= 1. - .22 * smoothstep(.45, 1.15, length((vUv - .5) * vec2(1.25, 1.35))); c = tone(c * 1.0); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.10); c = srgb(clamp(c, 0., 1.)); c = mix(c, vec3(.03, .22, .38), uFade);
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.; gl_FragColor = vec4(c, 1.); }`,{t:ii(this.b.texture),bl:ii(this.mips[0].texture),uBloom:ii(.75),uBoost:ii(0),uTime:bt.uTime,uUnder:bt.uUnder,uFade:ii(0),uAsp:ii(1)}),this.setTier(this.tier)}setTier(e){this.tier=Math.max(0,Math.min(so.length-1,e));let t=so[this.tier];this.a.samples=t.ms,this.a.dispose(),bt.uShadowOn.value=t.shadow,this.size(this.w,this.h,!0)}size(e,t,i){if(!i&&e===this.w&&t===this.h)return;this.w=e,this.h=t;let s=Math.min(so[this.tier].px,window.devicePixelRatio||1),r=Math.max(2,Math.round(e*s)),a=Math.max(2,Math.round(t*s));this.r.setPixelRatio(1),this.r.setSize(r,a,!1),this.a.setSize(r,a),this.b.setSize(r,a),this.W=r,this.H=a;let o=r,l=a;for(let c of this.mips)o=Math.max(2,o>>1),l=Math.max(2,l>>1),c.setSize(o,l);this.res.value.set(r,a),bt.uFront.value=e>t?.925:.962,this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.end.u.uAsp.value=e/t}render(e){let t=this.r,i=so[this.tier];t.info.reset(),bt.uTime.value+=e;for(let s of this.pre)s(e,t);if(this.scene.updateMatrixWorld(),this.over.updateMatrixWorld(),this.cam.updateMatrixWorld(),this.near.value.set(this.cam.near,this.cam.far),bt.uUnder.value+=((this.cam.position.y<-.05?1:0)-bt.uUnder.value)*Math.min(1,e*9),i.shadow||!this.sh0){this.sh0=1;let s=this.shCam,r=this.shSize,a=this.focus;s.right!==r&&(s.left=s.bottom=-r,s.right=s.top=r,s.updateProjectionMatrix());let o=r*2/1024,l=c=>Math.round(c/o)*o;s.position.copy(bt.uSun.value).multiplyScalar(20).add(a),s.lookAt(a),s.updateMatrixWorld(),bt.uShadowMat.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),t.setRenderTarget(this.sh),t.clear(),this.scene.overrideMaterial=this.shMat,t.render(this.scene,s),this.scene.overrideMaterial=null}if(t.setRenderTarget(this.a),t.clear(),t.render(this.scene,this.cam),this.copy.run(t,this.b),t.setRenderTarget(this.b),t.render(this.over,this.cam),i.bloom){let s=this.b.texture,r=this.W,a=this.H;this.mips.forEach((o,l)=>{this.down.u.t.value=s,this.down.u.px.value.set(1/r,1/a),this.down.u.first.value=l?0:1,this.down.run(t,o),s=o.texture,r=o.width,a=o.height});for(let o=this.mips.length-1;o>0;o--)this.up.u.t.value=this.mips[o].texture,this.up.u.px.value.set(1/this.mips[o].width,1/this.mips[o].height),this.up.run(t,this.mips[o-1])}this.end.u.uBloom.value=i.bloom?.42:0,this.end.u.uBoost.value=this.boost,this.end.u.uFade.value=this.fade,this.end.run(t,null)}watch(e,t=e,i=!0){!this.adapt||e>.4||(this.slow=i?this.slow*.97+(e>1/43?.03:0):0,this.good=t<.0105?this.good+t:Math.max(0,this.good-t*6),this.slow>.55&&this.tier>0?(this.slow=this.good=0,this.fell=1,this.setTier(this.tier-1)):this.good>5&&!this.fell&&this.tier<so.length-1&&(this.good=0,this.setTier(this.tier+1)))}};var Wr=16,Cc=16,Ic=32,ro=256,ao=512,Vm=`
uniform float uSwell; vec3 swell(vec2 p, float t){ float a = p.x * .55 + p.y * .85 + t * 1.5, b = -p.x * .95 + p.y * .42 + t * 1.15, c = p.y * 1.7 - t * 2.3 + p.x * .3; return vec3(sin(a) * .5 + sin(b) * .35 + sin(c) * .15, vec2(.55, .85) * cos(a) * .5 + vec2(-.95, .42) * cos(b) * .35 + vec2(.3, 1.7) * cos(c) * .15) * uSwell; }`,Pc=class{constructor(e){this.eng=e,this.on=!0,this.cx=0,this.cz=0,this.S=Array.from({length:Wr},()=>new et),this.F=new Float32Array(Wr),this.n=0,this.acc=0,this.uSwell={value:.055},this.y=0;let t={type:Ai,minFilter:mt,magFilter:mt,depthBuffer:!1,generateMipmaps:!1};this.rt=[new Bt(ro,ao,t),new Bt(ro,ao,t)];let i=new yt;i.setAttribute("position",new ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.su={t:{value:null},uShift:{value:new Ie},uC:{value:new Ie},uS:{value:this.S},uF:{value:this.F},uN:{value:0},uWall:{value:4.2}};let s=new st({uniforms:this.su,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
      uniform sampler2D t; uniform vec2 uShift, uC; uniform vec4 uS[${Wr}]; uniform float uF[${Wr}], uWall; uniform int uN; varying vec2 vUv;
      void main(){ vec2 px = vec2(${1/ro}, ${1/ao}), uv = vUv + uShift; vec4 c = texture2D(t, uv), l = texture2D(t, uv - vec2(px.x, 0.)), r = texture2D(t, uv + vec2(px.x, 0.)), d = texture2D(t, uv - vec2(0., px.y)), u = texture2D(t, uv + vec2(0., px.y));
        float h = (l.r + r.r + d.r + u.r) * .5 - c.g; h *= .986; float f = mix(c.b, (l.b + r.b + d.b + u.b) * .25, .22) * .9885 - .0006; if (min(uv.x, uv.y) < .004 || max(uv.x, uv.y) > .996) { h = 0.; c = vec4(0.); f = 0.; }
        vec2 P = uC + (vUv - .5) * vec2(${Cc}., ${Ic}.); for (int i = 0; i < ${Wr}; i++) { if (i >= uN) break; vec2 q = P - uS[i].xy; float e = exp(-dot(q, q) / (uS[i].z * uS[i].z)); h += uS[i].w * e; f += uF[i] * e; }
        if (abs(P.x) > uWall) h *= .5; gl_FragColor = vec4(clamp(h, -1.5, 1.5), c.r, clamp(f, 0., 1.6), 1.); }`});this.sq=new Ke(i,s),this.sq.frustumCulled=!1,this.ss=new Kn,this.ss.add(this.sq),this.sc=new is,this.uni={...It(...Ft),uSwell:this.uSwell,uRip:{value:null},uC:this.su.uC,uWaves:{value:null},uScene:{value:e.a.texture},uDepth:{value:e.a.depthTexture},uRes:e.res,uNF:e.near,uScat:{value:new I(.02,.5,.6)},uAbs:{value:new I(.74,.15,.085)},uHalf:{value:4.2},uProj:{value:e.cam.projectionMatrix},uLace:{value:1}};let r=44,a=150,o=[],l=[];for(let u=0;u<=a;u++){let d=u/a,f=9-Math.pow(d,2.1)*170;for(let g=0;g<=r;g++)o.push(g/r*2-1,0,f)}for(let u=0;u<a;u++)for(let d=0;d<r;d++){let f=u*(r+1)+d,g=f+r+1;l.push(f,f+1,g,f+1,g+1,g)}let c=new yt;c.setAttribute("position",new wt(o,3)),c.setIndex(l);let h=this.mat=new st({uniforms:this.uni,side:jt,depthTest:!1,depthWrite:!1,transparent:!1,glslVersion:null,vertexShader:`
      ${Ht} ${Vm} uniform float uTime, uHalf; uniform sampler2D uRip; uniform vec2 uC; varying vec3 vP, vMv; varying vec2 vR;
      void main(){ vec3 p = position; p.x *= uHalf; vec4 w = modelMatrix * vec4(p, 1.); vR = (w.xz - uC) / vec2(${Cc}., ${Ic}.) + .5; float in01 = step(abs(vR.x - .5), .49) * step(abs(vR.y - .5), .49); w.y += swell(w.xz, uTime).x + texture2D(uRip, vR).r * .16 * in01; vP = w.xyz; vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,fragmentShader:`
      precision highp sampler2DArray; ${Nt} ${Vm} ${Ht.replace("uniform vec2 uBend;","uniform vec2 uBend;")} uniform mat4 uProj; uniform sampler2DArray uWaves; uniform sampler2D uRip, uScene, uDepth; uniform vec2 uRes, uNF, uC; uniform vec3 uScat, uAbs; uniform float uLace; varying vec3 vP, vMv; varying vec2 vR;
      vec2 wn(vec2 uv, float ph){ float f = fract(ph) * 24., i = floor(f); return mix(texture(uWaves, vec3(uv, i)).rg, texture(uWaves, vec3(uv, mod(i + 1., 24.))).rg, f - i) * 2. - 1.; }
      float zAt(vec2 uv){ float d = texture2D(uDepth, uv).r * 2. - 1.; return 2. * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); }
      void main(){
        vec2 uv = gl_FragCoord.xy / uRes; float wz = -vMv.z, sz = zAt(uv); if (sz < wz - .004) discard;
        vec3 V = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), far = 1. / (1. + dist * .055); vec2 P = vP.xz; bool under = !gl_FrontFacing; if (under && cameraPosition.y > .1) discard;
        vec2 s = wn(P / 7.3, uTime * .25) * .13 + wn(vec2(P.x * .8 - P.y * .6, P.x * .6 + P.y * .8) / 2.6 + .3, uTime * .25 + .41) * .12; s *= mix(.35, 1., far);
        float in01 = smoothstep(.49, .44, abs(vR.x - .5)) * smoothstep(.49, .44, abs(vR.y - .5)), foam = 0.; if (in01 > 0.) { vec2 e = vec2(${1/ro}, ${1/ao}); vec4 c = texture2D(uRip, vR); s += in01 * 1.9 * vec2(texture2D(uRip, vR + vec2(e.x, 0.)).r - texture2D(uRip, vR - vec2(e.x, 0.)).r, texture2D(uRip, vR + vec2(0., e.y)).r - texture2D(uRip, vR - vec2(0., e.y)).r); foam = c.b * in01; }
        s += swell(P, uTime).yz * .6; vec3 N = normalize(vec3(-s.x, 1., -s.y)); float lc = texture2D(uFoam, P * .105 + s * .10 + uTime * vec2(.008, .012)).r;
        if (under) { vec3 D = -V; float up = clamp(D.y, 0., 1.); vec3 c = mix(uDeep * 1.3, vec3(.55, 1.05, 1.15) * 1.25, smoothstep(.42, .80, up + (s.x + s.y) * .7)); c += vec3(.5, .75, .75) * smoothstep(.55, .95, lc) * smoothstep(.1, .6, up); c += uSunCol * .8 * pow(max(dot(normalize(D + vec3(s.x, 0., s.y) * .5), uSun), 0.), 40.); gl_FragColor = vec4(fog(c, dist * 1.6, V), 1.); return; }
        float th0 = max(sz - wz, 0.); vec2 off = s * vec2(1., .7) * min(th0 * .5, 1.) * .085 / (1. + wz * .10); vec2 u2 = clamp(uv + off, .001, .999); float z2 = zAt(u2); if (z2 < wz) { u2 = uv; z2 = sz; } vec3 back = texture2D(uScene, u2).rgb; float th = max(z2 - wz, 0.) * dist / wz, dep = max(sz - wz, 0.) * dist / wz * V.y;
        vec3 Tr = exp(-th * uAbs), lt = uSunCol * .78 + uAmbUp * .62; vec3 c = back * Tr + uScat * lt * (1. - Tr) * (.62 + .38 * exp(-th * .12));
        vec3 Nr = normalize(vec3(-s.x * .55, 1., -s.y * .55)), R = reflect(-V, Nr); R.y = abs(R.y) + .02; R = normalize(R); vec3 sky = skyCol(R, .004);
        { vec4 q = uProj * bend(viewMatrix * vec4(vP + R * (7. + dist * .55), 1.)); vec2 r = q.xy / q.w * .5 + .5; if (q.w > 0. && r.x > 0. && r.x < 1. && r.y > 0. && r.y < 1.) { float k = smoothstep(0., .08, r.x) * smoothstep(1., .92, r.x) * smoothstep(1., .85, r.y); if (zAt(r) > wz + 1.5) sky = mix(sky, texture2D(uScene, r).rgb, k * .9); } }
        float nv = max(dot(Nr, V), 0.), F = .035 + .80 * pow(1. - nv, 4.2); c = mix(c, sky, F);
        c += uSunCol * smoothstep(.60, .95, lc) * uLace * mix(.05, .24, far) * (.4 + .6 * V.y);
        vec3 Hh = normalize(V + uSun); float gl = pow(max(dot(normalize(vec3(-s.x * 1.7, 1., -s.y * 1.7)), Hh), 0.), 260.); c += uSunCol * gl * 2.6;
        float fp = texture2D(uFoam, P * .29 + s * .16).r * .78 + texture2D(uFoam, P * .83 - uTime * .01).r * .30, edge = smoothstep(.34, .0, dep + (texture2D(uFoam, P * .4 + uTime * .03).g - .5) * .34) * .85; float f = clamp(foam + edge, 0., 1.3), m = smoothstep(1. - f, 1.22 - f * .92, fp) * smoothstep(.02, .2, f); m = max(m, smoothstep(.85, 1.35, f + fp * .3) * .92);
        c = mix(c, vec3(.96, 1., 1.02) * (uSunCol * .70 + uAmbUp * .62), clamp(m, 0., 1.) * .94); gl_FragColor = vec4(fog(c, dist, V), 1.);
      }`});this.mesh=new Ke(c,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,e.over.add(this.mesh),e.pre.push((u,d)=>this.step(u,d))}half(e){this.uni.uHalf.value=e,this.su.uWall.value=e}poke(e,t,i=.3,s=.1,r=0){this.n>=Wr||(this.S[this.n].set(e,t,i,s),this.F[this.n++]=r)}height(e,t){let i=bt.uTime.value,s=e*.55+t*.85+i*1.5,r=-e*.95+t*.42+i*1.15,a=t*1.7-i*2.3+e*.3;return(Math.sin(s)*.5+Math.sin(r)*.35+Math.sin(a)*.15)*this.uSwell.value}step(e,t){let i=this.eng.focus,s=Cc/ro,r=Ic/ao,a=Math.round(i.x*.5/s)*s,o=Math.round((i.z-5)/r)*r;this.acc=Math.min(this.acc+e,.05);let l=0;if(this.mesh.visible=this.on,!this.on){this.n=0;return}for(;this.acc>=1/60&&l<3;){this.acc-=1/60;let c=this.su;c.uShift.value.set(l?0:(a-this.cx)/Cc,l?0:(o-this.cz)/Ic),c.uC.value.set(a,o),c.uN.value=l?0:this.n,c.t.value=this.rt[0].texture,t.setRenderTarget(this.rt[1]),t.render(this.ss,this.sc),this.rt.reverse(),l||(this.cx=a,this.cz=o,this.n=0),l++}this.uni.uRip.value=this.rt[0].texture,this.mesh.position.z=Math.round(i.z/.5)*.5}};function Wm(n){let e=document.createElement("canvas");e.width=n.width,e.height=n.height;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(n,0,0);let i=256,s=new Uint8Array(i*i*4*24);for(let a=0;a<24;a++)s.set(t.getImageData(a%6*i,(a/6|0)*i,i,i).data,a*i*i*4);let r=new jn(s,i,i,24);return r.format=Oi,r.wrapS=r.wrapT=Pi,r.minFilter=ai,r.magFilter=mt,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var Bi=900,Lc=class{constructor(e){this.n=0,this.P=new Float32Array(Bi*3),this.V=new Float32Array(Bi*3),this.A=new Float32Array(Bi*4),this.C=new Float32Array(Bi*3),this.L=new Float32Array(Bi*3),this.K=new Uint8Array(Bi),this.i=0,this.life=new Float32Array(Bi),this.max=new Float32Array(Bi),this.size=new Float32Array(Bi),this.grav=new Float32Array(Bi),this.spin=new Float32Array(Bi),this.drag=new Float32Array(Bi),this.eng=e;let t=this.g=new Oa;t.setAttribute("position",new ht(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let i=(r,a,o)=>{let l=new xn(a,o);return l.setUsage(Qa),t.setAttribute(r,l),l};this.aP=i("iP",this.P,3),this.aA=i("iA",this.A,4),this.aC=i("iC",this.C,3),t.instanceCount=0,this.m=new st({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...It(...Ft),uDepth:{value:e.a.depthTexture},uRes:e.res,uNF:e.near},vertexShader:`${Ht} attribute vec3 iP, iC; attribute vec4 iA; varying vec2 q; varying vec3 vC; varying float vK, vA, vZ; void main(){ vec4 mv = viewMatrix * vec4(iP, 1.); float s = iA.x, c = cos(iA.y), d = sin(iA.y); vec2 p = position.xy; vK = iA.z; if (vK > 2.5) p.x *= .55 + .45 * sin(iA.y * 2.3); mv.xy += mat2(c, d, -d, c) * p * s; q = position.xy; vC = iC; vA = iA.w; vZ = -mv.z; gl_Position = projectionMatrix * bend(mv); }`,fragmentShader:`${Nt} uniform sampler2D uDepth; uniform vec2 uRes, uNF; varying vec2 q; varying vec3 vC; varying float vK, vA, vZ; void main(){ float d = texture2D(uDepth, gl_FragCoord.xy / uRes).r * 2. - 1., z = 2. * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); if (z < vZ - .02) discard; float r = length(q), a = 0.; vec3 c = vC;
        if (vK < .5) { if (r > 1.) discard; vec3 N = vec3(q, sqrt(max(0., 1. - r * r))); float h = smoothstep(.45, .0, length(q - vec2(-.35, .42))); c = mix(vC * (.75 + .35 * N.y), vec3(1.6), h) + smoothstep(.6, 1., r) * .35; a = smoothstep(1., .82, r) * (.55 + .45 * smoothstep(.2, 1., r) + h); }
        else if (vK < 1.5) { float n = texture2D(uFoam, q * .22 + vC.xy * 7.).g; a = smoothstep(1., .15, r + (n - .5) * .9) * .75; c = vec3(.97, 1.02, 1.05) * (uSunCol * .66 + uAmbUp * .6); }
        else if (vK < 2.5) { float k = max(1. - abs(q.x) * 1.0 - abs(q.y) * 7., 0.) + max(1. - abs(q.y) - abs(q.x) * 7., 0.); a = clamp(k * 1.6 + smoothstep(.5, 0., r) * .7, 0., 1.); c = vC * 2.4; }
        else if (vK < 3.5) { if (max(abs(q.x), abs(q.y)) > .9) discard; a = 1.; c = vC * (.8 + .5 * q.y); }
        else { if (r > 1.) discard; a = smoothstep(.72, .97, r) * .75 + .10 + smoothstep(.28, .05, length(q - vec2(-.38, .42))) * .9; c = mix(vec3(.75, 1., 1.1), vec3(1.5), smoothstep(.3, .0, length(q - vec2(-.38, .42)))); }
        gl_FragColor = vec4(c, a * vA); }`});let s=this.mesh=new Ke(t,this.m);s.frustumCulled=!1,s.renderOrder=5,e.over.add(s),e.pre.push(r=>this.step(r))}add(e,t,i,s,r,a,o,l,c,h=[.8,.97,1.05],u=9,d=.2){let f=this.i;this.i=(f+1)%Bi,this.P.set([t,i,s],f*3),this.V.set([r,a,o],f*3),this.C.set(h,f*3),this.K[f]=e,this.size[f]=l,this.life[f]=this.max[f]=c,this.grav[f]=u,this.drag[f]=d,this.spin[f]=(Math.random()-.5)*(e===3?14:3),this.A[f*4+1]=Math.random()*6}splash(e,t,i=14,s=1,r=0,a=0){for(let o=0;o<i;o++){let l=Math.random()*6.28,c=Math.random(),h=(1.6+2.6*Math.random())*s;this.add(0,e+Math.cos(l)*.12,r+.02,t+Math.sin(l)*.12,Math.cos(l)*(.5+c)*s,h,Math.sin(l)*(.5+c)*s+a,.022+.04*Math.random()*Math.sqrt(s),.5+.5*Math.random()),o%3===0&&this.add(1,e+Math.cos(l)*.15,r+.05,t+Math.sin(l)*.15,Math.cos(l)*.5*s,h*.42,Math.sin(l)*.5*s+a,(.16+.2*Math.random())*Math.sqrt(s),.35+.35*Math.random(),[Math.random(),Math.random(),0],4,1.5)}}stars(e,t,i,s=16,r=[1,.85,.3]){for(let a=0;a<s;a++){let o=Math.random()*6.28,l=Math.random()*3-.5,c=1.2+2.4*Math.random();this.add(2,e,t,i,Math.cos(o)*c,l*c*.8,Math.sin(o)*c*.6,.07+.13*Math.random(),.5+.5*Math.random(),r,1.5,1.6)}}confetti(e,t,i,s=60,r=1){let a=[[1,.31,.27],[1,.82,.24],[.06,.71,.69],[.48,.31,.94],[1,.44,.66],[.35,.75,1]];for(let o=0;o<s;o++){let l=Math.random()*6.28,c=(1+3*Math.random())*r;this.add(3,e,t,i,Math.cos(l)*c,(3+4*Math.random())*r,Math.sin(l)*c,.05+.04*Math.random(),1.6+1.6*Math.random(),a[o%6].map(h=>h*h*1.15),4.2,1.5)}}bubbles(e,t,i,s=3,r=.3){for(let a=0;a<s;a++)this.add(4,e+(Math.random()-.5)*r,t+(Math.random()-.5)*r,i+(Math.random()-.5)*r,(Math.random()-.5)*.3,.5+Math.random()*.5,(Math.random()-.5)*.3,.018+.05*Math.random()**2,1.2+Math.random(),[1,1,1],-.8,1)}step(e){let{P:t,V:i,A:s,life:r}=this,a=Math.min(e,.05),o=0;for(let l=0;l<Bi;l++){let c=l*3;if(r[l]<=0){s[l*4+3]=0,s[l*4]=0;continue}r[l]-=a;let h=this.K[l],u=Math.exp(-this.drag[l]*a);i[c]*=u,i[c+1]=i[c+1]*u-this.grav[l]*a,i[c+2]*=u,t[c]+=i[c]*a,t[c+1]+=i[c+1]*a,t[c+2]+=i[c+2]*a,h===0&&t[c+1]<-.02&&i[c+1]<0&&(r[l]=0),h===4&&t[c+1]>-.03&&(r[l]=0);let d=Math.max(0,r[l]/this.max[l]);s[l*4]=this.size[l]*(h===1?1.6-.8*d:h===2?Math.sin(Math.min(1,d*1.4)*1.57):1),s[l*4+1]+=this.spin[l]*a,s[l*4+2]=h,s[l*4+3]=h===1?d:Math.min(1,d*4),o=l+1}this.g.instanceCount=o,this.aP.needsUpdate=this.aA.needsUpdate=this.aC.needsUpdate=!0}};var Rw=new Float64Array(1),_A=new Int32Array(Rw.buffer);function sd(n,e){if(e===Iu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Br||e===Ja){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Br)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function kc(n){let e=new Map,t=new Map,i=n.clone();return qm(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function qm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)qm(n.children[i],e.children[i],t)}var Dc=class extends Cn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ud(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Nc(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nc(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Td(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);a=ss.resolveURL(c,this.path)}else a=ss.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ir(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$m){try{a[Ze.KHR_BINARY_GLTF]=new Ad(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ze.KHR_MATERIALS_UNLIT:a[u]=new cd;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ed(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[u]=new Rd;break;case Ze.KHR_MESH_QUANTIZATION:a[u]=new Cd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Cw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Pt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ld=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hi);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ua(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fa(h),c.distance=u;break;case"spot":c=new Na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Dn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},cd=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,i){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hi),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Zt))}return Promise.all(s)}},hd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},ud=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(s)}},dd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],hi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Zt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(r[0],r[1],r[2],hi),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(r[0],r[1],r[2],hi),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Zt)),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Mi:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Md=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Sd=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Nc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Td=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==an.TRIANGLES&&c.mode!==an.TRIANGLE_STRIP&&c.mode!==an.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let v=new Ne,m=new I,p=new ri,x=new I(1,1,1),w=new Yn(g.geometry,g.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,A),l.SCALE&&x.fromBufferAttribute(l.SCALE,A),w.setMatrixAt(A,v.compose(m,p,x));let M=null;for(let A in l)if(A==="_COLOR_0"){let S=l[A];w.instanceColor=new xn(S.array,S.itemSize,S.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let b=w.geometry;M=new yt,M.name=b.name;for(let T in b.attributes)M.setAttribute(T,b.attributes[T]);for(let T in b.morphAttributes)M.morphAttributes[T]=b.morphAttributes[T];b.index!==null&&M.setIndex(b.index),M.morphTargetsRelative=b.morphTargetsRelative;for(let T of b.groups)M.addGroup(T.start,T.count,T.materialIndex);b.boundingBox!==null&&(M.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(M.boundingSphere=b.boundingSphere.clone()),M.drawRange.start=b.drawRange.start,M.drawRange.count=b.drawRange.count,M.userData=Object.assign({},b.userData),w.geometry=M}let S=l[A];M.setAttribute(A,new xn(S.array,S.itemSize,S.normalized))}zt.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},$m="glTF",oo=12,Xm={JSON:1313821514,BIN:5130562},Ad=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$m)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oo,r=new DataView(e,oo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Xm.JSON){let c=new Uint8Array(e,oo+a,o);this.content=i.decode(c)}else if(l===Xm.BIN){let c=oo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ed=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Pd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Pd[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=qr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(f)},o,c,hi,d)})})}},Rd=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Cd=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},Fc=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,x=1-m,w=p-d+u;for(let M=0;M!==o;M++){let A=a[v+M+o],S=a[v+M+l]*h,b=a[g+M+o],T=a[g+M]*h;r[M]=x*A+w*S+m*b+p*T}return r}},Iw=new ri,Id=class extends Fc{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Iw.fromArray(r).normalize().toArray(r),r}},an={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jm={9728:gt,9729:mt,9984:Fr,9985:Dl,9986:Wa,9987:ai},Km={33071:Qi,33648:gs,10497:Pi},rd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Pw={CUBICSPLINE:void 0,LINEAR:Fs,STEP:Ns},ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new zs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ni})),n.DefaultMaterial}function qs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Dn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kw(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Dw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nw(n){let e,t=n.extensions&&n.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+od(t.attributes):e=n.indices+":"+od(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+od(n.targets[i]);return e}function od(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Ld(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Fw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Uw=new Ne,kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new ts(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ba(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return qs(r,o,s),Dn(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(ss.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=rd[s.type],o=qr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new ht(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=rd[s.type],c=qr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(x);w||(v=new c(o,p*f,s.count*f/h),w=new Mr(v,f/h),t.cache.add(x,w)),m=new Sr(w,l,d%f/h,g)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),m=new ht(v,l,g);if(s.sparse!==void 0){let p=rd.SCALAR,x=qr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new x(a[1],w,s.sparse.count*p),S=new c(a[2],M,s.sparse.count*l);o!==null&&(m=new ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,T=A.length;b<T;b++){let P=A[b];if(m.setX(P,S[b*l]),l>=2&&m.setY(P,S[b*l+1]),l>=3&&m.setZ(P,S[b*l+2]),l>=4&&m.setW(P,S[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=jm[d.magFilter]||mt,h.minFilter=jm[d.minFilter]||ai,h.wrapS=Km[d.wrapS]||Pi,h.wrapT=Km[d.wrapT]||Pi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gt&&h.minFilter!==mt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new Ot(m);p.needsUpdate=!0,f(p)}),t.load(ss.resolveURL(d,r.path),v,void 0,g)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Dn(d,a),d.userData.mimeType=a.mimeType||Fw(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Rr,ki.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Er,ki.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return zs}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){let u=s[Ze.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],hi),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Zt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=jt);let h=r.alphaMode||ad.OPAQUE;if(h===ad.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ad.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==nn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==nn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==nn){let u=r.emissiveFactor;o.emissive=new ke().setRGB(u[0],u[1],u[2],hi)}return r.emissiveTexture!==void 0&&a!==nn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Zt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Dn(u,r),t.associations.set(u,{materials:e}),r.extensions&&qs(s,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ym(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Nw(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ym(new yt,c,t),c.mode===an.TRIANGLE_STRIP?d=d.then(f=>sd(f,Ja)):c.mode===an.TRIANGLE_FAN&&(d=d.then(f=>sd(f,Br))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Lw(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,x=c[f];if(m.mode===an.TRIANGLES||m.mode===an.TRIANGLE_STRIP||m.mode===an.TRIANGLE_FAN||m.mode===void 0){let w=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=w&&M?new wa(v,x):new Ke(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===an.LINES)p=new Sa(v,x);else if(m.mode===an.LINE_STRIP)p=new Bs(v,x);else if(m.mode===an.LINE_LOOP)p=new Ta(v,x);else if(m.mode===an.POINTS)p=new Aa(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Dw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Dn(p,r),m.extensions&&qs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&qs(s,u[0],r),u[0];let d=new dt;r.extensions&&qs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Qt(vc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Dn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ma(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let w=0,M=d.length;w<M;w++){let A=d[w],S=f[w],b=g[w],T=v[w],P=m[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=i._createAnimationTracks(A,S,b,T,P);if(R)for(let F=0;F<R.length;F++)p.push(R[F])}let x=new Da(r,void 0,p);return Dn(x,s),x})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Uw)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Tr:c.length>1?h=new dt:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Dn(h,r),r.extensions&&qs(i,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new dt;i.name&&(r.name=s.createUniqueName(i.name)),Dn(r,i),i.extensions&&qs(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(kc(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof ki||d instanceof Ot)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ws[r.path]===ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ws[r.path]){case ws.weights:h=Zn;break;case ws.rotation:h=Qn;break;case ws.translation:case ws.scale:h=xs;break;default:i.itemSize===1?h=Zn:h=xs;break}let u=s.interpolation!==void 0?Pw[s.interpolation]:Fs,d=this._getArrayFromAccessor(i);for(let f=0,g=l.length;f<g;f++){let v=new h(l[f]+"."+ws[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Ld(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Qn?Id:Fc;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ow(n,e,t){let i=e.attributes,s=new Wi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=Ld(qr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=Ld(qr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Li;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Ym(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=Pd[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return $e.workingColorSpace!==hi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Dn(n,e),Ow(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?kw(n,e.targets,t):n})}var Jm=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),w=0;w<p.length;++w){var M=p.charCodeAt(w);x[w]=M>96?M-97:M>64?M-39:M+4}for(var A=0,w=0;w<p.length;++w)x[A++]=x[w]<60?i[x[w]]:(x[w]-60)*64+x[++w];return x.buffer.slice(0,A)}function l(p,x,w,M,A,S,b){var T=p.exports.sbrk,P=M+3&-4,R=T(P*A),F=T(S.length),O=new Uint8Array(p.exports.memory.buffer);O.set(S,F);var D=x(R,M,A,F,S.length);if(D==0&&b&&b(R,P,A),w.set(O.subarray(R,R+M*A)),T(R-T(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(w){var M=w.data;x.pending-=M.count,x.requests[M.id][M.action](M.value),delete x.requests[M.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),w=new Blob([x],{type:"text/javascript"}),M=URL.createObjectURL(w),A=u.length;A<p;++A)u[A]=f(M);for(var A=p;A<u.length;++A)u[A].object.postMessage({});u.length=p,URL.revokeObjectURL(M)}function v(p,x,w,M,A){for(var S=u[0],b=1;b<u.length;++b)u[b].pending<S.pending&&(S=u[b]);return new Promise(function(T,P){var R=new Uint8Array(w),F=++d;S.pending+=p,S.requests[F]={resolve:T,reject:P},S.object.postMessage({id:F,count:p,size:x,source:R,mode:M,filter:A},[R.buffer])})}function m(p){var x=p.data;self.ready.then(function(w){if(!x.id)return self.close();try{var M=new Uint8Array(x.count*x.size);l(w,w.exports[x.mode],M,x.count,x.size,x.source,w.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:M},[M.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,w,M,A){l(r,r.exports.meshopt_decodeVertexBuffer,p,x,w,M,r.exports[c[A]])},decodeIndexBuffer:function(p,x,w,M){l(r,r.exports.meshopt_decodeIndexBuffer,p,x,w,M)},decodeIndexSequence:function(p,x,w,M){l(r,r.exports.meshopt_decodeIndexSequence,p,x,w,M)},decodeGltfBuffer:function(p,x,w,M,A,S){l(r,r.exports[h[A]],p,x,w,M,r.exports[c[S]])},decodeGltfBufferAsync:function(p,x,w,M,A){return u.length>0?v(p,x,w,h[M],c[A]):a.then(function(){var S=new Uint8Array(p*x);return l(r,r.exports[h[M]],S,p,x,w,r.exports[c[A]]),S})}}})();var Zm=`
${Ht}
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
varying vec3 vP, vN, vMv; varying vec2 vU; varying vec3 vC; uniform float uPuff, uFront;
#ifdef LM
attribute vec2 uv1; varying vec2 vU1;
#endif
#ifdef SWAY
attribute float sway;
#endif
#ifdef FACE
uniform mat4 uHead; uniform vec2 uHs; varying vec3 vF;
#endif
void main(){
  #ifdef FACE
  vF = ((uHead * vec4(position, 1.)).xyz - vec3(0., uHs.y, 0.)) / uHs.x + vec3(0., .80, 0.);
  #endif
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  transformed += objectNormal * uPuff;
  #include <skinning_vertex>
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = M * instanceMatrix;
  #endif
  vec4 w = M * vec4(transformed, 1.); vN = normalize(mat3(M) * objectNormal); vP = w.xyz; vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv);
  #ifdef FRONT
  gl_Position.z = (uFront + (gl_Position.z / gl_Position.w - .9826) * 2.) * gl_Position.w;
  #endif
  #ifdef VC
  vC = color.rgb;
  #else
  vC = vec3(1.);
  #endif
  #ifdef USE_INSTANCING_COLOR
  vC *= instanceColor;
  #endif
  vU = uv;
  #ifdef LM
  vU1 = uv1;
  #endif
}`,Bw=`
${Nt}
varying vec3 vP, vN, vMv, vC; varying vec2 vU; uniform vec3 uColor, uFlash; uniform float uGloss, uRough, uSss, uRim, uEmit, uAlpha, uClip; uniform sampler2D map; uniform vec4 uTone;
#ifdef LM
varying vec2 vU1; uniform sampler2D uLM;
#endif
#ifdef FACE

varying vec3 vF; uniform vec4 uLip; uniform vec3 uMouth, uLipC;
float lipY(float b){ return mix(uLip.x - .028 + uLip.z * b * b * b - .066 * b * (1. - b), uLip.x - .027 - .040 * b * b, uMouth.y); }

float lipD(vec2 p, float h){ float b = min(p.x / h, 1.); for (int i = 0; i < 3; i++) { float y = lipY(b), s = (lipY(b + .01) - y) / (.01 * h); b = clamp(b + (p.x - b * h + (p.y - y) * s) / (h * (1. + s * s)), 0., 1.); } return length(p - vec2(b * h, lipY(b))); }
void mouth(inout vec3 alb){
  if (vF.z < .12 || abs(vF.x) > .16 || vF.y > uLip.x + .06 || vF.y < uLip.x - .18) return; float e = max(fwidth(vF.y) + fwidth(vF.x), .0006) * .7, w = uLip.w, op = uMouth.x;

  if (uMouth.z > .5) { vec2 r = vec2(uLip.y * .46, .030) * (.35 + .75 * op), q = (vF.xy - vec2(0., uLip.x - .062)) / r; float l = (dot(q, q) - 1.) / max(2. * length(q / r), 1.); vec3 c = mix(vec3(.12, .006, .012), vec3(.85, .17, .20), smoothstep(1.05, .85, length((q - vec2(0., -.85)) / vec2(.80, .75)))); alb = mix(alb, c, smoothstep(e, -e, l)); alb = mix(alb, uLipC, smoothstep(w * .8 + e, w * .8 - e, abs(l))); return; }
  float h = uLip.y * (1. - .10 * uMouth.y), x = abs(vF.x), b = x / h, l = lipD(vec2(x, vF.y), h);

  if (op > .02) {
    float t = lipY(min(b, 1.)), y1 = lipY(1.), yc = lipY(0.), y0 = yc - .060 * op * (1. - .25 * uMouth.y), H = max(y1 - y0, .004), bot = min(t, y1 - H * pow(max(0., 1. - b * b), .62)), v = (yc - vF.y) / max(yc - y0, .001), th = min(.0145, (t - bot) * .34); vec3 c = vec3(.200, .010, .018) * (.45 + .75 * clamp(v, 0., 1.)); vec2 q = vec2(b / .60, (v - 1.12) / .62);
    c = mix(c, vec3(1., .20, .24) * (.72 + .28 * smoothstep(1., .2, length(q))), smoothstep(1.06, .94, length(q))); c = mix(c, vec3(.93), smoothstep(th + e, th - e, t - vF.y) * smoothstep(.80, .72, b)); if (b < 1.) alb = mix(alb, c, smoothstep(-e, e, t - vF.y) * smoothstep(-e, e, vF.y - bot));
    if (vF.y < y1) { float u = (y1 - vF.y) / H; l = min(l, abs(pow(u, 1.61) + b * b - 1.) / length(vec2(2. * b / h, 1.61 * pow(u, .61) / H)) + w * .2); }
  }
  alb = mix(alb, uLipC, smoothstep(w + e, w - e, l));
}
#endif
void main(){
  vec3 alb = uColor * vC; float a = uAlpha;
  #ifdef MAP
  vec3 m = pow(texture2D(map, vU).rgb, vec3(2.2));
  if (uTone.w > 0.) { float hi = max(m.r, max(m.g, m.b)), lo = min(m.r, min(m.g, m.b)); m = mix(vec3(hi), uTone.rgb * min(1.25, .25 + .75 * hi / uTone.w), smoothstep(.25, .5, (hi - lo) / max(hi, .001))); }
  alb *= m;
  #endif
  #ifdef FACE
  mouth(alb);
  #endif
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vP);
  #ifdef MATCAPLESS
  vec3 c = alb;
  #else
  vec3 c = lit(Look(alb, uGloss, uRough, uSss, uRim, uEmit), N, V, vP, 1.);
  #endif
  c = mix(c, uFlash, clamp(length(uFlash) * .5, 0., .75)); c = fog(c, -vMv.z, V); gl_FragColor = vec4(c, a);
}`,Uc=n=>{let e=new ke(n);return new I(e.r,e.g,e.b)};function on(n={}){let e={...It(...Ft),uColor:{value:n.color?Uc(n.color):new I(1,1,1)},uFlash:n.flash||{value:new I},uGloss:{value:n.gloss??0},uRough:{value:n.rough??.5},uSss:{value:n.sss??.4},uRim:{value:n.rim??.6},uEmit:{value:n.emit??0},uAlpha:{value:n.alpha??1},uPuff:{value:n.puff??0},uClip:{value:0},map:{value:n.map||null},uTone:{value:new et(0,0,0,0)},...n.face?{uHead:{value:new Ne},uHs:{value:new Ie(n.face.hs,n.face.lift||0)},uLip:{value:new et(...n.face.lip)},uMouth:{value:new I},uLipC:{value:Uc(n.face.color)}}:{}},t=new st({vertexShader:Zm,fragmentShader:Bw,uniforms:e,vertexColors:!!n.vc,transparent:(n.alpha??1)<1,side:n.side||Ni,defines:{...n.map?{MAP:1}:{},...n.vc?{VC:1}:{},...n.front?{FRONT:1}:{},...n.face?{FACE:1}:{}},depthWrite:(n.alpha??1)>=1});return t.toneMapped=!1,t}function Qm(n,e,t,i){return new st({vertexShader:Zm,vertexColors:!0,defines:{VC:1},uniforms:{...It(...Ft),uIris:{value:Uc(n)},uLook:e,uLid:t,uFur:{value:Uc(i)},uPuff:{value:0}},fragmentShader:`
${Nt}
varying vec3 vP, vN, vMv, vC; varying vec2 vU; uniform vec3 uIris, uLook, uLid, uFur;
float dsk(float d, float e){ float w = max(fwidth(d), .012); return smoothstep(e + w, e - w, d); }
void main(){
  vec2 q = vU * 2. - 1.; float g = vC.r > .5 ? 1. : -1.; vec2 p = vec2(q.x * g + .08, q.y + .02) - vec2(uLook.x * g, uLook.y); float d = length(p / vec2(.80, .85) / uLook.z);
  vec3 c = vec3(.96, .97, 1.); c = mix(c, uIris, dsk(d, 1.)); c = mix(c, uIris * .35, dsk(d, 1.) * smoothstep(.86, 1., d)); float gl = smoothstep(.25, -.75, p.y) * smoothstep(1., .82, d) * smoothstep(.66, .8, d); c = mix(c, min(uIris * 2.8 + .04, vec3(1.)), gl * .9); c = mix(c, vec3(.012, .007, .007), dsk(d, .70)); c *= 1. - .42 * smoothstep(.40, 1., q.y);
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .8, .10, .2, .1, 0.), N, V, vP, 1.);
  float h1 = dsk(length((q - vec2(-.28, .36)) / vec2(.27, .25)), 1.), h2 = dsk(length((q - vec2(.30, -.36)) / vec2(.13, .12)), 1.); o = mix(o, vec3(1.55), max(h1, h2 * .8));

  float t = -uLid.z * g, cs = cos(t), sn = sin(t); vec2 r = vec2(cs * q.x + sn * q.y, cs * q.y - sn * q.x); float yu = -sin(uLid.x) * sqrt(max(0., 1. - r.x * r.x)), yl = -sin(uLid.y) * sqrt(max(0., 1. - q.x * q.x)), e = max(fwidth(q.y), .008), du = r.y - yu, dl = yl - q.y;
  o *= 1. - .45 * smoothstep(.34, 0., -du); float k = max(smoothstep(-e, e, du), smoothstep(-e, e, dl)); if (k > 0.) { vec3 f = uFur * mix(.62, 1., smoothstep(0., .16, max(du, dl))); f = lit(Look(f, 0., .5, .75, .5, 0.), N, V, vP, 1.); o = mix(o, f, k); } o = mix(o, uFur * uFur * .10, smoothstep(.055 + e, .055 - e, abs(du)) * smoothstep(-e, e, min(1., r.y - yl + .06))); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.);
}`})}var se=Math.sin,vn=Math.cos,ui=Math.PI,zw=ui*2,qi=Math.max,Gw=Math.min,Dd=(n,e,t)=>n+(e-n)*t,Oc=n=>qi(0,Gw(1,n)),Hw=(n,e,t)=>[Dd(n[0],e[0],t),Dd(n[1],e[1],t),Dd(n[2],e[2],t)],eg=(n,e,t=.3,i=3)=>{for(let[s,r]of[["L",0],["R",ui]]){let a=se(e*i+r);n.leg(s,a*t,.22+qi(0,se(e*i+r-1.1))*.55,1+a*.25)}},as={free(n,e,t){let i=se(e)*.42;n.set("chest",0,i,se(e)*.05),n.set("hips",.04,-i*.25,0),n.set("neck",-.55,0,0),n.set("head",-.62+se(e*2)*.03,-i*.85,0);for(let[s,r]of[["L",0],["R",ui]]){let a=e+r,o=se(a),l=qi(0,-o),c=qi(0,o),h=[.2+.42*l+.1*c,vn(a)*1+.06,o],u=Hw([h[0],vn(a+.5*c),se(a+.5*c)],[.42,.8,.42],.78*l);n.arm(s,h,u,1.05+.16*qi(0,vn(a)))}eg(n,e),n.tail(se(e*1.5)*.35,.55)},paddle(n,e,t){n.set("chest",-.28,se(e)*.16,0),n.set("hips",.18,0,0),n.set("neck",-.45,0,0),n.set("head",-.5+se(e*2)*.06,0,se(e)*.08);for(let[i,s]of[["L",0],["R",ui]]){let r=e+s;n.arm(i,[.3,.55+.35*vn(r),.72+.35*se(r)],[.1,.6+.55*vn(r),.72+.5*se(r)])}for(let[i,s]of[["L",0],["R",ui]]){let r=se(e+s);n.leg(i,-.55+r*.55,.85+se(e+s-1)*.5,.3)}n.tail(se(e*2)*.6,.9)},back(n,e,t){let i=se(e)*.3;n.set("chest",0,i,0),n.set("hips",-.06,-i*.2,0),n.set("neck",.1,0,0),n.set("head",.12,-i,0);for(let[s,r]of[["L",0],["R",ui]]){let a=-(e+r),o=se(a),l=qi(0,o);n.arm(s,[.22+.3*qi(0,-o),vn(a),o],[.16,vn(a),o*1.05],1.08)}eg(n,e,-.26),n.tail(se(e)*.2,.1)},breast(n,e,t){let i=e/zw%1,s=Oc(i/.32),r=Oc((i-.32)/.18),a=i>.5?1:0,o=se(Oc(i/.5)*ui);n.set("chest",-.42*o,0,0),n.set("hips",.1*o,0,0),n.set("neck",-.5+.1*a,0,0),n.set("head",-.55+.25*a,0,0);let l=se(s*ui*.5)*(1-r);for(let c of"LR"){n.arm(c,[.12+.95*l,1-.75*l,.12+.35*l+.3*se(r*ui)],[.05+.35*l-.35*se(r*ui),1-.35*l,.1+.75*l],1.06+.14*a);let h=i>.3&&i<.68?se((i-.3)/.38*ui):0,u=Oc((i-.5)/.18);n.legx(c,-.95*h*(1-u*.5),.75*h,1.75*h*(1-u),.9-.9*h)}n.tail(se(e)*.2,.5+.4*o)},fly(n,e,t){let i=se(e),s=se(e),r=qi(0,-s),a=qi(0,s);n.set("chest",-.38*r+.22*a,0,0),n.set("hips",.3*se(e-.8),0,0),n.set("neck",-.4-.25*r,0,0),n.set("head",-.45-.3*r+.35*qi(0,vn(e)),0,0);for(let o of"LR"){let l=[.3+1.05*r+.15*a,vn(e),s*(1-.45*r)];n.arm(o,l,[l[0]*(r>0?1:.35),vn(e+.35*a),se(e+.35*a)*(1-.45*r)],1.1),n.leg(o,.34*se(e*2+.6),.28+.38*qi(0,se(e*2-.4)),1.1)}n.tail(0,.4+.4*se(e))},dive(n,e,t){let i=se(e*1.5);n.set("chest",.1*i,0,0),n.set("hips",.22*se(e*1.5-.9),0,0),n.set("neck",-.5,0,0),n.set("head",-.45,0,0);for(let s of"LR")n.arm(s,[.1,1,-.08],[-.1,1,-.06],1.14),n.leg(s,.38*se(e*1.5-1.6),.2+.35*qi(0,se(e*1.5-2.5)),1.15);n.tail(se(e)*.15,.15)},leap(n,e,t){n.set("chest",-.18,0,0),n.set("hips",.1,0,0),n.set("neck",-.55,0,0),n.set("head",-.55,0,0);for(let i of"LR")n.arm(i,[.45,.95,-.15],[.3,1,-.2],1.05),n.leg(i,.3+(i==="L"?.12:-.12),.55,1.1);n.tail(se(e*3)*.4,.6)},gulp(n,e,t){n.set("chest",-.75,se(e*2)*.14,0),n.set("hips",.35,0,0),n.set("neck",-.35,0,0),n.set("head",-.3+se(e*3)*.12,se(e*1.5)*.35,0);for(let[i,s]of[["L",0],["R",ui]])n.arm(i,[.75,.55+.55*se(e*2.4+s),.35],[.55,.95+.4*se(e*2.4+s),.25]);for(let[i,s]of[["L",0],["R",ui]])n.leg(i,-.25+se(e*2+s)*.4,.7,.4);n.tail(se(e*4)*.4,.2)},sink(n,e,t){n.set("chest",.18,0,se(e)*.08),n.set("hips",.1,0,0),n.set("neck",.15,0,0),n.set("head",.1,se(e*.7)*.25,.12*se(e));for(let[i,s]of[["L",0],["R",1]])n.arm(i,[.8,.75+.12*se(e+s),.1],[.55,.95,.15]),n.leg(i,-.5+.1*se(e+s),.5,.5);n.tail(0,.8)},idle(n,e,t){let i=se(e*.5);n.set("hips",0,0,0),n.set("chest",.02+i*.02,0,0),n.set("neck",0,0,0),n.set("head",-.02-i*.02,se(e*.21)*.1,se(e*.17)*.05);for(let s of"LR")n.arm(s,[.42+i*.02,-1,.08],[.26,-1,.28]),n.leg(s,0,.02,0);n.tail(se(e*1.6)*.45,.7)},talk(n,e,t){as.idle(n,e,t),n.set("head",.03*se(e*1.7),.16*se(e*.6),.07*se(e*.9)),n.arm("L",[.62,-.62,.45],[.35,.35+.28*se(e*1.2),.85]),n.arm("R",[.45,-.95,.15],[.25,-.55+.2*se(e*.8),.65])},wave(n,e,t){as.idle(n,e,t),n.set("head",0,.12,.12),n.set("chest",0,0,-.05),n.arm("L",[.85,.55,.2],[.35+.45*se(e*2.4),1,.15])},cheer(n,e,t){let i=Math.abs(se(e*1.25));n.set("hips",.06*(1-i),0,0),n.set("chest",-.08,se(e*.6)*.1,0),n.set("head",-.14,0,se(e*1.25)*.1);for(let s of"LR")n.arm(s,[.55,.95,.15],[.28+.15*se(e*2.5),1,.1]),n.leg(s,-.55*(1-i)*.7,1.1*(1-i)*.7,-.4*(1-i)*.6);n.tail(se(e*3)*.7,.9),n.lift=i*.26},proud(n,e,t){let i=se(e*.5);n.set("hips",0,0,0),n.set("chest",-.12+i*.02,0,0),n.set("neck",0,0,0),n.set("head",-.12,-.18,.05);for(let s of"LR")n.arm(s,[.95,-.42,-.12],[-.3,-.55,.75]),n.leg(s,0,0,0);n.tail(se(e)*.3,.9)},point(n,e,t){as.idle(n,e,t),n.set("chest",0,.18,0),n.set("head",0,-.05,.05),n.arm("L",[.55,.18+.04*se(e*2),.95],[.35,.22,1])},think(n,e,t){as.idle(n,e,t),n.set("head",-.1,.14,.16),n.arm("L",[.45,-.6,.6],[-.25,.8,.45]),n.arm("R",[.35,-.75,.55],[-.75,-.05,.55])},sad(n,e,t){n.set("hips",.05,0,0),n.set("chest",.22,0,0),n.set("neck",.12,0,0),n.set("head",.26,se(e*.4)*.12,0);for(let i of"LR")n.arm(i,[.22,-1,.16],[.12,-1,.22]),n.leg(i,0,.06,0);n.tail(0,-.5)},crouch(n,e,t){n.set("hips",.75,0,0),n.set("chest",.45,0,0),n.set("neck",-.55,0,0),n.set("head",-.55,0,0);for(let i of"LR")n.arm(i,[.16,-.35,.95],[.1,-.55,.85]),n.leg(i,-1.35,1.25,-.35);n.tail(se(e*2)*.3,1)},sit(n,e,t){let i=se(e*.5);n.set("hips",-.05,0,0),n.set("chest",.06+i*.02,0,0),n.set("head",-.05,se(e*.23)*.2,.05);for(let s of"LR")n.arm(s,[.42,-.9,.25],[.2,-.8,.5]),n.leg(s,-1.5,1.35+.18*se(e+(s==="L"?0:ui)),.1);n.tail(se(e)*.3,.4)},float(n,e,t){n.set("hips",.05,0,0),n.set("chest",-.05+.03*se(e*.5),0,0),n.set("head",-.06,se(e*.3)*.2,0);for(let[i,s]of[["L",0],["R",ui]])n.arm(i,[.9,-.12+.12*se(e+s),.3],[.75,.05+.15*se(e+s-.6),.35]),n.leg(i,-.25+.35*se(e+s),.4+.25*se(e+s-1),.5);n.tail(se(e)*.3,.4)},whistle(n,e,t){as.idle(n,e,t),n.set("chest",-.08,0,0),n.set("head",-.08,0,0),n.arm("L",[.4,-.35,.85],[-.45,.55,.62]),n.arm("R",[.95,.25,.15],[.55,.95,.1])},card(n,e,t){as.idle(n,e,t),n.set("chest",-.05,-.1,0),n.arm("L",[.42,.92,.3],[.1,1,.22]),n.arm("R",[.95,-.42,-.12],[-.3,-.55,.75])},walk(n,e,t){let i=se(e);n.set("hips",.04,i*.1,0),n.set("chest",.03,-i*.16,0),n.set("neck",0,0,0),n.set("head",-.02,i*.06,se(e*2)*.04);for(let[s,r]of[["L",0],["R",ui]]){let a=se(e+r);n.arm(s,[.34,-1,-a*.62],[.2,-.85,-a*.62+.35]),n.leg(s,-a*.62,.25+qi(0,se(e+r+1.9))*.75,-.1)}n.tail(se(e)*.4,.8),n.lift=Math.abs(vn(e))*.045},slip(n,e,t){n.set("hips",-.55,0,0),n.set("chest",-.25,0,se(e*3)*.1),n.set("neck",.1,0,0),n.set("head",.12,0,se(e*3)*.12);for(let[i,s]of[["L",0],["R",ui]])n.arm(i,[.95,.55+.5*se(e*3.2+s),.15],[.75,.9,.1]),n.leg(i,-1.1+se(e*2.6+s)*.45,.35,.2);n.tail(se(e*4)*.4,.2),n.lift=.12},laugh(n,e,t){let i=Math.abs(se(e*2.2));n.set("hips",.1,0,0),n.set("chest",.1+i*.12,0,0),n.set("neck",-.1,0,0),n.set("head",-.2+i*.16,0,.08*se(e));for(let s of"LR")n.arm(s,[.55,-.55,.55],[-.75,-.05,.62]),n.leg(s,0,.06,0);n.tail(se(e*3)*.6,.9),n.lift=i*.03},shock(n,e,t){n.set("hips",0,0,0),n.set("chest",-.16,0,se(e*6)*.02),n.set("neck",0,0,0),n.set("head",-.12,0,se(e*7)*.03);for(let i of"LR")n.arm(i,[.75,-.05,.35],[-.05,1,.25]),n.leg(i,0,0,0);n.tail(0,1.2)},push(n,e,t){as.idle(n,e,t),n.set("chest",.22,0,0),n.set("head",-.22,0,0);for(let i of"LR")n.arm(i,[.22,.05,1],[.05,.02,1],1.1);n.leg("L",-.45,.2,.1),n.leg("R",.35,.15,0)},shiver(n,e,t){let i=se(e*9)*.03;n.set("hips",0,0,0),n.set("chest",.1,i,0),n.set("neck",.06,0,0),n.set("head",.06,-i*2,0);for(let s of"LR")n.arm(s,[.28,-.75,.55],[-.92,.12,.35]),n.leg(s,0,.1,0);n.tail(0,-.3)}};var tg=[500,1500,3e3];async function Xs(n){for(let e=0;;e++)try{return await n()}catch(t){if(e>=tg.length)throw t;await new Promise(i=>setTimeout(i,tg[e]))}}var js=n=>Xs(async()=>{let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);return e.arrayBuffer()}),Ks=n=>Xs(()=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error(n)),i.src=n})),Xr=(n,e,t)=>n[e]||(n[e]=t().catch(i=>{throw delete n[e],i}));var rg=new Dc;rg.setMeshoptDecoder(Jm);var Nn=(n,e,t)=>new I(n,e,t),Vw=new ts,Ww={},Nd=new ri,ig=Nn(),ng=Nn(),sg={L:Nn(1,0,0),R:Nn(-1,0,0)},qw=new Vi,zc=n=>Xs(()=>Vw.loadAsync(n)).then(e=>(e.flipY=!1,e.colorSpace=Gt,e.anisotropy=4,e)),lo={pip:{size:1,iris:"#6d3917",cap:["#0fb5b0","#fff"]},bean:{size:.74,iris:"#5b3a1e",cap:["#ff6fa8","#fff"]},dad:{size:1.42,iris:"#6d3917",cap:["#ffd23e","#2f7de1"]},miso:{size:1,iris:"#2f8f5b",cap:["#ffd23e","#7a4ff0"]},max:{size:1,iris:"#c98a12",cap:["#232838","#9cf03a"]},ollie:{size:1.22,iris:"#3a2415",cap:["#e8402f","#fff"]},flap:{size:1,iris:"#2a1c14"}},Xw={pip:{hs:1.14,lid:"#e08a2c"},bean:{hs:1.34,lift:.034,lid:"#f8d6a0"},dad:{hs:.98,lid:"#d9822b"},miso:{hs:1.14,lid:"#fff4e6",lip:[.935,.046,.022,.0045],color:"#6b3a30"},max:{hs:1.12,lid:"#2b3140",lip:[.93,.056,.03,.005],color:"#2b2530"},ollie:{hs:1,lid:"#9a6236",lip:[.94,.074,.034,.0055]},flap:{hs:1.06,lid:"#ffffff"}};function ag(n,e="assets/cast/"){return Xr(Ww,n,()=>Promise.all([Xs(()=>rg.loadAsync(e+n+".glb")),zc(e+n+".webp"),n==="flap"?null:zc(e+n+"_cap.webp")]).then(([t,i,s])=>({g:t,m:i,c:s})))}var Bc={normal:[-1.02,1.3,0,1,0],happy:[-1.12,.78,0,1.06,0],wow:[-1.25,1.35,0,.84,0],angry:[-.4,1.05,-.52,.95,.92],sad:[-.46,1.25,.5,1.06,1],sleepy:[-.18,1.1,0,1,.45],smug:[-.38,.72,-.12,.96,0],shut:[.42,.34,0,1,0],squeeze:[.18,.02,.1,1,.8]},Fd={red:"#f0322b",blue:"#2a6bf2",yellow:"#ffc400",green:"#3fb52f",pink:"#ff6fae",purple:"#8a4df0",white:"#f4f6fa",black:"#23262e",orange:"#ff8416"},jw={pip:.47,bean:1,dad:1,miso:1,max:.037,ollie:.8},Gc=class{constructor(e,t,i={}){this.name=e;let s=lo[e];this.size=s.size,this.root=new dt,this.tilt=new dt,this.root.add(this.tilt);let r=this.model=kc(t.g.scene);this.tilt.add(r),r.scale.setScalar(this.size),this.B={},this.M={},this.look={value:Nn(0,0,1)},this.lid={value:Nn(-1.02,1.3,0)};let a=Xw[e],o=e==="flap"?null:{hs:a.hs,lift:a.lift,lip:a.lip||[.932,.066,.03,.0055],color:a.color||"#4a2018"};this.flash={value:Nn()};let l=this.flash,c={fur:on({map:t.m,sss:.75,rim:.85,flash:l,face:o}),eye:Qm(s.iris,this.look,this.lid,a.lid),gloss:on({vc:1,gloss:.9,rough:.16,rim:.3,flash:l}),cap:on({map:t.c,gloss:.55,rough:.3,rim:.5,flash:l}),rubber:on({vc:1,gloss:.7,rough:.22,rim:.5,flash:l}),lens:on({vc:1,gloss:1.6,rough:.03,alpha:.42,rim:.2}),lensUp:on({vc:1,gloss:1.8,rough:.05,rim:.5,emit:.1})};this.mats=c,r.traverse(h=>{if(h.isBone)this.B[h.name]=h,h.userData.p=h.position.clone();else if(h.isMesh){let u=h;for(;!u.name||!/^(body|eyes|lids|mouth|smile|gloss|cap|gog(On|Up)L?)$/.test(u.name);)u=u.parent;let d=u.name;this.M[d]=h,h.frustumCulled=!1;let f={body:"fur",eyes:"eye",gloss:"gloss",cap:"cap",gogOn:"rubber",gogUp:"rubber",gogOnL:"lens",gogUpL:"lensUp"}[d];if(!f){h.visible=!1;return}h.material=c[f],d==="body"&&o&&(c.fur.uniforms.uHead.value.copy(h.skeleton.boneInverses[h.skeleton.bones.findIndex(g=>g.name==="head")]),this.lips=c.fur.uniforms.uMouth.value),f!=="lens"&&f!=="eye"&&h.layers.enable(1),f==="lens"&&(h.renderOrder=3)}}),this.pose="idle",this.t=Math.random()*6,this.rate=5,this.mix=1,this.snap={},this.names=["hips","chest","neck","head","armL","foreL","handL","armR","foreR","handR","legL","shinL","footL","legR","shinR","footR","tail","tail2","tail3"].filter(h=>this.B[h]),this.face="normal",this.fx=[...Bc.normal],this.blink=2,this.mouth=0,this.mouthTo=0,this.talk=0,this.lift=0,this.swim=0,this.swimTo=0,this.ear=0,this.earV=0,this.ez=0,this.wantGog("up"),this.lk=Nn(0,0,0),this.lookTo=Nn(0,0,0),this.lookT=0,this.up=Nn(0,1,0),this.stretch=1,this.squash=0,this.py=0,this.flip=0,this.roll=0,this.pitch=0}wantGog(e){for(let[t,i]of[["gogOn","on"],["gogUp","up"]])this.M[t]&&(this.M[t].visible=this.M[t+"L"].visible=e===i)}cap(e){let t=this.mats.cap.uniforms.uTone.value;if(!e)return t.w=0,this;let i=new ke(Fd[e]||e);return t.set(i.r,i.g,i.b,jw[this.name]||1),this}set(e,t,i,s){let r=this.B[e];r&&r.quaternion.setFromEuler(qw.set(t,i,s))}arm(e,t,i,s=1){let r=e==="L"?1:-1,a=this.B["arm"+e],o=this.B["fore"+e],l=this.B["hand"+e];ig.set(t[0]*r,t[1],t[2]).normalize(),a.quaternion.setFromUnitVectors(sg[e],ig),ng.set(i[0]*r,i[1],i[2]).normalize().applyQuaternion(Nd.copy(a.quaternion).invert()),o.quaternion.setFromUnitVectors(sg[e],ng),o.position.copy(o.userData.p).multiplyScalar(s),l.position.copy(l.userData.p).multiplyScalar(s),l.quaternion.identity()}leg(e,t,i,s){this.set("leg"+e,t,0,0),this.set("shin"+e,i,0,0),this.set("foot"+e,s,0,0)}legx(e,t,i,s,r){this.set("leg"+e,t,0,i*(e==="L"?1:-1)),this.set("shin"+e,s,0,0),this.set("foot"+e,r,0,0)}tail(e,t){this.set("tail",-t*.5+.2,e,0),this.set("tail2",-t*.3,e*.8,0),this.set("tail3",-t*.2,e*.8,0)}play(e,t,i=.22){if(e===this.pose)return t&&(this.rate=t),this;for(let s of this.names)(this.snap[s]||(this.snap[s]=new ri)).copy(this.B[s].quaternion);return this.lift0=this.lift,this.mix=0,this.mixT=i,this.pose=e,t&&(this.rate=t),this}mood(e){return this.face=Bc[e]?e:"normal",this}say(e){return this.talk=e,this}update(e){if(this.t+=e*this.rate,this.lift=0,as[this.pose](this,this.t,this),this.mix<1){this.mix=Math.min(1,this.mix+e/this.mixT);let m=this.mix*this.mix*(3-2*this.mix);for(let p of this.names){let x=this.B[p];this.snap[p]&&(Nd.copy(x.quaternion),x.quaternion.copy(this.snap[p]).slerp(Nd,m))}this.lift=(this.lift0||0)*(1-m)+this.lift*m}this.swim+=(this.swimTo-this.swim)*Math.min(1,e*7);let t=this.swim,i=.5*this.size;this.tilt.position.y=i*(1-t)+this.lift,this.tilt.rotation.set(-Math.PI/2*t+this.pitch,Math.PI*(1-this.flip),this.roll,"XYZ"),this.flip&&this.tilt.rotation.set(-Math.PI/2*t+this.pitch,0,this.roll,"XYZ"),this.model.position.y=-.5*this.size,this.squash+=(0-this.squash)*Math.min(1,e*8);let s=this.squash;this.model.scale.set(this.size*(1+s*.5),this.size*(1-s),this.size*(1+s*.5));let r=this.root.position.y+this.lift+(this.B.head.rotation.x||0)*.3,a=(r-this.py)/Math.max(e,.008);this.py=r,this.earV+=(-a*1.6-this.ear*90-this.earV*9)*Math.min(e,.033),this.ear+=this.earV*Math.min(e,.033),this.ear=Math.max(-.9,Math.min(.9,this.ear));let o=this.ear,l=this.swim*(.22+.16*Math.sin(this.t*2));this.B.earL&&(this.set("earL",-l*.5,0,o*.8+l),this.set("earR",-l*.5,0,-o*.8-l),this.set("earL2",-l*.4,0,o*1+l*.8),this.set("earR2",-l*.4,0,-o*1-l*.8)),this.blink-=e,this.blink<0&&(this.blink=1.6+Math.random()*3.2);let c=Bc[this.face],h=this.blink<.13?1:0;for(let m=0;m<5;m++)this.fx[m]+=((h&&m<2?Bc.shut[m]:c[m])-this.fx[m])*Math.min(1,e*(h?45:16));let[u,d,f,g,v]=this.fx;return this.lid.value.set(u,d,f),this.lookT-=e,this.lookT<0&&(this.lookT=.7+Math.random()*2,this.lk.set((Math.random()-.5)*.22,(Math.random()-.5)*.14,0)),this.look.value.x+=(this.lk.x+this.lookTo.x-this.look.value.x)*Math.min(1,e*14),this.look.value.y+=(this.lk.y+this.lookTo.y-this.look.value.y)*Math.min(1,e*14),this.look.value.z=g,this.talk>0?(this.talk-=e,this.mouthTo=this.talk>.05?.25+.65*Math.abs(Math.sin(this.t*1.7)*Math.sin(this.t*2.9+1)):0):this.mouthTo={happy:.9,wow:.8,squeeze:.1}[this.face]??0,this.oh=(this.oh||0)+((this.face==="wow"?1:0)-(this.oh||0))*Math.min(1,e*18),this.mouth+=(this.mouthTo-this.mouth)*Math.min(1,e*20),this.lips?.set(this.mouth,v,this.oh),this.flash.value.multiplyScalar(Math.exp(-e*7)),this}};var di=1.5,Hc=2.65,Ud=2;function Kw(n={}){return new st({side:jt,uniforms:{...It(...Ft),uA:{value:new I(...n.a||[.5,.86,.88])},uB:{value:new I(...n.b||[.3,.74,.8])},uLine:{value:new I(...n.line||[.04,.22,.52])},uLane:{value:di},uHalfW:{value:n.half||Hc}},vertexShader:`${Ht} varying vec3 vP, vN, vMv; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,fragmentShader:`${Nt} varying vec3 vP, vN, vMv; uniform vec3 uA, uB, uLine; uniform float uLane, uHalfW;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){ vec3 n = normalize(vN), a = abs(n); vec2 q = a.y > .5 ? vP.xz : a.x > .5 ? vP.zy : vP.xy; float sz = .26; vec2 t = q / sz, id = floor(t), f = fract(t); vec2 fw = fwidth(t); float far = clamp(max(fw.x, fw.y) * 1.6, 0., 1.);
        vec2 e = smoothstep(vec2(.0), vec2(.055) + fw, f) * smoothstep(vec2(.0), vec2(.055) + fw, 1. - f); float g = mix(e.x * e.y, .86, far); float r = h2(id); vec3 c = mix(uA, uB, mix(r * r, .3, far)); c = mix(c, uA * 1.18, step(.93, r) * (1. - far));
        if (a.y > .5) { float x = abs(mod(vP.x + uLane * .5, uLane) - uLane * .5); float ln = smoothstep(.17, .15, x) * step(abs(vP.x), uLane * 1.4); float seg = smoothstep(.02, .06, abs(fract(vP.z / 15.) - .5)); c = mix(c, uLine * (.8 + .5 * r), ln * .92); } else { float band = smoothstep(-.42, -.40, vP.y); c = mix(c, mix(vec3(.05, .42, .62), vec3(.95, .98, 1.), step(.5, fract((id.x + id.y) * .5))), band); }
        c = mix(c * vec3(.62, .84, .88), c, g); vec3 V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .25, .2, 0., 0., 0.), n, V, vP, 1.); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.); }`})}function og(n=200,e=Hc){let t=new dt,i=Kw({half:e}),s=100,r=new Ke(new xi(e*2,n,1,s).rotateX(-Math.PI/2),i);r.position.set(0,-Ud,-n/2+20),t.add(r);for(let a of[1,-1]){let o=new Ke(new xi(n,Ud+.22,s,1).rotateY(-a*Math.PI/2),i);o.position.set(e*a,-Ud/2+.11,-n/2+20),t.add(o)}return t.traverse(a=>a.frustumCulled=!1),t}function lg(){let n=new yt;n.setAttribute("position",new ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e={...It(...Ft),uInv:{value:new Ne},uCl:{value:null},uClOn:{value:0},uTurn:{value:0}},t=new st({uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:`${Nt} varying vec2 q; uniform mat4 uInv; uniform sampler2D uCl; uniform float uClOn, uTurn; void main(){ vec4 a = uInv * vec4(q, 1., 1.), b = uInv * vec4(q, -1., 1.); vec3 d = normalize(a.xyz / a.w - b.xyz / b.w); vec3 c = skyCol(d, .0); float s = max(dot(d, uSun), 0.); c += uSunCol * .10 * pow(s, 6.); float y = d.y + .07, hz = exp(-abs(y) * 9.); c = mix(c, uFogCol, hz * .45);
      if (uClOn > .5) { vec2 p = vec2(atan(d.x, -d.z) / 6.28318 * 2. + .5 + uTurn + uTime * .0006, clamp((y + .10) / .66, .002, 1.)); float w = smoothstep(.004, .05, -y); p += vec2(sin(y * 760. + uTime * 1.7) * .0011, sin(y * 330. - uTime * 1.1 + p.x * 160.) * .0016) * w;
        vec4 k = textureGrad(uCl, p, vec2(dFdx(q.x) * .12, 0.), vec2(0., dFdy(q.y) * .8)); vec3 cc = pow(k.rgb, vec3(2.2)) * 1.6; c = mix(c, mix(cc, uFogCol, .04 + .26 * hz), k.a); c = mix(c, vec3(.13, .58, .72), smoothstep(.07, .24, -y) * .8); }
      gl_FragColor = vec4(mix(c, uDeep, uUnder), 1.); }`});t.toneMapped=!1;let i=new Ke(n,t);return i.frustumCulled=!1,i.renderOrder=-1e3,i.onBeforeRender=(s,r,a)=>{e.uInv.value.copy(a.projectionMatrix).multiply(a.matrixWorldInverse).invert()},i}var Vc={uDetail:{value:null},uCheer:{value:.35},uNight:{value:0}};async function Yw(n){return new Response(new Blob([await js(n)]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function Od(n){let e=new Uint8Array(n),t=new Uint32Array(n.slice(0,4))[0],i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t,r=i.n,a=(x,w,M)=>{let A=x*w*M,S=e.subarray(s,s+A),b=new Uint8Array(A),T=w*M;s+=A;for(let P=0;P<T;P++)for(let R=0,F=P*x;R<x;R++)b[R*T+P]=S[F+R];return b.buffer},o=(x,w)=>{for(let M=w;M<x.length;M++)x[M]+=x[M-w];return x},l=o(new Int16Array(a(r,3,2)),3),c=o(new Int8Array(a(r,3,1)),3),h=o(new Uint8Array(a(r,4,1)),4),u=o(new Uint8Array(a(r,4,1)),4),d=i.big?new Uint32Array(a(i.i,1,4)):new Uint16Array(a(i.i,1,2)),f=i.big?new Uint32Array(i.i):new Uint16Array(i.i),g=0;for(let x=0;x<i.i;x++){let w=d[x];g+=w&1?-(w+1>>>1):w>>>1,f[x]=g}let v=new yt,m=new Int16Array(r*4),p=new Int8Array(r*4);for(let x=0;x<r;x++)m[x*4]=l[x*3],m[x*4+1]=l[x*3+1],m[x*4+2]=l[x*3+2],p[x*4]=c[x*3],p[x*4+1]=c[x*3+1],p[x*4+2]=c[x*3+2];return v.setAttribute("position",new ht(m,4)),v.setAttribute("normal",new ht(p,4,!0)),v.setAttribute("aA",new ht(h,4,!0)),v.setAttribute("aB",new ht(u,4,!0)),v.setIndex(new ht(f,1)),v.userData={...i,tris:i.i/3},v}var $w=`
${Ht} attribute vec4 aA, aB; uniform vec3 uLo; uniform float uSc, uTime, uCheer; varying vec3 vP, vN, vMv, vC; varying vec3 vL; varying float vLay;
void main(){ vec3 p = (position.xyz + 32767.) * uSc + uLo; vec3 w = (modelMatrix * vec4(p, 1.)).xyz; float lay = floor(aB.y * 15.9375 + .5), sw = aB.z;
  if (lay > 9.5 && lay < 10.5) { float t = uTime * (5.2 + 2.2 * fract(sw * 7.7)) + sw * 40.; w.y += abs(sin(t)) * .20 * uCheer; w.x += sin(t * .5) * .04 * uCheer; }
  else if (sw > .004) { float t = uTime * 1.5 + w.z * .35 + w.x * .22; w += sw * vec3(.09 * sin(t) + .03 * sin(t * 2.7), .05 * sin(t * 1.3 + 1.), .08 * cos(t * .9)); }
  vP = w; vN = normalize(mat3(modelMatrix) * normal.xyz); vC = pow(aA.rgb, vec3(2.2)); vL = vec3(aA.a * aA.a * 1.6, aB.x * aB.x * 1.6, aB.w); vLay = lay; vec4 mv = viewMatrix * vec4(w, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,Jw=`
precision highp sampler2DArray; ${Nt} uniform sampler2DArray uDetail; uniform float uNight; varying vec3 vP, vN, vMv, vC, vL; varying float vLay;
void main(){ float lay = floor(vLay + .5); vec3 N = normalize(vN), V = normalize(cameraPosition - vP), an = abs(N), alb = vC; float gloss = vL.z; bool sea = lay > 8.5 && lay < 9.5;
  if (lay > .5 && lay < 9.5) { vec2 q = an.y > .62 ? vP.xz : an.x > an.z ? vP.zy : vP.xy; float s = lay < 1.5 ? 1. : lay < 2.5 ? .62 : lay < 3.5 ? .42 : lay < 4.5 ? .62 : lay < 5.5 ? 1.6 : lay < 6.5 ? 1.1 : lay < 7.5 ? 1.2 : lay < 8.5 ? .55 : .075; if (sea) { float a = texture(uDetail, vec3(q * s + uTime * vec2(.006, .010), lay)).r, b = texture(uDetail, vec3(q.yx * s * 1.7 - uTime * vec2(.011, .004), lay)).r; alb *= .55 + a * b * .75; } else alb *= texture(uDetail, vec3(q * s, lay)).r * 1.25; }
  float sh = mix(1., shadow(vP + N * .02), .62); vec3 L = uSunCol * vL.x * sh + uAmbUp * vL.y, c = alb * L; float nv = max(dot(N, V), 0.);
  if (gloss > .01) { vec3 R = reflect(-V, N); float F = (lay < .5 && gloss > .9 ? .22 : .04) + .75 * pow(1. - nv, 5.); c += skyCol(R, sea ? .05 : .12) * F * gloss * clamp(vL.y * 1.3, 0., 1.); vec3 H = normalize(V + uSun); c += uSunCol * pow(max(dot(N, H), 0.), 70.) * gloss * .8 * clamp(vL.x, 0., 1.); }
  if (lay > 10.5) c = mix(c, alb * 2.4, uNight);
  float wet = smoothstep(.12, -.02, vP.y) * step(abs(vP.x), 3.); c *= 1. - .25 * wet;
  gl_FragColor = vec4(fog(c, -vMv.z, V), 1.); }`;function Zw(n){let e=n.userData;return new st({vertexShader:$w,fragmentShader:Jw,uniforms:{...It(...Ft),...Vc,uLo:{value:new I(...e.lo)},uSc:{value:e.sc}}})}var Qw={};function cg(n,e="assets/world/"){return Xr(Qw,n,()=>Yw(e+n+".bin").then(t=>{let i=Od(t);return i.userData.mat=Zw(i),i}))}function hg(n){let e=new Ke(n,n.userData.mat);return e.frustumCulled=!1,e}function ug(n){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=new Uint8Array(256*256*10);for(let a=0;a<10;a++){let o=i.getImageData(a%5*256,(a/5|0)*256,256,256).data;for(let l=0;l<256*256;l++)s[a*256*256+l]=o[l*4]}let r=new jn(s,256,256,10);return r.format=Or,r.wrapS=r.wrapT=Pi,r.minFilter=ai,r.magFilter=mt,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var Bd=40,Wc=class{constructor(e){this.e=e,this.g=new dt,e.scene.add(this.sky=lg(),this.g,this.pool=og(200)),this.plan=[["yard","garden"]],this.live=new Map,this.free={},this.geo={},this.cross=[],this.ahead=3,this.turn=0,this.want=0,this.seed=0}async load(e,t=[]){await Promise.all([...new Set(e.flat().flatMap(i=>[i+"_r",i+"_l"])),...new Set(t.map(i=>"x_"+i))].map(async i=>{this.geo[i]=await cg(i)}))}set(e,t=[]){this.clear(),this.plan=e,this.cross=t.map(([i,s])=>({d:i,n:s,m:null}))}clear(){for(let e of this.live.values())this.g.remove(...e);this.live.clear();for(let e of this.cross)e.m&&this.g.remove(e.m);this.cross=[]}get(e){return(this.free[e]||(this.free[e]=[])).pop()||Object.assign(hg(this.geo[e]),{key:e})}update(e,t,i){let s=Math.floor((-e-8)/Bd);for(let a=s;a<=s+this.ahead;a++)if(!this.live.has(a)){let o=this.plan[(a%this.plan.length+this.plan.length)%this.plan.length],l=this.get(o[0]+"_l"),c=this.get(o[1]+"_r");l.position.z=-a*Bd+14,c.position.z=-a*Bd,this.g.add(l,c),this.live.set(a,[l,c])}for(let[a,o]of this.live)if(a<s||a>s+this.ahead){for(let l of o)this.g.remove(l),this.free[l.key].push(l);this.live.delete(a)}for(let a of this.cross){let o=-e>a.d-105&&-e<a.d+14;o&&!a.m?(a.m=this.get("x_"+a.n),a.m.position.z=-a.d,this.g.add(a.m)):!o&&a.m&&(this.g.remove(a.m),this.free[a.m.key].push(a.m),a.m=null)}this.pool.position.z=Math.round(e);let r=Math.sin(-e*.013+this.seed)*62e-5*this.want;bt.uBend.value.x+=(r-bt.uBend.value.x)*Math.min(1,i*.8),this.turn+=bt.uBend.value.x*t*i*.36,this.sky.material.uniforms.uTurn.value=this.turn}};var e1=`
${Ht} attribute vec4 aA, aB; uniform vec3 uLo; uniform float uSc, uFront; varying vec3 vP, vN, vMv, vC; varying vec2 vK;
void main(){ mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = M * instanceMatrix;
  #endif
  vec4 w = M * vec4((position.xyz + 32767.) * uSc + uLo, 1.); vP = w.xyz; vN = normalize(mat3(M) * normal.xyz); vC = pow(aA.rgb, vec3(2.2)); vK = vec2(aB.w, min(1., aB.x * aB.x * 1.6));
  #ifdef USE_INSTANCING_COLOR
  vC *= instanceColor;
  #endif
  vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv);
  #ifdef FRONT
  gl_Position.z = (uFront + (gl_Position.z / gl_Position.w - .9826) * 2.) * gl_Position.w;
  #endif
}`,t1=`
${Nt} uniform vec3 uTint, uGlow; uniform float uAlpha; varying vec3 vP, vN, vMv, vC; varying vec2 vK;
  #ifdef BUBBLE
  uniform sampler2D uDepth; uniform vec2 uRes, uNF;
  #endif
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vP); if (!gl_FrontFacing) N = -N;
  #ifdef BUBBLE
  float dz = texture2D(uDepth, gl_FragCoord.xy / uRes).r * 2. - 1.; if (2. * uNF.x * uNF.y / (uNF.y + uNF.x - dz * (uNF.y - uNF.x)) < -vMv.z - .02) discard;
  float nv = max(dot(N, V), 0.), f = pow(1. - nv, 2.2); vec3 ir = .5 + .5 * cos(6.28 * (vec3(0., .33, .67) + nv * 1.3 + vP.y * .6 + uTime * .1)); vec3 c = mix(uTint, ir, .45) * (.35 + .9 * f) + skyCol(reflect(-V, N), .02) * (.10 + .5 * f); float a = clamp(.10 + .80 * f, 0., 1.) * uAlpha; vec3 H = normalize(V + uSun); float s = pow(max(dot(N, H), 0.), 120.); c += s * 2.; a = max(a, min(1., s)); gl_FragColor = vec4(fog(c, -vMv.z, V), a);
  #else
  vec3 alb = vC * uTint; float g = vK.x, metal = step(.75, g); vec3 c = lit(Look(alb, g * (1. - metal), mix(.45, .12, g), .35, .55, 0.), N, V, vP, vK.y);
  if (metal > .5) { vec3 R = reflect(-V, N); float e = dot(skyCol(R, .12), vec3(.30, .45, .25)); c = alb * (vec3(1.12, .98, .78) * (e * .72 + .20 + .55 * max(dot(N, uSun), 0.)) * (.55 + .45 * vK.y)) + vec3(1., .86, .5) * pow(max(dot(N, normalize(V + uSun)), 0.), 40.) * .9; }
  c += uGlow; gl_FragColor = vec4(fog(c, -vMv.z, V), uAlpha);
  #endif
}`,Ys={},fg=()=>Promise.all(["things","more"].map(n=>i1(`assets/world/${n}.bin`)));async function i1(n){let e=await js(n),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;return await Promise.all(i.map(([r,a])=>{let o=e.slice(s,s+a);return s+=a,new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer().then(l=>{Ys[r]=Od(l)})})),Ys}function pg(n,e={}){let t=Ys[n].userData;return new st({vertexShader:e1,fragmentShader:t1,side:e.two?jt:Ni,transparent:!!e.bubble||e.alpha!=null,depthWrite:!e.bubble,defines:{...e.bubble?{BUBBLE:1}:{},...e.front?{FRONT:1}:{}},uniforms:{...It(...Ft),...e.bubble?It("uDepth","uRes","uNF"):{},uLo:{value:new I(...t.lo)},uSc:{value:t.sc},uTint:{value:new I(...e.tint||[1,1,1])},uGlow:{value:new I},uAlpha:{value:e.alpha??1}}})}function Mt(n,e={}){let t=new Ke(Ys[n],pg(n,e));return t.frustumCulled=!1,!e.bubble&&!e.flat&&t.layers.enable(1),t.glow=t.material.uniforms.uGlow.value,t}var n1=new ri,s1=new Vi,r1=new I,a1=new I,dg=new Ne,jr=class{constructor(e,t,i={}){this.m=new Yn(Ys[e],pg(e,i),t),this.m.frustumCulled=!1,this.m.instanceMatrix.setUsage(Qa),this.cap=t,!i.flat&&!i.bubble&&this.m.layers.enable(1),this.n=0}begin(){this.n=0}put(e,t,i,s=0,r=0,a=0,o=1){this.n>=this.cap||(dg.compose(r1.set(e,t,i),n1.setFromEuler(s1.set(s,r,a)),a1.setScalar(o)),this.m.setMatrixAt(this.n++,dg))}end(){this.m.count=this.n,this.m.visible=this.n>0,this.m.instanceMatrix.needsUpdate=!0}};var zd="#17325c";var Fn=640,Kr=474,o1={},Gd=n=>Xr(o1,n,()=>Ks(`assets/pic/${n}.webp`)).catch(()=>null),Hd={},Vd=async n=>{Hd[n]=await Gd(n)};function qc(n,e,t,i,s,r=30,a="Baloo",o=.98){let l=e.split(" ");for(let c=s;c>=r;c-=2){n.font=`800 ${c}px ${a}`;let h=[],u="";for(let d of l){let f=u?u+" "+d:d;n.measureText(f).width>t&&u?(h.push(u),u=d):u=f}if(h.push(u),h.length*c*o<=i&&h.every(d=>n.measureText(d).width<=t))return{s:c,L:h,lh:c*o}}return{s:r,L:[e],lh:r}}function mg(n,e,t,i){n.clearRect(0,0,Fn,Kr);let s=62;n.beginPath(),n.roundRect(26,26,Fn-52,Kr-52,s);let r=n.createLinearGradient(0,0,0,Kr),a={n:["#ffffff","#eef7ff"],good:["#e9ffd9","#b9f28c"],bad:["#ffe3df","#ffc1b8"]}[t]||["#fff","#eef7ff"];r.addColorStop(0,a[0]),r.addColorStop(1,a[1]),n.fillStyle=r,n.fill(),n.save(),n.clip(),n.fillStyle="rgba(255,255,255,.75)",n.beginPath(),n.ellipse(Fn*.5,18,Fn*.52,62,0,0,7),n.fill(),n.restore();let o=e.p&&Hd[e.p];n.fillStyle=t==="bad"?"#a33":zd,n.textAlign="center",n.textBaseline="alphabetic";let l=e.t||"";if(o){let c=l?236:372;if(n.drawImage(o,Fn/2-c/2,l?44:52,c,c),l){let h=qc(n,l,Fn-110,130,104);h.L.forEach((u,d)=>n.fillText(u,Fn/2,366-(h.L.length-1)*h.lh/2+d*h.lh+h.s*.22))}}else{let c=qc(n,l,Fn-104,Kr-96,150),h=Kr/2-(c.L.length-1)*c.lh/2+c.s*.31;c.L.forEach((u,d)=>n.fillText(u,Fn/2,h+d*c.lh))}}var l1=`${Ht} uniform float uFront; varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); gl_Position.z = (uFront + (gl_Position.z / gl_Position.w - .9826) * 2.) * gl_Position.w; }`,c1=`${Nt} uniform sampler2D t; uniform float uDim, uA; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; vec3 k = pow(c.rgb / max(c.a, .01), vec3(2.2)) * .93; gl_FragColor = vec4(mix(k, k * vec3(.72, .84, .95), uDim), c.a * uA); }`,Xi=new I,gg=new I,bg=new I,xg=new I,Xc=class{constructor(e,t){this.e=e,this.b=t,this.on=!1,this.t=0,this.top=140,this.u=[0,1,2].map(i=>{let s=new dt,r=new dt,a=Mt("gull",{front:1,flat:1}),o=Mt("wing",{two:!0,front:1,flat:1}),l=Mt("wing",{two:!0,front:1,flat:1}),c=Mt("card"+i,{front:1,flat:1}),h=document.createElement("canvas");h.width=Fn,h.height=Kr;let u=new $n(h);u.anisotropy=4,u.colorSpace=Gt,u.premultiplyAlpha=!1;let d=new Ke(new xi(1,.74),new st({vertexShader:l1,fragmentShader:c1,transparent:!0,depthWrite:!1,uniforms:{...It(...Ft),t:{value:u},uDim:{value:0},uA:{value:1}}}));d.position.z=.037,d.frustumCulled=!1,l.scale.x=-1,r.add(a,o,l);let f=new dt;f.add(c,d);let g=new Ia(.006,.006,1,5),v=on({color:"#5b6b86",front:1}),m=[1,-1].map(p=>{let x=new Ke(g,v);return x.frustumCulled=!1,x.position.set(.24*p,.47,0),x.scale.y=.3,x.rotation.z=.95*p,x});return f.add(...m),r.position.y=.7,r.scale.setScalar(.42),s.add(f,r),s.visible=!1,e.scene.add(s),{i,root:s,gull:r,wl:o,wr:l,frame:c,face:d,card:f,cv:h,c:h.getContext("2d"),tx:u,p:new I,vy:0,st:"off",t:0,sel:0,o:null}})}show(e){for(let[t,i]of e.entries())i.p&&!Hd[i.p]&&Vd(i.p).then(()=>{this.u[t].o===i&&this.redraw(t,"n")});this.on=!0,this.t=0;for(let[t,i]of this.u.entries()){if(i.o=e[t],!i.o){i.root.visible=!1,i.st="off";continue}mg(i.c,i.o,"n",t),i.tx.needsUpdate=!0,i.st="in",i.t=-t*.1,i.root.visible=!0,i.fresh=!0,i.vy=0,i.sel=0,i.card.rotation.set(0,0,0),i.face.material.uniforms.uA.value=1}}redraw(e,t){let i=this.u[e];mg(i.c,i.o,t,e),i.tx.needsUpdate=!0}burst(e){let t=this.u[e];t.st="pop",t.t=0,this.redraw(e,"good"),Xi.copy(t.p),this.b.stars(Xi.x,Xi.y,Xi.z+.3,22),this.b.confetti(Xi.x,Xi.y,Xi.z+.2,40,.9)}drop(e){let t=this.u[e];t.st="drop",t.t=0,t.vy=1.5,this.redraw(e,"bad")}leave(e,t=0){let i=this.u[e];(i.st==="in"||i.st==="hold")&&(i.st="out",i.t=-t)}hold(e){this.redraw(e,"good")}update(e,t,i,s){this.t+=e;let r=!1,a=13,o=Math.tan(i.fov*Math.PI/360)*a,l=o*i.aspect,c=this.e.h,h=this.e.w,u=2*o/c,d=h<c,f=Math.min(h*.302,c*(d?.26:.385)),g=f*u,v=Math.max(this.top+f*(d?.92+Math.min(.26,Math.max(0,c/h-1.88)*.78):.8),d?c*.235:0),m=1-2*v/c,p=Math.min(h*.322,c*(d?.275:.46))*u;i.getWorldDirection(xg),gg.setFromMatrixColumn(i.matrixWorld,0),bg.setFromMatrixColumn(i.matrixWorld,1);for(let[x,w]of this.u.entries()){if(w.st==="off")continue;r=!0,w.t+=e;let M=t===x&&w.st==="in";w.sel+=((M?1:0)-w.sel)*Math.min(1,e*12);let A=m,S=Math.min(1,Math.max(0,w.t/.75)),b=1-Math.pow(1-S,3),T=(x-1)*(p-w.sel*g*.035),P=A*o+Math.sin(this.t*2.1+x*1.7)*.045*g+w.sel*.05*g,R=-w.sel*.5;if(w.st==="in"&&(P+=(1-b)*o*1.1,T+=(1-b)*(x-1||.3)*5),w.st==="out"){let U=Math.max(0,w.t);if(P+=U*U*9,T+=(x-1||.4)*U*U*5,U>1.1){w.st="off",w.root.visible=!1;continue}}if(Xi.copy(i.position).addScaledVector(xg,a+R).addScaledVector(gg,T).addScaledVector(bg,P),w.st==="drop"){if(w.vy-=11*e,w.p.y+=w.vy*e,w.p.z=Xi.z,w.card.rotation.z+=e*2.6,w.p.y<.1){this.b.splash(w.p.x,w.p.z,22,1.2,0,-s*.6),w.st="off",w.root.visible=!1;continue}}else w.fresh?(w.p.copy(Xi),w.fresh=!1):(w.p.x+=(Xi.x-w.p.x)*Math.min(1,e*9),w.p.y+=(Xi.y-w.p.y)*Math.min(1,e*11),w.p.z=Xi.z);let F=g*(1+w.sel*.07);if(w.st==="pop"){let U=w.t/.55;F*=1+.35*Math.sin(Math.min(1,U)*2.2),w.face.material.uniforms.uA.value=1,U>1&&(w.st="out",w.t=0)}w.root.position.copy(w.p),w.root.quaternion.copy(i.quaternion),w.root.scale.setScalar(F),w.face.material.uniforms.uDim.value+=((t>=0&&t!==x&&w.st==="in"?.55:0)-w.face.material.uniforms.uDim.value)*Math.min(1,e*10);let O=w.sel*(.1+.05*Math.sin(this.t*9));w.frame.glow.set(O,O,O*.8);let D=Math.sin(this.t*11+x*2)*.62+.12;w.wl.rotation.z=D,w.wr.rotation.z=-D,w.gull.position.y=.7+Math.sin(this.t*11+x*2-1)*-.02,w.gull.visible=w.st!=="drop",w.gull.rotation.set(.1,Math.sin(this.t*.8+x)*.22+(x-1)*-.25,Math.sin(this.t*2+x)*.06),w.card.rotation.x=Math.sin(this.t*2.1+x)*.05}this.on=r}};var vg={shell:{n:80,get:1,r:.55,w:.62,spin:2.6,y:.34,s:1.15},pearl:{n:8,get:1,r:.6,w:.7,spin:2,y:.45,s:1.2},rope:{n:30,r:.22,w:.52,top:.3,low:-.3,y:.02,s:1},log:{n:10,r:.3,w:.74,top:.38,low:-.38,y:.02,s:1},duck:{n:10,r:.55,w:.62,top:1,low:-.5,y:-.06,s:1,bob:1},crab:{n:8,r:.4,w:.5,top:.5,low:-.4,y:.16,s:1.25,bob:1},ball:{n:10,r:.42,w:.45,top:.6,low:-.4,y:.36,s:1.1,bob:1},float:{n:12,r:.45,w:.55,top:.35,low:-.35,y:.03,s:1,bob:1},flamingo:{n:6,r:.6,w:.65,top:1.1,low:-.45,y:-.03,s:1.05,bob:1},banana:{n:6,r:.4,w:.5,top:.4,low:-.4,y:.14,s:1.5,bob:1},hurdle:{n:6,r:.28,w:9,top:1.9,low:-.42,y:0,s:1},ramp:{n:5,r:.75,w:.72,use:1,y:-.05,s:1},arrow:{n:8,r:.6,w:.7,use:1,y:.05,s:1.15}},jc=class{constructor(e,t){this.w=t,this.L=[],this.m={};for(let[i,s]of Object.entries(vg))Ys[i]&&(this.m[i]=new jr(i,s.n),e.scene.add(this.m[i].m));this.t=0}add(e,t,i,s={}){let r=vg[e],a={k:e,x:s.x??(t-1)*di,y:(s.y??0)+r.y,z:i,K:r,t:Math.random()*6,pop:0,...s.extra};return this.L.push(a),a}clear(){this.L.length=0}clearFrom(e){this.L=this.L.filter(t=>t.z>e)}rope(e,t){for(let i of e)for(let s of[-.5,.5])this.add("rope",i,t,{x:(i-1)*di+s*.75+(s>0,0)})}update(e,t,i,s){this.t+=e;for(let a of Object.values(this.m))a.begin();let r=t.boost>.3||t.magnet;for(let a of this.L){let o=a.K;a.t+=e,a.pop=Math.min(1,a.pop+e*2.4);let l=a.z-t.z,c=a.x-t.x;if(a.fly?(a.fly+=e,a.x+=(t.x-a.x)*Math.min(1,e*14),a.y+=(t.y+1.1-a.y)*Math.min(1,e*10),a.z+=(t.z-.4-a.z)*Math.min(1,e*16),a.fly>1.22&&(a.gone=1)):o.get?(r&&l>-7&&l<1&&Math.abs(c)<3.4&&(a.x-=c*Math.min(1,e*7),a.y+=(t.y+.25-a.y)*Math.min(1,e*7)),Math.abs(l)<o.r&&Math.abs(c)<o.w&&Math.abs(a.y-t.y-.15)<.75&&(a.fly=1,s.get(a))):!a.hit&&Math.abs(l)<o.r+.35&&Math.abs(c)<o.w+.22?o.use?t.y>-.3&&t.y<.5&&(a.hit=1,s.use(a)):t.y<o.top&&t.y>o.low?(a.hit=1,a.kx=(Math.random()-.5)*5,a.ky=4+Math.random()*2,s.hit(a)):a.near=1:a.near&&l>.8&&!a.told&&(a.told=1,s.clear?.(a)),a.hit&&!o.use&&a.k!=="hurdle"&&(a.x+=a.kx*e,a.ky-=12*e,a.y+=a.ky*e,a.z-=7*e,a.rz=(a.rz||0)+e*7,a.y<-1.4&&(a.gone=1)),a.z>i.position.z+1||a.gone){a.gone=1;continue}let h=o.bob?this.w.height(a.x,a.z)+Math.sin(a.t*1.8)*.03:o.get?Math.sin(a.t*2.4)*.05:this.w.height(a.x,a.z)*.8,u=a.pop,d=o.s*(u<1?1+2.2*(u-1)**3+1.2*(u-1)**2:1)*(a.fly?Math.max(.1,1-(a.fly-1)*4):1);this.m[a.k].put(a.x,a.y+h,a.z,a.rx||0,o.spin?a.t*o.spin:(a.ry||0)+(o.bob?Math.sin(a.t*.9)*.25:0),(a.rz||0)+(o.bob?Math.sin(a.t*1.4)*.07:0),d*(a.sc||1))}this.L.length&&this.L.some(a=>a.gone)&&(this.L=this.L.filter(a=>!a.gone));for(let a of Object.values(this.m))a.end()}};var co=new I,h1=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),u1={ring:["float",-.02,-.4,0,"float"],ring2:["float2",-.02,-.4,0,"float"],duck:["duck",-.1,.3,.06,"sit"],flamingo:["flamingo",-.05,.02,.02,"sit"],raft:["raft",-.06,.15,0,"idle"],none:[null,0,-.52,0,"float"]},d1=`${Ht} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,f1=`${Nt} uniform sampler2D t; uniform float uA; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .35) discard; vec3 k = pow(c.rgb / max(c.a, .01), vec3(2.2)) * .95; gl_FragColor = vec4(fog(k, -vMv.z, vec3(0., 0., 1.)), 1.); }`,Wd={};async function qd(n){if(Wd[n])return Wd[n];let e=await Gd(n);if(!e)throw new Error("pic "+n);let t=new Ot(e);return t.colorSpace=Gt,t.premultiplyAlpha=!1,t.minFilter=ai,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,Wd[n]=t}function Yr(n,e=1){let t=new Ke(new xi(e,e),new st({vertexShader:d1,fragmentShader:f1,side:jt,uniforms:{...It(...Ft),t:{value:null},uA:{value:1}}}));return t.frustumCulled=!1,t.visible=!1,t.set=i=>(t.code=i,qd(i).then(s=>{t.code===i&&(t.material.uniforms.t.value=s,t.visible=!0)}).catch(()=>{}),t),n&&t.set(n),t}var Kc=class{constructor(e,t,i){this.e=e,this.w=t,this.b=i,this.free={},this.L=[],this.t=0}need(e){return Promise.all([...new Set(e)].map(async t=>{(this.data||(this.data={}))[t]=await ag(t)}))}actor(e){let i=(this.free[e]||(this.free[e]=[])).pop()||new Gc(e,this.data[e]);return i.cap(null),i.wantGog("up"),i.swim=i.swimTo=0,i.roll=i.pitch=0,i.root.scale.setScalar(1),i.root.rotation.set(0,Math.PI,0),i.root.visible=!0,i}make(e,t=0,i=-99){let s=new dt,r={g:s,s:e,x:t,z:i,y:0,st:"in",t:0,ph:Math.random()*6,parts:[]},a=u1[e.ride||"ring"];if(this.e.scene.add(s),a[0]){let o=Mt(a[0]);o.position.y=a[1],e.ride==="duck"&&(o.rotation.y=.95),e.ride==="flamingo"&&(o.rotation.y=.7),s.add(o),r.ride=o}for(let o of e.props||[]){let l=Mt(o[0],{two:o[0]==="shade"});l.position.set(o[1]||0,o[2]||0,o[3]||0),l.rotation.y=o[4]||0,l.scale.setScalar(o[5]||1),s.add(l),r.parts.push(l)}if(e.c){let o=r.a=this.actor(e.c);if(o.root.position.set(e.at?.[0]||0,(e.at?.[1]??0)+a[2]*(e.ride==="raft"?1:o.size),(e.at?.[2]||0)+a[3]),o.root.rotation.y=Math.PI+(e.ry||0),o.play(e.pose||a[4],e.rate||4.5,.01).mood(e.mood||"normal"),r.pose=e.pose||a[4],e.cap&&o.cap(e.cap),o.wantGog(e.gog===void 0?"up":e.gog),s.add(o.root),e.hold){let l=r.hold=Yr(e.hold,.46);s.add(l)}}return s.scale.setScalar(.01),r.sc=e.sc||1,this.L.push(r),r}remove(e){this.e.scene.remove(e.g),e.a&&(e.g.remove(e.a.root),this.free[e.s.c].push(e.a)),e.hold&&e.hold.material.dispose(),e.gone=1,this.L=this.L.filter(t=>t!==e)}clear(){for(let e of this.L.slice())this.remove(e)}react(e,t){e.a&&(e.st=t,e.t=0,t==="yay"?(e.a.play("cheer",7).mood("happy"),e.vy=3.4,this.b.splash(e.x,e.z,20,1.2)):t==="no"?e.a.play(e.s.ride==="raft"?"talk":"float",7).mood("squeeze"):t==="me"&&e.a.play("wave",6).mood("happy"))}update(e,t){this.t+=e;for(let i of this.L){i.t+=e;let s=i.g,r=this.w.on?this.w.height(i.x,i.z):0;i.vy&&(i.y+=i.vy*e,i.vy-=10*e,i.y<0&&(i.y=0,i.vy=0,this.b.splash(i.x,i.z,16,1)));let a=Math.min(1,s.scale.x/i.sc+e*3.2);s.scale.setScalar(i.sc*a),s.position.set(i.x,r+i.y+Math.sin(this.t*1.7+i.ph)*.025,i.z),s.rotation.z=Math.sin(this.t*1.3+i.ph)*.045,s.rotation.x=Math.sin(this.t*1.1+i.ph*2)*.03,s.rotation.y=h1(s.rotation.y,i.ry||0,6,e),i.a&&(i.a.update(e),i.hold&&(i.a.B.handL.getWorldPosition(co),s.worldToLocal(co),i.hold.position.set(co.x+.02,co.y+.17,co.z+.1),i.hold.quaternion.copy(s.quaternion).invert().multiply(t.quaternion))),Math.random()<e*1.2&&this.w.poke(i.x+(Math.random()-.5)*.8,i.z,.35,.03,.12)}}};var ho=512,$r=236,p1=`${Ht} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,m1=`${Nt} uniform sampler2D t; uniform vec3 uTint; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; gl_FragColor = vec4(fog(pow(c.rgb / max(c.a, .01), vec3(2.2)) * uTint * .93, -vMv.z, vec3(0., 0., 1.)), c.a); }`,Yc=class{constructor(e,t,i,s=12){this.e=e,this.w=t,this.b=i,this.L=[],this.t=0,this.pool=[],this.pics=[],this.bub=new jr("bubble",30,{bubble:!0,tint:[.75,.95,1.05]}),e.over.add(this.bub.m),this.n=s}board(){let e=this.pool.pop();if(e)return e;let t=new dt,i=Mt("board"),s=document.createElement("canvas");s.width=ho,s.height=$r;let r=new $n(s);r.anisotropy=8,r.colorSpace=Gt,r.premultiplyAlpha=!1;let a=new Ke(new xi(1.26,.58),new st({vertexShader:p1,fragmentShader:m1,transparent:!0,uniforms:{...It(...Ft),t:{value:r},uTint:{value:new I(1,1,1)}}}));return a.position.set(0,.72,.056),a.frustumCulled=!1,t.add(i,a),this.e.scene.add(t),{g:t,m:i,f:a,tx:r,c:s.getContext("2d")}}draw(e,t,i){let s=e.c;s.clearRect(0,0,ho,$r);let r={n:["#ffffff","#e8f4ff",zd],good:["#e9ffd9","#a9ec78","#14561a"],bad:["#ffe3df","#ffb3a8","#a02d1c"]}[i],a=s.createLinearGradient(0,0,0,$r);a.addColorStop(0,r[0]),a.addColorStop(1,r[1]),s.fillStyle=a,s.beginPath(),s.roundRect(8,8,ho-16,$r-16,40),s.fill(),s.lineWidth=12,s.strokeStyle=i==="n"?"#ffb400":i==="good"?"#4fb52a":"#ff5a4f",s.stroke();let o=qc(s,t,ho-64,$r-50,132);s.fillStyle=r[2],s.textAlign="center",o.L.forEach((l,c)=>s.fillText(l,ho/2,$r/2+o.s*.31-(o.L.length-1)*o.lh/2+c*o.lh)),e.tx.needsUpdate=!0}word(e,t,i,s={}){let r=this.board();this.draw(r,e,"n"),r.g.visible=!0,r.g.scale.setScalar(.01),r.m.glow.set(0,0,0);let a={k:"word",text:e,u:r,x:(t-1)*di,lane:t,z:i,y:0,t:0,ph:Math.random()*6,...s};return this.L.push(a),a}pic(e,t,i,s={}){let r=this.pics.pop()||Yr(null,.92);r.set(e),r.visible=!1,this.e.scene.add(r);let a={k:"pic",code:e,m:r,x:(t-1)*di,lane:t,z:i,y:.62,t:0,ph:Math.random()*6,...s};return this.L.push(a),a}mark(e,t){e.done=1,e.good=t,e.t=0,e.k==="word"?(this.draw(e.u,e.text,t?"good":"bad"),t?(this.b.stars(e.x,.9,e.z,12),this.b.confetti(e.x,.9,e.z,14,.7)):this.b.splash(e.x,e.z,14,1)):(this.b.stars(e.x,e.y,e.z,t?14:3),this.b.bubbles(e.x,e.y,e.z,6,.5))}remove(e){e.gone=1,e.k==="word"?(e.u.g.visible=!1,this.pool.push(e.u)):(this.e.scene.remove(e.m),this.pics.push(e.m))}clear(){for(let e of this.L)this.remove(e);this.L=[]}update(e,t,i){this.t+=e,this.bub.begin();for(let s of this.L){if(s.t+=e,s.z>t.position.z-.5||s.kill){this.remove(s);continue}let r=this.w.height(s.x,s.z),a=Math.min(1,s.t*2.5),o=1+2*(a-1)**3+(a-1)**2;if(s.k==="word"){let l=s.u.g,c=r-.03+Math.sin(this.t*1.6+s.ph)*.03,h=Math.max(.01,o);s.done?s.good?(c+=s.t*3.4,h=Math.max(.01,1-s.t*1.5),s.t>.66&&(s.kill=1)):(l.rotation.x=-Math.min(1.5,s.t*5),c-=s.t*.7,s.t>.9&&(s.kill=1)):l.rotation.x=-.05,l.position.set(s.x,c,s.z),l.rotation.z=Math.sin(this.t*1.3+s.ph)*.03,l.scale.setScalar(h*(s.big||1)*(s.glow&&!s.done?1.05:1));let u=!s.done&&s.glow?.1+.06*Math.sin(this.t*10):0;s.u.m.glow.set(u,u,u*.5)}else{let l=s.m,c=Math.max(.01,o),h=s.y+r+Math.sin(this.t*2+s.ph)*.06;if(s.done)if(s.good){let u=Math.min(1,s.t*2.6);s.x+=(i.x-s.x)*u*.5,s.z+=(i.z-.5-s.z)*u*.5,h+=u*.8,c=1-u*.85,u>=1&&(s.kill=1)}else c=1-s.t*2,h-=s.t*2,c<.1&&(s.kill=1);l.position.set(s.x,h,s.z),l.quaternion.copy(t.quaternion),l.scale.setScalar(Math.max(.01,c)),s.done||this.bub.put(s.x,h,s.z,0,0,0,1.16*c)}}this.L=this.L.filter(s=>!s.gone),this.bub.end()}};var Tt={speed:[6.3,7.3,8.3],air:3,think:1,dash:2.35,quick:.72,hold:.28,jump:5.5,dive:.98,bump:3,shellGood:5,star2:.6,star3:.85,levelGap:.55,medal:[0,.7,1.4]};var Ms=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),Ei=Math.random,Jr=class{constructor(e,t,i){this.a=e,this.w=t,this.b=i,this.lane=1,this.x=0,this.vx=0,this.z=0,this.y=0,this.vy=0,this.mode="swim",this.t=0,this.v=0,this.style="free",this.boost=0,this.next=null,this.on={},this.kick=0,this.trail=null,this.ghost=0,e.swim=e.swimTo=1,e.wantGog("on"),e.play("free",7,.01)}get air(){return this.mode==="jump"}get under(){return this.mode==="dive"&&this.y<-.45}side(e){let t=Math.max(0,Math.min(2,this.lane+e));if(this.mode==="gulp"||this.mode==="sink")return!1;let i=t===this.lane;return this.lane=t,i||this.on.side?.(e),!i}jump(e=1){if(e*=this.leap||1,this.mode==="jump"){this.next="jump";return}this.mode==="gulp"||this.mode==="sink"||(this.mode="jump",this.vy=Tt.jump*e,this.t=0,this.y=Math.max(this.y,-.1),this.b.splash(this.x,this.z+.2,16,1,0,-this.v*.7),this.w.poke(this.x,this.z+.2,.5,-.16,.8),this.a.play("leap",6,.12),this.on.jump?.())}dive(){if(this.mode==="jump"){this.vy=-7.5,this.next="dive";return}this.mode==="swim"&&(this.mode="dive",this.t=0,this.b.splash(this.x,this.z-.3,10,.8,0,-this.v*.7),this.w.poke(this.x,this.z-.3,.5,.13,.9),this.a.play("dive",8,.14),this.on.dive?.())}gulp(e=1.3){this.mode="gulp",this.t=-e,this.next=null,this.a.play("gulp",7,.12).mood("squeeze"),this.b.splash(this.x,this.z-.2,26,1.25,.1,-this.v*.5),this.w.poke(this.x,this.z,.7,-.2,1.2)}sink(){this.mode="sink",this.t=0,this.a.play("sink",2.4,.3).mood("sad")}rest(){this.a.play(this.style,0,.22).mood("normal"),this.mode="swim"}update(e,t){this.v=t,this.t+=e;let i=this.a,s=(this.lane-1)*di+(this.off||0),r=9.5,a=(s-this.x)*r*r-this.vx*2*r*.92;this.vx+=a*e,this.x+=this.vx*e,this.z-=t*e;let o=this.w.on?this.w.height(this.x,this.z):0,l=i.size,c=o+.035*l;if(this.mode==="swim")this.y=Ms(this.y,c,12,e);else if(this.mode==="jump"){if(this.vy-=14.5*e,this.y+=this.vy*e,this.y<c-.05&&this.vy<0){this.y=c-.1,this.b.splash(this.x,this.z-.4,24,1.15,0,-t*.7),this.w.poke(this.x,this.z-.3,.6,.22,1.3),this.on.land?.();let d=this.next;this.next=null,this.rest(),d==="dive"?this.dive():d==="jump"&&this.jump()}}else if(this.mode==="dive"){let d=Tt.dive,f=Math.min(1,this.t/d),g=Math.sin(Math.min(1,f*3.4)*Math.PI/2)*(f>.7?Math.cos((f-.7)/.3*Math.PI/2):1);this.y=c-1.06*g,Ei()<e*26&&this.b.bubbles(this.x,this.y+.1,this.z-.3,2,.35),f>=1&&(this.b.splash(this.x,this.z-.3,14,.9,0,-t*.7),this.w.poke(this.x,this.z-.3,.5,-.14,1),this.on.surface?.(),this.rest())}else this.mode==="gulp"?(this.y=Ms(this.y,c-.16+.06*Math.sin(this.t*14),10,e),Ei()<e*30&&this.b.splash(this.x+(Ei()-.5)*.7,this.z-.3,3,.7,.02,-t*.5),Ei()<e*9&&this.w.poke(this.x+(Ei()-.5)*.8,this.z,.25,.1,.6),this.t>0&&this.rest()):this.mode==="party"?(this.y=Ms(this.y,o-.4*l+Math.abs(Math.sin(this.t*3.4))*.1,6,e),this.turn=Ms(this.turn||0,Math.PI,5,e),Ei()<e*5&&this.w.poke(this.x+(Ei()-.5)*.7,this.z+.1,.3,.08,.4)):this.mode==="sink"&&(this.y=Ms(this.y,-1.45,.9,e),Ei()<e*22&&this.b.bubbles(this.x,this.y+.3,this.z-.3,2,.5));i.root.position.set(this.x,this.y,this.z);let u=Math.max(-.6,Math.min(.6,this.vx*.1));if(i.root.rotation.y=-this.vx*.055+(this.turn||0),i.roll=Ms(i.roll,-u,14,e)+(this.spin||0),this.spin&&(this.spin=this.spin>6.1?0:this.spin+e*11),i.pitch=Ms(i.pitch,this.mode==="jump"?Math.max(-.65,Math.min(.65,this.vy*.12)):this.mode==="dive"?this.t<.3?-.5:this.t>.68?.5:0:this.mode==="gulp"?.75:this.mode==="sink"?.35:this.mode==="party"?0:.05+Math.min(.12,this.boost*.1),11,e),this.mode==="swim"&&(i.rate=Ms(i.rate,(this.style==="paddle"?8.5:5.2)+t*.32+this.boost*4,5,e)),i.update(e),this.mode==="swim"&&this.w.on){let d=Math.sin(i.t),f=Math.cos(i.t),g=l,v=.55+this.boost*.55+t*.03;for(let m of[1,-1])m*d>.15&&m*d<.55&&m*f>0&&this.hit!==m&&(this.hit=m,this.b.splash(this.x-m*.46*g,this.z-.82*g,5,.62*v+.2,.02,-t*.82),this.w.poke(this.x-m*.46*g,this.z-.82*g,.22,-.1,.5),this.on.stroke?.(m));this.kick+=e*(9+t),this.kick>1&&(this.kick-=1,this.w.poke(this.x+(Ei()-.5)*.34*g,this.z+.72*g,.24,.065+.03*this.boost,.42+.35*this.boost),this.w.poke(this.x,this.z-.1,.32*g,.032,.06),this.b.splash(this.x+(Ei()-.5)*.3*g,this.z+.72*g,this.boost>.3?4:2,v,.03,-t*.72))}this.boost>.05&&Ei()<e*60*this.boost&&this.b.add(2,this.x+(Ei()-.5)*.9,this.y+.1+Ei()*.5,this.z+.5+Ei()*.6,0,.4,-t*.55,.05+Ei()*.09,.5,this.trail||[1,.86,.35],0,1),this.boost=Math.max(0,this.boost-e*.7)}};var Un=n=>n.f||(n.q.includes("{}")?n.q.replace("{}",n.pic?n.names?.[n.a]||"":n.a):n.a),Xd=n=>(n||"").split(/\s+/).filter(Boolean).length;var $c=n=>String(n).replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\*/g,"").replace(/\s+/g," ").trim(),yg=n=>$c(n).replace(/^["'(]+|["').,!?…]+$/g,"");function jd(n,e){let t=(n==="coach"?"ollie":n)+"|"+$c(e),i=2166136261,s=461845907;for(let r=0;r<t.length;r++){let a=t.charCodeAt(r);i=Math.imul(i^a,16777619),s=Math.imul(s^a+r,1540483477),s^=s>>>15}return(i>>>0).toString(36)+(s>>>0).toString(36)}var os=Math.random,wg=(n,e,t)=>Math.max(e,Math.min(t,n)),fi=n=>n[Math.floor(os()*n.length)],yn=n=>{n=n.slice();for(let e=n.length-1;e>0;e--){let t=Math.floor(os()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n};var g1=(n,e,t)=>wg((n.audio.dur(e.say||e.q,e.by)+.9+t.reduce((i,s)=>i+.5+Xd(s)*.3,0))*Tt.think*n.pace,5.6,16),b1=(n,e,t)=>{let i=Math.floor((e-t)/2.1);for(let s=0;s<i;s++)n.field.add("shell",1,e-s*2.1,{x:Math.sin(s*.42+t)*di*.95})},$s=class{constructor(e,t={}){this.q=e,this.o=t,this.need=1}start(e){this.r=e;let t=this.q,i=yn([{t:t.a,ok:1},...yn(t.w).slice(0,2).map(s=>({t:s}))]);t.keep&&(i=[t.a,...t.w].sort((s,r)=>t.keep.indexOf(s)-t.keep.indexOf(r)).map(s=>({t:s,ok:s===t.a}))),this.opts=i.map(s=>t.pic?{ok:s.ok,p:s.t,t:t.names?.[s.t]||"",v:s.t}:{...s,v:s.t}),this.ok=this.opts.findIndex(s=>s.ok),this.T=g1(e,t,this.opts.map(s=>s.t||"x")),this.z=e.sw.z-this.T*e.cruise,this.t=0,this.sel=-1,this.dw=0,this.said=new Set,e.hud.banner(t,this.o.retry),e.audio.say(t.say||t.q,{who:t.by||"coach",now:1}),e.cards.show(this.opts),e.gates.put(this.z),t.by&&t.by!=="coach"&&e.friends?.data?.[t.by]&&t.by!==e.o.hero&&(this.f=e.beside(t.by,t.mood)),b1(e,e.sw.z-16,this.z+10),e.asked===0&&e.hud.tip("side","Swim under a card to hear it!")}update(e){let t=this.r,i=t.sw;this.t+=e,i.lane!==this.sel&&(this.sel=i.lane,this.dw=0),this.dw+=e,t.cards.sel=this.sel,t.gates.sel=this.sel;let s=this.opts[this.sel];this.dw>Tt.hold&&!this.said.has(this.sel)&&s.t&&!t.audio.busy&&this.t>1&&(this.said.add(this.sel),t.audio.say(s.t,{who:"coach",opt:1})),this.f&&(this.f.goal={x:this.f.side*1.9,d:4.4}),this.t>2.5&&this.moved===void 0&&this.dw<this.t-.1&&(this.moved=1),this.moved&&t.asked>1&&this.t>3&&t.hud.tip("tap","Sure? Tap to dash!"),t.dash&&(t.vx=Tt.dash),i.z<=this.z+.2&&this.end(this.sel)}end(e){let t=this.r,i=e===this.ok;t.cards.sel=-1,t.gates.sel=-1,t.gates.done(e,i),i?t.cards.burst(e):(t.cards.drop(e),t.cards.hold(this.ok)),this.opts.forEach((s,r)=>{r!==e&&t.cards.leave(r,!i&&r===this.ok?1.5:.1)}),this.f&&(t.friends.react(this.f,i?"yay":"no"),this.f.goal=null,this.f.bye=1),t.answer(this.q,i,this.t/this.T,this),this.done=!0}again(){let e=this.r;this.t=0,this.z=e.sw.z-this.T*e.cruise,e.gates.put(this.z),e.cards.show(this.opts),this.said.clear(),e.audio.say(this.q.say||this.q.q,{who:this.q.by||"coach"})}stop(){this.r.cards.u.forEach((e,t)=>this.r.cards.leave(t)),this.r.gates.on=!1;for(let e of this.r.gates.a)e.visible=!1;this.f&&(this.f.goal=null,this.f.bye=1,this.f=null)}},_g=1.62,Zr=class{constructor(e,t={}){this.need=1,this.q=e,this.o=t}start(e){this.r=e;let t=this.q,i=yn(t.who.map((r,a)=>({s:r,ok:a===0})));this.ok=i.findIndex(r=>r.ok),this.T=Math.max(6.2,(e.audio.dur(t.q,t.by)+3.4+Xd(t.q)*.16)*Tt.think*e.pace),this.t=0,e.hud.banner(t,this.o.retry),e.audio.say(t.q,{who:t.by||"coach",now:1});let s=t.who[0].ride==="raft"?1.12:1.24;this.F=i.map((r,a)=>e.friends.make({...r.s,sc:s},(a-1)*_g,e.sw.z-40)),this.F.forEach(r=>{r.st="stay"}),e.asked===0&&e.hud.tip("side","Swim to the right friend!")}update(e){let t=this.r,i=t.sw,s=t.eng.w<t.eng.h?3.3:2.5;this.t+=e*(t.dash?2.4:1);let r=this.T-this.t,a=r>.85?s+28*Math.exp(-this.t*1.9):Math.max(.5,s*r/.85);this.F.forEach((o,l)=>{o.z=i.z-a-.5,o.x=(l-1)*_g;let c=l===i.lane?.12:0;o.ride&&o.ride.glow.set(c,c,c*.6)}),r<=0&&this.end(i.lane)}end(e){let t=this.r,i=e===this.ok;this.F.forEach((s,r)=>{s.v0=t.v*.6,s.bye=1,t.friends.react(s,r===e?i?"yay":"no":!i&&r===this.ok?"me":"")}),t.answer(this.q,i,.8,this),this.done=!0}again(){this.t=0,this.r.audio.say(this.q.q,{who:this.q.by||"coach"})}stop(){for(let e of this.F)e.bye=1}},Jc=class extends $s{start(e){let t=e.gags?.[this.q.scene];if(!t||this.o.retry){this.seen=1,super.start(e);return}this.r=e,e.audio.hush();let i=()=>e.watch(t,()=>{super.start(e),this.seen=1});e.hud.banner({q:"Watch closely!",by:"coach",call:1}),e.audio.say("Watch closely!",{who:"coach",now:1}),this.wait=1.5,this.go=i,this.seen=0}update(e){if(this.seen)return super.update(e);if(this.wait>0&&(this.wait-=e)<=0){let t=()=>{this.r.hud.banner(null),this.go()};this.r.wipe?this.r.wipe(t):t()}}again(){this.seen&&super.again()}stop(){this.seen&&super.stop()}},Qr=class{constructor(e,t={}){this.q=e,this.o=t,this.paid=1}start(e){this.r=e;let t=this.q;this.got={},this.miss=0,this.t=0,this.rows=[],this.n=0,this.left=Object.entries(t.want).flatMap(([i,s])=>Array(s).fill(i)),e.hud.banner(t,this.o.retry),e.hud.order(t.want,this.got),e.audio.say(t.say||t.q,{who:t.by||"coach",now:1}),t.by&&e.friends?.data?.[t.by]&&(this.f=e.beside(t.by)),this.z=e.sw.z-Math.max(24,(e.audio.dur(t.q,t.by)*.75+1.4)*e.cruise*e.pace),this.gap=e.cruise*2.05*e.pace;for(let i=0;i<4;i++)this.row()}row(){let e=this.r,t=this.left.filter(a=>(this.got[a]||0)<this.q.want[a]);if(!t.length)return;let i=this.n%5===4?null:fi(t),s=yn(this.q.no);yn(i?[i,s[0],os()<.55&&s[1]||null]:[s[0],null,s[1]||null]).forEach((a,o)=>{a?this.rows.push(e.boards.pic(a,o,this.z)):e.field.add("shell",o,this.z)}),this.z-=this.gap,this.n++}update(e){let t=this.r,i=t.sw;this.t+=e,this.f&&(this.f.goal={x:this.f.side*1.95,d:3.8});for(let r of this.rows)if(!r.done&&!r.kill&&r.z!==this.last&&Math.abs(r.z-i.z)<.7&&Math.abs(r.x-i.x)<.72&&i.y>-.6&&i.y<1.1){this.last=r.z;let a=r.code,o=this.q.want[a]||0,l=this.got[a]||0;l<o?(this.got[a]=l+1,t.boards.mark(r,!0),t.audio.sfx("collect",this.count()),t.hud.order(this.q.want,this.got,a),this.open(),t.audio.say(this.q.names[a],{who:"coach",opt:1,now:1}),t.add(2),i.a.mood("happy"),t.mood=.6):(t.boards.mark(r,!1),this.miss++,t.wrongItem(o?"Too many!":"Not that one!"))}this.rows=this.rows.filter(r=>!r.gone);let s=Object.entries(this.q.want).every(([r,a])=>(this.got[r]||0)>=a);if(s||this.miss>=3||this.n>15){this.stop(s?"yay":"no"),t.answer(this.q,s&&!this.miss,.8,this),this.done=!0;return}i.z-this.z<this.gap*3.2&&this.row()}count(){return Object.values(this.got).reduce((e,t)=>e+t,0)}open(){let e={};for(let t of this.rows)!t.done&&!t.kill&&t.z<this.r.sw.z-1&&(e[t.z]??=[]).push(t);for(let t of Object.values(e))t.length>2&&!t.some(i=>(this.got[i.code]||0)<(this.q.want[i.code]||0))&&((t.find(i=>this.q.want[i.code])||t[0]).kill=1)}revive(){let e=this.r;this.rows=[],e.hud.banner(this.q,1),e.hud.order(this.q.want,this.got),this.z=e.sw.z-26;for(let t=0;t<4;t++)this.row();this.again()}again(){this.r.audio.say(this.q.q,{who:this.q.by||"coach"})}stop(e=""){for(let t of this.rows)t.done||(t.kill=1);this.r.hud.order(null),this.f&&(this.r.friends.react(this.f,e),this.f.goal=null,this.f.bye=1)}},ea=class{constructor(e,t={}){this.paid=1,this.need=1,this.q=e,this.o=t,this.W=e.s.match(/[^\s]+/g)}start(e){this.r=e;let t=this.q;this.i=0,this.miss=0,this.t=0,e.hud.banner({q:t.cue},this.o.retry),e.hud.build(this.W,0),e.audio.say(t.cue,{who:"coach",now:1}),t.by&&t.by!==e.o.hero&&e.friends?.data?.[t.by]&&(this.f=e.beside(t.by,t.mood)),this.each=2.35*e.pace*Tt.think,this.left=e.audio.dur(t.cue,"coach")+1.7,this.R=[],this.row(30),this.row(37),e.hud.seen.build||(e.hud.seen.build=1,e.hud.tip("side","Swim through the words in order!"))}row(e){let t=this.i+this.R.length,i=this.W[t];if(!i)return;let s=yn([...new Set([...this.W.slice(t+1,-1),...this.q.x||[]])].filter(a=>a!==i)),r=yn([i,s[0]||"the",s[1]||(s[0]==="is"?"are":"is")]);this.R.push({d:e,w:i,u:r.map((a,o)=>this.r.boards.word(a,o,this.r.sw.z-e,{big:1.16}))})}update(e){let t=this.r,i=t.sw;this.t+=e,this.left-=e*(t.dash?2.6:1);let s=this.R[0];if(s){if(this.R.forEach((r,a)=>{let o=a?9.2:this.left>.5?3:Math.max(-.2,3*this.left/.5);r.d=a||this.left>.5?r.d+(o-r.d)*Math.min(1,e*3.4):Math.min(r.d,o);for(let l of r.u)l.z=i.z-r.d,l.glow=!a&&l.lane===i.lane}),this.left<=0){let r=s.u[i.lane],a=r.text===s.w;if(t.boards.mark(r,a),s.u.forEach(o=>{o!==r&&(!a&&o.text===s.w?t.boards.mark(o,!0):o.kill=1)}),this.R.shift(),this.i++,this.left=this.each,t.dash=!1,t.hud.build(this.W,this.i,!a),t.audio.say(yg(s.w),{who:"coach",opt:1,now:1}),a?(t.audio.sfx("collect",this.i),t.add(1),i.boost=Math.max(i.boost,.35)):(this.miss++,t.wrongItem("Oops!"),this.left+=.8),this.i>=this.W.length){t.answer(Object.assign(Object.create(this.q),{f:this.q.s,fby:this.q.by,src:this.q}),this.miss===0,.8,this),t.hud.build(null),this.bye(this.miss?"no":"yay"),this.done=!0;return}this.row(16)}this.f&&(this.f.goal={x:this.f.side*2,d:5.2})}}again(){this.r.audio.say(this.q.cue,{who:"coach"})}revive(){let e=this.r;this.R=[],this.left=2.2,e.hud.banner({q:this.q.cue},1),e.hud.build(this.W,this.i),this.row(26),this.row(33),this.again()}bye(e){let t=this.f;t&&(this.r.friends.react(t,e),t.goal=null,t.bye=1,this.f=null)}stop(){for(let e of this.R)for(let t of e.u)t.kill=1;this.r.hud.build(null),this.bye("")}},uo=class{constructor(e){this.L=e,this.i=-1}start(e){this.r=e,this.next()}next(){this.i++;let e=this.L[this.i],t=this.r;if(!e){this.done=!0;return}this.c=e,this.t=0;let i=this.z=t.sw.z-t.cruise*Math.max(2.9,t.audio.dur(e.q,"coach")*.85+(e.pre?t.audio.dur(e.pre,"max"):0)+1.5)*t.pace;t.hud.banner({q:e.q,by:"coach",call:1}),e.pre&&t.audio.say(e.pre,{who:"max",now:1}),t.audio.say(e.q,{who:"coach",now:!e.pre,after:e.pre?.1:0});let s=t.field;this.ob=[];let r=(o,l,c=0)=>this.ob.push(s.add(o,l,i-c)),a=(o,l,c)=>{for(let h=-2;h<=2;h++)s.add("shell",o,i-h*1.45,{y:l+c*h*h})};if(e.do==="jump"&&([0,1,2].forEach(o=>r(e.k||"log",o)),a(t.sw.lane,1.05,-.24)),e.do==="dive"&&(r("hurdle",1),a(t.sw.lane,-1.2,.13)),e.lane!=null){[0,1,2].forEach(o=>{o!==e.lane&&(r(e.k||"crab",o),r(e.k||"crab",o,1.4))});for(let o=-1;o<3;o++)s.add("shell",e.lane,i-o*1.6)}if(e.not!=null&&(r(e.k||"crab",e.not),r(e.k||"crab",e.not,1.4)),e.do==="ramp"){let o=e.at??1;r("ramp",o);for(let l=0;l<7;l++)s.add("shell",o,i-2.4-l*1.3,{y:.9+2.2*Math.sin((l+.8)/7.6*Math.PI)})}this.hit=0}update(e){let t=this.r;this.t+=e;let i=this.ob.some(s=>s.hit);this.c.do!=="ramp"&&i&&!this.hit&&(this.hit=1,t.called(this.c,!1)),t.sw.z<this.z-2.4&&(this.c.do==="ramp"?t.called(this.c,i):this.hit||t.called(this.c,!0),this.next())}again(){this.r.audio.say(this.c.q,{who:"coach"})}stop(){this.done=!0}},ta=class{constructor(e,t={}){this.L=e,this.o=t,this.i=-1}start(e){this.r=e,this.okN=0,e.hud.banner(null),this.next()}next(){this.i++;let e=this.r,t=this.L[this.i];if(!t){e.hud.beat(null),e.stroke(this.okN,this.L.length,this.o.last),this.done=!0;return}this.c=t,this.t=0,this.T=Math.max(1.9,e.audio.dur(t.q,"coach")*.8+(this.i<4?1.35:.95))*Math.max(.85,e.pace),this.did=0,e.hud.banner({q:t.q,by:"coach",call:1}),e.hud.beat(t.k,this.T,this.i<(this.o.show??5)),e.audio.say(t.q,{who:"coach",now:1}),e.want=i=>this.input(i)}input(e){if(this.did)return!0;let t=this.r,i=this.t-this.T;return e===this.c.k?(i<-.75||(this.did=Math.abs(i)<.3?2:1,this.okN++,t.pose(e),t.hud.beatEnd(this.did),t.audio.sfx("beat",this.did),t.combo++,t.hud.cheer(this.did===2?"Perfect!":"Good!",t.combo,this.did),t.add(this.did),t.sw.boost=Math.max(t.sw.boost,.5+.3*this.did)),!0):(this.did=-1,t.hud.beatEnd(0),t.audio.sfx("wrong"),t.hud.cheer(this.c.no||"Listen again!",0,0,1),t.pose(e),!0)}update(e){this.t+=e,this.t>this.T+.55&&(this.did||(this.r.hud.beatEnd(0),this.r.combo=0,this.r.hud.cheer("Too late!",0,0,1)),this.r.log.push({q:this.c,ok:this.did>0,call:1}),this.r.want=null,this.next())}again(){this.r.audio.say(this.c.q,{who:"coach"})}stop(){this.r.want=null,this.r.hud.beat(null),this.done=!0}},fo=class{constructor(e="mix",t=46){this.kind=e,this.len=t}start(e){this.r=e,e.hud.fade(2.4);let t=e.field,i=e.sw.z-25,s=this.kind==="mix"?fi(["line","hop","weave","under","ramp","ducks"]):this.kind;this.z=i-this.len;let r=Math.floor(this.len/2),a=c=>i-c*2,o=Math.sin,l=Math.PI;if(s==="line"){let c=Math.floor(os()*3);for(let h=0;h<r;h++){if(h%7===6){c=wg(c+fi([-1,1]),0,2);continue}t.add("shell",c,a(h))}}if(s==="weave"){let c=fi([1,-1]);for(let h=0;h<r;h++)t.add("shell",1,a(h),{x:o(h*.5)*di*c});for(let h=1;h<4;h++)t.add(fi(["ball","float","flamingo"]),1,i-h*12.6+3,{x:-o((h*6.3-1.5)*.5)*di*c})}if(s==="hop"){e.first<9&&e.hud.tip("up","Swipe up to jump!");for(let c=0;c<3;c++){let h=i-8-c*15,u=Math.floor(os()*3);[0,1,2].forEach(d=>{(c===2||d!==(u+1)%3)&&t.add("log",d,h)});for(let d=-2;d<=2;d++)t.add("shell",u,h-d*1.5,{y:1.05-d*d*.24});for(let d=0;d<3;d++)t.add("shell",u,h-5.4-d*1.7)}}if(s==="under"){e.hud.tip("dive","Swipe down to dive!");for(let c=0;c<2;c++){let h=i-9-c*20,u=Math.floor(os()*3);t.add("hurdle",1,h);for(let d=-2;d<=2;d++)t.add("shell",u,h-d*1.35,{y:-1.2+d*d*.13});for(let d=0;d<4;d++)t.add("shell",u,h-6.5-d*1.7)}}if(s==="ramp"){let c=Math.floor(os()*3),h=i-10;t.add("ramp",c,h);for(let d=0;d<9;d++)t.add("shell",c,h-2.2-d*1.25,{y:.9+2.35*o((d+.8)/9.6*l)});t.add("pearl",c,h-7.2,{y:3.55});let u=(c+1)%3;for(let d=0;d<4;d++)t.add("arrow",u,h-20-d*3);for(let d=0;d<6;d++)t.add("shell",u,h-21.5-d*2.4)}if(s==="ducks")for(let c=0;c<4;c++){let h=Math.floor(os()*3),u=i-6-c*11;[0,1,2].forEach(d=>{d!==h&&t.add(fi(["duck","duck","flamingo","ball"]),d,u+os()*1.5)});for(let d=-1;d<3;d++)t.add("shell",h,u-d*1.8)}}update(){this.r.sw.z<this.z+14&&(this.done=!0)}stop(){this.done=!0}},po=class{start(e){this.r=e,this.z=e.sw.z-60,e.finishAt(this.z),e.hud.fade(1.6),e.audio.say(e.race?"Swim to the finish line!":fi(["Here comes the finish line!","Swim to the finish line!"]),{who:"coach",after:1.2});for(let t=0;t<3;t++)for(let i=0;i<9;i++)e.field.add("shell",t,e.sw.z-26-i*3.1);e.sw.boost=1}update(){let e=this.r;e.vx=1.35,e.sw.z<this.z&&(this.done=!0,e.finish())}stop(){}};var Mg=(n,e,t)=>Math.max(e,Math.min(t,n)),Kt=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),x1=["Great!","Awesome!","Nice one!","Super!","Well done!","You got it!"],v1=["Splash-tastic!","Amazing!","Unstoppable!","Fin-tastic!"],y1=["Nice!","Yes!","Good listening!"],Kd=class{constructor(e){this.c=e,this.p=new I(0,3,8),this.l=new I,this.fov=60,this.shake=0,this.kick=0,this.roll=0,this.dip=0,this.t=0}chase(e,t,i,s){this.t+=t;let r=Mg((1.25-i.w/i.h)/.7,0,1),a=2.55+.75*r,o=4.35+1.35*r,l=54+14*r;this.dip=Kt(this.dip,e.mode==="dive"?1:e.mode==="sink"?2:0,6,t),this.kick=Kt(this.kick,e.boost>.3?1:0,5,t);let c=a-this.dip*.95+Math.max(0,e.y)*.35,h=e.x*.66,u=e.z+o+this.kick*.35;this.p.x=s?h:Kt(this.p.x,h,8,t),this.p.y=s?c:Kt(this.p.y,c,7,t),this.p.z=u,this.l.x=s?e.x*.74:Kt(this.l.x,e.x*.74,9,t),this.l.y=Kt(this.l.y,.25+.75*r+Math.max(0,e.y)*.25-this.dip*.35,s?99:7,t),this.l.z=e.z-4.8,this.fov=l+this.kick*9,this.roll=Kt(this.roll,-e.vx*.008,8,t),this.put(t)}party(e,t,i){this.t+=t;let s=Mg((1.25-i.w/i.h)/.7,0,1),r=e.a.size,a=3+r*1+s*1.5,o=1.45*(1-s);this.p.x=Kt(this.p.x,e.x+o*.8,4,t),this.p.y=Kt(this.p.y,.95+r*.25+s*.3,4,t),this.p.z=Kt(this.p.z,e.z+a,4,t),this.l.x=Kt(this.l.x,e.x+o,4,t),this.l.y=Kt(this.l.y,.42*r-s*1.35,4,t),this.l.z=Kt(this.l.z,e.z,6,t),this.fov=Kt(this.fov,46+s*8,4,t),this.roll=Kt(this.roll,0,8,t),this.put(t)}put(e){let t=this.c,i=this.shake;this.shake=Math.max(0,this.shake-e*1.9),t.position.copy(this.p),i>0&&(t.position.x+=Math.sin(this.t*61)*i*.13,t.position.y+=Math.sin(this.t*73)*i*.1),t.up.set(Math.sin(this.roll),Math.cos(this.roll),0),t.lookAt(this.l),Math.abs(t.fov-this.fov)>.01&&(t.fov=this.fov,t.updateProjectionMatrix())}},Zc=class{constructor(e,t){this.b=t,this.a=[0,1,2].map(i=>{let s=Mt("arch"+i);return s.visible=!1,s.position.x=(i-1)*di,e.scene.add(s),s}),this.on=!1,this.sel=-1}put(e){this.on=!0,this.t=0,this.st=0;for(let t of this.a)t.position.z=e,t.visible=!0,t.scale.setScalar(.01),t.glow.set(0,0,0)}done(e,t){this.st=1,this.t=0;let i=this.a[e].position;if(t){this.a[e].glow.set(.9,.7,.15);for(let s of[1,-1])this.b.confetti(i.x+s*.7,1,i.z-1.5,26,1.1);this.b.stars(i.x,1.2,i.z-2,18)}}update(e,t,i){if(this.on){this.t+=e;for(let[s,r]of this.a.entries()){let a=this.st?1:Math.min(1,this.t*1.3);if(r.scale.setScalar(a*(this.sel===s&&!this.st?1.07+.03*Math.sin(this.t*9):1)),r.position.y=i(r.position.x,r.position.z)+.02,!this.st){let o=this.sel===s?.16:0;r.glow.x+=(o-r.glow.x)*.2,r.glow.y=r.glow.x,r.glow.z=r.glow.x*.6}r.position.z>t.position.z+1&&(r.visible=!1)}this.a.some(s=>s.visible)||(this.on=!1)}}},Qc=class{constructor(e,t){Pf(this,"touch",{get:e=>{let t=e.k==="pearl";this.add(t?10:1),this.ring=this.t-(this.lt||-9)<1.1?(this.ring||0)+1:0,this.lt=this.t,this.audio.sfx(t?"pearl":"shell",this.ring),this.cur?.saw?.("shell"),this.bits.stars(e.x,e.y+.1,e.z-.3,t?16:4,t?[1,.75,.95]:[1,.85,.3])},use:e=>{let t=this.sw;e.k==="ramp"?(t.jump(1.62),t.boost=1,this.v=this.cruise*1.45,this.audio.sfx("ramp")):(t.boost=Math.max(t.boost,1.1),this.v=this.cruise*1.7,this.audio.sfx("dash"))},hit:e=>{let t=this.sw;if(this.blocked())return;this.rig.shake=.8,this.v*=.35;let i=this.perk.soft?0:Math.min(this.shells,Tt.bump);this.add(-i),this.audio.sfx("bump"),t.a.flash.value.set(1.2,.5,.4),t.a.mood("squeeze"),this.mood=.7,this.bits.splash(t.x,t.z-.5,20,1.1,.1,-2);for(let s=0;s<i;s++)this.bits.stars(t.x,.5,t.z,3);this.hud.cheer("Oops!",0,0,1),this.race?.bump?.(e)},clear:()=>this.audio.sfx("clear")});Object.assign(this,e),this.o=t;let i=this.sw=new Jr(t.actor,this.water,this.bits);i.style=t.style||"free",t.actor.play(i.style,7,.01),t.actor.mood("normal"),this.rig=new Kd(this.eng.cam),this.cruise=t.speed||Tt.speed[0],this.pace=t.pace||1,this.v=0,this.vx=1,this.air=this.maxAir=t.air||Tt.air,this.shells=0,this.combo=0,this.best=0,this.asked=0,this.right=0,this.first=0,this.missed=[],this.log=[],this.t=0,this.phase="ready",this.dash=!1,this.q=t.segs.slice(),this.total=t.segs.length,this.cur=null,this.sunk=0,this.hud.reset(this),this.perk=t.perk||{},i.magnet=!!this.perk.magnet,this.safe=0,this.fin=Mt("finish"),this.fin.visible=!1,this.eng.scene.add(this.fin),this.side=1;let s=this.audio,r=()=>{s.sfx("splash"),this.rig.shake=Math.max(this.rig.shake,.22)};i.on={side:()=>s.sfx("swish"),jump:()=>s.sfx("leap"),land:r,dive:()=>s.sfx("dive"),surface:()=>s.sfx("up"),stroke:a=>s.sfx("stroke",a)}}input(e){if(this.phase==="watch"){e==="tap"&&this.theater?.tap();return}if(this.phase!=="go")return;let t=this.sw;this.race?.input(e)||this.want&&this.want(e)||(e==="left"||e==="right"?(t.side(e==="left"?-1:1)&&this.cur?.saw?.("side"),this.hud.used("side")):e==="up"?(t.jump(),this.hud.used("up"),this.cur?.saw?.("up")):e==="dive"?(t.dive(),this.hud.used("dive"),this.cur?.saw?.("dive")):e==="tap"&&this.cur?.need&&!this.dash&&this.cur.t>.6&&(this.dash=!0,t.boost=Math.max(t.boost,1),this.audio.sfx("dash"),this.hud.used("tap")))}begin(e){this.phase="ready",this.cd=this.race?4.2:2.3,this.cn=9,this.t=0,this.onGo=e,this.race?this.audio.say("On your marks! Get set!",{who:"flap",now:1}):this.audio.say("Ready? Set?",{who:"coach",now:1})}go(){this.phase="go",this.v=this.cruise*1.4,this.sw.boost=.9,this.perk.ring&&this.guard(14),this.next()}guard(e){this.gm||(this.gm=Mt("float"),this.eng.scene.add(this.gm)),this.gm.visible=!0,this.safe=e,this.audio.sfx("item")}blocked(){return this.safe>0?(this.safe=0,this.gm.visible=!1,this.audio.sfx("pop"),this.hud.cheer("Safe!",0,0),this.bits.stars(this.sw.x,.4,this.sw.z,18),!0):!1}next(){this.cur=this.q.shift()||null,this.vx=1,this.dash=!1,this.want=null,this.cur&&(this.cur.q&&this.asked++,this.cur.start(this),this.cur.q&&this.asked===1&&(this.asked=1),this.hud.progress(1-(this.q.length+1)/(this.total+1)))}again(){this.phase==="go"&&this.cur?.again?.()}beside(e,t){this.side=-this.side;let i=this.friends.make({c:e,ride:e==="bean"?"duck":"ring2",pose:e==="bean"?"sit":"float",mood:t,sc:1.05},this.side*2.1,this.sw.z-26);return i.side=this.side,i.ry=-this.side*.5,i.goal={x:this.side*1.95,d:4.4},i.a.say(this.audio.dur("",e)||2.6),i}answer(e,t,i,s){let r=!!s.o.retry,a=this.sw;if(this.log.push({q:e.src||e,ok:t,tm:i,retry:r}),this.hud.answer(e,t,Un(e)),this.dash=!1,t){this.right++,r||this.first++,this.combo++,this.best=Math.max(this.best,this.combo);let o=i<Tt.quick,l=this.combo>=3,c=Tt.shellGood+Math.min(5,this.combo)+(o?3:0)+(this.perk.lucky?2:0);a.boost=this.perk.dash?2.1:1.5,this.v=Math.max(this.v,this.cruise*1.8),a.spin=.01,this.add(c),a.a.mood("happy"),this.mood=1.6,this.audio.sfx("right",this.combo),this.hud.cheer(l?fi(v1):o?"Quick!":fi(x1),this.combo,c),this.audio.say(Un(e),{who:e.fby||"coach",after:.35,now:1}),this.rig.shake=.25,this.crowd=1}else{this.combo=0,s.paid?(this.v*=.8,a.a.mood("sad"),this.mood=1.4):(this.v*=.45,this.gulp(1.35)),this.audio.say(Un(e),{who:e.fby||"coach",after:.7,now:1});let o=e.src||e;if(this.missed.includes(o)||this.missed.push(o),!r&&this.q.length){let l=new s.constructor(o,{retry:1});this.q.splice(Math.min(2,this.q.length-1),0,l)}}this.audio.hot?.(Math.min(1,this.combo/3)),this.race?.answer(t,i),this.o.onAnswer?.(e.src||e,t,i,r)}gulp(e){this.air--,this.sw.gulp(e),this.rig.shake=1,this.audio.sfx("wrong"),this.hud.air(this.air,this.maxAir),this.hud.oops(),this.air<=0&&(this.sinking=.9)}wrongItem(e){this.combo=0,this.v*=.6,this.gulp(.7),this.hud.cheer(e,0,0,1)}called(e,t){this.log.push({q:e,ok:t,call:1}),t?(this.audio.sfx("nice"),this.add(2),this.hud.cheer(fi(y1),0,2)):this.hud.cheer(e.no||"Listen!",0,0,1)}pose(e){let t=this.sw;e==="left"||e==="right"?(t.reach=e==="left"?-1:1,t.a.t=e==="left"?0:Math.PI,this.bits.splash(t.x+t.reach*.5,t.z-.8,16,1.1,0,-this.v*.6),this.water.poke(t.x+t.reach*.45,t.z-.8,.4,-.16,.9)):e==="up"?t.jump(.8):e==="dive"?t.dive():(t.boost=Math.max(t.boost,.9),this.bits.splash(t.x,t.z+.8,22,1.2,0,-this.v*.5),this.water.poke(t.x,t.z+.8,.5,.2,1.1))}stroke(e,t,i){e/t>=.5&&this.o.learn&&i?(this.sw.style=this.o.learn,this.sw.a.play(this.o.learn,7,.3),this.hud.cheer(this.o.learnName||"Freestyle!",0,10),this.add(10),this.audio.sfx("level"),this.sw.boost=2,this.crowd=2):e/t>=.7&&(this.hud.cheer("Great swimming!",0,5),this.add(5)),this.log.push({st:1,ok:e/t>=.7})}add(e){this.shells=Math.max(0,this.shells+e),this.hud.shells(this.shells)}finishAt(e){this.fin.position.set(0,0,e),this.fin.visible=!0}finish(){this.phase="end",this.t=0,this.crowd=3;for(let e=-2;e<=2;e++)this.bits.confetti(e*1.2,2.5,this.sw.z-5,50,1.4);this.audio.sfx("finish"),this.hud.cheer(this.race?this.race.place():"Finish!",0,0),this.hud.progress(1),this.sw.a.mood("happy"),this.hud.banner(null),this.o.onFinish?.(this)}watch(e,t){this.phase="watch",this.field.clear(),this.boards.clear(),this.friends.clear(),this.sw.a.root.visible=!1,this.race?.P.forEach(s=>{s.a.root.visible=!1}),this.hud.show(!1);let i=this.theater;i.open(this.sw.z-9),i.run(e,()=>{let s=()=>{i.close(),this.sw.a.root.visible=!0,this.race?.P.forEach(r=>{r.a.root.visible=!0}),this.hud.show(!0),this.phase="go",this.t=0,this.rig.chase(this.sw,.016,this.eng,1),t?.()};this.wipe?this.wipe(s):s()})}update(e){if(this.phase==="watch"){this.theater.update(e);return}this.t+=e;let t=this.sw,i=this.audio,s=this.eng.cam;if(this.phase==="ready"&&this.cd>0){this.cd-=e;let a=this.race?Math.ceil(this.cd):0;a!==this.cn&&a>0&&a<4&&(this.cn=a,this.hud.cheer(String(a),0,0),i.sfx("count")),this.cd<=0&&(this.hud.cheer(this.race?"Go!":"Swim!",0,0),i.sfx("whistle"),i.say(this.race?"Go!":"Swim!",{who:this.race?"flap":"coach",now:1}),this.go(),this.onGo?.())}if(this.phase==="go"&&this.cur&&(this.cur.update(e),this.cur?.done&&this.phase==="go"&&this.next()),this.sinking>0&&(this.sinking-=e)<=0&&(this.sinking=0,this.phase="sink",t.sink(),this.under=0,this.sunk++,i.sfx("sink"),i.hush?.(),this.cur?.stop?.(),this.hud.banner(null)),this.phase==="sink"){if(this.under+=e,this.under>.7&&!this.res&&this.o.hero!=="ollie"&&this.friends.data?.ollie){let a=t.x>0?-1:1,o=this.res=this.friends.make({c:"ollie",ride:"ring2",pose:"float",mood:"wow",sc:1.1},a*2.2,t.z-9);o.ry=-a*.7,o.goal={x:t.x+a*1.05,d:1}}if(this.under>1.5&&!this.up&&(this.up=1,i.sfx("rescue"),i.say("Hold on! I got you!",{who:"ollie",now:1}),this.hud.cheer("Hold on!",0,0)),this.under>2.7){this.phase="go",this.up=0,this.res&&(this.friends.react(this.res,"yay"),this.res.goal=null,this.res.bye=1,this.res=null),this.air=this.maxAir,this.hud.air(this.air,this.maxAir),t.mode="swim",t.jump(1.05),t.a.mood("wow"),this.mood=1,t.boost=.8,this.v=this.cruise;let a=this.cur;a&&!a.done&&(a.revive?a.revive():a.again&&a.need?a.again():this.next())}}let r=this.phase==="go"?this.cruise*this.vx*(t.boost>.3?1.38:1)*(t.mode==="gulp"?.5:1)*(this.race?.drag??1):this.phase==="end"?Math.max(0,5-this.t*2.2):this.phase==="sink"?.6:0;if(this.v=Kt(this.v,r,this.v>r?2.6:3.4,e),t.update(e,this.v),this.mood>0&&(this.mood-=e)<=0&&t.a.mood("normal"),this.phase==="end"&&this.t>1&&t.mode!=="party"&&(t.mode="party",t.boost=0,t.a.swimTo=0,t.a.play("cheer",6,.3).mood("happy"),this.bits.splash(t.x,t.z,40,1.4),this.water.poke(t.x,t.z,.7,.25,1.3),this.audio.sfx("leap")),this.safe>0){this.safe-=e,this.safe<=0&&(this.gm.visible=!1);let a=this.safe<2?.6+.4*Math.sin(this.t*14):1;this.gm.position.set(t.x,t.y+.06,t.z-.05),this.gm.rotation.y+=e*3,this.gm.scale.setScalar(1.12*t.a.size*Math.max(.1,a)),this.gm.glow.set(.25,.22,.08)}this.field.update(e,t,s,this.touch),this.boards.update(e,s,t),this.race?.update(e);for(let a of this.friends.L.slice())a.goal?(a.x=Kt(a.x,a.goal.x,3,e),a.z=t.z-Kt(t.z-a.z,a.goal.d,2.6,e)):a.bye&&(a.v0=(a.v0??this.v*.55)*Math.exp(-e*1.4),a.z-=a.v0*e,a.z>s.position.z+.6&&this.friends.remove(a));this.friends.update(e,s),this.gates.update(e,s,(a,o)=>this.water.height(a,o)),t.mode==="party"?this.rig.party(t,e,this.eng):this.rig.chase(t,e,this.eng,this.t<e*1.5&&this.phase==="ready"),this.cards.top=this.hud.bottom,this.cards.update(e,this.cards.sel??-1,s,this.v),this.track.update(t.z,this.v,e),this.eng.focus.set(t.x*.5,0,t.z-2.5),this.eng.boost=Kt(this.eng.boost,t.boost>.3&&this.phase==="go"?this.cur?.q&&!this.dash?.06:.5:0,8,e),this.crowd=Kt(this.crowd||0,0,.8,e),this.onCheer?.(.3+this.crowd)}dispose(){this.cur?.stop?.(),this.eng.scene.remove(this.fin,this.sw.a.root),this.gm&&this.eng.scene.remove(this.gm),this.phase="gone",this.field.clear(),this.boards.clear(),this.friends.clear(),this.race?.dispose();for(let e of this.cards.u)e.st="off",e.root.visible=!1;for(let e of this.gates.a)e.visible=!1;this.gates.on=!1,this.eng.boost=0}};var ln={"hot dog":"1f32d",milk:"1f95b",hamburger:"1f354",fries:"1f35f",pizza:"1f355","ice cream":"1f366",cake:"1f370","birthday cake":"1f382",candle:"1f56f-fe0f",balloon:"1f388",cookie:"1f36a",donut:"1f369",candy:"1f36c",lollipop:"1f36d",chocolate:"1f36b",apple:"1f34e",banana:"1f34c",orange:"1f34a",lemon:"1f34b",grapes:"1f347",strawberry:"1f353",watermelon:"1f349",peach:"1f351",pineapple:"1f34d",tomato:"1f345",carrot:"1f955",corn:"1f33d",broccoli:"1f966",potato:"1f954",egg:"1f95a",bread:"1f35e",cheese:"1f9c0",sandwich:"1f96a",soup:"1f372",noodles:"1f35c",rice:"1f35a",fish:"1f41f",shrimp:"1f990",juice:"1f9c3",tea:"1f375",goggles:"1f97d",sunscreen:"1f9f4","flip-flops":"1fa74",swimsuit:"1fa71",shorts:"1fa73",cap:"1f9e2",sunglasses:"1f576-fe0f",umbrella:"2602-fe0f","swim ring":"1f6df",backpack:"1f392",shower:"1f6bf",soap:"1f9fc",key:"1f511","alarm clock":"23f0",stopwatch:"23f1-fe0f",book:"1f4d6",trophy:"1f3c6",medal:"1f3c5",gloves:"1f9e4",scarf:"1f9e3",coat:"1f9e5",skis:"1f3bf",snowman:"26c4",bed:"1f6cf-fe0f",toothbrush:"1faa5",ball:"26bd",bike:"1f6b2",kite:"1fa81",drum:"1f941",guitar:"1f3b8",phone:"1f4f1",camera:"1f4f7",pencil:"270f-fe0f",scissors:"2702-fe0f",hammer:"1f528",box:"1f4e6",gift:"1f381",chair:"1fa91",door:"1f6aa",ladder:"1fa9c",socks:"1f9e6",hat:"1f3a9",bell:"1f514",map:"1f5fa-fe0f",duck:"1f986",frog:"1f438",dolphin:"1f42c",whale:"1f433",shark:"1f988",octopus:"1f419",crab:"1f980",turtle:"1f422",seal:"1f9ad",penguin:"1f427",bird:"1f426",bee:"1f41d",snail:"1f40c",rabbit:"1f430",cat:"1f431",dog:"1f436",elephant:"1f418",bat:"1f987",sun:"2600-fe0f",cloud:"2601-fe0f",rain:"1f327-fe0f",snowflake:"2744-fe0f",moon:"1f319",star:"2b50",rainbow:"1f308",boat:"26f5",bus:"1f68c",car:"1f697",train:"1f686",plane:"2708-fe0f",house:"1f3e0",school:"1f3eb",hospital:"1f3e5",tooth:"1f9b7",ear:"1f442",nose:"1f443",hand:"270b",foot:"1f9b6",leg:"1f9b5",brain:"1f9e0",flower:"1f33b",tree:"1f333",fire:"1f525"};var Yd=(n,e,t)=>Math.max(e,Math.min(t,n)),eh=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),Ss=.385,_1=n=>n.split(/\s+/).length,w1=n=>n*n*(3-2*n),th=class{constructor(e){Object.assign(this,e),this.on=!1,this.A={},this.P={},this.t=0,this.p=new I,this.l=new I,this.p0=new I,this.l0=new I,this.p1=new I,this.l1=new I,this.f0=this.f1=this.fov=45,this.ck=1,this.cT=1,this.v=new I}get port(){return Yd((1.25-this.eng.w/this.eng.h)/.7,0,1)}get kx(){return 1-.34*this.port}open(e=0,t=!0){this.on=!0,this.z=e,this.dock||(this.dock=Mt("dock"),this.eng.scene.add(this.dock)),this.dock.visible=t,this.dock.position.set(0,0,e),this.shSize=this.eng.shSize,this.eng.shSize=6}close(){for(let e of Object.keys(this.A))this.drop(e);for(let e of Object.keys(this.P))this.unprop(e);this.dock&&(this.dock.visible=!1),this.g=null,this.on=!1,this.shSize&&(this.eng.shSize=this.shSize),this.ui.sub(null)}run(e,t){this.end=t,this.skipNow=!1,this.g=typeof e=="function"?e(this):this.lines(e)}skip(){if(!this.g)return;this.g=null,this.audio.hush(),this.ui.sub(null);let e=this.end;this.end=null,e?.()}tap(){this.tapped=!0}cast(e){for(let[t,[i,s,r={}]]of Object.entries(e))this.enter(t,i,s,r)}enter(e,t,i,s={}){let r=this.A[e];if(!r){let a=this.friends.actor(e);this.eng.scene.add(a.root),r=this.A[e]={a,n:e}}return Object.assign(r,{x:t*this.kx,z:i,y:s.y||0,ry:s.ry||0,st:s.st||"stand",vy:0,vx:0,vz:0,tilt:0}),r.a.root.visible=!0,r.a.play(s.pose||"idle",s.rate||4.5,.01).mood(s.mood||"normal"),r.base=s.pose||"idle",r.a.wantGog(s.gog===void 0?"up":s.gog),s.cap&&r.a.cap(s.cap),s.hold&&this.hold(e,s.hold),r.a.root.rotation.y=Math.PI+r.ry,r}drop(e){let t=this.A[e];t&&(this.hold(e,null),this.eng.scene.remove(t.a.root),this.friends.free[e].push(t.a),delete this.A[e])}hold(e,t){let i=this.A[e];i.h&&(this.eng.scene.remove(i.h),i.h=null),t&&(i.h=Yr(ln[t],.5*i.a.size),this.eng.scene.add(i.h))}prop(e,t,i,s,r,a=0,o=1){this.unprop(e);let l=!!ln[t]&&!["banana","ball"].includes(t),c=l?Yr(ln[t],.5):Mt(t,{two:t==="shade"});return c.isPic=l,c.position.set(i*this.kx,Ss+s,this.z+r),c.rotation.y=a,c.scale.setScalar(o),this.eng.scene.add(c),this.P[e]=c}unprop(e){this.P[e]&&(this.eng.scene.remove(this.P[e]),delete this.P[e])}pose(e,t,i=4.5,s=.2){let r=this.A[e];return r.a.play(t,i,s),r.base=t,this}mood(e,t){return this.A[e].a.mood(t),this}face(e,t){let i=this.A[e],s=this.A[t];return i.ry=typeof t=="number"?t:Yd(Math.atan2(s.x-i.x,s.z-i.z),-1.25,1.25),this}*wait(e){let t=0;for(;t<e;)t+=yield}*walk(e,t,i,s=1.2,r){let a=this.A[e],o=a.x,l=a.z,c=t*this.kx,h=a.base;a.ry=Math.atan2(c-o,i-l)+(r?Math.PI:0),a.ry>Math.PI&&(a.ry-=2*Math.PI),a.a.play("walk",9/Math.max(.6,s)*Math.hypot(c-o,i-l)*.9+3,.15);let u=0;for(;u<s;){let d=u/s;a.x=o+(c-o)*d,a.z=l+(i-l)*d,u+=yield}a.x=c,a.z=i,a.ry=0,a.a.play(h==="walk"?"idle":h,4.5,.2)}*hop(e,t=2.4){let i=this.A[e];for(i.st="hop",i.vy=t,this.audio.sfx("hop");i.st==="hop";)yield}*leapIn(e,t=null,i=2.75,s=3.6,r=!1){let a=this.A[e],o=(s+Math.sqrt(s*s+20*(Ss+.2)))/10;for(a.st="air",a.vy=s,a.vx=((t===null?a.x/this.kx:t)*this.kx-a.x)/o,a.vz=(i-a.z)/o,a.sinks=r,this.audio.sfx("leap");a.st==="air";)yield}*fly(e,t,i,s,r=.8,a=1){let o=this.P[e],l=o.position.clone(),c=new I(t*this.kx,Ss+i,this.z+s),h=0;for(;h<r;){let u=h/r;o.position.lerpVectors(l,c,u),o.position.y+=Math.sin(u*Math.PI)*a,o.isPic||(o.rotation.x+=.1),h+=yield}o.position.copy(c)}cam(e,t=0){let i=this.port,s=this.z,r,a,o;if(Array.isArray(e))r=[e[0],e[1],s+e[2]],a=[e[3],e[4],s+e[5]],o=e[6]+14*i;else if(e==="wide")r=[0,1.75+.3*i,s+5.6+1.5*i],a=[0,.98-.1*i,s],o=44+17*i;else if(e==="pool")r=[1.1,1.35,s+6.6+.6*i],a=[0,.45,s+1.2],o=46+16*i;else{let l=e.split("+").map(p=>this.A[p]).filter(Boolean),c=l.reduce((p,x)=>p+x.x,0)/l.length,h=l.reduce((p,x)=>p+x.z,0)/l.length,u=Math.max(...l.map(p=>p.a.size)),d=Math.max(...l.map(p=>Math.abs(p.x-c))),f=l.every(p=>p.st==="water"||p.st==="sunk"),g=f?.35:Ss+u*.92,v=(1.55+u*1.25)*(1+.22*i)+d*(1.5+1.6*i),m=c>.1?-1:1;r=[c+m*.42*(1-.5*i),g+.12,s+h+v],a=[c,g-.1-.1*i,s+h],o=38+12*i}return this.focusOn=typeof e=="string"&&this.A[e.split("+")[0]]?e.split("+"):null,t||(this.snapX=1),this.p0.copy(this.p),this.l0.copy(this.l),this.f0=this.fov,this.p1.set(...r),this.l1.set(...a),this.f1=o,this.ck=t?0:1,this.cT=t||1,this.drift=0,t||(this.p.copy(this.p1),this.l.copy(this.l1),this.fov=o),this}spread(){let e=this.focusOn;for(let i of Object.values(this.A))i.tx=i.x,i.tz=i.z;if(!e)return;let t=this.A[e[0]];if(!(!t||t.st==="water"||t.st==="sunk"||e.length>1))for(let i of[-1,1]){let s=0;for(let r of Object.values(this.A).filter(a=>a!==t&&a.st==="stand"&&(a.x<t.x?-1:1)===i).sort((a,o)=>Math.abs(a.x-t.x)-Math.abs(o.x-t.x))){let a=.6+.34*(t.a.size+r.a.size)/2+.12*this.port+s*.72;Math.abs(r.x-t.x)<a&&(r.tx=t.x+i*a,r.tz=Math.min(r.z,Math.max(-1.35,t.z-.35-s*.25-Math.max(0,r.a.size-t.a.size)*1.5*(1-this.port)))),s++}}}*say(e,t,i={}){let s=this.A[e];(i.cam!==void 0?i.cam:s&&s.st!=="sunk")&&this.cam(i.cam||e,i.ct??0),s&&(i.mood&&s.a.mood(i.mood),i.look?this.face(e,i.look):s.st==="stand"&&!i.keep&&(s.ry=0),s.st==="stand"&&s.a.play(i.pose||"talk",4.5,.2));for(let[o,l]of Object.entries(this.A))o!==e&&l.st==="stand"&&s&&!i.keep&&(l.ry=Yd(Math.atan2(s.x-l.x,1.1),-.9,.9));this.ui.sub(e,t),this.audio.say(t,{who:e,now:1});let r=Math.max(this.audio.dur(t,e),this.audio.on?0:.7+_1(t)*.36);s&&s.a.say(r),this.tapped=!1;let a=0;for(;a<r+(i.after??.45)&&!(this.tapped&&a>.25);)a+=yield;this.tapped&&this.audio.hush(),this.tapped=!1,s&&(s.a.talk=0,s.st==="stand"&&s.a.play(i.then||s.base||"idle",4.5,.25),i.mood&&!i.stay&&s.a.mood("normal"))}*lines(e){for(let t of e)Array.isArray(t)?yield*this.say(...t):(t.cast&&this.cast(t.cast),t.cam&&this.cam(t.cam,t.ct||0),t.do&&(yield*t.do(this)),t.wait&&(yield*this.wait(t.wait)))}update(e){if(this.t+=e,this.g&&(this.first!==this.g?(this.first=this.g).next():this.g.next(e)).done&&this.g){this.g=null,this.ui.sub(null);let a=this.end;if(this.end=null,a?.(),!this.on)return}let t=Math.sin(this.t*1.4)*.018;this.dock&&(this.dock.position.y=t,this.dock.rotation.z=Math.sin(this.t*1.1)*.004),this.spread();for(let r of Object.values(this.A)){let a=r.a,o=this.water.on?this.water.height(r.x,this.z+r.z):0;if(r.st==="hop")r.vy-=10*e,r.y+=r.vy*e,r.y<=0&&(r.y=0,r.st="stand",a.squash=.16);else if(r.st==="air"&&(r.vy-=10*e,r.x+=r.vx*e,r.z+=r.vz*e,r.y+=r.vy*e,r.y+Ss<-.15&&r.vy<0)){r.st=r.sinks?"sunk":"water";let u=a.size>1.2?1.9:1.25;this.bits.splash(r.x,this.z+r.z,u>1.5?70:40,u),this.water.poke(r.x,this.z+r.z,.9*u,-.42,1.6),this.shake=u>1.5?.9:.4,this.audio.sfx(u>1.5?"bigsplash":"splash"),a.play(r.sinks?"sink":"float",r.sinks?2.4:5,.2),r.base="float"}if(r.st==="water"){let u=o-.56*a.size+Math.sin(this.t*2+r.x*3)*.03;r.y=eh(r.y,u-Ss,6,e),r.ry=eh(r.ry,0,3,e),r.tilt=eh(r.tilt,0,5,e),Math.random()<e*3&&this.water.poke(r.x+(Math.random()-.5)*.6,this.z+r.z,.3,.05,.2)}r.st==="sunk"&&(r.y=eh(r.y,-2.1-Ss,1.1,e),Math.random()<e*16&&this.bits.bubbles(r.x,-.35,this.z+r.z,2,.4),Math.random()<e*8&&this.water.poke(r.x+(Math.random()-.5)*.4,this.z+r.z,.22,.1,.5));let l=a.root,c=this.snapX||r.st!=="stand"?1:Math.min(1,e*7);r.ox=r.st==="stand"?(r.ox||0)+(r.tx-r.x-(r.ox||0))*c:0,r.oz=r.st==="stand"?(r.oz||0)+(r.tz-r.z-(r.oz||0))*c:0,l.position.set(r.x+r.ox,Ss+r.y+(r.st==="stand"||r.st==="hop"?t:0),this.z+r.z+r.oz);let h=Math.PI+r.ry-l.rotation.y;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;l.rotation.y+=h*Math.min(1,e*8),a.pitch=r.tilt||0,a.update(e),r.h&&(a.B.handL.getWorldPosition(this.v),r.h.position.copy(this.v),r.h.position.y+=.2*a.size,r.h.position.z+=.1,r.h.quaternion.copy(this.eng.cam.quaternion))}this.snapX=0;for(let r of Object.values(this.P))r.isPic&&r.quaternion.copy(this.eng.cam.quaternion);let i=this.ck<1?w1(this.ck=Math.min(1,this.ck+e/this.cT)):1;i<1?(this.p.lerpVectors(this.p0,this.p1,i),this.l.lerpVectors(this.l0,this.l1,i),this.fov=this.f0+(this.f1-this.f0)*i):(this.drift=Math.min(1.6,(this.drift||0)+e),this.p.lerpVectors(this.p1,this.l1,this.drift*.022),this.l.copy(this.l1),this.fov=this.f1);let s=this.eng.cam;s.position.copy(this.p),this.shake>0&&(this.shake=Math.max(0,this.shake-e*1.8),s.position.x+=Math.sin(this.t*61)*this.shake*.06,s.position.y+=Math.sin(this.t*73)*this.shake*.05),s.up.set(0,1,0),s.lookAt(this.l),Math.abs(s.fov-this.fov)>.01&&(s.fov=this.fov,s.updateProjectionMatrix()),this.eng.focus.set(0,.3,this.z+.4),this.eng.boost=0,this.track.update(this.z+7,0,e),this.onCheer?.(.3)}};async function Sg(n,{tier:e=2,step:t=()=>{}}={}){let i=new Rc(n);i.setTier(e),i.size(innerWidth,innerHeight);let s=Promise.all([document.fonts.load("800 40px Baloo"),document.fonts.load("700 40px Baloo"),document.fonts.load("40px Lilita")]).catch(()=>{}).then(()=>t("fonts")),[r,a,o,l]=await Promise.all([zc("assets/tex/foam.webp"),Ks("assets/tex/waves.webp"),Ks("assets/tex/detail.webp"),Xs(()=>new ts().loadAsync("assets/tex/skysea.webp")),fg(),s]);t("things"),r.wrapS=r.wrapT=Pi,r.minFilter=ai,r.generateMipmaps=!0,r.needsUpdate=!0,bt.uFoam.value=r;let c=new Pc(i);c.uni.uWaves.value=Wm(a),c.half(Hc),Vc.uDetail.value=ug(o);let h=new Lc(i),u=new Wc(i);l.wrapS=gs,l.colorSpace=Gt,u.sky.material.uniforms.uCl.value=l,u.sky.material.uniforms.uClOn.value=1,u.want=1;let d={eng:i,water:c,bits:h,track:u,cards:new Xc(i,h),field:new jc(i,c),gates:new Zc(i,h),friends:new Kc(i,c,h),boards:new Yc(i,c,h),onCheer:f=>{Vc.uCheer.value=f}};return d.newTheater=(f,g)=>new th({eng:i,water:c,bits:h,track:u,friends:d.friends,ui:f,audio:g,onCheer:d.onCheer}),d}var ih=class{constructor(e){this.on=null,this.p=null;let t=(i,s)=>{this.on&&this.on(i,s)};e.addEventListener("pointerdown",i=>{i.button||(this.p={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),n:0},t("down",i))}),addEventListener("pointermove",i=>{let s=this.p;if(!s||s.id!==i.pointerId)return;let r=i.clientX-s.x,a=i.clientY-s.y,o=Math.max(22,Math.min(38,Math.min(innerWidth,innerHeight)*.06));Math.max(Math.abs(r),Math.abs(a))<o||(t(Math.abs(r)>Math.abs(a)?r<0?"left":"right":a<0?"up":"dive",i),s.x=i.clientX,s.y=i.clientY,s.n++)}),addEventListener("pointerup",i=>{let s=this.p;!s||s.id!==i.pointerId||(this.p=null,!s.n&&performance.now()-s.t<450&&t("tap",i),t("upp",i))}),addEventListener("pointercancel",()=>{this.p=null}),addEventListener("keydown",i=>{if(i.repeat)return;let s={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"dive",KeyS:"dive",Space:"tap",Enter:"tap"}[i.code];s&&this.on&&(i.preventDefault(),t(s,i))})}};var Tg="splashEnglish.v2",Ag=()=>({v:2,lv:2,n:0,shells:0,xp:0,stars:{},hero:"pip",caps:{},own:["pip"],ocap:[],miss:{},seen:{$:0},book:{},story:{},runs:0,right:0,asked:0,sec:0,set:{music:.7,voice:1,sfx:.85,slow:0,tier:-1,lvl:0},tips:{}}),M1=null,Z=(()=>{let n=null;try{n=JSON.parse(localStorage.getItem(Tg))}catch{}let e=Ag();return n&&n.v===2?{...e,...n,set:{...e.set,...n.set}}:e})();function ji(){try{localStorage.setItem(Tg,M1=JSON.stringify(Z))}catch{}}function Eg(){for(let n of Object.keys(Z))delete Z[n];Object.assign(Z,Ag()),ji()}var Rg=(n,e,t)=>Math.max(e,Math.min(t,n));function Cg(n,e,t=1){let i=.3333333333333333+.6666666666666666/(1+Math.exp(-(Z.lv-n)*1.7)),s=(Z.n<10?.42:Z.n<30?.24:.15)*t;Z.lv=Rg(Z.lv+s*((e?1:0)-i),1,5),Z.n++}var nh=()=>Rg(Z.lv+Z.set.lvl,1,5),$d=n=>60+n*45;function mo(n=Z.xp){let e=1,t=n;for(;t>=$d(e)&&e<50;)t-=$d(e),e++;return{l:e,r:t,n:$d(e)}}var sh={2:["Super dash","Your boosts last longer.","dash"],3:["Shell magnet","Shells swim to you.","magnet"],4:["Big breath","You have 4 air bubbles.","air"],5:["Lucky shells","You get 2 more shells for every right answer.","lucky"],6:["Safe start","You start every swim with a magic ring.","ring"],8:["Super lungs","You have 5 air bubbles.","air2"]},Ig=()=>{let n=mo().l,e={};for(let[t,i]of Object.entries(sh))n>=+t&&(e[i[2]]=1);return e};var Jd=()=>Object.values(Z.stars).reduce((n,e)=>n+e.reduce((t,i)=>t+(i||0),0),0);function Pg(n){Z.miss[n.id]={k:0,at:Z.runs+1}}function Lg(n){let e=Z.miss[n.id];e&&(e.k++,e.k>=3?delete Z.miss[n.id]:e.at=Z.runs+(e.k===1?2:5))}var Js=()=>Object.entries(Z.miss).filter(([,n])=>n.at<=Z.runs+1).sort((n,e)=>n[1].at-e[1].at).map(([n])=>n);var go=(n,e,t="")=>{let i=document.createElement(n);return e&&(i.className=e),i.innerHTML=t,i},ut=n=>String(n).replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]),bo=n=>ut(n).replace(/\*(.+?)\*/g,"<b>$1</b>").replace("{}",'<i class="slot"></i>'),ia={ollie:"Coach Olive",coach:"Coach Olive",pip:"Pip",bean:"Bean",dad:"Dad",miso:"Miso",max:"Max",flap:"Mr. Flap"},S1={coach:"ollie"},kg=n=>n<34?1:n<58?.88:n<84?.76:.66,T1={left:"M15 4 7 12l8 8",right:"M9 4l8 8-8 8",up:"M4 15l8-8 8 8",dive:"M4 9l8 8 8-8",tap:"M12 5v14M5 12h14"},rh=class{constructor(e,t){this.app=t;let i=this.r=go("div","hud");e.append(i),i.innerHTML=`<div class="top"><button class="ic pause" aria-label="Pause"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="5" height="16" rx="2"/><rect x="14" y="4" width="5" height="16" rx="2"/></svg></button><div class="air"></div><div class="bar"><i></i><span class="me"></span><span class="flag"></span></div><div class="purse"><img src="assets/pic/shell.webp" alt=""><b>0</b></div></div>
      <div class="ban" role="button" aria-label="Listen again"><img class="who" alt=""><p></p><span class="ear"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke-width="2.2" stroke-linecap="round"/></svg></span><em class="fix">Let's fix it!</em></div>
      <div class="row"></div><div class="yell"></div><div class="beat"><svg viewBox="0 0 100 100"><circle class="b0" cx="50" cy="50" r="30"/><circle class="b1" cx="50" cy="50" r="30"/></svg><i></i></div><div class="wet"></div><div class="hint"></div><div class="rank"><b></b><i></i></div><button class="item" aria-label="Use item"><img alt=""><span></span></button><div class="foul"><div class="fcard"><b></b><img alt=""></div><p></p></div>`;let s=a=>i.querySelector(a);this.ban=s(".ban"),this.p=s(".ban p"),this.who=s(".who"),this.airs=s(".air"),this.bar=s(".bar"),this.me=s(".me"),this.fill=s(".bar i"),this.num=s(".purse b"),this.purse=s(".purse"),this.yell=s(".yell"),this.wet=s(".wet"),this.hint=s(".hint"),this.row=s(".row"),this.bt=s(".beat"),this.bi=s(".beat i"),this.b1=s(".b1"),s(".pause").addEventListener("click",()=>t.pause?.()),this.ban.addEventListener("click",()=>t.again?.()),this.seen={},this.bottom=140,this.rk=s(".rank"),this.it=s(".item"),this.fc=s(".foul"),this.it.addEventListener("pointerdown",a=>{a.stopPropagation(),t.item?.()});let r=this.sb=go("div","sub",'<img class="f" alt=""><b class="nm"></b><p></p><i class="nx"></i>');e.append(r),this.sk=go("button","skip",'Skip <svg viewBox="0 0 24 24"><path d="M5 4l9 8-9 8zM15 4h4v16h-4z"/></svg>'),e.append(this.sk),this.sk.addEventListener("click",()=>t.skip?.())}show(e){this.r.classList.toggle("on",e)}hero(e){this.me.style.backgroundImage=`url(assets/pic/face_${e}.webp)`}reset(e){this.air(e.maxAir,e.maxAir),this.num.textContent="0",this.progress(0),this.banner(null),this.yell.innerHTML="",this.order(null),this.build(null),this.beat(null),this.item(null),this.place(null),this.card(null),this.hint.className="hint",this.hint.dataset.k=""}air(e,t){this.airs.innerHTML=Array.from({length:t},(i,s)=>`<i class="${s<e?"":"out"}"></i>`).join("")}shells(e){this.num.textContent=e,this.purse.classList.remove("hop"),this.purse.offsetWidth,this.purse.classList.add("hop")}progress(e){this.me.style.left=this.fill.style.width=Math.max(3,Math.min(100,e*100))+"%"}measure(){let e=this.ban;e.classList.contains("on")&&this.r.style.setProperty("--bb",(this.bottom=e.offsetTop+e.offsetHeight)+"px")}banner(e,t){clearTimeout(this.ft);let i=this.ban;if(!e){i.classList.remove("on");return}i.className="ban on"+(e.call?" call":"")+(e.rule?" rule":"")+(t?" retry":""),this.p.innerHTML=bo(e.q);let s=e.by||"coach";this.who.src=`assets/pic/face_${S1[s]||s}${e.mood?"_"+e.mood:""}.webp`,this.p.style.setProperty("--k",kg(e.q.length)),i.style.animation="none",i.offsetWidth,i.style.animation="",this.measure()}sub(e,t){let i=this.sb;if(!t){i.classList.remove("on");return}let s=i.dataset.n===e&&i.classList.contains("on");i.dataset.n=e,i.querySelector(".f").src=`assets/pic/face_${e}.webp`,i.querySelector(".nm").textContent=ia[e]||e,i.querySelector("p").innerHTML=bo(t),i.className="sub on "+e+(s?" same":""),i.style.animation="none",i.offsetWidth,i.style.animation=""}story(e){this.sk.classList.toggle("on",e),e||this.sub(null)}racers(e){this.bar.querySelectorAll(".riv").forEach(t=>t.remove()),this.rv=(e||[]).map(t=>{let i=go("span","riv");return i.style.backgroundImage=`url(assets/pic/face_${t}.webp)`,this.bar.insertBefore(i,this.me),i}),e||this.place(null)}pack(e){let t=parseFloat(this.me.style.left)||3;this.rv?.forEach((i,s)=>{i.style.left=Math.max(0,Math.min(100,t+e[s]*1.5))+"%"})}place(e,t){let i=this.rk;i.className="rank"+(e?" on r"+e:"")+(t?" up":""),e&&(i.querySelector("b").innerHTML=e+"<sup>"+["st","nd","rd","th"][e-1]+"</sup>",i.querySelector("i").textContent="/ "+((this.rv?.length||0)+1),t!==void 0&&(i.style.animation="none",i.offsetWidth,i.style.animation=""))}item(e){this.it.className="item"+(e?" on":""),e&&(this.it.querySelector("img").src=`assets/pic/${e.pic}.webp`,this.it.querySelector("span").textContent=e.name)}card(e,t){clearTimeout(this.ct);let i=this.fc;if(!e){i.className="foul";return}i.className="foul on "+e,i.querySelector("img").src="assets/pic/face_flap_angry.webp",i.querySelector("b").textContent=e==="red"?"RED CARD":"YELLOW CARD",i.querySelector("p").textContent=t,this.ct=setTimeout(()=>{i.className="foul"},e==="red"?2600:2200)}fade(e){clearTimeout(this.ft),this.ft=setTimeout(()=>this.ban.classList.remove("on"),e*1e3)}answer(e,t,i){let s=this.ban,r=ut(e.a||""),a=ut(i);s.classList.remove("retry"),s.classList.add(t?"yes":"no"),this.p.style.setProperty("--k",kg(i.length)),this.p.innerHTML=r&&a.includes(r)&&a!==r?a.replace(r,`<b class="ans">${r}</b>`):`<b class="ans">${a}</b>`,this.measure()}order(e,t,i){if(this.row.className="row"+(e?" on":""),!e){this.row.innerHTML="";return}let s=Object.values(e).reduce((a,o)=>a+o,0),r=Object.entries(t).flatMap(([a,o])=>Array(o).fill(a));this.row.innerHTML=Array.from({length:s},(a,o)=>r[o]?`<span class="${i&&o===r.length-1?"new":""}"><img src="assets/pic/${r[o]}.webp" alt=""></span>`:'<span class="no"></span>').join("")}build(e,t,i){if(this.row.className="row say"+(e?" on":""),!e){this.row.innerHTML="";return}this.row.innerHTML=e.map((s,r)=>r<t?`<b class="${r===t-1?"new"+(i?" fixed":""):""}">${ut(s)}</b>`:`<u style="width:${Math.max(1.6,s.length*.5)}em"${r===t?' class="now"':""}></u>`).join(" ")}beat(e,t,i){let s=this.bt;if(!e){s.className="beat";return}s.className="beat on",this.bi.innerHTML=i?`<svg viewBox="0 0 24 24"><path d="${T1[e]}"/></svg>`:"<b>?</b>";let r=this.b1;r.style.animation="none",s.offsetWidth,r.style.animation=`ring ${t}s linear forwards`}beatEnd(e){this.bt.classList.add(["miss","good","perfect"][e])}cheer(e,t,i,s){let r=go("div","pop"+(s?" bad":t>=3?" hot":""),`<span>${ut(e)}</span>${t>1?`<em>x${t}</em>`:""}${i?`<small>+${i}</small>`:""}`);this.yell.replaceChildren(r),setTimeout(()=>r.remove(),1500)}oops(){this.wet.classList.remove("on"),this.wet.offsetWidth,this.wet.classList.add("on")}used(e){this.seen[e]=1,this.hint.dataset.k===e&&(this.hint.className="hint",this.hint.dataset.k="")}tip(e,t){this.seen[e]||this.hint.dataset.k===e||(this.hint.dataset.k=e,this.hint.className="hint on k-"+e,this.hint.innerHTML=`<i></i><b>${ut(t)}</b>`,clearTimeout(this.ht),this.ht=setTimeout(()=>{this.hint.dataset.k===e&&(this.hint.className="hint",this.hint.dataset.k="")},6500))}};var Zd=(n,e="")=>{let t=document.createElement("div");return t.className=n,t.innerHTML=e,t},A1={gear:'<path d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.3 7.3 0 0 0-1.7-1L15 3.5h-4L10.7 6A7.3 7.3 0 0 0 9 7L6.6 6l-2 3.4 2 1.6a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.3 7.3 0 0 0 1.7 1l.3 2.5h4l.3-2.5a7.3 7.3 0 0 0 1.7-1l2.4 1 2-3.4zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/>',book:'<path d="M4 4.5C7 3 10 3.5 12 5c2-1.5 5-2 8-.5V19c-3-1.5-6-1-8 .5C10 18 7 17.5 4 19z"/><path d="M12 5v14.5" stroke="#fff" stroke-width="1.6"/>',cap:'<path d="M4 14a8 8 0 0 1 16 0z"/><path d="M3 15.5h18v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"/><path d="M12 6v8" stroke="#fff" stroke-width="1.6"/>',fix:'<path d="M20.5 7.2l-3.2 3.2-2.9-.8-.8-2.9 3.2-3.2a5.2 5.2 0 0 0-6.9 6.5L3.5 16.4a2.3 2.3 0 0 0 0 3.3l.8.8a2.3 2.3 0 0 0 3.3 0l6.4-6.4a5.2 5.2 0 0 0 6.5-6.9z"/>',back:'<path d="M14.5 4.5L7 12l7.5 7.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',x:'<path d="M6 6l12 12M18 6L6 18" fill="none" stroke-width="3.6" stroke-linecap="round"/>',play:'<path d="M7 4.5v15l12.5-7.5z"/>',again:'<path d="M12 5V1.5L6.5 6.5 12 11.5V8a5 5 0 1 1-4.8 6.5H4A8 8 0 1 0 12 5z"/>',map:'<path d="M3 6l6-2.5 6 2.5 6-2.5V18l-6 2.5-6-2.5-6 2.5z"/><path d="M9 3.5V18M15 6v14.5" stroke="#fff" stroke-width="1.5"/>',ear:'<path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke-width="2.2" stroke-linecap="round"/>',lock:'<path d="M7 10V8a5 5 0 0 1 10 0v2h.5A1.5 1.5 0 0 1 19 11.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-7A1.5 1.5 0 0 1 6.5 10zM9.5 10h5V8a2.5 2.5 0 0 0-5 0z"/>'},Yt=(n,e="")=>`<svg class="${e}" viewBox="0 0 24 24">${A1[n]}</svg>`,E1=(n,e="")=>`<span class="st3 ${e}">${[0,1,2].map(t=>`<img src="assets/pic/star3d.webp" alt="" class="${t<n?"":"off"}">`).join("")}</span>`,na='<img class="sh" src="assets/pic/shell.webp" alt="">',ah=(n,e="close")=>`<div class="hd"><h2>${ut(n)}</h2><button class="xb" data-a="${e}" aria-label="Close">${Yt("x")}</button></div>`,ef=["Bronze","Silver","Gold"],Qd=(n,e,t,i="")=>`<button class="line ${i}" data-a="say" data-w="${n}" data-t="${ut(e).replace(/"/g,"&quot;")}">${t||bo(e)}${Yt("ear","er")}</button>`,oh=class{constructor(e,t){this.root=e,this.S={},e.addEventListener("click",i=>{let s=i.target.closest("[data-a]");!s||s.disabled||t(s.dataset.a,s.dataset.v,s)}),this.wave=Zd("wave",'<svg viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 70C90 10 170 10 250 62S420 118 500 62 670 6 750 58s170 66 250 4v60H0z" fill="#8fe3ff"/><path d="M0 92C80 40 170 34 250 84s170 40 250-4 170-44 250 6 170 32 250-6v42H0z" fill="#2fb9ee"/></svg><div class="wb"></div><svg class="dn" viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 70C90 10 170 10 250 62S420 118 500 62 670 6 750 58s170 66 250 4v60H0z" fill="#1c8fd6"/></svg><div class="wt"><i></i><i></i><i></i></div>'),e.append(this.wave)}async wipe(e){let t=this.wave;this.wip&&await this.wip;let i;this.wip=new Promise(r=>{i=r}),t.className="wave in",await new Promise(r=>setTimeout(r,430));let s=setTimeout(()=>t.classList.add("slow"),700);try{await e?.()}finally{clearTimeout(s),await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,60))),t.className="wave out",setTimeout(()=>{t.className==="wave out"&&(t.className="wave")},560),this.wip=null,i()}}put(e,t,i=""){this.S[e]?.remove();let s=this.S[e]=Zd("scr "+e+" "+i,t);return this.root.insertBefore(s,this.wave),requestAnimationFrame(()=>s.classList.add("on")),s}has(e){return!!this.S[e]}off(e,t){let i=this.S[e];i&&(delete this.S[e],i.classList.remove("on"),i.classList.add("bye"),t?i.remove():setTimeout(()=>i.remove(),320))}clear(){for(let e of Object.keys(this.S))this.off(e)}title(e){let t=(i,s)=>`<span class="${s}">${[...i].map((r,a)=>`<i style="--i:${a}">${r}</i>`).join("")}</span>`;return this.put("title",`<h1 class="logo" aria-label="Splash English">${t("SPLASH","l1")}${t("English","l2")}</h1><div class="tb"><button class="btn big sun" data-a="play">${Yt("play")}<b>Play</b></button></div><button class="ic tset" data-a="settings" aria-label="Settings">${Yt("gear")}</button>`)}levels(){let e=[["bean","I know some words.",1],["pip","I can read sentences.",2],["ollie","I can read stories.",3]];return this.put("levels",`<div class="pan mid"><h2>How good is your English?</h2>${e.map(([t,i,s])=>`<button class="lvb l${s}" data-a="level" data-v="${s}"><img src="assets/pic/face_${t}_happy.webp" alt=""><b>${i}</b></button>`).join("")}<p class="sm">The game keeps changing to fit you.</p></div>`,"dim")}map(e){return this.put("map",`<div class="mt"><button class="ava" data-a="locker" style="--p:${e.xp}" aria-label="Level ${e.lv}"><img src="assets/pic/face_${e.hero}_happy.webp" alt=""><b>${e.lv}</b></button><button class="rib" data-a="worlds"><b>${ut(e.world)}</b><span><img src="assets/pic/star3d.webp" alt="">${e.stars} / ${e.max}</span></button><div class="purse">${na}<b>${e.shells}</b></div></div>
    <div class="mb"><button class="nv" data-a="locker"><i class="c1">${Yt("cap")}</i><b>Friends</b></button><button class="nv" data-a="book"><i class="c2">${Yt("book")}</i><b>My Book</b></button><button class="btn sun go" data-a="stage" data-v="${e.cur}">${Yt("play")}<b>${e.label}</b></button><button class="nv" data-a="fix"${e.fix?"":" disabled"}><i class="c3">${Yt("fix")}</i><b>Fix-It</b>${e.fix?`<em>${e.fix}</em>`:""}</button><button class="nv" data-a="settings"><i class="c4">${Yt("gear")}</i><b>Settings</b></button></div>`,"pass")}card(e,t){let i=ef.map((s,r)=>`<button class="md m${r}${r===t.tier?" sel":""}" data-a="tier" data-v="${r}"${r<=t.open?"":" disabled"}>${r<=t.open?E1(t.stars[r]||0):Yt("lock")}<b>${s}</b></button>`).join("");return this.put("card",`<div class="pan"><button class="xb" data-a="close" aria-label="Close">${Yt("x")}</button><div class="tag">${e.race?"The race":"Stage "+e.n}</div><h2><img src="assets/pic/${ln[e.icon]}.webp" alt="">${ut(e.name)}</h2><p class="gl">${ut(e.goal)}</p><div class="tips">${e.tip.map(([s,r])=>Qd("coach",r,`<img src="assets/pic/${ln[s]}.webp" alt=""><span>${bo(r)}</span>`)).join("")}</div><div class="meds">${i}</div><button class="btn big sun" data-a="swim" data-v="${e.n}">${Yt("play")}<b>${e.race?"Race!":"Swim!"}</b></button></div>`,"dim")}tipOn(e){this.S.card?.querySelectorAll(".tips .line").forEach((t,i)=>t.classList.toggle("now",e===i))}tier(e){this.S.card?.querySelectorAll(".md").forEach((t,i)=>t.classList.toggle("sel",i===e))}pause(e){return this.put("pause",`<div class="pan mid brk"><h2>Time-out!</h2><button class="btn big sun" data-a="resume">${Yt("play")}<b>Keep swimming</b></button><button class="btn sea" data-a="restart">${Yt("again")}<b>Start over</b></button><button class="btn sea" data-a="quit">${Yt("map")}<b>Go to the map</b></button><button class="btn wh" data-a="settings">${Yt("gear")}<b>Settings</b></button></div>`,"dim")}result(e){let t=e.missed.slice(0,4).map(i=>Qd(i.who,i.text,`<span>${i.html}</span>`,"mi")).join("");return this.put("result",`<div class="pan res"><div class="big3">${[0,1,2].map(i=>`<img src="assets/pic/star3d.webp" alt="" class="${i<e.stars?"s"+i:"off s"+i}">`).join("")}</div><h2>${ut(e.title)}</h2><div class="nums"><div>${na}<b>+${e.shells}</b><span>shells</span></div><div><b class="pc">${e.right}<small>/${e.asked}</small></b><span>right first time</span></div><div><b>x${e.best}</b><span>best streak</span></div></div>
      <div class="xp"><b>Level ${e.lv0}</b><div class="xb0"><i style="width:${e.p0*100}%"></i></div><em>+${e.xp} XP</em></div>${t?`<div class="mis"><h3>Say it again!</h3>${t}</div>`:'<p class="all">You got everything right!</p>'}<div class="bt3"><button class="btn sea" data-a="replay">${Yt("again")}<b>Again</b></button><button class="btn sun" data-a="next">${Yt(e.more?"play":"map")}<b>${e.more?"Next":"Map"}</b></button></div></div>`)}xpTo(e,t){let i=this.S.result?.querySelector(".xp");i&&(i.querySelector("i").style.width=e*100+"%",i.querySelector("b").textContent="Level "+t)}gift(e){return this.put("gift",`<div class="rays"></div><div class="pan mid gf"><div class="tag">${ut(e.tag)}</div>${e.img?`<img class="gi" src="assets/pic/${e.img}.webp" alt="">`:`<div class="lv">${e.lv}</div>`}<h2>${ut(e.title)}</h2>${e.text?`<p>${ut(e.text)}</p>`:""}<button class="btn big sun" data-a="gift"><b>Yay!</b></button></div>`,"dim top")}locker(e){let t=e.heroes.map(h=>`<button class="hr${h.n===e.view?" sel":""}${h.own?"":" no"}" data-a="view" data-v="${h.n}"><img src="assets/pic/face_${h.n}${h.own?"_happy":""}.webp" alt=""><b>${ut(h.tag||h.name)}</b>${h.own?"":`<em>${h.price?na+h.price:Yt("lock")}</em>`}</button>`).join(""),i=e.heroes.find(h=>h.n===e.view),s=e.caps?`<div class="caps">${e.caps.map(h=>`<button class="cp${h.sel?" sel":""}${h.own?"":" no"}" data-a="cap" data-v="${h.k}" style="--c:${h.hex}${h.line?";--s:"+h.line:""}" aria-label="${h.k||"first"} cap">${h.own?"":`<em>${na}${h.price}</em>`}</button>`).join("")}</div>`:"",r=i.own?`<button class="btn big ${e.view===e.hero?"sea":"sun"}" data-a="wear"${e.view===e.hero?" disabled":""}><b>${e.view===e.hero?"Swimming now":`Swim with ${ut(i.short)}`}</b></button>`:i.price?`<button class="btn big ${e.shells>=i.price?"sun":"wh"}" data-a="buy" data-v="${i.n}"${e.shells>=i.price?"":" disabled"}>${na}<b>${i.price}</b></button>`:'<button class="btn big wh" disabled><b>Win the School Cup!</b></button>',a=this.S.locker,o=a?.querySelector(".hrs")?.scrollLeft||0,l=(h,u)=>{let d=h.querySelector(".hrs"),f=d.querySelector(".sel");return u||(d.scrollLeft=o),f&&d.scrollTo({left:f.offsetLeft-d.offsetLeft-(d.clientWidth-f.offsetWidth)/2,behavior:u?"auto":"smooth"}),h},c=`<div class="mt"><button class="ic" data-a="close" aria-label="Back">${Yt("back")}</button><div class="rib flat"><b>Friends</b></div><div class="purse">${na}<b>${e.shells}</b></div></div><div class="shf"><h2>${ut(i.name)}</h2><p>${ut(i.about)}</p>${s}<div class="hrs">${t}</div>${r}</div>`;return a?(a.innerHTML=c,l(a)):l(this.put("locker",c,"pass"),1)}book(e){let t=e.tabs.map(u=>`<button class="tb1${u.n===e.sel?" sel":""}" data-a="tab" data-v="${u.n}"><img src="assets/pic/${ln[u.icon]}.webp" alt=""><b>${u.got}/${u.all}</b></button>`).join(""),i=e.lines.length?e.lines.map(u=>Qd(u.who,u.text,`<img src="assets/pic/face_${u.who==="coach"?"ollie":u.who}.webp" alt=""><span>${u.html}</span>`)).join(""):'<p class="emp">Swim this stage to collect sentences!</p>',s=`<div class="pan full">${ah("My Book")}<div class="tabs">${t}</div><h3>${ut(e.name)}</h3><div class="list">${i}${e.left&&e.lines.length?`<p class="emp">${e.left} more to find!</p>`:""}</div></div>`,r=this.S.book,a=r?.querySelector(".tabs").scrollLeft;r&&(r.innerHTML=s);let o=r||this.put("book",s,"dim"),l=(r||this.S.book).querySelector(".tabs"),c=l.querySelector(".sel"),h=c.offsetLeft-l.offsetLeft-(l.clientWidth-c.offsetWidth)/2;return r?(l.scrollLeft=a,l.scrollTo({left:h,behavior:"smooth"})):l.scrollLeft=h,o}settings(e){let t=(o,l)=>`<label class="sl"><b>${l}</b><input type="range" min="0" max="1" step=".05" value="${e[o]}" data-k="${o}"></label>`,i=(o,l,c)=>`<div class="sg"><b>${l}</b><div>${c.map(([h,u])=>`<button class="${String(e[o])===String(h)?"sel":""}" data-a="set" data-v="${o}:${h}">${u}</button>`).join("")}</div></div>`,s=`<div class="pan full">${ah("Settings")}<div class="list">${t("music","Music")}${t("voice","Voices")}${t("sfx","Sounds")}${i("slow","Speaking",[[0,"Normal"],[1,"Slower"]])}${i("lvl","English",[[-.7,"Easier"],[0,"Just right"],[.7,"Harder"]])}${i("tier","Graphics",[[-1,"Auto"],[0,"Low"],[1,"Medium"],[2,"High"],[3,"Best"]])}${e.fsOk?i("fs","Full screen",[[1,"On"],[0,"Off"]]):""}<button class="btn wh" data-a="grown"><b>For grown-ups</b></button><button class="btn wh" data-a="credits"><b>Credits</b></button></div></div>`,r=this.S.settings;if(r){let o=r.querySelector(".list").scrollTop;r.innerHTML=s,r.querySelector(".list").scrollTop=o}let a=r||this.put("settings",s,"dim top");return a.querySelectorAll("input").forEach(o=>o.addEventListener("input",()=>e.on(o.dataset.k,+o.value))),a}sheet(e,t,i){return this.put(e,`<div class="pan full">${ah(t,"close")}<div class="list txt">${i}</div></div>`,"dim top")}worlds(e){return this.put("worlds",`<div class="pan full">${ah("Worlds")}<div class="list wd">${e.map(t=>`<button class="wl w${t.n}" ${t.open?'data-a="close"':"disabled"}><span class="wi">${t.pics.map(i=>`<img src="assets/pic/${i}.webp" alt="">`).join("")}</span><b>World ${t.n}</b><h3>${ut(t.name)}</h3><p>${ut(t.goal)}</p><em>${t.open?`<img src="assets/pic/star3d.webp" alt="">${t.stars}`:"Coming soon"}</em></button>`).join("")}</div></div>`,"dim")}lost(){return this.put("lost",`<div class="pan mid lost"><img src="assets/pic/face_pip_sad.webp" alt=""><h2>Where is the internet?</h2><p>I can't find it. Please turn it on, and try again.</p><button class="btn big sun" data-a="home"><b>Try again</b></button></div>`,"dim")}toast(e){let t=Zd("toast",ut(e));this.root.insertBefore(t,this.wave),setTimeout(()=>t.remove(),1900)}};var Dg=[0,2,4,7,9,12,14,16,19,21,24],Ng=.42,R1={swim:[.5,61.4524,1],race:[.5,38.3947,1],home:[.5,34.7857],story:[.5,38.9]},C1=n=>n.split(/\s+/).length,Fg=n=>{let e=$c(n);if(!e.includes("{}"))return[e];let t=e.indexOf("{}"),i=e.slice(0,t).trim(),s=e.slice(t+2).trim(),r=a=>/[a-z0-9]/i.test(a);return[r(i)?i:null,0,r(s)?s:null].filter(a=>a!==null)};async function Ug(n){let e=await js(n),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;return i.map(([r,a,o])=>{let l=[r,{b:e,o:s,l:a,d:o/1e3,a:null}];return s+=a,l})}var lh=class{constructor(e={}){this.base=e.base||"assets/",this.on=!0,this.vol={music:.7,voice:1,sfx:.85},this.clips=new Map,this.fx={},this.q=[],this.cur=null,this.tok=0,this.rate=1,this.miss=new Set,this.log=[],this.packs={},this.duck=1,this.last={},this.mus=null,this.want=null,this.buf={};let t=window.AudioContext||window.webkitAudioContext;if(!t||e.silent)return;let i=this.c=new t({latencyHint:"interactive"}),s=(a,o)=>{let l=i.createGain();return l.gain.value=a,l.connect(o),l},r=i.createDynamicsCompressor();r.threshold.value=-10,r.ratio.value=4,r.attack.value=.004,r.release.value=.18,r.connect(i.destination),this.out=s(1,r),this.gv=s(1,this.out),this.gs=s(.85,this.out),this.gm=s(.7,this.out),document.addEventListener("visibilitychange",()=>{document.hidden?i.suspend():this.live&&i.resume()}),this.volume()}unlock(){this.live=!0,this.c&&this.c.state!=="running"&&this.c.resume()}volume(e){if(e&&Object.assign(this.vol,e),!this.c)return;let t=this.c.currentTime;this.gv.gain.setTargetAtTime(this.vol.voice*1.05,t,.05),this.gs.gain.setTargetAtTime(this.vol.sfx*.8,t,.05),this.gm.gain.setTargetAtTime(this.vol.music*.62*this.duck,t,.12)}load(e){return this.packs[e]||(this.packs[e]=Ug(`${this.base}voice/${e}.bin`).then(t=>{for(let[i,s]of t)this.clips.has(i)||this.clips.set(i,s)}).catch(t=>{throw delete this.packs[e],t}))}async loadFx(){for(let[e,t]of await Ug(this.base+"audio/sfx.bin"))this.fx[e]=t,this.dec(t)}dec(e){return e.a||!this.c?Promise.resolve(e.a):e.p||(e.p=this.c.decodeAudioData(e.b.slice(e.o,e.o+e.l)).then(t=>(e.a=t,e.p=null,t),()=>(e.p=null,null)))}clip(e,t){let i=this.clips.get(jd(e,t));return i||this.miss.add(e+"|"+t),i}dur(e,t="coach"){return e?Fg(e).reduce((i,s)=>i+(s===0?Ng+.08:this.clips.get(jd(t,s))?.d??.45+C1(s)*.31),0)/this.rate:0}get busy(){return!!(this.cur||this.q.length)}say(e,t={}){if(!e)return;let i=t.who||"coach";if(!(t.opt&&!t.now&&this.busy)){if(this.log.push([i,e]),t.now&&this.hush(),Fg(e).forEach((s,r)=>{if(s===0)this.q.push({fx:1});else{let a=this.clip(i,s);a?this.q.push({e:a,after:r?.05:t.after||0}):this.q.push({t:s,who:i,after:r?.05:t.after||0})}}),!this.c||!this.live){this.q.length=0;return}this.cur||this.pump()}}async pump(){let e=this.q.shift();if(!e){this.cur=null;return}let t=++this.tok,i=this.cur={k:t},s=()=>{this.cur===i&&(this.cur=null,this.pump())};if(e.fx){this.sfx("blank"),i.t=setTimeout(s,Ng*1e3+60);return}if(e.after&&(await new Promise(o=>{i.t=setTimeout(o,e.after*1e3)}),this.cur!==i))return;if(!e.e){this.speak(e.t,s,i);return}let r=await this.dec(e.e);if(this.cur!==i)return;if(!r){s();return}let a=this.c.createBufferSource();a.buffer=r,a.playbackRate.value=this.rate,a.connect(this.gv),a.onended=s,i.s=a,a.start()}speak(e,t,i){let s=window.speechSynthesis;if(!s||!this.vol.voice){i.t=setTimeout(t,300);return}let r=new SpeechSynthesisUtterance(e);r.lang="en-US",r.rate=.9,r.volume=this.vol.voice,r.onend=r.onerror=t,i.u=1,s.speak(r)}hush(){this.q.length=0;let e=this.cur;if(this.cur=null,this.tok++,!!e){if(clearTimeout(e.t),e.s){e.s.onended=null;try{let t=this.c.createGain();e.s.disconnect(),e.s.connect(t),t.connect(this.gv),t.gain.setTargetAtTime(0,this.c.currentTime,.015),e.s.stop(this.c.currentTime+.08)}catch{}}e.u&&window.speechSynthesis.cancel()}}sfx(e,t=0){if(!this.c||!this.live)return;let i=e,s=1,r=0,a=1;if(i==="shell"||i==="collect"?s=2**(Dg[Math.min(Dg.length-1,t)]/12):i==="right"?s=2**(Math.min(7,Math.max(0,t-1))/12):i==="beat"?i="beat"+Math.max(1,Math.min(2,t)):i==="star"?s=2**([0,4,7][t]/12):i==="stroke"?(r=t*.4,s=.88+Math.random()*.26,a=.8):(i==="splash"||i==="swish")&&(s=.92+Math.random()*.16),i==="level"){this.jingle("level");return}let o=this.fx[i],l=this.c.currentTime;if(!o?.a||l-(this.last[i]??-1)<.045)return;this.last[i]=l;let c=this.c.createBufferSource();c.buffer=o.a,c.playbackRate.value=s;let h=this.gs;if(r&&this.c.createStereoPanner){let u=this.c.createStereoPanner();u.pan.value=r,u.connect(h),h=u}if(a!==1){let u=this.c.createGain();u.gain.value=a,u.connect(h),h=u}c.connect(h),c.start()}async tune(e){if(this.buf[e])return this.buf[e];let t=await js(`${this.base}audio/${e}.mp3`),i=window.OfflineAudioContext,s;try{s=await new i(2,1,32e3).decodeAudioData(t.slice(0))}catch{s=await this.c.decodeAudioData(t)}return this.buf[e]=s}async music(e){if(!this.c||this.want===e)return;this.want=e;let t=this.mus;if(this.mus=null,t){let f=this.c.currentTime;t.g.gain.setTargetAtTime(0,f,.22),setTimeout(()=>{t.S.forEach(g=>{try{g.stop()}catch{}}),t.g.disconnect()},1400)}if(!e)return;let[i,s,r]=R1[e],a=s-i;for(let f of Object.keys(this.buf))!f.startsWith(e)&&!f.startsWith("j_")&&!(t&&f.startsWith(t.n))&&delete this.buf[f];let o=await this.tune(e).catch(()=>null);if(!o||this.want!==e)return;let l=this.c,c=l.createGain();c.connect(this.gm),c.gain.value=0,c.gain.setTargetAtTime(1,l.currentTime,.25);let h=this.mus={n:e,g:c,S:[],h:null},u=(f,g,v,m)=>{let p=l.createBufferSource();p.buffer=f,p.loop=!0,p.loopStart=i,p.loopEnd=s,p.connect(g),p.start(v,m),h.S.push(p)},d=l.currentTime+.06;if(u(o,c,d,i),r){let f=await this.tune(e+"_hot").catch(()=>null);if(!f||this.mus!==h)return;h.h=l.createGain(),h.h.gain.value=0,h.h.connect(c);let g=l.currentTime+.06;u(f,h.h,g,i+(g-d)%a),this.hot(this.hv||0,1)}}hot(e,t){if(e===this.hv&&!t)return;this.hv=e;let i=this.mus?.h;i&&i.gain.setTargetAtTime(e>=1?1:e*.5,this.c.currentTime,.4)}async jingle(e){if(!this.c||!this.live)return;let t=await this.tune("j_"+e).catch(()=>null);if(!t)return;let i=this.c.createBufferSource();i.buffer=t,i.connect(this.gm2||(this.gm2=(()=>{let s=this.c.createGain();return s.connect(this.out),s})())),this.gm2.gain.value=Math.max(this.vol.music,this.vol.sfx)*.75,i.start(),this.low=this.c.currentTime+t.duration-.8}update(){if(!this.c)return;let e=this.low>this.c.currentTime?.12:this.busy?.45:1;e!==this.duck&&(this.duck=e,this.volume())}};var xo=(n,e,t)=>Math.max(e,Math.min(t,n)),ch=Math.random,I1=["1st","2nd","3rd","4th"],P1=["first","second","third","last"],Og={turbo:{name:"Turbo fins",pic:"26a1"},bubble:{name:"Bubble trap",pic:"1fae7"},banana:{name:"Banana peel",pic:"1f34c"},wave:{name:"Big wave",pic:"1f30a"},ring:{name:"Magic ring",pic:"1f6df"}},L1={max:{goal:6,up:2.6,down:2.7,lo:-7,hi:11,style:"free"},miso:{goal:3.5,up:2,down:2.3,lo:-10,hi:7,style:"free"},dad:{goal:1.5,up:1.6,down:2,lo:-15,hi:4,style:"paddle"},bean:{goal:1,up:1.4,down:2.2,lo:-14,hi:5,style:"paddle"},ollie:{goal:7,up:2.6,down:2.4,lo:-6,hi:12,style:"free"},flap:{goal:5,up:2,down:2.3,lo:-9,hi:9,style:"free"},pip:{goal:5,up:2.4,down:2.6,lo:-8,hi:10,style:"free"}},hh=class{constructor(e,t){this.r=e,this.drag=1,this.item=null,this.yellow=0,this.t=0,this.fly=[],this.P=t.map((i,s)=>{let r=e.friends.actor(i),a=L1[i];e.eng.scene.add(r.root),r.root.rotation.y=0;let o=new Jr(r,e.water,e.bits);return o.style=a.style,r.play(a.style,6,.01),o.lane=[0,2,0][s],o.x=(o.lane-1)*di,o.z=e.sw.z+(s===2?-3.2:.1),{n:i,K:a,a:r,sw:o,goal:a.goal,st:"ok",tm:0,ph:s*2.1,think:0,v:0}}),this.rank=1,this.told=-9,e.hud.racers(t),e.hud.place(null)}dist(e){return this.r.sw.z-e.sw.z}input(e){return e!=="item"?!1:(this.use(),!0)}answer(e){for(let t of this.P)t.goal=xo(t.goal+(e?-t.K.down:t.K.up),t.K.lo,t.K.hi);e&&!this.item&&this.give()}give(e){let t=this.rank===1?["ring","banana","turbo"]:this.rank>=3?["turbo","wave","bubble","turbo"]:["bubble","banana","turbo","wave"];this.item=e||fi(t),this.gt=0,this.r.hud.item(Og[this.item]),this.r.audio.sfx("item")}use(){let e=this.item,t=this.r,i=t.sw;if(!(!e||t.phase!=="go"))if(this.item=null,t.hud.item(null),t.hud.used("item"),t.audio.say(Og[e].name+"!",{who:"coach",opt:1}),e==="turbo"){i.boost=2.4,t.v=t.cruise*2,t.audio.sfx("dash");for(let s of this.P)s.goal-=1.5}else if(e==="ring")t.guard(12);else if(e==="wave")this.wv={t:0,z:i.z},t.audio.sfx("wave"),t.rig.shake=.5,t.hud.cheer("Big wave!",0,0);else{let s=this.target();if(!s)return;let r=Mt(e==="bubble"?"bubble":"banana",e==="bubble"?{bubble:!0,tint:[.8,1,1.1]}:{});(e==="bubble"?t.eng.over:t.eng.scene).add(r),this.fly.push({k:e,m:r,p:s,t:0,x:i.x,y:.8,z:i.z-.6}),t.audio.sfx("throw")}}target(){let e=this.P.filter(i=>i.st==="ok");return e.filter(i=>this.dist(i)>-.5).sort((i,s)=>this.dist(i)-this.dist(s))[0]||e.sort((i,s)=>Math.abs(this.dist(i))-Math.abs(this.dist(s)))[0]}stun(e,t,i){let s=this.r;e.st=t,e.tm=i,e.goal=xo(e.goal-2.5,e.K.lo,e.K.hi),t==="bubble"?(e.bub=Mt("bubble",{bubble:!0,tint:[.8,1,1.1]}),s.eng.over.add(e.bub),e.a.play("sink",6,.2).mood("wow"),s.audio.sfx("trap")):t==="slip"&&(e.a.mood("squeeze"),e.sw.gulp(i),s.audio.sfx("slip")),s.bits.stars(e.sw.x,.7,e.sw.z,14)}free(e){e.bub&&(this.r.eng.over.remove(e.bub),e.bub=null,this.r.bits.bubbles(e.sw.x,.4,e.sw.z,8,.8),this.r.audio.sfx("pop")),e.st="ok",e.sw.rest(),e.a.mood(e.n==="max"?"angry":"normal")}foul(e){let t=this.r;this.yellow++;let i=this.yellow>=2;t.audio.sfx("whistle"),t.hud.card(i?"red":"yellow",e),t.audio.say(e,{who:"flap",now:1}),t.audio.say(i?"Red card! Take a time-out!":"Yellow card! Be careful!",{who:"flap",after:.15}),t.sw.a.mood("sad"),t.mood=2,t.combo=0,i?(this.yellow=0,t.phase="out",t.outT=4.2,t.sw.mode="swim",t.sw.a.swimTo=0,t.sw.a.play("float",5,.3),this.lastN=0):t.v*=.55}cardRival(e){e.st="card",e.tm=1.6,e.sw.a.mood("angry"),e.goal=xo(e.goal-2,e.K.lo,e.K.hi),this.r.audio.sfx("whistle")}place(){return this.rank===1?"1st place!":I1[this.rank-1]+" place!"}update(e){let t=this.r,i=t.sw,s=t.field;if(this.t+=e,this.wv){let o=this.wv;o.t+=e;let l=o.z-o.t*17;if((o.last??99)-l>.8||o.last===void 0){o.last=l;for(let c=-2;c<=2;c++)t.water.poke(c*.62,l,.55,.34,.42)}ch()<e*60&&t.bits.splash((ch()-.5)*4.4,l,5,1.2);for(let c of this.P)c.st==="ok"&&Math.abs(c.sw.z-l)<1&&!c.wet&&(c.wet=1,this.stun(c,"slip",1.3));if(o.t>1.4){this.wv=null;for(let c of this.P)c.wet=0}}for(let o of this.fly){o.t+=e;let l=.75,c=Math.min(1,o.t/l),h=o.p.sw,u=o.x+(h.x-o.x)*c,d=o.z+(h.z-o.z)*c,f=.7*(1-c)+.35*c+Math.sin(c*Math.PI)*1.5;o.m.position.set(u,f,d),o.m.rotation.set(o.t*9,o.t*6,0),o.m.scale.setScalar(o.k==="bubble"?.6+c*.7:1.5),c>=1&&(o.end=1,(o.k==="bubble"?t.eng.over:t.eng.scene).remove(o.m),this.stun(o.p,o.k==="bubble"?"bubble":"slip",o.k==="bubble"?2.3:1.6),t.hud.cheer("Got "+(["max","dad","flap","pip"].includes(o.p.n)?"him!":"her!"),0,0))}this.fly.some(o=>o.end)&&(this.fly=this.fly.filter(o=>!o.end));let r=0,a=t.phase!=="ready";for(let o of this.P){let l=o.sw,c=this.dist(o);o.tm>0&&(o.tm-=e)<=0&&this.free(o),c>0&&r++;let h=o.goal+Math.sin(this.t*.45+o.ph)*1.1,u=a?t.phase==="end"?Math.max(1.5,t.v)*.9:t.cruise*(1+xo((h-c)*.035,-.17,.24)):0;o.st!=="ok"&&(u*=o.st==="bubble"?.12:o.st==="card"?.25:.35),o.v+=(u-o.v)*Math.min(1,e*2.6),l.boost=Math.max(0,Math.min(.25,(u/t.cruise-1.08)*3));let d=c<-.9&&c>-8;if(d&&l.lane===1&&l.mode==="swim"&&l.side(l.x<i.x?-1:1),l.off=d?(l.lane-1)*.62:0,a&&o.st==="ok"&&(o.think-=e)<0){o.think=.22+ch()*.2;let f=s.L.find(v=>!v.K.get&&!v.K.use&&!v.hit&&l.z-v.z>.4&&l.z-v.z<3.4&&Math.abs(v.x-l.x)<v.K.w+.4);f?f.k==="hurdle"?l.dive():f.K.top<.65?l.jump():l.side(l.lane===1?fi([-1,1]):1-l.lane):Math.abs(c)<2.6&&l.lane===i.lane?l.side(l.lane===1?fi([-1,1]):1-l.lane):!d&&ch()<.05&&l.side(fi([-1,1]));let g=this.P.find(v=>v!==o&&Math.abs(v.sw.z-l.z)<1.7&&v.sw.lane===l.lane);g&&l.z>g.sw.z&&(o.goal=Math.max(o.K.lo,o.goal-.5))}l.update(e,o.v),o.st==="bubble"&&(l.y+=(1+Math.sin(this.t*3)*.08-l.y)*Math.min(1,e*5),o.a.root.position.y=l.y,o.a.roll=this.t*1.4,o.bub.position.set(l.x,l.y+.1,l.z),o.bub.scale.setScalar(1.7*o.a.size)),o.st==="ok"&&!o.a.talk&&o.a.wantGog("on"),a&&Math.abs(c)<.95&&Math.abs(l.x-i.x)<.72&&Math.abs(l.y-i.y)<.5&&!(o.bumped>this.t)&&(o.bumped=this.t+1.2,t.audio.sfx("bump"),t.rig.shake=.35,t.bits.splash((l.x+i.x)/2,i.z-.3,16,1.1,.05,-2),l.side(l.x<i.x?-1:1)||l.side(l.x<i.x?1:-1),t.v*=.82)}if(a&&t.phase!=="end"){let o=r+1;if(o!==this.rank){let l=o<this.rank;this.rank=o,t.hud.place(o,l),l&&t.audio.sfx("pass"),this.t-this.told>9&&!t.audio.busy&&t.cur&&!t.cur.q&&(this.told=this.t,t.audio.say(`You are in ${P1[o-1]} place!`,{who:"flap",opt:1}))}else this.shown||(this.shown=1,t.hud.place(o));t.hud.pack(this.P.map(l=>this.dist(l))),this.item&&(this.gt+=e,this.gt>3&&!t.hud.seen.item&&t.hud.tip("item","Tap the item to use it!"))}if(t.phase==="out"){t.outT-=e;let o=Math.ceil(t.outT-.4);o!==this.lastN&&o>0&&o<=3&&(this.lastN=o,t.hud.cheer(String(o),0,0),t.audio.sfx("count")),t.outT<=0&&(t.phase="go",i.a.swimTo=1,i.rest(),i.boost=.9,t.hud.card(null),t.hud.cheer("Go!",0,0))}}dispose(){for(let e of this.P)e.bub&&this.r.eng.over.remove(e.bub),this.r.eng.scene.remove(e.a.root),e.a.wantGog("up"),this.r.friends.free[e.n].push(e.a);for(let e of this.fly)(e.k==="bubble"?this.r.eng.over:this.r.eng.scene).remove(e.m);this.r.hud.racers(null),this.r.hud.item(null),this.r.hud.card(null)}},vo=class{constructor(e){this.c=e}start(e){this.r=e;let t=this.c,i=e.field;this.z0=e.sw.z-(e.audio.dur(t.q,"flap")+1.5)*e.cruise;let s=38;this.z1=this.z0-s,e.hud.banner({q:t.q,by:"flap",rule:1}),e.audio.sfx("sign"),e.audio.say(t.q,{who:"flap",now:1}),this.sg=[-1,1].map(o=>{let l=Mt("rule");return l.position.set(o*2.35,0,this.z0),e.eng.scene.add(l),l}),this.f=e.friends.make({c:"flap",ride:"ring2",pose:"whistle",sc:1.05},2,e.sw.z-24),this.f.ry=-.4,this.f.goal={x:1.95,d:4.6};let r=o=>this.z0-o,a=(o,l,c=0)=>i.add("shell",o,l,{y:c});if(t.ban==="up")[7,20,32].forEach((o,l)=>{let c=[2,0,1][l];[0,1,2].forEach(h=>{h!==c&&i.add("log",h,r(o))});for(let h=-2;h<=2;h++)a(1,r(o+5+h*1.3),1.25-h*h*.16)});else if(t.ban==="dive"){[9,26].forEach(o=>[0,1,2].forEach(l=>i.add("log",l,r(o))));for(let o of[15,32])for(let l=-2;l<=2;l++)a(1,r(o+l*1.3),-1.25+l*l*.1)}else if(t.ban==="side"){[10,25].forEach(o=>[0,1,2].forEach(l=>i.add("log",l,r(o))));for(let o=0;o<12;o++)a(Math.floor(o/3)*2%3,r(3+o*2.7))}else{let o=1;for(let l=4,c=0;l<s-2;l+=1.7,c++)c%5===4&&(o=xo(o+fi([-1,1]),0,2),l+=1.5),[0,1,2].forEach(h=>{h!==o&&a(h,r(l))})}}get inside(){let e=this.r.sw.z;return e<this.z0&&e>this.z1}saw(e){!this.done&&this.inside&&e===this.c.ban&&(this.bad=1,this.r.race.foul(this.c.f),this.r.log.push({q:this.c,ok:!1,call:1}),this.end())}update(){let e=this.r,t=e.sw.z;if(!this.in&&t<this.z0){this.in=1,e.hud.cheer("Follow the rule!",0,0);let i=e.race?.P.find(s=>s.n==="max");i&&this.c.ban==="up"&&!e.race.maxFoul&&Math.abs(e.race.dist(i))<12&&(e.race.maxFoul=1,this.mx=i,this.mt=1.6)}this.mx&&(this.mt-=.016)<0&&(this.mx.sw.jump(),e.race.cardRival(this.mx),e.audio.say("Max jumped! Yellow card for Max!",{who:"flap",opt:1}),this.mx=null),t<=this.z1&&(e.log.push({q:this.c,ok:!0,call:1}),e.audio.sfx("nice"),e.add(5),e.hud.cheer("Fair play!",0,5),this.end())}end(){this.done=!0,this.stop()}again(){this.r.audio.say(this.c.q,{who:"flap"})}stop(){if(this.done=!0,this.f&&(this.f.goal=null,this.f.bye=1,this.f=null),this.sg){let e=this.sg,t=this.r.eng;setTimeout(()=>e.forEach(i=>t.scene.remove(i)),2500),this.sg=null}this.r.hud.fade(.4)}};var Bg=n=>typeof n=="string"?n.replace(/’/g,"'"):n,yo=n=>{for(let e of["q","a","f","s","cue"])n[e]&&(n[e]=Bg(n[e]));return n.w&&(n.w=n.w.map(Bg)),n},Zs=n=>{if(!ln[n])throw new Error("No picture: "+n);return ln[n]},k=(n,e,t,i,s={})=>yo(s.pic?{k:"G",d:n,q:e,...s,pic:1,a:Zs(t),w:i.map(Zs),names:Object.fromEntries([t,...i].map(r=>[Zs(r),r])),ans:t}:{k:"G",d:n,q:e,a:t,w:i,...s}),rt=(n,e,t,i={})=>yo({k:"P",d:n,q:e,who:t.map(s=>s.hold?{...s,hold:Zs(s.hold)}:s),f:e,...i}),Ri=(n,e,t,i,s,r={})=>yo({k:"C",d:n,by:e,q:t,want:Object.fromEntries(Object.entries(i).map(([a,o])=>[Zs(a),o])),no:s.map(Zs),names:Object.fromEntries([...Object.keys(i),...s].map(a=>[Zs(a),a])),f:"Thank you! That looks yummy!",fby:e,...r}),Vt=(n,e,t,i,s=[],r={})=>yo({k:"B",d:n,by:e,cue:t,q:t,s:i,a:i,x:s,...r}),ls=(n,e,t,i,s,r={})=>yo({k:"W",d:n,scene:e,q:t,a:i,w:s,...r}),_e=(n,e,t,i={})=>({c:n,ride:e,cap:t,...i});var zg=[k(1,"You wear {} to see clearly underwater.","goggles",["a towel","flip-flops"]),k(1,"After swimming, dry yourself with {}.","a towel",["a whistle","some ice"]),k(1,"It's very sunny! Put some {} on your skin.","sunscreen",["soup","sand"]),k(1,"Coach Olive blows her {} to start the race.","whistle",["nose","soup"]),k(1,"I'm thirsty. Where is my water {}?","bottle",["balloon","slide"]),k(1,"You need a {} to open your locker.","key",["cookie","duck"]),k(1,"You wear it on your head.","cap",["flip-flops","backpack"],{pic:1,f:"You wear a cap on your head."}),k(2,"The ground is hot! What do you wear on your feet?","flip-flops",["goggles","gloves"],{pic:1,f:"You wear flip-flops on your feet."}),k(2,"Bean can't swim well yet. What helps her float?","A life jacket",["A hammer","A heavy bag"],{f:"A life jacket helps her float."}),k(2,"What should you do right before you get in the pool?","Take a shower.",["Take a nap.","Take a bus."],{f:"Take a shower before you get in the pool."}),k(2,"Your hair is wet. What do you need?","A hair dryer",["A hairy spider","A fish tank"],{f:"You need a hair dryer."}),k(2,"Which one do you NOT need at the pool?","skis",["goggles","sunscreen"],{pic:1,f:"You don't need skis at the pool."}),k(2,"Put your wet swimsuit in a {} bag.","plastic",["sleeping","tea"]),k(2,"Goggles are for your eyes, and a swim cap is for your {}.","head",["knees","teeth"]),k(2,"Look! I brought my winter coat to the pool!","It's summer, Dad!",["You're welcome, Dad!","Good night, Dad!"],{by:"dad"}),k(2,"It rings loudly and wakes you up in the morning.","alarm clock",["bed","toothbrush"],{pic:1,f:"An alarm clock wakes you up in the morning."}),k(3,"My goggles are too loose. What should I do?","Make them tighter.",["Make them wetter.","Eat them slowly."],{f:"Your goggles are loose, so make them tighter."}),k(3,"The floor is slippery. What should you do?","Walk slowly.",["Run fast.","Jump high."],{f:"The floor is slippery, so walk slowly."}),k(3,"If you forget your towel, you will {}.","stay wet",["win the race","fly home"]),k(3,"Sunscreen protects your skin from the {}.","sun",["fish","soap"]),k(3,"This swimsuit is too small for me. I need a {} one.","bigger",["smaller","slower"]),k(3,"Life jackets aren't toys. They keep you {}.","safe",["hungry","sleepy"]),k(3,"How long should we warm up before swimming?","For ten minutes.",["At ten o'clock.","With ten ducks."],{f:"We should warm up for ten minutes."}),k(4,"Pip packed everything except his goggles. What did he leave at home?","His goggles",["Everything","His bag"],{f:"He left his goggles at home."}),k(4,"Miso is shaking, and her lips are blue. How does she feel?","She is cold.",["She is bored.","She is full."],{f:"Miso is shaking because she is cold."}),k(4,"Don't forget {} your towel tomorrow.","to bring",["bringing","brought"]),k(4,"Which one is true?","Goggles keep water out of your eyes.",["Flip-flops help you swim faster.","A swim cap makes you invisible."],{f:"Goggles keep water out of your eyes."}),k(4,"I packed my bag {} I went to bed.","before",["under","between"]),k(5,"The pool opens at nine. It's eight thirty now. How long do we have to wait?","Thirty minutes",["Nine hours","Eight days"],{f:"We have to wait thirty minutes."}),k(5,"If your ears hurt underwater, you should {}.","come up slowly",["go down deeper","start singing"]),k(5,"I've already packed my swimsuit, so I don't need to pack it {}.","again",["never","yesterday"]),k(5,"Dad packed so many hot dogs that {}.","his bag wouldn't close",["his bag was empty","his bag was very light"])],Gg=[rt(1,"Swim to the puppy on the yellow duck.",[_e("bean","duck"),_e("bean","ring"),_e("miso","duck")]),rt(1,"Find the one who is wearing a green cap.",[_e("miso","ring","green",{gog:""}),_e("miso","ring","pink",{gog:""}),_e("ollie","ring","red",{gog:""})]),rt(1,"Mr. Flap is a penguin. Where is he?",[_e("flap","ring"),_e("max","ring2"),_e("ollie","ring")],{f:"Here he is! Mr. Flap is a penguin."}),rt(1,"Dad is holding an ice cream cone.",[_e("dad","ring",null,{hold:"ice cream"}),_e("dad","ring",null,{hold:"hot dog"}),_e("bean","ring",null,{hold:"ice cream"})]),rt(1,"Swim to Dad. He looks sad today.",[_e("dad","ring",null,{mood:"sad"}),_e("dad","ring",null,{mood:"happy"}),_e("ollie","ring",null,{mood:"happy"})]),rt(2,"Swim to the tallest one.",[_e("dad","raft"),_e("bean","raft"),_e("miso","raft")]),rt(2,"Dad is holding a banana, not a hot dog.",[_e("dad","ring",null,{hold:"banana"}),_e("dad","ring",null,{hold:"hot dog"}),_e("dad","ring",null,{hold:"ice cream"})]),rt(2,"The kitten isn't happy. She is very angry!",[_e("miso","ring",null,{mood:"angry"}),_e("miso","ring",null,{mood:"happy"}),_e("bean","duck",null,{mood:"angry"})]),rt(2,"Swim to the otter on the pink flamingo.",[_e("ollie","flamingo"),_e("ollie","duck"),_e("flap","flamingo")]),rt(2,"This puppy has a blue cap and a balloon.",[_e("bean","ring","blue",{hold:"balloon",gog:""}),_e("bean","ring","red",{hold:"balloon",gog:""}),_e("bean","ring","blue",{hold:"banana",gog:""})]),rt(2,"Someone is waving at you. Swim to her!",[_e("ollie","raft",null,{pose:"wave",mood:"happy"}),_e("ollie","raft",null,{pose:"sad",mood:"sad"}),_e("ollie","raft",null,{pose:"idle"})]),rt(3,"Max is wearing a red cap, but he isn't holding anything.",[_e("max","ring","red",{gog:""}),_e("max","ring","red",{hold:"banana",gog:""}),_e("max","ring","blue",{gog:""})]),rt(3,"Not the one on the duck. Not the one on the flamingo. Swim to the other one!",[_e("miso","ring"),_e("bean","duck"),_e("max","flamingo")]),rt(3,"The raccoon with the pizza looks surprised.",[_e("max","ring",null,{hold:"pizza",mood:"wow"}),_e("max","ring",null,{hold:"pizza",mood:"smug"}),_e("miso","ring",null,{mood:"wow"})]),rt(3,"She has an umbrella because she is afraid of the rain.",[_e("miso","ring",null,{hold:"umbrella",mood:"sad"}),_e("miso","ring",null,{hold:"fish",mood:"sad"}),_e("miso","ring",null,{hold:"ball"})]),rt(3,"Everyone is jumping except one. Swim to the one who is standing still.",[_e("bean","raft",null,{pose:"idle"}),_e("miso","raft",null,{pose:"cheer"}),_e("dad","raft",null,{pose:"cheer"})]),rt(4,"The coach is holding something you can read.",[_e("ollie","ring",null,{hold:"book"}),_e("ollie","ring",null,{hold:"pizza"}),_e("ollie","ring",null,{hold:"ball"})],{f:"You can read a book."}),rt(4,"She is holding something cold and sweet.",[_e("bean","ring",null,{hold:"ice cream"}),_e("bean","ring",null,{hold:"soup"}),_e("bean","ring",null,{hold:"lemon"})],{f:"Ice cream is cold and sweet."}),rt(4,"Mr. Flap is holding something that tells you the time.",[_e("flap","ring",null,{hold:"alarm clock"}),_e("flap","ring",null,{hold:"trophy"}),_e("flap","ring",null,{hold:"balloon"})],{f:"A clock tells you the time."}),rt(4,"Both raccoons have blue caps, but only one is smiling. Find him!",[_e("max","ring","blue",{mood:"happy",gog:""}),_e("max","ring","blue",{mood:"angry",gog:""}),_e("miso","ring","red",{mood:"happy",gog:""})],{f:"This raccoon has a blue cap, and he is smiling."}),rt(3,"Don't go to the puppy with the apple. Go to the one with the yellow fruit.",[_e("bean","ring",null,{hold:"banana"}),_e("bean","ring",null,{hold:"apple"}),_e("bean","ring",null,{hold:"grapes"})],{f:"A banana is a yellow fruit."}),rt(5,"She is neither the tallest nor the shortest.",[_e("ollie","raft"),_e("dad","raft"),_e("bean","raft")],{f:"Olive is neither the tallest nor the shortest."}),k(2,"What does Max look like?","He has a striped tail.",["He likes pizza.","He is at school."],{f:"Max has a striped tail."}),k(2,"Bean is little, and her ears are {}.","floppy",["salty","noisy"]),k(3,"Dad is very tall, but his legs are {}.","short",["late","sour"]),k(3,"Who is that boy over there?","He's my brother.",["It's Tuesday.","It's under the desk."],{f:"He's my brother."}),k(4,"What does Miso like?","She likes warm water.",["She looks tired.","She is a kitten."],{f:"Miso likes warm water."}),k(4,"Olive is taller than Pip, and Dad is taller than Olive. Who is the tallest?","Dad",["Olive","Pip"],{f:"Dad is the tallest of the three."}),k(5,"Max is as tall as Pip. What does that mean?","They are the same height.",["Max is taller.","Pip is taller."],{f:"Max and Pip are the same height."})],Hg=[Ri(1,"dad","I'd like two hot dogs and a glass of milk, please.",{"hot dog":2,milk:1},["hamburger","banana","juice"]),Ri(1,"bean","Can I have an apple and two strawberries, please?",{apple:1,strawberry:2},["banana","orange","grapes"]),Ri(1,"miso","I'd like three fish, please.",{fish:3},["shrimp","cheese","carrot"]),Ri(2,"ollie","I need a banana, a lemon, and some grapes.",{banana:1,lemon:1,grapes:1},["corn","peach","egg"]),Ri(2,"bean","I'm thirsty, not hungry. Two juices, please!",{juice:2},["cookie","bread","pizza"]),Ri(2,"dad","It's Bean's birthday! We need a cake and three balloons.",{"birthday cake":1,balloon:3},["lemon","broccoli","umbrella"],{f:"Thank you! Happy birthday, Bean!"}),Ri(3,"miso","I don't like sweet things. I'll have a sandwich and some soup.",{sandwich:1,soup:1},["cake","candy","donut"]),Ri(3,"ollie","I need two carrots. Oh, and some corn, too!",{carrot:2,corn:1},["potato","banana","broccoli"]),Ri(3,"bean","I'm making a fruit salad. I need an orange, a peach, and two bananas.",{orange:1,peach:1,banana:2},["egg","cheese","broccoli"],{f:"Thank you! My fruit salad is ready!"}),Ri(3,"max","I want a hamburger, but no fries. And I want two donuts, please.",{hamburger:1,donut:2},["fries","hot dog","cookie"]),Ri(4,"dad","Get something for each of us: an egg for Bean, a fish for Miso, and a pizza for me.",{egg:1,fish:1,pizza:1},["bread","shrimp","hot dog"]),Ri(4,"miso","It's cold today. I want something hot to drink and a bowl of noodles.",{tea:1,noodles:1},["juice","bread","ice cream"]),Ri(5,"dad","Bean has two cookies. I want one more than Bean!",{cookie:3},["donut","candy","chocolate"],{f:"Three cookies! That is one more than two."}),Ri(5,"max","I'd like anything but vegetables. Two slices of cake will do.",{cake:2},["carrot","corn","broccoli"]),k(1,"Excuse me. {} I have some water, please?","Can",["Do","Am"]),k(1,"What would you like to eat?","I'd like a sandwich.",["I like my sister.","I'm seven years old."],{by:"miso",f:"I'd like a sandwich."}),k(2,"How much is this hot dog?","It's two dollars.",["It's two o'clock.","It has two legs."],{by:"dad",f:"It's two dollars."}),k(2,"This soup is very hot. {} before you eat it.","Blow on it",["Sit on it","Jump in it"]),k(2,"Would you like some more?","No, thanks. I'm full.",["No, thanks. I'm a spoon.","Yes, I was."],{by:"dad",f:"No, thanks. I'm full."}),k(3,"We ate all the cookies. There are {} left.","none",["many","three"]),k(3,"Lemons taste {}.","sour",["loud","round"]),k(3,"Give me a hamburger! Now!","Say “please,” Max.",["Say “goodbye,” Max.","You're welcome, Max."],{by:"max",f:"Say “please,” Max."}),k(3,"How many hot dogs did you eat?","Only five!",["Five years ago!","At five!"],{by:"bean",f:"I only ate five hot dogs!"}),k(4,"There is too {} salt in the soup.","much",["many","few"]),k(4,"I had a big lunch, {} I am still hungry.","but",["because","or"]),k(4,"Which snack is the healthiest?","An apple",["A donut","A candy bar"],{f:"An apple is the healthiest snack."}),k(5,"Dad was so hungry that he {}.","ate the whole pizza",["gave away his pizza","forgot about lunch"]),k(5,"Our rule: Rest for thirty minutes after lunch. Lunch ended at one. When can you swim?","At one thirty",["At noon","At one ten"],{f:"You can swim at one thirty."})],Vg=[Vt(1,"dad","Dad wants to know the time. What does he ask?","Do you know the time?",["are"]),Vt(1,"dad","Dad is sinking! What does he shout?","Can you help me, please?",["does"]),Vt(1,"miso","Miso is happy with the new pool. What does she say?","The water is warm!",["are","be"]),Vt(1,"ollie","Coach Olive is proud of you. What does she say?","I am proud of you!",["is"]),Vt(2,"miso","Miso forgot her goggles. What does she ask?","Can I borrow your goggles?",["am"]),Vt(2,"miso","The water is too cold for Miso. What does she say?","My feet are freezing!",["is","be"]),Vt(2,"pip","Pip is late for class. What does he say?","I'm sorry I'm late.",["am"]),Vt(2,"max","Max is showing off. What does he say?","I am faster than you.",["is"]),Vt(2,"ollie","The race will start soon. What does Olive ask?","Are you ready to swim?",["is"]),Vt(3,"bean","Bean is hungry. What does she ask?","When can we eat lunch?",["eats"]),Vt(3,"ollie","Pip is running by the pool. What does Olive say?","Please don't run near the pool.",["running"]),Vt(3,"miso","The lesson was great. What does Miso say?","That was a lot of fun!",["were"]),Vt(3,"bean","Bean loves the way you swim. What does she say?","You are my favorite swimmer!",["is"]),Vt(3,"ollie","Dad is sinking again! What does Olive shout?","Don't worry! I've got you!",["am"]),Vt(4,"bean","Bean can't find her toy duck. What does she ask?","Have you seen my duck?",["see"]),Vt(4,"dad","Dad ate five hot dogs. What does he say?","My stomach hurts a little.",["hurting"]),Vt(4,"pip","You didn't hear the coach. What do you say?","Could you say that again, please?",["said"]),Vt(4,"ollie","It's raining hard. What does Olive say?","The race will have to wait.",["are"]),Vt(5,"pip","Max dropped his sandwich. What does Pip say?","Would you like some of mine?",["am"]),Vt(5,"miso","Miso swims better every day. What does she say?","I used to be afraid of water.",["being"]),k(1,"Which one is right?","I can swim.",["I can swims.","I swim can."],{f:"I can swim."}),k(1,"Which one is right?","She is my friend.",["She my friend is.","She are my friend."],{f:"She is my friend."}),k(2,"Which question is right?","Do you like swimming?",["Are you like swimming?","Does you like swimming?"],{f:"Do you like swimming?"}),k(2,"Which one is right?","There are two ducks.",["There is two ducks.","There are two duck."],{f:"There are two ducks."}),k(3,"Which one is right?","He doesn’t like carrots.",["He don’t like carrots.","He doesn’t likes carrots."],{f:"He doesn’t like carrots."}),k(3,"Which question is right?","Where did you go?",["Where you went?","Where did you went?"],{f:"Where did you go?"}),k(4,"Which one is right?","I was reading when you called.",["I am reading when you called.","I was read when you called."],{f:"I was reading when you called."}),k(4,"Which one is right?","She told me to wait.",["She told me waiting.","She said me to wait."],{f:"She told me to wait."}),k(5,"Which question is right?","Do you know where he is?",["Do you know where is he?","Do you know he is where?"],{f:"Do you know where he is?"})],Wg=[[{k:"left",q:"Reach with your left arm!",no:"Left arm!"},{k:"right",q:"Now, reach with your right arm!",no:"Right arm!"},{k:"left",q:"Left arm again!",no:"Left!"},{k:"tap",q:"Kick your legs!",no:"Kick!"},{k:"dive",q:"Put your face in the water!",no:"Face down!"},{k:"up",q:"Turn your head and breathe!",no:"Breathe!"}],[{k:"right",q:"Stretch your right arm!",no:"Right arm!"},{k:"left",q:"Stretch the other arm!",no:"The other one!"},{k:"tap",q:"Your legs are sleeping. Wake them up!",no:"Kick!"},{k:"up",q:"You need some air!",no:"Breathe!"},{k:"dive",q:"Look down at the bottom!",no:"Look down!"},{k:"right",q:"Not your left arm. The other one!",no:"Right arm!"},{k:"tap",q:"Kick, kick, kick!",no:"Kick!"}],[{k:"up",q:"Come up and breathe in!",no:"Breathe!"},{k:"dive",q:"Blow bubbles in the water!",no:"Face down!"},{k:"left",q:"Pull the water with your left hand!",no:"Left!"},{k:"right",q:"Do the same with your right hand!",no:"Right!"},{k:"tap",q:"Make a big splash with your feet!",no:"Kick!"},{k:"left",q:"Your right arm is tired. Use the other one!",no:"Left arm!"},{k:"tap",q:"Don't stop kicking!",no:"Kick!"},{k:"up",q:"Don't forget to breathe!",no:"Breathe!"}]],qg=[k(1,"Kick with your {}.","legs",["ears","teeth"]),k(1,"When you swim, turn your head to {}.","breathe",["sing","sleep"]),k(1,"A fish can breathe underwater, but you {}.","can't",["can","aren't"]),k(2,"Slow down! You are swimming too {}.","fast",["slowly","late"]),k(2,"What do you do with your arms when you swim?","Pull the water back.",["Listen to the water.","Drink the water."],{f:"Pull the water back with your arms."}),k(2,"How often do you practice?","Every day",["In the pool","With my dad"],{f:"I practice every day."}),k(2,"First, put on your goggles. Then, {}.","get in the water",["eat your goggles","go to bed"]),k(2,"Your {} are at the ends of your arms.","hands",["feet","knees"]),k(3,"Don't hold your breath too long. You need {}.","air",["juice","socks"]),k(3,"Pip swims {} than he did yesterday.","better",["good","best"]),k(3,"I am out of breath! What do I need?","You need a short rest.",["You need a long race.","You need a new hat."],{by:"dad",f:"You need a short rest."}),k(3,"Keep your body straight, like a {}.","pencil",["banana","snail"],{pic:1,f:"Keep your body straight, like a pencil."}),k(3,"Practice makes you {}.","better",["greener","shorter"]),k(4,"She is a beautiful swimmer. She swims {}.","beautifully",["beautiful","beauty"]),k(4,"Stretch {} you swim, or your legs might hurt.","before",["during","but"]),k(4,"Pip kept trying, {} he was very tired.","even though",["so that","because of"]),k(4,"What happens if you breathe in underwater?","Water goes up your nose.",["You become a fish.","You swim faster."],{f:"If you breathe in underwater, water goes up your nose."}),k(5,"The harder you kick, the {} you go.","faster",["fastest","fast"]),k(5,"Pip finally learned the freestyle. “Finally” means it {}.","took a long time",["was very easy","never happened"])];var Xg=[ls(1,"slip","What happened to Dad?","He slipped on a banana.",["He ate a banana.","He bought a banana."],{f:"Dad slipped on a banana."}),ls(2,"gull","What did the bird do?","It stole Dad's hot dog.",["It cooked Dad's hot dog.","It gave Dad a hot dog."],{f:"The bird stole Dad's hot dog."}),ls(2,"early","Who jumped first?","Dad did.",["Bean did.","Miso did."],{f:"Dad jumped first."}),ls(3,"icecream","Why did Bean smile again?","Miso gave her ice cream.",["She found her duck.","Miso gave her a book."],{f:"Bean smiled again because Miso gave her ice cream."}),ls(3,"push","Why did Max get a yellow card?","He pushed Miso.",["He ate too much.","He forgot his cap."],{f:"Max got a yellow card because he pushed Miso."}),ls(4,"backward","What was Max doing when he fell in?","He was walking backward.",["He was eating a pizza.","He was sleeping."],{f:"Max was walking backward when he fell in."}),ls(4,"boo","Why did Dad fall into the pool?","Bean surprised him.",["Bean pushed him.","He was too sleepy."],{f:"Dad fell into the pool because Bean surprised him."}),ls(3,"balls","How many balls did Dad drop?","He dropped two.",["He dropped all three.","He dropped none."],{f:"Dad had three balls, but he dropped two."}),k(1,"Yesterday, we {} to the pool.","went",["go","going"]),k(1,"What did you eat for breakfast?","I ate some toast.",["I am eating toast.","I will eat toast."],{f:"I ate some toast."}),k(2,"Dad {} asleep on the beach chair last night.","fell",["fall","falling"]),k(2,"Did you brush your teeth?","Yes, I did.",["Yes, I do it.","Yes, I am."],{by:"dad",f:"Yes, I did."}),k(2,"Oh no! Who broke my goggles?","I didn't do it!",["I don't like it!","I can't see it!"],{by:"miso",f:"I didn't do it!"}),k(2,"Bean lost her duck, and she {} for an hour.","cried",["cry","cries"]),k(2,"The gull flew away {} the hot dog.","with",["under","at"]),k(3,"I was thirsty, so I {} two bottles of water.","drank",["drink","drunk"]),k(3,"When Pip opened the box, a frog {} out!","jumped",["jumps","jumping"]),k(3,"First, Dad climbed the ladder. What happened next?","He jumped off.",["He bought a ladder.","He is a dad."],{f:"Dad climbed the ladder, and then he jumped off."}),k(3,"Miso washed her cap yesterday. Now, it is {}.","clean",["dirty","hungry"]),k(3,"How was your swimming lesson?","It was fun but hard.",["It is at the pool.","It will rain soon."],{by:"dad",f:"It was fun but hard."}),k(4,"I was taking a shower when the phone {}.","rang",["ring","was rung"]),k(4,"Dad put on two different socks because he was {}.","in a hurry",["in a pool","in a box"]),k(4,"Max said he was not scared, but his legs were shaking. How did Max feel?","He was scared.",["He was sleepy.","He was proud."],{f:"Max was scared, but he tried to hide it."}),k(4,"The snack bar was closed, so we {}.","went home hungry",["ate a big lunch there","bought three pizzas there"]),k(5,"By the time we got to the pool, the race {}.","had already started",["already starts","will start soon"]),k(5,"If Dad had looked down, he would have {} the banana.","seen",["see","saw"]),k(5,"Nobody told Bean about the surprise party. What does that mean?","Bean didn't know.",["Bean told everyone.","Bean planned it."],{f:"Bean didn't know about the surprise party."})],ot=(n={})=>({c:"bean",ride:"raft",pose:"idle",...n}),jg=[rt(1,"Bean is in the box.",[ot({at:[0,.03,0],props:[["box",0,.12,0]]}),ot({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ot({at:[.34,0,.1],props:[["box",-.25,.12,-.1,0,.85]]})]),rt(1,"Bean is on the box.",[ot({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ot({at:[0,.03,0],props:[["box",0,.12,0]]}),ot({at:[.36,0,.1],props:[["crate",-.25,.12,-.1,0,.85]]})]),rt(1,"Bean is under the umbrella.",[ot({at:[.05,0,.28],props:[["shade",0,.1,-.15,0,.82]]}),ot({at:[0,0,.15],hold:"ball"}),ot({at:[0,.03,0],props:[["basket",0,.12,0,0,1.05]]})]),rt(2,"Bean is behind the box. You can only see her head.",[ot({at:[0,0,-.38],props:[["crate",0,.12,.2,0,.92]]}),ot({at:[0,0,.38],props:[["crate",0,.12,-.25,0,.92]]}),ot({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]})]),rt(2,"Bean is between two balls.",[ot({at:[0,0,.1],props:[["ball",-.45,.42,.1,0,.8],["ball",.45,.42,.1,1,.8]]}),ot({at:[.35,0,.1],props:[["ball",-.4,.42,.1,0,.8],["ball",-.05,.42,-.35,1,.8]]}),ot({at:[-.3,0,.1],props:[["ball",.35,.42,.1,0,.8]]})]),rt(2,"Bean is in front of the box.",[ot({at:[0,0,.38],props:[["crate",0,.12,-.25,0,.92]]}),ot({at:[0,0,-.38],props:[["crate",0,.12,.2,0,.92]]}),ot({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]})]),rt(3,"Bean is hiding in the basket, not in the box.",[ot({at:[0,.03,0],props:[["basket",0,.12,0,0,1.05]]}),ot({at:[0,.03,0],props:[["box",0,.12,0]]}),ot({at:[.34,0,.1],props:[["basket",-.25,.12,-.1,0,.85]]})]),rt(3,"Bean is next to the box, but she is not in it.",[ot({at:[.36,0,.1],props:[["box",-.25,.12,-.1,0,.85]]}),ot({at:[0,.03,0],props:[["box",0,.12,0]]}),ot({at:[.05,0,.28],props:[["shade",0,.1,-.15,0,.82]]})]),rt(3,"She is not on the box. She is not in the box. She is behind it!",[ot({at:[0,0,-.38],props:[["crate",0,.12,.2,0,.92]]}),ot({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ot({at:[0,.03,0],props:[["box",0,.12,0]]})]),rt(4,"Bean found a cool place out of the sun.",[ot({at:[.05,0,.28],props:[["shade",0,.1,-.15,0,.82]]}),ot({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ot({at:[0,0,.1],props:[["ball",-.45,.42,.1,0,.8],["ball",.45,.42,.1,1,.8]]})],{f:"It is cool under the umbrella."}),rt(4,"Bean is using the box as a chair.",[ot({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ot({at:[0,0,-.38],props:[["crate",0,.12,.2,0,.92]]}),ot({at:[0,.03,0],props:[["box",0,.12,0]]})],{f:"Bean is sitting on the box."}),k(1,"The fish are {} the water.","in",["on top of","between"]),k(1,"Where is your cap?","It's on my head.",["It's my favorite.","It's noon."],{by:"miso",f:"It's on my head."}),k(2,"The boat goes {} the bridge.","under",["between","on"]),k(2,"Where does Dad keep his hot dogs?","In the fridge",["In the morning","With ketchup"],{f:"Dad keeps his hot dogs in the fridge."}),k(2,"Bean is hiding. Where should we {} for her?","look",["sneeze","cook"]),k(2,"The snack bar is next {} the pool.","to",["of","in"]),k(3,"Go straight and turn {} at the big tree.","left",["late","light"]),k(3,"The towel fell {} the chair.","off",["up","at"]),k(3,"Dad looked everywhere, but he {} find Bean.","couldn't",["can","could"]),k(3,"The lifeguard sits high up so she can {}.","see everyone",["sleep better","swim faster"],{f:"The lifeguard sits high up so she can see everyone."}),k(4,"Swim {} the pool, from one side to the other.","across",["during","since"]),k(4,"Bean is hiding somewhere high up. Where could she be?","Up in the tree",["Under the mat","In the sand"],{f:"She could be up in the tree."}),k(4,"Miso is standing in front of Pip, so Pip is {} Miso.","behind",["above","inside"]),k(5,"You can't see Bean, but her tail is sticking out of the basket. Where is she?","Inside the basket",["Far from the basket","Under the pool"],{f:"Bean is inside the basket."}),k(5,"The shower room is opposite the lockers. It is {} the lockers.","across from",["on top of","far below"])],Kg=[k(1,"Why are you eating ice cream?","Because it's hot today.",["Because it's a chair.","Because I'm asleep."],{by:"bean",f:"I'm eating ice cream because it's hot today."}),k(1,"Why are you crying, Bean?","I lost my duck.",["I have a duck.","I like ducks."],{by:"dad",f:"I'm crying because I lost my duck."}),k(1,"Dad can't swim today because he is {}.","sick",["a dad","swimming"]),k(2,"Why do we wear swim caps?","To keep hair out of the water",["To look like an egg","To carry our lunch"],{by:"bean",f:"We wear swim caps to keep hair out of the water."}),k(2,"Why did you run?","Because I was late",["Because I was asleep","Because it was slow"],{by:"dad",f:"I ran because I was late."}),k(2,"It's raining, {} let's stay inside.","so",["but","or"]),k(2,"I can't open the door because I don't have the {}.","key",["soap","spoon"]),k(2,"Why does Dad always sink?","He forgets to kick.",["He never sinks.","He is on the grass."],{by:"bean",f:"Dad always sinks because he forgets to kick."}),k(2,"Why is the penguin wearing a whistle?","He is the referee.",["He is a whistle.","He is very cold."],{by:"bean",f:"He is wearing a whistle because he is the referee."}),k(3,"Why can't fish close their eyes?","They have no eyelids.",["They have no tails.","They have no beds."],{by:"bean",f:"Fish can't close their eyes because they have no eyelids."}),k(3,"Why do ducks stay dry in the water?","Their feathers are oily.",["They have umbrellas.","They swim in milk."],{by:"bean",f:"Ducks stay dry because their feathers are oily."}),k(3,"The water is deep here, so {}.","stay with a grown-up",["swim alone","take off your life jacket"],{f:"The water is deep here, so stay with a grown-up."}),k(3,"Dad is wearing sunglasses because {}.","it's too bright",["it's too dark","it's too quiet"]),k(3,"I drank a lot of water because I was {}.","thirsty",["full","wet"]),k(3,"Why do we rest after lunch?","So our stomachs feel better",["So our lunch gets cold","So we can skip dinner"],{by:"bean",f:"We rest after lunch so our stomachs feel better."}),k(3,"Miso stopped swimming {} she was tired.","because",["so","but"]),k(4,"The pool was closed, so the kids were {}.","disappointed",["excited","delicious"]),k(4,"Why does the moon look bigger than a star?","It is much closer to us.",["It eats more food.","It is a lamp."],{by:"bean",f:"The moon looks bigger because it is much closer to us."}),k(4,"Bean speaks quietly {} the baby is sleeping.","because",["although","during"]),k(4,"Pip trained hard so that he {} win the race.","could",["didn't","was"]),k(4,"Although it was raining, {}.","we had a great time",["the ground was wet","there were clouds"]),k(4,"Why does wood float on water?","It is lighter than water.",["It is afraid of fish.","It is as heavy as a rock."],{by:"bean",f:"Wood floats because it is lighter than water."}),k(4,"We clapped {} Pip finished the race.","when",["during","or"]),k(5,"Dad brought two umbrellas in case {}.","he lost one",["he had no hands","it was sunny inside"],{f:"Dad brought two umbrellas in case he lost one."}),k(5,"Max lost the race because he looked back too many times. What should he do next time?","Keep looking ahead",["Look back more","Start later"],{f:"Max should keep looking ahead next time."}),k(5,"Unless you wear sunscreen, you {}.","will get a sunburn",["won't get a sunburn","will be safe all day"]),k(3,"The ice melted. Why?","Someone left it in the sun.",["Someone put it in the freezer.","Someone painted it."],{by:"bean",f:"The ice melted because someone left it in the sun."})],Yg=[k(1,"Hi! Nice to meet you!","Nice to meet you, too!",["See you tomorrow!","You're welcome!"],{by:"ollie",f:"Nice to meet you, too!"}),k(1,"Thank you for your help!","You're welcome!",["I'm sorry!","Yes, please!"],{by:"bean",f:"You're welcome!"}),k(1,"I'm sorry I'm late.","That's okay.",["That's a clock.","Good night."],{by:"dad",f:"That's okay."}),k(1,"Can I sit here?","Sure, go ahead.",["Sure, I can sit.","It's a chair."],{by:"miso",f:"Sure, go ahead."}),k(1,"I won the race!","Congratulations!",["Get well soon!","Don't be sad!"],{by:"max",f:"Congratulations!"}),k(2,"I have a cold.","I hope you feel better soon.",["Wear a swimsuit.","Me, too. I like it."],{by:"miso",mood:"sad",f:"I hope you feel better soon."}),k(2,"Let's go to the snack bar!","Good idea! I'm hungry.",["No, it was yesterday.","Yes, it's a bar."],{by:"dad",f:"Good idea! I'm hungry."}),k(2,"Do you want to play with me?","I'd love to!",["I played a dog.","Yes, it is."],{by:"bean",f:"I'd love to!"}),k(2,"Whose towel is this?","It's mine.",["It's me.","It's wet water."],{by:"ollie",f:"It's mine."}),k(2,"How was the movie?","It was really funny.",["It's in the theater.","I will watch it."],{by:"miso",f:"It was really funny."}),k(2,"What's the matter?","My tooth hurts.",["It does not matter to fish.","It's half past two."],{by:"dad",f:"My tooth hurts."}),k(2,"See you tomorrow!","See you! Take care!",["I see a bee!","Tomorrow is a day!"],{by:"ollie",f:"See you! Take care!"}),k(3,"I can’t find my other flip-flop.","Let me help you look.",["You look like a flip-flop.","I have two feet."],{by:"dad",mood:"sad",f:"Let me help you look."}),k(3,"Would you like to come to my party?","Yes, I'd love to.",["Yes, I came.","Yes, I am a party."],{by:"bean",f:"Yes, I'd love to."}),k(3,"You're a really good swimmer!","Thank you! I practice a lot.",["No, you can't.","Swimming is water."],{by:"ollie",f:"Thank you! I practice a lot."}),k(3,"May I speak to your coach?","Just a moment, please.",["She speaks loudly.","Yes, I am a coach."],{by:"flap",f:"Just a moment, please."}),k(3,"I'm nervous about the race.","Don't worry. You'll do great.",["You should be late.","The race is a race."],{by:"miso",mood:"sad",f:"Don't worry. You'll do great."}),k(3,"What are you going to do this weekend?","I'm going to visit my grandma.",["I visited my grandma.","It is on Saturday."],{by:"ollie",f:"I'm going to visit my grandma."}),k(3,"Which cap do you like better, the red one or the blue one?","The blue one",["Yes, I do.","Two caps"],{by:"miso",f:"I like the blue one better."}),k(4,"Do you mind if I open the window?","Not at all. Go ahead.",["I opened it yesterday.","The window is glass."],{by:"miso",f:"Not at all. Go ahead."}),k(4,"I'm afraid I broke your goggles.","It's all right. Accidents happen.",["You're welcome.","I am afraid of goggles."],{by:"dad",mood:"sad",f:"It's all right. Accidents happen."}),k(4,"How long have you been swimming?","For two years",["Two meters long","At two years"],{by:"flap",f:"I've been swimming for two years."}),k(4,"I don't think we can win.","Let's try our best anyway.",["Yes, we already won.","Then I don't think."],{by:"miso",mood:"sad",f:"Let's try our best anyway."}),k(4,"Guess what! I have two tickets to the water park!","Really? Lucky you!",["Oh, that’s too bad.","I guess it is a park."],{by:"bean",f:"Really? Lucky you!"}),k(4,"Could you turn down the music?","Sorry, I'll do it right away.",["The music turned left.","Yes, I could sing."],{by:"flap",f:"Sorry, I'll do it right away."}),k(5,"I've got butterflies in my stomach.","Are you nervous?",["Did you eat them?","Are they yellow?"],{by:"dad",f:"“Butterflies in my stomach” means “I am nervous.”"}),k(5,"This race? It's a piece of cake!","You mean it’s very easy?",["Can I have a bite?","Is it your birthday?"],{by:"max",f:"“A piece of cake” means very easy."}),k(5,"You should have told me earlier!","I'm sorry. I forgot.",["I will be early.","You told me nothing."],{by:"ollie",f:"I'm sorry. I forgot."}),k(5,"You're on stage next. Break a leg, Pip!","Thanks! I’ll do my best!",["Ouch! That’s mean!","Call a doctor!"],{by:"ollie",f:"“Break a leg” means good luck."})],$g=[k(1,"What should you do when you hear the starting whistle?","Start swimming!",["Go to sleep!","Eat lunch!"],{by:"flap",f:"When you hear the starting whistle, start swimming!"}),k(1,"Ready, set, {}!","go",["no","so"],{by:"flap"}),k(1,"What is your name, swimmer?","My name is Pip.",["It is my cap.","I am fine, thank you."],{by:"flap",f:"My name is Pip."}),k(1,"Go, Pip, go! You can {} it!","do",["did","does"],{by:"bean"}),k(2,"Which lane are you in?","I'm in lane four.",["I'm four years old.","I'm in a hurry."],{by:"flap",f:"I'm in lane four."}),k(2,"First, second, {}!","third",["three","thirty"]),k(2,"Max splashed me in the face!","That's not fair!",["That's my face!","Good night, Max!"],{by:"miso",mood:"sad",f:"That's not fair!"}),k(2,"Don't look {}! Just keep swimming!","back",["book","bark"]),k(2,"Max is {} than us. Let's catch him!","faster",["fast","fastest"]),k(2,"Swimmers, take your {}!","places",["pizzas","naps"],{by:"flap"}),k(2,"Hey, puppy! You are too slow!","Just watch me!",["Good morning!","Thank you very much!"],{by:"max",mood:"smug",f:"Just watch me!"}),k(3,"If you break the rules, you will get a {} card.","yellow",["birthday","library"],{by:"flap"}),k(3,"The crowd is cheering. They are very {}.","excited",["bored","quiet"]),k(3,"Don't give up! You are {} there!","almost",["never","yesterday"]),k(3,"How do you feel before a race?","I feel a little nervous.",["I feel with my hands.","I look like a race."],{by:"bean",f:"I feel a little nervous."}),k(3,"The race is one hundred meters {}.","long",["tall","old"]),k(3,"Dad cheered so loudly that he lost his {}.","voice",["elbow","Monday"]),k(3,"Bean finished before Miso, and Miso finished before Max. Who came last?","Max",["Bean","Miso"],{f:"Max came last."}),k(3,"What will you do if you lose?","I'll shake hands and try again.",["I lost my hands.","I won yesterday."],{by:"ollie",f:"I'll shake hands and try again."}),k(4,"Two swimmers are in front of you. What place are you in?","Third",["Second","First"],{f:"You are in third place."}),k(4,"Max was winning {} he slipped.","until",["because of","during"]),k(4,"A winner must be fast and must also {} the rules.","follow",["break","swallow"]),k(4,"Pip was in last place, but he swam {} and passed two swimmers.","harder",["hardly","slower"]),k(4,"The race was a tie. What does that mean?","They finished together.",["Max wore a tie.","Nobody finished."],{f:"A tie means they finished together."}),k(5,"Max started before the whistle. That is called a {} start.","false",["funny","full"],{by:"flap"}),k(5,"Last time, it took thirty seconds. Today, you were two seconds faster. How long did it take today?","Twenty-eight seconds",["Thirty-two seconds","Two seconds"],{f:"It took twenty-eight seconds."}),k(5,"It doesn't matter if you win or lose, {} you do your best.","as long as",["as tall as","as soon as"]),k(5,"You passed the swimmer in second place. What place are you in now?","Second",["First","Third"],{f:"If you pass the second swimmer, you are in second place."})],Jg=[{d:1,q:"No jumping!",ban:"up",f:"You jumped!"},{d:1,q:"No diving here!",ban:"dive",f:"You dived!"},{d:2,q:"Stay in your lane!",ban:"side",f:"You changed lanes!"},{d:2,q:"Don't pick up any shells!",ban:"shell",f:"You took a shell!"},{d:3,q:"You may dive, but you may not jump.",ban:"up",f:"You jumped!"},{d:3,q:"Please keep your head above the water.",ban:"dive",f:"You dived!"},{d:4,q:"Changing lanes is not allowed.",ban:"side",f:"You changed lanes!"},{d:4,q:"Leave the shells where they are.",ban:"shell",f:"You took a shell!"}],Zg=[{d:1,q:"Jump over the logs!",do:"jump",no:"Jump!"},{d:1,q:"Dive under the bar!",do:"dive",no:"Dive!"},{d:1,q:"Go to the left lane!",lane:0,no:"Left!"},{d:1,q:"Go to the right lane!",lane:2,no:"Right!"},{d:1,q:"Swim in the middle lane!",lane:1,no:"The middle!"},{d:2,q:"Watch out! Crabs on the left!",not:0,no:"Not left!"},{d:2,q:"Careful! Ducks on the right!",not:2,k:"duck",no:"Not right!"},{d:2,q:"Don't swim in the middle!",not:1,no:"Not the middle!"},{d:2,q:"Don't jump! Dive!",do:"dive",no:"Dive!"},{d:2,q:"Not the left lane! The right lane!",lane:2,no:"Right!"},{d:2,q:"Take the ramp on the right!",do:"ramp",at:2,no:"On the right!"},{d:3,q:"Something is floating on the water. Jump over it!",do:"jump",no:"Jump!"},{d:3,q:"Only the middle lane is safe.",lane:1,no:"The middle!"},{d:3,q:"The left lane and the middle lane are closed.",lane:2,k:"duck",no:"Right!"},{d:3,q:"Swim between the crabs!",lane:1,no:"Between!"},{d:3,q:"There is a ramp on the left. Take it!",do:"ramp",at:0,no:"On the left!"},{d:4,q:"It's too high to jump over. Go under it!",do:"dive",no:"Under!"},{d:4,q:"It's too low to dive under. Go over it!",do:"jump",no:"Over!"},{d:4,q:"You can go anywhere except the left lane.",not:0,no:"Not left!"},{d:4,q:"Every lane is blocked except the one on the right.",lane:2,k:"duck",no:"Right!"},{d:5,q:"Neither the left nor the right is safe.",lane:1,no:"The middle!"},{d:5,q:"There are crabs in every lane but the left one.",lane:0,no:"Left!"}],Qg=[{d:1,pre:"Banana time!",q:"Watch out! Banana on the left!",not:0,k:"banana",no:"Not left!"},{d:1,pre:"Catch this!",q:"Banana on the right!",not:2,k:"banana",no:"Not right!"},{d:2,pre:"Banana time!",q:"Don't stay in the middle!",not:1,k:"banana",no:"Not the middle!"},{d:3,pre:"Catch this!",q:"Bananas on both sides! Swim between them!",lane:1,k:"banana",no:"The middle!"},{d:3,pre:"Banana time!",q:"Only the right side is clear!",lane:2,k:"banana",no:"Right!"},{d:4,pre:"Catch this!",q:"Stay away from the left and the middle!",lane:2,k:"banana",no:"Right!"}];var uh=[{cast:{ollie:[-.75,-.35,{hold:null}],pip:[.55,.3],bean:[1.25,.45],miso:[1.75,-.25],dad:[-1.85,.1]},cam:"wide",wait:.8},["ollie","Good morning, Splash School!",{mood:"happy",pose:"wave"}],["ollie","I have good news and bad news.",{mood:"sad"}],["bean","Good news first, please!",{mood:"happy",pose:"cheer"}],["ollie","There's a big race this summer. It's the World Splash Cup!",{mood:"happy",pose:"proud"}],["miso","Wow! And what's the bad news?",{mood:"wow",pose:"think"}],["ollie","If we don't win the cup, our pool will close.",{mood:"sad",pose:"sad"}],{cam:"wide",ct:.5,wait:.2,do:function*(n){for(let e of["pip","bean","miso","dad"])n.pose(e,"shock").mood(e,"wow");n.audio.sfx("gasp"),yield*n.wait(1),n.enter("max",3.1,.5,{gog:"on"}),yield*n.walk("max",.55+1.05,1.1,1.1);for(let e of["pip","bean","miso","dad"])n.pose(e,"idle").mood(e,"normal")}},["max","You? Win? Ha! Your dad can’t even float!",{mood:"smug",pose:"laugh"}],["dad","Of course I can float! Watch this!",{mood:"angry",pose:"proud"}],{cam:"pool",ct:.4,do:function*(n){yield*n.walk("dad",-1,1.15,.7),n.pose("dad","cheer").mood("dad","happy"),yield*n.wait(.5),yield*n.leapIn("dad",-.5,2.6,4.2,!0),yield*n.wait(1.7)}},["bean","Dad? … Dad?!",{mood:"wow",pose:"shock"}],{cam:"pool",ct:0,do:function*(n){n.A.dad.st="water",n.A.dad.a.play("gulp",7).mood("squeeze"),n.audio.sfx("splash"),n.bits.splash(n.A.dad.x,n.z+n.A.dad.z,40,1.3),yield*n.wait(1.1),n.A.dad.a.play("float",5)}},["dad","See? I floated… at the bottom.",{mood:"happy"}],["ollie","Hmm. We have a lot of work to do.",{mood:"sleepy",pose:"think"}],["pip","Don't worry, Coach. We can do it!",{mood:"happy",pose:"cheer"}]],dh={1:[{cast:{ollie:[-1.3,-.1],pip:[0,.35],bean:[.85,.5],dad:[1.75,-.05,{hold:"hot dog"}]},cam:"wide",wait:.5},["ollie","First, we need the right things for swimming."],["dad","I'm ready! I have a winter coat and ten hot dogs!",{mood:"happy",pose:"proud"}],["bean","Dad! It's summer!",{mood:"happy",pose:"laugh",look:"dad"}],["ollie","Pip, swim to the right answers. Ready, set, splash!",{mood:"happy",pose:"point"}]],2:[{cast:{flap:[-1,.1],pip:[.6,.35],miso:[1.35,.1],max:[2,-.3,{mood:"smug"}]},cam:"wide",wait:.5},["flap","Hello. I am Mr. Flap, the referee.",{pose:"whistle"}],["flap","I need to check everyone in the pool."],["flap","But you all look the same to me!",{mood:"sad",pose:"think"}],["pip","Don't worry! I'll find them for you.",{mood:"happy",pose:"proud"}]],3:[{cast:{dad:[-1.35,.1,{pose:"sad",mood:"sad"}],ollie:[0,-.2],pip:[.85,.4],miso:[1.6,.1]},cam:"wide",wait:.5},["dad","I can't swim. I'm too hungry!",{mood:"sad",pose:"sad"}],["ollie","You ate breakfast ten minutes ago.",{mood:"sleepy"}],["dad","That was a long time ago!",{mood:"wow",pose:"shock"}],["miso","Look! Snacks are floating by. Let's get the right food!",{mood:"happy",pose:"point"}]],4:[{cast:{miso:[-1,.3],bean:[-.1,.5],ollie:[.95,-.1],pip:[1.75,.4]},cam:"wide",wait:.3},["miso","Oh no! The wind blew all my words away!",{mood:"wow",pose:"shock"}],["bean","Words my away too blew!",{mood:"sad",pose:"think"}],["ollie","I have no idea what you just said.",{mood:"sleepy"}],["ollie","Pip, please put the words in the right order!",{pose:"point"}]],5:[{cast:{ollie:[-.75,.05],pip:[.55,.35],dad:[1.75,-.1]},cam:"wide",wait:.4},["ollie","Pip, you swim like a washing machine.",{mood:"sleepy"}],["pip","It's called the doggy paddle!",{mood:"angry",pose:"proud"}],["ollie","Today, you will learn the freestyle. It is much faster.",{mood:"happy"}],["ollie","Listen carefully, and move your body with me.",{pose:"point"}]],6:[{cast:{bean:[-.7,.45],ollie:[.7,0],pip:[1.6,.4]},cam:"wide",wait:.3},["bean","Coach! Something strange happened!",{mood:"wow",pose:"shock"}],["ollie","What happened?",{mood:"wow"}],["bean","Um… a lot of things happened.",{pose:"think"}],["ollie","Watch closely, Pip. Then, tell me everything.",{pose:"point"}]],7:[{cast:{bean:[0,.5],dad:[-1.45,-.05],pip:[1.35,.35]},cam:"wide",wait:.3},["bean","Let's play hide-and-seek!",{mood:"happy",pose:"cheer"}],["dad","I'm counting! One, two, three, ten!",{mood:"shut",pose:"proud",stay:1}],{cam:"wide",do:function*(n){yield*n.walk("bean",3.2,.6,.9),n.drop("bean"),n.mood("dad","wow")}},["dad","Where is she? I can't find her anywhere!",{mood:"wow",pose:"shock"}],["pip","I'll look for her!",{mood:"happy",pose:"point"}]],8:[{cast:{bean:[-.9,.45],dad:[.15,-.05],ollie:[1.6,.05]},cam:"wide",wait:.3},["bean","Why is water wet? Why do fish never blink? Why is Dad always hungry?",{mood:"wow"}],["dad","Hey!",{mood:"angry",pose:"shock"}],["ollie","Bean has one hundred questions today.",{mood:"sleepy",pose:"think"}],["ollie","Pip, can you answer her? Use the word “because.”",{mood:"happy",pose:"point"}]],9:[{cast:{max:[-1.4,.3,{mood:"smug"}],ollie:[-.2,-.1],miso:[.85,.35],pip:[1.7,.45]},cam:"wide",wait:.3},["max","My team never talks. Talking is for babies.",{mood:"smug",pose:"proud"}],["ollie","Good teams talk to each other. That's how they win.",{mood:"happy"}],["miso","So let's practice talking!",{mood:"happy",pose:"cheer"}],["pip","Good idea! I'm listening.",{mood:"happy"}]],10:[{cast:{flap:[0,-.2],pip:[1.15,.4],max:[-1.15,.4,{mood:"smug",gog:"on"}],dad:[2,-.2]},cam:"wide",wait:.5},["flap","Welcome to the School Cup!",{mood:"happy",pose:"cheer"}],["max","I have already made space for my trophy.",{mood:"smug",pose:"proud"}],["dad","And I have already eaten my lunch.",{mood:"happy",pose:"laugh"}],["flap","Play fair! If you break a rule, you get a yellow card.",{pose:"card"}],["flap","Two yellow cards make a red card!",{mood:"angry",pose:"card"}],["pip","Good luck, Max! Let's have fun!",{mood:"happy",pose:"wave"}]]},_o={5:[{cast:{ollie:[-.75,.05],pip:[.55,.35],bean:[1.5,.4]},cam:"wide",wait:.3},["ollie","You did it, Pip! That was real freestyle!",{mood:"happy",pose:"cheer"}],["bean","Pip doesn't look like a washing machine anymore!",{mood:"happy",pose:"laugh"}]],10:[{cast:{flap:[0,-.3,{hold:"trophy"}],pip:[1.05,.4,{mood:"happy"}],max:[-1.1,.4],ollie:[-2,-.2],bean:[1.75,.5],dad:[2.15,-.3]},cam:"wide",wait:.4},["flap","The winner of the School Cup is… Pip!",{mood:"happy",pose:"cheer"}],{cam:"wide",do:function*(n){n.pose("pip","cheer",6),n.pose("bean","cheer",6),n.pose("dad","cheer",6),n.audio.sfx("cheer");for(let e=-2;e<=2;e++)n.bits.confetti(e*.9,2.6,n.z+.6,40,1.1);yield*n.wait(1.8)}},["max","Not bad, puppy. Not bad.",{mood:"normal"}],["ollie","I got a letter from Jungle River. They want to race us!",{mood:"wow"}],["dad","A jungle? Are there hot dogs in the jungle?",{mood:"wow",pose:"think"}]]},fh={*slip(n){n.cast({dad:[-2,.55],bean:[1.75,-.35],miso:[1.05,-.6]}),n.prop("b","banana",.05,.02,.75,.3,1.2),n.cam("wide"),n.mood("dad","happy"),yield*n.wait(.4),yield*n.walk("dad",0,.75,1.7),n.A.dad.ry=1.2,n.pose("dad","slip",8,.08).mood("dad","wow"),n.audio.sfx("slip"),n.pose("bean","shock").mood("bean","wow"),n.pose("miso","shock").mood("miso","wow"),n.A.dad.tilt=-.5;let e=n.fly("b",1.3,.6,1.9,.9,1.4);n.cam("pool",.5);let t=n.leapIn("dad",.5,2.7,4.4);for(let i=1,s=1,r=0;i||s;){let a=r;i&&(i=!t.next(a).done),s&&(s=!e.next(a).done),(i||s)&&(r=yield)}n.unprop("b"),yield*n.wait(.5),n.pose("bean","laugh").mood("bean","happy"),n.pose("miso","laugh").mood("miso","happy"),yield*n.wait(1.3)},*gull(n){n.cast({dad:[0,.3,{hold:"hot dog",mood:"happy"}],bean:[1.35,.1]}),n.cam("dad+bean"),yield*n.wait(.9),n.audio.sfx("gull");let e=n.prop("g","gull",-2.6,2.6,.3,Math.PI/2,1);yield*n.fly("g",-.05,1.75,.45,.75,-.2),n.hold("dad",null),n.prop("h","hot dog",-.05,1.42,.55),n.pose("dad","shock").mood("dad","wow"),n.audio.sfx("snatch"),n.cam("wide",.4);let t=n.fly("g",2.9,2.7,-.6,1,.1),i=n.fly("h",2.9,2.35,-.5,1,.1);for(let s=0,r=1,a=1;r||a;)r&&(r=!t.next(s).done),a&&(a=!i.next(s).done),(r||a)&&(s=yield);n.unprop("g"),n.unprop("h"),n.pose("dad","sad").mood("dad","sad"),n.pose("bean","laugh").mood("bean","happy"),yield*n.wait(1.4)},*early(n){n.cast({miso:[-1.35,.9],bean:[0,.95],dad:[1.35,.85],ollie:[2.1,-.6,{pose:"whistle"}]}),n.cam("pool");for(let e of["miso","bean","dad"])n.pose(e,"crouch",3);yield*n.wait(.9),n.mood("dad","happy"),yield*n.leapIn("dad",1.3,2.9,3.8),yield*n.wait(.35),yield*n.leapIn("bean",0,2.8,3.4),yield*n.wait(.35),yield*n.leapIn("miso",-1.3,2.8,3.4),yield*n.wait(1.2)},*icecream(n){n.cast({bean:[-.35,.35,{hold:"ice cream",mood:"happy"}],miso:[1.75,.1,{hold:"ice cream"}]}),n.cam("wide"),yield*n.walk("bean",-.1,.45,.7),n.hold("bean",null),n.prop("i","ice cream",.1,.6,.6),n.pose("bean","shock").mood("bean","wow"),yield*n.fly("i",.25,.12,1,.5,.3),n.audio.sfx("splat"),n.pose("bean","sad").mood("bean","sad"),n.cam("bean",.5),n.audio.sfx("aww"),yield*n.wait(1.5),n.cam("wide",.4),yield*n.walk("miso",.85,.45,1),n.face("miso","bean").face("bean","miso"),yield*n.wait(.3),n.hold("miso",null),n.face("bean",0),n.hold("bean","ice cream"),n.pose("bean","idle").mood("bean","happy"),n.mood("miso","happy"),n.audio.sfx("yay"),n.cam("bean+miso",.5),yield*n.wait(1.7)},*push(n){n.cast({miso:[.35,.95],max:[-1.7,.8,{mood:"smug"}],flap:[1.9,-.3]}),n.cam("wide"),yield*n.wait(.3),yield*n.walk("max",-.45,.95,.9),n.face("max","miso"),n.pose("max","push",6,.1).mood("max","angry"),n.audio.sfx("bump"),n.pose("miso","slip",8,.08).mood("miso","wow"),yield*n.leapIn("miso",.9,2.7,3),n.mood("max","smug").pose("max","laugh"),yield*n.wait(.5),n.audio.sfx("whistle"),yield*n.walk("flap",.75,.55,.7),n.face("flap","max"),n.pose("flap","card").mood("flap","angry"),n.prop("c","cardy",.98,1.38,.72,-.3,1.15),n.cam("max+flap",.4),n.pose("max","shock").mood("max","wow"),yield*n.wait(2)},*backward(n){n.cast({max:[-1.3,-.6,{mood:"smug"}],pip:[1.6,-.4],bean:[2,.1]}),n.cam("wide"),n.pose("max","proud"),yield*n.wait(.8);let e=n.A.max;e.ry=Math.PI,e.a.play("walk",7);let t=0;for(;t<1.6;)e.z=-.6+2*t/1.6,e.x+=(0*n.kx-e.x)*.02,t+=yield;n.pose("max","slip",8,.08).mood("max","wow"),n.audio.sfx("slip"),n.cam("pool",.5),yield*n.leapIn("max",-.4,2.7,3.2),n.pose("pip","laugh").mood("pip","happy"),n.pose("bean","laugh").mood("bean","happy"),yield*n.wait(1.7)},*boo(n){n.cast({bean:[.55,-.65],dad:[-2,.6]}),n.prop("x","crate",.55,0,-.05,0,1.15),n.pose("bean","crouch"),n.cam("wide"),yield*n.wait(.4),n.mood("dad","happy"),yield*n.walk("dad",-.15,.8,1.6),yield*n.wait(.35),n.A.bean.z=-.55,n.pose("bean","cheer",6).mood("bean","happy"),n.audio.sfx("boo"),yield*n.hop("bean",3.2),n.pose("dad","slip",8,.08).mood("dad","wow"),n.audio.sfx("gasp"),n.cam("pool",.45),yield*n.leapIn("dad",-.5,2.7,4.2),n.pose("bean","laugh",5),yield*n.wait(1.6)},*balls(n){n.cast({dad:[-1.9,.35]});let e=["p","q","r"];e.forEach((o,l)=>n.prop(o,"ball",0,0,0,l,.75).material.uniforms.uTint.value.set(1.15,.52,.92));let t=o=>e.slice(0,o).forEach((l,c)=>n.P[l].position.set(n.A.dad.x+.02,.385+1.22+c*.5,n.z+n.A.dad.z+.52));n.cam("wide"),n.pose("dad","push");let i=0,s=n.A.dad;for(s.ry=.9,s.a.play("walk",7);i<1.6;)s.x=(-1.9+1.5*i/1.6)*n.kx,t(3),i+=yield;s.ry=0,n.pose("dad","push").mood("dad","wow"),t(3),yield*n.wait(.15),n.audio.sfx("slip");let r=n.fly("r",1.5,.27,1,.8,.9);for(let o=0,l=1;l;)l=!r.next(o).done,t(2),l&&(o=yield);n.audio.sfx("bounce");let a=n.fly("q",-1.6,.27,1.2,.8,.7);for(let o=0,l=1;l;)l=!a.next(o).done,t(1),l&&(o=yield);n.audio.sfx("bounce"),n.mood("dad","sad"),t(1),yield*n.wait(1.6)}};var e0=Zg,t0=Jg,i0=Wg,Ut=[{id:"1-1",n:1,name:"Get Ready!",goal:"Things we need",icon:"goggles",bank:zg,plan:"line G G hop G weave G K G under G G",side:[["yard","garden"],["garden","yard"],["beach","garden"]],cross:"gate - tubearch",tip:[["goggles","You wear goggles to see underwater."],["cap","A cap is for your head."],["sunscreen","Sunscreen protects your skin from the sun."]]},{id:"1-2",n:2,name:"Who Is It?",goal:"Describe people",icon:"sunglasses",bank:Gg,plan:"weave P P ducks P G hop P P K G P",side:[["garden","garden"],["yard","beach"],["garden","yard"]],cross:"- bridge -",tip:[["cap","She is wearing a red cap."],["balloon","He is holding a balloon."],["ladder","Dad is the tallest one."]]},{id:"1-3",n:3,name:"Snack Rush",goal:"Order food politely",icon:"hot dog",bank:Hg,plan:"line C G hop C G ramp C G C G",side:[["snacks","beach"],["beach","snacks"],["yard","snacks"]],cross:"tubearch - -",tip:[["hot dog","I'd like two hot dogs, please."],["juice","Can I have some juice, please?"],["cake","No, thanks. I'm full."]]},{id:"1-4",n:4,name:"Say It Right",goal:"Put words in order",icon:"pencil",bank:Vg,plan:"weave B G ducks B B under G B K B",side:[["beach","garden"],["garden","slides"],["yard","yard"]],cross:"- slidecross -",tip:[["goggles","Can I borrow your goggles?"],["alarm clock","Do you know the time?"],["snowflake","My feet are freezing!"]]},{id:"1-5",n:5,name:"Free Swim!",goal:"Move your body",icon:"leg",bank:qg,learn:"free",plan:"line G S0 G hop G S1 G ramp G S2",side:[["slides","yard"],["yard","slides"],["garden","beach"]],cross:"gate - bridge",tip:[["hand","Reach with your right arm."],["leg","Kick your legs."],["nose","Turn your head and breathe."]]},{id:"1-6",n:6,name:"What Happened?",goal:"Talk about the past",icon:"camera",bank:Xg,plan:"weave W G hop W G K W G under G G",side:[["beach","beach"],["snacks","yard"],["garden","garden"]],cross:"- tubearch -",tip:[["duck","Bean lost her duck."],["door","Max pushed the door."],["school","We went to the pool yesterday."]]},{id:"1-7",n:7,name:"Where Is Bean?",goal:"Say where things are",icon:"box",bank:jg,plan:"ducks P G K P G ramp P K G P",side:[["garden","slides"],["slides","garden"],["beach","yard"]],cross:"bridge - slidecross",tip:[["box","Bean is behind the box."],["ball","She is between two balls."],["chair","The towel fell off the chair."]]},{id:"1-8",n:8,name:"Why? Because!",goal:"Give reasons",icon:"brain",bank:Kg,plan:"line G G weave G G hop G K G G",side:[["yard","snacks"],["slides","slides"],["beach","garden"]],cross:"- - tubearch",tip:[["sun","I'm eating ice cream because it's hot today."],["rain","It's raining, so let's stay inside."],["bed","We rest after lunch so our stomachs feel better."]]},{id:"1-9",n:9,name:"Chat Relay",goal:"Have a conversation",icon:"phone",bank:Yg,plan:"weave G G ramp G G ducks G G K G G",side:[["snacks","slides"],["garden","beach"],["stadium","yard"]],cross:"tubearch - bridge",tip:[["hand","Nice to meet you, too!"],["gift","Yes, I'd love to."],["medal","Don't worry. You'll do great."]]},{id:"1-10",n:10,name:"School Cup",goal:"Race against Max!",icon:"trophy",bank:$g,race:!0,plan:"line G ramp G X G R0 G hop X G R1 G under G G",side:[["stadium","stadium"],["stadium","stadium"],["stadium","stadium"]],cross:"gate - -",tip:[["penguin","Start when you hear the whistle."],["star","Don't give up! You are almost there!"],["trophy","You are in first place!"]]}],tf=[{n:1,name:"Splash School"},{n:2,name:"Jungle River"},{n:3,name:"Coral Bay"},{n:4,name:"Frosty Fjord"},{n:5,name:"Sunken City"},{n:6,name:"World Championship"}];Ut.forEach(n=>n.bank.forEach((e,t)=>{e.id=n.id+"/"+t}));var Ts=Object.fromEntries(Ut.flatMap(n=>n.bank.map(e=>[e.id,e]))),N1=Math.random;function n0(n,e,t,i,s){let r=n.filter(c=>(e==="any"||c.k===e)&&!i.has(c.id));r.length||(r=n.filter(c=>!i.has(c.id))),r.length||(r=n);let a=c=>Math.max(0,Math.abs(c.d-t)-Tt.levelGap)*3+(c.d<t-1?2:0)+(s[c.id]?1.6/(1+(s.$-s[c.id]))+.5:0)+N1()*1.2,o=null,l=1e9;for(let c of r){let h=a(c);h<l&&(l=h,o=c)}return i.add(o.id),o}var ph=(n,e)=>{let t=n.filter(i=>Math.abs(i.d-e)<=1.2);return t.length>=3?t:n.filter(i=>i.d<=Math.max(2,e+1))};var s0={G:$s,P:Zr,C:Qr,B:ea,W:Jc},nf=(n,e)=>new s0[n.k](n,e);function r0(n,e=0){let t=Math.min(5,nh()+Tt.medal[e]),i=new Set,s=n.plan.split(/\s+/),r=Js().filter(d=>Ts[d]&&!d.startsWith(n.id+"/")&&Ts[d].k==="G").slice(0,1),a=s.map((d,f)=>[d,f]).filter(([d])=>d==="G").map(([,d])=>d),o=r.length?a[Math.floor(a.length*.6)]:-1;Z.seen.$++;let l=yn(ph(e0,t)),c=yn(ph(t0,t)),h=0,u=s.map((d,f)=>{if(f===o)return nf(Ts[r[0]],{back:1});if(s0[d]){let g=n0(n.bank,d,t,i,Z.seen);return Z.seen[g.id]=Z.seen.$,nf(g)}if(d==="K"){let g=Array.from({length:2+(t>2.4?1:0)},()=>l[h++%l.length]);return new uo(g)}if(d==="X")return new uo(yn(ph(Qg,t)).slice(0,2));if(d[0]==="S"){let g=+d[1];return new ta(i0[g],{show:[6,3,0][g],last:g===2})}return d[0]==="R"?new vo(c[+d[1]%c.length]):new fo(d)});return u.push(new po),u}function a0(){let n=Js().slice(0,8),e=[];return n.forEach((t,i)=>{i%3===0&&e.push(new fo(["line","weave","ducks"][i/3%3]));let s=Ts[t];s&&e.push(nf(s,{back:1}))}),e.push(new po),e}function o0(n){let e=new Set(["common"]),t=new Set,i=new Set;for(let s of n){let r=s.q;if(r&&r.id){e.add(r.id.split("/")[0]),r.by&&r.by!=="coach"&&t.add(r.by),r.fby&&r.fby!=="coach"&&t.add(r.fby);for(let a of r.who||[])t.add(a.c),a.hold&&i.add(a.hold);if(r.pic||r.k==="C")for(let a of Object.keys(r.names))i.add(a);r.k==="W"&&["dad","bean","miso","max","flap","pip","ollie"].forEach(a=>t.add(a))}s instanceof vo&&t.add("flap")}return{pk:[...e],who:[...t],pic:[...i]}}var wo=(n,e,t)=>Math.max(e,Math.min(t,n)),F1=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),sf=7.4,U1=[-.9,.95,-1,.85,-.2,1.05,-.95,.9,-1,0,0],O1=`${Ht} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,B1=`${Nt} uniform sampler2D t; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; gl_FragColor = vec4(fog(pow(c.rgb / max(c.a, .01), vec3(2.2)) * .95, -vMv.z, vec3(0., 0., 1.)), c.a); }`,As=n=>-6-n*sf,sa=n=>U1[n]*1.1,z1=[[[0,"#ffe27a"],[.55,"#ffb21f"],[1,"#ff8a00"]],[[0,"#ffd9b0"],[.55,"#e79a58"],[1,"#c46a2a"]],[[0,"#ffffff"],[.55,"#d5e4f0"],[1,"#9db6cc"]],[[0,"#fff6b8"],[.55,"#ffd739"],[1,"#f5a800"]]],l0=["#e08a4a","#cfdce8","#ffc821"],G1=["#9c4f1c","#7e94aa","#c87f00"],mh=class{constructor(e){Object.assign(this,e),this.g=new dt,this.g.visible=!1,this.eng.scene.add(this.g),this.N=[],this.z=0,this.v=0,this.t=0,this.on=!1;let t=[[0,-.1],[.8,-.1],[.88,-.07],[.92,0],[.88,.07],[.8,.1],[.74,.065],[0,.065]].map(i=>new Ie(...i));this.coin=new Pa(t,56).rotateX(Math.PI/2),this.plate=new xi(1.92,2.56),this.dots=new Yn(new La(.105,14,10),on({gloss:.7,rough:.25,rim:.5}),90),this.dots.frustumCulled=!1,this.dots.layers.enable(1),this.g.add(this.dots)}node(e){if(this.N[e])return this.N[e];let t=new dt,i=Mt("float"),s=new dt,r=on({gloss:.9,rough:.18,rim:.6}),a=new Ke(this.coin,r);a.layers.enable(1),a.frustumCulled=!1;let o=document.createElement("canvas");o.width=384,o.height=512;let l=new $n(o);l.anisotropy=8,l.colorSpace=Gt,l.premultiplyAlpha=!1;let c=new Ke(this.plate,new st({vertexShader:O1,fragmentShader:B1,transparent:!0,depthWrite:!1,uniforms:{...It(...Ft),t:{value:l}}}));return c.position.set(0,-.32,.09),c.renderOrder=4,c.frustumCulled=!1,s.add(a,c),s.position.y=.74,t.add(i,s),i.scale.setScalar(1.45),this.g.add(t),this.N[e]={g:t,ring:i,top:s,c:a,m:r,f:c,tx:l,cv:o,x:sa(e),z:As(e),i:e,pop:0,ph:e*1.7}}async show(e){this.info=e;let t=this.im||(this.im=await Ks("assets/pic/star3d.webp").catch(()=>null));for(let[o,l]of e.stages.entries())this.draw(this.node(o),l,t);this.draw(this.node(e.stages.length),{n:"?",open:!1,stars:[],more:1},t);let i=this.dots,s=new Ne,r=new ke,a=0;for(let o=0;o<e.stages.length;o++)for(let l=1;l<7;l++){let c=l/7,h=[sa(o),As(o)],u=[sa(o+1),As(o+1)],d=c*c*(3-2*c);c<.2||c>.84||(i.setMatrixAt(a,s.makeTranslation(h[0]+(u[0]-h[0])*d,.03,h[1]+(u[1]-h[1])*c)),i.setColorAt(a++,r.set(e.stages[o+1]?.open?"#ffc021":"#e8f4ff")))}i.count=a,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}draw(e,t,i){let s=e.cv,r=s.getContext("2d"),a=384,o=158,l=192,c=192;r.clearRect(0,0,a,512);let h=t.stars.reduce((f,g,v)=>g>0?v:f,-1),u=t.open?h<0?"#ff5a4f":l0[h]:"#8fb2cc";e.open=t.open,e.s=t,e.m.uniforms.uColor.value.set(...new ke(t.open?h<0?"#ff6a4c":l0[h]:"#7d9db6").toArray()),e.ring.material.uniforms.uTint.value.set(...t.open?[1,1,1]:[.62,.78,.92]);let d=r.createRadialGradient(l-40,c-60,20,l,c,o);for(let[f,g]of t.open?z1[h+1]:[[0,"#c3d9e8"],[1,"#8fb0c8"]])d.addColorStop(f,g);if(r.fillStyle=d,r.beginPath(),r.arc(l,c,o,0,7),r.fill(),r.lineWidth=9,r.strokeStyle=t.open?h<0?"#e05a00":G1[h]:"#6d8ea8",r.stroke(),!t.open)r.fillStyle="#4d6f8b",r.strokeStyle="#4d6f8b",r.lineWidth=22,r.beginPath(),r.arc(l,c-26,38,Math.PI,0),r.stroke(),r.beginPath(),r.roundRect(l-62,c-28,124,96,22),r.fill(),r.fillStyle="#c3d9e8",r.beginPath(),r.arc(l,c+12,14,0,7),r.fill(),r.fillRect(l-6,c+14,12,28);else{let f=String(t.n);r.font=`${f.length>1?176:206}px Lilita`,r.textAlign="center",r.lineJoin="round",r.lineWidth=34,r.strokeStyle=h<0?"#a53a00":"#17325c",r.strokeText(f,l,c+70),r.fillStyle="#fff",r.fillText(f,l,c+70)}if(t.open&&i&&!t.more){let f=Math.max(0,h),g=t.stars[f]||0;r.fillStyle="rgba(8,60,100,.78)",r.beginPath(),r.roundRect(62,356,260,96,48),r.fill();for(let v=0;v<3;v++){let m=v===1?100:84,p=l+(v-1)*80-m/2,x=402-m/2-(v===1?6:0);v<g?r.drawImage(i,p,x,m,m):(r.globalAlpha=.3,r.filter="grayscale(1) brightness(1.4)",r.drawImage(i,p+6,x+6,m-12,m-12),r.filter="none",r.globalAlpha=1)}}e.tx.needsUpdate=!0}open(e,t){this.on=!0,this.g.visible=!0,this.z=this.zt=As(e)-3.2,this.v=0,this.cur=e,this.track.set([["yard","garden"],["beach","snacks"],["slides","stadium"]],[[6+10.2*sf,"gate"]]),this.track.want=0,this.bendY=bt.uBend.value.y,bt.uBend.value.set(0,6e-4),this.sh=this.eng.shSize,this.eng.shSize=11;for(let i of this.N)i.pop=0;if(this.friends.clear(),t){let i=this.N[e];this.h=this.friends.make({c:t,ride:"ring2",pose:"float",mood:"happy",sc:1.15},this.side(e),i.z+.8),this.h.ry=i.x>0?.25:-.25}this.extras(),this.update(0),this.p?.copy(this.pt)}side(e){return sa(e)>.1?sa(e)-1.95:sa(e)+1.95}extras(){let e=this.friends.data||{},t=[["bean","duck","sit",1.75,-.5,1],["dad","flamingo","sit",-1.7,.5,3],["miso","ring","float",1.75,-.4,6],["max","ring","float",-1.75,.4,8]];for(let[i,s,r,a,o,l]of t)if(e[i]&&i!==this.h?.s.c){let c=this.friends.make({c:i,ride:s,pose:r,mood:i==="max"?"smug":"happy",sc:i==="dad"?.82:1},a,As(l)-sf*.5);c.ry=o}}close(){this.on=!1,this.g.visible=!1,this.friends.clear(),this.h=null,bt.uBend.value.set(0,this.bendY??.0016),this.sh&&(this.eng.shSize=this.sh),this.track.want=1}go(e,t){this.tr={from:this.h.x,fz:this.h.z,to:this.side(e),tz:As(e)+.8,t:0,done:t},this.cur=e}get lim(){return[As(0)-1.5,As(this.info.stages.length)+1]}drag(e){let t=this.H*2*Math.tan(this.eng.cam.fov*Math.PI/360)/this.eng.h*1.25;this.zt=wo(this.zt-e*t,this.lim[1],this.lim[0]),this.v=-e*t,this.held=1}drop(){this.held=0}scroll(e){this.zt=wo(this.zt+e,this.lim[1],this.lim[0])}project(e,t){let i=this.eng.cam;return t.set(e.x,.8,e.z).project(i),[(t.x+1)/2*this.eng.w,(1-t.y)/2*this.eng.h]}at(e,t){let i=new I,s=null,r=1e9;for(let a of this.N){let[o,l]=this.project(a,i),c=Math.hypot(o-e,l-t);c<r&&(r=c,s=a)}return r<Math.max(44,Math.min(this.eng.w,this.eng.h)*.12)?s:null}update(e){this.t+=e;let t=this.eng,i=t.w<t.h,s=t.cam,r=t.w/t.h,a=i?52:38,o=this.H=i?wo(9.4/(2*Math.tan(a*Math.PI/360)*r),13,19):17.5,l=i?.86:.8;!this.held&&Math.abs(this.v)>.001&&(this.v*=Math.exp(-e*4),this.zt=wo(this.zt+this.v*e*45,this.lim[1],this.lim[0])),this.z=F1(this.z,this.zt,9,e);let c=this.z+(i?0:2.1);(this.pt||(this.pt=new I)).set(0,o*Math.sin(l),c+o*Math.cos(l)),s.position.copy(this.pt),s.up.set(0,1,0),s.lookAt(0,0,c),s.fov!==a&&(s.fov=a,s.updateProjectionMatrix());for(let h of this.N){let u=Math.abs(h.z-this.z)<26;if(h.g.visible=u,!u)continue;h.pop=Math.min(1,h.pop+e*2.4);let d=h.pop,f=1+2.2*(d-1)**3+1.2*(d-1)**2,g=h.i===this.cur&&!this.tr,v=this.water.on?this.water.height(h.x,h.z):0;h.g.position.set(h.x,v+Math.sin(this.t*1.5+h.ph)*.03,h.z),h.g.scale.setScalar(Math.max(.01,f)*(g?1.1+.045*Math.sin(this.t*5):1)),h.top.rotation.x=-.62,h.top.position.y=.74+(g?.08*Math.abs(Math.sin(this.t*2.5)):0),h.ring.rotation.y=Math.sin(this.t*.6+h.ph)*.3,Math.random()<e*.8&&this.water.poke(h.x+(Math.random()-.5)*1.6,h.z+.6,.4,.03,.1)}if(this.tr&&this.h){let h=this.tr;h.t+=e/1.9;let u=Math.min(1,h.t),d=u*u*(3-2*u);this.h.x=h.from+(h.to-h.from)*d,this.h.z=h.fz+(h.tz-h.fz)*d,Math.random()<e*30&&(this.water.poke(this.h.x,this.h.z+.5,.4,.12,.8),this.bits.splash(this.h.x,this.h.z+.5,5,.8)),this.zt=wo(this.h.z-4,this.lim[1],this.lim[0]),u>=1&&(this.tr=null,h.done?.())}this.friends.update(e,s),this.track.update(this.z+12,0,e),t.focus.set(0,0,this.z+(i?5:2)),t.boost=0,this.onCheer?.(.3)}};var h0=(n,e,t)=>Math.max(e,Math.min(t,n)),u0=.385,c0=[["pip","dock",0,.55,"cheer","happy"],["dad","dock",-.98,-.35,"wave","happy"],["ollie","dock",1.02,-.35,"proud","happy"],["bean","duck",-1.45,2.05,"sit","happy"],["miso","ring",1.45,2.05,"float","happy"],["max","ring2",2.5,.2,"float","smug"],["flap","ring",-2.5,.1,"whistle","normal"]],gh=class{constructor(e){Object.assign(this,e),this.L=[],this.t=0,this.on=!1}open(e=-30){this.on=!0,this.z=e,this.t=0,this.track.set([["yard","garden"],["garden","yard"]],[[-e+13,"gate"]]),this.track.want=0,this.dock||(this.dock=Mt("dock"),this.eng.scene.add(this.dock)),this.dock.visible=!0,this.sh=this.eng.shSize,this.eng.shSize=6;for(let t of c0)this.join(t[0])}join(e){if(!this.on||!this.friends.data?.[e]||this.L.some(i=>i.n===e))return;let t=c0.find(i=>i[0]===e);if(t[1]==="dock"){let i=this.friends.actor(e);i.play(t[4],e==="pip"?6:4.5,.01).mood(t[5]),this.eng.scene.add(i.root),this.L.push({n:e,a:i,c:t,k:0})}else{let i=this.friends.make({c:e,ride:t[1],pose:t[4],mood:t[5],sc:1.05},t[2],this.z+t[3]);i.ry=-t[2]*.12,this.L.push({n:e,f:i,c:t})}}close(){if(this.on){this.on=!1,this.dock.visible=!1;for(let e of this.L)e.a&&(this.eng.scene.remove(e.a.root),this.friends.free[e.n].push(e.a));this.L=[],this.friends.clear(),this.sh&&(this.eng.shSize=this.sh),this.track.want=1}}update(e){this.t+=e;let t=this.eng,i=h0((1.25-t.w/t.h)/.7,0,1),s=Math.sin(this.t*.22),r=Math.sin(this.t*1.4)*.018,a=t.cam;this.dock.position.set(0,r,this.z);for(let l of this.L)if(l.a){l.k=Math.min(1,l.k+e*3);let c=1-.16*i;l.a.root.position.set(l.c[2]*c,u0+r,this.z+l.c[3]),l.a.root.rotation.y=Math.PI-l.c[2]*.16,l.a.root.scale.setScalar(Math.max(.01,1+2*(l.k-1)**3+(l.k-1)**2)),l.a.update(e)}else l.f.x=l.c[2]*(1-.3*i);a.position.set(s*.8,1.75+.1*Math.sin(this.t*.3)+.55*i,this.z+6.1+2*i),a.up.set(0,1,0),a.lookAt(s*.15,1.18+.42*i,this.z);let o=46+15*i;a.fov!==o&&(a.fov=o,a.updateProjectionMatrix()),this.friends.update(e,a),this.track.update(this.z+7,0,e),t.focus.set(0,.3,this.z+.8),t.boost=0,this.onCheer?.(.5)}},bh=class{constructor(e){Object.assign(this,e),this.t=0,this.on=!1,this.spin=0}open(e=-30){this.on=!0,this.z=e,this.track.set([["garden","snacks"],["yard","beach"]],[]),this.track.want=0,this.dock||(this.dock=Mt("dock"),this.eng.scene.add(this.dock)),this.dock.visible=!0,this.sh=this.eng.shSize,this.eng.shSize=4}put(e,t){this.a&&this.n!==e&&this.take(),this.a||(this.a=this.friends.actor(e),this.n=e,this.eng.scene.add(this.a.root),this.k=0,this.a.play("wave",6,.01).mood("happy"),this.wv=2.2,this.spin=-2.4),this.a.cap(t||null)}talk(e){this.a?.say(e),this.a?.play("wave",6),this.wv=Math.max(1.6,e)}take(){this.a&&(this.eng.scene.remove(this.a.root),this.friends.free[this.n].push(this.a),this.a=null)}turn(e){this.spin+=e*.012}close(){this.on&&(this.on=!1,this.take(),this.dock.visible=!1,this.sh&&(this.eng.shSize=this.sh),this.track.want=1)}update(e){this.t+=e;let t=this.eng,i=h0((1.25-t.w/t.h)/.7,0,1),s=t.cam,r=Math.sin(this.t*1.4)*.018;this.dock.position.set(0,r,this.z),this.spin*=Math.exp(-e*1.6);let a=this.a;if(a){this.k=Math.min(1,this.k+e*3),this.wv>0&&(this.wv-=e)<=0&&a.play("idle",4.5,.3),a.root.position.set(0,u0+r,this.z+.4),a.root.rotation.y=Math.PI+this.spin+Math.sin(this.t*.7)*.18,a.root.scale.setScalar(Math.max(.01,1+2*(this.k-1)**3+(this.k-1)**2)),a.update(e);let o=a.size,l=2.5+o*1.35+i*1.2,c=i<.5?.95:0;this.dx=c,s.position.set(.2+c,.55+o*.75,this.z+l),s.up.set(0,1,0),s.lookAt(c,.5+o*.5-i*(.85+o*.25),this.z+.4);let h=40+12*i;s.fov!==h&&(s.fov=h,s.updateProjectionMatrix())}this.track.update(this.z+7,0,e),t.focus.set(0,.3,this.z+.4),t.boost=0,this.onCheer?.(.3)}};var d0={pip:"Hi! I'm Pip. Let's swim!",bean:"Hi! I'm Bean. I love my yellow duck!",miso:"Hi! I'm Miso. I like warm water!",dad:"Hello! I'm Dad. I never sink. Well, sometimes.",ollie:"Hi! I'm Coach Olive. Practice makes you better!",flap:"Hello. I'm Mr. Flap. Please follow the rules!",max:"I'm Max. Try to catch me!"};var Mo={pip:{price:0,about:"The bravest puppy at Splash School. Pip never gives up!"},miso:{price:400,about:"A clever kitten. She can jump higher than anyone.",perk:{high:1}},bean:{price:700,about:"Pip's little sister. Shells just come to her!",perk:{magnet:1}},dad:{price:1100,about:"He always sinks, so he has one more air bubble.",perk:{air3:1}},ollie:{price:1600,short:"Olive",about:"The best coach in the ocean. Her boosts last longer.",perk:{dash:1}},flap:{price:2200,about:"The referee. He never drops his shells.",perk:{soft:1}},max:{price:0,about:"The fastest raccoon in town. Can you win his respect?",perk:{fast:1}}},f0={1:{goal:"Ask, answer, and talk about what you see.",pics:["1f97d","1f6df"]},2:{goal:"Tell stories about yesterday.",pics:["1f334","1f40a"]},3:{goal:"Compare animals and things.",pics:["1fab8","1f420"]},4:{goal:"Make plans and give reasons.",pics:["2744-fe0f","1f427"]},5:{goal:"Read clues and solve a mystery.",pics:["1f531","1f5fa-fe0f"]},6:{goal:"Race the best swimmers in the world!",pics:["1f30d","1f3c6"]}},p0="<p>The story, characters, art, levels, questions, music and code of <b>Splash English</b> were made for this game.</p><h3>Thank you</h3><p>Picture icons: Fluent Emoji by Microsoft (MIT)<br>3D engine: three.js (MIT)<br>Voices: made with Kokoro-82M (Apache 2.0)<br>Music sounds: FluidR3 GM by Frank Wen (MIT)<br>Fonts: Baloo 2 and Lilita One (SIL Open Font License)</p><p>No ads. No accounts. Nothing leaves this device.</p>";function rf(n,e=[],t=2){let i=n.sw,s=n.cur,r=l=>{l!=null&&i.lane!==l&&n.input(l<i.lane?"left":"right")},a=e.includes(n.asked);if(n.phase!=="go"||!s)return;if(s instanceof $s&&s.t>t){let l=a?(s.ok+1)%3:s.ok;r(l),i.lane===l&&s.t>t+1&&n.input("tap");return}if(s instanceof Zr){s.t>t&&r(a?(s.ok+1)%3:s.ok);return}if(s instanceof Qr){let l=s.rows.filter(f=>!f.done&&f.z<i.z-.5).sort((f,g)=>g.z-f.z),c=l[0]?.z,h=l.filter(f=>f.z===c),u=h.find(f=>(s.got[f.code]||0)<(s.q.want[f.code]||0)),d=[0,1,2].find(f=>!h.some(g=>g.lane===f));c!==void 0&&r(a?h.find(f=>!s.q.want[f.code])?.lane:u?u.lane:d);return}if(s instanceof ea){let l=s.R[0];if(l){let c=l.u.findIndex(h=>h.text===l.w);r(a?(c+1)%3:c)}return}if(s instanceof ta){!s.did&&s.t>s.T-.2&&n.input(a?"tap":s.c.k);return}let o=n.field.L.filter(l=>!l.K.get&&!l.K.use&&!l.hit&&i.z-l.z>0&&i.z-l.z<9);for(let l of o){if(l.k==="hurdle"){i.z-l.z<3.4&&n.input("dive");continue}if(Math.abs(l.x-i.x)<.9){let c=[0,1,2].filter(h=>!n.field.L.some(u=>!u.K.get&&!u.K.use&&!u.hit&&Math.abs(u.z-l.z)<3.5&&Math.abs(u.x-(h-1)*1.5)<.8));c.length?r(c.sort((h,u)=>Math.abs(h-i.lane)-Math.abs(u-i.lane))[0]):i.z-l.z<3.6&&n.input("up")}}}var v0=new URLSearchParams(location.search),Bn=v0.has("test"),af=document.getElementById("ui"),Ao=document.getElementById("c"),of=document.getElementById("boot"),mf=matchMedia("(pointer:coarse)").matches,H1=n=>new Promise(e=>setTimeout(e,Bn?Math.min(n,30):n)),Ee=new lh({silent:Bn}),ye={mode:"boot",tier:0,n:1,hold:!1},qe,Ii,Re,Qs,oi,cn,_n,Lt=null,lt=null,Eo=null,xh=[],V1=0,vh=()=>{let n=qe?Hm(qe.eng.r.getContext()):null;if(n!==null&&!Bn)return n;let e=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4;return mf?e>=6&&t>=8?2:1:t>=8?2:1};async function W1(){let n=0,e=()=>{n++,of?.style.setProperty("--p",Math.min(1,n/5))};qe=await Sg(Ao,{tier:Z.set.tier>=0?Z.set.tier:vh(),step:e}),Z.set.tier<0&&vh()!==qe.eng.tier&&qe.eng.setTier(vh()),qe.eng.adapt=Z.set.tier<0&&!Bn,Re=new oh(af,vf),Ii=new rh(af,{pause:Mh,again:()=>lt?.again(),item:()=>lt?.input("item"),skip:()=>_n.skip()}),af.append(Re.wave),qe.wipe=i=>Re.wipe(i),_n=qe.newTheater(Ii,Ee),Qs=new gh(qe),oi=new mh(qe),cn=new bh(qe),addEventListener("resize",()=>{qe.eng.size(innerWidth,innerHeight),Ii.measure()});let t=new ih(Ao);t.on=q1,X1(),Ee.volume({music:Z.set.music,voice:Z.set.voice,sfx:Z.set.sfx}),Ee.rate=Z.set.slow?.86:1,await Promise.all([qe.track.load([["yard","garden"],["garden","yard"]],["gate"]).then(e),qe.friends.need(["pip"]).then(e)]),_0(!0),requestAnimationFrame(y0),location.protocol.startsWith("http")&&self===top&&navigator.serviceWorker?.register("sw.js").catch(()=>{}),of?.classList.add("bye"),setTimeout(()=>of?.remove(),600),window.ready=!0,Ee.loadFx().catch(()=>{}),Ee.load("common").catch(()=>{});for(let i of["bean","dad","miso","ollie","max","flap"])await qe.friends.need([i]).then(()=>Qs.join(i)).catch(()=>{});Ee.load("intro").catch(()=>{}),await qe.track.load([["beach","snacks"],["slides","stadium"]]).catch(()=>{})}var lf=0,m0=0;function hf(n){ye.hold||Lt?.update(n),Ee.update()}function y0(n){requestAnimationFrame(y0);let e=(n-m0)/1e3;if(m0=n,Bn||n-lf<10)return;let t=(n-lf)/1e3||.016,i=Math.min(.05,t);lf=n,hf(i),qe.eng.render(ye.hold?0:i),!ye.hold&&!ye.busy&&qe.eng.watch(t,e,Lt===lt&&!!lt)}function q1(n,e){if(!(Re.has("settings")||Re.has("gift")||ye.hold)){if(Lt===_n)n==="tap"&&_n.tap();else if(Lt===lt&&lt)lt.input(n);else if(Lt===oi&&n==="tap"&&e.clientX!==void 0&&!Re.has("card")){let t=oi.at(e.clientX,e.clientY);t&&K1(t.i)}}}function X1(){let n=null;Ao.addEventListener("pointerdown",t=>{n={x:t.clientX,y:t.clientY}}),addEventListener("pointermove",t=>{n&&(Lt===oi&&!Re.has("card")?oi.drag(t.clientY-n.y):Lt===cn&&cn.turn(t.clientX-n.x),n={x:t.clientX,y:t.clientY})});let e=()=>{n=null,oi?.drop()};addEventListener("pointerup",e),addEventListener("pointercancel",e),Ao.addEventListener("wheel",t=>{Lt===oi&&oi.scroll(t.deltaY*.02)},{passive:!0})}function cs(){Qs.close(),oi.on&&oi.close(),cn.close(),_n.on&&_n.close(),Ii.story(!1),Ii.show(!1),lt&&(lt.dispose(),qe.friends.free[lt.o.hero].push(lt.o.actor),lt=null),Lt=null,Ee.hush(),clearTimeout(V1)}function _0(n){ye.mode="title",Lt=Qs,Qs.open();for(let e of["bean","dad","miso","ollie","max","flap"])Qs.join(e);Re.title(n)}function w0(n){try{n&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{}):!n&&document.fullscreenElement&&document.exitFullscreen?.()}catch{}}async function M0(){try{ye.lock=await navigator.wakeLock?.request("screen")}catch{}}var _h=n=>n===1||(Z.stars[Ut[n-2].id]||[]).some(e=>e>0)||v0.has("all"),gf=n=>(Z.stars[Ut[n-1].id]||[]).some(e=>e>0),j1=()=>{for(let n of Ut)if(!gf(n.n))return _h(n.n)?n.n:n.n-1;return Ut.length},g0=n=>({cur:ye.n-1,stages:Ut.map(e=>({n:e.n,open:_h(e.n)&&e.n!==n,stars:Z.stars[e.id]||[]}))});function b0(){let n=mo();Re.map({xp:n.r/n.n,lv:n.l,hero:Z.hero,world:tf[0].name,stars:Jd(),max:Ut.length*9,shells:Z.shells,cur:ye.n,label:Ut[ye.n-1].race?"School Cup":"Stage "+ye.n,fix:Js().length})}async function On(n={}){ye.mode="map";let e=n.next,t=e?e-1:0;e&&(ye.n=t),await Re.wipe(async()=>{cs(),Re.clear(),await Promise.all([qe.track.load([["yard","garden"],["beach","snacks"],["slides","stadium"]],["gate"]),qe.friends.need([Z.hero])]),await oi.show(g0(e)),oi.open(ye.n-1,Z.hero),Lt=oi,b0()}),Ee.music("home"),e&&(await H1(500),ye.n=e,Ee.sfx("unlock"),await oi.show(g0()),oi.N[e-1].pop=.3,await new Promise(i=>oi.go(e-1,i)),b0(),ye.mode==="map"&&!n.quiet&&Ro(e))}function K1(n){if(n>=Ut.length){vf("worlds");return}if(!_h(n+1)){Ee.sfx("bump"),Re.toast(`Finish Stage ${n} first!`);return}Ro(n+1)}async function Ro(n){let e=Ut[n-1],t=Z.stars[e.id]||[],i=t[1]?2:t[0]?1:0;ye.n=n,ye.tier=Math.min(i,[0,1,2].find(a=>!(t[a]>=1))??2),Ee.hush(),Ee.sfx("open"),Re.card(e,{stars:t,tier:ye.tier,open:i});let s=ye.card={};Ee.say(e.name,{who:"coach"}),await Ee.load(e.id).catch(()=>{});let r=Ee.dur(e.name)+.5;e.tip.forEach(([,a],o)=>{let l=r;r+=Ee.dur(a)+.55,setTimeout(()=>{ye.card===s&&Re.has("card")&&(Re.tipOn(o),Ee.say(a,{who:"coach"}))},l*1e3)}),setTimeout(()=>{ye.card===s&&Re.tipOn(-1)},r*1e3)}var Y1=n=>{let e=n.cross.split(/\s+/),t=[];for(let i=0;i<9;i++){let s=e[i%e.length];s&&s!=="-"&&t.push([22+i*92,s])}return t};async function S0(n,e){let t=o0(e),i=n.race?T0():[];await Promise.all([qe.friends.need([...t.who,...i,Z.hero,"ollie"]),...t.pk.map(s=>Ee.load(s).catch(()=>{})),...t.pic.map(s=>Promise.all([qd(s),Vd(s)]).catch(()=>{})),qe.track.load(n.side,n.cross.split(/\s+/).filter(s=>s!=="-"))])}var T0=()=>["max","miso","dad","bean"].filter(n=>n!==Z.hero).slice(0,3);async function So(n,e){let t=Ut[n-1];ye.n=n,ye.tier=e,ye.card=null,ye.mode="swim",Z.story.go=1;let i=r0(t,e),s=!Z.story["i"+n]&&dh[n];await Re.wipe(async()=>{cs(),Re.clear(),await S0(t,i),s?(await qe.friends.need(["pip","bean","dad","miso","max","ollie","flap"]),wh(s,()=>{Z.story["i"+n]=1,ji(),Re.wipe(()=>{cs(),uf(t,i)})})):uf(t,i)})}function wh(n,e,t="story"){Lt=_n,Ii.show(!1),Ii.story(!0),qe.track.set([["yard","garden"],["garden","yard"]],[]),qe.track.want=0,_n.open(-30),_n.run(n,()=>{Ii.story(!1),e()}),Ee.music(t)}function uf(n,e){let t=Mo[Z.hero],i={...Ig(),...t.perk||{}},s=qe.friends.actor(Z.hero);s.cap(Z.caps[Z.hero]||null),s.root.rotation.y=0,qe.eng.scene.add(s.root),qe.track.set(n.side,Y1(n)),qe.track.want=1,qe.track.seed=Math.random()*6;let r=n.learn||n.n<5&&!gf(5)?"paddle":"free";lt=new Qc({...qe,hud:Ii,audio:Ee,theater:_n,gags:fh},{actor:s,hero:Z.hero,style:r,speed:Tt.speed[ye.tier]*(i.fast?1.05:1),pace:[1,.93,.86][ye.tier],air:Tt.air+(i.air?1:0)+(i.air2?1:0)+(i.air3?1:0),segs:e,learn:n.learn,perk:i,onAnswer:$1,onFinish:J1}),lt.sw.leap=i.high?1.14:1,n.race&&(lt.race=new hh(lt,T0())),lt.st=n,lt.t0=performance.now(),Ii.hero(Z.hero),Ii.show(!0),Lt=lt,ye.mode="run",Ee.hot(0),Ee.music(n.race?"race":"swim"),lt.begin(),M0()}function $1(n,e,t,i){Z.asked++,e?(Z.right++,n.id&&(Z.book[n.id]=(Z.book[n.id]||0)+1,Z.miss[n.id]&&Lg(n))):n.id&&!i&&Pg(n),!i&&n.d&&Cg(n.d,e)}function J1(n){Z.runs++,Ee.music(null),Ee.jingle(n.race?n.race.rank===1?"win":"try":"win"),Ee.sfx("cheer"),setTimeout(()=>{lt===n&&Z1(n)},Bn?0:2600)}function Z1(n){let e=n.log.filter(m=>!m.retry&&!m.call),t=e.filter(m=>m.ok).length,i=Math.max(1,e.length),s=t/i,r=n.race?.rank,a=r?[3,2,1,1][r-1]:s>=Tt.star3?3:s>=Tt.star2?2:1,o=n.st,l=o.n===0,c=mo(),h=!l&&gf(o.n),u=l?0:(Z.stars[o.id]||[])[ye.tier]||0,d=!l&&o.n<Ut.length&&_h(o.n+1),f=t*10+a*10+(a>u?15:0);if(Z.shells+=n.shells,Z.xp+=f,Z.sec+=(performance.now()-n.t0)/1e3,!l){let m=Z.stars[o.id]||(Z.stars[o.id]=[0,0,0]);m[ye.tier]=Math.max(u,a)}let g=mo();if(Eo={n:l?0:o.n,was:h,more:!l&&o.n<Ut.length,unlock:!l&&!d&&o.n<Ut.length},xh=[],g.l>c.l){let m=Object.keys(sh).map(Number).filter(x=>x>c.l&&x<=g.l).pop(),p=m&&sh[m];xh.push({tag:"Level up!",lv:g.l,title:p?p[0]:`Level ${g.l}!`,text:p?p[1]:"You are getting stronger!",say:p?p[1]:""})}r===1&&!Z.own.includes("max")&&(Z.own.push("max"),xh.push({tag:"School Cup",img:"trophy",title:"You won the cup!",text:"Max wants to swim with you now!"})),!l&&u===0&&ye.tier<2&&!r&&(ye.medal=ef[ye.tier+1]),ji();let v=m=>{let p=Un(m),x=m.k==="G"||m.k==="W"?m.pic?m.names?.[m.a]||"":m.a:"";return x&&p.includes(x)&&p!==x?ut(p).replace(ut(x),`<b>${ut(x)}</b>`):ut(p)};Re.result({stars:a,title:r?["1st place!","2nd place!","3rd place!","4th place!"][r-1]:["Good try!","Well done!","Fantastic!"][a-1],shells:n.shells,right:t,asked:e.length,best:n.best,lv0:c.l,p0:c.r/c.n,xp:f,missed:n.missed.map(m=>({who:m.fby||"coach",text:Un(m),html:v(m)})),more:Eo.more}),Ii.show(!1),[0,1,2].slice(0,a).forEach(m=>setTimeout(()=>Ee.sfx("star",m),Bn?0:560+m*450)),Ee.say(r?["You win the race!","What a close race!","What a close race!","Let's try again!"][r-1]:["One star! Good try!","Two stars! Well done!","Three stars! Fantastic!"][a-1],{who:r&&r<4?"flap":"coach",after:1.2}),setTimeout(()=>{g.l>c.l?(Re.xpTo(1,c.l),setTimeout(()=>{Re.xpTo(g.r/g.n,g.l),df()},Bn?0:1300)):(Re.xpTo(g.r/g.n,g.l),df())},Bn?0:2100)}function df(){let n=xh.shift();return!n||!Re.has("result")?!1:(Re.gift(n),Ee.jingle("level"),n.say&&Ee.say(n.say,{who:"coach",after:1.6}),!0)}async function Q1(){let n=Eo||{},e=n.n&&!Z.story["o"+n.n]&&_o[n.n]&&(n.n!==10||Z.own.includes("max"))?_o[n.n]:null,t=()=>n.unlock?On({next:n.n+1}):(ye.n=n.more?n.n+1:Math.max(1,n.n||ye.n),n.more?On().then(()=>Ro(ye.n)):On());if(!e)return t();await Re.wipe(async()=>{cs(),Re.clear(),await qe.friends.need(["pip","bean","dad","miso","max","ollie","flap"]),wh(e,()=>{Z.story["o"+n.n]=1,ji(),Ci(t)})})}async function cf(){let n=a0(),e={n:0,id:"fix",name:"Fix-It",cross:"gate - tubearch",side:[["garden","yard"],["beach","garden"],["yard","slides"]]};ye.tier=0,await Re.wipe(async()=>{cs(),Re.clear(),await S0(e,n),uf(e,n)}),Ee.say("Let's fix your mistakes!",{who:"coach",now:1})}var ni="pip",eM=["red","blue","yellow","green","pink","purple","black"],ff=80;function To(){let n=Z.own.includes(ni);Re.locker({view:ni,hero:Z.hero,shells:Z.shells,heroes:Object.entries(Mo).map(([e,t])=>({n:e,name:ia[e],tag:t.short||ia[e],short:t.short||ia[e],about:t.about,price:t.price,own:Z.own.includes(e)})),caps:n&&lo[ni].cap?[{k:"",hex:lo[ni].cap[0],line:lo[ni].cap[1],own:1,sel:!Z.caps[ni]},...eM.map(e=>({k:e,hex:Fd[e],own:Z.ocap.includes(e),sel:Z.caps[ni]===e,price:ff}))]:null})}async function tM(){ye.mode="locker",ni=Z.hero,await Re.wipe(async()=>{cs(),Re.clear(),await Promise.all([qe.track.load([["garden","snacks"],["yard","beach"]]),qe.friends.need(Object.keys(Mo))]),cn.open(),cn.put(ni,Z.caps[ni]),Lt=cn,To()}),Ee.music("home"),pf()}function pf(){let n=d0[ni];Ee.say(n,{who:ni,now:1}),cn.talk(Ee.dur(n,ni))}var yh=1;function x0(){let n=Ut[yh-1],e=a=>Z.book[a.id],t=a=>({who:a.fby||(a.k==="B"?a.by:0)||"coach",text:Un(a),html:ut(Un(a))}),i=a=>{let o=new Set;return a.filter(l=>!o.has(l.text)&&o.add(l.text))},s=i(n.bank.map(t)),r=i(n.bank.filter(e).map(t));Ee.load(n.id).catch(()=>{}),Re.book({sel:yh,name:n.name+" · "+n.goal,tabs:Ut.map(a=>({n:a.n,icon:a.icon,got:i(a.bank.filter(e).map(t)).length,all:i(a.bank.map(t)).length})),lines:r,left:s.length-r.length})}function A0(){Re.settings({...Z.set,fs:Z.set.fs??1,fsOk:mf&&document.fullscreenEnabled,on:(n,e)=>{Z.set[n]=e,Ee.volume({[n]:e}),ji()}})}function iM(n){let[e,t]=n.split(":"),i=+t;Z.set[e]=i,e==="tier"&&(qe.eng.setTier(i>=0?i:vh()),qe.eng.adapt=i<0),e==="slow"&&(Ee.rate=i?.86:1,Ee.say("Hi! I'm Pip. Let's swim!",{who:"pip",now:1})),e==="fs"&&w0(i),ji(),A0()}function nM(){let n=Math.round(Z.sec/60),e=Z.asked?Math.round(Z.right/Z.asked*100):0,t=Object.keys(Z.book).length,i=nh(),s=i<1.8?"Words":i<2.6?"Short sentences":i<3.4?"Sentences":i<4.2?"Long sentences":"Short stories";Re.sheet("grown","For grown-ups",`<p>Your child hears and reads real English sentences, chooses answers by swimming, and builds sentences word by word. Questions a child gets wrong come back later in the same swim, and again on other days.</p><h3>So far</h3><p>Swims: <b>${Z.runs}</b><br>Time swimming: <b>${n} min</b><br>Right answers: <b>${e}%</b> of ${Z.asked}<br>Sentences collected: <b>${t}</b> of ${Object.keys(Ts).length}<br>Reading level now: <b>${s}</b> (${i.toFixed(1)} of 5)<br>Waiting to be fixed: <b>${Object.keys(Z.miss).length}</b></p><h3>What World 1 teaches</h3><p>${Ut.map(r=>`${r.n}. ${ut(r.goal)}`).join("<br>")}</p><p>Everything is saved only on this device.</p><button class="btn wh" data-a="reset"><b>Start again from zero</b></button>`)}function Mh(){Lt!==lt||!lt||ye.hold||!["ready","go","out","sink"].includes(lt.phase)||(ye.hold=!0,Ee.hush(),Ee.sfx("open"),Re.pause({}))}function bf(){Re.off("pause"),ye.hold=!1,lt?.again()}var xf=()=>{for(let n of["credits","grown","settings","worlds","book","card"])if(Re.has(n))return Re.off(n),n==="card"&&(ye.card=null,Ee.hush()),Ee.sfx("back"),!0;return!1};async function vf(n,e,t){if(!ye.busy){if(Ee.unlock(),["say","swim","gift","play"].includes(n)||Ee.sfx("click"),n==="play"){if(Ee.sfx("open"),mf&&Z.set.fs!==0&&w0(!0),Ee.music("home"),Ee.say("Splash English!",{who:"pip"}),!Z.story.level){Re.off("title"),Re.levels(),Ee.say("How good is your English?",{who:"coach"});return}return ye.n=j1(),Ci(()=>On())}if(n==="level")return Z.lv=[1.25,2.1,3.1][e-1],Z.n=0,Z.story.level=+e,ji(),Ci(async()=>{await Re.wipe(async()=>{cs(),Re.clear(),await Promise.all([qe.friends.need(["pip","bean","dad","miso","max","ollie","flap"]),Ee.load("intro").catch(()=>{})]),wh(uh,()=>{Z.story.pro=1,ji(),Ci(()=>So(1,0))})})});if(n==="home")return Ci(()=>On());if(n==="stage")return ye.n=+e,Ro(ye.n);if(n==="tier"){ye.tier=+e,Re.tier(ye.tier);return}if(n==="swim")return Ee.sfx("dash"),Ci(()=>So(+e,ye.tier));if(n==="say"){t.classList.add("now"),setTimeout(()=>t.classList.remove("now"),Ee.dur(t.dataset.t,t.dataset.w)*1e3+150),ye.card={},Re.tipOn(-1),t.classList.add("now"),Ee.say(t.dataset.t,{who:t.dataset.w,now:1});return}if(n==="close")return!xf()&&Lt===cn?Ci(()=>On()):void 0;if(n==="locker")return Ci(tM);if(n==="view"){ni=e,cn.put(e,Z.caps[e]),To(),pf();return}if(n==="wear"){Z.hero=ni,ji(),Ee.sfx("item"),To();return}if(n==="buy"){let i=Mo[e].price;if(Z.shells<i)return;Z.shells-=i,Z.own.push(e),Z.hero=e,ji(),Ee.sfx("buy"),To(),pf();return}if(n==="cap"){if(e&&!Z.ocap.includes(e)){if(Z.shells<ff){Ee.sfx("bump"),Re.toast("You need more shells!");return}Z.shells-=ff,Z.ocap.push(e),Ee.sfx("buy")}e?Z.caps[ni]=e:delete Z.caps[ni],ji(),cn.put(ni,Z.caps[ni]),To();return}if(n==="book")return yh=ye.n,Ee.sfx("open"),x0();if(n==="tab")return yh=+e,x0();if(n==="fix")return Js().length?Ci(cf):void 0;if(n==="settings")return A0();if(n==="set")return iM(e);if(n==="grown")return nM();if(n==="credits")return Re.sheet("credits","Credits",p0);if(n==="reset"){if(!t.dataset.sure){t.dataset.sure=1,t.innerHTML="<b>Tap again to erase everything</b>";return}Eg(),location.reload();return}if(n==="worlds"){Re.worlds(tf.map(i=>({...i,...f0[i.n],open:i.n===1,stars:`${Jd()} / ${Ut.length*9}`}))),Ee.say("More worlds are coming soon!",{who:"coach",opt:1});return}if(n==="resume")return bf();if(n==="restart")return ye.hold=!1,Ci(()=>lt.st.n?So(lt.st.n,ye.tier):cf());if(n==="quit")return ye.hold=!1,Ci(()=>On());if(n==="gift"){Re.off("gift"),Ee.sfx("item"),!df()&&ye.medal&&(Re.toast(ye.medal+" medal is open!"),ye.medal=null);return}if(n==="replay")return Ci(()=>Eo.n?So(Eo.n,ye.tier):Js().length?cf():On());if(n==="next")return Ci(Q1)}}async function Ci(n){ye.busy=!0;try{await n()}catch(e){console.error(e.stack||e),sM()}finally{ye.busy=!1}}function sM(){if(ye.hold=!1,Lt!==null){Re.toast("No internet. Please try again!");return}Re.clear(),Ii.show(!1),Ii.story(!1),Re.lost()}document.addEventListener("visibilitychange",()=>{document.hidden?Mh():ye.lock&&M0()});addEventListener("keydown",n=>{(n.code==="Escape"||n.code==="KeyP")&&(Re?.has("pause")?bf():xf()||Mh())});addEventListener("pointerdown",()=>Ee.unlock(),{once:!0});Bn||(history.replaceState({b:1},""),history.pushState({g:1},""),addEventListener("popstate",()=>{Lt===Qs||!Re||(history.pushState({g:1},""),Re.has("pause")?bf():xf()||(Lt===lt?Mh():Lt===cn?Ci(()=>On()):Lt===oi&&Ci(async()=>{await Re.wipe(()=>{cs(),Re.clear(),_0()})})))}));Ao.addEventListener("webglcontextlost",n=>{n.preventDefault(),ye.hold=!0;let e=()=>{let t=Date.now(),i="splashEnglish.lost",s=t;try{s=+sessionStorage.getItem(i)||0,sessionStorage.setItem(i,t)}catch{}t-s>2e4?location.reload():Re?.toast("Please close the game and open it again.")};document.hidden?document.addEventListener("visibilitychange",()=>setTimeout(e,200),{once:!0}):setTimeout(e,400)});window.SE={A:ye,S:Z,act:vf,save:ji,audio:Ee,get run(){return lt},get scene(){return Lt},get w(){return qe},get scr(){return Re},get theater(){return _n},get map(){return oi},get hud(){return Ii},step:hf,bot:rf,sim(n,e={}){let t=e.dt||.03333333333333333;for(let i=0;i<n-1e-6;i+=t){if(e.bot&&lt&&Lt===lt&&(ye.bt=(ye.bt||0)+t,ye.bt>.3&&(ye.bt=0,rf(lt,e.wrong||[],e.think??2))),hf(t),e.until?.())return i;if(bt.uTime.value+=t,n-i<1.2){qe.eng.scene.updateMatrixWorld();for(let s of qe.eng.pre)s(t,qe.eng.r)}}return e.draw&&qe.eng.render(1/60),n},swim:So,toMap:On,card:Ro,STAGES:Ut,byId:Ts,play(n,e,t){cs(),Re.clear(),wh(n==="pro"?uh:n==="i"?dh[e]:n==="o"?_o[e]:fh[e],t)}};addEventListener("error",n=>{let e=n.target;e?.tagName!=="IMG"||!e.src||(e.again=(e.again||0)+1)>4||setTimeout(()=>{e.isConnected&&(e.src=e.src)},500*e.again)},!0);W1().catch(n=>{console.error(n.stack||n),window.ready="error "+n.message,window.oops?.(/webgl/i.test(n.message)?"This device cannot show 3D games.":"")});})();

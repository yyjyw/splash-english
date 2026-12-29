/* Splash English. Uses three.js (MIT) */
(()=>{var tb=Object.defineProperty;var ib=(n,e,t)=>e in n?tb(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Xf=(n,e,t)=>ib(n,typeof e!="symbol"?e+"":e,t);var Fp=0,Mu=1,Up=2;var Zr=1,Op=2,Xa=3,Oi=0,Ci=1,Gt=2,Zs=0,Ka=1,Qs=2,Su=3,Tu=4,ja=5;var wn=100,zp=101,Bp=102,Gp=103,Hp=104,Vp=200,Ya=201,Wp=202,qp=203,Au=204,ea=205,Xp=206,Kp=207,jp=208,Yp=209,$p=210,Jp=211,Zp=212,Qp=213,em=214,_l=0,wl=1,Ml=2,Ra=3,Sl=4,Tl=5,Al=6,El=7,Eu=0,tm=1,im=2,hn=0,Ru=1,Cu=2,Pu=3,Iu=4,Lu=5,ku=6,Du=7,uu="attached",nm="detached",Nu=300,ps=301,Cs=302,Qr=303,eo=304,_i=1e3,sn=1001,As=1002,yt=1003,$a=1004;var to=1005;var ht=1006,Xl=1007;var Ft=1008;var Si=1009,Fu=1010,Uu=1011,Ja=1012,Kl=1013,zi=1014,Pi=1015,Ii=1016,jl=1017,Yl=1018,ta=1020,Ou=35902,zu=35899,Bu=1021,Gu=1022,Bi=1023,Ln=1026,Fn=1027,Ps=1028,$l=1029,Is=1030,Jl=1031;var Zl=1033,io=33776,no=33777,so=33778,ao=33779,Ql=35840,ec=35841,tc=35842,ic=35843,nc=36196,sc=37492,ac=37496,rc=37488,oc=37489,ro=37490,lc=37491,cc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,bc=37816,xc=37817,vc=37818,yc=37819,_c=37820,wc=37821,Mc=36492,Sc=36494,Tc=36495,Ac=36283,Ec=36284,oo=36285,Rc=36286;var qs=2300,Xs=2301,vl=2302,du=2303,fu=2400,pu=2401,mu=2402,sm=2500;var Hu=0,lo=1,Za=2,am=3200;var Cc=0,rm=1,qt="",ii="srgb",fi="srgb-linear",Lr="linear",gt="srgb";var yl=7680;var om=519,lm=512,cm=513,hm=514,co=515,um=516,dm=517,Vu=518,Wu=519,qu=35044,ho=35048;var Xu="300 es",an=2e3,Ca=2001;function nb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var sb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sb.Float16Array=Float16Array);function ab(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fm(){let n=Pa("canvas");return n.style.display="block",n}var Kf={},Ia=null;function kr(...n){let e="THREE."+n.shift();Ia?Ia("log",e,...n):console.log(e,...n)}function pm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=pm(n);let e="THREE."+n.shift();if(Ia)Ia("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=pm(n);let e="THREE."+n.shift();if(Ia)Ia("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function rn(...n){let e=n.join(" ");e in Kf||(Kf[e]=!0,Le(...n))}function mm(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var gm={[_l]:_l,[Ml]:Al,[Sl]:Sl,[Ra]:Tl,[wl]:wl,[Al]:Ml,[El]:El,[Tl]:Ra},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,Pr=Math.PI/180,Ks=180/Math.PI;function Un(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vi[n&255]+vi[n>>8&255]+vi[n>>16&255]+vi[n>>24&255]+"-"+vi[e&255]+vi[e>>8&255]+"-"+vi[e>>16&15|64]+vi[e>>24&255]+"-"+vi[t&63|128]+vi[t>>8&255]+"-"+vi[t>>16&255]+vi[t>>24&255]+vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Ku(n,e){return(n%e+e)%e}function rb(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ob(n,e,t){return n!==e?(t-n)/(e-n):0}function Ir(n,e,t){return(1-t)*n+t*e}function lb(n,e,t,i){return Ir(n,e,1-Math.exp(-t*i))}function cb(n,e=1){return e-Math.abs(Ku(n,e*2)-e)}function hb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ub(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function db(n,e){return n+Math.floor(Math.random()*(e-n+1))}function fb(n,e){return n+Math.random()*(e-n)}function pb(n){return n*(.5-Math.random())}function mb(n){n!==void 0&&(jf=n);let e=jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gb(n){return n*Pr}function bb(n){return n*Ks}function xb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vb(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function uo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function yb(n,e,t,i,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),h=r((e+i)/2),u=a((e-i)/2),d=r((e-i)/2),f=a((i-e)/2),m=r((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Yu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ic={DEG2RAD:Pr,RAD2DEG:Ks,generateUUID:Un,clamp:et,euclideanModulo:Ku,mapLinear:rb,inverseLerp:ob,lerp:Ir,damp:lb,pingpong:cb,smoothstep:hb,smootherstep:ub,randInt:db,randFloat:fb,randFloatSpread:pb,seededRandom:mb,degToRad:gb,radToDeg:bb,isPowerOfTwo:xb,ceilPowerOfTwo:vb,floorPowerOfTwo:uo,setQuaternionFromProperEuler:yb,normalize:Yu,denormalize:ju},ed=class ed{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ed.prototype.isVector2=!0;var Ee=ed,si=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=a[r+0],f=a[r+1],m=a[r+2],v=a[r+3];if(u!==v||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*v;g<0&&(d=-d,f=-f,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[r],d=a[r+1],f=a[r+2],m=a[r+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(a/2),d=l(i/2),f=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},td=class td{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),h=2*(o*t-a*s),u=2*(a*i-r*t);return this.x=t+l*c+r*u-o*h,this.y=i+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};td.prototype.isVector3=!0;var P=td,zh=new P,Yf=new si,id=class id{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=s[0],g=s[3],p=s[6],x=s[1],_=s[4],M=s[7],A=s[2],S=s[5],b=s[8];return a[0]=r*v+o*x+l*A,a[3]=r*g+o*_+l*S,a[6]=r*p+o*M+l*b,a[1]=c*v+h*x+u*A,a[4]=c*g+h*_+u*S,a[7]=c*p+h*M+u*b,a[2]=d*v+f*x+m*A,a[5]=d*g+f*_+m*S,a[8]=d*p+f*M+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*r)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*a-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};id.prototype.isMatrix3=!0;var We=id,Bh=new We,$f=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _b(){let n={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===gt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===gt&&(s.r=Ea(s.r),s.g=Ea(s.g),s.b=Ea(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qt?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fi]:{primaries:e,whitePoint:i,transfer:Lr,toXYZ:$f,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:$f,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),n}var Qe=_b();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fa,Rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fa===void 0&&(fa=Pa("canvas")),fa.width=e.width,fa.height=e.height;let s=fa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=es(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wb=0,La=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Gh(s[r].image)):a.push(Gh(s[r]))}else a=Gh(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Mb=0,Hh=new P,Ht=class n extends kn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=sn,s=sn,a=ht,r=Ft,o=Bi,l=Si,c=n.DEFAULT_ANISOTROPY,h=qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=Un(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case As:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case As:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Nu;Ht.DEFAULT_ANISOTROPY=1;var nd=class nd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(f+1)/2,A=(p+1)/2,S=(h+d)/4,b=(u+v)/4,T=(m+g)/4;return _>M&&_>A?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=S/i,a=b/i):M>A?M<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),i=S/s,a=T/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=b/a,s=T/a),this.set(i,s,a,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nd.prototype.isVector4=!0;var Ye=nd,Cl=class extends kn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Ht({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new La(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends Cl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ts=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ql=class ql{constructor(e,t,i,s,a,r,o,l,c,h,u,d,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,h,u,d,f,m,v,g)}set(e,t,i,s,a,r,o,l,c,h,u,d,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/pa.setFromMatrixColumn(e,0).length(),a=1/pa.setFromMatrixColumn(e,1).length(),r=1/pa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=r*h,f=r*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=r*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-r*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=r*h,t[9]=v-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let d=r*h,f=r*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=r*l,f=r*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=r*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sb,e,Tb)}lookAt(e,t,i){let s=this.elements;return Vi.subVectors(e,t),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),_s.crossVectors(i,Vi),_s.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),_s.crossVectors(i,Vi)),_s.normalize(),Vo.crossVectors(Vi,_s),s[0]=_s.x,s[4]=Vo.x,s[8]=Vi.x,s[1]=_s.y,s[5]=Vo.y,s[9]=Vi.y,s[2]=_s.z,s[6]=Vo.z,s[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],x=i[3],_=i[7],M=i[11],A=i[15],S=s[0],b=s[4],T=s[8],I=s[12],R=s[1],F=s[5],O=s[9],D=s[13],U=s[2],W=s[6],$=s[10],V=s[14],Q=s[3],q=s[7],ee=s[11],ve=s[15];return a[0]=r*S+o*R+l*U+c*Q,a[4]=r*b+o*F+l*W+c*q,a[8]=r*T+o*O+l*$+c*ee,a[12]=r*I+o*D+l*V+c*ve,a[1]=h*S+u*R+d*U+f*Q,a[5]=h*b+u*F+d*W+f*q,a[9]=h*T+u*O+d*$+f*ee,a[13]=h*I+u*D+d*V+f*ve,a[2]=m*S+v*R+g*U+p*Q,a[6]=m*b+v*F+g*W+p*q,a[10]=m*T+v*O+g*$+p*ee,a[14]=m*I+v*D+g*V+p*ve,a[3]=x*S+_*R+M*U+A*Q,a[7]=x*b+_*F+M*W+A*q,a[11]=x*T+_*O+M*$+A*ee,a[15]=x*I+_*D+M*V+A*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15],x=l*f-c*d,_=o*f-c*u,M=o*d-l*u,A=r*f-c*h,S=r*d-l*h,b=r*u-o*h;return t*(v*x-g*_+p*M)-i*(m*x-g*A+p*S)+s*(m*_-v*A+p*b)-a*(m*M-v*S+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-i*(a*h-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=t*o-i*r,_=t*l-s*r,M=t*c-a*r,A=i*l-s*o,S=i*c-a*o,b=s*c-a*l,T=h*v-u*m,I=h*g-d*m,R=h*p-f*m,F=u*g-d*v,O=u*p-f*v,D=d*p-f*g,U=x*D-_*O+M*F+A*R-S*I+b*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return e[0]=(o*D-l*O+c*F)*W,e[1]=(s*O-i*D-a*F)*W,e[2]=(v*b-g*S+p*A)*W,e[3]=(d*S-u*b-f*A)*W,e[4]=(l*R-r*D-c*I)*W,e[5]=(t*D-s*R+a*I)*W,e[6]=(g*M-m*b-p*_)*W,e[7]=(h*b-d*M+f*_)*W,e[8]=(r*O-o*R+c*T)*W,e[9]=(i*R-t*O-a*T)*W,e[10]=(m*S-v*M+p*x)*W,e[11]=(u*M-h*S-f*x)*W,e[12]=(o*I-r*F-l*T)*W,e[13]=(t*F-i*I+s*T)*W,e[14]=(v*_-m*A-g*x)*W,e[15]=(h*A-u*_+d*x)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,m=a*u,v=r*h,g=r*u,p=o*u,x=l*c,_=l*h,M=l*u,A=i.x,S=i.y,b=i.z;return s[0]=(1-(v+p))*A,s[1]=(f+M)*A,s[2]=(m-_)*A,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(m+_)*b,s[9]=(g-x)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=pa.set(s[0],s[1],s[2]).length(),o=pa.set(s[4],s[5],s[6]).length(),l=pa.set(s[8],s[9],s[10]).length();a<0&&(r=-r),bn.copy(this);let c=1/r,h=1/o,u=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=an,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,v;if(l)m=a/(r-a),v=r*a/(r-a);else if(o===an)m=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Ca)m=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=an,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,v;if(l)m=1/(r-a),v=r/(r-a);else if(o===an)m=-2/(r-a),v=-(r+a)/(r-a);else if(o===Ca)m=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ql.prototype.isMatrix4=!0;var Fe=ql,pa=new P,bn=new Fe,Sb=new P(0,0,0),Tb=new P(1,1,1),_s=new P,Vo=new P,Vi=new P,Zf=new Fe,Qf=new si,qi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ab=0,ep=new P,ma=new si,jn=new Fe,Wo=new P,yr=new P,Eb=new P,Rb=new si,tp=new P(1,0,0),ip=new P(0,1,0),np=new P(0,0,1),sp={type:"added"},Cb={type:"removed"},ga={type:"childadded",child:null},Vh={type:"childremoved",child:null},Wh=!0,qh=!0,Wt=class n extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new qi,i=new si,s=new P(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new We}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Wh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.multiply(ma),this}rotateOnWorldAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.premultiply(ma),this}rotateX(e){return this.rotateOnAxis(tp,e)}rotateY(e){return this.rotateOnAxis(ip,e)}rotateZ(e){return this.rotateOnAxis(np,e)}translateOnAxis(e,t){return ep.copy(e).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tp,e)}translateY(e){return this.translateOnAxis(ip,e)}translateZ(e){return this.translateOnAxis(np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wo.copy(e):Wo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(yr,Wo,this.up):jn.lookAt(Wo,yr,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ma.setFromRotationMatrix(jn),this.quaternion.premultiply(ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sp),ga.child=e,this.dispatchEvent(ga),ga.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cb),Vh.child=e,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sp),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Eb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Rb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=e}};Wt.DEFAULT_UP=new P(0,1,0);var mt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pb={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=Ku(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Xh(r,a,e+1/3),this.g=Xh(r,a,e),this.b=Xh(r,a,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=ii){function i(a){a!==void 0&&parseFloat(a)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){let i=bm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Qe.workingToColorSpace(yi.copy(this),e),Math.round(et(yi.r*255,0,255))*65536+Math.round(et(yi.g*255,0,255))*256+Math.round(et(yi.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(yi.copy(this),t);let i=yi.r,s=yi.g,a=yi.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=ii){Qe.workingToColorSpace(yi.copy(this),e);let t=yi.r,i=yi.g,s=yi.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(Bs),xn.s===0&&(xn.h=Bs.h),Bs.s===0&&(Bs.h=xn.h);let i=Ir(xn.h,Bs.h,t),s=Ir(xn.s,Bs.s,t),a=Ir(xn.l,Bs.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new ke;ke.NAMES=bm;var is=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vn=new P,Yn=new P,Kh=new P,$n=new P,ba=new P,xa=new P,ap=new P,jh=new P,Yh=new P,$h=new P,Jh=new Ye,Zh=new Ye,Qh=new Ye,Nr=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vn.subVectors(e,t),s.cross(vn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){vn.subVectors(s,t),Yn.subVectors(i,t),Kh.subVectors(e,t);let r=vn.dot(vn),o=vn.dot(Yn),l=vn.dot(Kh),c=Yn.dot(Yn),h=Yn.dot(Kh),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(r*h-o*l)*d;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,$n.x),l.addScaledVector(r,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Jh.setScalar(0),Zh.setScalar(0),Qh.setScalar(0),Jh.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,i),Qh.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Jh,a.x),r.addScaledVector(Zh,a.y),r.addScaledVector(Qh,a.z),r}static isFrontFacing(e,t,i,s){return vn.subVectors(i,t),Yn.subVectors(e,t),vn.cross(Yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),vn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;ba.subVectors(s,i),xa.subVectors(a,i),jh.subVectors(e,i);let l=ba.dot(jh),c=xa.dot(jh);if(l<=0&&c<=0)return t.copy(i);Yh.subVectors(e,s);let h=ba.dot(Yh),u=xa.dot(Yh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(ba,r);$h.subVectors(e,a);let f=ba.dot($h),m=xa.dot($h);if(m>=0&&f<=m)return t.copy(a);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(xa,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return ap.subVectors(a,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(ap,o);let p=1/(g+v+d);return r=v*p,o=d*p,t.copy(i).addScaledVector(ba,r).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,yn):yn.fromBufferAttribute(a,r),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_r),Xo.subVectors(this.max,_r),va.subVectors(e.a,_r),ya.subVectors(e.b,_r),_a.subVectors(e.c,_r),!eu(Ib,va,ya,_a,Xo)))return!1;ws.subVectors(ya,va),Ms.subVectors(_a,ya),Gs.subVectors(va,_a);let t=[0,-ws.z,ws.y,0,-Ms.z,Ms.y,0,-Gs.z,Gs.y,ws.z,0,-ws.x,Ms.z,0,-Ms.x,Gs.z,0,-Gs.x,-ws.y,ws.x,0,-Ms.y,Ms.x,0,-Gs.y,Gs.x,0];return eu(t,va,ya,_a,Xo)?(Ko.crossVectors(ws,Ms),t=[Ko.x,Ko.y,Ko.z],eu(t,va,ya,_a,Xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new P,new P,new P,new P,new P,new P,new P,new P],yn=new P,qo=new Xi,va=new P,ya=new P,_a=new P,ws=new P,Ms=new P,Gs=new P,_r=new P,Xo=new P,Ko=new P,Hs=new P,Ib=[1,0,0,0,1,0,0,0,1];function eu(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Hs.fromArray(n,a);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=e.dot(Hs),c=t.dot(Hs),h=i.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $t=new P,jo=new Ee,Lb=0,je=class extends kn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qu,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.array)}};var Da=class extends je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends je{constructor(e,t,i){super(new Float32Array(e),t,i)}},kb=new Xi,wr=new P,tu=new P,Ni=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):kb.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(tu)),this.expandByPoint(wr.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Db=0,nn=new Fe,iu=new Wt,wa=new P,Wi=new Xi,Mr=new Xi,Cn=new P,Yo=new P,$o=new P,xt=class n extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nb(e)?Na:Da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new We().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,i){return nn.makeTranslation(e,t,i),this.applyMatrix4(nn),this}scale(e,t,i){return nn.makeScale(e,t,i),this.applyMatrix4(nn),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Wi.setFromBufferAttribute(a),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,Wi.min),$o.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Wi.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yo.addVectors(Wi.min,Mr.min),$o.addVectors(Wi.max,Mr.max),Wi.expandByPoint(Yo),Wi.expandByPoint($o)):(Wi.expandByPoint(Mr.min),Wi.expandByPoint(Mr.max))}Wi.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Cn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Cn));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(wa.fromBufferAttribute(e,c),Cn.add(wa)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new je(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new P,l[I]=new P;let h=new P,u=new P,d=new P,f=new Ee,m=new Ee,v=new Ee,g=new P,p=new P;function x(I,R,F){c[I]=c[R]=c[F]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,F),f.fromBufferAttribute(a,I),m.fromBufferAttribute(a,R),v.fromBufferAttribute(a,F),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(O),o[I].add(g),o[R].add(g),o[F].add(g),l[I].add(p),l[R].add(p),l[F].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,R=_.length;I<R;++I){let F=_[I],O=F.start,D=F.count;for(let U=O,W=Math.min(e.count,O+D);U<W;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new P,A=new P,S=new P,b=new P;function T(I){S.fromBufferAttribute(s,I),b.copy(S);let R=o[I];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),A.crossVectors(b,R);let O=A.dot(l[I])<0?-1:1;r.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,R=i.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,a=new P,r=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new je(d,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qu,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function rp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Un()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ei=new P,Ua=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix4(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.applyNormalMatrix(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.transformDirection(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.data.array)}},nu=new P,Nb=new P,Fb=new We,_n=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nu.subVectors(i,t).cross(Nb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(nu),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fb.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ub=0,Fi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Ka,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Au,this.blendDst=ea,this.blendEquation=wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _n().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zn=new P,su=new P,Jo=new P,Zo=new P,js=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){su.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Zo.copy(this.origin).sub(su);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Jo),o=Zo.dot(this.direction),l=-Zo.dot(Jo),c=Zo.lengthSq(),h=Math.abs(1-r*r),u,d,f,m;if(h>0)if(u=r*l-o,d=r*o-l,m=a*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(su).addScaledVector(Jo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);let i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,m=t.x-r.x,v=t.y-r.y,g=t.z-r.z,p=i.x-r.x,x=i.y-r.y,_=i.z-r.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(h),b,T,I,R,F,O,D,U,W,$,V,Q;if(M>=A&&M>=S?(I=l,O=u,W=m,Q=p,l>=0?(b=c,T=h,R=d,F=f,D=v,U=g,$=x,V=_):(b=h,T=c,R=f,F=d,D=g,U=v,$=_,V=x)):A>=S?(I=c,O=d,W=v,Q=x,c>=0?(b=h,T=l,R=f,F=u,D=g,U=m,$=_,V=p):(b=l,T=h,R=u,F=f,D=m,U=g,$=p,V=_)):(I=h,O=f,W=g,Q=_,h>=0?(b=l,T=c,R=u,F=d,D=m,U=v,$=p,V=x):(b=c,T=l,R=d,F=u,D=v,U=m,$=x,V=p)),I===0)return null;let q=b/I,ee=T/I,ve=1/I,we=R-q*O,st=F-ee*O,Y=D-q*W,ge=U-ee*W,Se=$-q*Q,Ue=V-ee*Q,be=Se*ge-Ue*Y,Ke=we*Ue-st*Se,jt=Y*st-ge*we;if(s){if(be<0||Ke<0||jt<0)return null}else if((be<0||Ke<0||jt<0)&&(be>0||Ke>0||jt>0))return null;let Oe=be+Ke+jt;if(Oe===0)return null;let vt=ve*(be*O+Ke*W+jt*Q);return(Oe>0?vt<0:vt>0)?null:this.at(vt/Oe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},op=new Fe,Vs=new js,Qo=new Ni,lp=new P,el=new P,tl=new P,il=new P,cp=new P,hp=new P,up=new P,nl=new Ee,sl=new Ee,al=new Ee,au=new Ye,rl=new Ye,dp=new P,ol=new P,Xe=class extends Wt{constructor(e=new xt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(r&&l){rl.setScalar(0);for(let c=0,h=r.length;c<h;c++){let u=l[c];u!==0&&(au.fromBufferAttribute(r[c],t),o?rl.addScaledVector(au,u):rl.addScaledVector(au.sub(i),u))}i.add(rl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(a),Vs.copy(e.ray).recast(e.near),!(Qo.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Qo,lp)===null||Vs.origin.distanceToSquared(lp)>(e.far-e.near)**2))&&(op.copy(a).invert(),Vs.copy(e.ray).applyMatrix4(op),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,A=_;M<A;M+=3){let S=o.getX(M),b=o.getX(M+1),T=o.getX(M+2);s=ll(this,p,e,i,c,h,u,S,b,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let x=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);s=ll(this,r,e,i,c,h,u,x,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,A=_;M<A;M+=3){let S=M,b=M+1,T=M+2;s=ll(this,p,e,i,c,h,u,S,b,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let x=g,_=g+1,M=g+2;s=ll(this,r,e,i,c,h,u,x,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ob(n,e,t,i,s,a,r,o){let l;if(e.side===Ci?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===Oi,o),l===null)return null;ol.copy(o),ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:n}}function ll(n,e,t,i,s,a,r,o,l,c){n.getVertexAttribute("position",o,el),n.getVertexAttribute("position",l,tl),n.getVertexAttribute("position",c,il);let h=Ob(n,e,t,i,el,tl,il,dp);if(h){let u=new P;Nr.getBarycoord(dp,el,tl,il,u),s&&(n.getVertexAttribute("uv",o,nl),n.getVertexAttribute("uv",l,sl),n.getVertexAttribute("uv",c,al),h.uv=new Ee().addScaledVector(nl,u.x).addScaledVector(sl,u.y).addScaledVector(al,u.z)),a&&(n.getVertexAttribute("uv1",o,nl),n.getVertexAttribute("uv1",l,sl),n.getVertexAttribute("uv1",c,al),h.uv1=new Ee().addScaledVector(nl,u.x).addScaledVector(sl,u.y).addScaledVector(al,u.z)),r&&(n.getVertexAttribute("normal",o,cp),n.getVertexAttribute("normal",l,hp),n.getVertexAttribute("normal",c,up),h.normal=new P().addScaledVector(cp,u.x).addScaledVector(hp,u.y).addScaledVector(up,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Nr.getNormal(el,tl,il,d.normal),h.face=d,h.barycoord=u}return h}var Sr=new Ye,fp=new Ye,pp=new Ye,mp=new Ye,Tr=new Ye,cl=new P,ru=new Ni,gp=new Fe,ou=new js,Ys=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,cl),this.boundingBox.expandByPoint(cl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,cl),this.boundingSphere.expandByPoint(cl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ru.copy(this.boundingSphere),ru.applyMatrix4(s),e.ray.intersectsSphere(ru)!==!1&&(gp.copy(s).invert(),ou.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ou)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Tr.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Tr),i.x=Tr.x,i.y=Tr.y,i.z=Tr.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;fp.fromBufferAttribute(s.attributes.skinIndex,e),pp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Sr.copy(t),t.set(0,0,0,0)):(Sr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Sr.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=pp.getComponent(a);if(r!==0){let o=fp.getComponent(a);mp.copy(Sr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(mp,r)}}return t.isVector4&&(t.w=Sr.w),t.applyMatrix4(this.bindMatrixInverse)}},Oa=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ln=class extends Ht{constructor(e=null,t=1,i=1,s,a,r,o,l,c=yt,h=yt,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bp=new Fe,zb=new Fe,Fr=class n{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Fe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){let o=e[a]?e[a].matrixWorld:zb;bp.multiplyMatrices(o,t[a]),bp.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ln(t,e,e,Bi,Pi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let a=e.bones[i],r=t[a];r===void 0&&(Le("Skeleton: No bone found with UUID:",a),r=new Oa),this.bones.push(r),this.boneInverses.push(new Fe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){let r=t[s];e.bones.push(r.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},wi=class extends je{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ma=new Fe,xp=new Fe,hl=[],vp=new Xi,Bb=new Fe,Ar=new Xe,Er=new Ni,ns=class extends Xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ma),vp.copy(e.boundingBox).applyMatrix4(Ma),this.boundingBox.union(vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ma),Er.copy(e.boundingSphere).applyMatrix4(Ma),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),e.ray.intersectsSphere(Er)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ma),xp.multiplyMatrices(i,Ma),Ar.matrixWorld=xp,Ar.raycast(e,hl);for(let r=0,o=hl.length;r<o;r++){let l=hl[r];l.instanceId=a,l.object=this,t.push(l)}hl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ln(new Float32Array(s*this.count),s,this.count,Ps,Pi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new Ni,Gb=new Ee(.5,.5),ul=new P,Es=class{constructor(e=new _n,t=new _n,i=new _n,s=new _n,a=new _n,r=new _n){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=an,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],m=a[8],v=a[9],g=a[10],p=a[11],x=a[12],_=a[13],M=a[14],A=a[15];if(s[0].setComponents(c-r,f-h,p-m,A-x).normalize(),s[1].setComponents(c+r,f+h,p+m,A+x).normalize(),s[2].setComponents(c+o,f+u,p+v,A+_).normalize(),s[3].setComponents(c-o,f-u,p-v,A-_).normalize(),i)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,p-g,A-M).normalize();else if(s[4].setComponents(c-l,f-d,p-g,A-M).normalize(),t===an)s[5].setComponents(c+l,f+d,p+g,A+M).normalize();else if(t===Ca)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Gb.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yp=new Fe,Il=class n{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];yp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Es),i[s].setFromProjectionMatrix(yp,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Es),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var za=class extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ll=new P,kl=new P,_p=new Fe,Rr=new js,dl=new Ni,lu=new P,wp=new P,$s=class extends Wt{constructor(e=new xt,t=new za){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Ll.fromBufferAttribute(t,s-1),kl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ll.distanceTo(kl);e.setAttribute("lineDistance",new bt(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),dl.radius+=a,e.ray.intersectsSphere(dl)===!1)return;_p.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(_p);let o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=c){let p=h.getX(v),x=h.getX(v+1),_=fl(this,e,Rr,l,p,x,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(f),p=fl(this,e,Rr,l,v,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=c){let p=fl(this,e,Rr,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=fl(this,e,Rr,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function fl(n,e,t,i,s,a,r){let o=n.geometry.attributes.position;if(Ll.fromBufferAttribute(o,s),kl.fromBufferAttribute(o,a),t.distanceSqToSegment(Ll,kl,lu,wp)>i)return;lu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(lu);if(!(c<e.near||c>e.far))return{distance:c,point:wp.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Mp=new P,Sp=new P,Ur=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)Mp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Mp.distanceTo(Sp);e.setAttribute("lineDistance",new bt(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Or=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ba=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tp=new Fe,gu=new js,pl=new Ni,ml=new P,zr=class extends Wt{constructor(e=new xt,t=new Ba){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=a,e.ray.intersectsSphere(pl)===!1)return;Tp.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Tp);let o=a/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=d,v=f;m<v;m++){let g=c.getX(m);ml.fromBufferAttribute(u,g),Ap(ml,g,l,s,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,v=f;m<v;m++)ml.fromBufferAttribute(u,m),Ap(ml,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Ap(n,e,t,i,s,a,r){let o=gu.distanceSqToPoint(n);if(o<t){let l=new P;gu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Br=class extends Ht{constructor(e=[],t=ps,i,s,a,r,o,l,c,h){super(e,t,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends Ht{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cn=class extends Ht{constructor(e,t,i=zi,s,a,r,o=yt,l=yt,c,h=Ln,u=1){if(h!==Ln&&h!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new La(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gr=class extends cn{constructor(e,t=zi,i=ps,s,a,r=yt,o=yt,l,c=Ln){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hr=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ga=class n extends xt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,r,a,0),m("z","y","x",1,-1,i,t,-e,r,a,1),m("x","z","y",1,1,e,i,t,s,r,2),m("x","z","y",1,-1,e,i,-t,s,r,3),m("x","y","z",1,-1,e,t,i,s,a,4),m("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function m(v,g,p,x,_,M,A,S,b,T,I){let R=M/b,F=A/T,O=M/2,D=A/2,U=S/2,W=b+1,$=T+1,V=0,Q=0,q=new P;for(let ee=0;ee<$;ee++){let ve=ee*F-D;for(let we=0;we<W;we++){let st=we*R-O;q[v]=st*x,q[g]=ve*_,q[p]=U,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[p]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(we/b),u.push(1-ee/T),V+=1}}for(let ee=0;ee<T;ee++)for(let ve=0;ve<b;ve++){let we=d+ve+W*ee,st=d+ve+W*(ee+1),Y=d+(ve+1)+W*(ee+1),ge=d+(ve+1)+W*ee;l.push(we,st,ge),l.push(st,Y,ge),Q+=6}o.addGroup(f,Q,I),f+=Q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vr=class n extends xt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],u=[],d=[],f=[],m=0,v=[],g=i/2,p=0;x(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function x(){let M=new P,A=new P,S=0,b=(t-e)/i;for(let T=0;T<=a;T++){let I=[],R=T/a,F=R*(t-e)+e;for(let O=0;O<=s;O++){let D=O/s,U=D*l+o,W=Math.sin(U),$=Math.cos(U);A.x=F*W,A.y=-R*i+g,A.z=F*$,u.push(A.x,A.y,A.z),M.set(W,b,$).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-R),I.push(m++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<a;I++){let R=v[I][T],F=v[I+1][T],O=v[I+1][T+1],D=v[I][T+1];(e>0||I!==0)&&(h.push(R,F,D),S+=3),(t>0||I!==a-1)&&(h.push(F,O,D),S+=3)}c.addGroup(p,S,0),p+=S}function _(M){let A=m,S=new Ee,b=new P,T=0,I=M===!0?e:t,R=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let F=m;for(let O=0;O<=s;O++){let U=O/s*l+o,W=Math.cos(U),$=Math.sin(U);b.x=I*$,b.y=g*R,b.z=I*W,u.push(b.x,b.y,b.z),d.push(0,R,0),S.x=W*.5+.5,S.y=$*.5*R+.5,f.push(S.x,S.y),m++}for(let O=0;O<s;O++){let D=A+O,U=F+O;M===!0?h.push(U,U+1,D):h.push(U+1,U,D),T+=3}c.addGroup(p,T,M===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wr=class n extends xt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],h=1/t,u=new P,d=new Ee,f=new P,m=new P,v=new P,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let x=0;x<=t;x++){let _=i+x*h*s,M=Math.sin(_),A=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*A,r.push(u.x,u.y,u.z),d.x=x/t,d.y=S/(e.length-1),o.push(d.x,d.y);let b=l[3*S+0]*M,T=l[3*S+1],I=l[3*S+0]*A;c.push(b,T,I)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let M=_+x*e.length,A=M,S=M+e.length,b=M+e.length+1,T=M+1;a.push(A,S,T),a.push(b,T,S)}this.setIndex(a),this.setAttribute("position",new bt(r,3)),this.setAttribute("uv",new bt(o,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Mi=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let x=p*d-r;for(let _=0;_<c;_++){let M=_*u-a;m.push(M,-x,0),v.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,M=x+c*(p+1),A=x+1+c*(p+1),S=x+1+c*p;f.push(_,M,S),f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qr=class n extends xt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let x=[],_=p/i,M=r+_*o,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A),b=0;p===0&&r===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let I=T/t,R=s+I*a;u.x=-S*Math.cos(R),u.y=A,u.z=S*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(I+b,1-_),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let _=h[p][x+1],M=h[p][x],A=h[p+1][x],S=h[p+1][x+1];(p!==0||r>0)&&f.push(_,M,S),(p!==i-1||l<Math.PI)&&f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ia(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ep(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ep(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ti(n){let e={};for(let t=0;t<n.length;t++){let i=ia(n[t]);for(let s in i)e[s]=i[s]}return e}function Ep(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $u(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var xm={clone:ia,merge:Ti},Vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tt=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vb,this.fragmentShader=Wb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=Hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dl=class extends tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Js=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ri=class extends Js{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nl=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function qb(n){function e(s,a){return n[s]-n[a]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Rp(n,e,t){let i=n.length,s=new n.constructor(i);for(let a=0,r=0;r!==i;++a){let o=t[a]*e;for(let l=0;l!==e;++l)s[r++]=n[o+l]}return s}function Xb(n,e,t,i){let s=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[s++];if(a===void 0)return;let r=a[i];if(r!==void 0)if(Array.isArray(r))do r=a[i],r!==void 0&&(e.push(a.time),t.push(...r)),a=n[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[i],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=n[s++];while(a!==void 0);else do r=a[i],r!==void 0&&(e.push(a.time),t.push(r)),a=n[s++];while(a!==void 0)}var Dn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let r;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Dn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case pu:a=e,o=2*t-i;break;case mu:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:r=e,l=2*i-t;break;case mu:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*v+.5*m,M=f*g-f*v;for(let A=0;A!==o;++A)a[A]=p*r[h+A]+x*r[c+A]+_*r[l+A]+M*r[u+A];return a}},Ol=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*u+r[l+d]*h;return a}},zl=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bl=class extends Dn{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),v=1-m;for(let g=0;g!==o;++g)a[g]=r[c+g]*v+r[l+g]*m;return a}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let v=r[c+m],g=r[l+m],p=f*d+m*2,x=u[p],_=u[p+1],M=e*d+m*2,A=h[M],S=h[M+1],b=jb(i,t,x,A,s);a[m]=vm(b,v,_,S,g)}return a}};function vm(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function Kb(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function jb(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=vm(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Kb(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Ui=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Cr(e.settings)&&(i.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Cr(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Cr(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&ab(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vl,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let u=o*i,d=r*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Cr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Xs;var as=class extends Ui{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=qs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}};Xr.prototype.ValueTypeName="color";var rs=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}};rs.prototype.ValueTypeName="number";var Gl=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(a,0,r,c-o,r,c,l);return a}},os=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Ui{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=qs;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Ui{constructor(e,t,i,s){super(e,t,i,s)}};Rs.prototype.ValueTypeName="vector";var Kr=class{constructor(e="",t=-1,i=[],s=sm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let r=0,o=i.length;r!==o;++r)t.push($b(i[r]).scale(s));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=i.length;a!==r;++a)t.push(Ui.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=qb(l);l=Rp(l,1,h),c=Rp(c,1,h),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new rs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let r=[];for(let o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return r}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rs;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return Xr;case"quaternion":return os;case"bool":case"boolean":return as;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function $b(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yb(n.type);if(n.times===void 0){let i=[],s=[];Xb(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Cr(n.settings)&&(t.settings={inTangents:Ts(n.settings.inTangents,Float32Array),outTangents:Ts(n.settings.outTangents,Float32Array)}),t}var In={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ip(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ip(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ip(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hl=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ym=new Hl,Nn=class{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qn={},bu=class extends Error{constructor(e,t){super(e),this.response=t}},Ha=class extends Nn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=In.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Qn[e]!==void 0){Qn[e].push({onLoad:t,onProgress:i,onError:s});return}Qn[e]=[],Qn[e].push({onLoad:t,onProgress:i,onError:s});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Qn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,v=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:M})=>{if(_)p.close();else{v+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let S=0,b=h.length;S<b;S++){let T=h[S];T.onProgress&&T.onProgress(A)}p.enqueue(M),x()}},_=>{p.error(_)})}}});return new Response(g)}else throw new bu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{In.add(`file:${e}`,c);let h=Qn[e];delete Qn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Qn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Qn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sa=new WeakMap,Vl=class extends Nn{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=In.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let u=Sa.get(r);u===void 0&&(u=[],Sa.set(r,u)),u.push({onLoad:t,onError:s})}return r}let o=Pa("img");function l(){h(),t&&t(this);let u=Sa.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Sa.delete(this),a.manager.itemEnd(e)}function c(u){h(),s&&s(u),In.remove(`image:${e}`);let d=Sa.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Sa.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),In.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var cs=class extends Nn{constructor(e){super(e)}load(e,t,i,s){let a=new Ht,r=new Vl(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}},Va=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var cu=new Fe,Lp=new P,kp=new P,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lp),kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Ca||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gl=new P,bl=new si,Pn=new P,hs=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gl,bl,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,bl,Pn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(gl,bl,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,bl,Pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new P,Dp=new Ee,Np=new Ee,ni=class extends hs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Np),t.subVectors(Np,Dp)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xu=class extends Wa{constructor(){super(new ni(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},jr=class extends Va{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new xu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vu=class extends Wa{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}},Yr=class extends Va{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},us=class extends hs{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yu=class extends Wa{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Va{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new yu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},fs=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hu=new WeakMap,Jr=class extends Nn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=In.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{hu.has(r)===!0?(s&&s(hu.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return In.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hu.set(l,c),In.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});In.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ta=-90,Aa=1,qa=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(Ta,Aa,e,t);s.layers=this.layers,this.add(s);let a=new ni(Ta,Aa,e,t);a.layers=this.layers,this.add(a);let r=new ni(Ta,Aa,e,t);r.layers=this.layers,this.add(r);let o=new ni(Ta,Aa,e,t);o.layers=this.layers,this.add(o);let l=new ni(Ta,Aa,e,t);l.layers=this.layers,this.add(l);let c=new ni(Ta,Aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===an)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wl=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ju="\\[\\]\\.:\\/",Jb=new RegExp("["+Ju+"]","g"),Zu="[^"+Ju+"]",Zb="[^"+Ju.replace("\\.","")+"]",Qb=/((?:WC+[\/:])*)/.source.replace("WC",Zu),ex=/(WCOD+)?/.source.replace("WCOD",Zb),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),nx=new RegExp("^"+Qb+ex+tx+ix+"$"),sx=["material","materials","bones","map"],xl=["__proto__","constructor","prototype"],_u=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jb,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);sx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(xl.includes(i)||xl.includes(t.objectIndex)||xl.includes(s)||xl.includes(a)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=_u;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HM=new Float32Array(1);var sd=class sd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};sd.prototype.isMatrix2=!0;var wu=sd;function Qu(n,e,t,i){let s=ax(i);switch(t){case Bu:return n*e;case Ps:return n*e/s.components*s.byteLength;case $l:return n*e/s.components*s.byteLength;case Is:return n*e*2/s.components*s.byteLength;case Jl:return n*e*2/s.components*s.byteLength;case Gu:return n*e*3/s.components*s.byteLength;case Bi:return n*e*4/s.components*s.byteLength;case Zl:return n*e*4/s.components*s.byteLength;case io:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:case ic:return Math.max(n,16)*Math.max(e,8)/4;case Ql:case tc:return Math.max(n,8)*Math.max(e,8)/2;case nc:case sc:case rc:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ac:case ro:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ac:case Ec:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ax(n){switch(n){case Si:case Fu:return{byteLength:1,components:1};case Ja:case Uu:case Ii:return{byteLength:2,components:1};case jl:case Yl:return{byteLength:2,components:4};case zi:case Kl:case Pi:return{byteLength:4,components:1};case Ou:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hm(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function ox(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let v=d[f],g=d[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let g=d[m];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Lx=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qx=`#ifdef USE_ANISOTROPY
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,rv=`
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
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
#endif`,wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ly=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform float backgroundBlurriness;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,py=`#if DEPTH_PACKING == 3200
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
}`,my=`#define DISTANCE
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
}`,gy=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define PHONG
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
}`,Py=`#define PHONG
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define STANDARD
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
}`,ky=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,zy=`uniform float rotation;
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
}`,By=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:dx,alphatest_pars_fragment:fx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:bx,begin_vertex:xx,beginnormal_vertex:vx,bsdfs:yx,iridescence_fragment:_x,bumpmap_pars_fragment:wx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ax,color_fragment:Ex,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Px,common:Ix,defaultnormal_vertex:Lx,displacementmap_pars_vertex:kx,displacementmap_vertex:Dx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Fx,colorspace_fragment:Ux,colorspace_pars_fragment:Ox,envmap_fragment:zx,envmap_common_pars_fragment:Bx,envmap_pars_fragment:Gx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Qx,envmap_vertex:Vx,fog_vertex:Wx,fog_pars_vertex:qx,fog_fragment:Xx,fog_pars_fragment:Kx,gradientmap_pars_fragment:jx,lightmap_pars_fragment:Yx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Jx,lights_pars_begin:Zx,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:iv,lights_phong_pars_fragment:nv,lights_physical_fragment:sv,lights_physical_pars_fragment:av,lights_fragment_begin:rv,lights_fragment_maps:ov,lights_fragment_end:lv,lightprobes_pars_fragment:cv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:bv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:vv,morphinstance_vertex:yv,morphcolor_vertex:_v,morphnormal_vertex:wv,morphtarget_pars_vertex:Mv,morphtarget_vertex:Sv,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Ev,normal_pars_vertex:Rv,normal_vertex:Cv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:kv,iridescence_pars_fragment:Dv,opaque_fragment:Nv,packing:Fv,premultiplied_alpha_fragment:Uv,project_vertex:Ov,dithering_fragment:zv,dithering_pars_fragment:Bv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Wv,shadowmap_vertex:qv,shadowmask_pars_fragment:Xv,skinbase_vertex:Kv,skinning_pars_vertex:jv,skinning_vertex:Yv,skinnormal_vertex:$v,specularmap_fragment:Jv,specularmap_pars_fragment:Zv,tonemapping_fragment:Qv,tonemapping_pars_fragment:ey,transmission_fragment:ty,transmission_pars_fragment:iy,uv_pars_fragment:ny,uv_pars_vertex:sy,uv_vertex:ay,worldpos_vertex:ry,background_vert:oy,background_frag:ly,backgroundCube_vert:cy,backgroundCube_frag:hy,cube_vert:uy,cube_frag:dy,depth_vert:fy,depth_frag:py,distance_vert:my,distance_frag:gy,equirect_vert:by,equirect_frag:xy,linedashed_vert:vy,linedashed_frag:yy,meshbasic_vert:_y,meshbasic_frag:wy,meshlambert_vert:My,meshlambert_frag:Sy,meshmatcap_vert:Ty,meshmatcap_frag:Ay,meshnormal_vert:Ey,meshnormal_frag:Ry,meshphong_vert:Cy,meshphong_frag:Py,meshphysical_vert:Iy,meshphysical_frag:Ly,meshtoon_vert:ky,meshtoon_frag:Dy,points_vert:Ny,points_frag:Fy,shadow_vert:Uy,shadow_frag:Oy,sprite_vert:zy,sprite_frag:By},mo=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ga(5,5,5),a=new tt({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ci,blending:Zs});a.uniforms.tEquirect.value=t;let r=new Xe(s,a),o=t.minFilter;return t.minFilter===Ft&&(t.minFilter=ht),new qa(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},Dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qa(1,10,null),this._boxMesh=new Xe(new Ga(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ps||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_m(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nc(n,e,t){return new mo(n,{minFilter:Ft,generateMipmaps:e,type:Ii,colorSpace:fi,depthBuffer:t})}function er(n,e,t){return new tt({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Ci,blending:Zs,depthTest:!1,depthWrite:!1})}function _m(n){return er(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wm(n){return er(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gy=256,Mm=256,Hy=512,od=class{constructor(e){this._cubeMapGenerator=new Dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(uo(6/a),16),Gy),o=Math.min(2*r,Mm),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Nc(r,!1,!1),i.texture.minFilter=ht);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ps||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(uo(s),Mm),Hy);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vy(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},zn={basic:{uniforms:Ti([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ti([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ti([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ti([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ti([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ti([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ti([me.points,me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ti([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ti([me.common,me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ti([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ti([me.sprite,me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Ti([me.common,me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Ti([me.lights,me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};zn.physical={uniforms:Ti([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Lc={r:0,b:0,g:0},Wy=new Fe,Vm=new We;Vm.set(-1,0,0,0,1,0,0,0,1);function qy(n,e,t,i,s,a){let r=new ke(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let b=S.mapping;(b===ps||b===Cs||b===Qr||b===eo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=e.get(S)}return S}function g(A){let S=A.background,b=f.get(A);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(A,b));let T=A.backgroundBlurriness;if(b.texture!==S||b.version!==S.pmremVersion||b.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new od(n)),b.renderTarget=m.fromTexture(S,T,b.renderTarget),b.texture!==S&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),S.addEventListener("dispose",b.onTextureDispose),b.texture=S),b.version=S.pmremVersion,b.blurriness=T}return b.renderTarget.texture}function p(A){let S=!1,b=v(A);b===null?_(r,o):b&&b.isColor&&(_(b,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,S){let b=v(S);b&&b.isCubeTexture?(c===void 0&&(c=new Xe(new Ga(1,1,1),new tt({name:"BackgroundCubeMaterial",uniforms:ia(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vm),c.material.toneMapped=Qe.getTransfer(b.colorSpace)!==gt,(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Xe(new Mi(2,2),new tt({name:"BackgroundMaterial",uniforms:ia(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(b.colorSpace)!==gt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function _(A,S){A.getRGB(Lc,$u(n)),t.buffers.color.setClear(Lc.r,Lc.g,Lc.b,S,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return r},setClearColor:function(A,S=1){r.set(A),o=S,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,_(r,o)},render:p,addToRenderList:x,dispose:M}}function Xy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),a=s,r=!1;function o(F,O,D,U,W){let $=!1,V=u(F,U,D,O);a!==V&&(a=V,c(a.object)),$=f(F,U,D,W),$&&m(F,U,D,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,M(F,O,D,U),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,O,D,U){let W=U.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let V=F.isInstancedMesh===!0?F.id:0,Q=$[V];Q===void 0&&(Q={},$[V]=Q);let q=Q[D.id];q===void 0&&(q={},Q[D.id]=q);let ee=q[W];return ee===void 0&&(ee=d(l()),q[W]=ee),ee}function d(F){let O=[],D=[],U=[];for(let W=0;W<t;W++)O[W]=0,D[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:U,object:F,attributes:{},index:null}}function f(F,O,D,U){let W=a.attributes,$=O.attributes,V=0,Q=D.getAttributes();for(let q in Q)if(Q[q].location>=0){let ve=W[q],we=$[q];if(we===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(we=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(we=F.instanceColor)),ve===void 0||ve.attribute!==we||we&&ve.data!==we.data)return!0;V++}return a.attributesNum!==V||a.index!==U}function m(F,O,D,U){let W={},$=O.attributes,V=0,Q=D.getAttributes();for(let q in Q)if(Q[q].location>=0){let ve=$[q];ve===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ve=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ve=F.instanceColor));let we={};we.attribute=ve,ve&&ve.data&&(we.data=ve.data),W[q]=we,V++}a.attributes=W,a.attributesNum=V,a.index=U}function v(){let F=a.newAttributes;for(let O=0,D=F.length;O<D;O++)F[O]=0}function g(F){p(F,0)}function p(F,O){let D=a.newAttributes,U=a.enabledAttributes,W=a.attributeDivisors;D[F]=1,U[F]===0&&(n.enableVertexAttribArray(F),U[F]=1),W[F]!==O&&(n.vertexAttribDivisor(F,O),W[F]=O)}function x(){let F=a.newAttributes,O=a.enabledAttributes;for(let D=0,U=O.length;D<U;D++)O[D]!==F[D]&&(n.disableVertexAttribArray(D),O[D]=0)}function _(F,O,D,U,W,$,V){V===!0?n.vertexAttribIPointer(F,O,D,W,$):n.vertexAttribPointer(F,O,D,U,W,$)}function M(F,O,D,U){v();let W=U.attributes,$=D.getAttributes(),V=O.defaultAttributeValues;for(let Q in $){let q=$[Q];if(q.location>=0){let ee=W[Q];if(ee===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){let ve=ee.normalized,we=ee.itemSize,st=e.get(ee);if(st===void 0)continue;let Y=st.buffer,ge=st.type,Se=st.bytesPerElement,Ue=ge===n.INT||ge===n.UNSIGNED_INT||ee.gpuType===Kl;if(ee.isInterleavedBufferAttribute){let be=ee.data,Ke=be.isInterleavedBuffer===!0?be.stride:be.itemSize,jt=ee.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Oe=0;Oe<q.locationSize;Oe++)p(q.location+Oe,be.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Oe=0;Oe<q.locationSize;Oe++)g(q.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Oe=0;Oe<q.locationSize;Oe++)_(q.location+Oe,we/q.locationSize,ge,ve,Ke*Se,(jt+we/q.locationSize*Oe)*Se,Ue)}else{if(ee.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)p(q.location+be,ee.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<q.locationSize;be++)g(q.location+be);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let be=0;be<q.locationSize;be++)_(q.location+be,we/q.locationSize,ge,ve,we*Se,we/q.locationSize*be*Se,Ue)}}else if(V!==void 0){let ve=V[Q];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(q.location,ve);break;case 3:n.vertexAttrib3fv(q.location,ve);break;case 4:n.vertexAttrib4fv(q.location,ve);break;default:n.vertexAttrib1fv(q.location,ve)}}}}x()}function A(){I();for(let F in i){let O=i[F];for(let D in O){let U=O[D];for(let W in U){let $=U[W];for(let V in $)h($[V].object),delete $[V];delete U[W]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let O=i[F.id];for(let D in O){let U=O[D];for(let W in U){let $=U[W];for(let V in $)h($[V].object),delete $[V];delete U[W]}}delete i[F.id]}function b(F){for(let O in i){let D=i[O];for(let U in D){let W=D[U];if(W[F.id]===void 0)continue;let $=W[F.id];for(let V in $)h($[V].object),delete $[V];delete W[F.id]}}}function T(F){for(let O in i){let D=i[O],U=F.isInstancedMesh===!0?F.id:0,W=D[U];if(W!==void 0){for(let $ in W){let V=W[$];for(let Q in V)h(V[Q].object),delete V[Q];delete W[$]}delete D[U],Object.keys(D).length===0&&delete i[O]}}}function I(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Ky(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function jy(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==Bi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Si&&b!==Pi&&!T&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:A,samples:S}}function Yy(n){let e=this,t=null,i=0,s=!1,a=!1,r=new _n,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||a&&!g)a?h(null):c();else{let x=a?0:i,_=x*4,M=p.clippingState||null;l.value=M,M=h(m,d,_,f);for(let A=0;A!==_;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,M=f;_!==v;++_,M+=4)r.copy(u[_]).applyMatrix4(x,o),r.normal.toArray(g,M),g[M+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Sm=256,$y=3,Jy=20,Wm=256,qm=16,Zy=3,Qy=new P,e1=new ke,Fc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=Qy}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(e1));let g=new qa(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sm,uo(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===Cs?this._setSize(e.image.length===0?Sm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Nc(e,!1,!1),i=Math.log2(e)-$y;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t1(),this._integrationMaterial=i1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/qm);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-Zy)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Wm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n1());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function t1(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wm}u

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
	`)}function i1(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qm}},`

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
	`)}function n1(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function s1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){let f=d.mapping;if(f===Qr||f===eo)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new mo(m.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Qr||f===eo,v=f===ps||f===Cs;if(m||v){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Fc(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Fc(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Qr?d.mapping=ps:f===eo&&(d.mapping=Cs),d}function l(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function a1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rn("WebGLRenderer: "+i+" extension not supported."),s}}}function r1(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],r.unregister(m);let v=a.get(m);v&&(e.remove(v),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,_=g.count>=65535?Na:Da,M=new _(Math.ceil(x/3)*6,1),A=M.array;if(v!==null){let b=v.array;p=v.version;for(let T=0,I=0;T<x;T+=3){let R=b[T+0],F=b[T+1],O=b[T+2];A[I++]=R,A[I++]=F,A[I++]=F,A[I++]=O,A[I++]=O,A[I++]=R}}else{p=g.version;for(let b=0,T=0;b<x;b+=3){let I=b+0,R=b+1,F=b+2;A[T++]=I,A[T++]=R,A[T++]=R,A[T++]=F,A[T++]=F,A[T++]=I}}M.version=p;let S=a.get(m);S&&e.remove(S),a.set(m,M)}function d(m){let v=a.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return a.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function o1(n,e,t){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){n.drawElements(i,d,a,u*r),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,a,u*r,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function l1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ge("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function c1(n,e,t){let i=new WeakMap,s=new Ye;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let M=o.attributes.position.count*_,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*u),b=new ts(S,M,A,u);b.type=Pi,b.needsUpdate=!0;let T=_*4;for(let R=0;R<u;R++){let F=g[R],O=p[R],D=x[R],U=M*A*4*R;for(let W=0;W<F.count;W++){let $=W*T;f===!0&&(s.fromBufferAttribute(F,W),S[U+$+0]=s.x,S[U+$+1]=s.y,S[U+$+2]=s.z,S[U+$+3]=0),m===!0&&(s.fromBufferAttribute(O,W),S[U+$+4]=s.x,S[U+$+5]=s.y,S[U+$+6]=s.z,S[U+$+7]=0),v===!0&&(s.fromBufferAttribute(D,W),S[U+$+8]=s.x,S[U+$+9]=s.y,S[U+$+10]=s.z,S[U+$+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new Ee(M,A)},i.set(o,d),o.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function h1(n,e,t,i,s){let a=new WeakMap;function r(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var u1={[Ru]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[ku]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Lu]:"CUSTOM_TONE_MAPPING"};function d1(n,e,t,i,s,a){let r=new Vt(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xe(h,u),f=new us(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,x=null,_=[],M=!1,A=performance.now();this.setSize=function(S,b){r.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let T=0;T<_.length;T++){let I=_[T];I.setSize&&I.setSize(S,b)}},this.setEffects=function(S){_=S,M=_.length>0&&_[0].isRenderPass===!0;let b=r.width,T=r.height;_.length>0&&o===null&&(o=new Vt(b,T,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(b,T,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(R=>R.needsDepthTexture===!0);I!==(r.depthTexture!==null)&&(I===!0&&c===null&&(c=new cn(b,T),a===!0&&(c.format=Fn,c.type=ta)),r.dispose(),r.depthTexture=I?c:null,r.resolveDepthBuffer=I,r.storeMultisampledDepthBuffer=I);for(let R=0;R<_.length;R++){let F=_[R];F.setSize&&F.setSize(b,T),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,b){if(g||S.toneMapping===hn&&_.length===0)return!1;if(x=b,b!==null){let T=b.width,I=b.height;(r.width!==T||r.height!==I)&&this.setSize(T,I)}return M===!1&&S.setRenderTarget(r),p=S.toneMapping,S.toneMapping=hn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,g=!0;let b=performance.now(),T=(b-A)/1e3;A=b;let I=r,R=o;for(let F=0;F<_.length;F++){let O=_[F];O.enabled!==!1&&(O.render(S,R,I,T),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,u.defines={},Qe.getTransfer(m)===gt&&(u.defines.SRGB_TRANSFER="");let F=u1[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(x),S.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Xm=new Ht,Km=new cn(1,1),jm=new Gr(1),Ym=new ts,$m=new Pl,Jm=new Br,Tm=[],Am=[],Em=new Float32Array(16),Rm=new Float32Array(9),Cm=new Float32Array(4);function tr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Tm[s];if(a===void 0&&(a=new Float32Array(s),Tm[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function ai(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ri(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Oc(n,e){let t=Am[e];t===void 0&&(t=new Int32Array(e),Am[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2fv(this.addr,e),ri(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ai(t,e))return;n.uniform3fv(this.addr,e),ri(t,e)}}function g1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4fv(this.addr,e),ri(t,e)}}function b1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ri(t,e)}else{if(ai(t,i))return;Cm.set(i),n.uniformMatrix2fv(this.addr,!1,Cm),ri(t,i)}}function x1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ri(t,e)}else{if(ai(t,i))return;Rm.set(i),n.uniformMatrix3fv(this.addr,!1,Rm),ri(t,i)}}function v1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ai(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ri(t,e)}else{if(ai(t,i))return;Em.set(i),n.uniformMatrix4fv(this.addr,!1,Em),ri(t,i)}}function y1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2iv(this.addr,e),ri(t,e)}}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;n.uniform3iv(this.addr,e),ri(t,e)}}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4iv(this.addr,e),ri(t,e)}}function S1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ai(t,e))return;n.uniform2uiv(this.addr,e),ri(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ai(t,e))return;n.uniform3uiv(this.addr,e),ri(t,e)}}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ai(t,e))return;n.uniform4uiv(this.addr,e),ri(t,e)}}function zc(n){return n.version===0&&(n.compareFunction=Wu,n.needsUpdate=!0),n}function R1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=zc(Km):a=Xm,t.setTexture2D(e||a,s)}function C1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$m,s)}function P1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zc(jm):a=Jm,t.setTextureCube(e||a,s)}function I1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ym,s)}function L1(n){switch(n){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return b1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return _1;case 35668:case 35672:return w1;case 35669:case 35673:return M1;case 5125:return S1;case 36294:return T1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}function k1(n,e){n.uniform1fv(this.addr,e)}function D1(n,e){let t=tr(e,this.size,2);n.uniform2fv(this.addr,t)}function N1(n,e){let t=tr(e,this.size,3);n.uniform3fv(this.addr,t)}function F1(n,e){let t=tr(e,this.size,4);n.uniform4fv(this.addr,t)}function U1(n,e){let t=tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O1(n,e){let t=tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z1(n,e){let t=tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B1(n,e){n.uniform1iv(this.addr,e)}function G1(n,e){n.uniform2iv(this.addr,e)}function H1(n,e){n.uniform3iv(this.addr,e)}function V1(n,e){n.uniform4iv(this.addr,e)}function W1(n,e){n.uniform1uiv(this.addr,e)}function q1(n,e){n.uniform2uiv(this.addr,e)}function X1(n,e){n.uniform3uiv(this.addr,e)}function K1(n,e){n.uniform4uiv(this.addr,e)}function j1(n,e,t){let i=this.cache,s=e.length,a=Oc(t,s);ai(i,a)||(n.uniform1iv(this.addr,a),ri(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=zc(Km):r=Xm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Y1(n,e,t){let i=this.cache,s=e.length,a=Oc(t,s);ai(i,a)||(n.uniform1iv(this.addr,a),ri(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||$m,a[r])}function $1(n,e,t){let i=this.cache,s=e.length,a=Oc(t,s);ai(i,a)||(n.uniform1iv(this.addr,a),ri(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zc(jm):r=Jm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function J1(n,e,t){let i=this.cache,s=e.length,a=Oc(t,s);ai(i,a)||(n.uniform1iv(this.addr,a),ri(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Ym,a[r])}function Z1(n){switch(n){case 5126:return k1;case 35664:return D1;case 35665:return N1;case 35666:return F1;case 35674:return U1;case 35675:return O1;case 35676:return z1;case 5124:case 35670:return B1;case 35667:case 35671:return G1;case 35668:case 35672:return H1;case 35669:case 35673:return V1;case 5125:return W1;case 36294:return q1;case 36295:return X1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return J1}}var ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=L1(t.type)}},cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},ad=/(\w+)(\])?(\[|\.)?/g;function Pm(n,e){n.seq.push(e),n.map[e.id]=e}function Q1(n,e,t){let i=n.name,s=i.length;for(ad.lastIndex=0;;){let a=ad.exec(i),r=ad.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Pm(t,c===void 0?new ld(o,n,e):new cd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new hd(o),Pm(t,u)),t=u}}}var Qa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Q1(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Im(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var e_=37297,t_=0;function i_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Lm=new We;function n_(n){Qe._getMatrix(Lm,Qe.workingColorSpace,n);let e=`mat3( ${Lm.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Lr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function km(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+i_(n.getShaderSource(e),o)}else return a}function s_(n,e){let t=n_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a_={[Ru]:"Linear",[Cu]:"Reinhard",[Pu]:"Cineon",[Iu]:"ACESFilmic",[ku]:"AgX",[Du]:"Neutral",[Lu]:"Custom"};function r_(n,e){let t=a_[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new P;function o_(){Qe.getLuminanceCoefficients(kc);let n=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function c_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function h_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function po(n){return n!==""}function Dm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(n){return n.replace(u_,d_)}function d_(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(t)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(n){return n.replace(f_,p_)}function p_(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Um(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var m_={[Zr]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function g_(n){return m_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b_={[Cs]:"ENVMAP_MODE_REFRACTION"};function x_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":b_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v_={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[tm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function y_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":v_[n.combine]||"ENVMAP_BLENDING_NONE"}function __(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=g_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x_(t),u=y_(t),d=l_(t),f=c_(a),m=s.createProgram(),v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(po).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(po).join(`
`),g.length>0&&(g+=`
`)):(v=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),g=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hn?"#define TONE_MAPPING":"",t.toneMapping!==hn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==hn?r_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,s_("linearToOutputTexel",t.outputColorSpace),o_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),r=ud(r),r=Dm(r,t),r=Nm(r,t),o=ud(o),o=Dm(o,t),o=Nm(o,t),r=Fm(r),o=Fm(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+v+r,_=p+g+o,M=Im(s,s.VERTEX_SHADER,x),A=Im(s,s.FRAGMENT_SHADER,_);s.attachShader(m,M),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",U=F.trim(),W=O.trim(),$=D.trim(),V=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,A);else{let q=km(s,M,"vertex"),ee=km(s,A,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+q+`
`+ee)}else U!==""?Le("WebGLProgram: Program Info Log:",U):(W===""||$==="")&&(Q=!1);Q&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:W,prefix:v},fragmentShader:{log:$,prefix:g}})}s.deleteShader(M),s.deleteShader(A),b=new Qa(s,m),T=h_(s,m)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,e_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var w_=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fd(e),t.set(e,i)),i}},fd=class{constructor(e){this.id=w_++,this.code=e,this.usedTimes=0}};function M_(n){return n===Is||n===ro||n===oo}function S_(n,e,t,i,s,a){let r=new Dr,o=new dd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,T,I,R,F,O){let D=R.fog,U=F.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||W,$),Q=d[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Le("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let ee=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ve=ee!==void 0?ee.length:0,we=0;U.morphAttributes.position!==void 0&&(we=1),U.morphAttributes.normal!==void 0&&(we=2),U.morphAttributes.color!==void 0&&(we=3);let st,Y,ge,Se;if(Q){let pe=zn[Q];st=pe.vertexShader,Y=pe.fragmentShader}else{st=b.vertexShader,Y=b.fragmentShader;let pe=o.getVertexShaderStage(b),Je=o.getFragmentShaderStage(b);o.update(b,pe,Je),ge=pe.id,Se=Je.id}let Ue=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ke=F.isInstancedMesh===!0,jt=F.isBatchedMesh===!0,Oe=!!b.map,vt=!!b.matcap,Lt=!!V,at=Lt&&V.isPMREMTexture===!0,ui=!!b.aoMap,zt=!!b.lightMap,Zi=!!b.bumpMap&&b.wireframe===!1,kt=!!b.normalMap,pn=!!b.displacementMap,di=!!b.emissiveMap,Hi=!!b.metalnessMap,Qi=!!b.roughnessMap,en=b.anisotropy>0,N=b.clearcoat>0,tn=b.diffuseRoughness>0,Dt=b.dispersion>0,Nt=b.retroreflectivity>0,le=b.iridescence>0,ei=b.sheen>0,ze=b.transmission>0,qe=en&&!!b.anisotropyMap,E=N&&!!b.clearcoatMap,y=N&&!!b.clearcoatNormalMap,z=N&&!!b.clearcoatRoughnessMap,te=tn&&!!b.diffuseRoughnessMap,J=le&&!!b.iridescenceMap,re=le&&!!b.iridescenceThicknessMap,ce=ei&&!!b.sheenColorMap,K=ei&&!!b.sheenRoughnessMap,j=!!b.specularMap,oe=!!b.specularColorMap,Me=!!b.specularIntensityMap,C=ze&&!!b.transmissionMap,X=ze&&!!b.thicknessMap,ie=!!b.gradientMap,ae=!!b.alphaMap,de=b.alphaTest>0,fe=!!b.alphaHash,Be=!!b.extensions,ne=hn;b.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ne=n.toneMapping);let $e=at?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ie={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:Y,defines:b.defines,customVertexShaderID:ge,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:jt,batchingColor:jt&&F._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&F.instanceColor!==null,instancingMorph:Ke&&F.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Oe,matcap:vt,envMap:Lt,envMapMode:Lt&&V.mapping,envMapPMREM:at,envMapMaxLod:at?$e.length-1:null,envMapSize:at?$e[0].width:null,aoMap:ui,lightMap:zt,bumpMap:Zi,normalMap:kt,displacementMap:pn,emissiveMap:di,normalMapObjectSpace:kt&&b.normalMapType===rm,normalMapTangentSpace:kt&&b.normalMapType===Cc,packedNormalMap:kt&&b.normalMapType===Cc&&M_(b.normalMap.format),metalnessMap:Hi,roughnessMap:Qi,anisotropy:en,anisotropyMap:qe,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:tn,diffuseRoughnessMap:te,dispersion:Dt,retroreflection:Nt,iridescence:le,iridescenceMap:J,iridescenceThicknessMap:re,sheen:ei,sheenColorMap:ce,sheenRoughnessMap:K,specularMap:j,specularColorMap:oe,specularIntensityMap:Me,transmission:ze,transmissionMap:C,thicknessMap:X,gradientMap:ie,opaque:b.transparent===!1&&b.blending===Ka&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:de,alphaHash:fe,combine:b.combine,mapUv:Oe&&f(b.map.channel),aoMapUv:ui&&f(b.aoMap.channel),lightMapUv:zt&&f(b.lightMap.channel),bumpMapUv:Zi&&f(b.bumpMap.channel),normalMapUv:kt&&f(b.normalMap.channel),displacementMapUv:pn&&f(b.displacementMap.channel),emissiveMapUv:di&&f(b.emissiveMap.channel),metalnessMapUv:Hi&&f(b.metalnessMap.channel),roughnessMapUv:Qi&&f(b.roughnessMap.channel),anisotropyMapUv:qe&&f(b.anisotropyMap.channel),clearcoatMapUv:E&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(b.sheenRoughnessMap.channel),specularMapUv:j&&f(b.specularMap.channel),specularColorMapUv:oe&&f(b.specularColorMap.channel),specularIntensityMapUv:Me&&f(b.specularIntensityMap.channel),transmissionMapUv:C&&f(b.transmissionMap.channel),thicknessMapUv:X&&f(b.thicknessMap.channel),alphaMapUv:ae&&f(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(kt||en),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Oe||ae),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&kt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:we,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(pe=>pe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:di&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gt,flipSided:b.side===Ci,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||jt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function v(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)T.push(I),T.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(g(T,b),p(T,b)),T.push(b.customProgramCacheKey),T.join()}function g(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function p(b,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function x(b){let T=d[b.type],I;if(T){let R=zn[T];I=xm.clone(R.uniforms)}else I=b.uniforms;return I}function _(b,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new __(n,T,b,s),c.push(I),h.set(T,I)),I}function M(b){if(--b.usedTimes===0){let T=c.indexOf(b);c[T]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function A(b){o.remove(b)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function T_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function A_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Om(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zm(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,g,p){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:p},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=r(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function l(d,f,m,v,g,p,x){x.reversedDepth===!0&&(g=-g);let _=o(d,f,m,v,g,p);m.transmission>0?i.push(_):m.transparent===!0?s.push(_):t.push(_)}function c(d,f,m,v,g,p){let x=o(d,f,m,v,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||A_),i.length>1&&i.sort(f||Om),s.length>1&&s.sort(f||Om)}function u(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function E_(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new zm,n.set(i,[r])):s>=a.length?(r=new zm,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function R_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new ke};break;case"SpotLight":t={position:new P,direction:new P,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function C_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var P_=0;function I_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function L_(n){let e=new R_,t=C_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,a=new Fe,r=new Fe;function o(c){let h=0,u=0,d=0,f=0,m=0,v=0,g=0,p=0,x=0,_=0,M=0,A=0,S=0,b=0,T=0,I=0;c.sort(I_);for(let F=0,O=c.length;F<O;F++){let D=c[F],U=D.color,W=D.intensity,$=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Is?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*W,u+=U.g*W,d+=U.b*W;else if(D.isSunLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=ee,i.sunShadowMap[m]=V;let ve=q.getViewportCount();for(let we=0;we<ve;we++)i.sunShadowMatrix[v+we]=q.getMatrix(we),i.sunShadowCascade[v+we]=q._cascadeData[we];v+=ve,m++}i.sun[f]=Q,f++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.directionalShadow[g]=ee,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=D.shadow.matrix,A++}i.directional[g]=Q,g++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(U).multiplyScalar(W),Q.distance=$,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[x]=Q;let q=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[x]=q.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.spotShadow[x]=ee,i.spotShadowMap[x]=V,b++}x++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(U).multiplyScalar(W),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=Q,_++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,i.pointShadow[p]=ee,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=Q,p++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(W),Q.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[M]=Q,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==_||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==b||R.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=_,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=g,R.pointLength=p,R.spotLength=x,R.rectAreaLength=_,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=b,R.numSpotMaps=T,i.version=P_++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,g=0,p=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(M.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),r.identity(),a.copy(M.matrixWorld),a.premultiply(p),r.extractRotation(a),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Bm(n){let e=new L_(n),t=[],i=[],s=[];function a(u){h.camera=u,t.length=0,i.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function k_(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Bm(n),e.set(s,[o])):a>=r.length?(o=new Bm(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`,F_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],U_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Gm=new Fe,fo=new P,rd=new P;function O_(n,e,t){let i=new Es,s=new Ee,a=new Ee,r=new Ye,o=new Nl,l=new Fl,c={},h=t.maxTextureSize,u={[Oi]:Ci,[Ci]:Oi,[Gt]:Gt},d=new tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:D_,fragmentShader:N_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let p=this.type;this.render=function(S,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Op&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Zs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=p!==this.type;D&&b.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=S.length;U<W;U++){let $=S[U],V=$.shadow;if(V===void 0){Le("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),a.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/Q.x),s.x=a.x*Q.x,V.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/Q.y),s.y=a.y*Q.y,V.mapSize.y=a.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Xa){if($.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Vt(s.x,s.y,{format:Is,type:Ii,minFilter:ht,magFilter:ht,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new cn(s.x,s.y,Pi),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=Ln,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=yt,V.map.depthTexture.magFilter=yt}else $.isPointLight?(V.map=new mo(s.x),V.map.depthTexture=new Gr(s.x,zi)):(V.map=new Vt(s.x,s.y),V.map.depthTexture=new cn(s.x,s.y,zi)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=Ln,this.type===Zr?(V.map.depthTexture.compareFunction=q?Vu:co,V.map.depthTexture.minFilter=ht,V.map.depthTexture.magFilter=ht):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=yt,V.map.depthTexture.magFilter=yt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,T);let ve=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let we=0;we<ee;we++){let st=V.getCamera(we);if($.isPointLight){let Y=V.camera,ge=V.matrix,Se=$.distance||Y.far;Se!==Y.far&&(Y.far=Se,Y.updateProjectionMatrix()),fo.setFromMatrixPosition($.matrixWorld),Y.position.copy(fo),rd.copy(Y.position),rd.add(F_[we]),Y.up.copy(U_[we]),Y.lookAt(rd),Y.updateMatrixWorld(),ge.makeTranslation(-fo.x,-fo.y,-fo.z),Gm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Gm,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,we),n.clear();else{we===0&&(n.setRenderTarget(V.map),n.clear());let Y=V.getViewport(we);r.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),O.viewport(r)}i=V.getFrustum(we),M(b,T,st,$,ve,this.type)}V.isPointLightShadow!==!0&&this.type===Xa&&x(V,T),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(I,R,F)};function x(S,b){let T=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Vt(s.x,s.y,{format:Is,type:Ii}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,T,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,T,f,v,null)}function _(S,b,T,I){let R=null,F=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let O=R.uuid,D=b.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let W=U[D];W===void 0&&(W=R.clone(),U[D]=W,b.addEventListener("dispose",A)),R=W}if(R.visible=b.visible,R.wireframe=b.wireframe,I===Xa?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:u[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=T}return R}function M(S,b,T,I,R,F){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Xa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let U=e.update(S),W=S.material;if(Array.isArray(W)){let $=U.groups;for(let V=0,Q=$.length;V<Q;V++){let q=$[V],ee=W[q.materialIndex];if(ee&&ee.visible){let ve=_(S,ee,I,F);S.onBeforeShadow(n,S,b,T,U,ve,q),n.renderBufferDirect(T,null,U,ve,S,q),S.onAfterShadow(n,S,b,T,U,ve,q)}}}else if(W.visible){let $=_(S,W,I,F);S.onBeforeShadow(n,S,b,T,U,$,null),n.renderBufferDirect(T,null,U,$,S,null),S.onAfterShadow(n,S,b,T,U,$,null)}}let D=S.children;for(let U=0,W=D.length;U<W;U++)M(D[U],b,T,I,R,F)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function z_(n,e){function t(){let C=!1,X=new Ye,ie=null,ae=new Ye(0,0,0,0);return{setMask:function(de){ie!==de&&!C&&(n.colorMask(de,de,de,de),ie=de)},setLocked:function(de){C=de},setClear:function(de,fe,Be,ne,$e){$e===!0&&(de*=ne,fe*=ne,Be*=ne),X.set(de,fe,Be,ne),ae.equals(X)===!1&&(n.clearColor(de,fe,Be,ne),ae.copy(X))},reset:function(){C=!1,ie=null,ae.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,ie=null,ae=null,de=null;return{setReversed:function(fe){if(X!==fe){let Be=e.get("EXT_clip_control");fe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),X=fe;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return X},setTest:function(fe){fe?be(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(fe){ie!==fe&&!C&&(n.depthMask(fe),ie=fe)},setFunc:function(fe){if(X&&(fe=gm[fe]),ae!==fe){switch(fe){case _l:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case Ra:n.depthFunc(n.LEQUAL);break;case Sl:n.depthFunc(n.EQUAL);break;case Tl:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=fe}},setLocked:function(fe){C=fe},setClear:function(fe){de!==fe&&(de=fe,X&&(fe=1-fe),n.clearDepth(fe))},reset:function(){C=!1,ie=null,ae=null,de=null,X=!1}}}function s(){let C=!1,X=null,ie=null,ae=null,de=null,fe=null,Be=null,ne=null,$e=null;return{setTest:function(Ie){C||(Ie?be(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(Ie){X!==Ie&&!C&&(n.stencilMask(Ie),X=Ie)},setFunc:function(Ie,pe,Je){(ie!==Ie||ae!==pe||de!==Je)&&(n.stencilFunc(Ie,pe,Je),ie=Ie,ae=pe,de=Je)},setOp:function(Ie,pe,Je){(fe!==Ie||Be!==pe||ne!==Je)&&(n.stencilOp(Ie,pe,Je),fe=Ie,Be=pe,ne=Je)},setLocked:function(Ie){C=Ie},setClear:function(Ie){$e!==Ie&&(n.clearStencil(Ie),$e=Ie)},reset:function(){C=!1,X=null,ie=null,ae=null,de=null,fe=null,Be=null,ne=null,$e=null}}}let a=new t,r=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,g=!1,p=null,x=null,_=null,M=null,A=null,S=null,b=null,T=new ke(0,0,0),I=0,R=!1,F=null,O=null,D=null,U=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=Q>=2);let ee=null,ve={},we=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),Y=new Ye().fromArray(we),ge=new Ye().fromArray(st);function Se(C,X,ie,ae){let de=new Uint8Array(4),fe=n.createTexture();n.bindTexture(C,fe),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<ie;Be++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(X+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return fe}let Ue={};Ue[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),be(n.DEPTH_TEST),r.setFunc(Ra),kt(!1),pn(Mu),be(n.CULL_FACE),zt(Zs);function be(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Ke(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function jt(C,X){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===X&&d[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),d[n.DRAW_FRAMEBUFFER]=X,d[n.READ_FRAMEBUFFER]=X,!0):d[C]===X?!1:(n.bindFramebuffer(C,X),d[C]=X,!0)}function Oe(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function vt(C,X){let ie=m,ae=!1;if(C){ie=f.get(X),ie===void 0&&(ie=[],f.set(X,ie));let de=C.textures;if(ie.length!==de.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Be=de.length;fe<Be;fe++)ie[fe]=n.COLOR_ATTACHMENT0+fe;ie.length=de.length,ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ie)}function Lt(C){return v!==C?(n.useProgram(C),v=C,!0):!1}let at={[wn]:n.FUNC_ADD,[zp]:n.FUNC_SUBTRACT,[Bp]:n.FUNC_REVERSE_SUBTRACT};at[Gp]=n.MIN,at[Hp]=n.MAX;let ui={[Vp]:n.ZERO,[Ya]:n.ONE,[Wp]:n.SRC_COLOR,[Au]:n.SRC_ALPHA,[$p]:n.SRC_ALPHA_SATURATE,[jp]:n.DST_COLOR,[Xp]:n.DST_ALPHA,[qp]:n.ONE_MINUS_SRC_COLOR,[ea]:n.ONE_MINUS_SRC_ALPHA,[Yp]:n.ONE_MINUS_DST_COLOR,[Kp]:n.ONE_MINUS_DST_ALPHA,[Jp]:n.CONSTANT_COLOR,[Zp]:n.ONE_MINUS_CONSTANT_COLOR,[Qp]:n.CONSTANT_ALPHA,[em]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(C,X,ie,ae,de,fe,Be,ne,$e,Ie){if(C===Zs){g===!0&&(Ke(n.BLEND),g=!1);return}if(g===!1&&(be(n.BLEND),g=!0),C!==ja){if(C!==p||Ie!==R){if((x!==wn||A!==wn)&&(n.blendEquation(n.FUNC_ADD),x=wn,A=wn),Ie)switch(C){case Ka:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qs:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",C);break}else switch(C){case Ka:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Su:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",C);break}_=null,M=null,S=null,b=null,T.set(0,0,0),I=0,p=C,R=Ie}return}de=de||X,fe=fe||ie,Be=Be||ae,(X!==x||de!==A)&&(n.blendEquationSeparate(at[X],at[de]),x=X,A=de),(ie!==_||ae!==M||fe!==S||Be!==b)&&(n.blendFuncSeparate(ui[ie],ui[ae],ui[fe],ui[Be]),_=ie,M=ae,S=fe,b=Be),(ne.equals(T)===!1||$e!==I)&&(n.blendColor(ne.r,ne.g,ne.b,$e),T.copy(ne),I=$e),p=C,R=!1}function Zi(C,X){C.side===Gt?Ke(n.CULL_FACE):be(n.CULL_FACE);let ie=C.side===Ci;X&&(ie=!ie),kt(ie),C.blending===Ka&&C.transparent===!1?zt(Zs):zt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),a.setMask(C.colorWrite);let ae=C.stencilWrite;o.setTest(ae),ae&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Hi(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(C){F!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),F=C)}function pn(C){C!==Fp?(be(n.CULL_FACE),C!==O&&(C===Mu?n.cullFace(n.BACK):C===Up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),O=C}function di(C){C!==D&&(V&&n.lineWidth(C),D=C)}function Hi(C,X,ie){C?(be(n.POLYGON_OFFSET_FILL),(U!==X||W!==ie)&&(U=X,W=ie,r.getReversed()&&(X=-X,ie=-ie),n.polygonOffset(X,ie))):Ke(n.POLYGON_OFFSET_FILL)}function Qi(C){C?be(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function en(C){C===void 0&&(C=n.TEXTURE0+$-1),ee!==C&&(n.activeTexture(C),ee=C)}function N(C,X,ie){ie===void 0&&(ee===null?ie=n.TEXTURE0+$-1:ie=ee);let ae=ve[ie];ae===void 0&&(ae={type:void 0,texture:void 0},ve[ie]=ae),(ae.type!==C||ae.texture!==X)&&(ee!==ie&&(n.activeTexture(ie),ee=ie),n.bindTexture(C,X||Ue[C]),ae.type=C,ae.texture=X)}function tn(){let C=ve[ee];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function Nt(){try{n.compressedTexImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function le(){try{n.texSubImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function ei(){try{n.texSubImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function E(){try{n.texStorage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function z(){try{n.texImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function te(){try{n.texImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function J(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function re(C,X){u[C]!==X&&(n.pixelStorei(C,X),u[C]=X)}function ce(C){Y.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function K(C){ge.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ge.copy(C))}function j(C,X){let ie=c.get(X);ie===void 0&&(ie=new WeakMap,c.set(X,ie));let ae=ie.get(C);ae===void 0&&(ae=n.getUniformBlockIndex(X,C.name),n.uniformBlockBinding(X,ae,ae),ie.set(C,ae))}function oe(C,X,ie){let de=c.get(X).get(C);l[de]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,ie),l[de]=ie)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ve={},d={},l={},f=new WeakMap,m=[],v=null,g=!1,p=null,x=null,_=null,M=null,A=null,S=null,b=null,T=new ke(0,0,0),I=0,R=!1,F=null,O=null,D=null,U=null,W=null,Y.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:be,disable:Ke,bindFramebuffer:jt,getBoundFramebuffer:Oe,drawBuffers:vt,useProgram:Lt,setBlending:zt,setMaterial:Zi,setFlipSided:kt,setCullFace:pn,setLineWidth:di,setPolygonOffset:Hi,setScissorTest:Qi,activeTexture:en,bindTexture:N,unbindTexture:tn,compressedTexImage2D:Dt,compressedTexImage3D:Nt,texImage2D:z,texImage3D:te,pixelStorei:re,getParameter:J,updateUBOMapping:j,uniformBlockBinding:oe,texStorage2D:E,texStorage3D:y,texSubImage2D:le,texSubImage3D:ei,compressedTexSubImage2D:ze,compressedTexSubImage3D:qe,scissor:ce,viewport:K,reset:Me}}function B_(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return g?new OffscreenCanvas(E,y):Pa("canvas")}function x(E,y,z){let te=1,J=qe(E);if((J.width>z||J.height>z)&&(te=z/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let re=Math.floor(te*J.width),ce=Math.floor(te*J.height);d===void 0&&(d=p(re,ce));let K=y?p(re,ce):d;return K.width=re,K.height=ce,K.getContext("2d").drawImage(E,0,0,re,ce),Le("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+re+"x"+ce+")."),K}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function _(E){return E.type===Pi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,y,z,te,J,re=!1){if(E!==null){if(n[E]!==void 0)return n[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8),z===n.UNSIGNED_SHORT&&ce&&(K=ce.R16_EXT),z===n.SHORT&&ce&&(K=ce.R16_SNORM_EXT)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),y===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8),z===n.UNSIGNED_SHORT&&ce&&(K=ce.RG16_EXT),z===n.SHORT&&ce&&(K=ce.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),y===n.RGB&&(z===n.UNSIGNED_SHORT&&ce&&(K=ce.RGB16_EXT),z===n.SHORT&&ce&&(K=ce.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),y===n.RGBA){let j=re?Lr:Qe.getTransfer(J);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=j===gt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ce&&(K=ce.RGBA16_EXT),z===n.SHORT&&ce&&(K=ce.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(E,y){let z;return E?y===null||y===zi||y===ta?z=n.DEPTH24_STENCIL8:y===Pi?z=n.DEPTH32F_STENCIL8:y===Ja&&(z=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zi||y===ta?z=n.DEPTH_COMPONENT24:y===Pi?z=n.DEPTH_COMPONENT32F:y===Ja&&(z=n.DEPTH_COMPONENT16),z}function T(E,y){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==yt&&E.minFilter!==ht?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=new WeakRef(E);i.get(E).__ref=y,m.add(y),v.register(E,y,y)}function R(E){let y=i.get(E).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function F(E){D(E.target)}function O(E){U(E.target)}function D(E){E.removeEventListener("dispose",F),R(E),$(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function U(E){E.removeEventListener("dispose",O),R(E),Q(E)}function W(){for(let E of m){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?U(y):D(y))}m.clear(),u.clear()}function $(E){let y=i.get(E);if(y.__webglInit===void 0)return;let z=E.source,te=f.get(z);if(te){let J=te[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(E),Object.keys(te).length===0&&f.delete(z)}i.remove(E)}function V(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let z=E.source,te=f.get(z);delete te[y.__cacheKey],r.memory.textures--}function Q(E){let y=i.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&D(z),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let re=0;re<y.__webglFramebuffer[J].length;re++)n.deleteFramebuffer(y.__webglFramebuffer[J][re]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let te=E.textures;for(let J=0,re=te.length;J<re;J++){let ce=i.get(te[J]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),r.memory.textures--),i.remove(te[J])}i.remove(E)}let q=0;function ee(){q=0}function ve(){return q}function we(E){q=E}function st(){let E=q;return E>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function Y(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function ge(E,y){let z=i.get(E);if(E.isVideoTexture&&ei(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let te=E.image;if(te===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(z,E,y);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function Se(E,y){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){zt(z,E,y);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function Ue(E,y){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){zt(z,E,y);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function be(E,y){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Zi(z,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}let Ke={[_i]:n.REPEAT,[sn]:n.CLAMP_TO_EDGE,[As]:n.MIRRORED_REPEAT},jt={[yt]:n.NEAREST,[$a]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[ht]:n.LINEAR,[Xl]:n.LINEAR_MIPMAP_NEAREST,[Ft]:n.LINEAR_MIPMAP_LINEAR},Oe={[lm]:n.NEVER,[Wu]:n.ALWAYS,[cm]:n.LESS,[co]:n.LEQUAL,[hm]:n.EQUAL,[Vu]:n.GEQUAL,[um]:n.GREATER,[dm]:n.NOTEQUAL};function vt(E,y){let z=y.magFilter,te=y.minFilter;if(y.type===Pi&&y.format!==Ln&&y.format!==Fn&&e.has("OES_texture_float_linear")===!1&&((z!==yt||te!==yt&&te!==$a)&&rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=yt,te=te!==yt&&te!==ht&&y.mipmaps.length>0?$a:yt),n.texParameteri(E,n.TEXTURE_WRAP_S,Ke[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Ke[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Ke[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,jt[z]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,jt[te]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===yt||y.minFilter!==to&&y.minFilter!==Ft||y.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Lt(E,y){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",F),I(y));let te=y.source,J=f.get(te);J===void 0&&(J={},f.set(te,J));let re=Y(y);if(re!==E.__cacheKey){J[re]===void 0&&(J[re]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,z=!0),J[re].usedTimes++;let ce=J[E.__cacheKey];ce!==void 0&&(J[E.__cacheKey].usedTimes--,ce.usedTimes===0&&V(y)),E.__cacheKey=re,E.__webglTexture=J[re].texture}return z}function at(E,y,z){return Math.floor(Math.floor(E/z)/y)}function ui(E,y,z,te){let re=E.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,z,te,y.data);else{re.sort((Me,C)=>Me.start-C.start);let ce=0;for(let Me=1;Me<re.length;Me++){let C=re[ce],X=re[Me],ie=C.start+C.count,ae=at(X.start,y.width,4),de=at(C.start,y.width,4);X.start<=ie+1&&ae===de&&at(X.start+X.count-1,y.width,4)===ae?C.count=Math.max(C.count,X.start+X.count-C.start):(++ce,re[ce]=X)}re.length=ce+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Me=0,C=re.length;Me<C;Me++){let X=re[Me],ie=Math.floor(X.start/4),ae=Math.ceil(X.count/4),de=ie%y.width,fe=Math.floor(ie/y.width),Be=ae,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(n.TEXTURE_2D,0,de,fe,Be,ne,z,te,y.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function zt(E,y,z){let te=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=n.TEXTURE_3D);let J=Lt(E,y),re=y.source;t.bindTexture(te,E.__webglTexture,n.TEXTURE0+z);let ce=i.get(re);if(re.version!==ce.__version||J===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=Qe.getPrimaries(Qe.workingColorSpace),$e=y.colorSpace===qt?null:Qe.getPrimaries(y.colorSpace),Ie=y.colorSpace===qt||ne===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let j=x(y.image,!1,s.maxTextureSize);j=ze(y,j);let oe=a.convert(y.format,y.colorSpace),Me=a.convert(y.type),C=S(y.internalFormat,oe,Me,y.normalized,y.colorSpace,y.isVideoTexture);vt(te,y);let X,ie=y.mipmaps,ae=y.isVideoTexture!==!0,de=ce.__version===void 0||J===!0,fe=re.dataReady,Be=T(y,j);if(y.isDepthTexture)C=b(y.format===Fn,y.type),de&&(ae?t.texStorage2D(n.TEXTURE_2D,1,C,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,C,j.width,j.height,0,oe,Me,null));else if(y.isDataTexture)if(ie.length>0){ae&&de&&t.texStorage2D(n.TEXTURE_2D,Be,C,ie[0].width,ie[0].height);for(let ne=0,$e=ie.length;ne<$e;ne++)X=ie[ne],ae?fe&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,oe,Me,X.data):t.texImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,oe,Me,X.data);y.generateMipmaps=!1}else ae?(de&&t.texStorage2D(n.TEXTURE_2D,Be,C,j.width,j.height),fe&&ui(y,j,oe,Me)):t.texImage2D(n.TEXTURE_2D,0,C,j.width,j.height,0,oe,Me,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ae&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,C,ie[0].width,ie[0].height,j.depth);for(let ne=0,$e=ie.length;ne<$e;ne++)if(X=ie[ne],y.format!==Bi)if(oe!==null)if(ae){if(fe)if(y.layerUpdates.size>0){let Ie=Qu(X.width,X.height,y.format,y.type);for(let pe of y.layerUpdates){let Je=X.data.subarray(pe*Ie/X.data.BYTES_PER_ELEMENT,(pe+1)*Ie/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,pe,X.width,X.height,1,oe,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,j.depth,oe,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,C,X.width,X.height,j.depth,0,X.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,j.depth,oe,Me,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,C,X.width,X.height,j.depth,0,oe,Me,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ae&&de&&t.texStorage2D(n.TEXTURE_2D,Be,C,ie[0].width,ie[0].height);for(let ne=0,$e=ie.length;ne<$e;ne++)X=ie[ne],y.format!==Bi?oe!==null?ae?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,X.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?fe&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,X.width,X.height,oe,Me,X.data):t.texImage2D(n.TEXTURE_2D,ne,C,X.width,X.height,0,oe,Me,X.data)}else if(y.isDataArrayTexture)if(ae){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,C,j.width,j.height,j.depth),fe)if(y.layerUpdates.size>0){let ne=Qu(j.width,j.height,y.format,y.type);for(let $e of y.layerUpdates){let Ie=j.data.subarray($e*ne/j.data.BYTES_PER_ELEMENT,($e+1)*ne/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,j.width,j.height,1,oe,Me,Ie)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,oe,Me,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,oe,Me,j.data);else if(y.isData3DTexture)ae?(de&&t.texStorage3D(n.TEXTURE_3D,Be,C,j.width,j.height,j.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,oe,Me,j.data)):t.texImage3D(n.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,oe,Me,j.data);else if(y.isFramebufferTexture){if(de)if(ae)t.texStorage2D(n.TEXTURE_2D,Be,C,j.width,j.height);else{let ne=j.width,$e=j.height;for(let Ie=0;Ie<Be;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,C,ne,$e,0,oe,Me,null),ne>>=1,$e>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ne){ne.appendChild(j),u.add(y),ne.onpaint=Je=>{let Yt=Je.changedElements;for(let mn of u)Yt.includes(mn.image)&&(mn.needsUpdate=!0)},ne.requestPaint();return}let $e;try{$e=ne.getElementImageDefaultSize(j)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ne.requestPaint();return}let Ie=Math.ceil($e.width),pe=Math.ceil($e.height);if(Ie===0||pe===0)return;(de||E.__width!==Ie||E.__height!==pe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ie,pe,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Ie,E.__height=pe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Ie,height:pe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&de){let ne=qe(ie[0]);t.texStorage2D(n.TEXTURE_2D,Be,C,ne.width,ne.height)}for(let ne=0,$e=ie.length;ne<$e;ne++)X=ie[ne],ae?fe&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,oe,Me,X):t.texImage2D(n.TEXTURE_2D,ne,C,oe,Me,X);y.generateMipmaps=!1}else if(ae){if(de){let ne=qe(j);t.texStorage2D(n.TEXTURE_2D,Be,C,ne.width,ne.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,Me,j)}else t.texImage2D(n.TEXTURE_2D,0,C,oe,Me,j);_(y)&&y.mipmapsAutoUpdate===!0&&M(te),ce.__version=re.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Zi(E,y,z){if(y.image.length!==6)return;let te=Lt(E,y),J=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let re=i.get(J);if(J.version!==re.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let ce=Qe.getPrimaries(Qe.workingColorSpace),K=y.colorSpace===qt?null:Qe.getPrimaries(y.colorSpace),j=y.colorSpace===qt||ce===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let oe=y.isCompressedTexture||y.image[0].isCompressedTexture,Me=y.image[0]&&y.image[0].isDataTexture,C=[];for(let pe=0;pe<6;pe++)!oe&&!Me?C[pe]=x(y.image[pe],!0,s.maxCubemapSize):C[pe]=Me?y.image[pe].image:y.image[pe],C[pe]=ze(y,C[pe]);let X=C[0],ie=a.convert(y.format,y.colorSpace),ae=a.convert(y.type),de=S(y.internalFormat,ie,ae,y.normalized,y.colorSpace),fe=y.isVideoTexture!==!0,Be=re.__version===void 0||te===!0,ne=J.dataReady,$e=T(y,X);vt(n.TEXTURE_CUBE_MAP,y);let Ie;if(y.isDepthTexture){if(de=b(y.format===Fn,y.type),Be)if(fe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,X.width,X.height);else for(let pe=0;pe<6;pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,X.width,X.height,0,ie,ae,null)}else if(oe){fe&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,de,X.width,X.height);for(let pe=0;pe<6;pe++){Ie=C[pe].mipmaps;for(let Je=0;Je<Ie.length;Je++){let Yt=Ie[Je];y.format!==Bi?ie!==null?fe?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Je,0,0,Yt.width,Yt.height,ie,Yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Je,de,Yt.width,Yt.height,0,Yt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Je,0,0,Yt.width,Yt.height,ie,ae,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Je,de,Yt.width,Yt.height,0,ie,ae,Yt.data)}}}else{if(Ie=y.mipmaps,fe&&Be){Ie.length>0&&$e++;let pe=qe(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,de,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,C[pe].width,C[pe].height,ie,ae,C[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,C[pe].width,C[pe].height,0,ie,ae,C[pe].data);for(let Je=0;Je<Ie.length;Je++){let mn=Ie[Je].image[pe].image;fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Je+1,0,0,mn.width,mn.height,ie,ae,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Je+1,de,mn.width,mn.height,0,ie,ae,mn.data)}}else{fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ie,ae,C[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,ie,ae,C[pe]);for(let Je=0;Je<Ie.length;Je++){let Yt=Ie[Je];fe?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Je+1,0,0,ie,ae,Yt.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Je+1,de,ie,ae,Yt.image[pe])}}}_(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),re.__version=J.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function kt(E,y,z,te,J,re){let ce=a.convert(z.format,z.colorSpace),K=a.convert(z.type),j=S(z.internalFormat,ce,K,z.normalized,z.colorSpace),oe=i.get(y),Me=i.get(z);if(Me.__renderTarget=y,!oe.__hasExternalTextures){let C=Math.max(1,y.width>>re),X=Math.max(1,y.height>>re);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,re,j,C,X,y.depth,0,ce,K,null):t.texImage2D(J,re,j,C,X,0,ce,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,J,Me.__webglTexture,0,Nt(y)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,J,Me.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pn(E,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let te=y.depthTexture,J=te&&te.isDepthTexture?te.type:null,re=b(y.stencilBuffer,J),ce=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(y),re,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(y),re,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,re,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,E)}else{let te=y.textures;for(let J=0;J<te.length;J++){let re=te[J],ce=a.convert(re.format,re.colorSpace),K=a.convert(re.type),j=S(re.internalFormat,ce,K,re.normalized,re.colorSpace);le(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(y),j,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(y),j,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,j,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function di(E,y,z){let te=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(y.depthTexture);J.__renderTarget=y;let re=te?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||re.width!==y.width||re.height!==y.height)&&(re.width=y.width,re.height=y.height,y.depthTexture.needsUpdate=!0),te?be(y.depthTexture,0):ge(y.depthTexture,0);let ce=J.__webglTexture,K=Nt(y),j=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,oe=y.depthTexture.format===Fn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ln)le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,j,ce,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,oe,j,ce,0);else if(y.depthTexture.format===Fn)le(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,j,ce,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,oe,j,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Hi(E){let y=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let te=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=te}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)di(y.__webglFramebuffer[te],E,te);else E.texture.mipmaps.length>0?di(y.__webglFramebuffer[0],E,0):di(y.__webglFramebuffer,E,0);else if(z){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=n.createRenderbuffer(),pn(y.__webglDepthbuffer[te],E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,re)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),pn(y.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qi(E,y,z){let te=i.get(E);y!==void 0&&kt(te.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Hi(E)}function en(E){let y=E.texture,z=i.get(E),te=i.get(y);E.addEventListener("dispose",O),I(E);let J=E.textures,re=E.isWebGLCubeRenderTarget===!0,ce=J.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=y.version,r.memory.textures++),re){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let j=0;j<y.mipmaps.length;j++)z.__webglFramebuffer[K][j]=n.createFramebuffer()}else z.__webglFramebuffer[K]=n.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)z.__webglFramebuffer[K]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ce)for(let K=0,j=J.length;K<j;K++){let oe=i.get(J[K]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),r.memory.textures++)}if(E.samples>0&&le(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let j=J[K];z.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let oe=a.convert(j.format,j.colorSpace),Me=a.convert(j.type),C=S(j.internalFormat,oe,Me,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),X=Nt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,C,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,z.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),pn(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),vt(n.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)kt(z.__webglFramebuffer[K][j],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else kt(z.__webglFramebuffer[K],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);_(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let K=0,j=J.length;K<j;K++){let oe=J[K],Me=i.get(oe),C=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Me.__webglTexture),vt(C,oe),kt(z.__webglFramebuffer,E,oe,n.COLOR_ATTACHMENT0+K,C,0),_(oe)&&M(C)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),vt(K,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)kt(z.__webglFramebuffer[j],E,y,n.COLOR_ATTACHMENT0,K,j);else kt(z.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,K,0);_(y)?M(K):y.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Hi(E)}function N(E){let y=E.textures;for(let z=0,te=y.length;z<te;z++){let J=y[z];if(_(J)&&J.mipmapsAutoUpdate===!0){let re=A(E),ce=i.get(J).__webglTexture;t.bindTexture(re,ce),M(re),t.unbindTexture()}}}let tn=[];function Dt(E){if(E.samples>0){if(le(E)===!1){let y=E.textures,z=E.width,te=E.height,J=n.COLOR_BUFFER_BIT,re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(E),K=y.length>1;if(K)for(let oe=0;oe<y.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<y.length;oe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let Me=i.get(y[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Me,0)}n.blitFramebuffer(0,0,z,te,0,0,z,te,J,n.NEAREST),l===!0&&(tn.length=0,tn.push(n.COLOR_ATTACHMENT0+oe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&tn.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let oe=0;oe<y.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let Me=i.get(y[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,Me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Nt(E){return Math.min(s.maxSamples,E.samples)}function le(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ei(E){let y=r.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function ze(E,y){let z=E.colorSpace,te=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==fi&&z!==qt&&(Qe.getTransfer(z)===gt?(te!==Bi||J!==Si)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",z)),y}function qe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=ee,this.getTextureUnits=ve,this.setTextureUnits=we,this.setTexture2D=ge,this.setTexture2DArray=Se,this.setTexture3D=Ue,this.setTextureCube=be,this.rebindTextures=Qi,this.setupRenderTarget=en,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Hi,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=le,this.dispose=W}function G_(n,e){function t(i,s=qt){let a,r=Qe.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return n.BYTE;if(i===Uu)return n.SHORT;if(i===Ja)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===Gu)return n.RGB;if(i===Bi)return n.RGBA;if(i===Ln)return n.DEPTH_COMPONENT;if(i===Fn)return n.DEPTH_STENCIL;if(i===Ps)return n.RED;if(i===$l)return n.RED_INTEGER;if(i===Is)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===Zl)return n.RGBA_INTEGER;if(i===io||i===no||i===so||i===ao)if(r===gt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ql||i===ec||i===tc||i===ic)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ql)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===sc||i===ac||i===rc||i===oc||i===ro||i===lc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===nc||i===sc)return r===gt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ac)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===rc)return a.COMPRESSED_R11_EAC;if(i===oc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ro)return a.COMPRESSED_RG11_EAC;if(i===lc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===bc||i===xc||i===vc||i===yc||i===_c||i===wc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===cc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mc||i===Sc||i===Tc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Mc)return r===gt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ac||i===Ec||i===oo||i===Rc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ac)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tt({vertexShader:H_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends kn{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new pd,p={},x=t.getContextAttributes(),_=null,M=null,A=[],S=[],b=new Ee,T=null,I=null,R=new ni;R.viewport=new Ye;let F=new ni;F.viewport=new Ye;let O=[R,F],D=new Wl,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ge=A[Y];return ge===void 0&&(ge=new ka,A[Y]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Y){let ge=A[Y];return ge===void 0&&(ge=new ka,A[Y]=ge),ge.getGripSpace()},this.getHand=function(Y){let ge=A[Y];return ge===void 0&&(ge=new ka,A[Y]=ge),ge.getHandSpace()};function $(Y){let ge=S.indexOf(Y.inputSource);if(ge===-1)return;let Se=A[ge];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,c||r),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<A.length;Y++){let ge=S[Y];ge!==null&&(S[Y]=null,A[Y].disconnect(ge))}U=null,W=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(_),f=null,d=null,u=null,s=null,M=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ue=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?Fn:Ln,Ue=x.stencil?ta:zi);let Ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Vt(d.textureWidth,d.textureHeight,{format:Bi,type:Si,depthTexture:new cn(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Vt(f.framebufferWidth,f.framebufferHeight,{format:Bi,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Y){for(let ge=0;ge<Y.removed.length;ge++){let Se=Y.removed[ge],Ue=S.indexOf(Se);Ue>=0&&(S[Ue]=null,A[Ue].disconnect(Se))}for(let ge=0;ge<Y.added.length;ge++){let Se=Y.added[ge],Ue=S.indexOf(Se);if(Ue===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=S.length){S.push(Se),Ue=Ke;break}else if(S[Ke]===null){S[Ke]=Se,Ue=Ke;break}if(Ue===-1)break}let be=A[Ue];be&&be.connect(Se)}}function q(Y,ge){ge===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ge.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ge=Y.near,Se=Y.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),D.near=F.near=R.near=ge,D.far=F.far=R.far=Se,(U!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,W=D.far),D.layers.mask=Y.layers.mask|6,R.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let Ue=Y.parent,be=D.cameras;q(D,Ue);for(let Ke=0;Ke<be.length;Ke++)q(be[Ke],Ue);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,D,Ue)};function ee(Y,ge,Se){Se===null?Y.matrix.copy(ge.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ge.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ge.projectionMatrix),Y.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ks*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let ve=null;function we(Y,ge){if(h=ge.getViewerPose(c||r),m=ge,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ue=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Ue=!0);for(let Oe=0;Oe<Se.length;Oe++){let vt=Se[Oe],Lt=null;if(f!==null)Lt=f.getViewport(vt);else{let ui=u.getViewSubImage(d,vt);Lt=ui.viewport,Oe===0&&(e.setRenderTargetTextures(M,ui.colorTexture,ui.depthStencilTexture),e.setRenderTarget(M))}let at=O[Oe];at===void 0&&(at=new ni,at.layers.enable(Oe),at.viewport=new Ye,O[Oe]=at),at.matrix.fromArray(vt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(vt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Oe===0&&(D.matrix.copy(at.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ue===!0&&D.cameras.push(at)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Oe=u.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Oe=0;Oe<Se.length;Oe++){let vt=Se[Oe].camera;if(vt){let Lt=p[vt];Lt||(Lt=new Hr,p[vt]=Lt);let at=u.getCameraImage(vt);Lt.sourceTexture=at}}}}for(let Se=0;Se<A.length;Se++){let Ue=S[Se],be=A[Se];Ue!==null&&be!==void 0&&be.update(Ue,ge,c||r)}ve&&ve(Y,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),m=null}let st=new Hm;st.setAnimationLoop(we),this.setAnimationLoop=function(Y){ve=Y},this.dispose=function(){}}},W_=new Fe,Zm=new We;Zm.set(-1,0,0,0,1,0,0,0,1);function q_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,$u(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,_,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(g,p):p.isMeshLambertMaterial?(a(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(g,p),u(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ci&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ci&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,M=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zm),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ci&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X_(n,e,t,i){let s={},a={};function r(x,_){let M=_.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,_){let M=s[x.id];M===void 0&&(m(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));let A=_.program;i.updateUBOMapping(x,A);let S=e.render.frame;a[x.id]!==S&&(c(x),a[x.id]=S)}function l(x){let _=n.createBuffer(),M=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],M=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,b=M.length;S<b;S++){let T=M[S];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],S,I,A);else h(T,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,M,A){if(d(x,_,M,A)===!0){let S=x.__offset,b=x.value;if(Array.isArray(b)){let T=0;for(let I=0;I<b.length;I++){let R=b[I],F=v(R,!0);u(R,x.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function u(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function d(x,_,M,A){let S=x.value,b=_+"_"+M;if(Array.isArray(S)){A[b]===void 0&&(A[b]=[]);let T=A[b],I=!1;for(let R=0;R<S.length;R++)f(S[R],T,R)===!0&&(I=!0);return I}return f(S,A,b)}function f(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let A=_[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(x){let _=x.uniforms,M=0,A=16;for(let b=0,T=_.length;b<T;b++){let I=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,F=I.length;R<F;R++){let O=I[R],D=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(_[b])||Array.isArray(O.value),W=M;for(let V=0,Q=D.length;V<Q;V++){let q=D[V],ee=v(q,U),ve=M%A,we=ve%ee.boundary,st=ve+we;M+=we,st!==0&&A-st<ee.storage&&(M+=A-st),V===0&&(W=M),M+=ee.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let S=M%A;return S>0&&(M+=A-S),x.__size=M,x.__cache={},this}function v(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let _=x.target;_.removeEventListener("dispose",g),n.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:p}}var K_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function j_(){return On===null&&(On=new ln(K_,16,16,Is,Ii),On.name="DFG_LUT",On.minFilter=ht,On.magFilter=ht,On.wrapS=sn,On.wrapT=sn,On.generateMipmaps=!1,On.needsUpdate=!0),On}var Uc=class{constructor(e={}){let{canvas:t=fm(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Si}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;let v=f,g=new Set([Zl,Jl,$l]),p=new Set([Si,zi,Ja,ta,jl,Yl]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,b=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,O=null,D=null,U=null,W=null;this._outputColorSpace=ii;let $=0,V=0,Q=null,q=-1,ee=null,ve=new Ye,we=new Ye,st=null,Y=new ke(0),ge=0,Se=t.width,Ue=t.height,be=1,Ke=null,jt=null,Oe=new Ye(0,0,Se,Ue),vt=new Ye(0,0,Se,Ue),Lt=!1,at=new Es,ui=new Il,zt=!1,Zi=!1,kt=new Fe,pn=new P,di=new Ye,Hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qi=!1;function en(){return Q===null?be:1}let N=i;function tn(w,L){return t.getContext(w,L)}let Dt,Nt,le,ei,ze,qe,E,y,z,te,J,re,ce,K,j,oe,Me,C,X,ie,ae,de,fe;try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",pe,!1),N===null){let L="webgl2";if(N=tn(L,w),N===null)throw tn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(w){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ge("WebGLRenderer: "+w.message),w}function Be(){Dt=new a1(N),Dt.init(),ae=new G_(N,Dt),Nt=new jy(N,Dt,e,ae),le=new z_(N,Dt),Nt.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),D=N.createFramebuffer(),U=N.createFramebuffer(),W=N.createFramebuffer(),ei=new l1(N),ze=new T_,qe=new B_(N,Dt,le,ze,Nt,ae,ei),E=new s1(R),y=new ox(N),de=new Xy(N,y),z=new r1(N,y,ei,de),te=new h1(N,z,y,de,ei),C=new c1(N,Nt,qe),j=new Yy(ze),J=new S_(R,E,Dt,Nt,de,j),re=new q_(R,ze),ce=new E_,K=new k_(Dt),Me=new qy(R,E,le,te,m,l),oe=new O_(R,te,Nt),fe=new X_(N,ei,Nt,le),X=new Ky(N,Dt,ei),ie=new o1(N,Dt,ei),ei.programs=J.programs,R.capabilities=Nt,R.extensions=Dt,R.properties=ze,R.renderLists=ce,R.shadowMap=oe,R.state=le,R.info=ei}v!==Si&&(I=new d1(v,t.width,t.height,o,s,a));let ne=new md(R,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(w){w===void 0||w===be||(be=w,this.setSize(Se,Ue,!1))},this.getSize=function(w){return w.set(Se,Ue)},this.setSize=function(w,L,H=!0){if(ne.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=w,Ue=L,t.width=Math.floor(w*be),t.height=Math.floor(L*be),H===!0&&(t.style.width=w+"px",t.style.height=L+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(Se*be,Ue*be).floor()},this.setDrawingBufferSize=function(w,L,H){Se=w,Ue=L,be=H,t.width=Math.floor(w*H),t.height=Math.floor(L*H),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(v===Si){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ve)},this.getViewport=function(w){return w.copy(Oe)},this.setViewport=function(w,L,H,B){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,L,H,B),le.viewport(ve.copy(Oe).multiplyScalar(en()).round())},this.getScissor=function(w){return w.copy(vt)},this.setScissor=function(w,L,H,B){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,L,H,B),le.scissor(we.copy(vt).multiplyScalar(en()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(w){le.setScissorTest(Lt=w)},this.setOpaqueSort=function(w){Ke=w},this.setTransparentSort=function(w){jt=w},this.getClearColor=function(w){return w.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,H=!0){let B=0;if(w){let G=!1;if(Q!==null){let he=Q.texture.format;G=g.has(he)}if(G){let he=Q.texture.type,Te=p.has(he),ue=Me.getClearColor(),xe=Me.getClearAlpha(),De=ue.r,He=ue.g,rt=ue.b;Te?(x[0]=De,x[1]=He,x[2]=rt,x[3]=xe,N.clearBufferuiv(N.COLOR,0,x)):(_[0]=De,_[1]=He,_[2]=rt,_[3]=xe,N.clearBufferiv(N.COLOR,0,_))}else B|=N.COLOR_BUFFER_BIT}L&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),I!==null&&I.dispose(),Me.dispose(),ce.dispose(),K.dispose(),qe.dispose(),ze.dispose(),E.dispose(),te.dispose(),z.dispose(),de.dispose(),fe.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ff),ne.removeEventListener("sessionend",Uf),Us.stop()};function $e(w){w.preventDefault(),kr("WebGLRenderer: Context Lost."),F=!0}function Ie(){kr("WebGLRenderer: Context Restored."),F=!1;let w=ei.autoReset,L=oe.enabled,H=oe.autoUpdate,B=oe.needsUpdate,G=oe.type;Be(),ei.autoReset=w,oe.enabled=L,oe.autoUpdate=H,oe.needsUpdate=B,oe.type=G}function pe(w){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Je(w){let L=w.target;L.removeEventListener("dispose",Je),Yt(L)}function Yt(w){mn(w),ze.remove(w)}function mn(w){let L=ze.get(w).programs;L!==void 0&&(L.forEach(function(H){J.releaseProgram(H)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,H,B,G,he){L===null&&(L=Hi);let Te=G.isMesh&&G.matrixWorld.determinantAffine()<0,ue=Z0(w,L,H,B,G);le.setMaterial(B,Te);let xe=H.index,De=1;if(B.wireframe===!0){if(xe=z.getWireframeAttribute(H),xe===void 0)return;De=2}let He=H.drawRange,rt=H.attributes.position,Pe=He.start*De,nt=(He.start+He.count)*De;he!==null&&(Pe=Math.max(Pe,he.start*De),nt=Math.min(nt,(he.start+he.count)*De)),xe!==null?(Pe=Math.max(Pe,0),nt=Math.min(nt,xe.count)):rt!=null&&(Pe=Math.max(Pe,0),nt=Math.min(nt,rt.count));let Bt=nt-Pe;if(Bt<0||Bt===1/0)return;de.setup(G,B,ue,H,xe);let Tt,wt=X;if(xe!==null&&(Tt=y.get(xe),wt=ie,wt.setIndex(Tt)),G.isMesh)B.wireframe===!0?(le.setLineWidth(B.wireframeLinewidth*en()),wt.setMode(N.LINES)):wt.setMode(N.TRIANGLES);else if(G.isLine){let bi=B.linewidth;bi===void 0&&(bi=1),le.setLineWidth(bi*en()),G.isLineSegments?wt.setMode(N.LINES):G.isLineLoop?wt.setMode(N.LINE_LOOP):wt.setMode(N.LINE_STRIP)}else G.isPoints?wt.setMode(N.POINTS):G.isSprite&&wt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let bi=G._multiDrawStarts,Ae=G._multiDrawCounts,Ai=G._multiDrawCount,ft=xe?y.get(xe).bytesPerElement:1,Os=ze.get(B).currentProgram.getUniforms();for(let xi=0;xi<Ai;xi++)Os.setValue(N,"_gl_DrawID",xi),wt.render(bi[xi]/ft,Ae[xi])}else if(G.isInstancedMesh)wt.renderInstances(Pe,Bt,G.count);else if(H.isInstancedBufferGeometry){let bi=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ae=Math.min(H.instanceCount,bi);wt.renderInstances(Pe,Bt,Ae)}else wt.render(Pe,Bt)};function Nf(w,L,H,B){O!==null&&w.isNodeMaterial&&O.setObject(B,w),zt===!0&&j.setState(w,H,!1),w.transparent===!0&&w.side===Gt&&w.forceSinglePass===!1?(w.side=Ci,w.needsUpdate=!0,vr(w,L,B),w.side=Oi,w.needsUpdate=!0,vr(w,L,B),w.side=Gt):vr(w,L,B)}this.compile=function(w,L,H=null){H===null&&(H=w),O!==null&&O.renderStart(w,L,H),S=K.get(H),S.init(L),T.push(S),H.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),w!==H&&w.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Zi=this.localClippingEnabled,zt=j.init(this.clippingPlanes,Zi),zt===!0&&j.setGlobalState(this.clippingPlanes,L),O!==null&&oe.render(S.state.shadowsArray,H,L);let B=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let he=G.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let ue=he[Te];Nf(ue,H,L,G),B.add(ue)}else Nf(he,H,L,G),B.add(he)}),S=T.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(w,L,H=null){let B=this.compile(w,L,H);return new Promise(G=>{function he(){if(B.forEach(function(Te){let xe=ze.get(Te).currentProgram;(xe===void 0||xe.isReady())&&B.delete(Te)}),B.size===0){G(w);return}setTimeout(he,10)}Dt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Uh=null;function $0(w){Uh&&Uh(w)}function Ff(){Us.stop()}function Uf(){Us.start()}let Us=new Hm;Us.setAnimationLoop($0),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(w){Uh=w,ne.setAnimationLoop(w),w===null?Us.stop():Us.start()},ne.addEventListener("sessionstart",Ff),ne.addEventListener("sessionend",Uf),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(w,L);let H=ne.enabled===!0&&ne.isPresenting===!0,B=I!==null&&(Q===null||H)&&I.begin(R,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(L),L=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,L,Q),S=K.get(w,T.length),S.init(L),S.state.textureUnits=qe.getTextureUnits(),T.push(S),kt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ui.setFromArrayCamera(L):at.setFromProjectionMatrix(kt,an,L.reversedDepth),Zi=this.localClippingEnabled,zt=j.init(this.clippingPlanes,Zi),A=ce.get(w,b.length),A.init(),b.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&Oh(Te,L,-1/0,R.sortObjects)}Oh(w,L,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Ke,jt),Qi=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Qi&&Me.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),zt===!0&&j.beginShadows();let G=S.state.shadowsArray;if(oe.render(G,w,L),zt===!0&&j.endShadows(),(B&&I.hasRenderPass())===!1){let Te=A.opaque,ue=A.transmissive;if(S.setupLights(),L.isArrayCamera){let xe=L.cameras;if(ue.length>0)for(let De=0,He=xe.length;De<He;De++){let rt=xe[De];zf(Te,ue,w,rt)}Qi&&Me.render(w);for(let De=0,He=xe.length;De<He;De++){let rt=xe[De];Of(A,w,rt,rt.viewport)}}else ue.length>0&&zf(Te,ue,w,L),Qi&&Me.render(w),Of(A,w,L)}Q!==null&&V===0&&(qe.updateMultisampleRenderTarget(Q),qe.updateRenderTargetMipmap(Q)),B&&I.end(R),w.isScene===!0&&w.onAfterRender(R,w,L),de.resetDefaultState(),q=-1,ee=null,T.pop(),T.length>0?(S=T[T.length-1],qe.setTextureUnits(S.state.textureUnits),zt===!0&&j.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?A=b[b.length-1]:A=null,O!==null&&O.renderEnd()};function Oh(w,L,H,B){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Te=L.isArrayCamera?ui:at;if(!w.frustumCulled||w.intersectsFrustum(Te)){B&&di.setFromMatrixPosition(w.matrixWorld).applyMatrix4(kt);let ue=te.update(w),xe=w.material;xe.visible&&A.push(w,ue,xe,H,di.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){let Te=L.isArrayCamera?ui:at;if(!w.frustumCulled||w.intersectsFrustum(Te)){let ue=te.update(w),xe=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),di.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),di.copy(ue.boundingSphere.center)),di.applyMatrix4(w.matrixWorld).applyMatrix4(kt)),Array.isArray(xe)){let De=ue.groups;for(let He=0,rt=De.length;He<rt;He++){let Pe=De[He],nt=xe[Pe.materialIndex];nt&&nt.visible&&A.push(w,ue,nt,H,di.z,Pe,L)}}else xe.visible&&A.push(w,ue,xe,H,di.z,null,L)}}}let he=w.children;for(let Te=0,ue=he.length;Te<ue;Te++)Oh(he[Te],L,H,B)}function Of(w,L,H,B){let{opaque:G,transmissive:he,transparent:Te}=w;S.setupLightsView(H),zt===!0&&j.setGlobalState(R.clippingPlanes,H),B&&le.viewport(ve.copy(B)),G.length>0&&Go(G,L,H),he.length>0&&Go(he,L,H),Te.length>0&&Go(Te,L,H),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function zf(w,L,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let Pe=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new Vt(1,1,{generateMipmaps:!0,type:Pe?Ii:Si,minFilter:Ft,samples:Math.max(4,Nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let he=S.state.transmissionRenderTarget[B.id],Te=B.viewport||ve;he.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),xe=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(Y),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),Qi&&Me.render(H);let He=R.toneMapping;R.toneMapping=hn;let rt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),zt===!0&&j.setGlobalState(R.clippingPlanes,B),Go(w,H,B),qe.updateMultisampleRenderTarget(he),qe.updateRenderTargetMipmap(he),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let nt=0,Bt=L.length;nt<Bt;nt++){let Tt=L[nt],{object:wt,geometry:bi,material:Ae,group:Ai}=Tt;if(Ae.side===Gt&&wt.layers.test(B.layers)){let ft=Ae.side;Ae.side=Ci,Ae.needsUpdate=!0,Bf(wt,H,B,bi,Ae,Ai),Ae.side=ft,Ae.needsUpdate=!0,Pe=!0}}Pe===!0&&(qe.updateMultisampleRenderTarget(he),qe.updateRenderTargetMipmap(he))}R.setRenderTarget(ue,xe,De),R.setClearColor(Y,ge),rt!==void 0&&(B.viewport=rt),R.toneMapping=He}function Go(w,L,H){let B=L.isScene===!0?L.overrideMaterial:null;for(let G=0,he=w.length;G<he;G++){let Te=w[G],{object:ue,geometry:xe,group:De}=Te,He=Te.material;He.allowOverride===!0&&B!==null&&(He=B),ue.layers.test(H.layers)&&Bf(ue,L,H,xe,He,De)}}function Bf(w,L,H,B,G,he){O!==null&&G.isNodeMaterial&&O.setObject(w,G),w.onBeforeRender(R,L,H,B,G,he),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(R,L,H,B,w,he),G.transparent===!0&&G.side===Gt&&G.forceSinglePass===!1?(G.side=Ci,G.needsUpdate=!0,R.renderBufferDirect(H,L,B,G,w,he),G.side=Oi,G.needsUpdate=!0,R.renderBufferDirect(H,L,B,G,w,he),G.side=Gt):R.renderBufferDirect(H,L,B,G,w,he),w.onAfterRender(R,L,H,B,G,he)}function Gf(w){let L=0;for(let H of w)H.texture!==null&&L++;return L}function vr(w,L,H){L.isScene!==!0&&(L=Hi);let B=ze.get(w),G=S.state.lights,he=S.state.shadowsArray,Te=G.state.version,ue=J.getParameters(w,G.state,he,L,H,S.state.lightProbeGridArray),xe=J.getProgramCacheKey(ue),De=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let He=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=E.get(w.envMap||B.environment,He),B.envMapRotation=B.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Je),De=new Map,B.programs=De,B.programVariants=new Map);let rt=De.get(xe);if(rt!==void 0){if(B.currentProgram===rt&&B.lightsStateVersion===Te)return Vf(w,ue),rt}else ue.uniforms=J.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,H,ue),w.onBeforeCompile(ue,R),rt=J.acquireProgram(ue,xe),De.set(xe,rt),B.uniforms=ue.uniforms;let Pe=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=j.uniform),Vf(w,ue),B.needsLights=eb(w),B.lightsStateVersion=Te,B.needsLights&&(Pe.ambientLightColor.value=G.state.ambient,Pe.sunLights.value=G.state.sun,Pe.sunLightShadows.value=G.state.sunShadow,Pe.directionalLights.value=G.state.directional,Pe.directionalLightShadows.value=G.state.directionalShadow,Pe.spotLights.value=G.state.spot,Pe.spotLightShadows.value=G.state.spotShadow,Pe.rectAreaLights.value=G.state.rectArea,Pe.ltc_1.value=G.state.rectAreaLTC1,Pe.ltc_2.value=G.state.rectAreaLTC2,Pe.pointLights.value=G.state.point,Pe.pointLightShadows.value=G.state.pointShadow,Pe.hemisphereLights.value=G.state.hemi,Pe.sunShadowMatrix.value=G.state.sunShadowMatrix,Pe.sunShadowCascade.value=G.state.sunShadowCascade,Pe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pe.spotLightMatrix.value=G.state.spotLightMatrix,Pe.spotLightMap.value=G.state.spotLightMap,Pe.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Gf(S.state.lightProbeGridArray),B.currentProgram=rt,B.uniformsList=null,rt}function J0(w,L,H,B,G){let he=ze.get(w),Te=he.currentProgram.id+","+B+","+G,ue=he.programVariants.get(Te);return ue===void 0?(ue=vr(w,L,H),he.programVariants.set(Te,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=B,he.toneMapping=G),ue}function Hf(w){if(w.uniformsList===null){let L=w.currentProgram.getUniforms();w.uniformsList=Qa.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function Vf(w,L){let H=ze.get(w);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function Z0(w,L,H,B,G){L.isScene!==!0&&(L=Hi),qe.resetTextureUnits();let he=L.fog,Te=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,ue=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qe.workingColorSpace,xe=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,De=E.get(B.envMap||Te,xe),He=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,rt=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pe=!!H.morphAttributes.position,nt=!!H.morphAttributes.normal,Bt=!!H.morphAttributes.color,Tt=hn;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Tt=R.toneMapping);let wt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bi=wt!==void 0?wt.length:0,Ae=ze.get(B),Ai=S.state.lights;if(zt===!0&&(Zi===!0||w!==ee)){let Ct=w===ee&&B.id===q;j.setState(B,w,Ct)}let ft=!1,Os=!1;B.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Ai.state.version||G.isBatchedMesh&&Ae.batching===!1||!G.isBatchedMesh&&Ae.batching===!0||G.isBatchedMesh&&Ae.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ae.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ae.instancing===!1||!G.isInstancedMesh&&Ae.instancing===!0||G.isSkinnedMesh&&Ae.skinning===!1||!G.isSkinnedMesh&&Ae.skinning===!0||G.isInstancedMesh&&Ae.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ae.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ae.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ae.instancingMorph===!1&&G.morphTexture!==null||Ae.envMap!==De||B.fog===!0&&Ae.fog!==he||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==rt||Ae.morphTargets!==Pe||Ae.morphNormals!==nt||Ae.morphColors!==Bt||Ae.morphTargetsCount!==bi||Ae.numLightProbeGrids!==Gf(S.state.lightProbeGridArray)?ft=!0:(Ae.outputColorSpace!==ue||Ae.toneMapping!==Tt)&&(Os=!0):(ft=!0,Ae.__version=B.version);let xi=Ae.currentProgram;(ft===!0||Os===!0)&&(xi=Os===!0?J0(B,L,G,ue,Tt):vr(B,L,G),O&&B.isNodeMaterial&&O.onUpdateProgram(B,xi,Ae));let Ho=!1,ys=!1,zs=!1,ct=xi.getUniforms(),ci=Ae.uniforms;if(le.useProgram(xi.program)&&(Ho=!0,ys=!0,zs=!0),B.id!==q&&(q=B.id,ys=!0),Ho||ee!==w){le.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ct.setValue(N,"projectionMatrix",w.projectionMatrix),ct.setValue(N,"viewMatrix",w.matrixWorldInverse);let ti=ct.map.cameraPosition;ti!==void 0&&ti.setValue(N,pn.setFromMatrixPosition(w.matrixWorld)),Nt.logarithmicDepthBuffer&&ct.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ct.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),ee!==w&&(ee=w,ys=!0,zs=!0)}if(Ae.needsLights&&(Ai.state.sunShadowMap.length>0&&ct.setValue(N,"sunShadowMap",Ai.state.sunShadowMap,qe),Ai.state.directionalShadowMap.length>0&&ct.setValue(N,"directionalShadowMap",Ai.state.directionalShadowMap,qe),Ai.state.spotShadowMap.length>0&&ct.setValue(N,"spotShadowMap",Ai.state.spotShadowMap,qe),Ai.state.pointShadowMap.length>0&&ct.setValue(N,"pointShadowMap",Ai.state.pointShadowMap,qe)),G.isSkinnedMesh){ct.setOptional(N,G,"bindMatrix"),ct.setOptional(N,G,"bindMatrixInverse");let Ct=G.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),ct.setValue(N,"boneTexture",Ct.boneTexture,qe))}G.isBatchedMesh&&(ct.setOptional(N,G,"batchingTexture"),ct.setValue(N,"batchingTexture",G._matricesTexture,qe),ct.setOptional(N,G,"batchingIdTexture"),ct.setValue(N,"batchingIdTexture",G._indirectTexture,qe),ct.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&ct.setValue(N,"batchingColorTexture",G._colorsTexture,qe));let gn=H.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&C.update(G,H,xi),(ys||Ae.receiveShadow!==G.receiveShadow)&&(Ae.receiveShadow=G.receiveShadow,ct.setValue(N,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(ci.envMapIntensity.value=L.environmentIntensity),ci.dfgLUT!==void 0&&(ci.dfgLUT.value=j_()),ys){if(ct.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&Q0(ci,zs),he&&B.fog===!0&&re.refreshFogUniforms(ci,he),re.refreshMaterialUniforms(ci,B,be,Ue,S.state.transmissionRenderTarget[w.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Ct=M,ti=0;for(let Rn of S.state.lightProbeGridArray)Rn.texture!==null&&(Ct.textures[ti]=Rn.texture,Ct.min[ti]=Rn.boundingBox.min,Ct.max[ti]=Rn.boundingBox.max,Ct.resolution[ti]=Rn.resolution,Ct.intensity[ti]=Rn.intensity,ti++);for(let Rn in Ct)Ct[Rn].length=ti;ci.probesSH.value=Ct.textures,ci.probesMin.value=Ct.min,ci.probesMax.value=Ct.max,ci.probesResolution.value=Ct.resolution,ci.probesIntensity.value=Ct.intensity}Qa.upload(N,Hf(Ae),ci,qe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Qa.upload(N,Hf(Ae),ci,qe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ct.setValue(N,"center",G.center),ct.setValue(N,"modelViewMatrix",G.modelViewMatrix),ct.setValue(N,"normalMatrix",G.normalMatrix),ct.setValue(N,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let Ct=B.uniformsGroups;for(let ti=0,Rn=Ct.length;ti<Rn;ti++){let qf=Ct[ti];fe.update(qf,xi),fe.bind(qf,xi)}}return xi}function Q0(w,L){w.ambientLightColor.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function eb(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,L,H){let B=ze.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ze.get(w.texture).__webglTexture=L,ze.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){let H=ze.get(w);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,H=0){Q=w,$=L,V=H;let B=null,G=!1,he=!1;if(w){let ue=ze.get(w);if(ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(N.FRAMEBUFFER,ue.__webglFramebuffer),ve.copy(w.viewport),we.copy(w.scissor),st=w.scissorTest,le.viewport(ve),le.scissor(we),le.setScissorTest(st),q=-1;return}else if(ue.__webglFramebuffer===void 0)qe.setupRenderTarget(w);else if(ue.__hasExternalTextures)qe.rebindTextures(w,ze.get(w.texture).__webglTexture,ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(ue.__boundDepthTexture!==He){if(He!==null&&ze.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(w)}}let xe=w.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(he=!0);let De=ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[L])?B=De[L][H]:B=De[L],G=!0):w.samples>0&&qe.useMultisampledRTT(w)===!1?B=ze.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?B=De[H]:B=De,ve.copy(w.viewport),we.copy(w.scissor),st=w.scissorTest}else ve.copy(Oe).multiplyScalar(be).round(),we.copy(vt).multiplyScalar(be).round(),st=Lt;if(H!==0&&(B=D),le.bindFramebuffer(N.FRAMEBUFFER,B)&&le.drawBuffers(w,B),le.viewport(ve),le.scissor(we),le.setScissorTest(st),G){let ue=ze.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,H)}else if(he){let ue=L;for(let xe=0;xe<w.textures.length;xe++){let De=ze.get(w.textures[xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xe,De.__webglTexture,H,ue)}}else if(w!==null&&H!==0){let ue=ze.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,H)}q=-1};function Wf(w){let L=ze.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=Nt.textureFormatReadable(w.format),L.__typeReadable=Nt.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,H,B,G,he,Te,ue=0){if(!(w&&w.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe){let De=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,xe);try{let He=w.textures[ue],rt=He.format,Pe=He.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue);let nt=Wf(He);if(nt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-B&&H>=0&&H<=w.height-G&&N.readPixels(L,H,B,G,ae.convert(rt),ae.convert(Pe),he)}finally{le.bindFramebuffer(N.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,L,H,B,G,he,Te,ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe)if(L>=0&&L<=w.width-B&&H>=0&&H<=w.height-G){let De=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,xe);let He=w.textures[ue],rt=He.format,Pe=He.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue);let nt=Wf(He);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.bufferData(N.PIXEL_PACK_BUFFER,he.byteLength,N.STREAM_READ),N.readPixels(L,H,B,G,ae.convert(rt),ae.convert(Pe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(N.READ_FRAMEBUFFER,De);let Tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await mm(N,Tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,he),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Bt),N.deleteSync(Tt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,H=0){let B=Math.pow(2,-H),G=Math.floor(w.image.width*B),he=Math.floor(w.image.height*B),Te=L!==null?L.x:0,ue=L!==null?L.y:0;qe.setTexture2D(w,0),le.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Te,ue,G,he),le.unbindTexture()},this.copyTextureToTexture=function(w,L,H=null,B=null,G=0,he=0){let Te,ue,xe,De,He,rt,Pe,nt,Bt,Tt=w.isCompressedTexture?w.mipmaps[he]:w.image;if(H!==null)Te=H.max.x-H.min.x,ue=H.max.y-H.min.y,xe=H.isBox3?H.max.z-H.min.z:1,De=H.min.x,He=H.min.y,rt=H.isBox3?H.min.z:0;else{let ct=Math.pow(2,-G);Te=Math.floor(w.width*ct),ue=Math.floor(w.height*ct),w.isDataArrayTexture?xe=Tt.depth:w.isData3DTexture?xe=Math.floor(Tt.depth*ct):xe=1,De=0,He=0,rt=0}B!==null?(Pe=B.x,nt=B.y,Bt=B.z):(Pe=0,nt=0,Bt=0);let wt=ae.convert(L.format),bi=ae.convert(L.type),Ae;L.isData3DTexture?(qe.setTexture3D(L,0),Ae=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(qe.setTexture2DArray(L,0),Ae=N.TEXTURE_2D_ARRAY):(qe.setTexture2D(L,0),Ae=N.TEXTURE_2D),le.activeTexture(N.TEXTURE0),le.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),le.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),le.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Ai=le.getParameter(N.UNPACK_ROW_LENGTH),ft=le.getParameter(N.UNPACK_IMAGE_HEIGHT),Os=le.getParameter(N.UNPACK_SKIP_PIXELS),xi=le.getParameter(N.UNPACK_SKIP_ROWS),Ho=le.getParameter(N.UNPACK_SKIP_IMAGES);le.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),le.pixelStorei(N.UNPACK_SKIP_PIXELS,De),le.pixelStorei(N.UNPACK_SKIP_ROWS,He),le.pixelStorei(N.UNPACK_SKIP_IMAGES,rt);let ys=w.isDataArrayTexture||w.isData3DTexture,zs=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){let ct=ze.get(w),ci=ze.get(L),gn=ze.get(ct.__renderTarget),Ct=ze.get(ci.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,gn.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let ti=0;ti<xe;ti++)ys&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(w).__webglTexture,G,rt+ti),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.get(L).__webglTexture,he,Bt+ti)),N.blitFramebuffer(De,He,De+Te,He+ue,Pe,nt,Pe+Te,nt+ue,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||ze.has(w)){let ct=ze.get(w),ci=ze.get(L);le.bindFramebuffer(N.READ_FRAMEBUFFER,U),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let gn=0;gn<xe;gn++)ys?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ct.__webglTexture,G,rt+gn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ct.__webglTexture,G),zs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ci.__webglTexture,he,Bt+gn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ci.__webglTexture,he),G!==0?N.blitFramebuffer(De,He,De+Te,He+ue,Pe,nt,Pe+Te,nt+ue,N.COLOR_BUFFER_BIT,N.NEAREST):zs?N.copyTexSubImage3D(Ae,he,Pe,nt,Bt+gn,De,He,Te,ue):N.copyTexSubImage2D(Ae,he,Pe,nt,De,He,Te,ue);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else zs?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ae,he,Pe,nt,Bt,Te,ue,xe,wt,bi,Tt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ae,he,Pe,nt,Bt,Tt.width,Tt.height,xe,wt,Tt.data):N.texSubImage3D(Ae,he,Pe,nt,Bt,Te,ue,xe,wt,bi,Tt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,he,Pe,nt,Te,ue,wt,bi,Tt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,he,Pe,nt,Tt.width,Tt.height,wt,Tt.data):N.texSubImage2D(N.TEXTURE_2D,he,Pe,nt,Te,ue,wt,bi,Tt);le.pixelStorei(N.UNPACK_ROW_LENGTH,Ai),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),le.pixelStorei(N.UNPACK_SKIP_PIXELS,Os),le.pixelStorei(N.UNPACK_SKIP_ROWS,xi),le.pixelStorei(N.UNPACK_SKIP_IMAGES,Ho),he===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ae),le.unbindTexture()},this.initRenderTarget=function(w){ze.get(w).__webglFramebuffer===void 0&&qe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qe.setTextureCube(w,0):w.isData3DTexture?qe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qe.setTexture2DArray(w,0):qe.setTexture2D(w,0),le.unbindTexture()},this.resetState=function(){$=0,V=0,Q=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var At=`
uniform vec2 uBend;
vec4 bend(vec4 mv){ float z = max(0., -mv.z - 7.); mv.xy += vec2(uBend.x, -uBend.y) * z * z; return mv; }
`,Y_=`
uniform vec3 uSun, uSunCol, uZenith, uHorizon, uGround; uniform float uTime;
vec3 skyCol(vec3 d, float rough){
  float h = d.y; vec3 c = mix(uHorizon, uZenith, pow(smoothstep(-.02, .85 + rough * .4, h), .62));
  c = mix(c, uGround, smoothstep(.0 + rough * .5, -.12 - rough * .6, h));
  float s = max(dot(d, uSun), 0.); return c + uSunCol * (pow(s, mix(1400., 6., sqrt(rough))) * mix(5., .16, sqrt(rough)));
}`,Et=Y_+`
uniform vec3 uAmbUp, uAmbDn; uniform sampler2D uFoam; uniform sampler2DShadow uShadow; uniform mat4 uShadowMat; uniform float uShadowOn, uCausAmt, uFogK, uUnder; uniform vec3 uFogCol, uDeep;
float shadow(vec3 P){
  if (uShadowOn < .5) return 1.; vec4 q = uShadowMat * vec4(P, 1.); vec3 s = q.xyz / q.w * .5 + .5; if (s.x < .01 || s.y < .01 || s.x > .99 || s.y > .99 || s.z > 1.) return 1.;
  s.z -= .0022;
#ifdef SHELL
  s.z -= .0016; return texture(uShadow, s);
#endif
  float r = 1.15 / 1024., a = 0.; a += texture(uShadow, s + vec3(-r, -r * .4, 0)); a += texture(uShadow, s + vec3(r * .4, -r, 0)); a += texture(uShadow, s + vec3(r, r * .4, 0)); a += texture(uShadow, s + vec3(-r * .4, r, 0)); a *= .25;
  vec2 e = smoothstep(vec2(.5), vec2(.40), abs(s.xy - .5)); return mix(1., a, e.x * e.y);
}
float caustic(vec3 P){
  vec2 p = P.xz - uSun.xz / uSun.y * P.y; float a = texture(uFoam, p * .145 + uTime * vec2(.021, .014)).r, b = texture(uFoam, p.yx * .118 - uTime * vec2(.017, -.019) + .37).r; float c = min(a, b); return c * c * 5.2;
}
vec3 fog(vec3 c, float d, vec3 V){ return mix(c, mix(uFogCol, uDeep, uUnder), 1. - exp(-max(0., d - 14.) * uFogK)); }
struct Look { vec3 alb; float gloss, rough, sss, rim, emit; };
vec3 lit(Look m, vec3 N, vec3 V, vec3 P, float occ){
#ifdef TOY
  float nl = dot(N, uSun), sh = shadow(P + N * .02 + uSun * .22);
#else
  float nl = dot(N, uSun), sh = shadow(P + N * .02);
#endif
 vec3 w = vec3(.46, .26, .20) * m.sss + .06, dif = clamp((nl + w) / (1. + w), 0., 1.); dif = dif * dif * (3. - 2. * dif) * .35 + dif * .65; dif *= mix(vec3(sh), vec3(1.), vec3(.34, .22, .17) * m.sss);
  float up = N.y * .5 + .5; vec3 amb = mix(uAmbDn, uAmbUp, up * up * (3. - 2. * up)); float wet = smoothstep(.03, -.10, P.y); if (P.y < .15) dif *= 1. + wet * uCausAmt * (caustic(P) - .42);
  vec3 c = m.alb * (uSunCol * dif + amb * occ); float nv = max(dot(N, V), 0.), fr = pow(1. - nv, 3.2);
  c += (uAmbUp * 1.15 + uSunCol * .20 * clamp(nl + .55, 0., 1.)) * fr * m.rim * (.25 + .75 * up) * (m.alb * .55 + .30) * occ;
  if (m.gloss > .001) { vec3 R = reflect(-V, N); float F = mix(.045, 1., pow(1. - nv, 5.)); c += skyCol(R, m.rough) * F * m.gloss * occ; vec3 H = normalize(V + uSun); c += uSunCol * pow(max(dot(N, H), 0.), mix(900., 14., sqrt(m.rough))) * m.gloss * mix(2.6, .22, sqrt(m.rough)) * sh * step(0., nl); }
  return c + m.alb * m.emit;
}`,Qm=`
vec3 tone(vec3 c){
  float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); const float s = .74; if (p < s) return c; float d = 1. - s, np = 1. - d * d / (p + d - s); c *= np / p; return mix(c, vec3(np), 1. - 1. / (.12 * (p - np) + 1.));
}
vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c)); }`;var Ki=(n,e,t)=>({value:new P(n,e,t)}),Jt=n=>({value:n}),Ve={uTime:Jt(0),uBend:{value:new Ee(0,.0016)},uSun:{value:new P(-.42,.8,.3).normalize()},uSunCol:Ki(1.1,.97,.78),uZenith:Ki(.1,.36,.92),uHorizon:Ki(.62,.88,1.05),uGround:Ki(.16,.46,.52),uAmbUp:Ki(.34,.44,.6),uAmbDn:Ki(.2,.33,.34),uFoam:Jt(null),uShadow:Jt(null),uShadowMat:{value:new Fe},uShadowOn:Jt(1),uCausAmt:Jt(1.25),uFogK:Jt(.0075),uFogCol:Ki(.66,.88,1.02),uDeep:Ki(.02,.3,.46),uSea:Ki(.13,.58,.72),uGlow:Ki(0,0,0),uPath:Ki(0,.1,-1),uPathCol:Ki(0,0,0),uUnder:Jt(0),uFront:Jt(.962),uDepth:Jt(null),uRes:{value:new Ee},uNF:{value:new Ee(.1,400)}},St=(...n)=>Object.fromEntries(n.map(e=>[e,Ve[e]])),Pt=["uTime","uBend","uSun","uSunCol","uZenith","uHorizon","uGround","uAmbUp","uAmbDn","uFoam","uShadow","uShadowMat","uShadowOn","uCausAmt","uFogK","uFogCol","uDeep","uUnder","uFront","uGlow"],$_="varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",eg=new xt;eg.setAttribute("position",new je(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var ir=class{constructor(e,t,i={}){this.u=t,this.m=new tt({vertexShader:$_,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...i}),this.q=new Xe(eg,this.m),this.q.frustumCulled=!1,this.s=new is,this.s.add(this.q),this.c=new hs}run(e,t){e.setRenderTarget(t),e.render(this.s,this.c)}},go=[{px:1,ms:0,bloom:0,shadow:0},{px:1.35,ms:2,bloom:1,shadow:1},{px:1.8,ms:4,bloom:1,shadow:1},{px:2.4,ms:4,bloom:1,shadow:1}];function tg(n){let e="";try{let i=n.getExtension("WEBGL_debug_renderer_info");e=String(i&&n.getParameter(i.UNMASKED_RENDERER_WEBGL)||n.getParameter(n.RENDERER)||"")}catch{}let t;if(/swiftshader|llvmpipe|software/i.test(e))return 0;if(t=e.match(/Adreno\D{0,8}(\d{3})/i)){let i=+t[1];return i>=830||i>=730&&i<800?3:i>=640?2:i>=612?1:0}if(t=e.match(/Xclipse\s*(\d{3})/i))return+t[1]>=920?3:1;if(/Immortalis/i.test(e))return 3;if(t=e.match(/Mali-G(\d{2,3})/i)){let i=+t[1];return i>=710||i>=77&&i<100?2:i>=610||i>=68&&i<100?1:0}return/Mali|PowerVR|Adreno/i.test(e)?0:/Apple M\d/i.test(e)?3:/Apple/i.test(e)?2:/RTX|Radeon RX|GTX 1[0-9]|Arc/i.test(e)?3:null}var Bc=class{constructor(e){let t=this.r=new Uc({canvas:e,antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:"high-performance"});t.autoClear=!1,t.toneMapping=hn,t.outputColorSpace=fi,t.setClearColor(0,1),t.info.autoReset=!1,this.scene=new is,this.over=new is,this.cam=new ni(60,1,.1,400),this.scene.matrixWorldAutoUpdate=this.over.matrixWorldAutoUpdate=!0,this.pre=[],this.focus=new P,this.tier=2,this.boost=0,this.fade=0,this.w=this.h=1,this.adapt=!0,this.slow=0,this.good=0;let i={type:Ii,minFilter:ht,magFilter:ht,generateMipmaps:!1};this.a=new Vt(4,4,{...i,samples:4}),this.a.depthTexture=new cn(4,4,zi),this.a.depthTexture.minFilter=this.a.depthTexture.magFilter=yt,this.b=new Vt(4,4,{...i,depthBuffer:!1}),this.mips=Array.from({length:5},()=>new Vt(4,4,{...i,depthBuffer:!1}));let s=this.sh=new Vt(1024,1024,{depthBuffer:!0});s.depthTexture=new cn(1024,1024,zi),s.depthTexture.compareFunction=co,s.depthTexture.minFilter=s.depthTexture.magFilter=ht,Ve.uShadow.value=s.depthTexture,this.shCam=new us(-8,8,8,-8,1,40),this.shCam.layers.set(1),this.shMat=new on({colorWrite:!1}),this.shSize=8,this.res=Ve.uRes,this.near=Ve.uNF,Ve.uDepth.value=this.a.depthTexture,this.copy=new ir("uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }",{t:Jt(this.a.texture)}),this.down=new ir("uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += texture2D(t, vUv + px * vec2(1.,1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv - px).rgb; c /= 8.; if (first > .5) { c = min(c, vec3(9.)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1.0, 2.2, l); } gl_FragColor = vec4(c, 1.); }",{t:Jt(null),px:{value:new Ee},first:Jt(0)}),this.up=new ir("uniform sampler2D t; uniform vec2 px; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv + px * vec2(1.,0.)).rgb + texture2D(t, vUv - px * vec2(1.,0.)).rgb + texture2D(t, vUv + px * vec2(0.,1.)).rgb + texture2D(t, vUv - px * vec2(0.,1.)).rgb; c = c * 2. + texture2D(t, vUv + px).rgb + texture2D(t, vUv - px).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb; gl_FragColor = vec4(c / 12. * .92, 1.); }",{t:Jt(null),px:{value:new Ee}},{blending:Qs,transparent:!0}),this.end=new ir(`uniform sampler2D t, bl; uniform float uBloom, uBoost, uTime, uUnder, uFade, uAsp, uSat; uniform vec3 uTint; varying vec2 vUv; ${Qm}
      void main(){ vec2 uv = vUv; if (uUnder > .01) uv += uUnder * .0035 * vec2(sin(uv.y * 21. + uTime * 2.1), cos(uv.x * 17. + uTime * 1.7)); vec3 c = texture2D(t, uv).rgb; vec2 q = (uv - vec2(.5, .42)); float r = length(q * vec2(uAsp, 1.));
      if (uBoost > .01) { vec3 a = c; for (int i = 1; i < 7; i++) a += texture2D(t, uv - q * float(i) * .018 * uBoost * smoothstep(.10, .55, r)).rgb; c = a / 7.;
        float an = atan(q.x * uAsp, q.y) * 15., id = floor(an), h = fract(sin(id * 91.7) * 4375.5), ph = fract(h * 7.3 + uTime * (1.9 + h * 1.6)), e = r - .34 - ph * .5; c += vec3(.75, .95, 1.) * step(.42, h) * smoothstep(.5, .1, abs(fract(an) - .5) * (1.6 + 3. * h)) * smoothstep(-.02, .16, e) * smoothstep(.34, .12, e) * clamp(uBoost * 2. - .16, 0., 1.) * .30; }
      c += texture2D(bl, uv).rgb * uBloom; c *= 1. - .22 * smoothstep(.45, 1.15, length((vUv - .5) * vec2(1.25, 1.35))); c = tone(c * uTint); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, uSat); c = srgb(clamp(c, 0., 1.)); c = mix(c, vec3(.03, .22, .38), uFade);
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.; gl_FragColor = vec4(c, 1.); }`,{t:Jt(this.b.texture),bl:Jt(this.mips[0].texture),uBloom:Jt(.75),uBoost:Jt(0),uTime:Ve.uTime,uUnder:Ve.uUnder,uFade:Jt(0),uAsp:Jt(1),uSat:Jt(1.1),uTint:Ki(1,1,1)}),this.look={bloom:.42,sat:1.1,tint:[1,1,1]},this.setTier(this.tier)}setTier(e){this.tier=Math.max(0,Math.min(go.length-1,e));let t=go[this.tier];this.a.samples=t.ms,this.a.dispose(),Ve.uShadowOn.value=t.shadow,this.onTier?.(this.tier),this.size(this.w,this.h,!0)}size(e,t,i){if(!i&&e===this.w&&t===this.h)return;this.w=e,this.h=t;let s=Math.min(go[this.tier].px,window.devicePixelRatio||1),a=Math.max(2,Math.round(e*s)),r=Math.max(2,Math.round(t*s));this.r.setPixelRatio(1),this.r.setSize(a,r,!1),this.a.setSize(a,r),this.b.setSize(a,r),this.W=a,this.H=r;let o=a,l=r;for(let c of this.mips)o=Math.max(2,o>>1),l=Math.max(2,l>>1),c.setSize(o,l);this.res.value.set(a,r),Ve.uFront.value=e>t?.925:.962,this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.end.u.uAsp.value=e/t}render(e){let t=this.r,i=go[this.tier];t.info.reset(),Ve.uTime.value+=e;for(let s of this.pre)s(e,t);if(this.scene.updateMatrixWorld(),this.over.updateMatrixWorld(),this.cam.updateMatrixWorld(),this.near.value.set(this.cam.near,this.cam.far),Ve.uUnder.value+=((this.cam.position.y<-.05?1:0)-Ve.uUnder.value)*Math.min(1,e*9),i.shadow||!this.sh0){this.sh0=1;let s=this.shCam,a=this.shSize,r=this.focus;s.right!==a&&(s.left=s.bottom=-a,s.right=s.top=a,s.updateProjectionMatrix());let o=a*2/1024,l=c=>Math.round(c/o)*o;s.position.copy(Ve.uSun.value).multiplyScalar(20).add(r),s.lookAt(r),s.updateMatrixWorld(),Ve.uShadowMat.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),t.setRenderTarget(this.sh),t.clear(),this.scene.overrideMaterial=this.shMat,t.render(this.scene,s),this.scene.overrideMaterial=null}if(t.setRenderTarget(this.a),t.clear(),t.render(this.scene,this.cam),this.copy.run(t,this.b),t.setRenderTarget(this.b),t.render(this.over,this.cam),i.bloom){let s=this.b.texture,a=this.W,r=this.H;this.mips.forEach((o,l)=>{this.down.u.t.value=s,this.down.u.px.value.set(1/a,1/r),this.down.u.first.value=l?0:1,this.down.run(t,o),s=o.texture,a=o.width,r=o.height});for(let o=this.mips.length-1;o>0;o--)this.up.u.t.value=this.mips[o].texture,this.up.u.px.value.set(1/this.mips[o].width,1/this.mips[o].height),this.up.run(t,this.mips[o-1])}this.end.u.uBloom.value=i.bloom?this.look.bloom:0,this.end.u.uSat.value=this.look.sat,this.end.u.uTint.value.set(...this.look.tint),this.end.u.uBoost.value=this.boost,this.end.u.uFade.value=this.fade,this.end.run(t,null)}watch(e,t=e,i=!0){!this.adapt||e>.4||(this.slow=i?this.slow*.97+(e>1/43?.03:0):0,this.good=t<.0105?this.good+t:Math.max(0,this.good-t*6),this.slow>.55&&this.tier>0?(this.slow=this.good=0,this.fell=1,this.setTier(this.tier-1)):this.good>5&&!this.fell&&this.tier<go.length-1&&(this.good=0,this.setTier(this.tier+1)))}};var nr=16,Gc=16,Hc=32,bo=256,xo=512,ig=`
uniform float uSwell; vec3 swell(vec2 p, float t){ float a = p.x * .55 + p.y * .85 + t * 1.5, b = -p.x * .95 + p.y * .42 + t * 1.15, c = p.y * 1.7 - t * 2.3 + p.x * .3; return vec3(sin(a) * .5 + sin(b) * .35 + sin(c) * .15, vec2(.55, .85) * cos(a) * .5 + vec2(-.95, .42) * cos(b) * .35 + vec2(.3, 1.7) * cos(c) * .15) * uSwell; }`,Vc=class{constructor(e){this.eng=e,this.on=!0,this.cx=0,this.cz=0,this.S=Array.from({length:nr},()=>new Ye),this.F=new Float32Array(nr),this.n=0,this.acc=0,this.uSwell={value:.055},this.y=0;let t={type:Ii,minFilter:ht,magFilter:ht,depthBuffer:!1,generateMipmaps:!1};this.rt=[new Vt(bo,xo,t),new Vt(bo,xo,t)];let i=new xt;i.setAttribute("position",new je(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.su={t:{value:null},uShift:{value:new Ee},uC:{value:new Ee},uS:{value:this.S},uF:{value:this.F},uN:{value:0},uWall:{value:4.2}};let s=new tt({uniforms:this.su,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
      uniform sampler2D t; uniform vec2 uShift, uC; uniform vec4 uS[${nr}]; uniform float uF[${nr}], uWall; uniform int uN; varying vec2 vUv;
      void main(){ vec2 px = vec2(${1/bo}, ${1/xo}), uv = vUv + uShift; vec4 c = texture2D(t, uv), l = texture2D(t, uv - vec2(px.x, 0.)), r = texture2D(t, uv + vec2(px.x, 0.)), d = texture2D(t, uv - vec2(0., px.y)), u = texture2D(t, uv + vec2(0., px.y));
        float h = (l.r + r.r + d.r + u.r) * .5 - c.g; h *= .986; float f = mix(c.b, (l.b + r.b + d.b + u.b) * .25, .22) * .9885 - .0006; if (min(uv.x, uv.y) < .004 || max(uv.x, uv.y) > .996) { h = 0.; c = vec4(0.); f = 0.; }
        vec2 P = uC + (vUv - .5) * vec2(${Gc}., ${Hc}.); for (int i = 0; i < ${nr}; i++) { if (i >= uN) break; vec2 q = P - uS[i].xy; float e = exp(-dot(q, q) / (uS[i].z * uS[i].z)); h += uS[i].w * e; f += uF[i] * e; }
        if (abs(P.x) > uWall) h *= .5; gl_FragColor = vec4(clamp(h, -1.5, 1.5), c.r, clamp(f, 0., 1.6), 1.); }`});this.sq=new Xe(i,s),this.sq.frustumCulled=!1,this.ss=new is,this.ss.add(this.sq),this.sc=new hs,this.uni={...St(...Pt),uSwell:this.uSwell,uRip:{value:null},uC:this.su.uC,uWaves:{value:null},uScene:{value:e.a.texture},uDepth:{value:e.a.depthTexture},uRes:e.res,uNF:e.near,uScat:{value:new P(.02,.5,.6)},uAbs:{value:new P(.74,.15,.085)},uHalf:{value:4.2},uProj:{value:e.cam.projectionMatrix},uLace:{value:1},uPath:Ve.uPath,uPathCol:Ve.uPathCol};let a=44,r=150,o=[],l=[];for(let u=0;u<=r;u++){let d=u/r,f=9-Math.pow(d,2.1)*170;for(let m=0;m<=a;m++)o.push(m/a*2-1,0,f)}for(let u=0;u<r;u++)for(let d=0;d<a;d++){let f=u*(a+1)+d,m=f+a+1;l.push(f,f+1,m,f+1,m+1,m)}let c=new xt;c.setAttribute("position",new bt(o,3)),c.setIndex(l);let h=this.mat=new tt({uniforms:this.uni,side:Gt,depthTest:!1,depthWrite:!1,transparent:!1,glslVersion:null,vertexShader:`
      ${At} ${ig} uniform float uTime, uHalf; uniform sampler2D uRip; uniform vec2 uC; varying vec3 vP, vMv; varying vec2 vR;
      void main(){ vec3 p = position; p.x *= uHalf; vec4 w = modelMatrix * vec4(p, 1.); vR = (w.xz - uC) / vec2(${Gc}., ${Hc}.) + .5; float in01 = step(abs(vR.x - .5), .49) * step(abs(vR.y - .5), .49); w.y += swell(w.xz, uTime).x + texture2D(uRip, vR).r * .16 * in01; vP = w.xyz; vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,fragmentShader:`
      precision highp sampler2DArray; ${Et} ${ig} ${At.replace("uniform vec2 uBend;","uniform vec2 uBend;")} uniform mat4 uProj; uniform sampler2DArray uWaves; uniform sampler2D uRip, uScene, uDepth; uniform vec2 uRes, uNF, uC; uniform vec3 uScat, uAbs, uGlow, uPath, uPathCol; uniform float uLace; varying vec3 vP, vMv; varying vec2 vR;
      vec2 wn(vec2 uv, float ph){ float f = fract(ph) * 24., i = floor(f); return mix(texture(uWaves, vec3(uv, i)).rg, texture(uWaves, vec3(uv, mod(i + 1., 24.))).rg, f - i) * 2. - 1.; }
      float zAt(vec2 uv){ float d = texture2D(uDepth, uv).r * 2. - 1.; return 2. * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); }
      void main(){
        vec2 uv = gl_FragCoord.xy / uRes; float wz = -vMv.z, sz = zAt(uv); if (sz < wz - .004) discard;
        vec3 V = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), far = 1. / (1. + dist * .055); vec2 P = vP.xz; bool under = !gl_FrontFacing; if (under && cameraPosition.y > .1) discard;
        vec2 s = wn(P / 7.3, uTime * .25) * .13 + wn(vec2(P.x * .8 - P.y * .6, P.x * .6 + P.y * .8) / 2.6 + .3, uTime * .25 + .41) * .12; s *= mix(.35, 1., far);
        float in01 = smoothstep(.49, .44, abs(vR.x - .5)) * smoothstep(.49, .44, abs(vR.y - .5)), foam = 0.; if (in01 > 0.) { vec2 e = vec2(${1/bo}, ${1/xo}); vec4 c = texture2D(uRip, vR); s += in01 * 1.9 * vec2(texture2D(uRip, vR + vec2(e.x, 0.)).r - texture2D(uRip, vR - vec2(e.x, 0.)).r, texture2D(uRip, vR + vec2(0., e.y)).r - texture2D(uRip, vR - vec2(0., e.y)).r); foam = c.b * in01; }
        s += swell(P, uTime).yz * .6; vec3 N = normalize(vec3(-s.x, 1., -s.y)); float lc = texture2D(uFoam, P * .105 + s * .10 + uTime * vec2(.008, .012)).r;
        if (under) { vec3 D = -V; float up = clamp(D.y, 0., 1.); vec3 c = mix(uDeep * 1.3, vec3(.55, 1.05, 1.15) * 1.25, smoothstep(.42, .80, up + (s.x + s.y) * .7)); c += vec3(.5, .75, .75) * smoothstep(.55, .95, lc) * smoothstep(.1, .6, up); c += uSunCol * .8 * pow(max(dot(normalize(D + vec3(s.x, 0., s.y) * .5), uSun), 0.), 40.); gl_FragColor = vec4(fog(c, dist * 1.6, V), 1.); return; }
        float th0 = max(sz - wz, 0.); vec2 off = s * vec2(1., .7) * min(th0 * .5, 1.) * .085 / (1. + wz * .10); vec2 u2 = clamp(uv + off, .001, .999); float z2 = zAt(u2); if (z2 < wz) { u2 = uv; z2 = sz; } vec3 back = texture2D(uScene, u2).rgb; float th = max(z2 - wz, 0.) * dist / wz, dep = max(sz - wz, 0.) * dist / wz * V.y;
        vec3 Tr = exp(-th * uAbs), lt = uSunCol * .78 + uAmbUp * .62; vec3 c = back * Tr + (uScat * lt + uGlow) * (1. - Tr) * (.62 + .38 * exp(-th * .12));
        vec3 Nr = normalize(vec3(-s.x * .55, 1., -s.y * .55)), R = reflect(-V, Nr); R.y = abs(R.y) + .02; R = normalize(R); vec3 sky = skyCol(R, .004);
        { vec4 q = uProj * bend(viewMatrix * vec4(vP + R * (7. + dist * .55), 1.)); vec2 r = q.xy / q.w * .5 + .5; if (q.w > 0. && r.x > 0. && r.x < 1. && r.y > 0. && r.y < 1.) { float k = smoothstep(0., .08, r.x) * smoothstep(1., .92, r.x) * smoothstep(1., .85, r.y); if (zAt(r) > wz + 1.5) sky = mix(sky, texture2D(uScene, r).rgb, k * .9); } }
        float nv = max(dot(Nr, V), 0.), F = .035 + .80 * pow(1. - nv, 4.2); c = mix(c, sky, F);
        c += uSunCol * smoothstep(.52, .92, lc) * uLace * mix(.04, .20, far) * (.4 + .6 * V.y) * smoothstep(5., 13., dist);
        vec3 Hh = normalize(V + uSun); float gl = pow(max(dot(normalize(vec3(-s.x * 1.7, 1., -s.y * 1.7)), Hh), 0.), 260.); c += uSunCol * gl * 2.6;
        if (uPathCol.r + uPathCol.b > .01) { vec3 Np = normalize(vec3(-s.x * 1.25, 1., -s.y * 1.25)); float pg = pow(max(dot(Np, normalize(V + uPath)), 0.), 420.) + .35 * pow(max(dot(normalize(vec3(-s.x * .6, 1., -s.y * .6)), normalize(V + uPath)), 0.), 60.); c += uPathCol * pg * smoothstep(2., 9., dist); }
        float fa = texture2D(uFoam, P * .44 + s * .06).b, fb = texture2D(uFoam, P.yx * 1.25 - s * .08 + .37).b, fp = fa * .70 + fb * .30, edge = smoothstep(.34, .0, dep + (texture2D(uFoam, P * .4 + uTime * .03).g - .5) * .34) * .80; float f = clamp(foam + edge, 0., 1.35), m = smoothstep(1.02 - f, 1.20 - f * .92, fp) * smoothstep(.02, .16, f);
        if (f > .02) { vec2 o = uSun.xz * .07; float fs = texture2D(uFoam, (P + o) * .44 + s * .06).b * .70 + texture2D(uFoam, (P + o).yx * 1.25 - s * .08 + .37).b * .30; c *= 1. - .30 * smoothstep(1.02 - f, 1.24 - f * .92, fs) * smoothstep(.02, .3, f) * (1. - m); }
        c = mix(c, vec3(.95, 1., 1.02) * (uSunCol * .70 + uAmbUp * .64) * (.80 + .24 * smoothstep(1. - f, 1.5 - f, fp)), clamp(m, 0., 1.) * mix(.55, .95, smoothstep(.1, .6, f))); gl_FragColor = vec4(fog(c, dist, V), 1.);
      }`});this.mesh=new Xe(c,h),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,e.over.add(this.mesh),e.pre.push((u,d)=>this.step(u,d))}half(e){this.uni.uHalf.value=e,this.su.uWall.value=e}poke(e,t,i=.3,s=.1,a=0){this.n>=nr||(this.S[this.n].set(e,t,i,s),this.F[this.n++]=a)}height(e,t){let i=Ve.uTime.value,s=e*.55+t*.85+i*1.5,a=-e*.95+t*.42+i*1.15,r=t*1.7-i*2.3+e*.3;return(Math.sin(s)*.5+Math.sin(a)*.35+Math.sin(r)*.15)*this.uSwell.value}step(e,t){let i=this.eng.focus,s=Gc/bo,a=Hc/xo,r=Math.round(i.x*.5/s)*s,o=Math.round((i.z-5)/a)*a;this.acc=Math.min(this.acc+e,.05);let l=0;if(this.mesh.visible=this.on,!this.on){this.n=0;return}for(;this.acc>=1/60&&l<3;){this.acc-=1/60;let c=this.su;c.uShift.value.set(l?0:(r-this.cx)/Gc,l?0:(o-this.cz)/Hc),c.uC.value.set(r,o),c.uN.value=l?0:this.n,c.t.value=this.rt[0].texture,t.setRenderTarget(this.rt[1]),t.render(this.ss,this.sc),this.rt.reverse(),l||(this.cx=r,this.cz=o,this.n=0),l++}this.uni.uRip.value=this.rt[0].texture,this.mesh.position.z=Math.round(i.z/.5)*.5}};function ng(n){let e=document.createElement("canvas");e.width=n.width,e.height=n.height;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(n,0,0);let i=256,s=new Uint8Array(i*i*4*24);for(let r=0;r<24;r++)s.set(t.getImageData(r%6*i,(r/6|0)*i,i,i).data,r*i*i*4);let a=new ts(s,i,i,24);return a.format=Bi,a.wrapS=a.wrapT=_i,a.minFilter=Ft,a.magFilter=ht,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var sr=900,lt=Math.random,gd=Math.PI*2,J_=`
${At} attribute vec3 iP, iC, iV; attribute vec4 iA; attribute float iT; uniform vec3 uSun; varying vec2 q; varying vec3 vC, vL; varying float vK, vA, vZ, vT, vF;
void main(){ vec4 mv = viewMatrix * vec4(iP, 1.); float s = iA.x, c = cos(iA.y), d = sin(iA.y); q = position.xy; vK = iA.z; vC = iC; vA = iA.w; vT = iT; vF = 1.; vL = mat3(viewMatrix) * uSun; vec2 p = q;
  if (vK < .5 || vK > 9.5) { vec3 ax = mat3(viewMatrix) * iV * (vK > 9.5 ? 1. : .016); float L = length(ax); vec3 u = L > 1e-4 ? ax / L : vec3(0., 1., 0.), w = normalize(cross(u, mv.xyz) + vec3(1e-5, 0., 0.)); mv.xyz += w * q.x * s * (vK > 9.5 ? 1. : 1. / sqrt(1. + L / s * .5)) + u * q.y * (s + L); }
  else if (vK > 4.5 && vK < 6.5) { vF = fract(iA.y * 7.) > .5 ? -1. : 1.; p.y += 1. - 2. * (vK < 5.5 ? .14 : .16); if (vK > 5.5) p *= mix(vec2(1.), vec2(1.32, .34), smoothstep(.18, 1., vT)); mv.xy += p * s; }
  else { if (vK > 2.5 && vK < 3.5) p.x *= .55 + .45 * sin(iA.y * 2.3); mv.xy += mat2(c, d, -d, c) * p * s; }
  vZ = -mv.z; gl_Position = projectionMatrix * bend(mv); }`,Z_=`${Et} uniform sampler2D uDepth, uSpl; uniform vec2 uRes, uNF; uniform vec3 uScat, uGlow; varying vec2 q; varying vec3 vC, vL; varying float vK, vA, vZ, vT, vF;
vec4 cell(float f, float row){ f = min(f, 15.); return texture2D(uSpl, vec2((mod(f, 8.) + clamp(q.x * vF * .5 + .5, .004, .996)) / 8., (floor(f / 8.) + row + .5 - clamp(q.y, -.99, .99) * .5) / 4.)); }
void main(){ float d = texture2D(uDepth, gl_FragCoord.xy / uRes).r * 2. - 1., z = 2. * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); if (z < vZ - .05) discard; float r = length(q), a = 0., add = 0.; vec3 c = vC, lt = uSunCol * .72 + uAmbUp * .62;
  if (vK < .5) { if (r > 1.) discard; vec3 N = vec3(q, sqrt(max(0., 1. - r * r))); float h = smoothstep(.42, .05, length(q - vec2(-.32, .40))), rim = smoothstep(.55, 1., r); c = mix((uScat * 1.1 + .22) * lt * (.75 + .45 * N.y) + uGlow * .5, vec3(1.1) * lt, rim * .8) + h * uSunCol * 1.5; a = smoothstep(1., .85, r) * clamp(.42 + .5 * rim + h, 0., 1.); }
  else if (vK < 1.5) { float n = texture2D(uFoam, q * .16 + vC.xy * 7.).g; a = smoothstep(1., .1, r + (n - .5) * 1.1) * .42; c = vec3(.97, 1.02, 1.05) * lt; }
  else if (vK < 2.5) { float k = max(1. - abs(q.x) - abs(q.y) * 7., 0.) + max(1. - abs(q.y) - abs(q.x) * 7., 0.); a = clamp(k * 1.7 + smoothstep(.42, 0., r) * .8 + pow(max(1. - r, 0.), 3.) * .35, 0., 1.); c = mix(vC * 1.9, vec3(2.), smoothstep(.4, .0, r) * .6); add = .75; }
  else if (vK < 3.5) { if (max(abs(q.x), abs(q.y)) > .9) discard; a = 1.; c = vC * (.8 + .5 * q.y) * (lt * .55 + .45); }
  else if (vK < 4.5) { if (r > 1.) discard; float h = smoothstep(.28, .05, length(q - vec2(-.38, .42))); a = smoothstep(.72, .97, r) * .75 + .10 + h * .9; c = mix(vec3(.75, 1., 1.1), vec3(1.5), h); }
  else if (vK < 6.5) { float f = vT * 15.5, i = floor(f), row = vK < 5.5 ? 0. : 2.; vec4 t = mix(cell(i, row), cell(i + 1., row), smoothstep(.2, .8, f - i)); if (t.a < .01) discard; vec3 N = vec3((t.xy * 2. - 1.) * vec2(vF, 1.), 0.); N.z = sqrt(max(.02, 1. - dot(N.xy, N.xy))); vec3 L = normalize(vL); float nl = clamp(dot(N, L) * .6 + .4, 0., 1.), fr = pow(1. - N.z, 2.), sp = pow(max(dot(N, normalize(L + vec3(0., 0., 1.))), 0.), 60.);
    c = mix((uScat * 1.35 + vec3(.10, .17, .18)) * lt * (.62 + .75 * nl) + uGlow * .6, vec3(.96, 1., 1.02) * (uSunCol * (.22 + .66 * nl) + uAmbUp * .66), clamp(t.b * 1.15, 0., 1.)) + mix(uHorizon, uZenith, .3) * fr * .5 + uSunCol * sp * 1.5; a = t.a * clamp(.44 + .62 * t.b + .5 * fr + sp, 0., 1.) * smoothstep(row > 1. ? .05 : .08, row > 1. ? .16 : .36, q.y * .5 + .5 + .10 * (1. - abs(q.x) * 2.2)); }
  else if (vK < 7.5) { float g = 1. - (1. - vT) * (1. - vT), w = mix(.26, .03, g), e = abs(r - mix(.18, .92, g)); a = smoothstep(w, .0, e) + smoothstep(w * .35, .0, e) * .6; c = vC * 1.8; add = .8; }
  else if (vK < 8.5) { float g = min(1., vT * 5.), an = atan(q.y, q.x) / 6.28318 * 11. + vC.z * 3., k = abs(fract(an) - .5) * 2., R0 = mix(.50, .98, pow(k, 1.4) * (.75 + .25 * sin(floor(an + .5) * 2.4))) * (.45 + .55 * g), e = r / R0; if (e > 1.) discard; c = e > .86 ? vec3(1., .20, .04) : e > .62 ? vec3(1., .62, .03) : vec3(1.25, 1.2, .95); a = 1.; }
  else if (vK < 9.5) { a = pow(max(1. - r, 0.), 2.2) * .8; c = vC * 1.3; add = 1.; }
  else { float e = 1. - abs(q.x); a = e * e * smoothstep(1., .55, q.y) * smoothstep(-1., .6, q.y); c = vC * 1.5; add = .9; }
  a = clamp(a, 0., 1.) * vA; if (a < .004) discard; gl_FragColor = vec4(c * a, a * (1. - add)); }`,Wc=class{constructor(e,t){let i=o=>new Float32Array(sr*o);this.n=0,this.P=i(3),this.V=i(3),this.A=i(4),this.C=i(3),this.H=i(1),this.K=new Uint8Array(sr),this.i=0,this.life=i(1),this.max=i(1),this.size=i(1),this.grav=i(1),this.spin=i(1),this.drag=i(1),this.eng=e;let s=this.g=new fs;s.setAttribute("position",new je(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]);let a=(o,l,c)=>{let h=new wi(l,c);return h.setUsage(ho),s.setAttribute(o,h),h};this.at=[a("iP",this.P,3),a("iA",this.A,4),a("iC",this.C,3),a("iV",this.V,3),a("iT",this.H,1)],s.instanceCount=0,this.m=new tt({transparent:!0,depthTest:!1,depthWrite:!1,blending:ja,blendSrc:Ya,blendDst:ea,blendEquation:wn,uniforms:{...St(...Pt),uDepth:{value:e.a.depthTexture},uRes:e.res,uNF:e.near,uSpl:{value:null},uScat:t?.uni.uScat||{value:new P(.02,.5,.6)}},vertexShader:J_,fragmentShader:Z_});let r=this.mesh=new Xe(s,this.m);r.frustumCulled=!1,r.renderOrder=5,e.over.add(r),e.pre.push(o=>this.step(o))}add(e,t,i,s,a,r,o,l,c,h=[.8,.97,1.05],u=9,d=.2){let f=this.i,m=f*3;this.i=(f+1)%sr,this.P[m]=t,this.P[m+1]=i,this.P[m+2]=s,this.V[m]=a,this.V[m+1]=r,this.V[m+2]=o,this.C.set(h,m),this.K[f]=e,this.size[f]=l,this.life[f]=this.max[f]=c,this.grav[f]=u,this.drag[f]=d,this.spin[f]=e>4?0:(lt()-.5)*(e===3?14:3),this.A[f*4+1]=lt()*6}splash(e,t,i=14,s=1,a=0,r=0){let o=s>=.95,l=Math.pow(s,.9);o&&this.add(5,e,a-.02,t,0,0,r*.62,.86*l*(.9+.2*lt()),.8,[1,1,1],0,.8),(!o||i>18)&&this.add(6,e+(lt()-.5)*.1,a-.02,t+.04,0,0,r*.72,(o?.74:.5)*l*(.85+.3*lt()),o?.74:.6,[1,1,1],0,.8);for(let c=0;c<i*.8;c++){let h=lt()*gd,u=lt(),d=(1.6+2.8*lt())*s;this.add(0,e+Math.cos(h)*.12,a+.02,t+Math.sin(h)*.12,Math.cos(h)*(.5+1.2*u)*s,d,Math.sin(h)*(.5+u)*s+r,.013+.026*lt()*lt()*Math.sqrt(s),.5+.5*lt())}o&&this.add(1,e,a+.16,t,0,.5*s,r*.7,.62*l,.55,[lt(),lt(),0],1,1.5)}stars(e,t,i,s=16,a=[1,.85,.3],r=0){for(let o=0;o<s;o++){let l=lt()*gd,c=lt()*3-.5,h=1+1.9*lt();this.add(2,e,t,i,Math.cos(l)*h,c*h*.8,Math.sin(l)*h*.6+r,.06+.1*lt(),.4+.4*lt(),a,1.5,1.6)}}flash(e,t,i,s=.5,a=[1,.85,.3],r=0){this.add(9,e,t,i,0,0,r,s*1.25,.26,a,0,0),this.add(7,e,t,i,0,0,r,s,.34,a,0,0)}pow(e,t,i,s=.7,a=0){this.add(8,e,t,i,0,.2,a,s,.3,[1,.8,lt()],0,0),this.add(7,e,t,i,0,0,a,s*1.7,.36,[1,.95,.8],0,0)}streak(e,t,i,s,a,r=[.75,.95,1]){this.add(10,e,t,i,0,0,-s,.01+.014*lt(),.3+.2*lt(),r,0,0),this.V[(this.i+sr-1)%sr*3+2]=-s}confetti(e,t,i,s=60,a=1){let r=[[1,.31,.27],[1,.82,.24],[.06,.71,.69],[.48,.31,.94],[1,.44,.66],[.35,.75,1]];for(let o=0;o<s;o++){let l=lt()*gd,c=(1+3*lt())*a;this.add(3,e,t,i,Math.cos(l)*c,(3+4*lt())*a,Math.sin(l)*c,.05+.04*lt(),1.6+1.6*lt(),r[o%6].map(h=>h*h*1.15),4.2,1.5)}}bubbles(e,t,i,s=3,a=.3){for(let r=0;r<s;r++)this.add(4,e+(lt()-.5)*a,t+(lt()-.5)*a,i+(lt()-.5)*a,(lt()-.5)*.3,.5+lt()*.5,(lt()-.5)*.3,.018+.05*lt()**2,1.2+lt(),[1,1,1],-.8,1)}step(e){let{P:t,V:i,A:s,life:a}=this,r=Math.min(e,.05),o=0;for(let l=0;l<sr;l++){let c=l*3;if(a[l]<=0){s[l*4+3]=0,s[l*4]=0;continue}a[l]-=r;let h=this.K[l],u=Math.exp(-this.drag[l]*r);i[c]*=u,i[c+1]=i[c+1]*u-this.grav[l]*r,i[c+2]*=u,h!==10&&(t[c]+=i[c]*r,t[c+1]+=i[c+1]*r,t[c+2]+=i[c+2]*r),h===0&&t[c+1]<-.02&&i[c+1]<0&&(a[l]=0),h===4&&t[c+1]>-.03&&(a[l]=0);let d=Math.max(0,a[l]/this.max[l]);this.H[l]=1-d,s[l*4]=this.size[l]*(h===1?1.6-.8*d:h===2?Math.sin(Math.min(1,d*1.4)*1.57):h===9?1.3-.5*d:1),s[l*4+1]+=this.spin[l]*r,s[l*4+2]=h,s[l*4+3]=h===1||h===9?d:h===10?Math.sin(Math.min(1,(1-d)*4)*1.57)*Math.min(1,d*2):h===8?Math.min(1,d*3.5):h===6?Math.min(1,d*1.7):Math.min(1,d*4),o=l+1}this.g.instanceCount=o;for(let l of this.at)l.needsUpdate=!0}};var sg={glint:1,petal:2,leaf:3,firefly:4,bubble:5,confetti:6,butterfly:7,gull:8},Q_={glint:64,petal:64,leaf:46,firefly:64,bubble:40,confetti:84,butterfly:16,gull:11},ag=84,ew=`
${At} attribute vec4 aS, aT; uniform float uTime, uK; uniform vec3 uAt; varying vec2 q; varying vec3 vW; varying float vA, vZ, vS, vR; const vec3 B = vec3(17., 6.6, 38.);
vec3 wrap(vec3 p, vec3 c){ return c + mod(p - c + .5 * B, B) - .5 * B; }
void main(){ float t = uTime, s = .07; vec3 p = aS.xyz * B, c = vec3(uAt.x, 3.5, uAt.z - 15.), v = vec3(0.); q = position.xy; vS = aS.w; vR = aT.x; vA = 1.; bool wing = uK > 6.5;
  if (uK < 1.5) { v = vec3(.10, .12, .16); s = .018 + .045 * aT.y * aT.y; vA = .25 + .75 * pow(.5 + .5 * sin(t * (1. + 2.2 * aT.z) + aS.w * 40.), 3.); }
  else if (uK < 2.5) { v = vec3(1.05, -.34, .85); s = .050 + .040 * aT.y; }
  else if (uK < 3.5) { v = vec3(.34, -.46, .20); s = .055 + .050 * aT.y; }
  else if (uK < 4.5) { v = vec3(.10, .03, .10); s = .16 + .10 * aT.y; vA = .12 + .88 * pow(.5 + .5 * sin(t * (.9 + 1.3 * aT.z) + aS.w * 40.), 2.); }
  else if (uK < 5.5) { v = vec3(.12, .42 + .30 * aT.z, .06); s = .035 + .13 * aT.y * aT.y; }
  else if (uK < 6.5) { v = vec3(.18, -.95 - .5 * aT.z, .12); s = .048 + .030 * aT.y; }
  p += v * t * (.65 + .7 * aS.w); float w1 = t * (.7 + aT.z) + aS.w * 30.;
  if (!wing) { p += vec3(.42 * sin(w1), .16 * sin(w1 * 1.7), .36 * cos(w1 * .8)) * (uK > 3.5 && uK < 4.5 ? 1.8 : 1.); p = wrap(p, c); vec3 e = abs(p - c) / (.5 * B); vA *= smoothstep(1., .82, max(e.x, max(e.y, e.z))); vec4 mv = viewMatrix * vec4(p, 1.); vA *= smoothstep(1.0, 2.4, -mv.z);
    float a = aS.w * 6.28 + t * (uK > 1.5 && uK < 3.5 || uK > 5.5 ? (aT.z - .5) * 3.4 : 0.), ca = cos(a), sa = sin(a), fl = uK > 1.5 && uK < 3.5 || uK > 5.5 ? cos(t * (2.2 + 3. * aT.z) + aS.w * 20.) : 1.; vW = vec3(fl, 0., 0.); vec2 o = q; o.x *= uK > 1.5 && uK < 3.5 || uK > 5.5 ? (.25 + .75 * abs(fl)) : 1.; mv.xy += mat2(ca, sa, -sa, ca) * o * s; vZ = -mv.z; gl_Position = projectionMatrix * bend(mv); return; }
  float f, h; vec3 X, F; if (uK < 7.5) { float sd = aT.w > .5 ? 1. : -1.; p.x = sd * (2.9 + 3.6 * aS.x); p.y = .75 + 1.9 * aS.y; p.z += t * .25 * (aT.z - .5); p += vec3(.75 * sin(w1 * .9) + .3 * sin(w1 * 2.3), .34 * sin(w1 * 1.9), .8 * cos(w1 * .7)); p.z = wrap(vec3(0., 0., p.z), c).z; float ez = abs(p.z - c.z) / (.5 * B.z); vA = smoothstep(1., .9, ez); s = .115 + .06 * aT.y; f = .25 + 1.05 * abs(sin(t * (9. + 5. * aT.z) + aS.w * 30.)); h = w1 * .9 + sin(w1 * .7) * 1.4; }
  else { float r = 9. + 15. * aS.x, a = t * (.16 + .10 * aT.z) * (aT.w > .5 ? 1. : -1.) + aS.w * 6.28; p = vec3(uAt.x + cos(a) * r * 1.5 + 6. * (aS.z - .5), 11. + 11. * aS.y, uAt.z - 50. + sin(a) * r); s = .95 + .35 * aT.y; f = .16 + .46 * sin(t * (3.2 + aT.z) + aS.w * 30.) * smoothstep(-.2, .5, sin(t * .5 + aS.w * 20.)); h = -a * 1.; h = aT.w > .5 ? 3.1416 - a : -a; }
  X = vec3(cos(h), 0., -sin(h)); F = vec3(-sin(h), 0., -cos(h)); vec3 o = X * q.x * cos(f) + vec3(0., 1., 0.) * abs(q.x) * sin(f) + F * q.y * (uK > 7.5 ? .42 : .9) + vec3(0., .25, 0.) * q.y * step(uK, 7.5); vW = vec3(1., 0., 0.); vec4 mv = viewMatrix * vec4(p + o * s, 1.); vA *= smoothstep(1., 2.2, -mv.z); vZ = -mv.z; gl_Position = projectionMatrix * bend(mv); }`,tw=`${Et} uniform sampler2D uDepth; uniform vec2 uRes, uNF; uniform float uK, uNight; varying vec2 q; varying vec3 vW; varying float vA, vZ, vS, vR;
void main(){ if (vA < .01) discard; float d = texture2D(uDepth, gl_FragCoord.xy / uRes).r * 2. - 1., z = 2. * uNF.x * uNF.y / (uNF.y + uNF.x - d * (uNF.y - uNF.x)); if (z < vZ - .02) discard; float r = length(q), a = 0., add = 0.; vec3 c = vec3(1.), day = uSunCol * .72 + uAmbUp * .75;
  if (uK < 1.5) { float k = max(1. - abs(q.x) - abs(q.y) * 6., 0.) + max(1. - abs(q.y) - abs(q.x) * 6., 0.); a = clamp(k + smoothstep(.45, .0, r), 0., 1.); c = vec3(1.5, 1.15, .62); add = 1.; }
  else if (uK < 2.5) { float y = q.y * .5 + .5, w = .78 * sin(3.1416 * pow(y, .72)) ; float n = smoothstep(.10, .0, abs(q.x)) * smoothstep(.80, 1., y) ; a = smoothstep(.0, .06, w - abs(q.x) - n * .5); c = mix(vR > .7 ? vec3(1., .96, .90) : vR > .35 ? vec3(1., .50, .66) : vec3(1., .72, .80), vec3(1., .30, .50), smoothstep(.45, .0, y) * .6) * day * (.86 + .22 * vW.x); }
  else if (uK < 3.5) { float y = q.y * .5 + .5, w = .52 * sin(3.1416 * pow(y, .85)); a = smoothstep(.0, .06, w - abs(q.x)); c = (vR > .66 ? vec3(.26, .60, .10) : vR > .33 ? vec3(.62, .74, .12) : vec3(1., .52, .08)) * day * (.86 + .24 * vW.x) * (1. - .28 * smoothstep(.05, .0, abs(q.x)) + .12 * step(.5, fract(y * 7. + abs(q.x) * 3.))); }
  else if (uK < 4.5) { a = pow(max(1. - r, 0.), 2.6) * .55 + smoothstep(.16, .06, r); c = mix(vec3(1.3, 1.05, .28), vec3(.75, 1.35, .35), step(.6, vR)); add = 1.; }
  else if (uK < 5.5) { if (r > 1.) discard; float rim = smoothstep(.62, .97, r), hl = smoothstep(.26, .06, length(q - vec2(-.36, .42))) + .5 * smoothstep(.16, .04, length(q - vec2(.40, -.42))); vec3 ir = .5 + .5 * cos(6.28 * (r * .9 + vR + vec3(0., .33, .67)) + q.y * 2.); a = (rim * .62 + .05 + hl) * smoothstep(1., .96, r); c = mix(mix(vec3(.85, 1., 1.1), ir * 1.3, .45), vec3(1.5), clamp(hl, 0., 1.)); add = .55; }
  else if (uK < 6.5) { if (max(abs(q.x), abs(q.y) * 1.5) > .92) discard; a = 1.; float k = floor(vR * 6.); c = (k < 1. ? vec3(1., .10, .08) : k < 2. ? vec3(1., .62, .03) : k < 3. ? vec3(.02, .48, .46) : k < 4. ? vec3(.28, .09, .86) : k < 5. ? vec3(1., .16, .40) : vec3(.10, .52, 1.)) * (day * .9 + .25) * (.85 + .45 * vW.x); }
  else if (uK < 7.5) { vec2 p = vec2(abs(q.x), q.y); float u = length((p - vec2(.50, .30)) / vec2(.50, .60)), l = length((p - vec2(.38, -.42)) / vec2(.36, .46)), m = min(u, l); a = smoothstep(1., .94, m); vec3 A = vR > .75 ? vec3(1., .42, .04) : vR > .5 ? vec3(.10, .45, 1.) : vR > .25 ? vec3(1., .25, .52) : vec3(1., .78, .08); c = mix(A, vec3(.06, .05, .10), smoothstep(.70, .82, m)); c = mix(c, vec3(1.), smoothstep(.075, .05, min(length(p - vec2(.70, .52)), length(p - vec2(.80, .24)))) * .9); c = mix(c, mix(A, vec3(1.), .55), smoothstep(.45, .1, m)); if (p.x < .055 && q.y > -.55 && q.y < .55) { a = 1.; c = vec3(.07, .05, .06); } c *= day * 1.05 + .10; }
  else { float x = abs(q.x), y = q.y + .55 * x * x - .22 * sin(x * 3.1416), w = .30 * pow(1. - x, .55) + .02; a = smoothstep(.0, .05, w - abs(y)); c = mix(vec3(1.02, 1., .98), vec3(.42, .46, .56), smoothstep(.62, .95, x)) * (day * .8 + .18); if (x < .11 && abs(q.y) < .95) { a = 1.; c = vec3(1.) * (day * .85 + .15); if (q.y > .80) c = vec3(1., .55, .06) * day; } }
  a *= vA; vec3 o = c; if (add < .5) o = fog(c, vZ, vec3(0., 0., 1.)); gl_FragColor = vec4(o * a, a * (1. - add)); }`,qc=class{constructor(e){this.eng=e;let t=this.g=new fs;t.setAttribute("position",new je(new Float32Array([-1,-1,0,0,-1,0,1,-1,0,-1,1,0,0,1,0,1,1,0]),3)),t.setIndex([0,1,3,1,4,3,1,2,4,2,5,4]);let i=c=>{let h=c;return()=>(h=h*16807%2147483647)/2147483647},s=i(4711),a=new Float32Array(ag*4).map(()=>s()),r=new Float32Array(ag*4).map(()=>s());t.setAttribute("aS",new wi(a,4)),t.setAttribute("aT",new wi(r,4)),t.instanceCount=0,this.u={...St(...Pt),uK:{value:0},uAt:{value:e.focus},uDepth:{value:e.a.depthTexture},uRes:e.res,uNF:e.near};let o=new tt({uniforms:this.u,vertexShader:ew,fragmentShader:tw,transparent:!0,depthTest:!1,depthWrite:!1,side:Gt,blending:ja,blendSrc:Ya,blendDst:ea,blendEquation:wn}),l=this.mesh=new Xe(t,o);l.frustumCulled=!1,l.renderOrder=4,l.visible=!1,e.over.add(l),this.kind=""}set(e){this.kind=e,this.u.uK.value=sg[e]||0,this.mesh.visible=!!sg[e],this.g.instanceCount=Math.round((Q_[e]||0)*(this.eng.tier?1:.6))}};var iw=new Float64Array(1),aA=new Int32Array(iw.buffer);function bd(n,e){if(e===Hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Za||e===lo){let t=n.getIndex();if(t===null){let a=[],r=n.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Za)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Xc(n){let e=new Map,t=new Map,i=n.clone();return rg(n,i,function(s,a){e.set(a,s),t.set(s,a)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let a=s,r=e.get(s),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function rg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)rg(n.children[i],e.children[i],t)}var Kc=class extends Nn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new jc(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new jc(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Od(t)})}load(e,t,i,s){let a=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=ds.extractUrlBase(e);r=ds.resolveURL(c,this.path)}else r=ds.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Ha(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a,r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ug){try{r[it.KHR_BINARY_GLTF]=new zd(e)}catch(u){s&&s(u);return}a=JSON.parse(r[it.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xd(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:r[u]=new wd;break;case it.KHR_DRACO_MESH_COMPRESSION:r[u]=new Bd(a,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:r[u]=new Gd;break;case it.KHR_MESH_QUANTIZATION:r[u]=new Hd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}};function nw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Ut(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_d=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fi);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $r(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yr(h),c.distance=u;break;case"spot":c=new jr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},wd=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,i){let s=[];e.color=new ke(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],fi),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,ii))}return Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Ed=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],fi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,ii)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let a=i.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],fi),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ld=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let a=i.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],fi),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,ii)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}},Fd=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;let r=a.extensions[t],o=s.images[r.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}},Ud=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;let r=a.extensions[t],o=s.images[r.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}},jc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Od=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==un.TRIANGLES&&c.mode!==un.TRIANGLE_STRIP&&c.mode!==un.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=i.extensions[this.name].attributes,o=[],l={};for(let c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let v=new Fe,g=new P,p=new si,x=new P(1,1,1),_=new ns(m.geometry,m.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,A),l.SCALE&&x.fromBufferAttribute(l.SCALE,A),_.setMatrixAt(A,v.compose(g,p,x));let M=null;for(let A in l)if(A==="_COLOR_0"){let S=l[A];_.instanceColor=new wi(S.array,S.itemSize,S.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let b=_.geometry;M=new xt,M.name=b.name;for(let T in b.attributes)M.setAttribute(T,b.attributes[T]);for(let T in b.morphAttributes)M.morphAttributes[T]=b.morphAttributes[T];b.index!==null&&M.setIndex(b.index),M.morphTargetsRelative=b.morphTargetsRelative;for(let T of b.groups)M.addGroup(T.start,T.count,T.materialIndex);b.boundingBox!==null&&(M.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(M.boundingSphere=b.boundingSphere.clone()),M.drawRange.start=b.drawRange.start,M.drawRange.count=b.drawRange.count,M.userData=Object.assign({},b.userData),_.geometry=M}let S=l[A];M.setAttribute(A,new wi(S.array,S.itemSize,S.normalized))}Wt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ug="glTF",vo=12,og={JSON:1313821514,BIN:5130562},zd=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-vo,a=new DataView(e,vo),r=0;for(;r<s;){let o=a.getUint32(r,!0);r+=4;let l=a.getUint32(r,!0);if(r+=4,l===og.JSON){let c=new Uint8Array(e,vo+r,o);this.content=i.decode(c)}else if(l===og.BIN){let c=vo+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(let h in r){let u=Wd[h]||h.toLowerCase();o[u]=r[h]}for(let h in e.attributes){let u=Wd[h]||h.toLowerCase();if(r[h]!==void 0){let d=i.accessors[e.attributes[h]],f=ar[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let v=f.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}u(f)},o,c,fi,d)})})}},Gd=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hd=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},Yc=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=i[a+r];return t}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,m=e*c,v=m-c,g=-2*f+3*d,p=f-d,x=1-g,_=p-d+u;for(let M=0;M!==o;M++){let A=r[v+M+o],S=r[v+M+l]*h,b=r[m+M+o],T=r[m+M]*h;a[M]=x*A+_*S+g*b+p*T}return a}},sw=new si,Vd=class extends Yc{interpolate_(e,t,i,s){let a=super.interpolate_(e,t,i,s);return sw.fromArray(a).normalize().toArray(a),a}},un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lg={9728:yt,9729:ht,9984:$a,9985:Xl,9986:to,9987:Ft},cg={33071:sn,33648:As,10497:_i},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},aw={CUBICSPLINE:void 0,LINEAR:Xs,STEP:qs},vd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Js({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),n.DefaultMaterial}function na(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Bn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ow(n,e,t){let i=!1,s=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(n);let r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;r.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(a){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),a&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function lw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cw(n){let e,t=n.extensions&&n.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yd(t.attributes):e=n.indices+":"+yd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+yd(n.targets[i]);return e}function yd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function qd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uw=new Fe,Xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&r<98?(this.textureLoader=new cs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Jr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ha(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){let o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:i,userData:{}};return na(a,o,s),Bn(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){let r=t[s].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){let r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),a=(r,o)=>{let l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(let[c,h]of r.children.entries())a(h,o.children[c])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(a,r){i.load(ds.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let r=xd[s.type],o=ar[s.componentType],l=s.normalized===!0,c=new o(s.count*r);return Promise.resolve(new je(c,r,l))}let a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){let o=r[0],l=xd[s.type],c=ar[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(x);_||(v=new c(o,p*f,s.count*f/h),_=new Fa(v,f/h),t.cache.add(x,_)),g=new Ua(_,l,d%f/h,m)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),g=new je(v,l,m);if(s.sparse!==void 0){let p=xd.SCALAR,x=ar[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new x(r[1],_,s.sparse.count*p),S=new c(r[2],M,s.sparse.count*l);o!==null&&(g=new je(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,T=A.length;b<T;b++){let I=A[b];if(g.setX(I,S[b*l]),l>=2&&g.setY(I,S[b*l+1]),l>=3&&g.setZ(I,S[b*l+2]),l>=4&&g.setW(I,S[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,a=t.textures[e].source,r=t.images[a],o=this.textureLoader;if(r.uri){let l=i.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){let s=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(a.samplers||{})[r.sampler]||{};return h.magFilter=lg[d.magFilter]||ht,h.minFilter=lg[d.minFilter]||Ft,h.wrapS=cg[d.wrapS]||_i,h.wrapT=cg[d.wrapT]||_i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==yt&&h.minFilter!==ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let r=s.images[e],o=self.URL||self.webkitURL,l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=i.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){let p=new Ht(g);p.needsUpdate=!0,f(p)}),t.load(ds.resolveURL(d,a.path),v,void 0,m)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Bn(d,r),d.userData.mimeType=r.mimeType||hw(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let a=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),a.extensions[it.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(r);r=a.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Ba,Fi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new za,Fi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||a||r){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Js}loadMaterial(e){let t=this,i=this.json,s=this.extensions,a=i.materials[e],r,o={},l=a.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){let u=s[it.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fi),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,ii)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Gt);let h=a.alphaMode||vd.OPAQUE;if(h===vd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===vd.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==on&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new Ee(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==on&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==on){let u=a.emissiveFactor;o.emissive=new ke().setRGB(u[0],u[1],u[2],fi)}return a.emissiveTexture!==void 0&&r!==on&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,ii)),Promise.all(c).then(function(){let u=new r(o);return a.name&&(u.name=a.name),Bn(u,a),t.associations.set(u,{materials:e}),a.extensions&&na(s,u,a),u})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function a(o){return i[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return hg(l,o,t)})}let r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=cw(c),u=s[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=hg(new xt,c,t),c.mode===un.TRIANGLE_STRIP?d=d.then(f=>bd(f,lo)):c.mode===un.TRIANGLE_FAN&&(d=d.then(f=>bd(f,Za))),s[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,i=this.json,s=this.extensions,a=i.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){let h=r[l].material===void 0?rw(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let v=h[f],g=r[f],p,x=c[f];if(g.mode===un.TRIANGLES||g.mode===un.TRIANGLE_STRIP||g.mode===un.TRIANGLE_FAN||g.mode===void 0){let _=a.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&M?new Ys(v,x):new Xe(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===un.LINES)p=new Ur(v,x);else if(g.mode===un.LINE_STRIP)p=new $s(v,x);else if(g.mode===un.LINE_LOOP)p=new Or(v,x);else if(g.mode===un.POINTS)p=new zr(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&lw(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),Bn(p,a),g.extensions&&na(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return a.extensions&&na(s,u[0],a),u[0];let d=new mt;a.extensions&&na(s,d,a),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ni(Ic.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Bn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let a=s.pop(),r=s,o=[],l=[];for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u){o.push(u);let d=new Fe;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Fr(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],v=f.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(v))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let _=0,M=d.length;_<M;_++){let A=d[_],S=f[_],b=m[_],T=v[_],I=g[_];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=i._createAnimationTracks(A,S,b,T,I);if(R)for(let F=0;F<R.length;F++)p.push(R[F])}let x=new Kr(a,void 0,p);return Bn(x,s),x})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){let r=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),r=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)r.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,uw)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Oa:c.length>1?h=new mt:c.length===1?h=c[0]:h=new Wt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=r),Bn(h,a),a.extensions&&na(i,h,a),a.matrix!==void 0){let u=new Fe;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,a=new mt;i.name&&(a.name=s.createUniqueName(i.name)),Bn(a,i),i.extensions&&na(t,a,i);let r=i.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?a.add(Xc(d)):a.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Fi||d instanceof Ht)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(a),a})}_createAnimationTracks(e,t,i,s,a){let r=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ls[a.path]===Ls.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ls[a.path]){case Ls.weights:h=rs;break;case Ls.rotation:h=os;break;case Ls.translation:case Ls.scale:h=Rs;break;default:i.itemSize===1?h=rs:h=Rs;break}let u=s.interpolation!==void 0?aw[s.interpolation]:Xs,d=this._getArrayFromAccessor(i);for(let f=0,m=l.length;f<m;f++){let v=new h(l[f]+"."+Ls[a.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),r.push(v)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=qd(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof os?Vd:Yc;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dw(n,e,t){let i=e.attributes,s=new Xi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=qd(ar[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new P,l=new P;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let v=qd(ar[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let r=new Ni;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=r}function hg(n,e,t){let i=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){n.setAttribute(o,l)})}for(let r in i){let o=Wd[r]||r.toLowerCase();o in n.attributes||s.push(a(i[r],o))}if(e.indices!==void 0&&!n.index){let r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(r)}return Qe.workingColorSpace!==fi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Bn(n,e),dw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ow(n,e.targets,t):n})}var rr=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),a,r=WebAssembly.instantiate(s,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),_=0;_<p.length;++_){var M=p.charCodeAt(_);x[_]=M>96?M-97:M>64?M-39:M+4}for(var A=0,_=0;_<p.length;++_)x[A++]=x[_]<60?i[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,A)}function l(p,x,_,M,A,S,b){var T=p.exports.sbrk,I=M+3&-4,R=T(I*A),F=T(S.length),O=new Uint8Array(p.exports.memory.buffer);O.set(S,F);var D=x(R,M,A,F,S.length);if(D==0&&b&&b(R,I,A),_.set(O.subarray(R,R+M*A)),T(R-T(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(_){var M=_.data;x.pending-=M.count,x.requests[M.id][M.action](M.value),delete x.requests[M.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([x],{type:"text/javascript"}),M=URL.createObjectURL(_),A=u.length;A<p;++A)u[A]=f(M);for(var A=p;A<u.length;++A)u[A].object.postMessage({});u.length=p,URL.revokeObjectURL(M)}function v(p,x,_,M,A){for(var S=u[0],b=1;b<u.length;++b)u[b].pending<S.pending&&(S=u[b]);return new Promise(function(T,I){var R=new Uint8Array(_),F=++d;S.pending+=p,S.requests[F]={resolve:T,reject:I},S.object.postMessage({id:F,count:p,size:x,source:R,mode:M,filter:A},[R.buffer])})}function g(p){var x=p.data;self.ready.then(function(_){if(!x.id)return self.close();try{var M=new Uint8Array(x.count*x.size);l(_,_.exports[x.mode],M,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:M},[M.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:r,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,_,M,A){l(a,a.exports.meshopt_decodeVertexBuffer,p,x,_,M,a.exports[c[A]])},decodeIndexBuffer:function(p,x,_,M){l(a,a.exports.meshopt_decodeIndexBuffer,p,x,_,M)},decodeIndexSequence:function(p,x,_,M){l(a,a.exports.meshopt_decodeIndexSequence,p,x,_,M)},decodeGltfBuffer:function(p,x,_,M,A,S){l(a,a.exports[h[A]],p,x,_,M,a.exports[c[S]])},decodeGltfBufferAsync:function(p,x,_,M,A){return u.length>0?v(p,x,_,h[M],c[A]):r.then(function(){var S=new Uint8Array(p*x);return l(a,a.exports[h[M]],S,p,x,_,a.exports[c[A]]),S})}}})();var fg=`
${At}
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
#ifdef SHELL
attribute vec4 color; attribute float aH; uniform float uLen, uWet; varying vec2 vH;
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
  #ifdef SHELL
  vH = vec2(aH, color.a * 1.6); transformed += (normal * aH + (color.rgb * 2. - 1.) * aH * aH * (.60 + .5 * uWet) - vec3(0., .12, 0.) * aH * aH) * vH.y * uLen * (1. - .45 * uWet);
  #endif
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
}`,fw=`
${Et}
varying vec3 vP, vN, vMv, vC; varying vec2 vU; uniform vec3 uColor, uFlash; uniform float uGloss, uRough, uSss, uRim, uEmit, uAlpha, uClip; uniform sampler2D map; uniform vec4 uTone;
#ifdef LM
varying vec2 vU1; uniform sampler2D uLM;
#endif
#ifdef SHELL
varying vec2 vH; uniform sampler2D uHair; uniform float uStrand, uWet;
#endif
#ifdef FACE

varying vec3 vF; uniform vec4 uLip; uniform vec3 uMouth, uLipC;

uniform vec4 uBrowP; uniform vec3 uBrow, uBrowC;
void brow(inout vec3 alb){
  if (vF.z < .06 || abs(vF.y - uBrowP.y) > .08) return; vec2 q = vec2(abs(vF.x) - uBrowP.x, vF.y - uBrowP.y - uBrow.x); float cs = cos(uBrow.y), sn = sin(uBrow.y); q = vec2(cs * q.x + sn * q.y, cs * q.y - sn * q.x);
  float u = clamp(q.x / uBrowP.z, -1., 1.), y = q.y + uBrow.z * u * u, w = uBrowP.w * (1. - .38 * u * u - .14 * u), d = length(vec2(max(abs(q.x) - uBrowP.z, 0.), y)) - w, e = max(fwidth(vF.y), .0008); alb = mix(alb, uBrowC, smoothstep(e, -e, d) * .92);
}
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
  #if !defined(SHELL) && !defined(BEAK)
  mouth(alb);
  #endif
  brow(alb);
  #endif
  #ifdef SHELL
  if (vH.y < .03) discard; float hs = texture2D(uHair, vU * uStrand).r, ht = .10 + .84 * vH.x; a = smoothstep(ht - .10, ht + .12, hs) * smoothstep(.03, .12, vH.y); if (a < .03) discard; alb *= mix(mix(.70, .55, uWet), 1.16, vH.x);
  #endif
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vP);
  #ifdef MATCAPLESS
  vec3 c = alb;
  #else
  vec3 c = lit(Look(alb, uGloss, uRough, uSss, uRim, uEmit), N, V, vP, 1.);
  #endif
  c = mix(c, uFlash, clamp(length(uFlash) * .5, 0., .75)); c = fog(c, -vMv.z, V); gl_FragColor = vec4(c, a);
}`,Mn=null;function pw(){if(Mn)return Mn;let n=256,e=new Uint8Array(n*n),t=(()=>{let r=77;return()=>(r=r*16807%2147483647)/2147483647})(),i=(r,o)=>{let l=new Float32Array(r*r*3);for(let c=0;c<r*r;c++)l[c*3]=.5+(t()-.5)*o,l[c*3+1]=.5+(t()-.5)*o,l[c*3+2]=t();return(c,h)=>{let u=c*r,d=h*r,f=Math.floor(u),m=Math.floor(d),v=9,g=0;for(let p=-1;p<2;p++)for(let x=-1;x<2;x++){let _=((m+p+r)%r*r+(f+x+r)%r)*3,M=f+x+l[_]-u,A=m+p+l[_+1]-d,S=M*M+A*A;S<v&&(v=S,g=l[_+2])}return[Math.sqrt(v),g]}},s=i(46,.9),a=i(11,.8);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let[l,c]=s((o+.5)/n,(r+.5)/n),[h,u]=a((o+.5)/n,(r+.5)/n);e[r*n+o]=255*Math.max(0,Math.min(1,(1.08-l*1.15)*(.52+.48*c)*(1.12-h*.55)*(.86+.2*u)))}return Mn=new ln(e,n,n,Ps,Si),Mn.wrapS=Mn.wrapT=_i,Mn.magFilter=ht,Mn.minFilter=Ft,Mn.generateMipmaps=!0,Mn.anisotropy=4,Mn.needsUpdate=!0,Mn}var Gn={n:8,len:.034,tile:.5},dg=new WeakMap,mw=12;function gw(n){let e=dg.get(n);if(e)return e;e=new fs;for(let v in n.attributes)e.setAttribute(v,n.attributes[v]);e.boundingSphere=n.boundingSphere,e.instanceCount=Gn.n,e.userData.h=0;let t=n.attributes.color,i=n.index,s=[];for(let v=0;v<i.count;v+=3){let g=i.getX(v),p=i.getX(v+1),x=i.getX(v+2);Math.max(t.getW(g),t.getW(p),t.getW(x))>.025&&s.push(g,p,x)}e.setIndex(new je(new Uint16Array(s),1));let a=n.attributes.position,r=n.attributes.uv,o=n.index,l=new P,c=new P,h=new P,u=0,d=0;for(let v=0;v<o.count;v+=21){let[g,p,x]=[o.getX(v),o.getX(v+1),o.getX(v+2)];l.fromBufferAttribute(a,g),c.fromBufferAttribute(a,p),h.fromBufferAttribute(a,x),u+=c.sub(l).cross(h.sub(l)).length(),d+=Math.abs((r.getX(p)-r.getX(g))*(r.getY(x)-r.getY(g))-(r.getX(x)-r.getX(g))*(r.getY(p)-r.getY(g)))}e.userData.k=Math.sqrt(u/d);let f=new Float32Array(mw),m=e.userData.h=Gn.n||8;for(let v=0;v<m;v++)f[v]=(v+1)/m;return e.setAttribute("aH",new wi(f,1)),dg.set(n,e),e}var bw=new P;function pg(n,e){let t=gw(n.geometry),i=ji({map:e.uniforms.map.value,sss:.75,rim:1.25,flash:e.uniforms.uFlash});if(i.defines.SHELL=1,e.defines.FACE){i.defines.FACE=1;for(let r of["uHead","uHs","uLip","uMouth","uLipC","uBrowP","uBrow","uBrowC"])i.uniforms[r]=e.uniforms[r]}Object.assign(i.uniforms,{uLen:{value:Gn.len},uWet:{value:0},uHair:{value:pw()},uStrand:{value:1}}),i.transparent=!0,i.depthWrite=!0;let s=new Ys(t,i);s.bind(n.skeleton,n.bindMatrix),s.position.copy(n.position),s.quaternion.copy(n.quaternion),s.scale.copy(n.scale),s.frustumCulled=!1,s.renderOrder=2,s.name="fur",n.parent.add(s);let a=n.skeleton.boneInverses[0].getMaxScaleOnAxis()||1;return i.uniforms.uLen.value=Gn.len/a,i.uniforms.uStrand.value=t.userData.k*a/Gn.tile,s.onBeforeRender=(r,o,l)=>{let c=s.getWorldPosition(bw).distanceTo(l.position)*l.fov/60,h=Math.max(3,Math.round(Gn.n*Math.min(1,7/c))),u=t.attributes.aH;if(t.instanceCount=h,t.userData.h!==h){t.userData.h=h;for(let d=0;d<h;d++)u.array[d]=(d+1)/h;u.needsUpdate=!0}},s}var yo=n=>{let e=new ke(n);return new P(e.r,e.g,e.b)};function ji(n={}){let e={...St(...Pt),uColor:{value:n.color?yo(n.color):new P(1,1,1)},uFlash:n.flash||{value:new P},uGloss:{value:n.gloss??0},uRough:{value:n.rough??.5},uSss:{value:n.sss??.4},uRim:{value:n.rim??.6},uEmit:{value:n.emit??0},uAlpha:{value:n.alpha??1},uPuff:{value:n.puff??0},uClip:{value:0},map:{value:n.map||null},uTone:{value:new Ye(0,0,0,0)},...n.face?{uHead:{value:new Fe},uHs:{value:new Ee(n.face.hs,n.face.lift||0)},uLip:{value:new Ye(...n.face.lip)},uMouth:{value:new P},uLipC:{value:yo(n.face.color)},uBrowP:{value:new Ye(...n.face.brow)},uBrow:{value:new P(0,0,.01)},uBrowC:{value:yo(n.face.browc)}}:{}},t=new tt({vertexShader:fg,fragmentShader:fw,uniforms:e,vertexColors:!!n.vc,transparent:(n.alpha??1)<1,side:n.side||Oi,defines:{TOY:1,...n.map?{MAP:1}:{},...n.vc?{VC:1}:{},...n.front?{FRONT:1}:{},...n.face?{FACE:1}:{},...n.face?.beak?{BEAK:1}:{}},depthWrite:(n.alpha??1)>=1});return t.toneMapped=!1,t}function mg(n,e,t,i){return new tt({vertexShader:fg,vertexColors:!0,defines:{VC:1},uniforms:{...St(...Pt),uIris:{value:yo(n)},uLook:e,uLid:t,uFur:{value:yo(i)},uPuff:{value:0}},fragmentShader:`
${Et}
varying vec3 vP, vN, vMv, vC; varying vec2 vU; uniform vec3 uIris, uLook, uLid, uFur;
float dsk(float d, float e){ float w = max(fwidth(d), .012); return smoothstep(e + w, e - w, d); }
void main(){
  vec2 q = vU * 2. - 1.; float g = vC.r > .5 ? 1. : -1.; vec2 p = vec2(q.x * g + .08, q.y + .02) - vec2(uLook.x * g, uLook.y); float d = length(p / vec2(.80, .85) / uLook.z);
  vec3 c = vec3(.96, .97, 1.); c = mix(c, uIris, dsk(d, 1.)); c = mix(c, uIris * .35, dsk(d, 1.) * smoothstep(.86, 1., d)); float gl = smoothstep(.25, -.75, p.y) * smoothstep(1., .82, d) * smoothstep(.66, .8, d); c = mix(c, min(uIris * 2.8 + .04, vec3(1.)), gl * .9); c = mix(c, vec3(.012, .007, .007), dsk(d, .70)); c *= 1. - .42 * smoothstep(.40, 1., q.y);
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .8, .10, .2, .1, 0.), N, V, vP, 1.);
  float h1 = dsk(length((q - vec2(-.28, .36)) / vec2(.27, .25)), 1.), h2 = dsk(length((q - vec2(.30, -.36)) / vec2(.13, .12)), 1.); o = mix(o, vec3(1.55), max(h1, h2 * .8));

  float t = -uLid.z * g, cs = cos(t), sn = sin(t); vec2 r = vec2(cs * q.x + sn * q.y, cs * q.y - sn * q.x); float yu = -sin(uLid.x) * sqrt(max(0., 1. - r.x * r.x)), yl = -sin(uLid.y) * sqrt(max(0., 1. - q.x * q.x)), e = max(fwidth(q.y), .008), du = r.y - yu, dl = yl - q.y;
  o *= 1. - .45 * smoothstep(.34, 0., -du); float k = max(smoothstep(-e, e, du), smoothstep(-e, e, dl)); if (k > 0.) { vec3 f = uFur * mix(.62, 1., smoothstep(0., .16, max(du, dl))); f = lit(Look(f, 0., .5, .75, .5, 0.), N, V, vP, 1.); o = mix(o, f, k); } o = mix(o, uFur * uFur * .10, smoothstep(.055 + e, .055 - e, abs(du)) * smoothstep(-e, e, min(1., r.y - yl + .06))); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.);
}`})}var se=Math.sin,Sn=Math.cos,pi=Math.PI,xw=pi*2,Yi=Math.max,vw=Math.min,Kd=(n,e,t)=>n+(e-n)*t,$c=n=>Yi(0,vw(1,n)),yw=(n,e,t)=>[Kd(n[0],e[0],t),Kd(n[1],e[1],t),Kd(n[2],e[2],t)],gg=(n,e,t=.3,i=3)=>{for(let[s,a]of[["L",0],["R",pi]]){let r=se(e*i+a);n.leg(s,r*t,.22+Yi(0,se(e*i+a-1.1))*.55,1+r*.25)}},ms={free(n,e,t){let i=se(e)*.42;n.set("chest",0,i,se(e)*.05),n.set("hips",.04,-i*.25,0),n.set("neck",-.55,0,0),n.set("head",-.62+se(e*2)*.03,-i*.85,0);for(let[s,a]of[["L",0],["R",pi]]){let r=e+a,o=se(r),l=Yi(0,-o),c=Yi(0,o),h=[.2+.42*l+.1*c,Sn(r)*1+.06,o],u=yw([h[0],Sn(r+.5*c),se(r+.5*c)],[.42,.8,.42],.78*l);n.arm(s,h,u,1.05+.16*Yi(0,Sn(r)))}gg(n,e),n.tail(se(e*2)*.85,.55)},paddle(n,e,t){n.set("chest",-.28,se(e)*.16,0),n.set("hips",.18,0,0),n.set("neck",-.45,0,0),n.set("head",-.5+se(e*2)*.06,0,se(e)*.08);for(let[i,s]of[["L",0],["R",pi]]){let a=e+s;n.arm(i,[.3,.55+.35*Sn(a),.72+.35*se(a)],[.1,.6+.55*Sn(a),.72+.5*se(a)])}for(let[i,s]of[["L",0],["R",pi]]){let a=se(e+s);n.leg(i,-.55+a*.55,.85+se(e+s-1)*.5,.3)}n.tail(se(e*2)*.6,.9)},back(n,e,t){let i=se(e)*.3;n.set("chest",0,i,0),n.set("hips",-.06,-i*.2,0),n.set("neck",.1,0,0),n.set("head",.12,-i,0);for(let[s,a]of[["L",0],["R",pi]]){let r=-(e+a),o=se(r),l=Yi(0,o);n.arm(s,[.22+.3*Yi(0,-o),Sn(r),o],[.16,Sn(r),o*1.05],1.08)}gg(n,e,-.26),n.tail(se(e)*.2,.1)},breast(n,e,t){let i=e/xw%1,s=$c(i/.32),a=$c((i-.32)/.18),r=i>.5?1:0,o=se($c(i/.5)*pi);n.set("chest",-.42*o,0,0),n.set("hips",.1*o,0,0),n.set("neck",-.5+.1*r,0,0),n.set("head",-.55+.25*r,0,0);let l=se(s*pi*.5)*(1-a);for(let c of"LR"){n.arm(c,[.12+.95*l,1-.75*l,.12+.35*l+.3*se(a*pi)],[.05+.35*l-.35*se(a*pi),1-.35*l,.1+.75*l],1.06+.14*r);let h=i>.3&&i<.68?se((i-.3)/.38*pi):0,u=$c((i-.5)/.18);n.legx(c,-.95*h*(1-u*.5),.75*h,1.75*h*(1-u),.9-.9*h)}n.tail(se(e)*.2,.5+.4*o)},fly(n,e,t){let i=se(e),s=se(e),a=Yi(0,-s),r=Yi(0,s);n.set("chest",-.38*a+.22*r,0,0),n.set("hips",.3*se(e-.8),0,0),n.set("neck",-.4-.25*a,0,0),n.set("head",-.45-.3*a+.35*Yi(0,Sn(e)),0,0);for(let o of"LR"){let l=[.3+1.05*a+.15*r,Sn(e),s*(1-.45*a)];n.arm(o,l,[l[0]*(a>0?1:.35),Sn(e+.35*r),se(e+.35*r)*(1-.45*a)],1.1),n.leg(o,.34*se(e*2+.6),.28+.38*Yi(0,se(e*2-.4)),1.1)}n.tail(0,.4+.4*se(e))},dive(n,e,t){let i=se(e*1.5);n.set("chest",.1*i,0,0),n.set("hips",.22*se(e*1.5-.9),0,0),n.set("neck",-.5,0,0),n.set("head",-.45,0,0);for(let s of"LR")n.arm(s,[.1,1,-.08],[-.1,1,-.06],1.14),n.leg(s,.38*se(e*1.5-1.6),.2+.35*Yi(0,se(e*1.5-2.5)),1.15);n.tail(se(e)*.15,.15)},leap(n,e,t){n.set("chest",-.18,0,0),n.set("hips",.1,0,0),n.set("neck",-.55,0,0),n.set("head",-.55,0,0);for(let i of"LR")n.arm(i,[.45,.95,-.15],[.3,1,-.2],1.05),n.leg(i,.3+(i==="L"?.12:-.12),.55,1.1);n.tail(se(e*3)*.4,.6)},gulp(n,e,t){n.set("chest",-.75,se(e*2)*.14,0),n.set("hips",.35,0,0),n.set("neck",-.35,0,0),n.set("head",-.3+se(e*3)*.12,se(e*1.5)*.35,0);for(let[i,s]of[["L",0],["R",pi]])n.arm(i,[.75,.55+.55*se(e*2.4+s),.35],[.55,.95+.4*se(e*2.4+s),.25]);for(let[i,s]of[["L",0],["R",pi]])n.leg(i,-.25+se(e*2+s)*.4,.7,.4);n.tail(se(e*4)*.4,.2)},sink(n,e,t){n.set("chest",.18,0,se(e)*.08),n.set("hips",.1,0,0),n.set("neck",.15,0,0),n.set("head",.1,se(e*.7)*.25,.12*se(e));for(let[i,s]of[["L",0],["R",1]])n.arm(i,[.8,.75+.12*se(e+s),.1],[.55,.95,.15]),n.leg(i,-.5+.1*se(e+s),.5,.5);n.tail(0,.8)},idle(n,e,t){let i=se(e*.5);n.set("hips",0,0,0),n.set("chest",.02+i*.02,0,0),n.set("neck",0,0,0),n.set("head",-.02-i*.02,se(e*.21)*.1,se(e*.17)*.05);for(let s of"LR")n.arm(s,[.42+i*.02,-1,.08],[.26,-1,.28]),n.leg(s,0,.02,0);n.tail(se(e*1.6)*.45,.7)},talk(n,e,t){ms.idle(n,e,t),n.set("head",.03*se(e*1.7),.16*se(e*.6),.07*se(e*.9)),n.arm("L",[.62,-.62,.45],[.35,.35+.28*se(e*1.2),.85]),n.arm("R",[.45,-.95,.15],[.25,-.55+.2*se(e*.8),.65])},wave(n,e,t){ms.idle(n,e,t),n.set("head",0,.12,.12),n.set("chest",0,0,-.05),n.arm("L",[.85,.55,.2],[.35+.45*se(e*2.4),1,.15])},cheer(n,e,t){let i=Math.abs(se(e*1.25));n.set("hips",.06*(1-i),0,0),n.set("chest",-.08,se(e*.6)*.1,0),n.set("head",-.14,0,se(e*1.25)*.1);for(let s of"LR")n.arm(s,[.97,.26+.12*i,.3],[.58+.16*se(e*2.5),1,.34]),n.leg(s,-.55*(1-i)*.7,1.1*(1-i)*.7,-.4*(1-i)*.6);n.tail(se(e*3)*.7,.9),n.lift=i*.26},proud(n,e,t){let i=se(e*.5);n.set("hips",0,0,0),n.set("chest",-.12+i*.02,0,0),n.set("neck",0,0,0),n.set("head",-.12,-.18,.05);for(let s of"LR")n.arm(s,[.95,-.42,-.12],[-.3,-.55,.75]),n.leg(s,0,0,0);n.tail(se(e)*.3,.9)},point(n,e,t){ms.idle(n,e,t),n.set("chest",0,.18,0),n.set("head",0,-.05,.05),n.arm("L",[.55,.18+.04*se(e*2),.95],[.35,.22,1])},think(n,e,t){ms.idle(n,e,t),n.set("head",-.1,.14,.16),n.arm("L",[.45,-.6,.6],[-.25,.8,.45]),n.arm("R",[.35,-.75,.55],[-.75,-.05,.55])},sad(n,e,t){n.set("hips",.05,0,0),n.set("chest",.22,0,0),n.set("neck",.12,0,0),n.set("head",.26,se(e*.4)*.12,0);for(let i of"LR")n.arm(i,[.22,-1,.16],[.12,-1,.22]),n.leg(i,0,.06,0);n.tail(0,-.5)},crouch(n,e,t){n.set("hips",.75,0,0),n.set("chest",.45,0,0),n.set("neck",-.55,0,0),n.set("head",-.55,0,0);for(let i of"LR")n.arm(i,[.16,-.35,.95],[.1,-.55,.85]),n.leg(i,-1.35,1.25,-.35);n.tail(se(e*2)*.3,1)},sit(n,e,t){let i=se(e*.5);n.set("hips",-.05,0,0),n.set("chest",.06+i*.02,0,0),n.set("head",-.05,se(e*.23)*.2,.05);for(let s of"LR")n.arm(s,[.42,-.9,.25],[.2,-.8,.5]),n.leg(s,-1.5,1.35+.18*se(e+(s==="L"?0:pi)),.1);n.tail(se(e)*.3,.4)},float(n,e,t){n.set("hips",.05,0,0),n.set("chest",-.05+.03*se(e*.5),0,0),n.set("head",-.06,se(e*.3)*.2,0);for(let[i,s]of[["L",0],["R",pi]])n.arm(i,[.9,-.12+.12*se(e+s),.3],[.75,.05+.15*se(e+s-.6),.35]),n.leg(i,-.25+.35*se(e+s),.4+.25*se(e+s-1),.5);n.tail(se(e)*.3,.4)},whistle(n,e,t){ms.idle(n,e,t),n.set("chest",-.08,0,0),n.set("head",-.08,0,0),n.arm("L",[.4,-.35,.85],[-.45,.55,.62]),n.arm("R",[.95,.25,.15],[.55,.95,.1])},card(n,e,t){ms.idle(n,e,t),n.set("chest",-.05,-.1,0),n.arm("L",[.42,.92,.3],[.1,1,.22]),n.arm("R",[.95,-.42,-.12],[-.3,-.55,.75])},walk(n,e,t){let i=se(e);n.set("hips",.04,i*.1,0),n.set("chest",.03,-i*.16,0),n.set("neck",0,0,0),n.set("head",-.02,i*.06,se(e*2)*.04);for(let[s,a]of[["L",0],["R",pi]]){let r=se(e+a);n.arm(s,[.34,-1,-r*.62],[.2,-.85,-r*.62+.35]),n.leg(s,-r*.62,.25+Yi(0,se(e+a+1.9))*.75,-.1)}n.tail(se(e)*.4,.8),n.lift=Math.abs(Sn(e))*.045},slip(n,e,t){n.set("hips",-.55,0,0),n.set("chest",-.25,0,se(e*3)*.1),n.set("neck",.1,0,0),n.set("head",.12,0,se(e*3)*.12);for(let[i,s]of[["L",0],["R",pi]])n.arm(i,[.95,.55+.5*se(e*3.2+s),.15],[.75,.9,.1]),n.leg(i,-1.1+se(e*2.6+s)*.45,.35,.2);n.tail(se(e*4)*.4,.2),n.lift=.12},laugh(n,e,t){let i=Math.abs(se(e*2.2));n.set("hips",.1,0,0),n.set("chest",.1+i*.12,0,0),n.set("neck",-.1,0,0),n.set("head",-.2+i*.16,0,.08*se(e));for(let s of"LR")n.arm(s,[.55,-.55,.55],[-.75,-.05,.62]),n.leg(s,0,.06,0);n.tail(se(e*3)*.6,.9),n.lift=i*.03},shock(n,e,t){n.set("hips",0,0,0),n.set("chest",-.16,0,se(e*6)*.02),n.set("neck",0,0,0),n.set("head",-.12,0,se(e*7)*.03);for(let i of"LR")n.arm(i,[.75,-.05,.35],[-.05,1,.25]),n.leg(i,0,0,0);n.tail(0,1.2)},push(n,e,t){ms.idle(n,e,t),n.set("chest",.22,0,0),n.set("head",-.22,0,0);for(let i of"LR")n.arm(i,[.22,.05,1],[.05,.02,1],1.1);n.leg("L",-.45,.2,.1),n.leg("R",.35,.15,0)},shiver(n,e,t){let i=se(e*9)*.03;n.set("hips",0,0,0),n.set("chest",.1,i,0),n.set("neck",.06,0,0),n.set("head",.06,-i*2,0);for(let s of"LR")n.arm(s,[.28,-.75,.55],[-.92,.12,.35]),n.leg(s,0,.1,0);n.tail(0,-.3)}};var bg=[500,1500,3e3];async function sa(n){for(let e=0;;e++)try{return await n()}catch(t){if(e>=bg.length)throw t;await new Promise(i=>setTimeout(i,bg[e]))}}var aa=n=>sa(async()=>{let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);return e.arrayBuffer()}),gs=n=>sa(()=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error(n)),i.src=n})),ra=(n,e,t)=>n[e]||(n[e]=t().catch(i=>{throw delete n[e],i}));var _g=new Kc;_g.setMeshoptDecoder(rr);var Tn=(n,e,t)=>new P(n,e,t),_w=new cs,ww={},jd=new si,Mw=new si,xg=Tn(1,0,0),vg=Tn(),Jc=Tn(),yg={L:Tn(1,0,0),R:Tn(-1,0,0)},Sw=new qi,oa=n=>sa(()=>_w.loadAsync(n)).then(e=>(e.flipY=!1,e.colorSpace=qt,e.anisotropy=4,e)),_o={pip:{size:1,iris:"#6d3917",cap:["#0fb5b0","#fff"]},bean:{size:.74,iris:"#5b3a1e",cap:["#ff6fa8","#fff"]},dad:{size:1.42,iris:"#6d3917",cap:["#ffd23e","#2f7de1"]},miso:{size:1,iris:"#2f8f5b",cap:["#ffd23e","#7a4ff0"]},max:{size:1,iris:"#c98a12",cap:["#232838","#9cf03a"]},ollie:{size:1.22,iris:"#3a2415",cap:["#e8402f","#fff"]},flap:{size:1,iris:"#2a1c14"}},Tw={pip:{hs:1.14,lid:"#e08a2c",brow:[.12,1.133,.036,.01],browc:"#7a3d14"},bean:{hs:1.34,lift:.034,lid:"#f8d6a0",brow:[.12,1.12,.032,.0085],browc:"#b0702c"},dad:{hs:.98,lid:"#d9822b",brow:[.114,1.13,.042,.0135],browc:"#5a2c0e"},miso:{hs:1.14,lid:"#fff4e6",brow:[.12,1.128,.03,.007],browc:"#6b4a3c",lip:[.935,.046,.022,.0045],color:"#6b3a30"},max:{hs:1.12,lid:"#2b3140",brow:[.12,1.136,.042,.0125],browc:"#9aa7c4",lip:[.93,.056,.03,.005],color:"#2b2530"},ollie:{hs:1,lid:"#9a6236",brow:[.108,1.13,.036,.011],browc:"#4a2810",lip:[.94,.074,.034,.0055]},flap:{hs:1.06,lid:"#ffffff",brow:[.104,1.14,.04,.0125],browc:"#ffcf3a",beak:1}};function wg(n,e="assets/cast/"){return ra(ww,n,()=>Promise.all([sa(()=>_g.loadAsync(e+n+".glb")),oa(e+n+".webp"),n==="flap"?null:oa(e+n+"_cap.webp")]).then(([t,i,s])=>({g:t,m:i,c:s})))}var Zc={normal:[-1.02,1.3,0,1,0,0,.04],happy:[-1.12,.78,0,1.06,0,.01,.02],wow:[-1.25,1.35,0,.84,0,.018,0],angry:[-.4,1.05,-.52,.95,.92,-.018,.52],sad:[-.46,1.25,.5,1.06,1,-.002,-.46],sleepy:[-.18,1.1,0,1,.45,-.008,-.12],smug:[-.38,.72,-.12,.96,0,-.004,.26],shut:[.42,.34,0,1,0,-.004,0],squeeze:[.18,.02,.1,1,.8,-.014,-.28]},Yd={red:"#f0322b",blue:"#2a6bf2",yellow:"#ffc400",green:"#3fb52f",pink:"#ff6fae",purple:"#8a4df0",white:"#f4f6fa",black:"#23262e",orange:"#ff8416"},Aw={pip:.47,bean:1,dad:1,miso:1,max:.037,ollie:.8},Qc=class{constructor(e,t,i={}){this.name=e;let s=_o[e];this.tk=e==="ollie"||e==="flap"?0:1,this.size=s.size,this.root=new mt,this.tilt=new mt,this.root.add(this.tilt);let a=this.model=Xc(t.g.scene);this.tilt.add(a),a.scale.setScalar(this.size),this.B={},this.M={},this.look={value:Tn(0,0,1)},this.lid={value:Tn(-1.02,1.3,0)};let r=Tw[e],o={hs:r.hs,lift:r.lift,lip:r.lip||[.932,.066,.03,.0055],color:r.color||"#4a2018",brow:r.brow,browc:r.browc,beak:r.beak};this.flash={value:Tn()};let l=null,c=this.flash,h={fur:ji({map:t.m,sss:.75,rim:.85,flash:c,face:o}),eye:mg(s.iris,this.look,this.lid,r.lid),gloss:ji({vc:1,gloss:.9,rough:.16,rim:.3,flash:c}),cap:ji({map:t.c,gloss:.55,rough:.3,rim:.5,flash:c}),rubber:ji({vc:1,gloss:.7,rough:.22,rim:.5,flash:c}),lens:ji({vc:1,gloss:1.6,rough:.03,alpha:.42,rim:.2}),lensUp:ji({vc:1,gloss:1.8,rough:.05,rim:.5,emit:.1})};this.mats=h,a.traverse(u=>{if(u.isBone)this.B[u.name]=u,u.userData.p=u.position.clone();else if(u.isMesh){let d=u;for(;!d.name||!/^(body|eyes|lids|mouth|smile|gloss|cap|gog(On|Up)L?)$/.test(d.name);)d=d.parent;let f=d.name;this.M[f]=u,u.frustumCulled=!1;let m={body:"fur",eyes:"eye",gloss:"gloss",cap:"cap",gogOn:"rubber",gogUp:"rubber",gogOnL:"lens",gogUpL:"lensUp"}[f];if(!m){u.visible=!1;return}u.material=h[m],f==="body"&&o&&(h.fur.uniforms.uHead.value.copy(u.skeleton.boneInverses[u.skeleton.bones.findIndex(v=>v.name==="head")]),this.lips=h.fur.uniforms.uMouth.value,this.brows=h.fur.uniforms.uBrow.value),f==="body"&&u.geometry.attributes.color&&(l=u),m!=="lens"&&m!=="eye"&&u.layers.enable(1),m==="lens"&&(u.renderOrder=3)}}),l&&(this.coat=pg(l,h.fur)),this.pose="idle",this.t=Math.random()*6,this.rate=5,this.mix=1,this.snap={},this.names=["hips","chest","neck","head","armL","foreL","handL","armR","foreR","handR","legL","shinL","footL","legR","shinR","footR","tail","tail2","tail3"].filter(u=>this.B[u]),this.face="normal",this.fx=[...Zc.normal],this.blink=2,this.mouth=0,this.mouthTo=0,this.talk=0,this.lift=0,this.swim=0,this.swimTo=0,this.ear=0,this.earV=0,this.ez=0,this.wantGog("up"),this.lk=Tn(0,0,0),this.lookTo=Tn(0,0,0),this.lookT=0,this.up=Tn(0,1,0),this.stretch=1,this.squash=0,this.py=0,this.flip=0,this.roll=0,this.pitch=0}wantGog(e){for(let[t,i]of[["gogOn","on"],["gogUp","up"]])this.M[t]&&(this.M[t].visible=this.M[t+"L"].visible=e===i)}cap(e){let t=this.mats.cap.uniforms.uTone.value;if(!e)return t.w=0,this;let i=new ke(Yd[e]||e);return t.set(i.r,i.g,i.b,Aw[this.name]||1),this}set(e,t,i,s){let a=this.B[e];a&&a.quaternion.setFromEuler(Sw.set(t,i,s))}arm(e,t,i,s=1){let a=e==="L"?1:-1,r=this.B["arm"+e],o=this.B["fore"+e],l=this.B["hand"+e];vg.set(t[0]*a,t[1],t[2]).normalize(),r.quaternion.setFromUnitVectors(yg[e],vg),Jc.set(i[0]*a,i[1],i[2]).normalize();let c=Math.max(0,Math.min(1,(Jc.y-.05)/.6))*-1.57;Jc.applyQuaternion(jd.copy(r.quaternion).invert()),o.quaternion.setFromUnitVectors(yg[e],Jc).multiply(Mw.setFromAxisAngle(xg,c*.35)),o.position.copy(o.userData.p).multiplyScalar(s),l.position.copy(l.userData.p).multiplyScalar(s),l.quaternion.setFromAxisAngle(xg,c*.65)}leg(e,t,i,s){this.set("leg"+e,t,0,0),this.set("shin"+e,i,0,0),this.set("foot"+e,s,0,0)}legx(e,t,i,s,a){this.set("leg"+e,t,0,i*(e==="L"?1:-1)),this.set("shin"+e,s,0,0),this.set("foot"+e,a,0,0)}tail(e,t){let i=this.swim*this.tk;this.set("tail",-t*.5+.2-i*1.42,e*.5,e*.55),this.set("tail2",-t*.3,e*.5,e*.45),this.set("tail3",-t*.2,e*.5,e*.45)}play(e,t,i=.22){if(e===this.pose)return t&&(this.rate=t),this;for(let s of this.names)(this.snap[s]||(this.snap[s]=new si)).copy(this.B[s].quaternion);return this.lift0=this.lift,this.mix=0,this.mixT=i,this.pose=e,t&&(this.rate=t),this}mood(e){return this.face=Zc[e]?e:"normal",this}say(e){return this.talk=e,this}update(e){if(this.t+=e*this.rate,this.lift=0,ms[this.pose](this,this.t,this),this.mix<1){this.mix=Math.min(1,this.mix+e/this.mixT);let x=this.mix*this.mix*(3-2*this.mix);for(let _ of this.names){let M=this.B[_];this.snap[_]&&(jd.copy(M.quaternion),M.quaternion.copy(this.snap[_]).slerp(jd,x))}this.lift=(this.lift0||0)*(1-x)+this.lift*x}this.swim+=(this.swimTo-this.swim)*Math.min(1,e*7);let t=this.swim,i=.5*this.size;this.tilt.position.y=i*(1-t)+this.lift,this.tilt.rotation.set(-Math.PI/2*t+this.pitch,Math.PI*(1-this.flip),this.roll,"XYZ"),this.flip&&this.tilt.rotation.set(-Math.PI/2*t+this.pitch,0,this.roll,"XYZ"),this.model.position.y=-.5*this.size,this.squash+=(0-this.squash)*Math.min(1,e*8);let s=this.squash;this.model.scale.set(this.size*(1+s*.5),this.size*(1-s),this.size*(1+s*.5));let a=this.root.position.y+this.lift+(this.B.head.rotation.x||0)*.3,r=(a-this.py)/Math.max(e,.008);this.py=a,this.earV+=(-r*1.6-this.ear*90-this.earV*9)*Math.min(e,.033),this.ear+=this.earV*Math.min(e,.033),this.ear=Math.max(-.9,Math.min(.9,this.ear));let o=this.ear,l=this.swim*(.22+.16*Math.sin(this.t*2));this.B.earL&&(this.set("earL",-l*.5,0,o*.8+l),this.set("earR",-l*.5,0,-o*.8-l),this.set("earL2",-l*.4,0,o*1+l*.8),this.set("earR2",-l*.4,0,-o*1-l*.8)),this.blink-=e,this.blink<0&&(this.blink=1.6+Math.random()*3.2);let c=Zc[this.face],h=this.blink<.13?1:0;for(let x=0;x<7;x++)this.fx[x]+=((h&&x<2?Zc.shut[x]:c[x])-this.fx[x])*Math.min(1,e*(h?45:16));let[u,d,f,m,v,g,p]=this.fx;return this.brows?.set(g,p,.01),this.lid.value.set(u,d,f),this.lookT-=e,this.lookT<0&&(this.lookT=.7+Math.random()*2,this.lk.set((Math.random()-.5)*.22,(Math.random()-.5)*.14,0)),this.look.value.x+=(this.lk.x+this.lookTo.x-this.look.value.x)*Math.min(1,e*14),this.look.value.y+=(this.lk.y+this.lookTo.y-this.look.value.y)*Math.min(1,e*14),this.look.value.z=m,this.talk>0?(this.talk-=e,this.mouthTo=this.talk>.05?.25+.65*Math.abs(Math.sin(this.t*1.7)*Math.sin(this.t*2.9+1)):0):this.mouthTo={happy:.9,wow:.8,squeeze:.1}[this.face]??0,this.oh=(this.oh||0)+((this.face==="wow"?1:0)-(this.oh||0))*Math.min(1,e*18),this.mouth+=(this.mouthTo-this.mouth)*Math.min(1,e*20),this.lips?.set(this.mouth,v,this.oh),this.flash.value.multiplyScalar(Math.exp(-e*7)),this.coat&&(this.coat.visible=Gn.n>0,this.coat.material.uniforms.uWet.value=this.swim),this}};var Jd={value:null},mi=1.5,eh=2.65,$d=2;function Ew(n={}){return new tt({side:Gt,uniforms:{...St(...Pt),uA:{value:new P(...n.a||[.5,.86,.88])},uB:{value:new P(...n.b||[.3,.74,.8])},uLine:{value:new P(...n.line||[.04,.22,.52])},uLane:{value:mi},uHalfW:{value:n.half||eh},uTile:{value:0},uFloor:Jd},vertexShader:`${At} varying vec3 vP, vN, vMv; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vec4 mv = viewMatrix * w; vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,fragmentShader:`${Et} varying vec3 vP, vN, vMv; uniform vec3 uA, uB, uLine, uGlow; uniform float uLane, uHalfW, uTile;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

      uniform sampler2D uFloor; vec4 motif(float k, vec2 p, vec2 gx, vec2 gy){ vec2 s = vec2(.25, .5), u = clamp(p * .497 + .5, .004, .996); vec3 c = textureGrad(uFloor, vec2(mod(k, 4.) + u.x, floor(k / 4.) + 1. - u.y) * s, gx * .497 * s, gy * .497 * s).rgb; return vec4(pow(c, vec3(2.2)) * mix(vec3(7.2, 1.45, 1.12), vec3(1.35, 1., 1.), uUnder), 1.); }
      void main(){ vec3 n = normalize(vN), a = abs(n); bool fl = a.y > .5; vec2 q = fl ? vP.xz : a.x > .5 ? vP.zy : vP.xy; float sz = .26; float bump = 0.; vec3 c; float g, far; vec2 t = q / sz, fw = fwidth(t); far = clamp(max(fw.x, fw.y) * 1.6, 0., 1.);
        if (uTile > .5 && uTile < 1.5 && fl) {
          vec2 s = q * 2.6, i = floor(s), f = fract(s); float d1 = 9., d2 = 9.; vec2 id = i; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(float(x), float(y)), e = o + .5 + .36 * (vec2(h2(i + o), h2(i + o + 7.3)) * 2. - 1.) - f; float d = dot(e, e); if (d < d1) { d2 = d1; d1 = d; id = i + o; } else if (d < d2) d2 = d; }
          float r = h2(id); g = mix(smoothstep(.02, .16, d2 - d1), .85, far); c = mix(uA, uB, r) * (.82 + .30 * h2(id + 3.1)) * mix(1.12 - d1 * .5, 1., far); if (r > .86) c = mix(c, vec3(.92, .86, .70), .6);
        } else {
          vec2 id = floor(t), f = fract(t); vec2 e = smoothstep(vec2(.0), vec2(.055) + fw, f) * smoothstep(vec2(.0), vec2(.055) + fw, 1. - f); g = mix(e.x * e.y, .86, far); float r = h2(id); c = mix(uA, uB, mix(r * r, .3, far)); c = mix(c, uA * 1.18, step(.93, r) * (1. - far)); c *= mix(1. + .07 * (f.y - .5), 1., far);
          if (!fl) { float band = smoothstep(-.42, -.40, vP.y); vec2 s = vec2(q.x / .26, (q.y + .42) / .26); float row = floor(s.y); vec2 k = vec2(fract(s.x + row * .5) - .5, fract(s.y)); float sc = step(length(k - vec2(0., .02)), .48), in1 = step(length(k - vec2(0., .02)), .30); vec3 bc = mix(vec3(.04, .36, .62), mix(vec3(.95, .98, 1.), vec3(.10, .66, .80), in1), sc); c = mix(c, mix(bc, vec3(.40, .72, .84), far), band); g = mix(g, 1., band); }
        }
        if (fl) { float x = abs(mod(vP.x + uLane * .5, uLane) - uLane * .5); float ln = smoothstep(.17, .15, x) * step(abs(vP.x), uLane * 1.4); float zz = vP.z / 16., cell = floor(zz), mz = (fract(zz) - .5) * 16.; vec2 m = vec2(vP.x, -mz) / 1.62; float in1 = smoothstep(1.02, 1., length(m));
          if (uTile > 2.5) { ln = max(ln, smoothstep(.17, .15, abs(mz)) * step(x, .44)); }
          c = mix(c, uLine * (.85 + .3 * h2(floor(t))), ln * .92 * (1. - in1)); if (in1 > .0) { vec4 k = motif(mod(cell, 8.), m, dFdx(vP.xz) * vec2(1., -1.) / 1.62, dFdy(vP.xz) * vec2(1., -1.) / 1.62); c = mix(c, k.rgb, in1); g = mix(g, 1., in1); } }
        c = mix(c * vec3(.62, .84, .88), c, g); vec3 V = normalize(cameraPosition - vP); vec3 o = lit(Look(c, .25, .2, 0., 0., 0.), n, V, vP, 1.); o += c * uGlow * (1.5 + 1.8 * caustic(vP)) * smoothstep(.1, -.2, vP.y); gl_FragColor = vec4(fog(o, -vMv.z, V), 1.); }`})}function Mg(n=200,e=eh){let t=new mt,i=t.userData.mat=Ew({half:e}),s=100,a=new Xe(new Mi(e*2,n,1,s).rotateX(-Math.PI/2),i);a.position.set(0,-$d,-n/2+20),t.add(a);for(let r of[1,-1]){let o=new Xe(new Mi(n,$d+.22,s,1).rotateY(-r*Math.PI/2),i);o.position.set(e*r,-$d/2+.11,-n/2+20),t.add(o)}return t.traverse(r=>r.frustumCulled=!1),t}function Sg(){let n=new xt;n.setAttribute("position",new je(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e={...St(...Pt,"uSea"),uInv:{value:new Fe},uCl:{value:null},uClOn:{value:0},uTurn:{value:0}},t=new tt({uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, .99999, 1.); }",fragmentShader:`${Et} varying vec2 q; uniform mat4 uInv; uniform sampler2D uCl; uniform float uClOn, uTurn; uniform vec3 uSea; void main(){ vec4 a = uInv * vec4(q, 1., 1.), b = uInv * vec4(q, -1., 1.); vec3 d = normalize(a.xyz / a.w - b.xyz / b.w); vec3 c = skyCol(d, .0); float s = max(dot(d, uSun), 0.); c += uSunCol * .10 * pow(s, 6.); float y = d.y + .07, hz = exp(-abs(y) * 9.); c = mix(c, uFogCol, hz * .45);
      if (uClOn > .5) { float az = atan(d.x, -d.z); vec2 p = vec2(az * .477465 + .5 + uTurn * 1.5, clamp((y + .10) / .66, .002, .998)); vec2 gx = vec2(dFdx(q.x) * .22, 0.), gy = vec2(0., dFdy(d.y) / .66); float w = smoothstep(.004, .05, -y); p += vec2(sin(y * 760. + uTime * 1.7) * .0016, sin(y * 330. - uTime * 1.1 + p.x * 160.) * .0016) * w;
        vec3 cc = textureGrad(uCl, p, gx, gy).rgb; cc = pow(cc, vec3(2.2)) * 1.6; float up = smoothstep(.40, .56, y); c = mix(mix(cc, uFogCol, .16 * hz), uZenith, up * .6); c = mix(c, uSea, smoothstep(.06, .12, -y)); }
      gl_FragColor = vec4(mix(c, uDeep, uUnder), 1.); }`});t.toneMapped=!1;let i=new Xe(n,t);return i.frustumCulled=!1,i.renderOrder=-1e3,i.onBeforeRender=(s,a,r)=>{e.uInv.value.copy(r.projectionMatrix).multiply(r.matrixWorldInverse).invert()},i}var Hn={uDetail:{value:null},uCheer:{value:.35},uNight:{value:0},uLamp:{value:0},uShade:{value:1.2}};async function Tg(n){return new Response(new Blob([await aa(n)]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function Ag(n){let e=new Uint8Array(n),t=new Uint32Array(n.slice(0,4))[0],i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t,a=i.n,r=(x,_,M)=>{let A=x*_*M,S=e.subarray(s,s+A),b=new Uint8Array(A),T=_*M;s+=A;for(let I=0;I<T;I++)for(let R=0,F=I*x;R<x;R++)b[R*T+I]=S[F+R];return b.buffer},o=(x,_)=>{for(let M=_;M<x.length;M++)x[M]+=x[M-_];return x},l=o(new Int16Array(r(a,3,2)),3),c=o(new Int8Array(r(a,3,1)),3),h=o(new Uint8Array(r(a,4,1)),4),u=o(new Uint8Array(r(a,4,1)),4),d=i.big?new Uint32Array(r(i.i,1,4)):new Uint16Array(r(i.i,1,2)),f=i.big?new Uint32Array(i.i):new Uint16Array(i.i),m=0;for(let x=0;x<i.i;x++){let _=d[x];m+=_&1?-(_+1>>>1):_>>>1,f[x]=m}let v=new xt,g=new Int16Array(a*4),p=new Int8Array(a*4);for(let x=0;x<a;x++)g[x*4]=l[x*3],g[x*4+1]=l[x*3+1],g[x*4+2]=l[x*3+2],p[x*4]=c[x*3],p[x*4+1]=c[x*3+1],p[x*4+2]=c[x*3+2];return v.setAttribute("position",new je(g,4)),v.setAttribute("normal",new je(p,4,!0)),v.setAttribute("aA",new je(h,4,!0)),v.setAttribute("aB",new je(u,4,!0)),v.setIndex(new je(f,1)),v.userData={...i,tris:i.i/3},v}var LA=`
${At} attribute vec4 aA, aB; uniform vec3 uLo; uniform float uSc, uTime, uCheer; varying vec3 vP, vN, vMv, vC; varying vec3 vL; varying float vLay;
void main(){ vec3 p = (position.xyz + 32767.) * uSc + uLo; vec3 w = (modelMatrix * vec4(p, 1.)).xyz; float lay = floor(aB.y * 15.9375 + .5), sw = aB.z;
  if (lay > 9.5 && lay < 10.5) { float t = uTime * (5.2 + 2.2 * fract(sw * 7.7)) + sw * 40.; w.y += abs(sin(t)) * .20 * uCheer; w.x += sin(t * .5) * .04 * uCheer; }
  else if (sw > .004) { float t = uTime * 1.5 + w.z * .35 + w.x * .22; w += sw * vec3(.09 * sin(t) + .03 * sin(t * 2.7), .05 * sin(t * 1.3 + 1.), .08 * cos(t * .9)); }
  vP = w; vN = normalize(mat3(modelMatrix) * normal.xyz); vC = pow(aA.rgb, vec3(2.2)); vL = vec3(aA.a * aA.a * 1.6, aB.x * aB.x * 1.6, aB.w); vLay = lay; vec4 mv = viewMatrix * vec4(w, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,kA=`
precision highp sampler2DArray; ${Et} uniform sampler2DArray uDetail; uniform float uNight; varying vec3 vP, vN, vMv, vC, vL; varying float vLay;
void main(){ float lay = floor(vLay + .5); vec3 N = normalize(vN), V = normalize(cameraPosition - vP), an = abs(N), alb = vC; float gloss = vL.z; bool sea = lay > 8.5 && lay < 9.5;
  if (lay > .5 && lay < 9.5) { vec2 q = an.y > .62 ? vP.xz : an.x > an.z ? vP.zy : vP.xy; float s = lay < 1.5 ? 1. : lay < 2.5 ? .62 : lay < 3.5 ? .42 : lay < 4.5 ? .62 : lay < 5.5 ? 1.6 : lay < 6.5 ? 1.1 : lay < 7.5 ? 1.2 : lay < 8.5 ? .55 : .075; if (sea) { float a = texture(uDetail, vec3(q * s + uTime * vec2(.006, .010), lay)).r, b = texture(uDetail, vec3(q.yx * s * 1.7 - uTime * vec2(.011, .004), lay)).r; alb *= .55 + a * b * .75; } else alb *= texture(uDetail, vec3(q * s, lay)).r * 1.25; }
  float sh = mix(1., shadow(vP + N * .02), .62); vec3 L = uSunCol * vL.x * sh + uAmbUp * vL.y, c = alb * L; float nv = max(dot(N, V), 0.);
  if (gloss > .01) { vec3 R = reflect(-V, N); float F = (lay < .5 && gloss > .9 ? .22 : .04) + .75 * pow(1. - nv, 5.); c += skyCol(R, sea ? .05 : .12) * F * gloss * clamp(vL.y * 1.3, 0., 1.); vec3 H = normalize(V + uSun); c += uSunCol * pow(max(dot(N, H), 0.), 70.) * gloss * .8 * clamp(vL.x, 0., 1.); }
  if (lay > 10.5) c = mix(c, alb * 2.4, uNight);
  float wet = smoothstep(.12, -.02, vP.y) * step(abs(vP.x), 3.); c *= 1. - .25 * wet;
  gl_FragColor = vec4(fog(c, -vMv.z, V), 1.); }`;function Eg(n){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=new Uint8Array(256*256*10);for(let r=0;r<10;r++){let o=i.getImageData(r%5*256,(r/5|0)*256,256,256).data;for(let l=0;l<256*256;l++)s[r*256*256+l]=o[l*4]}let a=new ts(s,256,256,10);return a.format=Ps,a.wrapS=a.wrapT=_i,a.minFilter=Ft,a.magFilter=ht,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var Rg=`
float h1(float x){ return fract(sin(x * 127.1) * 43758.5453); } float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }
float band(float x, float w){ return clamp((abs(fract(x) - .5) * 2. - .5) / max(w * 2., 1e-4) + .5, 0., 1.); }
vec3 cells(vec2 p, float j){ vec2 i = floor(p), f = fract(p), id = i; float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(float(x), float(y)), e = o + .5 + j * (vec2(h2(i + o), h2(i + o + 7.3)) - .5) - f; float d = dot(e, e); if (d < a) { b = a; a = d; id = i + o; } else if (d < b) b = d; } return vec3(sqrt(a), sqrt(b) - sqrt(a), h2(id)); }
vec4 leaves(vec2 p){ vec2 i = floor(p), f = fract(p); float top = -1.; vec4 r = vec4(-1., 0., 0., 0.); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(float(x), float(y)), c = i + o; float h = h2(c + 3.1); if (h < top) continue; float k = h2(c + 17.7), a = 6.2832 * k; vec2 d = f - o - .5 - .55 * (vec2(h2(c), h2(c + 9.2)) - .5); float ca = cos(a), sa = sin(a); d = vec2(ca * d.x + sa * d.y, ca * d.y - sa * d.x); float t = d.y / 1.62 + .5; if (t < 0. || t > 1.) continue; float w = .46 * sin(3.1416 * pow(t, .78)), q = abs(d.x) / max(w, 1e-3); if (q < 1.) { top = h; r = vec4(q, t, k, h); } } return r; }
vec3 paint(float id, vec2 u, vec2 w, vec2 wq, vec3 P, vec3 n, vec3 a, vec3 b, inout float sh, inout float gl, inout float em){
  vec3 c = a; float W = max(w.x, w.y), near = clamp(1.3 - W * 2.6, 0., 1.);
  if (id < 9.5) {
    if (id < 1.5) c = mix(a, b, band(u.x, w.x));
    else if (id < 2.5) { float x = band(u.x, w.x), y = band(u.y, w.y); c = mix(a, b, x + y - 2. * x * y); }
    else if (id < 3.5) { vec2 q = vec2(u.x + .5 * mod(floor(u.y), 2.), u.y); c = mix(a, b, smoothstep(.29 + W, .29 - W, length(fract(q) - .5))); }
    else if (id < 4.5) {
      float i = floor(u.x), f = fract(u.x), v = u.y * .42 + h1(i) * 7., j = floor(v), g = fract(v), r = h1(i * 3.7 + j * 9.1), e = min(f, 1. - f), z = min(g, 1. - g) * 2.38; c = mix(a, b, r * .75); float gr = vn(vec2(f * 9. + r * 40., v * 3.)) * .6 + vn(vec2(f * 26. + r * 9., v * 7.)) * .4; c *= mix(1., .84 + .32 * gr, near); float gp = smoothstep(.0, .045 + w.x, e) * smoothstep(.0, .03 + w.y, z); sh *= mix(.88, .42 + .58 * gp, near) * (1. + near * .16 * smoothstep(.05, .09, f) * smoothstep(.22, .12, f)); float nl = length(vec2((abs(f - .5) - .27) * .28, z - .13)); sh *= 1. - near * .55 * smoothstep(.030, .018, nl); }
    else if (id < 5.5) { float r = floor(u.y), f = fract(u.y), x = u.x * .5 + .5 * mod(r, 2.), g = fract(x); vec2 e = vec2(min(g, 1. - g) * 2., min(f, 1. - f)); float m = smoothstep(.03, .09 + W, min(e.x, e.y)), t = h2(vec2(floor(x), r)); c = mix(b, a * (.84 + .32 * t), mix(.85, m, near)); sh *= 1. + near * m * (.14 * smoothstep(.70, .88, f) - .16 * smoothstep(.30, .12, f)); }
    else if (id < 6.5) {
      float r = floor(u.y), f = fract(u.y), x = fract(u.x + .5 * mod(r, 2.)) - .5, up = 1. - sqrt(max(0., 1. - 4. * x * x)) * .55; bool lo = f < up - .45 + .0; float t; vec2 q; if (f > .55 + .45 * (1. - sqrt(max(0., 1. - 4. * x * x)))) { q = vec2(floor(u.x + .5 * mod(r + 1., 2.)), r + 1.); f -= 1.; x = fract(u.x + .5 * mod(r + 1., 2.)) - .5; } else q = vec2(floor(u.x + .5 * mod(r, 2.)), r); t = h2(q); c = mix(a, b, t * .8); float d = f + .45 * sqrt(max(0., 1. - 4. * x * x)); sh *= mix(.92, .62 + .52 * smoothstep(-.1, .95, 1. - f) , near) ; sh *= 1. - near * .35 * smoothstep(.40, .5, abs(x)); }
    else if (id < 7.5) { float x = fract(u.x) * 2. - 1., r = floor(u.y), f = fract(u.y); c = mix(a, b, h2(vec2(floor(u.x), r)) * .7); sh *= mix(.90, (.58 + .52 * sqrt(max(0., 1. - x * x))) * (.74 + .34 * smoothstep(.0, .35, f)), near); }
    else if (id < 8.5) { vec2 i = floor(u), f = fract(u), e = min(f, 1. - f); float m = smoothstep(.0, .04 + W, min(e.x, e.y)); c = mix(b, a * (.90 + .20 * h2(i)), mix(.92, m, near)); sh *= 1. + near * m * (.10 * smoothstep(.86, .95, f.y) - .08 * smoothstep(.14, .05, f.y)); }
    else { c = mix(a, b, band(u.x + u.y, w.x + w.y)); sh *= .82 + .30 * smoothstep(.0, .5, abs(fract((u.x + u.y) * 2.) - .5)); }
  } else if (id < 17.5) {
    if (id < 10.5) c = mix(a, b, band(u.y + abs(fract(u.x) - .5), W));
    else if (id < 11.5) c = mix(a, b, band(u.y + .16 * sin(u.x * 6.2832), w.y));
    else if (id < 12.5) { float x = min(abs(fract(u.x + u.y) - .5), abs(fract(u.x - u.y) - .5)); float m = smoothstep(.10 - W, .10 + W, x); c = mix(b, a, mix(.6, m, near)); sh *= mix(1., .7 + .3 * smoothstep(.1, .25, x), near); }
    else if (id < 13.5) {
      vec2 q = abs(n.y) > .62 ? P.xz : abs(n.x) > abs(n.z) ? P.zy : P.xy; float up = .5 + .5 * n.y, g = vn(q * 1.3 + 4.); vec4 k = leaves(q * 5.2); c = mix(a, b, clamp(up * .62 + g * .42 - .12, 0., 1.)); vec3 lf = k.x < 0. ? mix(a, b, up * .4) * .62 : mix(a, b, clamp(up * .55 + k.z * .50 - .10, 0., 1.)) * (.80 + .30 * k.y) * (1. - .16 * smoothstep(.72, 1., k.x)) * (1. + .16 * smoothstep(.16, .05, k.x)); c = mix(c * .95, lf, near); }
    else if (id < 14.5) {
      vec2 q = P.xz - n.xz * P.y * 1.2 * step(n.y, .97); float r = vn(q * .55), t = vn(vec2(q.x * 13. + sin(q.y * 3.) * .6, q.y * 5.)); c = mix(a, b, smoothstep(.25, .75, r * .65 + t * .45 * (.4 + .6 * near))); sh *= mix(1., .80 + .38 * t, near); vec3 k = cells(q * 1.55, .9); float f = smoothstep(.13, .10, k.x) * step(.72, k.z); vec3 fc = k.z > .93 ? vec3(1., .28, .45) : k.z > .84 ? vec3(1., .75, .08) : vec3(1., .97, .94); c = mix(c, k.x < .045 ? vec3(1., .62, .05) : fc, f * clamp(2.4 - W * 1.6, 0., 1.)); }
    else if (id < 15.5) { vec2 q = P.xz; float r = sin(q.y * 7. + 2.6 * vn(q * .9) + q.x * 1.4) * .5 + .5, s = h2(floor(q * 46.)); c = mix(a, b, .5 * vn(q * .7) + .28 * r); sh *= mix(1., .93 + .11 * r + .10 * (s - .5), near); c = mix(c, vec3(1., .95, .88), step(.985, s) * near); }
    else { c = pow(texture2D(uSigns, u / 64.).rgb, vec3(2.2)); if (id > 16.5) { em = 1.; sh = 1.; c *= .86 + .14 * step(.35, fract(u.y * 9.)); } }
  } else if (id < 25.5) {
    if (id < 18.5) { vec3 R = reflect(normalize(P - cameraPosition), n); float d = fract((u.x + u.y) * .62 + P.x * .1); c = mix(b, a, clamp(.30 + .70 * R.y + .12 * sin(P.y * 2.), 0., 1.)); c = mix(c, vec3(1.), .42 * (band((u.x + u.y) * .62, W) * step(.55, d) + .35 * smoothstep(.02, .0, abs(d - .44) - .03))); gl = 1.; }
    else if (id < 19.5) { float x = u.x * 9. + 1.6 * vn(vec2(u.x * 4., u.y * 1.6)), f = abs(fract(x) - .5) * 2., r = h1(floor(x)); c = mix(a, b, r * .7 + .3 * vn(u * vec2(20., 5.))); sh *= mix(.9, .52 + .60 * smoothstep(.0, .55, 1. - f), near); }
    else if (id < 20.5) { vec2 i = floor(u), f = fract(u); float k = mod(i.x + i.y, 2.); float x = k > .5 ? f.x : f.y, y = k > .5 ? f.y : f.x; c = mix(a, b, k * .6 + .2 * h2(i)); sh *= mix(.9, (.55 + .55 * sin(y * 3.1416)) * (.85 + .15 * sin(x * 3.1416)), near); }
    else if (id < 21.5) { vec2 q = vec2(u.x + .5 * mod(floor(u.y), 2.), u.y), f = fract(q) - .5; float t = atan(f.x, f.y), r = length(f), s = .20 + .12 * cos(t * 5.); c = mix(a, b, smoothstep(s + W, s - W, r)); }
    else if (id < 22.5) { float r = vn(P.xz * .9 + P.y * 1.3) * .6 + vn(vec2(P.x + P.z, P.y) * 3.1) * .4; c = mix(a, b, smoothstep(.55, .95, r) * .55); sh *= .95 + .09 * r; }
    else if (id < 23.5) { vec3 k = cells(P.xz * 3.4, 1.); vec3 q = k.z < .34 ? b : k.z < .5 ? vec3(1., .52, .36) : k.z < .66 ? vec3(.10, .62, .66) : k.z < .80 ? vec3(1., .74, .25) : a * .8; float s = .16 + .16 * fract(k.z * 7.); c = mix(a, q, smoothstep(s + .03 + W * .5, s, k.x) * (.35 + .55 * near)); }
    else if (id < 24.5) { vec3 k = cells(u, .8); c = mix(a, b, k.z); float m = smoothstep(.02, .16, k.y); sh *= mix(.86, (.45 + .55 * m) * (1.10 - .32 * k.x), near); }
    else { vec2 q = vec2(u.x, u.y * 1.1547), r = vec2(1., 1.7320508), g1 = mod(q, r) - r * .5, g2 = mod(q - r * .5, r) - r * .5, g = dot(g1, g1) < dot(g2, g2) ? g1 : g2; vec2 i = q - g, k = abs(g); float d = .5 - max(dot(k, vec2(.5, .8660254)), k.x); c = mix(b, a * (.86 + .28 * h2(floor(i * 3. + .5))), mix(.9, smoothstep(.0, .05 + W, d), near)); }
  } else {
    if (id < 26.5) { float t = uTime * 1.1, x = vn(vec2(u.x * 9., u.y * 1.3 + t * 1.6)) * .6 + vn(vec2(u.x * 23., u.y * 2.6 + t * 2.7)) * .4; c = mix(a, b, smoothstep(.36, .66, x)); gl = 1.; sh *= .9 + .25 * x; }
    else if (id < 27.5) { float x = vn(vec2(u.x * 5. + P.x * 3., u.y * 2.2 - uTime * 3.4)); c = mix(vec3(1., .16, .02), vec3(1., .80, .18), smoothstep(.95, .1, u.y + .5 * (x - .5))); em = 1.; }
    else if (id < 28.5) { vec2 q = abs(n.y) > .6 ? P.xz : abs(n.x) > abs(n.z) ? P.zy : P.xy; vec3 k = cells(q * 1.7 + vn(q * 2.) * .5, .9); float r = vn(q * 6.); c = mix(a, b, k.z * .6 + r * .35); sh *= mix(.95, .60 + .48 * smoothstep(.0, .22, k.y), near); c = mix(c, vec3(.42, .72, .25), smoothstep(.55, .95, n.y) * smoothstep(.35, .7, vn(q * 1.6)) * .75); }
    else if (id < 29.5) { float r = vn((P.xy + P.zx * .7) * 34.) * .5 + vn((P.zy - P.xz * .6) * 71.) * .5; sh *= mix(1., .90 + .20 * r, clamp(1.4 - max(wq.x, wq.y) * 60., 0., 1.)); }
    else if (id < 30.5) { vec2 q = P.xz; vec3 k = cells(q * 4.6, .7); vec3 fc = mix(a, b, step(.5, fract(q.y * .33 + .15 * sin(q.x * 2.)))); c = mix(vec3(.13, .42, .10), fc * (.85 + .3 * k.z), smoothstep(.34, .28, k.x)); c = mix(c, vec3(1., .85, .3), smoothstep(.09, .06, k.x)); sh *= .72 + .42 * smoothstep(.45, .1, k.x); }
    else if (id < 31.5) { vec2 q = abs(n.y) > .6 ? P.xz : abs(n.x) > abs(n.z) ? P.zy : P.xy; vec3 k = cells(q * 7., .9); c = mix(a, b, smoothstep(.30, .10, k.x)); sh *= .84 + .24 * smoothstep(.0, .2, k.y); }
    else { float y = fract(u.y); c = mix(a, b, step(.5, fract(u.y * .5))); sh *= .7 + .4 * sin(y * 3.1416); }
  }
  return c;
}`;var Qd=8;async function Rw(n){await rr.ready;let e=new Uint8Array(n),t=new Uint32Array(n.slice(0,4))[0],i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=i.n,a=e.slice(4+t,4+t+i.pal*8),r=4+t+i.pal*8,o=(v,g,p)=>{let x=new Uint8Array(s*g);return rr.decodeVertexBuffer(x,s,g,e.subarray(r,r+=i.s[v])),new p(x.buffer)},l=new Uint8Array(i.i*(s>65535?4:2));rr.decodeIndexBuffer(l,i.i,s>65535?4:2,e.subarray(r,r+=i.s[0]));let c={position:new je(o(1,8,Int16Array),4),aN:new je(o(2,4,Int8Array),4),aB:new je(o(3,4,Uint8Array),4),aU:new je(o(4,4,Int16Array),2)},h=new je(s>65535?new Uint32Array(l.buffer):new Uint16Array(l.buffer),1);c.aP=c.position,i.s[5]&&(c.aD=new je(o(5,4,Uint8Array),4,!0));let u=(v,g)=>{let p=new xt;for(let[x,_]of Object.entries(c))p.setAttribute(x,_);return p.setIndex(h),p.setDrawRange(v,g),p},d=u(0,i.b);d.far=u(i.a,i.i-i.a);let f=new Uint8Array(1024*4);f.set(a);let m=new ln(f,512,2);return m.needsUpdate=!0,d.userData={...i,tris:i.b/3,palette:m},d}var Cw=`
${At} attribute vec4 aP, aN, aB; attribute vec2 aU;
#ifdef LAMPS
attribute vec4 aD;
#endif
uniform sampler2D uPal; uniform vec3 uLo; uniform vec4 uSpP[${Qd}], uSpA[${Qd}]; uniform vec2 uLr; uniform float uSc, uTime, uCheer; varying vec3 vP, vN, vMv, vC, vC2, vL, vLp, vW; varying vec2 vU, vG; flat varying vec3 vF;
vec3 turn(vec3 p, vec3 k, float a){ float c = cos(a), s = sin(a); return p * c + cross(k, p) * s + k * dot(k, p) * (1. - c); }
void main(){ vec3 p = (aP.xyz + 32767.) * uSc + uLo, n = aN.xyz; int m = int(aP.w); vec4 A = texelFetch(uPal, ivec2((m & 255) * 2, m >> 8), 0), C = texelFetch(uPal, ivec2((m & 255) * 2 + 1, m >> 8), 0); float lay = floor(C.a * 255. + .5), sw = aB.z / 255.; int sp = int(aB.w) & 127;
  if (sp > 0) { vec4 q = uSpP[sp - 1], k = uSpA[sp - 1]; float a = uTime * q.w; p = q.xyz + turn(p - q.xyz, k.xyz, a); n = turn(n, k.xyz, a); }
  vec3 w = (modelMatrix * vec4(p, 1.)).xyz;
  if (lay > 9.5 && lay < 10.5) { float t = uTime * (5.2 + 2.2 * fract(sw * 7.7)) + sw * 40.; w.y += abs(sin(t)) * .20 * uCheer; w.x += sin(t * .5) * .04 * uCheer; }
  else if (lay > 11.5 && lay < 12.5) { float t = uTime * 1.3 + sw * 40.; w.y += sin(t) * .06; w.x += sin(t * .7) * .04; }
  else if (sw > .004) { float t = uTime * 1.5 + w.z * .35 + w.x * .22; w += sw * vec3(.09 * sin(t) + .03 * sin(t * 2.7), .05 * sin(t * 1.3 + 1.), .08 * cos(t * .9)); }
  vP = w; vW = vec3(w.xy, p.z + mod(modelMatrix[3].z, 320.)); vN = normalize(mat3(modelMatrix) * n); vC = pow(A.rgb, vec3(2.2)); vC2 = pow(C.rgb, vec3(2.2)); vec2 lq = aB.xy / 252.; vL = vec3(lq * lq * 1.6, A.a); vLp = vec3(0.);
#ifdef LAMPS
  vec3 lp = aD.rgb * 1.012; vLp = lp * lp * 3.;
#endif
  vU = aU / 128.; vG = vec2((abs(p.x) - uLr.x) / (uLr.y - uLr.x), 1. + p.z / 40.); vF = vec3(aN.w, lay, aB.w > 127.5 ? 1. : 0.); vec4 mv = viewMatrix * vec4(w, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,Pw=`
precision highp sampler2DArray; uniform sampler2D uSigns; ${Et} ${Rg} uniform sampler2DArray uDetail; uniform sampler2D uLm; uniform float uNight, uLamp, uShade; varying vec3 vP, vN, vMv, vC, vC2, vL, vLp, vW; varying vec2 vU, vG; flat varying vec3 vF;
void main(){ float lay = vF.y; vec3 N = normalize(vN), V = normalize(cameraPosition - vP), an = abs(N); vec2 w = fwidth(vU), wq = fwidth(vW.xz) + fwidth(vW.yy) * .5; float sh = 1., gl = vL.z, em = 0.; bool ground = vF.x > 12.5 && vF.x < 15.5 || vF.x > 22.5 && vF.x < 23.5 || vF.x > 27.5 && vF.x < 31.5;
  vec3 alb = vF.x > .5 ? paint(vF.x, vU, ground ? wq : w, wq, vW, N, vC, vC2, sh, gl, em) : vC, L = vL, Lp = vLp;
  if (lay > .5 && lay < 9.5) { vec2 q = an.y > .62 ? vW.xz : an.x > an.z ? vW.zy : vW.xy; float s = lay < 1.5 ? 1. : lay < 2.5 ? .62 : lay < 3.5 ? .42 : lay < 4.5 ? .62 : lay < 5.5 ? 1.6 : lay < 6.5 ? 1.1 : lay < 7.5 ? 1.2 : lay < 8.5 ? .55 : .075; if (lay > 8.5) { float a = texture(uDetail, vec3(q * s + uTime * vec2(.006, .010), lay)).r, b = texture(uDetail, vec3(q.yx * s * 1.7 - uTime * vec2(.011, .004), lay)).r; alb *= .55 + a * b * .75; } else alb *= texture(uDetail, vec3(q * s, lay)).r * 1.25; }
  if (vF.z > .5) { vec3 k = texture2D(uLm, vG).rgb; L.xy = k.rg * k.rg * 1.6; Lp = vec3(1., .72, .40) * k.b * k.b * 3.; }
  float dyn = mix(1., shadow(vP + N * .02), .62); bool glass = vF.x > 17.5 && vF.x < 18.5; if (glass) L = vec3(max(L.x, .25), max(L.y, .8), L.z); vec3 amb = mix(uAmbUp, vec3(1.14, 1., .98) * dot(uAmbUp, vec3(.3, .59, .11)), .55) * uShade; vec3 c = alb * (uSunCol * L.x * dyn + amb * L.y + Lp * uLamp) * sh * .94; float dark = 1. - smoothstep(.0, .55, L.x * dyn); c = mix(c, c * mix(vec3(1.), alb / max(max(alb.r, max(alb.g, alb.b)), 1e-3), .35) * 1.12, dark); float nv = max(dot(N, V), 0.), up = N.y * .5 + .5;
  c += (uAmbUp * .9 + uSunCol * .25 * L.x) * pow(1. - nv, 3.) * (alb * .6 + .10) * L.y * up * step(vF.z, .5);
  if (gl > .01) { vec3 R = reflect(-V, N); float F = (glass ? .30 : .04) + .75 * pow(1. - nv, 5.); bool sea = lay > 8.5 && lay < 9.5; c += skyCol(R, sea ? .05 : .12) * F * gl * clamp(L.y * 1.3, 0., 1.); vec3 H = normalize(V + uSun); c += uSunCol * pow(max(dot(N, H), 0.), 70.) * gl * .8 * clamp(L.x, 0., 1.); }
  if (lay > 10.5 && lay < 11.5) c = mix(c, alb * mix(1.7, 1.25, uNight) + .10 * alb.r, max(uNight, uLamp * .8)); if (em > .5) c = mix(c, alb * 1.7, max(.35, uNight)); if (vF.x > 15.5 && vF.x < 16.5) c = mix(c, alb * 1.15, uNight * .72);
 
  float wet = smoothstep(.12, -.02, vP.y) * step(abs(vP.x), 3.); c *= 1. - .25 * wet; gl_FragColor = vec4(fog(c, -vMv.z, V), 1.); }`,ef={uSigns:{value:null}},Cg=new ln(new Uint8Array([200,200,0,255]),1,1);Cg.needsUpdate=!0;function Iw(n){let e=n.userData,t=[],i=[];for(let s=0;s<Qd;s++){let a=e.sp?.[s]||[0,0,0,0,0,1,0,0];t.push(new Ye(...a.slice(0,4))),i.push(new Ye(...a.slice(4,8)))}return new tt({vertexShader:Cw,fragmentShader:Pw,defines:e.s[5]?{LAMPS:1}:{},uniforms:{...St(...Pt),...Hn,...ef,uPal:{value:e.palette},uLo:{value:new P(...e.lo)},uSc:{value:e.sc},uSpP:{value:t},uSpA:{value:i},uLr:{value:new Ee(...e.lr||[0,1])},uLm:{value:Cg}}})}var Lw=`${At} attribute vec4 aS; attribute vec3 aK; uniform float uTime; varying vec2 q; varying vec3 k; void main(){ q = aS.xy; vec4 mv = modelViewMatrix * vec4(position, 1.); float f = 1. + .05 * sin(uTime * 5. + position.z * 9.) + .04 * sin(uTime * 11.3 + position.x * 7.); mv.xy += q * aS.z * f; mv.z += min(.35, aS.z * .4); k = aK * (1. - smoothstep(60., 130., -mv.z)); gl_Position = projectionMatrix * bend(mv); }`,kw="uniform float uLamp; varying vec2 q; varying vec3 k; void main(){ float r = length(q); if (r > 1.) discard; float a = pow(1. - r, 2.6) * .26 + .16 * smoothstep(.26, .0, r); gl_FragColor = vec4(k * a * uLamp, 1.); }",Zd=null;function Dw(n){let e=n.length,t=[],i=[],s=[],a=[];n.forEach(([l,c,h,u,d,f,m],v)=>{for(let[p,x]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(l,c,h),i.push(p,x,m,0),s.push(u,d,f);let g=v*4;a.push(g,g+1,g+2,g,g+2,g+3)});let r=new xt;r.setAttribute("position",new bt(t,3)),r.setAttribute("aS",new bt(i,4)),r.setAttribute("aK",new bt(s,3)),r.setIndex(a),Zd=Zd||new tt({vertexShader:Lw,fragmentShader:kw,uniforms:{...St("uBend","uTime"),uLamp:Hn.uLamp},transparent:!0,depthWrite:!1,blending:Qs});let o=new Xe(r,Zd);return o.frustumCulled=!1,o.renderOrder=3,o}async function Nw(n){let e=await gs(n),t=e.width/3|0,i=e.height,s=document.createElement("canvas");s.width=t*3,s.height=i;let a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0);let r=a.getImageData(0,0,t*3,i).data,o=new Uint8Array(t*i*4);for(let c=0;c<i;c++)for(let h=0;h<t;h++){let u=((i-1-c)*t+h)*4,d=c*t*3;o[u]=r[(d+h)*4],o[u+1]=r[(d+h+t)*4],o[u+2]=r[(d+h+2*t)*4],o[u+3]=255}let l=new ln(o,t,i);return l.magFilter=ht,l.minFilter=Ft,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var Fw={};function Pg(n,e="assets/world/"){return ra(Fw,n,()=>Tg(e+n+".bin").then(async t=>{let i=await Rw(t),s=i.userData;return s.mat=Iw(i),s.lm&&(s.mat.uniforms.uLm.value=await Nw(e+n+".webp")),s.lamps?.length&&(s.halo=Dw(s.lamps)),i}))}function Ig(n){let e=new Xe(n,n.userData.mat);if(e.frustumCulled=!1,n.userData.halo){let t=new Xe(n.userData.halo.geometry,n.userData.halo.material);t.frustumCulled=!1,t.renderOrder=3,e.add(t),e.halo=t}return e.lod=t=>{let i=t?n.far:n;e.geometry!==i&&(e.geometry=i),e.halo&&(e.halo.visible=Hn.uLamp.value>.01)},e}var Gi=n=>[[n+"1",n+"2"],[n+"2",n+"1"]];var th=40,ih=class{constructor(e){this.e=e,this.g=new mt,e.scene.add(this.sky=Sg(),this.g,this.pool=Mg(200)),this.plan=Gi("school"),this.live=new Map,this.free={},this.geo={},this.cross=[],this.ahead=3,this.near=34,this.turn=0,this.want=0,this.seed=0}async load(e,t=[]){await Promise.all([...new Set(e.flatMap(([i,s])=>[i+"_l",s+"_r"])),...new Set(t.map(i=>"x_"+i))].map(async i=>{this.geo[i]=await Pg(i)}))}set(e,t=[]){this.clear(),this.plan=e,this.cross=t.map(([i,s])=>({d:i,n:s,m:null}))}paint([e,t,i],s=0){let a=this.pool.userData.mat.uniforms;a.uA.value.set(...e),a.uB.value.set(...t),a.uLine.value.set(...i),a.uTile.value=s}clear(){for(let e of this.live.values())this.g.remove(...e);this.live.clear();for(let e of this.cross)e.m&&this.g.remove(e.m);this.cross=[]}get(e){return(this.free[e]||(this.free[e]=[])).pop()||Object.assign(Ig(this.geo[e]),{key:e})}update(e,t,i){let s=Math.floor((-e-8)/th);for(let r=s;r<=s+this.ahead;r++)if(!this.live.has(r)){let o=this.plan[(r%this.plan.length+this.plan.length)%this.plan.length],l=this.get(o[0]+"_l"),c=this.get(o[1]+"_r");l.position.z=-r*th+14,c.position.z=-r*th,this.g.add(l,c),this.live.set(r,[l,c])}for(let[r,o]of this.live){let l=r*th+e;for(let c of o)c.lod(l+(c===o[0]?-14:0)>this.near)}for(let[r,o]of this.live)if(r<s||r>s+this.ahead){for(let l of o)this.g.remove(l),this.free[l.key].push(l);this.live.delete(r)}for(let r of this.cross){let o=-e>r.d-105&&-e<r.d+14;o&&!r.m?(r.m=this.get("x_"+r.n),r.m.position.z=-r.d,this.g.add(r.m)):!o&&r.m&&(this.g.remove(r.m),this.free[r.m.key].push(r.m),r.m=null),r.m?.lod(r.d+e>60)}this.pool.position.z=Math.round(e);let a=Math.sin(-e*.013+this.seed)*62e-5*this.want;Ve.uBend.value.x+=(a-Ve.uBend.value.x)*Math.min(1,i*.8),this.turn+=Ve.uBend.value.x*t*i*.36,this.sky.material.uniforms.uTurn.value=this.turn,this.moods?.aim()}};var Vn={up:[.34,.44,.6],dn:[.2,.33,.34],gnd:[.16,.46,.52],fk:.007,scat:[.02,.5,.6],abs:[.74,.15,.085],glow:[0,0,0],lace:1,caus:1.25,bl:.42,sat:1.1,tint:[1,1,1],night:0,lamp:0,path:null,pool:[[.5,.86,.88],[.3,.74,.8],[.04,.22,.52]],tile:0,mote:""},Uw={morning:{...Vn,sun:[-.62,.52,.34],sc:[1.34,1.02,.7],zen:[.05,.36,.92],hor:[1.1,.98,.82],up:[.36,.43,.58],dn:[.28,.32,.3],fog:[1.02,.95,.84],sea:[.1,.52,.58],scat:[.02,.52,.56],tint:[1.03,1,.96],mote:"gull"},noon:{...Vn,sun:[-.42,.8,.3],sc:[1.16,1.03,.82],zen:[.03,.24,.88],hor:[.58,.92,1.1],fog:[.62,.9,1.08],sea:[.05,.5,.66],bl:.46,sat:1.14,mote:"butterfly"},golden:{...Vn,sun:[-.74,.42,.24],sc:[1.62,1,.46],zen:[.05,.3,.78],hor:[1.45,.94,.46],up:[.34,.36,.56],dn:[.34,.27,.24],gnd:[.34,.36,.36],fog:[1.28,.88,.52],sea:[.24,.44,.46],scat:[.03,.5,.58],caus:1.15,bl:.46,sat:1.12,tint:[1.05,1,.92],mote:"glint"},windy:{...Vn,sun:[-.45,.76,.34],sc:[1.18,1.06,.86],zen:[.04,.28,.88],hor:[.72,1,1.1],fog:[.74,1,1.08],sea:[.06,.54,.62],sat:1.14,mote:"petal"},candy:{...Vn,sun:[-.42,.78,.34],sc:[1.24,1,.92],zen:[.1,.28,.96],hor:[1.18,.84,1.06],up:[.42,.42,.68],dn:[.34,.3,.42],gnd:[.26,.5,.62],fog:[1.14,.84,1.04],sea:[.12,.5,.66],scat:[.03,.5,.66],bl:.5,sat:1.12,mote:"bubble"},sunset:{...Vn,sun:[.62,.42,-.44],sc:[1.7,.8,.36],zen:[.1,.12,.46],hor:[1.7,.74,.32],up:[.46,.33,.52],dn:[.36,.2,.26],gnd:[.36,.22,.32],fog:[1.42,.66,.36],sea:[.34,.2,.3],scat:[.04,.34,.46],abs:[.62,.2,.12],glow:[0,.04,.06],lace:.8,caus:.7,bl:.62,sat:1.1,tint:[1.05,.98,.96],lamp:.55,path:[3.2,6.6,[3,1.45,.55]],pool:[[.46,.78,.84],[.28,.62,.76],[.1,.18,.46]],mote:"glint"},forest:{...Vn,sun:[-.5,.74,.36],sc:[1.2,1.12,.78],zen:[.06,.36,.66],hor:[.86,1.05,.84],up:[.32,.46,.46],dn:[.18,.32,.22],gnd:[.1,.42,.34],fog:[.8,1.02,.84],fk:.0085,sea:[.08,.5,.48],scat:[.02,.48,.44],abs:[.7,.13,.13],sat:1.12,pool:[[.52,.82,.7],[.3,.66,.56],[.06,.34,.3]],tile:1,mote:"leaf"},aqua:{...Vn,sun:[-.3,.9,.3],sc:[.66,.98,1.16],zen:[.02,.3,.62],hor:[.03,.34,.66],up:[.24,.54,.74],dn:[.1,.3,.46],gnd:[.02,.22,.44],fog:[.05,.4,.68],fk:.0125,sea:[.01,.16,.36],scat:[.02,.46,.66],caus:1.7,bl:.55,sat:1.12,lamp:.8,pool:[[.4,.74,.94],[.22,.58,.84],[.04,.18,.5]],tile:2,mote:"bubble"},night:{...Vn,sun:[-.34,.72,-.4],sc:[.34,.42,.72],zen:[.01,.024,.13],hor:[.17,.15,.42],up:[.17,.18,.4],dn:[.1,.22,.3],gnd:[.04,.1,.2],fog:[.13,.13,.36],fk:.008,sea:[.02,.035,.1],scat:[.01,.16,.3],glow:[.008,.15,.25],lace:.35,caus:.5,bl:.46,sat:1.14,tint:[1.02,1,1],night:1,lamp:1,path:[-9,10.6,[.95,1,1.25]],pool:[[.26,.6,.78],[.13,.42,.64],[.04,.09,.32]],mote:"firefly"},arena:{...Vn,sun:[-.24,.92,.3],sc:[.92,.96,1.06],zen:[.012,.05,.22],hor:[.4,.2,.42],up:[.24,.28,.48],dn:[.14,.26,.36],gnd:[.05,.16,.3],fog:[.3,.2,.44],sea:[.03,.06,.16],scat:[.015,.38,.54],glow:[.01,.12,.2],lace:.6,caus:.8,bl:.52,sat:1.12,night:1,lamp:1,pool:[[.46,.82,.94],[.26,.66,.88],[.02,.06,.22]],tile:3,mote:"confetti"}},Lg=Math.PI/180,nh=class{constructor(e){this.w=e,this.pics=new Map,this.now=""}async load(e){return this.pics.has(e)||this.pics.set(e,sa(()=>new cs().loadAsync(`assets/tex/sky_${e}.webp`)).then(t=>(t.wrapS=As,t.colorSpace=qt,t.anisotropy=2,t.name=e,t)).catch(t=>{throw this.pics.delete(e),t})),this.pics.get(e)}async set(e){let t=await this.load(e);this.now=e;let i=Uw[e],{water:s,track:a,eng:r}=this.w,o=a.sky.material.uniforms;o.uCl.value=t,o.uClOn.value=1;for(let[c,h]of this.pics)c!==e&&this.pics.size>2&&(this.pics.delete(c),h.then(u=>u.dispose()));let l=(c,h)=>c.value.set(...h);l(Ve.uSun,i.sun),Ve.uSun.value.normalize(),l(Ve.uSunCol,i.sc),l(Ve.uZenith,i.zen),l(Ve.uHorizon,i.hor),l(Ve.uGround,i.gnd),l(Ve.uAmbUp,i.up),l(Ve.uAmbDn,i.dn),l(Ve.uFogCol,i.fog),Ve.uFogK.value=i.fk,Ve.uCausAmt.value=i.caus,l(Ve.uSea,i.sea),l(Ve.uGlow,i.glow),Hn.uNight.value=i.night,Hn.uLamp.value=i.lamp,l(s.uni.uScat,i.scat),l(s.uni.uAbs,i.abs),s.uni.uLace.value=i.lace,r.look={bloom:i.bl,sat:i.sat,tint:i.tint},this.path=i.path,i.path||Ve.uPathCol.value.set(0,0,0),a.paint(i.pool,i.tile),this.w.motes?.set(i.mote),this.aim()}aim(){if(!this.path)return;let[e,t,i]=this.path,s=e*Lg-this.w.track.turn*Math.PI,a=t*Lg;Ve.uPath.value.set(Math.sin(s)*Math.cos(a),Math.sin(a),-Math.cos(s)*Math.cos(a)),Ve.uPathCol.value.set(...i)}};var Ow=`
${At} attribute vec4 aA, aB; uniform vec3 uLo; uniform float uSc, uFront; varying vec3 vP, vN, vMv, vC; varying vec2 vK;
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
}`,zw=`
${Et} uniform vec3 uTint, uGlow; uniform float uAlpha; varying vec3 vP, vN, vMv, vC; varying vec2 vK;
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
}`,la={},Dg=()=>Promise.all(["things","more"].map(n=>Bw(`assets/world/${n}.bin`)));async function Bw(n){let e=await aa(n),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;return await Promise.all(i.map(([a,r])=>{let o=e.slice(s,s+r);return s+=r,new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer().then(l=>{la[a]=Ag(l)})})),la}function Ng(n,e={}){let t=la[n].userData;return new tt({vertexShader:Ow,fragmentShader:zw,side:e.two?Gt:Oi,transparent:!!e.bubble||e.alpha!=null,depthWrite:!e.bubble,defines:{...e.bubble?{BUBBLE:1}:{},...e.front?{FRONT:1}:{}},uniforms:{...St(...Pt),...e.bubble?St("uDepth","uRes","uNF"):{},uLo:{value:new P(...t.lo)},uSc:{value:t.sc},uTint:{value:new P(...e.tint||[1,1,1])},uGlow:{value:new P},uAlpha:{value:e.alpha??1}}})}function Rt(n,e={}){let t=new Xe(la[n],Ng(n,e));return t.frustumCulled=!1,!e.bubble&&!e.flat&&t.layers.enable(1),t.glow=t.material.uniforms.uGlow.value,t}var Gw=new si,Hw=new qi,Vw=new P,Ww=new P,kg=new Fe,or=class{constructor(e,t,i={}){this.m=new ns(la[e],Ng(e,i),t),this.m.frustumCulled=!1,this.m.instanceMatrix.setUsage(ho),this.cap=t,!i.flat&&!i.bubble&&this.m.layers.enable(1),this.n=0}begin(){this.n=0}put(e,t,i,s=0,a=0,r=0,o=1){this.n>=this.cap||(kg.compose(Vw.set(e,t,i),Gw.setFromEuler(Hw.set(s,a,r)),Ww.setScalar(o)),this.m.setMatrixAt(this.n++,kg))}end(){this.m.count=this.n,this.m.visible=this.n>0,this.m.instanceMatrix.needsUpdate=!0}};var tf="#17325c";var Wn=640,lr=474,qw={},nf=n=>ra(qw,n,()=>gs(`assets/pic/${n}.webp`)).catch(()=>null),sf={},af=async n=>{sf[n]=await nf(n)};function sh(n,e,t,i,s,a=30,r="Baloo",o=.98){let l=e.split(" ");for(let c=s;c>=a;c-=2){n.font=`800 ${c}px ${r}`;let h=[],u="";for(let d of l){let f=u?u+" "+d:d;n.measureText(f).width>t&&u?(h.push(u),u=d):u=f}if(h.push(u),h.length*c*o<=i&&h.every(d=>n.measureText(d).width<=t))return{s:c,L:h,lh:c*o}}return{s:a,L:[e],lh:a}}function Fg(n,e,t,i){n.clearRect(0,0,Wn,lr);let s=62;n.beginPath(),n.roundRect(26,26,Wn-52,lr-52,s);let a=n.createLinearGradient(0,0,0,lr),r={n:["#ffffff","#eef7ff"],good:["#e9ffd9","#b9f28c"],bad:["#ffe3df","#ffc1b8"]}[t]||["#fff","#eef7ff"];a.addColorStop(0,r[0]),a.addColorStop(1,r[1]),n.fillStyle=a,n.fill(),n.save(),n.clip(),n.fillStyle="rgba(255,255,255,.75)",n.beginPath(),n.ellipse(Wn*.5,18,Wn*.52,62,0,0,7),n.fill(),n.restore();let o=e.p&&sf[e.p];n.fillStyle=t==="bad"?"#a33":tf,n.textAlign="center",n.textBaseline="alphabetic";let l=e.t||"";if(o){let c=l?236:372;if(n.drawImage(o,Wn/2-c/2,l?44:52,c,c),l){let h=sh(n,l,Wn-110,130,104);h.L.forEach((u,d)=>n.fillText(u,Wn/2,366-(h.L.length-1)*h.lh/2+d*h.lh+h.s*.22))}}else{let c=sh(n,l,Wn-104,lr-96,150),h=lr/2-(c.L.length-1)*c.lh/2+c.s*.31;c.L.forEach((u,d)=>n.fillText(u,Wn/2,h+d*c.lh))}}var Xw=`${At} uniform float uFront; varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); gl_Position.z = (uFront + (gl_Position.z / gl_Position.w - .9826) * 2.) * gl_Position.w; }`,Kw=`${Et} uniform sampler2D t; uniform float uDim, uA; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; vec3 k = pow(c.rgb / max(c.a, .01), vec3(2.2)) * .93; gl_FragColor = vec4(mix(k, k * vec3(.72, .84, .95), uDim), c.a * uA); }`,$i=new P,Ug=new P,Og=new P,zg=new P,ah=class{constructor(e,t){this.e=e,this.b=t,this.on=!1,this.t=0,this.top=140,this.u=[0,1,2].map(i=>{let s=new mt,a=new mt,r=Rt("gull",{front:1,flat:1}),o=Rt("wing",{two:!0,front:1,flat:1}),l=Rt("wing",{two:!0,front:1,flat:1}),c=Rt("card"+i,{front:1,flat:1}),h=document.createElement("canvas");h.width=Wn,h.height=lr;let u=new ss(h);u.anisotropy=4,u.colorSpace=qt,u.premultiplyAlpha=!1;let d=new Xe(new Mi(1,.74),new tt({vertexShader:Xw,fragmentShader:Kw,transparent:!0,depthWrite:!1,uniforms:{...St(...Pt),t:{value:u},uDim:{value:0},uA:{value:1}}}));d.position.z=.037,d.frustumCulled=!1,l.scale.x=-1,a.add(r,o,l);let f=new mt;f.add(c,d);let m=new Vr(.006,.006,1,5),v=ji({color:"#5b6b86",front:1}),g=[1,-1].map(p=>{let x=new Xe(m,v);return x.frustumCulled=!1,x.position.set(.24*p,.47,0),x.scale.y=.3,x.rotation.z=.95*p,x});return f.add(...g),a.position.y=.7,a.scale.setScalar(.42),s.add(f,a),s.visible=!1,e.scene.add(s),{i,root:s,gull:a,wl:o,wr:l,frame:c,face:d,card:f,cv:h,c:h.getContext("2d"),tx:u,p:new P,vy:0,st:"off",t:0,sel:0,o:null}})}show(e){for(let[t,i]of e.entries())i.p&&!sf[i.p]&&af(i.p).then(()=>{this.u[t].o===i&&this.redraw(t,"n")});this.on=!0,this.t=0;for(let[t,i]of this.u.entries()){if(i.o=e[t],!i.o){i.root.visible=!1,i.st="off";continue}Fg(i.c,i.o,"n",t),i.tx.needsUpdate=!0,i.st="in",i.t=-t*.1,i.root.visible=!0,i.fresh=!0,i.vy=0,i.sel=0,i.card.rotation.set(0,0,0),i.face.material.uniforms.uA.value=1}}redraw(e,t){let i=this.u[e];Fg(i.c,i.o,t,e),i.tx.needsUpdate=!0}burst(e){let t=this.u[e];t.st="pop",t.t=0,this.redraw(e,"good"),$i.copy(t.p),this.b.stars($i.x,$i.y,$i.z+.3,22),this.b.confetti($i.x,$i.y,$i.z+.2,40,.9)}drop(e){let t=this.u[e];t.st="drop",t.t=0,t.vy=1.5,this.redraw(e,"bad")}leave(e,t=0){let i=this.u[e];(i.st==="in"||i.st==="hold")&&(i.st="out",i.t=-t)}hold(e){this.redraw(e,"good")}update(e,t,i,s){this.t+=e;let a=!1,r=13,o=Math.tan(i.fov*Math.PI/360)*r,l=o*i.aspect,c=this.e.h,h=this.e.w,u=2*o/c,d=h<c,f=Math.min(h*.302,c*(d?.26:.385)),m=f*u,v=Math.max(this.top+f*(d?.92+Math.min(.26,Math.max(0,c/h-1.88)*.78):.8),d?c*.235:0),g=1-2*v/c,p=Math.min(h*.322,c*(d?.275:.46))*u;i.getWorldDirection(zg),Ug.setFromMatrixColumn(i.matrixWorld,0),Og.setFromMatrixColumn(i.matrixWorld,1);for(let[x,_]of this.u.entries()){if(_.st==="off")continue;a=!0,_.t+=e;let M=t===x&&_.st==="in";_.sel+=((M?1:0)-_.sel)*Math.min(1,e*12);let A=g,S=Math.min(1,Math.max(0,_.t/.75)),b=1-Math.pow(1-S,3),T=(x-1)*(p-_.sel*m*.035),I=A*o+Math.sin(this.t*2.1+x*1.7)*.045*m+_.sel*.05*m,R=-_.sel*.5;if(_.st==="in"&&(I+=(1-b)*o*1.1,T+=(1-b)*(x-1||.3)*5),_.st==="out"){let U=Math.max(0,_.t);if(I+=U*U*9,T+=(x-1||.4)*U*U*5,U>1.1){_.st="off",_.root.visible=!1;continue}}if($i.copy(i.position).addScaledVector(zg,r+R).addScaledVector(Ug,T).addScaledVector(Og,I),_.st==="drop"){if(_.vy-=11*e,_.p.y+=_.vy*e,_.p.z=$i.z,_.card.rotation.z+=e*2.6,_.p.y<.1){this.b.splash(_.p.x,_.p.z,22,1.2,0,-s*.6),_.st="off",_.root.visible=!1;continue}}else _.fresh?(_.p.copy($i),_.fresh=!1):(_.p.x+=($i.x-_.p.x)*Math.min(1,e*9),_.p.y+=($i.y-_.p.y)*Math.min(1,e*11),_.p.z=$i.z);let F=m*(1+_.sel*.07);if(_.st==="pop"){let U=_.t/.55;F*=1+.35*Math.sin(Math.min(1,U)*2.2),_.face.material.uniforms.uA.value=1,U>1&&(_.st="out",_.t=0)}_.root.position.copy(_.p),_.root.quaternion.copy(i.quaternion),_.root.scale.setScalar(F),_.face.material.uniforms.uDim.value+=((t>=0&&t!==x&&_.st==="in"?.55:0)-_.face.material.uniforms.uDim.value)*Math.min(1,e*10);let O=_.sel*(.1+.05*Math.sin(this.t*9));_.frame.glow.set(O,O,O*.8);let D=Math.sin(this.t*11+x*2)*.62+.12;_.wl.rotation.z=D,_.wr.rotation.z=-D,_.gull.position.y=.7+Math.sin(this.t*11+x*2-1)*-.02,_.gull.visible=_.st!=="drop",_.gull.rotation.set(.1,Math.sin(this.t*.8+x)*.22+(x-1)*-.25,Math.sin(this.t*2+x)*.06),_.card.rotation.x=Math.sin(this.t*2.1+x)*.05}this.on=a}};var Bg={shell:{n:80,get:1,r:.55,w:.62,spin:2.6,y:.34,s:1.15},pearl:{n:8,get:1,r:.6,w:.7,spin:2,y:.45,s:1.2},rope:{n:30,r:.22,w:.52,top:.3,low:-.3,y:.02,s:1},log:{n:10,r:.3,w:.74,top:.38,low:-.38,y:.02,s:1},duck:{n:10,r:.55,w:.62,top:1,low:-.5,y:-.06,s:1,bob:1},crab:{n:8,r:.4,w:.5,top:.5,low:-.4,y:.16,s:1.25,bob:1},ball:{n:10,r:.42,w:.45,top:.6,low:-.4,y:.36,s:1.1,bob:1},float:{n:12,r:.45,w:.55,top:.35,low:-.35,y:.03,s:1,bob:1},flamingo:{n:6,r:.6,w:.65,top:1.1,low:-.45,y:-.03,s:1.05,bob:1},banana:{n:6,r:.4,w:.5,top:.4,low:-.4,y:.14,s:1.5,bob:1},hurdle:{n:6,r:.28,w:9,top:1.9,low:-.42,y:0,s:1},ramp:{n:5,r:.75,w:.72,use:1,y:-.05,s:1},arrow:{n:8,r:.6,w:.7,use:1,y:.05,s:1.15}},rh=class{constructor(e,t){this.w=t,this.L=[],this.m={};for(let[i,s]of Object.entries(Bg))la[i]&&(this.m[i]=new or(i,s.n),e.scene.add(this.m[i].m));this.t=0}add(e,t,i,s={}){let a=Bg[e],r={k:e,x:s.x??(t-1)*mi,y:(s.y??0)+a.y,z:i,K:a,t:Math.random()*6,pop:0,...s.extra};return this.L.push(r),r}clear(){this.L.length=0}clearFrom(e){this.L=this.L.filter(t=>t.z>e)}rope(e,t){for(let i of e)for(let s of[-.5,.5])this.add("rope",i,t,{x:(i-1)*mi+s*.75+(s>0,0)})}update(e,t,i,s){this.t+=e;for(let r of Object.values(this.m))r.begin();let a=t.boost>.3||t.magnet;for(let r of this.L){let o=r.K;r.t+=e,r.pop=Math.min(1,r.pop+e*2.4);let l=r.z-t.z,c=r.x-t.x;if(r.fly?(r.fly+=e,r.x+=(t.x-r.x)*Math.min(1,e*14),r.y+=(t.y+1.1-r.y)*Math.min(1,e*10),r.z+=(t.z-.4-r.z)*Math.min(1,e*16),r.fly>1.22&&(r.gone=1)):o.get?(a&&l>-7&&l<1&&Math.abs(c)<3.4&&(r.x-=c*Math.min(1,e*7),r.y+=(t.y+.25-r.y)*Math.min(1,e*7)),Math.abs(l)<o.r&&Math.abs(c)<o.w&&Math.abs(r.y-t.y-.15)<.75&&(r.fly=1,s.get(r))):!r.hit&&Math.abs(l)<o.r+.35&&Math.abs(c)<o.w+.22?o.use?t.y>-.3&&t.y<.5&&(r.hit=1,s.use(r)):t.y<o.top&&t.y>o.low?(r.hit=1,r.kx=(Math.random()-.5)*5,r.ky=4+Math.random()*2,s.hit(r)):r.near=1:r.near&&l>.8&&!r.told&&(r.told=1,s.clear?.(r)),r.hit&&!o.use&&r.k!=="hurdle"&&(r.x+=r.kx*e,r.ky-=12*e,r.y+=r.ky*e,r.z-=7*e,r.rz=(r.rz||0)+e*7,r.y<-1.4&&(r.gone=1)),r.z>i.position.z+1||r.gone){r.gone=1;continue}let h=o.bob?this.w.height(r.x,r.z)+Math.sin(r.t*1.8)*.03:o.get?Math.sin(r.t*2.4)*.05:this.w.height(r.x,r.z)*.8,u=r.pop,d=o.s*(u<1?1+2.2*(u-1)**3+1.2*(u-1)**2:1)*(r.fly?Math.max(.1,1-(r.fly-1)*4):1);this.m[r.k].put(r.x,r.y+h,r.z,r.rx||0,o.spin?r.t*o.spin:(r.ry||0)+(o.bob?Math.sin(r.t*.9)*.25:0),(r.rz||0)+(o.bob?Math.sin(r.t*1.4)*.07:0),d*(r.sc||1))}this.L.length&&this.L.some(r=>r.gone)&&(this.L=this.L.filter(r=>!r.gone));for(let r of Object.values(this.m))r.end()}};var wo=new P,jw=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),Yw={ring:["float",-.02,-.4,0,"float"],ring2:["float2",-.02,-.4,0,"float"],duck:["duck",-.1,.3,.06,"sit"],flamingo:["flamingo",-.05,.02,.02,"sit"],raft:["raft",-.06,.15,0,"idle"],none:[null,0,-.52,0,"float"]},$w=`${At} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,Jw=`${Et} uniform sampler2D t; uniform float uA; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .35) discard; vec3 k = pow(c.rgb / max(c.a, .01), vec3(2.2)) * .95; gl_FragColor = vec4(fog(k, -vMv.z, vec3(0., 0., 1.)), 1.); }`,rf={};async function of(n){if(rf[n])return rf[n];let e=await nf(n);if(!e)throw new Error("pic "+n);let t=new Ht(e);return t.colorSpace=qt,t.premultiplyAlpha=!1,t.minFilter=Ft,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,rf[n]=t}function cr(n,e=1){let t=new Xe(new Mi(e,e),new tt({vertexShader:$w,fragmentShader:Jw,side:Gt,uniforms:{...St(...Pt),t:{value:null},uA:{value:1}}}));return t.frustumCulled=!1,t.visible=!1,t.set=i=>(t.code=i,of(i).then(s=>{t.code===i&&(t.material.uniforms.t.value=s,t.visible=!0)}).catch(()=>{}),t),n&&t.set(n),t}var oh=class{constructor(e,t,i){this.e=e,this.w=t,this.b=i,this.free={},this.L=[],this.t=0}need(e){return Promise.all([...new Set(e)].map(async t=>{(this.data||(this.data={}))[t]=await wg(t)}))}actor(e){let i=(this.free[e]||(this.free[e]=[])).pop()||new Qc(e,this.data[e]);return i.cap(null),i.wantGog("up"),i.swim=i.swimTo=0,i.roll=i.pitch=0,i.root.scale.setScalar(1),i.root.rotation.set(0,Math.PI,0),i.root.visible=!0,i}make(e,t=0,i=-99){let s=new mt,a={g:s,s:e,x:t,z:i,y:0,st:"in",t:0,ph:Math.random()*6,parts:[]},r=Yw[e.ride||"ring"];if(this.e.scene.add(s),r[0]){let o=Rt(r[0]);o.position.y=r[1],e.ride==="duck"&&(o.rotation.y=.95),e.ride==="flamingo"&&(o.rotation.y=.7),s.add(o),a.ride=o}for(let o of e.props||[]){let l=Rt(o[0],{two:o[0]==="shade"});l.position.set(o[1]||0,o[2]||0,o[3]||0),l.rotation.y=o[4]||0,l.scale.setScalar(o[5]||1),s.add(l),a.parts.push(l)}if(e.c){let o=a.a=this.actor(e.c);if(o.root.position.set(e.at?.[0]||0,(e.at?.[1]??0)+r[2]*(e.ride==="raft"?1:o.size),(e.at?.[2]||0)+r[3]),o.root.rotation.y=Math.PI+(e.ry||0),o.play(e.pose||r[4],e.rate||4.5,.01).mood(e.mood||"normal"),a.pose=e.pose||r[4],e.cap&&o.cap(e.cap),o.wantGog(e.gog===void 0?"up":e.gog),s.add(o.root),e.hold){let l=a.hold=cr(e.hold,.46);s.add(l)}}return s.scale.setScalar(.01),a.sc=e.sc||1,this.L.push(a),a}remove(e){this.e.scene.remove(e.g),e.a&&(e.g.remove(e.a.root),this.free[e.s.c].push(e.a)),e.hold&&e.hold.material.dispose(),e.gone=1,this.L=this.L.filter(t=>t!==e)}clear(){for(let e of this.L.slice())this.remove(e)}react(e,t){e.a&&(e.st=t,e.t=0,t==="yay"?(e.a.play("cheer",7).mood("happy"),e.vy=3.4,this.b.splash(e.x,e.z,20,1.2)):t==="no"?e.a.play(e.s.ride==="raft"?"talk":"float",7).mood("squeeze"):t==="me"&&e.a.play("wave",6).mood("happy"))}update(e,t){this.t+=e;for(let i of this.L){i.t+=e;let s=i.g,a=this.w.on?this.w.height(i.x,i.z):0;i.vy&&(i.y+=i.vy*e,i.vy-=10*e,i.y<0&&(i.y=0,i.vy=0,this.b.splash(i.x,i.z,16,1)));let r=Math.min(1,s.scale.x/i.sc+e*3.2);s.scale.setScalar(i.sc*r),s.position.set(i.x,a+i.y+Math.sin(this.t*1.7+i.ph)*.025,i.z),s.rotation.z=Math.sin(this.t*1.3+i.ph)*.045,s.rotation.x=Math.sin(this.t*1.1+i.ph*2)*.03,s.rotation.y=jw(s.rotation.y,i.ry||0,6,e),i.a&&(i.a.update(e),i.hold&&(i.a.B.handL.getWorldPosition(wo),s.worldToLocal(wo),i.hold.position.set(wo.x+.02,wo.y+.17,wo.z+.1),i.hold.quaternion.copy(s.quaternion).invert().multiply(t.quaternion))),Math.random()<e*1.2&&this.w.poke(i.x+(Math.random()-.5)*.8,i.z,.35,.03,.12)}}};var Mo=512,hr=236,Zw=`${At} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,Qw=`${Et} uniform sampler2D t; uniform vec3 uTint; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; gl_FragColor = vec4(fog(pow(c.rgb / max(c.a, .01), vec3(2.2)) * uTint * .93, -vMv.z, vec3(0., 0., 1.)), c.a); }`,lh=class{constructor(e,t,i,s=12){this.e=e,this.w=t,this.b=i,this.L=[],this.t=0,this.pool=[],this.pics=[],this.bub=new or("bubble",30,{bubble:!0,tint:[.75,.95,1.05]}),e.over.add(this.bub.m),this.n=s}board(){let e=this.pool.pop();if(e)return e;let t=new mt,i=Rt("board"),s=document.createElement("canvas");s.width=Mo,s.height=hr;let a=new ss(s);a.anisotropy=8,a.colorSpace=qt,a.premultiplyAlpha=!1;let r=new Xe(new Mi(1.26,.58),new tt({vertexShader:Zw,fragmentShader:Qw,transparent:!0,uniforms:{...St(...Pt),t:{value:a},uTint:{value:new P(1,1,1)}}}));return r.position.set(0,.72,.056),r.frustumCulled=!1,t.add(i,r),this.e.scene.add(t),{g:t,m:i,f:r,tx:a,c:s.getContext("2d")}}draw(e,t,i){let s=e.c;s.clearRect(0,0,Mo,hr);let a={n:["#ffffff","#e8f4ff",tf],good:["#e9ffd9","#a9ec78","#14561a"],bad:["#ffe3df","#ffb3a8","#a02d1c"]}[i],r=s.createLinearGradient(0,0,0,hr);r.addColorStop(0,a[0]),r.addColorStop(1,a[1]),s.fillStyle=r,s.beginPath(),s.roundRect(8,8,Mo-16,hr-16,40),s.fill(),s.lineWidth=12,s.strokeStyle=i==="n"?"#ffb400":i==="good"?"#4fb52a":"#ff5a4f",s.stroke();let o=sh(s,t,Mo-64,hr-50,132);s.fillStyle=a[2],s.textAlign="center",o.L.forEach((l,c)=>s.fillText(l,Mo/2,hr/2+o.s*.31-(o.L.length-1)*o.lh/2+c*o.lh)),e.tx.needsUpdate=!0}word(e,t,i,s={}){let a=this.board();this.draw(a,e,"n"),a.g.visible=!0,a.g.scale.setScalar(.01),a.m.glow.set(0,0,0);let r={k:"word",text:e,u:a,x:(t-1)*mi,lane:t,z:i,y:0,t:0,ph:Math.random()*6,...s};return this.L.push(r),r}pic(e,t,i,s={}){let a=this.pics.pop()||cr(null,.92);a.set(e),a.visible=!1,this.e.scene.add(a);let r={k:"pic",code:e,m:a,x:(t-1)*mi,lane:t,z:i,y:.62,t:0,ph:Math.random()*6,...s};return this.L.push(r),r}mark(e,t){e.done=1,e.good=t,e.t=0,e.k==="word"?(this.draw(e.u,e.text,t?"good":"bad"),t?(this.b.stars(e.x,.9,e.z,12),this.b.confetti(e.x,.9,e.z,14,.7)):this.b.splash(e.x,e.z,14,1)):(this.b.stars(e.x,e.y,e.z,t?14:3),this.b.bubbles(e.x,e.y,e.z,6,.5))}remove(e){e.gone=1,e.k==="word"?(e.u.g.visible=!1,this.pool.push(e.u)):(this.e.scene.remove(e.m),this.pics.push(e.m))}clear(){for(let e of this.L)this.remove(e);this.L=[]}update(e,t,i){this.t+=e,this.bub.begin();for(let s of this.L){if(s.t+=e,s.z>t.position.z-.5||s.kill){this.remove(s);continue}let a=this.w.height(s.x,s.z),r=Math.min(1,s.t*2.5),o=1+2*(r-1)**3+(r-1)**2;if(s.k==="word"){let l=s.u.g,c=a-.03+Math.sin(this.t*1.6+s.ph)*.03,h=Math.max(.01,o);s.done?s.good?(c+=s.t*3.4,h=Math.max(.01,1-s.t*1.5),s.t>.66&&(s.kill=1)):(l.rotation.x=-Math.min(1.5,s.t*5),c-=s.t*.7,s.t>.9&&(s.kill=1)):l.rotation.x=-.05,l.position.set(s.x,c,s.z),l.rotation.z=Math.sin(this.t*1.3+s.ph)*.03,l.scale.setScalar(h*(s.big||1)*(s.glow&&!s.done?1.05:1));let u=!s.done&&s.glow?.1+.06*Math.sin(this.t*10):0;s.u.m.glow.set(u,u,u*.5)}else{let l=s.m,c=Math.max(.01,o),h=s.y+a+Math.sin(this.t*2+s.ph)*.06;if(s.done)if(s.good){let u=Math.min(1,s.t*2.6);s.x+=(i.x-s.x)*u*.5,s.z+=(i.z-.5-s.z)*u*.5,h+=u*.8,c=1-u*.85,u>=1&&(s.kill=1)}else c=1-s.t*2,h-=s.t*2,c<.1&&(s.kill=1);l.position.set(s.x,h,s.z),l.quaternion.copy(t.quaternion),l.scale.setScalar(Math.max(.01,c)),s.done||this.bub.put(s.x,h,s.z,0,0,0,1.16*c)}}this.L=this.L.filter(s=>!s.gone),this.bub.end()}};var It={speed:[6.3,7.3,8.3],air:3,think:1,dash:2.35,quick:.72,hold:.28,jump:5.5,dive:.98,bump:3,shellGood:5,star2:.6,star3:.85,levelGap:.55,medal:[0,.7,1.4]};var ks=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),Xt=Math.random,ur=class{constructor(e,t,i){this.a=e,this.w=t,this.b=i,this.lane=1,this.x=0,this.vx=0,this.z=0,this.y=0,this.vy=0,this.mode="swim",this.t=0,this.v=0,this.style="free",this.boost=0,this.next=null,this.on={},this.kick=0,this.trail=null,this.ghost=0,e.swim=e.swimTo=1,e.wantGog("on"),e.play("free",7,.01)}get air(){return this.mode==="jump"}get under(){return this.mode==="dive"&&this.y<-.45}side(e){let t=Math.max(0,Math.min(2,this.lane+e));if(this.mode==="gulp"||this.mode==="sink")return!1;let i=t===this.lane;return this.lane=t,i||this.on.side?.(e),!i}jump(e=1){if(e*=this.leap||1,this.mode==="jump"){this.next="jump";return}this.mode==="gulp"||this.mode==="sink"||(this.mode="jump",this.vy=It.jump*e,this.t=0,this.y=Math.max(this.y,-.1),this.b.splash(this.x,this.z+.2,16,1,0,-this.v*.7),this.w.poke(this.x,this.z+.2,.5,-.16,.8),this.a.play("leap",6,.12),this.on.jump?.())}dive(){if(this.mode==="jump"){this.vy=-7.5,this.next="dive";return}this.mode==="swim"&&(this.mode="dive",this.t=0,this.b.splash(this.x,this.z-.3,10,.8,0,-this.v*.7),this.w.poke(this.x,this.z-.3,.5,.13,.9),this.a.play("dive",8,.14),this.on.dive?.())}gulp(e=1.3){this.mode="gulp",this.t=-e,this.next=null,this.a.play("gulp",7,.12).mood("squeeze"),this.b.splash(this.x,this.z-.2,26,1.25,.1,-this.v*.5),this.w.poke(this.x,this.z,.7,-.2,1.2)}sink(){this.mode="sink",this.t=0,this.a.play("sink",2.4,.3).mood("sad")}rest(){this.a.play(this.style,0,.22).mood("normal"),this.mode="swim"}update(e,t){this.v=t,this.t+=e;let i=this.a,s=(this.lane-1)*mi+(this.off||0),a=9.5,r=(s-this.x)*a*a-this.vx*2*a*.92;this.vx+=r*e,this.x+=this.vx*e,this.z-=t*e;let o=this.w.on?this.w.height(this.x,this.z):0,l=i.size,c=o+.035*l;if(this.mode==="swim")this.y=ks(this.y,c,12,e);else if(this.mode==="jump"){if(this.vy-=14.5*e,this.y+=this.vy*e,this.y<c-.05&&this.vy<0){this.y=c-.1,this.b.splash(this.x,this.z-.4,24,1.15,0,-t*.7),this.w.poke(this.x,this.z-.3,.6,.22,1.3),this.on.land?.();let d=this.next;this.next=null,this.rest(),d==="dive"?this.dive():d==="jump"&&this.jump()}}else if(this.mode==="dive"){let d=It.dive,f=Math.min(1,this.t/d),m=Math.sin(Math.min(1,f*3.4)*Math.PI/2)*(f>.7?Math.cos((f-.7)/.3*Math.PI/2):1);this.y=c-1.06*m,Xt()<e*26&&this.b.bubbles(this.x,this.y+.1,this.z-.3,2,.35),f>=1&&(this.b.splash(this.x,this.z-.3,14,.9,0,-t*.7),this.w.poke(this.x,this.z-.3,.5,-.14,1),this.on.surface?.(),this.rest())}else this.mode==="gulp"?(this.y=ks(this.y,c-.16+.06*Math.sin(this.t*14),10,e),Xt()<e*30&&this.b.splash(this.x+(Xt()-.5)*.7,this.z-.3,3,.7,.02,-t*.5),Xt()<e*9&&this.w.poke(this.x+(Xt()-.5)*.8,this.z,.25,.1,.6),this.t>0&&this.rest()):this.mode==="party"?(this.y=ks(this.y,o-.4*l+Math.abs(Math.sin(this.t*3.4))*.1,6,e),this.turn=ks(this.turn||0,Math.PI,5,e),Xt()<e*5&&this.w.poke(this.x+(Xt()-.5)*.7,this.z+.1,.3,.08,.4)):this.mode==="sink"&&(this.y=ks(this.y,-1.45,.9,e),Xt()<e*22&&this.b.bubbles(this.x,this.y+.3,this.z-.3,2,.5));i.root.position.set(this.x,this.y,this.z);let u=Math.max(-.6,Math.min(.6,this.vx*.1));if(i.root.rotation.y=-this.vx*.055+(this.turn||0),i.roll=ks(i.roll,-u,14,e)+(this.spin||0),this.spin&&(this.spin=this.spin>6.1?0:this.spin+e*11),i.pitch=ks(i.pitch,this.mode==="jump"?Math.max(-.65,Math.min(.65,this.vy*.12)):this.mode==="dive"?this.t<.3?-.5:this.t>.68?.5:0:this.mode==="gulp"?.75:this.mode==="sink"?.35:this.mode==="party"?0:.05+Math.min(.12,this.boost*.1),11,e),this.mode==="swim"&&(i.rate=ks(i.rate,(this.style==="paddle"?8.5:5.2)+t*.32+this.boost*4,5,e)),i.update(e),this.mode==="swim"&&this.w.on){let d=Math.sin(i.t),f=Math.cos(i.t),m=l,v=.55+this.boost*.55+t*.03;for(let g of[1,-1])g*d>.15&&g*d<.55&&g*f>0&&this.hit!==g&&(this.hit=g,this.b.splash(this.x-g*.46*m,this.z-.82*m,5,.62*v+.2,.02,-t*.82),this.w.poke(this.x-g*.46*m,this.z-.82*m,.22,-.1,.5),this.on.stroke?.(g));if(this.kick+=e*(9+t*1.1),this.kick>1){this.kick-=1;let g=this.leg=-(this.leg||1),p=this.boost>.3;this.w.poke(this.x+g*(.08+.12*Xt())*m,this.z+.78*m,(.2+.08*Xt())*m,.045+.03*this.boost,.62+.3*this.boost),this.w.poke(this.x,this.z-.1,.32*m,.03,0),this.b.splash(this.x+g*.13*m,this.z+.74*m,p?6:3,(p?.78:.58)*(.8+.4*Xt()),0,-t*.8)}this.w.poke(this.x+.36*m,this.z+.3*m,.13*m,.012,e*6.5),this.w.poke(this.x-.36*m,this.z+.3*m,.13*m,.012,e*6.5)}if(this.boost>.05&&(Xt()<e*26*this.boost&&this.b.add(2,this.x+(Xt()-.5)*.9,this.y+.1+Xt()*.5,this.z+.5+Xt()*.6,0,.4,-t*.8,.05+Xt()*.08,.45,this.trail||[1,.86,.35],0,.6),Xt()<e*40*this.boost)){let d=Xt()*6.28,f=1+1.5*Xt();this.b.streak(this.x+Math.cos(d)*f,.35+Math.abs(Math.sin(d))*f*.9,this.z-1.5-5*Xt(),1.4+Xt()*1.6,t,this.trail||[.85,1,1])}this.boost=Math.max(0,this.boost-e*.7)}};var qn=n=>n.f||(n.q.includes("{}")?n.q.replace("{}",n.pic?n.names?.[n.a]||"":n.a):n.a),lf=n=>(n||"").split(/\s+/).filter(Boolean).length;var ch=n=>String(n).replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\*/g,"").replace(/\s+/g," ").trim(),Gg=n=>ch(n).replace(/^["'(]+|["').,!?…]+$/g,"");function cf(n,e){let t=(n==="coach"?"ollie":n)+"|"+ch(e),i=2166136261,s=461845907;for(let a=0;a<t.length;a++){let r=t.charCodeAt(a);i=Math.imul(i^r,16777619),s=Math.imul(s^r+a,1540483477),s^=s>>>15}return(i>>>0).toString(36)+(s>>>0).toString(36)}var bs=Math.random,Vg=(n,e,t)=>Math.max(e,Math.min(t,n)),gi=n=>n[Math.floor(bs()*n.length)],An=n=>{n=n.slice();for(let e=n.length-1;e>0;e--){let t=Math.floor(bs()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n};var eM=(n,e,t)=>Vg((n.audio.dur(e.say||e.q,e.by)+.9+t.reduce((i,s)=>i+.5+lf(s)*.3,0))*It.think*n.pace,5.6,16),tM=(n,e,t)=>{let i=Math.floor((e-t)/2.1);for(let s=0;s<i;s++)n.field.add("shell",1,e-s*2.1,{x:Math.sin(s*.42+t)*mi*.95})},ca=class{constructor(e,t={}){this.q=e,this.o=t,this.need=1}start(e){this.r=e;let t=this.q,i=An([{t:t.a,ok:1},...An(t.w).slice(0,2).map(s=>({t:s}))]);t.keep&&(i=[t.a,...t.w].sort((s,a)=>t.keep.indexOf(s)-t.keep.indexOf(a)).map(s=>({t:s,ok:s===t.a}))),this.opts=i.map(s=>t.pic?{ok:s.ok,p:s.t,t:t.names?.[s.t]||"",v:s.t}:{...s,v:s.t}),this.ok=this.opts.findIndex(s=>s.ok),this.T=eM(e,t,this.opts.map(s=>s.t||"x")),this.z=e.sw.z-this.T*e.cruise,this.t=0,this.sel=-1,this.dw=0,this.said=new Set,e.hud.banner(t,this.o.retry),e.audio.say(t.say||t.q,{who:t.by||"coach",now:1}),e.cards.show(this.opts),e.gates.put(this.z),t.by&&t.by!=="coach"&&e.friends?.data?.[t.by]&&t.by!==e.o.hero&&(this.f=e.beside(t.by,t.mood)),tM(e,e.sw.z-16,this.z+10),e.asked===0&&e.hud.tip("side","Swim under a card to hear it!")}update(e){let t=this.r,i=t.sw;this.t+=e,i.lane!==this.sel&&(this.sel=i.lane,this.dw=0),this.dw+=e,t.cards.sel=this.sel,t.gates.sel=this.sel;let s=this.opts[this.sel];this.dw>It.hold&&!this.said.has(this.sel)&&s.t&&!t.audio.busy&&this.t>1&&(this.said.add(this.sel),t.audio.say(s.t,{who:"coach",opt:1})),this.f&&(this.f.goal={x:this.f.side*1.9,d:4.4}),this.t>2.5&&this.moved===void 0&&this.dw<this.t-.1&&(this.moved=1),this.moved&&t.asked>1&&this.t>3&&t.hud.tip("tap","Sure? Tap to dash!"),t.dash&&(t.vx=It.dash),i.z<=this.z+.2&&this.end(this.sel)}end(e){let t=this.r,i=e===this.ok;t.cards.sel=-1,t.gates.sel=-1,t.gates.done(e,i),i?t.cards.burst(e):(t.cards.drop(e),t.cards.hold(this.ok)),this.opts.forEach((s,a)=>{a!==e&&t.cards.leave(a,!i&&a===this.ok?1.5:.1)}),this.f&&(t.friends.react(this.f,i?"yay":"no"),this.f.goal=null,this.f.bye=1),t.answer(this.q,i,this.t/this.T,this),this.done=!0}again(){let e=this.r;this.t=0,this.z=e.sw.z-this.T*e.cruise,e.gates.put(this.z),e.cards.show(this.opts),this.said.clear(),e.audio.say(this.q.say||this.q.q,{who:this.q.by||"coach"})}stop(){this.r.cards.u.forEach((e,t)=>this.r.cards.leave(t)),this.r.gates.on=!1;for(let e of this.r.gates.a)e.visible=!1;this.f&&(this.f.goal=null,this.f.bye=1,this.f=null)}},Hg=1.62,dr=class{constructor(e,t={}){this.need=1,this.q=e,this.o=t}start(e){this.r=e;let t=this.q,i=An(t.who.map((a,r)=>({s:a,ok:r===0})));this.ok=i.findIndex(a=>a.ok),this.T=Math.max(6.2,(e.audio.dur(t.q,t.by)+3.4+lf(t.q)*.16)*It.think*e.pace),this.t=0,e.hud.banner(t,this.o.retry),e.audio.say(t.q,{who:t.by||"coach",now:1});let s=t.who[0].ride==="raft"?1.12:1.24;this.F=i.map((a,r)=>e.friends.make({...a.s,sc:s},(r-1)*Hg,e.sw.z-40)),this.F.forEach(a=>{a.st="stay"}),e.asked===0&&e.hud.tip("side","Swim to the right friend!")}update(e){let t=this.r,i=t.sw,s=t.eng.w<t.eng.h?3.3:2.5;this.t+=e*(t.dash?2.4:1);let a=this.T-this.t,r=a>.85?s+28*Math.exp(-this.t*1.9):Math.max(.5,s*a/.85);this.F.forEach((o,l)=>{o.z=i.z-r-.5,o.x=(l-1)*Hg;let c=l===i.lane?.12:0;o.ride&&o.ride.glow.set(c,c,c*.6)}),a<=0&&this.end(i.lane)}end(e){let t=this.r,i=e===this.ok;this.F.forEach((s,a)=>{s.v0=t.v*.6,s.bye=1,t.friends.react(s,a===e?i?"yay":"no":!i&&a===this.ok?"me":"")}),t.answer(this.q,i,.8,this),this.done=!0}again(){this.t=0,this.r.audio.say(this.q.q,{who:this.q.by||"coach"})}stop(){for(let e of this.F)e.bye=1}},hh=class extends ca{start(e){let t=e.gags?.[this.q.scene];if(!t||this.o.retry){this.seen=1,super.start(e);return}this.r=e,e.audio.hush();let i=()=>e.watch(t,()=>{super.start(e),this.seen=1});e.hud.banner({q:"Watch closely!",by:"coach",call:1}),e.audio.say("Watch closely!",{who:"coach",now:1}),this.wait=1.5,this.go=i,this.seen=0}update(e){if(this.seen)return super.update(e);if(this.wait>0&&(this.wait-=e)<=0){let t=()=>{this.r.hud.banner(null),this.go()};this.r.wipe?this.r.wipe(t):t()}}again(){this.seen&&super.again()}stop(){this.seen&&super.stop()}},fr=class{constructor(e,t={}){this.q=e,this.o=t,this.paid=1}start(e){this.r=e;let t=this.q;this.got={},this.miss=0,this.t=0,this.rows=[],this.n=0,this.left=Object.entries(t.want).flatMap(([i,s])=>Array(s).fill(i)),e.hud.banner(t,this.o.retry),e.hud.order(t.want,this.got),e.audio.say(t.say||t.q,{who:t.by||"coach",now:1}),t.by&&e.friends?.data?.[t.by]&&(this.f=e.beside(t.by)),this.z=e.sw.z-Math.max(24,(e.audio.dur(t.q,t.by)*.75+1.4)*e.cruise*e.pace),this.gap=e.cruise*2.05*e.pace;for(let i=0;i<4;i++)this.row()}row(){let e=this.r,t=this.left.filter(r=>(this.got[r]||0)<this.q.want[r]);if(!t.length)return;let i=this.n%5===4?null:gi(t),s=An(this.q.no);An(i?[i,s[0],bs()<.55&&s[1]||null]:[s[0],null,s[1]||null]).forEach((r,o)=>{r?this.rows.push(e.boards.pic(r,o,this.z)):e.field.add("shell",o,this.z)}),this.z-=this.gap,this.n++}update(e){let t=this.r,i=t.sw;this.t+=e,this.f&&(this.f.goal={x:this.f.side*1.95,d:3.8});for(let a of this.rows)if(!a.done&&!a.kill&&a.z!==this.last&&Math.abs(a.z-i.z)<.7&&Math.abs(a.x-i.x)<.72&&i.y>-.6&&i.y<1.1){this.last=a.z;let r=a.code,o=this.q.want[r]||0,l=this.got[r]||0;l<o?(this.got[r]=l+1,t.boards.mark(a,!0),t.audio.sfx("collect",this.count()),t.hud.order(this.q.want,this.got,r),this.open(),t.audio.say(this.q.names[r],{who:"coach",opt:1,now:1}),t.add(2),i.a.mood("happy"),t.mood=.6):(t.boards.mark(a,!1),this.miss++,t.wrongItem(o?"Too many!":"Not that one!"))}this.rows=this.rows.filter(a=>!a.gone);let s=Object.entries(this.q.want).every(([a,r])=>(this.got[a]||0)>=r);if(s||this.miss>=3||this.n>15){this.stop(s?"yay":"no"),t.answer(this.q,s&&!this.miss,.8,this),this.done=!0;return}i.z-this.z<this.gap*3.2&&this.row()}count(){return Object.values(this.got).reduce((e,t)=>e+t,0)}open(){let e={};for(let t of this.rows)!t.done&&!t.kill&&t.z<this.r.sw.z-1&&(e[t.z]??=[]).push(t);for(let t of Object.values(e))t.length>2&&!t.some(i=>(this.got[i.code]||0)<(this.q.want[i.code]||0))&&((t.find(i=>this.q.want[i.code])||t[0]).kill=1)}revive(){let e=this.r;this.rows=[],e.hud.banner(this.q,1),e.hud.order(this.q.want,this.got),this.z=e.sw.z-26;for(let t=0;t<4;t++)this.row();this.again()}again(){this.r.audio.say(this.q.q,{who:this.q.by||"coach"})}stop(e=""){for(let t of this.rows)t.done||(t.kill=1);this.r.hud.order(null),this.f&&(this.r.friends.react(this.f,e),this.f.goal=null,this.f.bye=1)}},pr=class{constructor(e,t={}){this.paid=1,this.need=1,this.q=e,this.o=t,this.W=e.s.match(/[^\s]+/g)}start(e){this.r=e;let t=this.q;this.i=0,this.miss=0,this.t=0,e.hud.banner({q:t.cue},this.o.retry),e.hud.build(this.W,0),e.audio.say(t.cue,{who:"coach",now:1}),t.by&&t.by!==e.o.hero&&e.friends?.data?.[t.by]&&(this.f=e.beside(t.by,t.mood)),this.each=2.35*e.pace*It.think,this.left=e.audio.dur(t.cue,"coach")+1.7,this.R=[],this.row(30),this.row(37),e.hud.seen.build||(e.hud.seen.build=1,e.hud.tip("side","Swim through the words in order!"))}row(e){let t=this.i+this.R.length,i=this.W[t];if(!i)return;let s=An([...new Set([...this.W.slice(t+1,-1),...this.q.x||[]])].filter(r=>r!==i)),a=An([i,s[0]||"the",s[1]||(s[0]==="is"?"are":"is")]);this.R.push({d:e,w:i,u:a.map((r,o)=>this.r.boards.word(r,o,this.r.sw.z-e,{big:1.16}))})}update(e){let t=this.r,i=t.sw;this.t+=e,this.left-=e*(t.dash?2.6:1);let s=this.R[0];if(s){if(this.R.forEach((a,r)=>{let o=r?9.2:this.left>.5?3:Math.max(-.2,3*this.left/.5);a.d=r||this.left>.5?a.d+(o-a.d)*Math.min(1,e*3.4):Math.min(a.d,o);for(let l of a.u)l.z=i.z-a.d,l.glow=!r&&l.lane===i.lane}),this.left<=0){let a=s.u[i.lane],r=a.text===s.w;if(t.boards.mark(a,r),s.u.forEach(o=>{o!==a&&(!r&&o.text===s.w?t.boards.mark(o,!0):o.kill=1)}),this.R.shift(),this.i++,this.left=this.each,t.dash=!1,t.hud.build(this.W,this.i,!r),t.audio.say(Gg(s.w),{who:"coach",opt:1,now:1}),r?(t.audio.sfx("collect",this.i),t.add(1),i.boost=Math.max(i.boost,.35)):(this.miss++,t.wrongItem("Oops!"),this.left+=.8),this.i>=this.W.length){t.answer(Object.assign(Object.create(this.q),{f:this.q.s,fby:this.q.by,src:this.q}),this.miss===0,.8,this),t.hud.build(null),this.bye(this.miss?"no":"yay"),this.done=!0;return}this.row(16)}this.f&&(this.f.goal={x:this.f.side*2,d:5.2})}}again(){this.r.audio.say(this.q.cue,{who:"coach"})}revive(){let e=this.r;this.R=[],this.left=2.2,e.hud.banner({q:this.q.cue},1),e.hud.build(this.W,this.i),this.row(26),this.row(33),this.again()}bye(e){let t=this.f;t&&(this.r.friends.react(t,e),t.goal=null,t.bye=1,this.f=null)}stop(){for(let e of this.R)for(let t of e.u)t.kill=1;this.r.hud.build(null),this.bye("")}},So=class{constructor(e){this.L=e,this.i=-1}start(e){this.r=e,this.next()}next(){this.i++;let e=this.L[this.i],t=this.r;if(!e){this.done=!0;return}this.c=e,this.t=0;let i=this.z=t.sw.z-t.cruise*Math.max(2.9,t.audio.dur(e.q,"coach")*.85+(e.pre?t.audio.dur(e.pre,"max"):0)+1.5)*t.pace;t.hud.banner({q:e.q,by:"coach",call:1}),e.pre&&t.audio.say(e.pre,{who:"max",now:1}),t.audio.say(e.q,{who:"coach",now:!e.pre,after:e.pre?.1:0});let s=t.field;this.ob=[];let a=(o,l,c=0)=>this.ob.push(s.add(o,l,i-c)),r=(o,l,c)=>{for(let h=-2;h<=2;h++)s.add("shell",o,i-h*1.45,{y:l+c*h*h})};if(e.do==="jump"&&([0,1,2].forEach(o=>a(e.k||"log",o)),r(t.sw.lane,1.05,-.24)),e.do==="dive"&&(a("hurdle",1),r(t.sw.lane,-1.2,.13)),e.lane!=null){[0,1,2].forEach(o=>{o!==e.lane&&(a(e.k||"crab",o),a(e.k||"crab",o,1.4))});for(let o=-1;o<3;o++)s.add("shell",e.lane,i-o*1.6)}if(e.not!=null&&(a(e.k||"crab",e.not),a(e.k||"crab",e.not,1.4)),e.do==="ramp"){let o=e.at??1;a("ramp",o);for(let l=0;l<7;l++)s.add("shell",o,i-2.4-l*1.3,{y:.9+2.2*Math.sin((l+.8)/7.6*Math.PI)})}this.hit=0}update(e){let t=this.r;this.t+=e;let i=this.ob.some(s=>s.hit);this.c.do!=="ramp"&&i&&!this.hit&&(this.hit=1,t.called(this.c,!1)),t.sw.z<this.z-2.4&&(this.c.do==="ramp"?t.called(this.c,i):this.hit||t.called(this.c,!0),this.next())}again(){this.r.audio.say(this.c.q,{who:"coach"})}stop(){this.done=!0}},mr=class{constructor(e,t={}){this.L=e,this.o=t,this.i=-1}start(e){this.r=e,this.okN=0,e.hud.banner(null),this.next()}next(){this.i++;let e=this.r,t=this.L[this.i];if(!t){e.hud.beat(null),e.stroke(this.okN,this.L.length,this.o.last),this.done=!0;return}this.c=t,this.t=0,this.T=Math.max(1.9,e.audio.dur(t.q,"coach")*.8+(this.i<4?1.35:.95))*Math.max(.85,e.pace),this.did=0,e.hud.banner({q:t.q,by:"coach",call:1}),e.hud.beat(t.k,this.T,this.i<(this.o.show??5)),e.audio.say(t.q,{who:"coach",now:1}),e.want=i=>this.input(i)}input(e){if(this.did)return!0;let t=this.r,i=this.t-this.T;return e===this.c.k?(i<-.75||(this.did=Math.abs(i)<.3?2:1,this.okN++,t.pose(e),t.hud.beatEnd(this.did),t.audio.sfx("beat",this.did),t.combo++,t.hud.cheer(this.did===2?"Perfect!":"Good!",t.combo,this.did),t.add(this.did),t.sw.boost=Math.max(t.sw.boost,.5+.3*this.did)),!0):(this.did=-1,t.hud.beatEnd(0),t.audio.sfx("wrong"),t.hud.cheer(this.c.no||"Listen again!",0,0,1),t.pose(e),!0)}update(e){this.t+=e,this.t>this.T+.55&&(this.did||(this.r.hud.beatEnd(0),this.r.combo=0,this.r.hud.cheer("Too late!",0,0,1)),this.r.log.push({q:this.c,ok:this.did>0,call:1}),this.r.want=null,this.next())}again(){this.r.audio.say(this.c.q,{who:"coach"})}stop(){this.r.want=null,this.r.hud.beat(null),this.done=!0}},To=class{constructor(e="mix",t=46){this.kind=e,this.len=t}start(e){this.r=e,e.hud.fade(2.4);let t=e.field,i=e.sw.z-25,s=this.kind==="mix"?gi(["line","hop","weave","under","ramp","ducks"]):this.kind;this.z=i-this.len;let a=Math.floor(this.len/2),r=c=>i-c*2,o=Math.sin,l=Math.PI;if(s==="line"){let c=Math.floor(bs()*3);for(let h=0;h<a;h++){if(h%7===6){c=Vg(c+gi([-1,1]),0,2);continue}t.add("shell",c,r(h))}}if(s==="weave"){let c=gi([1,-1]);for(let h=0;h<a;h++)t.add("shell",1,r(h),{x:o(h*.5)*mi*c});for(let h=1;h<4;h++)t.add(gi(["ball","float","flamingo"]),1,i-h*12.6+3,{x:-o((h*6.3-1.5)*.5)*mi*c})}if(s==="hop"){e.first<9&&e.hud.tip("up","Swipe up to jump!");for(let c=0;c<3;c++){let h=i-8-c*15,u=Math.floor(bs()*3);[0,1,2].forEach(d=>{(c===2||d!==(u+1)%3)&&t.add("log",d,h)});for(let d=-2;d<=2;d++)t.add("shell",u,h-d*1.5,{y:1.05-d*d*.24});for(let d=0;d<3;d++)t.add("shell",u,h-5.4-d*1.7)}}if(s==="under"){e.hud.tip("dive","Swipe down to dive!");for(let c=0;c<2;c++){let h=i-9-c*20,u=Math.floor(bs()*3);t.add("hurdle",1,h);for(let d=-2;d<=2;d++)t.add("shell",u,h-d*1.35,{y:-1.2+d*d*.13});for(let d=0;d<4;d++)t.add("shell",u,h-6.5-d*1.7)}}if(s==="ramp"){let c=Math.floor(bs()*3),h=i-10;t.add("ramp",c,h);for(let d=0;d<9;d++)t.add("shell",c,h-2.2-d*1.25,{y:.9+2.35*o((d+.8)/9.6*l)});t.add("pearl",c,h-7.2,{y:3.55});let u=(c+1)%3;for(let d=0;d<4;d++)t.add("arrow",u,h-20-d*3);for(let d=0;d<6;d++)t.add("shell",u,h-21.5-d*2.4)}if(s==="ducks")for(let c=0;c<4;c++){let h=Math.floor(bs()*3),u=i-6-c*11;[0,1,2].forEach(d=>{d!==h&&t.add(gi(["duck","duck","flamingo","ball"]),d,u+bs()*1.5)});for(let d=-1;d<3;d++)t.add("shell",h,u-d*1.8)}}update(){this.r.sw.z<this.z+14&&(this.done=!0)}stop(){this.done=!0}},Ao=class{start(e){this.r=e,this.z=e.sw.z-60,e.finishAt(this.z),e.hud.fade(1.6),e.audio.say(e.race?"Swim to the finish line!":gi(["Here comes the finish line!","Swim to the finish line!"]),{who:"coach",after:1.2});for(let t=0;t<3;t++)for(let i=0;i<9;i++)e.field.add("shell",t,e.sw.z-26-i*3.1);e.sw.boost=1}update(){let e=this.r;e.vx=1.35,e.sw.z<this.z&&(this.done=!0,e.finish())}stop(){}};var Wg=(n,e,t)=>Math.max(e,Math.min(t,n)),Zt=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),iM=["Great!","Awesome!","Nice one!","Super!","Well done!","You got it!"],nM=["Splash-tastic!","Amazing!","Unstoppable!","Fin-tastic!"],sM=["Nice!","Yes!","Good listening!"],hf=class{constructor(e){this.c=e,this.p=new P(0,3,8),this.l=new P,this.fov=60,this.shake=0,this.kick=0,this.roll=0,this.dip=0,this.t=0}chase(e,t,i,s){this.t+=t;let a=Wg((1.25-i.w/i.h)/.7,0,1),r=2.55+.75*a,o=4.35+1.35*a,l=54+14*a;this.dip=Zt(this.dip,e.mode==="dive"?1:e.mode==="sink"?2:0,6,t),this.kick=Zt(this.kick,e.boost>.3?1:0,5,t);let c=r-this.dip*.95+Math.max(0,e.y)*.35,h=e.x*.66,u=e.z+o+this.kick*.35;this.p.x=s?h:Zt(this.p.x,h,8,t),this.p.y=s?c:Zt(this.p.y,c,7,t),this.p.z=u,this.l.x=s?e.x*.74:Zt(this.l.x,e.x*.74,9,t),this.l.y=Zt(this.l.y,.25+.75*a+Math.max(0,e.y)*.25-this.dip*.35,s?99:7,t),this.l.z=e.z-4.8,this.fov=l+this.kick*9,this.roll=Zt(this.roll,-e.vx*.008,8,t),this.put(t)}party(e,t,i){this.t+=t;let s=Wg((1.25-i.w/i.h)/.7,0,1),a=e.a.size,r=3+a*1+s*1.5,o=1.45*(1-s);this.p.x=Zt(this.p.x,e.x+o*.8,4,t),this.p.y=Zt(this.p.y,.95+a*.25+s*.3,4,t),this.p.z=Zt(this.p.z,e.z+r,4,t),this.l.x=Zt(this.l.x,e.x+o,4,t),this.l.y=Zt(this.l.y,.42*a-s*1.35,4,t),this.l.z=Zt(this.l.z,e.z,6,t),this.fov=Zt(this.fov,46+s*8,4,t),this.roll=Zt(this.roll,0,8,t),this.put(t)}put(e){let t=this.c,i=this.shake;this.shake=Math.max(0,this.shake-e*1.9),t.position.copy(this.p),i>0&&(t.position.x+=Math.sin(this.t*61)*i*.13,t.position.y+=Math.sin(this.t*73)*i*.1),t.up.set(Math.sin(this.roll),Math.cos(this.roll),0),t.lookAt(this.l),Math.abs(t.fov-this.fov)>.01&&(t.fov=this.fov,t.updateProjectionMatrix())}},uh=class{constructor(e,t){this.b=t,this.a=[0,1,2].map(i=>{let s=Rt("arch"+i);return s.visible=!1,s.position.x=(i-1)*mi,e.scene.add(s),s}),this.on=!1,this.sel=-1}put(e){this.on=!0,this.t=0,this.st=0;for(let t of this.a)t.position.z=e,t.visible=!0,t.scale.setScalar(.01),t.glow.set(0,0,0)}done(e,t){this.st=1,this.t=0;let i=this.a[e].position;if(t){this.a[e].glow.set(.9,.7,.15);for(let s of[1,-1])this.b.confetti(i.x+s*.7,1,i.z-1.5,26,1.1);this.b.stars(i.x,1.2,i.z-2,18,[1,.85,.3],-4),this.b.flash(i.x,1.05,i.z-1.6,1.7,[1,.86,.35],-5)}}update(e,t,i){if(this.on){this.t+=e;for(let[s,a]of this.a.entries()){let r=this.st?1:Math.min(1,this.t*1.3);if(a.scale.setScalar(r*(this.sel===s&&!this.st?1.07+.03*Math.sin(this.t*9):1)),a.position.y=i(a.position.x,a.position.z)+.02,!this.st){let o=this.sel===s?.16:0;a.glow.x+=(o-a.glow.x)*.2,a.glow.y=a.glow.x,a.glow.z=a.glow.x*.6}a.position.z>t.position.z+1&&(a.visible=!1)}this.a.some(s=>s.visible)||(this.on=!1)}}},dh=class{constructor(e,t){Xf(this,"touch",{get:e=>{let t=e.k==="pearl";this.add(t?10:1),this.ring=this.t-(this.lt||-9)<1.1?(this.ring||0)+1:0,this.lt=this.t,this.audio.sfx(t?"pearl":"shell",this.ring),this.cur?.saw?.("shell");{let i=t?[1,.75,.95]:[1,.85,.3];this.bits.flash(e.x,e.y+.12,e.z-.25,t?.85:.42,i,-this.v*.9),this.bits.stars(e.x,e.y+.12,e.z-.3,t?16:4,i,-this.v*.9)}},use:e=>{let t=this.sw;e.k==="ramp"?(t.jump(1.62),t.boost=1,this.v=this.cruise*1.45,this.audio.sfx("ramp")):(t.boost=Math.max(t.boost,1.1),this.v=this.cruise*1.7,this.audio.sfx("dash"))},hit:e=>{let t=this.sw;if(this.blocked())return;this.rig.shake=.8,this.v*=.35;let i=this.perk.soft?0:Math.min(this.shells,It.bump);this.add(-i),this.audio.sfx("bump"),t.a.flash.value.set(1.2,.5,.4),t.a.mood("squeeze"),this.mood=.7,this.bits.pow(t.x,.55,t.z-.75,.72,-this.v),this.bits.splash(t.x,t.z-.5,20,1.15,0,-2);for(let s=0;s<i;s++)this.bits.stars(t.x,.5,t.z,3,[1,.85,.3],-this.v*.6);this.hud.cheer("Oops!",0,0,1),this.race?.bump?.(e)},clear:()=>this.audio.sfx("clear")});Object.assign(this,e),this.o=t;let i=this.sw=new ur(t.actor,this.water,this.bits);i.style=t.style||"free",t.actor.play(i.style,7,.01),t.actor.mood("normal"),this.rig=new hf(this.eng.cam),this.cruise=t.speed||It.speed[0],this.pace=t.pace||1,this.v=0,this.vx=1,this.air=this.maxAir=t.air||It.air,this.shells=0,this.combo=0,this.best=0,this.asked=0,this.right=0,this.first=0,this.missed=[],this.log=[],this.t=0,this.phase="ready",this.dash=!1,this.q=t.segs.slice(),this.total=t.segs.length,this.cur=null,this.sunk=0,this.hud.reset(this),this.perk=t.perk||{},i.magnet=!!this.perk.magnet,this.safe=0,this.fin=Rt("finish"),this.fin.visible=!1,this.eng.scene.add(this.fin),this.side=1;let s=this.audio,a=()=>{s.sfx("splash"),this.rig.shake=Math.max(this.rig.shake,.22)};i.on={side:()=>s.sfx("swish"),jump:()=>s.sfx("leap"),land:a,dive:()=>s.sfx("dive"),surface:()=>s.sfx("up"),stroke:r=>s.sfx("stroke",r)}}input(e){if(this.phase==="watch"){e==="tap"&&this.theater?.tap();return}if(this.phase!=="go")return;let t=this.sw;this.race?.input(e)||this.want&&this.want(e)||(e==="left"||e==="right"?(t.side(e==="left"?-1:1)&&this.cur?.saw?.("side"),this.hud.used("side")):e==="up"?(t.jump(),this.hud.used("up"),this.cur?.saw?.("up")):e==="dive"?(t.dive(),this.hud.used("dive"),this.cur?.saw?.("dive")):e==="tap"&&this.cur?.need&&!this.dash&&this.cur.t>.6&&(this.dash=!0,t.boost=Math.max(t.boost,1),this.audio.sfx("dash"),this.hud.used("tap")))}begin(e){this.phase="ready",this.cd=this.race?4.2:2.3,this.cn=9,this.t=0,this.onGo=e,this.race?this.audio.say("On your marks! Get set!",{who:"flap",now:1}):this.audio.say("Ready? Set?",{who:"coach",now:1})}go(){this.phase="go",this.v=this.cruise*1.4,this.sw.boost=.9,this.perk.ring&&this.guard(14),this.next()}guard(e){this.gm||(this.gm=Rt("float"),this.eng.scene.add(this.gm)),this.gm.visible=!0,this.safe=e,this.audio.sfx("item")}blocked(){return this.safe>0?(this.safe=0,this.gm.visible=!1,this.audio.sfx("pop"),this.hud.cheer("Safe!",0,0),this.bits.stars(this.sw.x,.4,this.sw.z,18),!0):!1}next(){this.cur=this.q.shift()||null,this.vx=1,this.dash=!1,this.want=null,this.cur&&(this.cur.q&&this.asked++,this.cur.start(this),this.cur.q&&this.asked===1&&(this.asked=1),this.hud.progress(1-(this.q.length+1)/(this.total+1)))}again(){this.phase==="go"&&this.cur?.again?.()}beside(e,t){this.side=-this.side;let i=this.friends.make({c:e,ride:e==="bean"?"duck":"ring2",pose:e==="bean"?"sit":"float",mood:t,sc:1.05},this.side*2.1,this.sw.z-26);return i.side=this.side,i.ry=-this.side*.5,i.goal={x:this.side*1.95,d:4.4},i.a.say(this.audio.dur("",e)||2.6),i}answer(e,t,i,s){let a=!!s.o.retry,r=this.sw;if(this.log.push({q:e.src||e,ok:t,tm:i,retry:a}),this.hud.answer(e,t,qn(e)),this.dash=!1,t){this.right++,a||this.first++,this.combo++,this.best=Math.max(this.best,this.combo);let o=i<It.quick,l=this.combo>=3,c=It.shellGood+Math.min(5,this.combo)+(o?3:0)+(this.perk.lucky?2:0);r.boost=this.perk.dash?2.1:1.5,this.v=Math.max(this.v,this.cruise*1.8),r.spin=.01,this.add(c),r.a.mood("happy"),this.mood=1.6,this.audio.sfx("right",this.combo),this.hud.cheer(l?gi(nM):o?"Quick!":gi(iM),this.combo,c),this.audio.say(qn(e),{who:e.fby||"coach",after:.35,now:1}),this.rig.shake=.25,this.crowd=1}else{this.combo=0,s.paid?(this.v*=.8,r.a.mood("sad"),this.mood=1.4):(this.v*=.45,this.gulp(1.35)),this.audio.say(qn(e),{who:e.fby||"coach",after:.7,now:1});let o=e.src||e;if(this.missed.includes(o)||this.missed.push(o),!a&&this.q.length){let l=new s.constructor(o,{retry:1});this.q.splice(Math.min(2,this.q.length-1),0,l)}}this.audio.hot?.(Math.min(1,this.combo/3)),this.race?.answer(t,i),this.o.onAnswer?.(e.src||e,t,i,a)}gulp(e){this.air--,this.sw.gulp(e),this.rig.shake=1,this.audio.sfx("wrong"),this.hud.air(this.air,this.maxAir),this.hud.oops(),this.air<=0&&(this.sinking=.9)}wrongItem(e){this.combo=0,this.v*=.6,this.gulp(.7),this.hud.cheer(e,0,0,1)}called(e,t){this.log.push({q:e,ok:t,call:1}),t?(this.audio.sfx("nice"),this.add(2),this.hud.cheer(gi(sM),0,2)):this.hud.cheer(e.no||"Listen!",0,0,1)}pose(e){let t=this.sw;e==="left"||e==="right"?(t.reach=e==="left"?-1:1,t.a.t=e==="left"?0:Math.PI,this.bits.splash(t.x+t.reach*.5,t.z-.8,16,1.1,0,-this.v*.6),this.water.poke(t.x+t.reach*.45,t.z-.8,.4,-.16,.9)):e==="up"?t.jump(.8):e==="dive"?t.dive():(t.boost=Math.max(t.boost,.9),this.bits.splash(t.x,t.z+.8,22,1.2,0,-this.v*.5),this.water.poke(t.x,t.z+.8,.5,.2,1.1))}stroke(e,t,i){e/t>=.5&&this.o.learn&&i?(this.sw.style=this.o.learn,this.sw.a.play(this.o.learn,7,.3),this.hud.cheer(this.o.learnName||"Freestyle!",0,10),this.add(10),this.audio.sfx("level"),this.sw.boost=2,this.crowd=2):e/t>=.7&&(this.hud.cheer("Great swimming!",0,5),this.add(5)),this.log.push({st:1,ok:e/t>=.7})}add(e){this.shells=Math.max(0,this.shells+e),this.hud.shells(this.shells)}finishAt(e){this.fin.position.set(0,0,e),this.fin.visible=!0}finish(){this.phase="end",this.t=0,this.crowd=3;for(let e=-2;e<=2;e++)this.bits.confetti(e*1.2,2.5,this.sw.z-5,50,1.4);this.audio.sfx("finish"),this.hud.cheer(this.race?this.race.place():"Finish!",0,0),this.hud.progress(1),this.sw.a.mood("happy"),this.hud.banner(null),this.o.onFinish?.(this)}watch(e,t){this.phase="watch",this.field.clear(),this.boards.clear(),this.friends.clear(),this.sw.a.root.visible=!1,this.race?.P.forEach(s=>{s.a.root.visible=!1}),this.hud.show(!1);let i=this.theater;i.open(this.sw.z-9),i.run(e,()=>{let s=()=>{i.close(),this.sw.a.root.visible=!0,this.race?.P.forEach(a=>{a.a.root.visible=!0}),this.hud.show(!0),this.phase="go",this.t=0,this.rig.chase(this.sw,.016,this.eng,1),t?.()};this.wipe?this.wipe(s):s()})}update(e){if(this.phase==="watch"){this.theater.update(e);return}this.t+=e;let t=this.sw,i=this.audio,s=this.eng.cam;if(this.phase==="ready"&&this.cd>0){this.cd-=e;let r=this.race?Math.ceil(this.cd):0;r!==this.cn&&r>0&&r<4&&(this.cn=r,this.hud.cheer(String(r),0,0),i.sfx("count")),this.cd<=0&&(this.hud.cheer(this.race?"Go!":"Swim!",0,0),i.sfx("whistle"),i.say(this.race?"Go!":"Swim!",{who:this.race?"flap":"coach",now:1}),this.go(),this.onGo?.())}if(this.phase==="go"&&this.cur&&(this.cur.update(e),this.cur?.done&&this.phase==="go"&&this.next()),this.sinking>0&&(this.sinking-=e)<=0&&(this.sinking=0,this.phase="sink",t.sink(),this.under=0,this.sunk++,i.sfx("sink"),i.hush?.(),this.cur?.stop?.(),this.hud.banner(null)),this.phase==="sink"){if(this.under+=e,this.under>.7&&!this.res&&this.o.hero!=="ollie"&&this.friends.data?.ollie){let r=t.x>0?-1:1,o=this.res=this.friends.make({c:"ollie",ride:"ring2",pose:"float",mood:"wow",sc:1.1},r*2.2,t.z-9);o.ry=-r*.7,o.goal={x:t.x+r*1.05,d:1}}if(this.under>1.5&&!this.up&&(this.up=1,i.sfx("rescue"),i.say("Hold on! I got you!",{who:"ollie",now:1}),this.hud.cheer("Hold on!",0,0)),this.under>2.7){this.phase="go",this.up=0,this.res&&(this.friends.react(this.res,"yay"),this.res.goal=null,this.res.bye=1,this.res=null),this.air=this.maxAir,this.hud.air(this.air,this.maxAir),t.mode="swim",t.jump(1.05),t.a.mood("wow"),this.mood=1,t.boost=.8,this.v=this.cruise;let r=this.cur;r&&!r.done&&(r.revive?r.revive():r.again&&r.need?r.again():this.next())}}let a=this.phase==="go"?this.cruise*this.vx*(t.boost>.3?1.38:1)*(t.mode==="gulp"?.5:1)*(this.race?.drag??1):this.phase==="end"?Math.max(0,5-this.t*2.2):this.phase==="sink"?.6:0;if(this.v=Zt(this.v,a,this.v>a?2.6:3.4,e),t.update(e,this.v),this.mood>0&&(this.mood-=e)<=0&&t.a.mood("normal"),this.phase==="end"&&this.t>1&&t.mode!=="party"&&(t.mode="party",t.boost=0,t.a.swimTo=0,t.a.play("cheer",6,.3).mood("happy"),this.bits.splash(t.x,t.z,40,1.4),this.water.poke(t.x,t.z,.7,.25,1.3),this.audio.sfx("leap")),this.safe>0){this.safe-=e,this.safe<=0&&(this.gm.visible=!1);let r=this.safe<2?.6+.4*Math.sin(this.t*14):1;this.gm.position.set(t.x,t.y+.06,t.z-.05),this.gm.rotation.y+=e*3,this.gm.scale.setScalar(1.12*t.a.size*Math.max(.1,r)),this.gm.glow.set(.25,.22,.08)}this.field.update(e,t,s,this.touch),this.boards.update(e,s,t),this.race?.update(e);for(let r of this.friends.L.slice())r.goal?(r.x=Zt(r.x,r.goal.x,3,e),r.z=t.z-Zt(t.z-r.z,r.goal.d,2.6,e)):r.bye&&(r.v0=(r.v0??this.v*.55)*Math.exp(-e*1.4),r.z-=r.v0*e,r.z>s.position.z+.6&&this.friends.remove(r));this.friends.update(e,s),this.gates.update(e,s,(r,o)=>this.water.height(r,o)),t.mode==="party"?this.rig.party(t,e,this.eng):this.rig.chase(t,e,this.eng,this.t<e*1.5&&this.phase==="ready"),this.cards.top=this.hud.bottom,this.cards.update(e,this.cards.sel??-1,s,this.v),this.track.update(t.z,this.v,e),this.eng.focus.set(t.x*.5,0,t.z-2.5),this.eng.boost=Zt(this.eng.boost,t.boost>.3&&this.phase==="go"?this.cur?.q&&!this.dash?.06:.5:0,8,e),this.crowd=Zt(this.crowd||0,0,.8,e),this.onCheer?.(.3+this.crowd)}dispose(){this.cur?.stop?.(),this.eng.scene.remove(this.fin,this.sw.a.root),this.gm&&this.eng.scene.remove(this.gm),this.phase="gone",this.field.clear(),this.boards.clear(),this.friends.clear(),this.race?.dispose();for(let e of this.cards.u)e.st="off",e.root.visible=!1;for(let e of this.gates.a)e.visible=!1;this.gates.on=!1,this.eng.boost=0}};var dn={"hot dog":"1f32d",milk:"1f95b",hamburger:"1f354",fries:"1f35f",pizza:"1f355","ice cream":"1f366",cake:"1f370","birthday cake":"1f382",candle:"1f56f-fe0f",balloon:"1f388",cookie:"1f36a",donut:"1f369",candy:"1f36c",lollipop:"1f36d",chocolate:"1f36b",apple:"1f34e",banana:"1f34c",orange:"1f34a",lemon:"1f34b",grapes:"1f347",strawberry:"1f353",watermelon:"1f349",peach:"1f351",pineapple:"1f34d",tomato:"1f345",carrot:"1f955",corn:"1f33d",broccoli:"1f966",potato:"1f954",egg:"1f95a",bread:"1f35e",cheese:"1f9c0",sandwich:"1f96a",soup:"1f372",noodles:"1f35c",rice:"1f35a",fish:"1f41f",shrimp:"1f990",juice:"1f9c3",tea:"1f375",goggles:"1f97d",sunscreen:"1f9f4","flip-flops":"1fa74",swimsuit:"1fa71",shorts:"1fa73",cap:"1f9e2",sunglasses:"1f576-fe0f",umbrella:"2602-fe0f","swim ring":"1f6df",backpack:"1f392",shower:"1f6bf",soap:"1f9fc",key:"1f511","alarm clock":"23f0",stopwatch:"23f1-fe0f",book:"1f4d6",trophy:"1f3c6",medal:"1f3c5",gloves:"1f9e4",scarf:"1f9e3",coat:"1f9e5",skis:"1f3bf",snowman:"26c4",bed:"1f6cf-fe0f",toothbrush:"1faa5",ball:"26bd",bike:"1f6b2",kite:"1fa81",drum:"1f941",guitar:"1f3b8",phone:"1f4f1",camera:"1f4f7",pencil:"270f-fe0f",scissors:"2702-fe0f",hammer:"1f528",box:"1f4e6",gift:"1f381",chair:"1fa91",door:"1f6aa",ladder:"1fa9c",socks:"1f9e6",hat:"1f3a9",bell:"1f514",map:"1f5fa-fe0f",duck:"1f986",frog:"1f438",dolphin:"1f42c",whale:"1f433",shark:"1f988",octopus:"1f419",crab:"1f980",turtle:"1f422",seal:"1f9ad",penguin:"1f427",bird:"1f426",bee:"1f41d",snail:"1f40c",rabbit:"1f430",cat:"1f431",dog:"1f436",elephant:"1f418",bat:"1f987",sun:"2600-fe0f",cloud:"2601-fe0f",rain:"1f327-fe0f",snowflake:"2744-fe0f",moon:"1f319",star:"2b50",rainbow:"1f308",boat:"26f5",bus:"1f68c",car:"1f697",train:"1f686",plane:"2708-fe0f",house:"1f3e0",school:"1f3eb",hospital:"1f3e5",tooth:"1f9b7",ear:"1f442",nose:"1f443",hand:"270b",foot:"1f9b6",leg:"1f9b5",brain:"1f9e0",flower:"1f33b",tree:"1f333",fire:"1f525"};var uf=(n,e,t)=>Math.max(e,Math.min(t,n)),fh=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),Ds=.385,aM=n=>n.split(/\s+/).length,rM=n=>n*n*(3-2*n),ph=class{constructor(e){Object.assign(this,e),this.on=!1,this.A={},this.P={},this.t=0,this.p=new P,this.l=new P,this.p0=new P,this.l0=new P,this.p1=new P,this.l1=new P,this.f0=this.f1=this.fov=45,this.ck=1,this.cT=1,this.v=new P}get port(){return uf((1.25-this.eng.w/this.eng.h)/.7,0,1)}get kx(){return 1-.34*this.port}open(e=0,t=!0){this.on=!0,this.z=e,this.dock||(this.dock=Rt("dock"),this.eng.scene.add(this.dock)),this.dock.visible=t,this.dock.position.set(0,0,e),this.shSize=this.eng.shSize,this.eng.shSize=6}close(){for(let e of Object.keys(this.A))this.drop(e);for(let e of Object.keys(this.P))this.unprop(e);this.dock&&(this.dock.visible=!1),this.g=null,this.on=!1,this.shSize&&(this.eng.shSize=this.shSize),this.ui.sub(null)}run(e,t){this.end=t,this.skipNow=!1,this.g=typeof e=="function"?e(this):this.lines(e)}skip(){if(!this.g)return;this.g=null,this.audio.hush(),this.ui.sub(null);let e=this.end;this.end=null,e?.()}tap(){this.tapped=!0}cast(e){for(let[t,[i,s,a={}]]of Object.entries(e))this.enter(t,i,s,a)}enter(e,t,i,s={}){let a=this.A[e];if(!a){let r=this.friends.actor(e);this.eng.scene.add(r.root),a=this.A[e]={a:r,n:e}}return Object.assign(a,{x:t*this.kx,z:i,y:s.y||0,ry:s.ry||0,st:s.st||"stand",vy:0,vx:0,vz:0,tilt:0}),a.a.root.visible=!0,a.a.play(s.pose||"idle",s.rate||4.5,.01).mood(s.mood||"normal"),a.base=s.pose||"idle",a.a.wantGog(s.gog===void 0?"up":s.gog),s.cap&&a.a.cap(s.cap),s.hold&&this.hold(e,s.hold),a.a.root.rotation.y=Math.PI+a.ry,a}drop(e){let t=this.A[e];t&&(this.hold(e,null),this.eng.scene.remove(t.a.root),this.friends.free[e].push(t.a),delete this.A[e])}hold(e,t){let i=this.A[e];i.h&&(this.eng.scene.remove(i.h),i.h=null),t&&(i.h=cr(dn[t],.5*i.a.size),this.eng.scene.add(i.h))}prop(e,t,i,s,a,r=0,o=1){this.unprop(e);let l=!!dn[t]&&!["banana","ball"].includes(t),c=l?cr(dn[t],.5):Rt(t,{two:t==="shade"});return c.isPic=l,c.position.set(i*this.kx,Ds+s,this.z+a),c.rotation.y=r,c.scale.setScalar(o),this.eng.scene.add(c),this.P[e]=c}unprop(e){this.P[e]&&(this.eng.scene.remove(this.P[e]),delete this.P[e])}pose(e,t,i=4.5,s=.2){let a=this.A[e];return a.a.play(t,i,s),a.base=t,this}mood(e,t){return this.A[e].a.mood(t),this}face(e,t){let i=this.A[e],s=this.A[t];return i.ry=typeof t=="number"?t:uf(Math.atan2(s.x-i.x,s.z-i.z),-1.25,1.25),this}*wait(e){let t=0;for(;t<e;)t+=yield}*walk(e,t,i,s=1.2,a){let r=this.A[e],o=r.x,l=r.z,c=t*this.kx,h=r.base;r.ry=Math.atan2(c-o,i-l)+(a?Math.PI:0),r.ry>Math.PI&&(r.ry-=2*Math.PI),r.a.play("walk",9/Math.max(.6,s)*Math.hypot(c-o,i-l)*.9+3,.15);let u=0;for(;u<s;){let d=u/s;r.x=o+(c-o)*d,r.z=l+(i-l)*d,u+=yield}r.x=c,r.z=i,r.ry=0,r.a.play(h==="walk"?"idle":h,4.5,.2)}*hop(e,t=2.4){let i=this.A[e];for(i.st="hop",i.vy=t,this.audio.sfx("hop");i.st==="hop";)yield}*leapIn(e,t=null,i=2.75,s=3.6,a=!1){let r=this.A[e],o=(s+Math.sqrt(s*s+20*(Ds+.2)))/10;for(r.st="air",r.vy=s,r.vx=((t===null?r.x/this.kx:t)*this.kx-r.x)/o,r.vz=(i-r.z)/o,r.sinks=a,this.audio.sfx("leap");r.st==="air";)yield}*fly(e,t,i,s,a=.8,r=1){let o=this.P[e],l=o.position.clone(),c=new P(t*this.kx,Ds+i,this.z+s),h=0;for(;h<a;){let u=h/a;o.position.lerpVectors(l,c,u),o.position.y+=Math.sin(u*Math.PI)*r,o.isPic||(o.rotation.x+=.1),h+=yield}o.position.copy(c)}cam(e,t=0){let i=this.port,s=this.z,a,r,o;if(Array.isArray(e))a=[e[0],e[1],s+e[2]],r=[e[3],e[4],s+e[5]],o=e[6]+14*i;else if(e==="wide")a=[0,1.75+.3*i,s+5.6+1.5*i],r=[0,.98-.1*i,s],o=44+17*i;else if(e==="pool")a=[1.1,1.35,s+6.6+.6*i],r=[0,.45,s+1.2],o=46+16*i;else{let l=e.split("+").map(p=>this.A[p]).filter(Boolean),c=l.reduce((p,x)=>p+x.x,0)/l.length,h=l.reduce((p,x)=>p+x.z,0)/l.length,u=Math.max(...l.map(p=>p.a.size)),d=Math.max(...l.map(p=>Math.abs(p.x-c))),f=l.every(p=>p.st==="water"||p.st==="sunk"),m=f?.35:Ds+u*.92,v=(1.55+u*1.25)*(1+.22*i)+d*(1.5+1.6*i),g=c>.1?-1:1;a=[c+g*.42*(1-.5*i),m+.12,s+h+v],r=[c,m-.1-.1*i,s+h],o=38+12*i}return this.focusOn=typeof e=="string"&&this.A[e.split("+")[0]]?e.split("+"):null,t||(this.snapX=1),this.p0.copy(this.p),this.l0.copy(this.l),this.f0=this.fov,this.p1.set(...a),this.l1.set(...r),this.f1=o,this.ck=t?0:1,this.cT=t||1,this.drift=0,t||(this.p.copy(this.p1),this.l.copy(this.l1),this.fov=o),this}spread(){let e=this.focusOn;for(let i of Object.values(this.A))i.tx=i.x,i.tz=i.z;if(!e)return;let t=this.A[e[0]];if(!(!t||t.st==="water"||t.st==="sunk"||e.length>1))for(let i of[-1,1]){let s=0;for(let a of Object.values(this.A).filter(r=>r!==t&&r.st==="stand"&&(r.x<t.x?-1:1)===i).sort((r,o)=>Math.abs(r.x-t.x)-Math.abs(o.x-t.x))){let r=.6+.34*(t.a.size+a.a.size)/2+.12*this.port+s*.72;Math.abs(a.x-t.x)<r&&(a.tx=t.x+i*r,a.tz=Math.min(a.z,Math.max(-1.35,t.z-.35-s*.25-Math.max(0,a.a.size-t.a.size)*1.5*(1-this.port)))),s++}}}*say(e,t,i={}){let s=this.A[e];(i.cam!==void 0?i.cam:s&&s.st!=="sunk")&&this.cam(i.cam||e,i.ct??0),s&&(i.mood&&s.a.mood(i.mood),i.look?this.face(e,i.look):s.st==="stand"&&!i.keep&&(s.ry=0),s.st==="stand"&&s.a.play(i.pose||"talk",4.5,.2));for(let[o,l]of Object.entries(this.A))o!==e&&l.st==="stand"&&s&&!i.keep&&(l.ry=uf(Math.atan2(s.x-l.x,1.1),-.9,.9));this.ui.sub(e,t),this.audio.say(t,{who:e,now:1});let a=Math.max(this.audio.dur(t,e),this.audio.on?0:.7+aM(t)*.36);s&&s.a.say(a),this.tapped=!1;let r=0;for(;r<a+(i.after??.45)&&!(this.tapped&&r>.25);)r+=yield;this.tapped&&this.audio.hush(),this.tapped=!1,s&&(s.a.talk=0,s.st==="stand"&&s.a.play(i.then||s.base||"idle",4.5,.25),i.mood&&!i.stay&&s.a.mood("normal"))}*lines(e){for(let t of e)Array.isArray(t)?yield*this.say(...t):(t.cast&&this.cast(t.cast),t.cam&&this.cam(t.cam,t.ct||0),t.do&&(yield*t.do(this)),t.wait&&(yield*this.wait(t.wait)))}update(e){if(this.t+=e,this.g&&(this.first!==this.g?(this.first=this.g).next():this.g.next(e)).done&&this.g){this.g=null,this.ui.sub(null);let r=this.end;if(this.end=null,r?.(),!this.on)return}let t=Math.sin(this.t*1.4)*.018;this.dock&&(this.dock.position.y=t,this.dock.rotation.z=Math.sin(this.t*1.1)*.004),this.spread();for(let a of Object.values(this.A)){let r=a.a,o=this.water.on?this.water.height(a.x,this.z+a.z):0;if(a.st==="hop")a.vy-=10*e,a.y+=a.vy*e,a.y<=0&&(a.y=0,a.st="stand",r.squash=.16);else if(a.st==="air"&&(a.vy-=10*e,a.x+=a.vx*e,a.z+=a.vz*e,a.y+=a.vy*e,a.y+Ds<-.15&&a.vy<0)){a.st=a.sinks?"sunk":"water";let u=r.size>1.2?1.9:1.25;this.bits.splash(a.x,this.z+a.z,u>1.5?70:40,u),this.water.poke(a.x,this.z+a.z,.9*u,-.42,1.6),this.shake=u>1.5?.9:.4,this.audio.sfx(u>1.5?"bigsplash":"splash"),r.play(a.sinks?"sink":"float",a.sinks?2.4:5,.2),a.base="float"}if(a.st==="water"){let u=o-.56*r.size+Math.sin(this.t*2+a.x*3)*.03;a.y=fh(a.y,u-Ds,6,e),a.ry=fh(a.ry,0,3,e),a.tilt=fh(a.tilt,0,5,e),Math.random()<e*3&&this.water.poke(a.x+(Math.random()-.5)*.6,this.z+a.z,.3,.05,.2)}a.st==="sunk"&&(a.y=fh(a.y,-2.1-Ds,1.1,e),Math.random()<e*16&&this.bits.bubbles(a.x,-.35,this.z+a.z,2,.4),Math.random()<e*8&&this.water.poke(a.x+(Math.random()-.5)*.4,this.z+a.z,.22,.1,.5));let l=r.root,c=this.snapX||a.st!=="stand"?1:Math.min(1,e*7);a.ox=a.st==="stand"?(a.ox||0)+(a.tx-a.x-(a.ox||0))*c:0,a.oz=a.st==="stand"?(a.oz||0)+(a.tz-a.z-(a.oz||0))*c:0,l.position.set(a.x+a.ox,Ds+a.y+(a.st==="stand"||a.st==="hop"?t:0),this.z+a.z+a.oz);let h=Math.PI+a.ry-l.rotation.y;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;l.rotation.y+=h*Math.min(1,e*8),r.pitch=a.tilt||0,r.update(e),a.h&&(r.B.handL.getWorldPosition(this.v),a.h.position.copy(this.v),a.h.position.y+=.2*r.size,a.h.position.z+=.1,a.h.quaternion.copy(this.eng.cam.quaternion))}this.snapX=0;for(let a of Object.values(this.P))a.isPic&&a.quaternion.copy(this.eng.cam.quaternion);let i=this.ck<1?rM(this.ck=Math.min(1,this.ck+e/this.cT)):1;i<1?(this.p.lerpVectors(this.p0,this.p1,i),this.l.lerpVectors(this.l0,this.l1,i),this.fov=this.f0+(this.f1-this.f0)*i):(this.drift=Math.min(1.6,(this.drift||0)+e),this.p.lerpVectors(this.p1,this.l1,this.drift*.022),this.l.copy(this.l1),this.fov=this.f1);let s=this.eng.cam;s.position.copy(this.p),this.shake>0&&(this.shake=Math.max(0,this.shake-e*1.8),s.position.x+=Math.sin(this.t*61)*this.shake*.06,s.position.y+=Math.sin(this.t*73)*this.shake*.05),s.up.set(0,1,0),s.lookAt(this.l),Math.abs(s.fov-this.fov)>.01&&(s.fov=this.fov,s.updateProjectionMatrix()),this.eng.focus.set(0,.3,this.z+.4),this.eng.boost=0,this.track.update(this.z+7,0,e),this.onCheer?.(.3)}};async function qg(n,{tier:e=2,step:t=()=>{}}={}){let i=new Bc(n);i.onTier=m=>{Gn.n=[0,5,8,10][m]},i.setTier(e),i.size(innerWidth,innerHeight);let s=Promise.all([document.fonts.load("800 40px Baloo"),document.fonts.load("700 40px Baloo"),document.fonts.load("40px Lilita")]).catch(()=>{}).then(()=>t("fonts")),[a,r,o,l,c]=await Promise.all([oa("assets/tex/foam.webp"),oa("assets/tex/splash.webp"),oa("assets/tex/floor.webp"),gs("assets/tex/waves.webp"),gs("assets/tex/detail.webp"),Dg(),s]);oa("assets/tex/signs.webp").then(m=>{m.generateMipmaps=!0,m.minFilter=Ft,m.anisotropy=4,m.needsUpdate=!0,ef.uSigns.value=m}).catch(()=>{}),t("things"),a.wrapS=a.wrapT=_i,a.minFilter=Ft,a.generateMipmaps=!0,a.needsUpdate=!0,Ve.uFoam.value=a;for(let m of[r,o])m.minFilter=Ft,m.generateMipmaps=!0,m.needsUpdate=!0;o.anisotropy=4,Jd.value=o;let h=new Vc(i);h.uni.uWaves.value=ng(l),h.half(eh),Hn.uDetail.value=Eg(c);let u=new Wc(i,h),d=new ih(i);d.want=1,u.m.uniforms.uSpl.value=r;let f={eng:i,water:h,bits:u,track:d,motes:new qc(i),cards:new ah(i,u),field:new rh(i,h),gates:new uh(i,u),friends:new oh(i,h,u),boards:new lh(i,h,u),onCheer:m=>{Hn.uCheer.value=m}};return f.moods=d.moods=new nh(f),f.newTheater=(m,v)=>new ph({eng:i,water:h,bits:u,track:d,friends:f.friends,ui:m,audio:v,onCheer:f.onCheer}),f}var mh=class{constructor(e){this.on=null,this.p=null;let t=(i,s)=>{this.on&&this.on(i,s)};e.addEventListener("pointerdown",i=>{i.button||(this.p={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),n:0},t("down",i))}),addEventListener("pointermove",i=>{let s=this.p;if(!s||s.id!==i.pointerId)return;let a=i.clientX-s.x,r=i.clientY-s.y,o=Math.max(22,Math.min(38,Math.min(innerWidth,innerHeight)*.06));Math.max(Math.abs(a),Math.abs(r))<o||(t(Math.abs(a)>Math.abs(r)?a<0?"left":"right":r<0?"up":"dive",i),s.x=i.clientX,s.y=i.clientY,s.n++)}),addEventListener("pointerup",i=>{let s=this.p;!s||s.id!==i.pointerId||(this.p=null,!s.n&&performance.now()-s.t<450&&t("tap",i),t("upp",i))}),addEventListener("pointercancel",()=>{this.p=null}),addEventListener("keydown",i=>{if(i.repeat)return;let s={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"dive",KeyS:"dive",Space:"tap",Enter:"tap"}[i.code];s&&this.on&&(i.preventDefault(),t(s,i))})}};var Xg="splashEnglish.v2",Kg=()=>({v:2,lv:2,n:0,shells:0,xp:0,stars:{},hero:"pip",caps:{},own:["pip"],ocap:[],miss:{},seen:{$:0},book:{},story:{},runs:0,right:0,asked:0,sec:0,set:{music:.7,voice:1,sfx:.85,slow:0,tier:-1,lvl:0},tips:{}}),oM=null,Z=(()=>{let n=null;try{n=JSON.parse(localStorage.getItem(Xg))}catch{}let e=Kg();return n&&n.v===2?{...e,...n,set:{...e.set,...n.set}}:e})();function Ji(){try{localStorage.setItem(Xg,oM=JSON.stringify(Z))}catch{}}function jg(){for(let n of Object.keys(Z))delete Z[n];Object.assign(Z,Kg()),Ji()}var Yg=(n,e,t)=>Math.max(e,Math.min(t,n));function $g(n,e,t=1){let i=.3333333333333333+.6666666666666666/(1+Math.exp(-(Z.lv-n)*1.7)),s=(Z.n<10?.42:Z.n<30?.24:.15)*t;Z.lv=Yg(Z.lv+s*((e?1:0)-i),1,5),Z.n++}var gh=()=>Yg(Z.lv+Z.set.lvl,1,5),df=n=>60+n*45;function Eo(n=Z.xp){let e=1,t=n;for(;t>=df(e)&&e<50;)t-=df(e),e++;return{l:e,r:t,n:df(e)}}var bh={2:["Super dash","Your boosts last longer.","dash"],3:["Shell magnet","Shells swim to you.","magnet"],4:["Big breath","You have 4 air bubbles.","air"],5:["Lucky shells","You get 2 more shells for every right answer.","lucky"],6:["Safe start","You start every swim with a magic ring.","ring"],8:["Super lungs","You have 5 air bubbles.","air2"]},Jg=()=>{let n=Eo().l,e={};for(let[t,i]of Object.entries(bh))n>=+t&&(e[i[2]]=1);return e};var ff=()=>Object.values(Z.stars).reduce((n,e)=>n+e.reduce((t,i)=>t+(i||0),0),0);function Zg(n){Z.miss[n.id]={k:0,at:Z.runs+1}}function Qg(n){let e=Z.miss[n.id];e&&(e.k++,e.k>=3?delete Z.miss[n.id]:e.at=Z.runs+(e.k===1?2:5))}var ha=()=>Object.entries(Z.miss).filter(([,n])=>n.at<=Z.runs+1).sort((n,e)=>n[1].at-e[1].at).map(([n])=>n);var Ro=(n,e,t="")=>{let i=document.createElement(n);return e&&(i.className=e),i.innerHTML=t,i},pt=n=>String(n).replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]),Co=n=>pt(n).replace(/\*(.+?)\*/g,"<b>$1</b>").replace("{}",'<i class="slot"></i>'),gr={ollie:"Coach Olive",coach:"Coach Olive",pip:"Pip",bean:"Bean",dad:"Dad",miso:"Miso",max:"Max",flap:"Mr. Flap"},lM={coach:"ollie"},e0=n=>n<34?1:n<58?.88:n<84?.76:.66,cM={left:"M15 4 7 12l8 8",right:"M9 4l8 8-8 8",up:"M4 15l8-8 8 8",dive:"M4 9l8 8 8-8",tap:"M12 5v14M5 12h14"},xh=class{constructor(e,t){this.app=t;let i=this.r=Ro("div","hud");e.append(i),i.innerHTML=`<div class="top"><button class="ic pause" aria-label="Pause"><svg viewBox="0 0 24 24"><rect x="5" y="4" width="5" height="16" rx="2"/><rect x="14" y="4" width="5" height="16" rx="2"/></svg></button><div class="air"></div><div class="bar"><i></i><span class="me"></span><span class="flag"></span></div><div class="purse"><img src="assets/pic/shell.webp" alt=""><b>0</b></div></div>
      <div class="ban" role="button" aria-label="Listen again"><img class="who" alt=""><p></p><span class="ear"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke-width="2.2" stroke-linecap="round"/></svg></span><em class="fix">Let's fix it!</em></div>
      <div class="row"></div><div class="yell"></div><div class="beat"><svg viewBox="0 0 100 100"><circle class="b0" cx="50" cy="50" r="30"/><circle class="b1" cx="50" cy="50" r="30"/></svg><i></i></div><div class="wet"></div><div class="hint"></div><div class="rank"><b></b><i></i></div><button class="item" aria-label="Use item"><img alt=""><span></span></button><div class="foul"><div class="fcard"><b></b><img alt=""></div><p></p></div>`;let s=r=>i.querySelector(r);this.ban=s(".ban"),this.p=s(".ban p"),this.who=s(".who"),this.airs=s(".air"),this.bar=s(".bar"),this.me=s(".me"),this.fill=s(".bar i"),this.num=s(".purse b"),this.purse=s(".purse"),this.yell=s(".yell"),this.wet=s(".wet"),this.hint=s(".hint"),this.row=s(".row"),this.bt=s(".beat"),this.bi=s(".beat i"),this.b1=s(".b1"),s(".pause").addEventListener("click",()=>t.pause?.()),this.ban.addEventListener("click",()=>t.again?.()),this.seen={},this.bottom=140,this.rk=s(".rank"),this.it=s(".item"),this.fc=s(".foul"),this.it.addEventListener("pointerdown",r=>{r.stopPropagation(),t.item?.()});let a=this.sb=Ro("div","sub",'<img class="f" alt=""><b class="nm"></b><p></p><i class="nx"></i>');e.append(a),this.sk=Ro("button","skip",'Skip <svg viewBox="0 0 24 24"><path d="M5 4l9 8-9 8zM15 4h4v16h-4z"/></svg>'),e.append(this.sk),this.sk.addEventListener("click",()=>t.skip?.())}show(e){this.r.classList.toggle("on",e)}hero(e){this.me.style.backgroundImage=`url(assets/pic/face_${e}.webp)`}reset(e){this.air(e.maxAir,e.maxAir),this.num.textContent="0",this.progress(0),this.banner(null),this.yell.innerHTML="",this.order(null),this.build(null),this.beat(null),this.item(null),this.place(null),this.card(null),this.hint.className="hint",this.hint.dataset.k=""}air(e,t){this.airs.innerHTML=Array.from({length:t},(i,s)=>`<i class="${s<e?"":"out"}"></i>`).join("")}shells(e){this.num.textContent=e,this.purse.classList.remove("hop"),this.purse.offsetWidth,this.purse.classList.add("hop")}progress(e){this.me.style.left=this.fill.style.width=Math.max(3,Math.min(100,e*100))+"%"}measure(){let e=this.ban;e.classList.contains("on")&&this.r.style.setProperty("--bb",(this.bottom=e.offsetTop+e.offsetHeight)+"px")}banner(e,t){clearTimeout(this.ft);let i=this.ban;if(!e){i.classList.remove("on");return}i.className="ban on"+(e.call?" call":"")+(e.rule?" rule":"")+(t?" retry":""),this.p.innerHTML=Co(e.q);let s=e.by||"coach";this.who.src=`assets/pic/face_${lM[s]||s}${e.mood?"_"+e.mood:""}.webp`,this.p.style.setProperty("--k",e0(e.q.length)),i.style.animation="none",i.offsetWidth,i.style.animation="",this.measure()}sub(e,t){let i=this.sb;if(!t){i.classList.remove("on");return}let s=i.dataset.n===e&&i.classList.contains("on");i.dataset.n=e,i.querySelector(".f").src=`assets/pic/face_${e}.webp`,i.querySelector(".nm").textContent=gr[e]||e,i.querySelector("p").innerHTML=Co(t),i.className="sub on "+e+(s?" same":""),i.style.animation="none",i.offsetWidth,i.style.animation=""}story(e){this.sk.classList.toggle("on",e),e||this.sub(null)}racers(e){this.bar.querySelectorAll(".riv").forEach(t=>t.remove()),this.rv=(e||[]).map(t=>{let i=Ro("span","riv");return i.style.backgroundImage=`url(assets/pic/face_${t}.webp)`,this.bar.insertBefore(i,this.me),i}),e||this.place(null)}pack(e){let t=parseFloat(this.me.style.left)||3;this.rv?.forEach((i,s)=>{i.style.left=Math.max(0,Math.min(100,t+e[s]*1.5))+"%"})}place(e,t){let i=this.rk;i.className="rank"+(e?" on r"+e:"")+(t?" up":""),e&&(i.querySelector("b").innerHTML=e+"<sup>"+["st","nd","rd","th"][e-1]+"</sup>",i.querySelector("i").textContent="/ "+((this.rv?.length||0)+1),t!==void 0&&(i.style.animation="none",i.offsetWidth,i.style.animation=""))}item(e){this.it.className="item"+(e?" on":""),e&&(this.it.querySelector("img").src=`assets/pic/${e.pic}.webp`,this.it.querySelector("span").textContent=e.name)}card(e,t){clearTimeout(this.ct);let i=this.fc;if(!e){i.className="foul";return}i.className="foul on "+e,i.querySelector("img").src="assets/pic/face_flap_angry.webp",i.querySelector("b").textContent=e==="red"?"RED CARD":"YELLOW CARD",i.querySelector("p").textContent=t,this.ct=setTimeout(()=>{i.className="foul"},e==="red"?2600:2200)}fade(e){clearTimeout(this.ft),this.ft=setTimeout(()=>this.ban.classList.remove("on"),e*1e3)}answer(e,t,i){let s=this.ban,a=pt(e.a||""),r=pt(i);s.classList.remove("retry"),s.classList.add(t?"yes":"no"),this.p.style.setProperty("--k",e0(i.length)),this.p.innerHTML=a&&r.includes(a)&&r!==a?r.replace(a,`<b class="ans">${a}</b>`):`<b class="ans">${r}</b>`,this.measure()}order(e,t,i){if(this.row.className="row"+(e?" on":""),!e){this.row.innerHTML="";return}let s=Object.values(e).reduce((r,o)=>r+o,0),a=Object.entries(t).flatMap(([r,o])=>Array(o).fill(r));this.row.innerHTML=Array.from({length:s},(r,o)=>a[o]?`<span class="${i&&o===a.length-1?"new":""}"><img src="assets/pic/${a[o]}.webp" alt=""></span>`:'<span class="no"></span>').join("")}build(e,t,i){if(this.row.className="row say"+(e?" on":""),!e){this.row.innerHTML="";return}this.row.innerHTML=e.map((s,a)=>a<t?`<b class="${a===t-1?"new"+(i?" fixed":""):""}">${pt(s)}</b>`:`<u style="width:${Math.max(1.6,s.length*.5)}em"${a===t?' class="now"':""}></u>`).join(" ")}beat(e,t,i){let s=this.bt;if(!e){s.className="beat";return}s.className="beat on",this.bi.innerHTML=i?`<svg viewBox="0 0 24 24"><path d="${cM[e]}"/></svg>`:"<b>?</b>";let a=this.b1;a.style.animation="none",s.offsetWidth,a.style.animation=`ring ${t}s linear forwards`}beatEnd(e){this.bt.classList.add(["miss","good","perfect"][e])}cheer(e,t,i,s){let a=Ro("div","pop"+(s?" bad":t>=3?" hot":""),`<span>${pt(e)}</span>${t>1?`<em>x${t}</em>`:""}${i?`<small>+${i}</small>`:""}`);this.yell.replaceChildren(a),setTimeout(()=>a.remove(),1500)}oops(){this.wet.classList.remove("on"),this.wet.offsetWidth,this.wet.classList.add("on")}used(e){this.seen[e]=1,this.hint.dataset.k===e&&(this.hint.className="hint",this.hint.dataset.k="")}tip(e,t){this.seen[e]||this.hint.dataset.k===e||(this.hint.dataset.k=e,this.hint.className="hint on k-"+e,this.hint.innerHTML=`<i></i><b>${pt(t)}</b>`,clearTimeout(this.ht),this.ht=setTimeout(()=>{this.hint.dataset.k===e&&(this.hint.className="hint",this.hint.dataset.k="")},6500))}};var pf=(n,e="")=>{let t=document.createElement("div");return t.className=n,t.innerHTML=e,t},hM={gear:'<path d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.3 7.3 0 0 0-1.7-1L15 3.5h-4L10.7 6A7.3 7.3 0 0 0 9 7L6.6 6l-2 3.4 2 1.6a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.3 7.3 0 0 0 1.7 1l.3 2.5h4l.3-2.5a7.3 7.3 0 0 0 1.7-1l2.4 1 2-3.4zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/>',book:'<path d="M4 4.5C7 3 10 3.5 12 5c2-1.5 5-2 8-.5V19c-3-1.5-6-1-8 .5C10 18 7 17.5 4 19z"/><path d="M12 5v14.5" stroke="#fff" stroke-width="1.6"/>',cap:'<path d="M4 14a8 8 0 0 1 16 0z"/><path d="M3 15.5h18v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"/><path d="M12 6v8" stroke="#fff" stroke-width="1.6"/>',fix:'<path d="M20.5 7.2l-3.2 3.2-2.9-.8-.8-2.9 3.2-3.2a5.2 5.2 0 0 0-6.9 6.5L3.5 16.4a2.3 2.3 0 0 0 0 3.3l.8.8a2.3 2.3 0 0 0 3.3 0l6.4-6.4a5.2 5.2 0 0 0 6.5-6.9z"/>',back:'<path d="M14.5 4.5L7 12l7.5 7.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',x:'<path d="M6 6l12 12M18 6L6 18" fill="none" stroke-width="3.6" stroke-linecap="round"/>',play:'<path d="M7 4.5v15l12.5-7.5z"/>',again:'<path d="M12 5V1.5L6.5 6.5 12 11.5V8a5 5 0 1 1-4.8 6.5H4A8 8 0 1 0 12 5z"/>',map:'<path d="M3 6l6-2.5 6 2.5 6-2.5V18l-6 2.5-6-2.5-6 2.5z"/><path d="M9 3.5V18M15 6v14.5" stroke="#fff" stroke-width="1.5"/>',ear:'<path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke-width="2.2" stroke-linecap="round"/>',lock:'<path d="M7 10V8a5 5 0 0 1 10 0v2h.5A1.5 1.5 0 0 1 19 11.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-7A1.5 1.5 0 0 1 6.5 10zM9.5 10h5V8a2.5 2.5 0 0 0-5 0z"/>'},Qt=(n,e="")=>`<svg class="${e}" viewBox="0 0 24 24">${hM[n]}</svg>`,uM=(n,e="")=>`<span class="st3 ${e}">${[0,1,2].map(t=>`<img src="assets/pic/star3d.webp" alt="" class="${t<n?"":"off"}">`).join("")}</span>`,br='<img class="sh" src="assets/pic/shell.webp" alt="">',vh=(n,e="close")=>`<div class="hd"><h2>${pt(n)}</h2><button class="xb" data-a="${e}" aria-label="Close">${Qt("x")}</button></div>`,gf=["Bronze","Silver","Gold"],mf=(n,e,t,i="")=>`<button class="line ${i}" data-a="say" data-w="${n}" data-t="${pt(e).replace(/"/g,"&quot;")}">${t||Co(e)}${Qt("ear","er")}</button>`,yh=class{constructor(e,t){this.root=e,this.S={},e.addEventListener("click",i=>{let s=i.target.closest("[data-a]");!s||s.disabled||t(s.dataset.a,s.dataset.v,s)}),this.wave=pf("wave",'<svg viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 70C90 10 170 10 250 62S420 118 500 62 670 6 750 58s170 66 250 4v60H0z" fill="#8fe3ff"/><path d="M0 92C80 40 170 34 250 84s170 40 250-4 170-44 250 6 170 32 250-6v42H0z" fill="#2fb9ee"/></svg><div class="wb"></div><svg class="dn" viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M0 70C90 10 170 10 250 62S420 118 500 62 670 6 750 58s170 66 250 4v60H0z" fill="#1c8fd6"/></svg><div class="wt"><i></i><i></i><i></i></div>'),e.append(this.wave)}async wipe(e){let t=this.wave;this.wip&&await this.wip;let i;this.wip=new Promise(a=>{i=a}),t.className="wave in",await new Promise(a=>setTimeout(a,430));let s=setTimeout(()=>t.classList.add("slow"),700);try{await e?.()}finally{clearTimeout(s),await new Promise(a=>requestAnimationFrame(()=>setTimeout(a,60))),t.className="wave out",setTimeout(()=>{t.className==="wave out"&&(t.className="wave")},560),this.wip=null,i()}}put(e,t,i=""){this.S[e]?.remove();let s=this.S[e]=pf("scr "+e+" "+i,t);return this.root.insertBefore(s,this.wave),requestAnimationFrame(()=>s.classList.add("on")),s}has(e){return!!this.S[e]}off(e,t){let i=this.S[e];i&&(delete this.S[e],i.classList.remove("on"),i.classList.add("bye"),t?i.remove():setTimeout(()=>i.remove(),320))}clear(){for(let e of Object.keys(this.S))this.off(e)}title(e){let t=(i,s)=>`<span class="${s}">${[...i].map((a,r)=>`<i style="--i:${r}">${a}</i>`).join("")}</span>`;return this.put("title",`<h1 class="logo" aria-label="Splash English">${t("SPLASH","l1")}${t("English","l2")}</h1><div class="tb"><button class="btn big sun" data-a="play">${Qt("play")}<b>Play</b></button></div><button class="ic tset" data-a="settings" aria-label="Settings">${Qt("gear")}</button>`)}levels(){let e=[["bean","I know some words.",1],["pip","I can read sentences.",2],["ollie","I can read stories.",3]];return this.put("levels",`<div class="pan mid"><h2>How good is your English?</h2>${e.map(([t,i,s])=>`<button class="lvb l${s}" data-a="level" data-v="${s}"><img src="assets/pic/face_${t}_happy.webp" alt=""><b>${i}</b></button>`).join("")}<p class="sm">The game keeps changing to fit you.</p></div>`,"dim")}map(e){return this.put("map",`<div class="mt"><button class="ava" data-a="locker" style="--p:${e.xp}" aria-label="Level ${e.lv}"><img src="assets/pic/face_${e.hero}_happy.webp" alt=""><b>${e.lv}</b></button><button class="rib" data-a="worlds"><b>${pt(e.world)}</b><span><img src="assets/pic/star3d.webp" alt="">${e.stars} / ${e.max}</span></button><div class="purse">${br}<b>${e.shells}</b></div></div>
    <div class="mb"><button class="nv" data-a="locker"><i class="c1">${Qt("cap")}</i><b>Friends</b></button><button class="nv" data-a="book"><i class="c2">${Qt("book")}</i><b>My Book</b></button><button class="btn sun go" data-a="stage" data-v="${e.cur}">${Qt("play")}<b>${e.label}</b></button><button class="nv" data-a="fix"${e.fix?"":" disabled"}><i class="c3">${Qt("fix")}</i><b>Fix-It</b>${e.fix?`<em>${e.fix}</em>`:""}</button><button class="nv" data-a="settings"><i class="c4">${Qt("gear")}</i><b>Settings</b></button></div>`,"pass")}card(e,t){let i=gf.map((s,a)=>`<button class="md m${a}${a===t.tier?" sel":""}" data-a="tier" data-v="${a}"${a<=t.open?"":" disabled"}>${a<=t.open?uM(t.stars[a]||0):Qt("lock")}<b>${s}</b></button>`).join("");return this.put("card",`<div class="pan"><button class="xb" data-a="close" aria-label="Close">${Qt("x")}</button><div class="tag">${e.race?"The race":"Stage "+e.n}</div><h2><img src="assets/pic/${dn[e.icon]}.webp" alt="">${pt(e.name)}</h2><p class="gl">${pt(e.goal)}</p><div class="tips">${e.tip.map(([s,a])=>mf("coach",a,`<img src="assets/pic/${dn[s]}.webp" alt=""><span>${Co(a)}</span>`)).join("")}</div><div class="meds">${i}</div><button class="btn big sun" data-a="swim" data-v="${e.n}">${Qt("play")}<b>${e.race?"Race!":"Swim!"}</b></button></div>`,"dim")}tipOn(e){this.S.card?.querySelectorAll(".tips .line").forEach((t,i)=>t.classList.toggle("now",e===i))}tier(e){this.S.card?.querySelectorAll(".md").forEach((t,i)=>t.classList.toggle("sel",i===e))}pause(e){return this.put("pause",`<div class="pan mid brk"><h2>Time-out!</h2><button class="btn big sun" data-a="resume">${Qt("play")}<b>Keep swimming</b></button><button class="btn sea" data-a="restart">${Qt("again")}<b>Start over</b></button><button class="btn sea" data-a="quit">${Qt("map")}<b>Go to the map</b></button><button class="btn wh" data-a="settings">${Qt("gear")}<b>Settings</b></button></div>`,"dim")}result(e){let t=e.missed.slice(0,4).map(i=>mf(i.who,i.text,`<span>${i.html}</span>`,"mi")).join("");return this.put("result",`<div class="pan res"><div class="big3">${[0,1,2].map(i=>`<img src="assets/pic/star3d.webp" alt="" class="${i<e.stars?"s"+i:"off s"+i}">`).join("")}</div><h2>${pt(e.title)}</h2><div class="nums"><div>${br}<b>+${e.shells}</b><span>shells</span></div><div><b class="pc">${e.right}<small>/${e.asked}</small></b><span>right first time</span></div><div><b>x${e.best}</b><span>best streak</span></div></div>
      <div class="xp"><b>Level ${e.lv0}</b><div class="xb0"><i style="width:${e.p0*100}%"></i></div><em>+${e.xp} XP</em></div>${t?`<div class="mis"><h3>Say it again!</h3>${t}</div>`:'<p class="all">You got everything right!</p>'}<div class="bt3"><button class="btn sea" data-a="replay">${Qt("again")}<b>Again</b></button><button class="btn sun" data-a="next">${Qt(e.more?"play":"map")}<b>${e.more?"Next":"Map"}</b></button></div></div>`)}xpTo(e,t){let i=this.S.result?.querySelector(".xp");i&&(i.querySelector("i").style.width=e*100+"%",i.querySelector("b").textContent="Level "+t)}gift(e){return this.put("gift",`<div class="rays"></div><div class="pan mid gf"><div class="tag">${pt(e.tag)}</div>${e.img?`<img class="gi" src="assets/pic/${e.img}.webp" alt="">`:`<div class="lv">${e.lv}</div>`}<h2>${pt(e.title)}</h2>${e.text?`<p>${pt(e.text)}</p>`:""}<button class="btn big sun" data-a="gift"><b>Yay!</b></button></div>`,"dim top")}locker(e){let t=e.heroes.map(h=>`<button class="hr${h.n===e.view?" sel":""}${h.own?"":" no"}" data-a="view" data-v="${h.n}"><img src="assets/pic/face_${h.n}${h.own?"_happy":""}.webp" alt=""><b>${pt(h.tag||h.name)}</b>${h.own?"":`<em>${h.price?br+h.price:Qt("lock")}</em>`}</button>`).join(""),i=e.heroes.find(h=>h.n===e.view),s=e.caps?`<div class="caps">${e.caps.map(h=>`<button class="cp${h.sel?" sel":""}${h.own?"":" no"}" data-a="cap" data-v="${h.k}" style="--c:${h.hex}${h.line?";--s:"+h.line:""}" aria-label="${h.k||"first"} cap">${h.own?"":`<em>${br}${h.price}</em>`}</button>`).join("")}</div>`:"",a=i.own?`<button class="btn big ${e.view===e.hero?"sea":"sun"}" data-a="wear"${e.view===e.hero?" disabled":""}><b>${e.view===e.hero?"Swimming now":`Swim with ${pt(i.short)}`}</b></button>`:i.price?`<button class="btn big ${e.shells>=i.price?"sun":"wh"}" data-a="buy" data-v="${i.n}"${e.shells>=i.price?"":" disabled"}>${br}<b>${i.price}</b></button>`:'<button class="btn big wh" disabled><b>Win the School Cup!</b></button>',r=this.S.locker,o=r?.querySelector(".hrs")?.scrollLeft||0,l=(h,u)=>{let d=h.querySelector(".hrs"),f=d.querySelector(".sel");return u||(d.scrollLeft=o),f&&d.scrollTo({left:f.offsetLeft-d.offsetLeft-(d.clientWidth-f.offsetWidth)/2,behavior:u?"auto":"smooth"}),h},c=`<div class="mt"><button class="ic" data-a="close" aria-label="Back">${Qt("back")}</button><div class="rib flat"><b>Friends</b></div><div class="purse">${br}<b>${e.shells}</b></div></div><div class="shf"><h2>${pt(i.name)}</h2><p>${pt(i.about)}</p>${s}<div class="hrs">${t}</div>${a}</div>`;return r?(r.innerHTML=c,l(r)):l(this.put("locker",c,"pass"),1)}book(e){let t=e.tabs.map(u=>`<button class="tb1${u.n===e.sel?" sel":""}" data-a="tab" data-v="${u.n}"><img src="assets/pic/${dn[u.icon]}.webp" alt=""><b>${u.got}/${u.all}</b></button>`).join(""),i=e.lines.length?e.lines.map(u=>mf(u.who,u.text,`<img src="assets/pic/face_${u.who==="coach"?"ollie":u.who}.webp" alt=""><span>${u.html}</span>`)).join(""):'<p class="emp">Swim this stage to collect sentences!</p>',s=`<div class="pan full">${vh("My Book")}<div class="tabs">${t}</div><h3>${pt(e.name)}</h3><div class="list">${i}${e.left&&e.lines.length?`<p class="emp">${e.left} more to find!</p>`:""}</div></div>`,a=this.S.book,r=a?.querySelector(".tabs").scrollLeft;a&&(a.innerHTML=s);let o=a||this.put("book",s,"dim"),l=(a||this.S.book).querySelector(".tabs"),c=l.querySelector(".sel"),h=c.offsetLeft-l.offsetLeft-(l.clientWidth-c.offsetWidth)/2;return a?(l.scrollLeft=r,l.scrollTo({left:h,behavior:"smooth"})):l.scrollLeft=h,o}settings(e){let t=(o,l)=>`<label class="sl"><b>${l}</b><input type="range" min="0" max="1" step=".05" value="${e[o]}" data-k="${o}"></label>`,i=(o,l,c)=>`<div class="sg"><b>${l}</b><div>${c.map(([h,u])=>`<button class="${String(e[o])===String(h)?"sel":""}" data-a="set" data-v="${o}:${h}">${u}</button>`).join("")}</div></div>`,s=`<div class="pan full">${vh("Settings")}<div class="list">${t("music","Music")}${t("voice","Voices")}${t("sfx","Sounds")}${i("slow","Speaking",[[0,"Normal"],[1,"Slower"]])}${i("lvl","English",[[-.7,"Easier"],[0,"Just right"],[.7,"Harder"]])}${i("tier","Graphics",[[-1,"Auto"],[0,"Low"],[1,"Medium"],[2,"High"],[3,"Best"]])}${e.fsOk?i("fs","Full screen",[[1,"On"],[0,"Off"]]):""}<button class="btn wh" data-a="grown"><b>For grown-ups</b></button><button class="btn wh" data-a="credits"><b>Credits</b></button></div></div>`,a=this.S.settings;if(a){let o=a.querySelector(".list").scrollTop;a.innerHTML=s,a.querySelector(".list").scrollTop=o}let r=a||this.put("settings",s,"dim top");return r.querySelectorAll("input").forEach(o=>o.addEventListener("input",()=>e.on(o.dataset.k,+o.value))),r}sheet(e,t,i){return this.put(e,`<div class="pan full">${vh(t,"close")}<div class="list txt">${i}</div></div>`,"dim top")}worlds(e){return this.put("worlds",`<div class="pan full">${vh("Worlds")}<div class="list wd">${e.map(t=>`<button class="wl w${t.n}" ${t.open?'data-a="close"':"disabled"}><span class="wi">${t.pics.map(i=>`<img src="assets/pic/${i}.webp" alt="">`).join("")}</span><b>World ${t.n}</b><h3>${pt(t.name)}</h3><p>${pt(t.goal)}</p><em>${t.open?`<img src="assets/pic/star3d.webp" alt="">${t.stars}`:"Coming soon"}</em></button>`).join("")}</div></div>`,"dim")}lost(){return this.put("lost",`<div class="pan mid lost"><img src="assets/pic/face_pip_sad.webp" alt=""><h2>Where is the internet?</h2><p>I can't find it. Please turn it on, and try again.</p><button class="btn big sun" data-a="home"><b>Try again</b></button></div>`,"dim")}toast(e){let t=pf("toast",pt(e));this.root.insertBefore(t,this.wave),setTimeout(()=>t.remove(),1900)}};var t0=[0,2,4,7,9,12,14,16,19,21,24],i0=.42,dM={swim:[.5,61.4524,1],race:[.5,38.3947,1],home:[.5,34.7857],story:[.5,38.9]},fM=n=>n.split(/\s+/).length,n0=n=>{let e=ch(n);if(!e.includes("{}"))return[e];let t=e.indexOf("{}"),i=e.slice(0,t).trim(),s=e.slice(t+2).trim(),a=r=>/[a-z0-9]/i.test(r);return[a(i)?i:null,0,a(s)?s:null].filter(r=>r!==null)};async function s0(n){let e=await aa(n),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;return i.map(([a,r,o])=>{let l=[a,{b:e,o:s,l:r,d:o/1e3,a:null}];return s+=r,l})}var _h=class{constructor(e={}){this.base=e.base||"assets/",this.on=!0,this.vol={music:.7,voice:1,sfx:.85},this.clips=new Map,this.fx={},this.q=[],this.cur=null,this.tok=0,this.rate=1,this.miss=new Set,this.log=[],this.packs={},this.duck=1,this.last={},this.mus=null,this.want=null,this.buf={};let t=window.AudioContext||window.webkitAudioContext;if(!t||e.silent)return;let i=this.c=new t({latencyHint:"interactive"}),s=(r,o)=>{let l=i.createGain();return l.gain.value=r,l.connect(o),l},a=i.createDynamicsCompressor();a.threshold.value=-10,a.ratio.value=4,a.attack.value=.004,a.release.value=.18,a.connect(i.destination),this.out=s(1,a),this.gv=s(1,this.out),this.gs=s(.85,this.out),this.gm=s(.7,this.out),document.addEventListener("visibilitychange",()=>{document.hidden?i.suspend():this.live&&i.resume()}),this.volume()}unlock(){this.live=!0,this.c&&this.c.state!=="running"&&this.c.resume()}volume(e){if(e&&Object.assign(this.vol,e),!this.c)return;let t=this.c.currentTime;this.gv.gain.setTargetAtTime(this.vol.voice*1.05,t,.05),this.gs.gain.setTargetAtTime(this.vol.sfx*.8,t,.05),this.gm.gain.setTargetAtTime(this.vol.music*.62*this.duck,t,.12)}load(e){return this.packs[e]||(this.packs[e]=s0(`${this.base}voice/${e}.bin`).then(t=>{for(let[i,s]of t)this.clips.has(i)||this.clips.set(i,s)}).catch(t=>{throw delete this.packs[e],t}))}async loadFx(){for(let[e,t]of await s0(this.base+"audio/sfx.bin"))this.fx[e]=t,this.dec(t)}dec(e){return e.a||!this.c?Promise.resolve(e.a):e.p||(e.p=this.c.decodeAudioData(e.b.slice(e.o,e.o+e.l)).then(t=>(e.a=t,e.p=null,t),()=>(e.p=null,null)))}clip(e,t){let i=this.clips.get(cf(e,t));return i||this.miss.add(e+"|"+t),i}dur(e,t="coach"){return e?n0(e).reduce((i,s)=>i+(s===0?i0+.08:this.clips.get(cf(t,s))?.d??.45+fM(s)*.31),0)/this.rate:0}get busy(){return!!(this.cur||this.q.length)}say(e,t={}){if(!e)return;let i=t.who||"coach";if(!(t.opt&&!t.now&&this.busy)){if(this.log.push([i,e]),t.now&&this.hush(),n0(e).forEach((s,a)=>{if(s===0)this.q.push({fx:1});else{let r=this.clip(i,s);r?this.q.push({e:r,after:a?.05:t.after||0}):this.q.push({t:s,who:i,after:a?.05:t.after||0})}}),!this.c||!this.live){this.q.length=0;return}this.cur||this.pump()}}async pump(){let e=this.q.shift();if(!e){this.cur=null;return}let t=++this.tok,i=this.cur={k:t},s=()=>{this.cur===i&&(this.cur=null,this.pump())};if(e.fx){this.sfx("blank"),i.t=setTimeout(s,i0*1e3+60);return}if(e.after&&(await new Promise(o=>{i.t=setTimeout(o,e.after*1e3)}),this.cur!==i))return;if(!e.e){this.speak(e.t,s,i);return}let a=await this.dec(e.e);if(this.cur!==i)return;if(!a){s();return}let r=this.c.createBufferSource();r.buffer=a,r.playbackRate.value=this.rate,r.connect(this.gv),r.onended=s,i.s=r,r.start()}speak(e,t,i){let s=window.speechSynthesis;if(!s||!this.vol.voice){i.t=setTimeout(t,300);return}let a=new SpeechSynthesisUtterance(e);a.lang="en-US",a.rate=.9,a.volume=this.vol.voice,a.onend=a.onerror=t,i.u=1,s.speak(a)}hush(){this.q.length=0;let e=this.cur;if(this.cur=null,this.tok++,!!e){if(clearTimeout(e.t),e.s){e.s.onended=null;try{let t=this.c.createGain();e.s.disconnect(),e.s.connect(t),t.connect(this.gv),t.gain.setTargetAtTime(0,this.c.currentTime,.015),e.s.stop(this.c.currentTime+.08)}catch{}}e.u&&window.speechSynthesis.cancel()}}sfx(e,t=0){if(!this.c||!this.live)return;let i=e,s=1,a=0,r=1;if(i==="shell"||i==="collect"?s=2**(t0[Math.min(t0.length-1,t)]/12):i==="right"?s=2**(Math.min(7,Math.max(0,t-1))/12):i==="beat"?i="beat"+Math.max(1,Math.min(2,t)):i==="star"?s=2**([0,4,7][t]/12):i==="stroke"?(a=t*.4,s=.88+Math.random()*.26,r=.8):(i==="splash"||i==="swish")&&(s=.92+Math.random()*.16),i==="level"){this.jingle("level");return}let o=this.fx[i],l=this.c.currentTime;if(!o?.a||l-(this.last[i]??-1)<.045)return;this.last[i]=l;let c=this.c.createBufferSource();c.buffer=o.a,c.playbackRate.value=s;let h=this.gs;if(a&&this.c.createStereoPanner){let u=this.c.createStereoPanner();u.pan.value=a,u.connect(h),h=u}if(r!==1){let u=this.c.createGain();u.gain.value=r,u.connect(h),h=u}c.connect(h),c.start()}async tune(e){if(this.buf[e])return this.buf[e];let t=await aa(`${this.base}audio/${e}.mp3`),i=window.OfflineAudioContext,s;try{s=await new i(2,1,32e3).decodeAudioData(t.slice(0))}catch{s=await this.c.decodeAudioData(t)}return this.buf[e]=s}async music(e){if(!this.c||this.want===e)return;this.want=e;let t=this.mus;if(this.mus=null,t){let f=this.c.currentTime;t.g.gain.setTargetAtTime(0,f,.22),setTimeout(()=>{t.S.forEach(m=>{try{m.stop()}catch{}}),t.g.disconnect()},1400)}if(!e)return;let[i,s,a]=dM[e],r=s-i;for(let f of Object.keys(this.buf))!f.startsWith(e)&&!f.startsWith("j_")&&!(t&&f.startsWith(t.n))&&delete this.buf[f];let o=await this.tune(e).catch(()=>null);if(!o||this.want!==e)return;let l=this.c,c=l.createGain();c.connect(this.gm),c.gain.value=0,c.gain.setTargetAtTime(1,l.currentTime,.25);let h=this.mus={n:e,g:c,S:[],h:null},u=(f,m,v,g)=>{let p=l.createBufferSource();p.buffer=f,p.loop=!0,p.loopStart=i,p.loopEnd=s,p.connect(m),p.start(v,g),h.S.push(p)},d=l.currentTime+.06;if(u(o,c,d,i),a){let f=await this.tune(e+"_hot").catch(()=>null);if(!f||this.mus!==h)return;h.h=l.createGain(),h.h.gain.value=0,h.h.connect(c);let m=l.currentTime+.06;u(f,h.h,m,i+(m-d)%r),this.hot(this.hv||0,1)}}hot(e,t){if(e===this.hv&&!t)return;this.hv=e;let i=this.mus?.h;i&&i.gain.setTargetAtTime(e>=1?1:e*.5,this.c.currentTime,.4)}async jingle(e){if(!this.c||!this.live)return;let t=await this.tune("j_"+e).catch(()=>null);if(!t)return;let i=this.c.createBufferSource();i.buffer=t,i.connect(this.gm2||(this.gm2=(()=>{let s=this.c.createGain();return s.connect(this.out),s})())),this.gm2.gain.value=Math.max(this.vol.music,this.vol.sfx)*.75,i.start(),this.low=this.c.currentTime+t.duration-.8}update(){if(!this.c)return;let e=this.low>this.c.currentTime?.12:this.busy?.45:1;e!==this.duck&&(this.duck=e,this.volume())}};var Po=(n,e,t)=>Math.max(e,Math.min(t,n)),wh=Math.random,pM=["1st","2nd","3rd","4th"],mM=["first","second","third","last"],a0={turbo:{name:"Turbo fins",pic:"26a1"},bubble:{name:"Bubble trap",pic:"1fae7"},banana:{name:"Banana peel",pic:"1f34c"},wave:{name:"Big wave",pic:"1f30a"},ring:{name:"Magic ring",pic:"1f6df"}},gM={max:{goal:6,up:2.6,down:2.7,lo:-7,hi:11,style:"free"},miso:{goal:3.5,up:2,down:2.3,lo:-10,hi:7,style:"free"},dad:{goal:1.5,up:1.6,down:2,lo:-15,hi:4,style:"paddle"},bean:{goal:1,up:1.4,down:2.2,lo:-14,hi:5,style:"paddle"},ollie:{goal:7,up:2.6,down:2.4,lo:-6,hi:12,style:"free"},flap:{goal:5,up:2,down:2.3,lo:-9,hi:9,style:"free"},pip:{goal:5,up:2.4,down:2.6,lo:-8,hi:10,style:"free"}},Mh=class{constructor(e,t){this.r=e,this.drag=1,this.item=null,this.yellow=0,this.t=0,this.fly=[],this.P=t.map((i,s)=>{let a=e.friends.actor(i),r=gM[i];e.eng.scene.add(a.root),a.root.rotation.y=0;let o=new ur(a,e.water,e.bits);return o.style=r.style,a.play(r.style,6,.01),o.lane=[0,2,0][s],o.x=(o.lane-1)*mi,o.z=e.sw.z+(s===2?-3.2:.1),{n:i,K:r,a,sw:o,goal:r.goal,st:"ok",tm:0,ph:s*2.1,think:0,v:0}}),this.rank=1,this.told=-9,e.hud.racers(t),e.hud.place(null)}dist(e){return this.r.sw.z-e.sw.z}input(e){return e!=="item"?!1:(this.use(),!0)}answer(e){for(let t of this.P)t.goal=Po(t.goal+(e?-t.K.down:t.K.up),t.K.lo,t.K.hi);e&&!this.item&&this.give()}give(e){let t=this.rank===1?["ring","banana","turbo"]:this.rank>=3?["turbo","wave","bubble","turbo"]:["bubble","banana","turbo","wave"];this.item=e||gi(t),this.gt=0,this.r.hud.item(a0[this.item]),this.r.audio.sfx("item")}use(){let e=this.item,t=this.r,i=t.sw;if(!(!e||t.phase!=="go"))if(this.item=null,t.hud.item(null),t.hud.used("item"),t.audio.say(a0[e].name+"!",{who:"coach",opt:1}),e==="turbo"){i.boost=2.4,t.v=t.cruise*2,t.audio.sfx("dash");for(let s of this.P)s.goal-=1.5}else if(e==="ring")t.guard(12);else if(e==="wave")this.wv={t:0,z:i.z},t.audio.sfx("wave"),t.rig.shake=.5,t.hud.cheer("Big wave!",0,0);else{let s=this.target();if(!s)return;let a=Rt(e==="bubble"?"bubble":"banana",e==="bubble"?{bubble:!0,tint:[.8,1,1.1]}:{});(e==="bubble"?t.eng.over:t.eng.scene).add(a),this.fly.push({k:e,m:a,p:s,t:0,x:i.x,y:.8,z:i.z-.6}),t.audio.sfx("throw")}}target(){let e=this.P.filter(i=>i.st==="ok");return e.filter(i=>this.dist(i)>-.5).sort((i,s)=>this.dist(i)-this.dist(s))[0]||e.sort((i,s)=>Math.abs(this.dist(i))-Math.abs(this.dist(s)))[0]}stun(e,t,i){let s=this.r;e.st=t,e.tm=i,e.goal=Po(e.goal-2.5,e.K.lo,e.K.hi),t==="bubble"?(e.bub=Rt("bubble",{bubble:!0,tint:[.8,1,1.1]}),s.eng.over.add(e.bub),e.a.play("sink",6,.2).mood("wow"),s.audio.sfx("trap")):t==="slip"&&(e.a.mood("squeeze"),e.sw.gulp(i),s.audio.sfx("slip")),s.bits.stars(e.sw.x,.7,e.sw.z,14)}free(e){e.bub&&(this.r.eng.over.remove(e.bub),e.bub=null,this.r.bits.bubbles(e.sw.x,.4,e.sw.z,8,.8),this.r.audio.sfx("pop")),e.st="ok",e.sw.rest(),e.a.mood(e.n==="max"?"angry":"normal")}foul(e){let t=this.r;this.yellow++;let i=this.yellow>=2;t.audio.sfx("whistle"),t.hud.card(i?"red":"yellow",e),t.audio.say(e,{who:"flap",now:1}),t.audio.say(i?"Red card! Take a time-out!":"Yellow card! Be careful!",{who:"flap",after:.15}),t.sw.a.mood("sad"),t.mood=2,t.combo=0,i?(this.yellow=0,t.phase="out",t.outT=4.2,t.sw.mode="swim",t.sw.a.swimTo=0,t.sw.a.play("float",5,.3),this.lastN=0):t.v*=.55}cardRival(e){e.st="card",e.tm=1.6,e.sw.a.mood("angry"),e.goal=Po(e.goal-2,e.K.lo,e.K.hi),this.r.audio.sfx("whistle")}place(){return this.rank===1?"1st place!":pM[this.rank-1]+" place!"}update(e){let t=this.r,i=t.sw,s=t.field;if(this.t+=e,this.wv){let o=this.wv;o.t+=e;let l=o.z-o.t*17;if((o.last??99)-l>.8||o.last===void 0){o.last=l;for(let c=-2;c<=2;c++)t.water.poke(c*.62,l,.55,.34,.42)}wh()<e*60&&t.bits.splash((wh()-.5)*4.4,l,5,1.2);for(let c of this.P)c.st==="ok"&&Math.abs(c.sw.z-l)<1&&!c.wet&&(c.wet=1,this.stun(c,"slip",1.3));if(o.t>1.4){this.wv=null;for(let c of this.P)c.wet=0}}for(let o of this.fly){o.t+=e;let l=.75,c=Math.min(1,o.t/l),h=o.p.sw,u=o.x+(h.x-o.x)*c,d=o.z+(h.z-o.z)*c,f=.7*(1-c)+.35*c+Math.sin(c*Math.PI)*1.5;o.m.position.set(u,f,d),o.m.rotation.set(o.t*9,o.t*6,0),o.m.scale.setScalar(o.k==="bubble"?.6+c*.7:1.5),c>=1&&(o.end=1,(o.k==="bubble"?t.eng.over:t.eng.scene).remove(o.m),this.stun(o.p,o.k==="bubble"?"bubble":"slip",o.k==="bubble"?2.3:1.6),t.hud.cheer("Got "+(["max","dad","flap","pip"].includes(o.p.n)?"him!":"her!"),0,0))}this.fly.some(o=>o.end)&&(this.fly=this.fly.filter(o=>!o.end));let a=0,r=t.phase!=="ready";for(let o of this.P){let l=o.sw,c=this.dist(o);o.tm>0&&(o.tm-=e)<=0&&this.free(o),c>0&&a++;let h=o.goal+Math.sin(this.t*.45+o.ph)*1.1,u=r?t.phase==="end"?Math.max(1.5,t.v)*.9:t.cruise*(1+Po((h-c)*.035,-.17,.24)):0;o.st!=="ok"&&(u*=o.st==="bubble"?.12:o.st==="card"?.25:.35),o.v+=(u-o.v)*Math.min(1,e*2.6),l.boost=Math.max(0,Math.min(.25,(u/t.cruise-1.08)*3));let d=c<-.9&&c>-8;if(d&&l.lane===1&&l.mode==="swim"&&l.side(l.x<i.x?-1:1),l.off=d?(l.lane-1)*.62:0,r&&o.st==="ok"&&(o.think-=e)<0){o.think=.22+wh()*.2;let f=s.L.find(v=>!v.K.get&&!v.K.use&&!v.hit&&l.z-v.z>.4&&l.z-v.z<3.4&&Math.abs(v.x-l.x)<v.K.w+.4);f?f.k==="hurdle"?l.dive():f.K.top<.65?l.jump():l.side(l.lane===1?gi([-1,1]):1-l.lane):Math.abs(c)<2.6&&l.lane===i.lane?l.side(l.lane===1?gi([-1,1]):1-l.lane):!d&&wh()<.05&&l.side(gi([-1,1]));let m=this.P.find(v=>v!==o&&Math.abs(v.sw.z-l.z)<1.7&&v.sw.lane===l.lane);m&&l.z>m.sw.z&&(o.goal=Math.max(o.K.lo,o.goal-.5))}l.update(e,o.v),o.st==="bubble"&&(l.y+=(1+Math.sin(this.t*3)*.08-l.y)*Math.min(1,e*5),o.a.root.position.y=l.y,o.a.roll=this.t*1.4,o.bub.position.set(l.x,l.y+.1,l.z),o.bub.scale.setScalar(1.7*o.a.size)),o.st==="ok"&&!o.a.talk&&o.a.wantGog("on"),r&&Math.abs(c)<.95&&Math.abs(l.x-i.x)<.72&&Math.abs(l.y-i.y)<.5&&!(o.bumped>this.t)&&(o.bumped=this.t+1.2,t.audio.sfx("bump"),t.rig.shake=.35,t.bits.splash((l.x+i.x)/2,i.z-.3,16,1.1,.05,-2),l.side(l.x<i.x?-1:1)||l.side(l.x<i.x?1:-1),t.v*=.82)}if(r&&t.phase!=="end"){let o=a+1;if(o!==this.rank){let l=o<this.rank;this.rank=o,t.hud.place(o,l),l&&t.audio.sfx("pass"),this.t-this.told>9&&!t.audio.busy&&t.cur&&!t.cur.q&&(this.told=this.t,t.audio.say(`You are in ${mM[o-1]} place!`,{who:"flap",opt:1}))}else this.shown||(this.shown=1,t.hud.place(o));t.hud.pack(this.P.map(l=>this.dist(l))),this.item&&(this.gt+=e,this.gt>3&&!t.hud.seen.item&&t.hud.tip("item","Tap the item to use it!"))}if(t.phase==="out"){t.outT-=e;let o=Math.ceil(t.outT-.4);o!==this.lastN&&o>0&&o<=3&&(this.lastN=o,t.hud.cheer(String(o),0,0),t.audio.sfx("count")),t.outT<=0&&(t.phase="go",i.a.swimTo=1,i.rest(),i.boost=.9,t.hud.card(null),t.hud.cheer("Go!",0,0))}}dispose(){for(let e of this.P)e.bub&&this.r.eng.over.remove(e.bub),this.r.eng.scene.remove(e.a.root),e.a.wantGog("up"),this.r.friends.free[e.n].push(e.a);for(let e of this.fly)(e.k==="bubble"?this.r.eng.over:this.r.eng.scene).remove(e.m);this.r.hud.racers(null),this.r.hud.item(null),this.r.hud.card(null)}},Io=class{constructor(e){this.c=e}start(e){this.r=e;let t=this.c,i=e.field;this.z0=e.sw.z-(e.audio.dur(t.q,"flap")+1.5)*e.cruise;let s=38;this.z1=this.z0-s,e.hud.banner({q:t.q,by:"flap",rule:1}),e.audio.sfx("sign"),e.audio.say(t.q,{who:"flap",now:1}),this.sg=[-1,1].map(o=>{let l=Rt("rule");return l.position.set(o*2.35,0,this.z0),e.eng.scene.add(l),l}),this.f=e.friends.make({c:"flap",ride:"ring2",pose:"whistle",sc:1.05},2,e.sw.z-24),this.f.ry=-.4,this.f.goal={x:1.95,d:4.6};let a=o=>this.z0-o,r=(o,l,c=0)=>i.add("shell",o,l,{y:c});if(t.ban==="up")[7,20,32].forEach((o,l)=>{let c=[2,0,1][l];[0,1,2].forEach(h=>{h!==c&&i.add("log",h,a(o))});for(let h=-2;h<=2;h++)r(1,a(o+5+h*1.3),1.25-h*h*.16)});else if(t.ban==="dive"){[9,26].forEach(o=>[0,1,2].forEach(l=>i.add("log",l,a(o))));for(let o of[15,32])for(let l=-2;l<=2;l++)r(1,a(o+l*1.3),-1.25+l*l*.1)}else if(t.ban==="side"){[10,25].forEach(o=>[0,1,2].forEach(l=>i.add("log",l,a(o))));for(let o=0;o<12;o++)r(Math.floor(o/3)*2%3,a(3+o*2.7))}else{let o=1;for(let l=4,c=0;l<s-2;l+=1.7,c++)c%5===4&&(o=Po(o+gi([-1,1]),0,2),l+=1.5),[0,1,2].forEach(h=>{h!==o&&r(h,a(l))})}}get inside(){let e=this.r.sw.z;return e<this.z0&&e>this.z1}saw(e){!this.done&&this.inside&&e===this.c.ban&&(this.bad=1,this.r.race.foul(this.c.f),this.r.log.push({q:this.c,ok:!1,call:1}),this.end())}update(){let e=this.r,t=e.sw.z;if(!this.in&&t<this.z0){this.in=1,e.hud.cheer("Follow the rule!",0,0);let i=e.race?.P.find(s=>s.n==="max");i&&this.c.ban==="up"&&!e.race.maxFoul&&Math.abs(e.race.dist(i))<12&&(e.race.maxFoul=1,this.mx=i,this.mt=1.6)}this.mx&&(this.mt-=.016)<0&&(this.mx.sw.jump(),e.race.cardRival(this.mx),e.audio.say("Max jumped! Yellow card for Max!",{who:"flap",opt:1}),this.mx=null),t<=this.z1&&(e.log.push({q:this.c,ok:!0,call:1}),e.audio.sfx("nice"),e.add(5),e.hud.cheer("Fair play!",0,5),this.end())}end(){this.done=!0,this.stop()}again(){this.r.audio.say(this.c.q,{who:"flap"})}stop(){if(this.done=!0,this.f&&(this.f.goal=null,this.f.bye=1,this.f=null),this.sg){let e=this.sg,t=this.r.eng;setTimeout(()=>e.forEach(i=>t.scene.remove(i)),2500),this.sg=null}this.r.hud.fade(.4)}};var r0=n=>typeof n=="string"?n.replace(/’/g,"'"):n,Lo=n=>{for(let e of["q","a","f","s","cue"])n[e]&&(n[e]=r0(n[e]));return n.w&&(n.w=n.w.map(r0)),n},ua=n=>{if(!dn[n])throw new Error("No picture: "+n);return dn[n]},k=(n,e,t,i,s={})=>Lo(s.pic?{k:"G",d:n,q:e,...s,pic:1,a:ua(t),w:i.map(ua),names:Object.fromEntries([t,...i].map(a=>[ua(a),a])),ans:t}:{k:"G",d:n,q:e,a:t,w:i,...s}),ot=(n,e,t,i={})=>Lo({k:"P",d:n,q:e,who:t.map(s=>s.hold?{...s,hold:ua(s.hold)}:s),f:e,...i}),Li=(n,e,t,i,s,a={})=>Lo({k:"C",d:n,by:e,q:t,want:Object.fromEntries(Object.entries(i).map(([r,o])=>[ua(r),o])),no:s.map(ua),names:Object.fromEntries([...Object.keys(i),...s].map(r=>[ua(r),r])),f:"Thank you! That looks yummy!",fby:e,...a}),Kt=(n,e,t,i,s=[],a={})=>Lo({k:"B",d:n,by:e,cue:t,q:t,s:i,a:i,x:s,...a}),xs=(n,e,t,i,s,a={})=>Lo({k:"W",d:n,scene:e,q:t,a:i,w:s,...a}),_e=(n,e,t,i={})=>({c:n,ride:e,cap:t,...i});var o0=[k(1,"You wear {} to see clearly underwater.","goggles",["a towel","flip-flops"]),k(1,"After swimming, dry yourself with {}.","a towel",["a whistle","some ice"]),k(1,"It's very sunny! Put some {} on your skin.","sunscreen",["soup","sand"]),k(1,"Coach Olive blows her {} to start the race.","whistle",["nose","soup"]),k(1,"I'm thirsty. Where is my water {}?","bottle",["balloon","slide"]),k(1,"You need a {} to open your locker.","key",["cookie","duck"]),k(1,"You wear it on your head.","cap",["flip-flops","backpack"],{pic:1,f:"You wear a cap on your head."}),k(2,"The ground is hot! What do you wear on your feet?","flip-flops",["goggles","gloves"],{pic:1,f:"You wear flip-flops on your feet."}),k(2,"Bean can't swim well yet. What helps her float?","A life jacket",["A hammer","A heavy bag"],{f:"A life jacket helps her float."}),k(2,"What should you do right before you get in the pool?","Take a shower.",["Take a nap.","Take a bus."],{f:"Take a shower before you get in the pool."}),k(2,"Your hair is wet. What do you need?","A hair dryer",["A hairy spider","A fish tank"],{f:"You need a hair dryer."}),k(2,"Which one do you NOT need at the pool?","skis",["goggles","sunscreen"],{pic:1,f:"You don't need skis at the pool."}),k(2,"Put your wet swimsuit in a {} bag.","plastic",["sleeping","tea"]),k(2,"Goggles are for your eyes, and a swim cap is for your {}.","head",["knees","teeth"]),k(2,"Look! I brought my winter coat to the pool!","It's summer, Dad!",["You're welcome, Dad!","Good night, Dad!"],{by:"dad"}),k(2,"It rings loudly and wakes you up in the morning.","alarm clock",["bed","toothbrush"],{pic:1,f:"An alarm clock wakes you up in the morning."}),k(3,"My goggles are too loose. What should I do?","Make them tighter.",["Make them wetter.","Eat them slowly."],{f:"Your goggles are loose, so make them tighter."}),k(3,"The floor is slippery. What should you do?","Walk slowly.",["Run fast.","Jump high."],{f:"The floor is slippery, so walk slowly."}),k(3,"If you forget your towel, you will {}.","stay wet",["win the race","fly home"]),k(3,"Sunscreen protects your skin from the {}.","sun",["fish","soap"]),k(3,"This swimsuit is too small for me. I need a {} one.","bigger",["smaller","slower"]),k(3,"Life jackets aren't toys. They keep you {}.","safe",["hungry","sleepy"]),k(3,"How long should we warm up before swimming?","For ten minutes.",["At ten o'clock.","With ten ducks."],{f:"We should warm up for ten minutes."}),k(4,"Pip packed everything except his goggles. What did he leave at home?","His goggles",["Everything","His bag"],{f:"He left his goggles at home."}),k(4,"Miso is shaking, and her lips are blue. How does she feel?","She is cold.",["She is bored.","She is full."],{f:"Miso is shaking because she is cold."}),k(4,"Don't forget {} your towel tomorrow.","to bring",["bringing","brought"]),k(4,"Which one is true?","Goggles keep water out of your eyes.",["Flip-flops help you swim faster.","A swim cap makes you invisible."],{f:"Goggles keep water out of your eyes."}),k(4,"I packed my bag {} I went to bed.","before",["under","between"]),k(5,"The pool opens at nine. It's eight thirty now. How long do we have to wait?","Thirty minutes",["Nine hours","Eight days"],{f:"We have to wait thirty minutes."}),k(5,"If your ears hurt underwater, you should {}.","come up slowly",["go down deeper","start singing"]),k(5,"I've already packed my swimsuit, so I don't need to pack it {}.","again",["never","yesterday"]),k(5,"Dad packed so many hot dogs that {}.","his bag wouldn't close",["his bag was empty","his bag was very light"])],l0=[ot(1,"Swim to the puppy on the yellow duck.",[_e("bean","duck"),_e("bean","ring"),_e("miso","duck")]),ot(1,"Find the one who is wearing a green cap.",[_e("miso","ring","green",{gog:""}),_e("miso","ring","pink",{gog:""}),_e("ollie","ring","red",{gog:""})]),ot(1,"Mr. Flap is a penguin. Where is he?",[_e("flap","ring"),_e("max","ring2"),_e("ollie","ring")],{f:"Here he is! Mr. Flap is a penguin."}),ot(1,"Dad is holding an ice cream cone.",[_e("dad","ring",null,{hold:"ice cream"}),_e("dad","ring",null,{hold:"hot dog"}),_e("bean","ring",null,{hold:"ice cream"})]),ot(1,"Swim to Dad. He looks sad today.",[_e("dad","ring",null,{mood:"sad"}),_e("dad","ring",null,{mood:"happy"}),_e("ollie","ring",null,{mood:"happy"})]),ot(2,"Swim to the tallest one.",[_e("dad","raft"),_e("bean","raft"),_e("miso","raft")]),ot(2,"Dad is holding a banana, not a hot dog.",[_e("dad","ring",null,{hold:"banana"}),_e("dad","ring",null,{hold:"hot dog"}),_e("dad","ring",null,{hold:"ice cream"})]),ot(2,"The kitten isn't happy. She is very angry!",[_e("miso","ring",null,{mood:"angry"}),_e("miso","ring",null,{mood:"happy"}),_e("bean","duck",null,{mood:"angry"})]),ot(2,"Swim to the otter on the pink flamingo.",[_e("ollie","flamingo"),_e("ollie","duck"),_e("flap","flamingo")]),ot(2,"This puppy has a blue cap and a balloon.",[_e("bean","ring","blue",{hold:"balloon",gog:""}),_e("bean","ring","red",{hold:"balloon",gog:""}),_e("bean","ring","blue",{hold:"banana",gog:""})]),ot(2,"Someone is waving at you. Swim to her!",[_e("ollie","raft",null,{pose:"wave",mood:"happy"}),_e("ollie","raft",null,{pose:"sad",mood:"sad"}),_e("ollie","raft",null,{pose:"idle"})]),ot(3,"Max is wearing a red cap, but he isn't holding anything.",[_e("max","ring","red",{gog:""}),_e("max","ring","red",{hold:"banana",gog:""}),_e("max","ring","blue",{gog:""})]),ot(3,"Not the one on the duck. Not the one on the flamingo. Swim to the other one!",[_e("miso","ring"),_e("bean","duck"),_e("max","flamingo")]),ot(3,"The raccoon with the pizza looks surprised.",[_e("max","ring",null,{hold:"pizza",mood:"wow"}),_e("max","ring",null,{hold:"pizza",mood:"smug"}),_e("miso","ring",null,{mood:"wow"})]),ot(3,"She has an umbrella because she is afraid of the rain.",[_e("miso","ring",null,{hold:"umbrella",mood:"sad"}),_e("miso","ring",null,{hold:"fish",mood:"sad"}),_e("miso","ring",null,{hold:"ball"})]),ot(3,"Everyone is jumping except one. Swim to the one who is standing still.",[_e("bean","raft",null,{pose:"idle"}),_e("miso","raft",null,{pose:"cheer"}),_e("dad","raft",null,{pose:"cheer"})]),ot(4,"The coach is holding something you can read.",[_e("ollie","ring",null,{hold:"book"}),_e("ollie","ring",null,{hold:"pizza"}),_e("ollie","ring",null,{hold:"ball"})],{f:"You can read a book."}),ot(4,"She is holding something cold and sweet.",[_e("bean","ring",null,{hold:"ice cream"}),_e("bean","ring",null,{hold:"soup"}),_e("bean","ring",null,{hold:"lemon"})],{f:"Ice cream is cold and sweet."}),ot(4,"Mr. Flap is holding something that tells you the time.",[_e("flap","ring",null,{hold:"alarm clock"}),_e("flap","ring",null,{hold:"trophy"}),_e("flap","ring",null,{hold:"balloon"})],{f:"A clock tells you the time."}),ot(4,"Both raccoons have blue caps, but only one is smiling. Find him!",[_e("max","ring","blue",{mood:"happy",gog:""}),_e("max","ring","blue",{mood:"angry",gog:""}),_e("miso","ring","red",{mood:"happy",gog:""})],{f:"This raccoon has a blue cap, and he is smiling."}),ot(3,"Don't go to the puppy with the apple. Go to the one with the yellow fruit.",[_e("bean","ring",null,{hold:"banana"}),_e("bean","ring",null,{hold:"apple"}),_e("bean","ring",null,{hold:"grapes"})],{f:"A banana is a yellow fruit."}),ot(5,"She is neither the tallest nor the shortest.",[_e("ollie","raft"),_e("dad","raft"),_e("bean","raft")],{f:"Olive is neither the tallest nor the shortest."}),k(2,"What does Max look like?","He has a striped tail.",["He likes pizza.","He is at school."],{f:"Max has a striped tail."}),k(2,"Bean is little, and her ears are {}.","floppy",["salty","noisy"]),k(3,"Dad is very tall, but his legs are {}.","short",["late","sour"]),k(3,"Who is that boy over there?","He's my brother.",["It's Tuesday.","It's under the desk."],{f:"He's my brother."}),k(4,"What does Miso like?","She likes warm water.",["She looks tired.","She is a kitten."],{f:"Miso likes warm water."}),k(4,"Olive is taller than Pip, and Dad is taller than Olive. Who is the tallest?","Dad",["Olive","Pip"],{f:"Dad is the tallest of the three."}),k(5,"Max is as tall as Pip. What does that mean?","They are the same height.",["Max is taller.","Pip is taller."],{f:"Max and Pip are the same height."})],c0=[Li(1,"dad","I'd like two hot dogs and a glass of milk, please.",{"hot dog":2,milk:1},["hamburger","banana","juice"]),Li(1,"bean","Can I have an apple and two strawberries, please?",{apple:1,strawberry:2},["banana","orange","grapes"]),Li(1,"miso","I'd like three fish, please.",{fish:3},["shrimp","cheese","carrot"]),Li(2,"ollie","I need a banana, a lemon, and some grapes.",{banana:1,lemon:1,grapes:1},["corn","peach","egg"]),Li(2,"bean","I'm thirsty, not hungry. Two juices, please!",{juice:2},["cookie","bread","pizza"]),Li(2,"dad","It's Bean's birthday! We need a cake and three balloons.",{"birthday cake":1,balloon:3},["lemon","broccoli","umbrella"],{f:"Thank you! Happy birthday, Bean!"}),Li(3,"miso","I don't like sweet things. I'll have a sandwich and some soup.",{sandwich:1,soup:1},["cake","candy","donut"]),Li(3,"ollie","I need two carrots. Oh, and some corn, too!",{carrot:2,corn:1},["potato","banana","broccoli"]),Li(3,"bean","I'm making a fruit salad. I need an orange, a peach, and two bananas.",{orange:1,peach:1,banana:2},["egg","cheese","broccoli"],{f:"Thank you! My fruit salad is ready!"}),Li(3,"max","I want a hamburger, but no fries. And I want two donuts, please.",{hamburger:1,donut:2},["fries","hot dog","cookie"]),Li(4,"dad","Get something for each of us: an egg for Bean, a fish for Miso, and a pizza for me.",{egg:1,fish:1,pizza:1},["bread","shrimp","hot dog"]),Li(4,"miso","It's cold today. I want something hot to drink and a bowl of noodles.",{tea:1,noodles:1},["juice","bread","ice cream"]),Li(5,"dad","Bean has two cookies. I want one more than Bean!",{cookie:3},["donut","candy","chocolate"],{f:"Three cookies! That is one more than two."}),Li(5,"max","I'd like anything but vegetables. Two slices of cake will do.",{cake:2},["carrot","corn","broccoli"]),k(1,"Excuse me. {} I have some water, please?","Can",["Do","Am"]),k(1,"What would you like to eat?","I'd like a sandwich.",["I like my sister.","I'm seven years old."],{by:"miso",f:"I'd like a sandwich."}),k(2,"How much is this hot dog?","It's two dollars.",["It's two o'clock.","It has two legs."],{by:"dad",f:"It's two dollars."}),k(2,"This soup is very hot. {} before you eat it.","Blow on it",["Sit on it","Jump in it"]),k(2,"Would you like some more?","No, thanks. I'm full.",["No, thanks. I'm a spoon.","Yes, I was."],{by:"dad",f:"No, thanks. I'm full."}),k(3,"We ate all the cookies. There are {} left.","none",["many","three"]),k(3,"Lemons taste {}.","sour",["loud","round"]),k(3,"Give me a hamburger! Now!","Say “please,” Max.",["Say “goodbye,” Max.","You're welcome, Max."],{by:"max",f:"Say “please,” Max."}),k(3,"How many hot dogs did you eat?","Only five!",["Five years ago!","At five!"],{by:"bean",f:"I only ate five hot dogs!"}),k(4,"There is too {} salt in the soup.","much",["many","few"]),k(4,"I had a big lunch, {} I am still hungry.","but",["because","or"]),k(4,"Which snack is the healthiest?","An apple",["A donut","A candy bar"],{f:"An apple is the healthiest snack."}),k(5,"Dad was so hungry that he {}.","ate the whole pizza",["gave away his pizza","forgot about lunch"]),k(5,"Our rule: Rest for thirty minutes after lunch. Lunch ended at one. When can you swim?","At one thirty",["At noon","At one ten"],{f:"You can swim at one thirty."})],h0=[Kt(1,"dad","Dad wants to know the time. What does he ask?","Do you know the time?",["are"]),Kt(1,"dad","Dad is sinking! What does he shout?","Can you help me, please?",["does"]),Kt(1,"miso","Miso is happy with the new pool. What does she say?","The water is warm!",["are","be"]),Kt(1,"ollie","Coach Olive is proud of you. What does she say?","I am proud of you!",["is"]),Kt(2,"miso","Miso forgot her goggles. What does she ask?","Can I borrow your goggles?",["am"]),Kt(2,"miso","The water is too cold for Miso. What does she say?","My feet are freezing!",["is","be"]),Kt(2,"pip","Pip is late for class. What does he say?","I'm sorry I'm late.",["am"]),Kt(2,"max","Max is showing off. What does he say?","I am faster than you.",["is"]),Kt(2,"ollie","The race will start soon. What does Olive ask?","Are you ready to swim?",["is"]),Kt(3,"bean","Bean is hungry. What does she ask?","When can we eat lunch?",["eats"]),Kt(3,"ollie","Pip is running by the pool. What does Olive say?","Please don't run near the pool.",["running"]),Kt(3,"miso","The lesson was great. What does Miso say?","That was a lot of fun!",["were"]),Kt(3,"bean","Bean loves the way you swim. What does she say?","You are my favorite swimmer!",["is"]),Kt(3,"ollie","Dad is sinking again! What does Olive shout?","Don't worry! I've got you!",["am"]),Kt(4,"bean","Bean can't find her toy duck. What does she ask?","Have you seen my duck?",["see"]),Kt(4,"dad","Dad ate five hot dogs. What does he say?","My stomach hurts a little.",["hurting"]),Kt(4,"pip","You didn't hear the coach. What do you say?","Could you say that again, please?",["said"]),Kt(4,"ollie","It's raining hard. What does Olive say?","The race will have to wait.",["are"]),Kt(5,"pip","Max dropped his sandwich. What does Pip say?","Would you like some of mine?",["am"]),Kt(5,"miso","Miso swims better every day. What does she say?","I used to be afraid of water.",["being"]),k(1,"Which one is right?","I can swim.",["I can swims.","I swim can."],{f:"I can swim."}),k(1,"Which one is right?","She is my friend.",["She my friend is.","She are my friend."],{f:"She is my friend."}),k(2,"Which question is right?","Do you like swimming?",["Are you like swimming?","Does you like swimming?"],{f:"Do you like swimming?"}),k(2,"Which one is right?","There are two ducks.",["There is two ducks.","There are two duck."],{f:"There are two ducks."}),k(3,"Which one is right?","He doesn’t like carrots.",["He don’t like carrots.","He doesn’t likes carrots."],{f:"He doesn’t like carrots."}),k(3,"Which question is right?","Where did you go?",["Where you went?","Where did you went?"],{f:"Where did you go?"}),k(4,"Which one is right?","I was reading when you called.",["I am reading when you called.","I was read when you called."],{f:"I was reading when you called."}),k(4,"Which one is right?","She told me to wait.",["She told me waiting.","She said me to wait."],{f:"She told me to wait."}),k(5,"Which question is right?","Do you know where he is?",["Do you know where is he?","Do you know he is where?"],{f:"Do you know where he is?"})],u0=[[{k:"left",q:"Reach with your left arm!",no:"Left arm!"},{k:"right",q:"Now, reach with your right arm!",no:"Right arm!"},{k:"left",q:"Left arm again!",no:"Left!"},{k:"tap",q:"Kick your legs!",no:"Kick!"},{k:"dive",q:"Put your face in the water!",no:"Face down!"},{k:"up",q:"Turn your head and breathe!",no:"Breathe!"}],[{k:"right",q:"Stretch your right arm!",no:"Right arm!"},{k:"left",q:"Stretch the other arm!",no:"The other one!"},{k:"tap",q:"Your legs are sleeping. Wake them up!",no:"Kick!"},{k:"up",q:"You need some air!",no:"Breathe!"},{k:"dive",q:"Look down at the bottom!",no:"Look down!"},{k:"right",q:"Not your left arm. The other one!",no:"Right arm!"},{k:"tap",q:"Kick, kick, kick!",no:"Kick!"}],[{k:"up",q:"Come up and breathe in!",no:"Breathe!"},{k:"dive",q:"Blow bubbles in the water!",no:"Face down!"},{k:"left",q:"Pull the water with your left hand!",no:"Left!"},{k:"right",q:"Do the same with your right hand!",no:"Right!"},{k:"tap",q:"Make a big splash with your feet!",no:"Kick!"},{k:"left",q:"Your right arm is tired. Use the other one!",no:"Left arm!"},{k:"tap",q:"Don't stop kicking!",no:"Kick!"},{k:"up",q:"Don't forget to breathe!",no:"Breathe!"}]],d0=[k(1,"Kick with your {}.","legs",["ears","teeth"]),k(1,"When you swim, turn your head to {}.","breathe",["sing","sleep"]),k(1,"A fish can breathe underwater, but you {}.","can't",["can","aren't"]),k(2,"Slow down! You are swimming too {}.","fast",["slowly","late"]),k(2,"What do you do with your arms when you swim?","Pull the water back.",["Listen to the water.","Drink the water."],{f:"Pull the water back with your arms."}),k(2,"How often do you practice?","Every day",["In the pool","With my dad"],{f:"I practice every day."}),k(2,"First, put on your goggles. Then, {}.","get in the water",["eat your goggles","go to bed"]),k(2,"Your {} are at the ends of your arms.","hands",["feet","knees"]),k(3,"Don't hold your breath too long. You need {}.","air",["juice","socks"]),k(3,"Pip swims {} than he did yesterday.","better",["good","best"]),k(3,"I am out of breath! What do I need?","You need a short rest.",["You need a long race.","You need a new hat."],{by:"dad",f:"You need a short rest."}),k(3,"Keep your body straight, like a {}.","pencil",["banana","snail"],{pic:1,f:"Keep your body straight, like a pencil."}),k(3,"Practice makes you {}.","better",["greener","shorter"]),k(4,"She is a beautiful swimmer. She swims {}.","beautifully",["beautiful","beauty"]),k(4,"Stretch {} you swim, or your legs might hurt.","before",["during","but"]),k(4,"Pip kept trying, {} he was very tired.","even though",["so that","because of"]),k(4,"What happens if you breathe in underwater?","Water goes up your nose.",["You become a fish.","You swim faster."],{f:"If you breathe in underwater, water goes up your nose."}),k(5,"The harder you kick, the {} you go.","faster",["fastest","fast"]),k(5,"Pip finally learned the freestyle. “Finally” means it {}.","took a long time",["was very easy","never happened"])];var f0=[xs(1,"slip","What happened to Dad?","He slipped on a banana.",["He ate a banana.","He bought a banana."],{f:"Dad slipped on a banana."}),xs(2,"gull","What did the bird do?","It stole Dad's hot dog.",["It cooked Dad's hot dog.","It gave Dad a hot dog."],{f:"The bird stole Dad's hot dog."}),xs(2,"early","Who jumped first?","Dad did.",["Bean did.","Miso did."],{f:"Dad jumped first."}),xs(3,"icecream","Why did Bean smile again?","Miso gave her ice cream.",["She found her duck.","Miso gave her a book."],{f:"Bean smiled again because Miso gave her ice cream."}),xs(3,"push","Why did Max get a yellow card?","He pushed Miso.",["He ate too much.","He forgot his cap."],{f:"Max got a yellow card because he pushed Miso."}),xs(4,"backward","What was Max doing when he fell in?","He was walking backward.",["He was eating a pizza.","He was sleeping."],{f:"Max was walking backward when he fell in."}),xs(4,"boo","Why did Dad fall into the pool?","Bean surprised him.",["Bean pushed him.","He was too sleepy."],{f:"Dad fell into the pool because Bean surprised him."}),xs(3,"balls","How many balls did Dad drop?","He dropped two.",["He dropped all three.","He dropped none."],{f:"Dad had three balls, but he dropped two."}),k(1,"Yesterday, we {} to the pool.","went",["go","going"]),k(1,"What did you eat for breakfast?","I ate some toast.",["I am eating toast.","I will eat toast."],{f:"I ate some toast."}),k(2,"Dad {} asleep on the beach chair last night.","fell",["fall","falling"]),k(2,"Did you brush your teeth?","Yes, I did.",["Yes, I do it.","Yes, I am."],{by:"dad",f:"Yes, I did."}),k(2,"Oh no! Who broke my goggles?","I didn't do it!",["I don't like it!","I can't see it!"],{by:"miso",f:"I didn't do it!"}),k(2,"Bean lost her duck, and she {} for an hour.","cried",["cry","cries"]),k(2,"The gull flew away {} the hot dog.","with",["under","at"]),k(3,"I was thirsty, so I {} two bottles of water.","drank",["drink","drunk"]),k(3,"When Pip opened the box, a frog {} out!","jumped",["jumps","jumping"]),k(3,"First, Dad climbed the ladder. What happened next?","He jumped off.",["He bought a ladder.","He is a dad."],{f:"Dad climbed the ladder, and then he jumped off."}),k(3,"Miso washed her cap yesterday. Now, it is {}.","clean",["dirty","hungry"]),k(3,"How was your swimming lesson?","It was fun but hard.",["It is at the pool.","It will rain soon."],{by:"dad",f:"It was fun but hard."}),k(4,"I was taking a shower when the phone {}.","rang",["ring","was rung"]),k(4,"Dad put on two different socks because he was {}.","in a hurry",["in a pool","in a box"]),k(4,"Max said he was not scared, but his legs were shaking. How did Max feel?","He was scared.",["He was sleepy.","He was proud."],{f:"Max was scared, but he tried to hide it."}),k(4,"The snack bar was closed, so we {}.","went home hungry",["ate a big lunch there","bought three pizzas there"]),k(5,"By the time we got to the pool, the race {}.","had already started",["already starts","will start soon"]),k(5,"If Dad had looked down, he would have {} the banana.","seen",["see","saw"]),k(5,"Nobody told Bean about the surprise party. What does that mean?","Bean didn't know.",["Bean told everyone.","Bean planned it."],{f:"Bean didn't know about the surprise party."})],ut=(n={})=>({c:"bean",ride:"raft",pose:"idle",...n}),p0=[ot(1,"Bean is in the box.",[ut({at:[0,.03,0],props:[["box",0,.12,0]]}),ut({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ut({at:[.34,0,.1],props:[["box",-.25,.12,-.1,0,.85]]})]),ot(1,"Bean is on the box.",[ut({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ut({at:[0,.03,0],props:[["box",0,.12,0]]}),ut({at:[.36,0,.1],props:[["crate",-.25,.12,-.1,0,.85]]})]),ot(1,"Bean is under the umbrella.",[ut({at:[.05,0,.28],props:[["shade",0,.1,-.15,0,.82]]}),ut({at:[0,0,.15],hold:"ball"}),ut({at:[0,.03,0],props:[["basket",0,.12,0,0,1.05]]})]),ot(2,"Bean is behind the box. You can only see her head.",[ut({at:[0,0,-.38],props:[["crate",0,.12,.2,0,.92]]}),ut({at:[0,0,.38],props:[["crate",0,.12,-.25,0,.92]]}),ut({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]})]),ot(2,"Bean is between two balls.",[ut({at:[0,0,.1],props:[["ball",-.45,.42,.1,0,.8],["ball",.45,.42,.1,1,.8]]}),ut({at:[.35,0,.1],props:[["ball",-.4,.42,.1,0,.8],["ball",-.05,.42,-.35,1,.8]]}),ut({at:[-.3,0,.1],props:[["ball",.35,.42,.1,0,.8]]})]),ot(2,"Bean is in front of the box.",[ut({at:[0,0,.38],props:[["crate",0,.12,-.25,0,.92]]}),ut({at:[0,0,-.38],props:[["crate",0,.12,.2,0,.92]]}),ut({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]})]),ot(3,"Bean is hiding in the basket, not in the box.",[ut({at:[0,.03,0],props:[["basket",0,.12,0,0,1.05]]}),ut({at:[0,.03,0],props:[["box",0,.12,0]]}),ut({at:[.34,0,.1],props:[["basket",-.25,.12,-.1,0,.85]]})]),ot(3,"Bean is next to the box, but she is not in it.",[ut({at:[.36,0,.1],props:[["box",-.25,.12,-.1,0,.85]]}),ut({at:[0,.03,0],props:[["box",0,.12,0]]}),ut({at:[.05,0,.28],props:[["shade",0,.1,-.15,0,.82]]})]),ot(3,"She is not on the box. She is not in the box. She is behind it!",[ut({at:[0,0,-.38],props:[["crate",0,.12,.2,0,.92]]}),ut({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ut({at:[0,.03,0],props:[["box",0,.12,0]]})]),ot(4,"Bean found a cool place out of the sun.",[ut({at:[.05,0,.28],props:[["shade",0,.1,-.15,0,.82]]}),ut({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ut({at:[0,0,.1],props:[["ball",-.45,.42,.1,0,.8],["ball",.45,.42,.1,1,.8]]})],{f:"It is cool under the umbrella."}),ot(4,"Bean is using the box as a chair.",[ut({pose:"sit",at:[0,.4,.05],props:[["crate",0,.12,-.05,0,.85]]}),ut({at:[0,0,-.38],props:[["crate",0,.12,.2,0,.92]]}),ut({at:[0,.03,0],props:[["box",0,.12,0]]})],{f:"Bean is sitting on the box."}),k(1,"The fish are {} the water.","in",["on top of","between"]),k(1,"Where is your cap?","It's on my head.",["It's my favorite.","It's noon."],{by:"miso",f:"It's on my head."}),k(2,"The boat goes {} the bridge.","under",["between","on"]),k(2,"Where does Dad keep his hot dogs?","In the fridge",["In the morning","With ketchup"],{f:"Dad keeps his hot dogs in the fridge."}),k(2,"Bean is hiding. Where should we {} for her?","look",["sneeze","cook"]),k(2,"The snack bar is next {} the pool.","to",["of","in"]),k(3,"Go straight and turn {} at the big tree.","left",["late","light"]),k(3,"The towel fell {} the chair.","off",["up","at"]),k(3,"Dad looked everywhere, but he {} find Bean.","couldn't",["can","could"]),k(3,"The lifeguard sits high up so she can {}.","see everyone",["sleep better","swim faster"],{f:"The lifeguard sits high up so she can see everyone."}),k(4,"Swim {} the pool, from one side to the other.","across",["during","since"]),k(4,"Bean is hiding somewhere high up. Where could she be?","Up in the tree",["Under the mat","In the sand"],{f:"She could be up in the tree."}),k(4,"Miso is standing in front of Pip, so Pip is {} Miso.","behind",["above","inside"]),k(5,"You can't see Bean, but her tail is sticking out of the basket. Where is she?","Inside the basket",["Far from the basket","Under the pool"],{f:"Bean is inside the basket."}),k(5,"The shower room is opposite the lockers. It is {} the lockers.","across from",["on top of","far below"])],m0=[k(1,"Why are you eating ice cream?","Because it's hot today.",["Because it's a chair.","Because I'm asleep."],{by:"bean",f:"I'm eating ice cream because it's hot today."}),k(1,"Why are you crying, Bean?","I lost my duck.",["I have a duck.","I like ducks."],{by:"dad",f:"I'm crying because I lost my duck."}),k(1,"Dad can't swim today because he is {}.","sick",["a dad","swimming"]),k(2,"Why do we wear swim caps?","To keep hair out of the water",["To look like an egg","To carry our lunch"],{by:"bean",f:"We wear swim caps to keep hair out of the water."}),k(2,"Why did you run?","Because I was late",["Because I was asleep","Because it was slow"],{by:"dad",f:"I ran because I was late."}),k(2,"It's raining, {} let's stay inside.","so",["but","or"]),k(2,"I can't open the door because I don't have the {}.","key",["soap","spoon"]),k(2,"Why does Dad always sink?","He forgets to kick.",["He never sinks.","He is on the grass."],{by:"bean",f:"Dad always sinks because he forgets to kick."}),k(2,"Why is the penguin wearing a whistle?","He is the referee.",["He is a whistle.","He is very cold."],{by:"bean",f:"He is wearing a whistle because he is the referee."}),k(3,"Why can't fish close their eyes?","They have no eyelids.",["They have no tails.","They have no beds."],{by:"bean",f:"Fish can't close their eyes because they have no eyelids."}),k(3,"Why do ducks stay dry in the water?","Their feathers are oily.",["They have umbrellas.","They swim in milk."],{by:"bean",f:"Ducks stay dry because their feathers are oily."}),k(3,"The water is deep here, so {}.","stay with a grown-up",["swim alone","take off your life jacket"],{f:"The water is deep here, so stay with a grown-up."}),k(3,"Dad is wearing sunglasses because {}.","it's too bright",["it's too dark","it's too quiet"]),k(3,"I drank a lot of water because I was {}.","thirsty",["full","wet"]),k(3,"Why do we rest after lunch?","So our stomachs feel better",["So our lunch gets cold","So we can skip dinner"],{by:"bean",f:"We rest after lunch so our stomachs feel better."}),k(3,"Miso stopped swimming {} she was tired.","because",["so","but"]),k(4,"The pool was closed, so the kids were {}.","disappointed",["excited","delicious"]),k(4,"Why does the moon look bigger than a star?","It is much closer to us.",["It eats more food.","It is a lamp."],{by:"bean",f:"The moon looks bigger because it is much closer to us."}),k(4,"Bean speaks quietly {} the baby is sleeping.","because",["although","during"]),k(4,"Pip trained hard so that he {} win the race.","could",["didn't","was"]),k(4,"Although it was raining, {}.","we had a great time",["the ground was wet","there were clouds"]),k(4,"Why does wood float on water?","It is lighter than water.",["It is afraid of fish.","It is as heavy as a rock."],{by:"bean",f:"Wood floats because it is lighter than water."}),k(4,"We clapped {} Pip finished the race.","when",["during","or"]),k(5,"Dad brought two umbrellas in case {}.","he lost one",["he had no hands","it was sunny inside"],{f:"Dad brought two umbrellas in case he lost one."}),k(5,"Max lost the race because he looked back too many times. What should he do next time?","Keep looking ahead",["Look back more","Start later"],{f:"Max should keep looking ahead next time."}),k(5,"Unless you wear sunscreen, you {}.","will get a sunburn",["won't get a sunburn","will be safe all day"]),k(3,"The ice melted. Why?","Someone left it in the sun.",["Someone put it in the freezer.","Someone painted it."],{by:"bean",f:"The ice melted because someone left it in the sun."})],g0=[k(1,"Hi! Nice to meet you!","Nice to meet you, too!",["See you tomorrow!","You're welcome!"],{by:"ollie",f:"Nice to meet you, too!"}),k(1,"Thank you for your help!","You're welcome!",["I'm sorry!","Yes, please!"],{by:"bean",f:"You're welcome!"}),k(1,"I'm sorry I'm late.","That's okay.",["That's a clock.","Good night."],{by:"dad",f:"That's okay."}),k(1,"Can I sit here?","Sure, go ahead.",["Sure, I can sit.","It's a chair."],{by:"miso",f:"Sure, go ahead."}),k(1,"I won the race!","Congratulations!",["Get well soon!","Don't be sad!"],{by:"max",f:"Congratulations!"}),k(2,"I have a cold.","I hope you feel better soon.",["Wear a swimsuit.","Me, too. I like it."],{by:"miso",mood:"sad",f:"I hope you feel better soon."}),k(2,"Let's go to the snack bar!","Good idea! I'm hungry.",["No, it was yesterday.","Yes, it's a bar."],{by:"dad",f:"Good idea! I'm hungry."}),k(2,"Do you want to play with me?","I'd love to!",["I played a dog.","Yes, it is."],{by:"bean",f:"I'd love to!"}),k(2,"Whose towel is this?","It's mine.",["It's me.","It's wet water."],{by:"ollie",f:"It's mine."}),k(2,"How was the movie?","It was really funny.",["It's in the theater.","I will watch it."],{by:"miso",f:"It was really funny."}),k(2,"What's the matter?","My tooth hurts.",["It does not matter to fish.","It's half past two."],{by:"dad",f:"My tooth hurts."}),k(2,"See you tomorrow!","See you! Take care!",["I see a bee!","Tomorrow is a day!"],{by:"ollie",f:"See you! Take care!"}),k(3,"I can’t find my other flip-flop.","Let me help you look.",["You look like a flip-flop.","I have two feet."],{by:"dad",mood:"sad",f:"Let me help you look."}),k(3,"Would you like to come to my party?","Yes, I'd love to.",["Yes, I came.","Yes, I am a party."],{by:"bean",f:"Yes, I'd love to."}),k(3,"You're a really good swimmer!","Thank you! I practice a lot.",["No, you can't.","Swimming is water."],{by:"ollie",f:"Thank you! I practice a lot."}),k(3,"May I speak to your coach?","Just a moment, please.",["She speaks loudly.","Yes, I am a coach."],{by:"flap",f:"Just a moment, please."}),k(3,"I'm nervous about the race.","Don't worry. You'll do great.",["You should be late.","The race is a race."],{by:"miso",mood:"sad",f:"Don't worry. You'll do great."}),k(3,"What are you going to do this weekend?","I'm going to visit my grandma.",["I visited my grandma.","It is on Saturday."],{by:"ollie",f:"I'm going to visit my grandma."}),k(3,"Which cap do you like better, the red one or the blue one?","The blue one",["Yes, I do.","Two caps"],{by:"miso",f:"I like the blue one better."}),k(4,"Do you mind if I open the window?","Not at all. Go ahead.",["I opened it yesterday.","The window is glass."],{by:"miso",f:"Not at all. Go ahead."}),k(4,"I'm afraid I broke your goggles.","It's all right. Accidents happen.",["You're welcome.","I am afraid of goggles."],{by:"dad",mood:"sad",f:"It's all right. Accidents happen."}),k(4,"How long have you been swimming?","For two years",["Two meters long","At two years"],{by:"flap",f:"I've been swimming for two years."}),k(4,"I don't think we can win.","Let's try our best anyway.",["Yes, we already won.","Then I don't think."],{by:"miso",mood:"sad",f:"Let's try our best anyway."}),k(4,"Guess what! I have two tickets to the water park!","Really? Lucky you!",["Oh, that’s too bad.","I guess it is a park."],{by:"bean",f:"Really? Lucky you!"}),k(4,"Could you turn down the music?","Sorry, I'll do it right away.",["The music turned left.","Yes, I could sing."],{by:"flap",f:"Sorry, I'll do it right away."}),k(5,"I've got butterflies in my stomach.","Are you nervous?",["Did you eat them?","Are they yellow?"],{by:"dad",f:"“Butterflies in my stomach” means “I am nervous.”"}),k(5,"This race? It's a piece of cake!","You mean it’s very easy?",["Can I have a bite?","Is it your birthday?"],{by:"max",f:"“A piece of cake” means very easy."}),k(5,"You should have told me earlier!","I'm sorry. I forgot.",["I will be early.","You told me nothing."],{by:"ollie",f:"I'm sorry. I forgot."}),k(5,"You're on stage next. Break a leg, Pip!","Thanks! I’ll do my best!",["Ouch! That’s mean!","Call a doctor!"],{by:"ollie",f:"“Break a leg” means good luck."})],b0=[k(1,"What should you do when you hear the starting whistle?","Start swimming!",["Go to sleep!","Eat lunch!"],{by:"flap",f:"When you hear the starting whistle, start swimming!"}),k(1,"Ready, set, {}!","go",["no","so"],{by:"flap"}),k(1,"What is your name, swimmer?","My name is Pip.",["It is my cap.","I am fine, thank you."],{by:"flap",f:"My name is Pip."}),k(1,"Go, Pip, go! You can {} it!","do",["did","does"],{by:"bean"}),k(2,"Which lane are you in?","I'm in lane four.",["I'm four years old.","I'm in a hurry."],{by:"flap",f:"I'm in lane four."}),k(2,"First, second, {}!","third",["three","thirty"]),k(2,"Max splashed me in the face!","That's not fair!",["That's my face!","Good night, Max!"],{by:"miso",mood:"sad",f:"That's not fair!"}),k(2,"Don't look {}! Just keep swimming!","back",["book","bark"]),k(2,"Max is {} than us. Let's catch him!","faster",["fast","fastest"]),k(2,"Swimmers, take your {}!","places",["pizzas","naps"],{by:"flap"}),k(2,"Hey, puppy! You are too slow!","Just watch me!",["Good morning!","Thank you very much!"],{by:"max",mood:"smug",f:"Just watch me!"}),k(3,"If you break the rules, you will get a {} card.","yellow",["birthday","library"],{by:"flap"}),k(3,"The crowd is cheering. They are very {}.","excited",["bored","quiet"]),k(3,"Don't give up! You are {} there!","almost",["never","yesterday"]),k(3,"How do you feel before a race?","I feel a little nervous.",["I feel with my hands.","I look like a race."],{by:"bean",f:"I feel a little nervous."}),k(3,"The race is one hundred meters {}.","long",["tall","old"]),k(3,"Dad cheered so loudly that he lost his {}.","voice",["elbow","Monday"]),k(3,"Bean finished before Miso, and Miso finished before Max. Who came last?","Max",["Bean","Miso"],{f:"Max came last."}),k(3,"What will you do if you lose?","I'll shake hands and try again.",["I lost my hands.","I won yesterday."],{by:"ollie",f:"I'll shake hands and try again."}),k(4,"Two swimmers are in front of you. What place are you in?","Third",["Second","First"],{f:"You are in third place."}),k(4,"Max was winning {} he slipped.","until",["because of","during"]),k(4,"A winner must be fast and must also {} the rules.","follow",["break","swallow"]),k(4,"Pip was in last place, but he swam {} and passed two swimmers.","harder",["hardly","slower"]),k(4,"The race was a tie. What does that mean?","They finished together.",["Max wore a tie.","Nobody finished."],{f:"A tie means they finished together."}),k(5,"Max started before the whistle. That is called a {} start.","false",["funny","full"],{by:"flap"}),k(5,"Last time, it took thirty seconds. Today, you were two seconds faster. How long did it take today?","Twenty-eight seconds",["Thirty-two seconds","Two seconds"],{f:"It took twenty-eight seconds."}),k(5,"It doesn't matter if you win or lose, {} you do your best.","as long as",["as tall as","as soon as"]),k(5,"You passed the swimmer in second place. What place are you in now?","Second",["First","Third"],{f:"If you pass the second swimmer, you are in second place."})],x0=[{d:1,q:"No jumping!",ban:"up",f:"You jumped!"},{d:1,q:"No diving here!",ban:"dive",f:"You dived!"},{d:2,q:"Stay in your lane!",ban:"side",f:"You changed lanes!"},{d:2,q:"Don't pick up any shells!",ban:"shell",f:"You took a shell!"},{d:3,q:"You may dive, but you may not jump.",ban:"up",f:"You jumped!"},{d:3,q:"Please keep your head above the water.",ban:"dive",f:"You dived!"},{d:4,q:"Changing lanes is not allowed.",ban:"side",f:"You changed lanes!"},{d:4,q:"Leave the shells where they are.",ban:"shell",f:"You took a shell!"}],v0=[{d:1,q:"Jump over the logs!",do:"jump",no:"Jump!"},{d:1,q:"Dive under the bar!",do:"dive",no:"Dive!"},{d:1,q:"Go to the left lane!",lane:0,no:"Left!"},{d:1,q:"Go to the right lane!",lane:2,no:"Right!"},{d:1,q:"Swim in the middle lane!",lane:1,no:"The middle!"},{d:2,q:"Watch out! Crabs on the left!",not:0,no:"Not left!"},{d:2,q:"Careful! Ducks on the right!",not:2,k:"duck",no:"Not right!"},{d:2,q:"Don't swim in the middle!",not:1,no:"Not the middle!"},{d:2,q:"Don't jump! Dive!",do:"dive",no:"Dive!"},{d:2,q:"Not the left lane! The right lane!",lane:2,no:"Right!"},{d:2,q:"Take the ramp on the right!",do:"ramp",at:2,no:"On the right!"},{d:3,q:"Something is floating on the water. Jump over it!",do:"jump",no:"Jump!"},{d:3,q:"Only the middle lane is safe.",lane:1,no:"The middle!"},{d:3,q:"The left lane and the middle lane are closed.",lane:2,k:"duck",no:"Right!"},{d:3,q:"Swim between the crabs!",lane:1,no:"Between!"},{d:3,q:"There is a ramp on the left. Take it!",do:"ramp",at:0,no:"On the left!"},{d:4,q:"It's too high to jump over. Go under it!",do:"dive",no:"Under!"},{d:4,q:"It's too low to dive under. Go over it!",do:"jump",no:"Over!"},{d:4,q:"You can go anywhere except the left lane.",not:0,no:"Not left!"},{d:4,q:"Every lane is blocked except the one on the right.",lane:2,k:"duck",no:"Right!"},{d:5,q:"Neither the left nor the right is safe.",lane:1,no:"The middle!"},{d:5,q:"There are crabs in every lane but the left one.",lane:0,no:"Left!"}],y0=[{d:1,pre:"Banana time!",q:"Watch out! Banana on the left!",not:0,k:"banana",no:"Not left!"},{d:1,pre:"Catch this!",q:"Banana on the right!",not:2,k:"banana",no:"Not right!"},{d:2,pre:"Banana time!",q:"Don't stay in the middle!",not:1,k:"banana",no:"Not the middle!"},{d:3,pre:"Catch this!",q:"Bananas on both sides! Swim between them!",lane:1,k:"banana",no:"The middle!"},{d:3,pre:"Banana time!",q:"Only the right side is clear!",lane:2,k:"banana",no:"Right!"},{d:4,pre:"Catch this!",q:"Stay away from the left and the middle!",lane:2,k:"banana",no:"Right!"}];var Sh=[{cast:{ollie:[-.75,-.35,{hold:null}],pip:[.55,.3],bean:[1.25,.45],miso:[1.75,-.25],dad:[-1.85,.1]},cam:"wide",wait:.8},["ollie","Good morning, Splash School!",{mood:"happy",pose:"wave"}],["ollie","I have good news and bad news.",{mood:"sad"}],["bean","Good news first, please!",{mood:"happy",pose:"cheer"}],["ollie","There's a big race this summer. It's the World Splash Cup!",{mood:"happy",pose:"proud"}],["miso","Wow! And what's the bad news?",{mood:"wow",pose:"think"}],["ollie","If we don't win the cup, our pool will close.",{mood:"sad",pose:"sad"}],{cam:"wide",ct:.5,wait:.2,do:function*(n){for(let e of["pip","bean","miso","dad"])n.pose(e,"shock").mood(e,"wow");n.audio.sfx("gasp"),yield*n.wait(1),n.enter("max",3.1,.5,{gog:"on"}),yield*n.walk("max",.55+1.05,1.1,1.1);for(let e of["pip","bean","miso","dad"])n.pose(e,"idle").mood(e,"normal")}},["max","You? Win? Ha! Your dad can’t even float!",{mood:"smug",pose:"laugh"}],["dad","Of course I can float! Watch this!",{mood:"angry",pose:"proud"}],{cam:"pool",ct:.4,do:function*(n){yield*n.walk("dad",-1,1.15,.7),n.pose("dad","cheer").mood("dad","happy"),yield*n.wait(.5),yield*n.leapIn("dad",-.5,2.6,4.2,!0),yield*n.wait(1.7)}},["bean","Dad? … Dad?!",{mood:"wow",pose:"shock"}],{cam:"pool",ct:0,do:function*(n){n.A.dad.st="water",n.A.dad.a.play("gulp",7).mood("squeeze"),n.audio.sfx("splash"),n.bits.splash(n.A.dad.x,n.z+n.A.dad.z,40,1.3),yield*n.wait(1.1),n.A.dad.a.play("float",5)}},["dad","See? I floated… at the bottom.",{mood:"happy"}],["ollie","Hmm. We have a lot of work to do.",{mood:"sleepy",pose:"think"}],["pip","Don't worry, Coach. We can do it!",{mood:"happy",pose:"cheer"}]],Th={1:[{cast:{ollie:[-1.3,-.1],pip:[0,.35],bean:[.85,.5],dad:[1.75,-.05,{hold:"hot dog"}]},cam:"wide",wait:.5},["ollie","First, we need the right things for swimming."],["dad","I'm ready! I have a winter coat and ten hot dogs!",{mood:"happy",pose:"proud"}],["bean","Dad! It's summer!",{mood:"happy",pose:"laugh",look:"dad"}],["ollie","Pip, swim to the right answers. Ready, set, splash!",{mood:"happy",pose:"point"}]],2:[{cast:{flap:[-1,.1],pip:[.6,.35],miso:[1.35,.1],max:[2,-.3,{mood:"smug"}]},cam:"wide",wait:.5},["flap","Hello. I am Mr. Flap, the referee.",{pose:"whistle"}],["flap","I need to check everyone in the pool."],["flap","But you all look the same to me!",{mood:"sad",pose:"think"}],["pip","Don't worry! I'll find them for you.",{mood:"happy",pose:"proud"}]],3:[{cast:{dad:[-1.35,.1,{pose:"sad",mood:"sad"}],ollie:[0,-.2],pip:[.85,.4],miso:[1.6,.1]},cam:"wide",wait:.5},["dad","I can't swim. I'm too hungry!",{mood:"sad",pose:"sad"}],["ollie","You ate breakfast ten minutes ago.",{mood:"sleepy"}],["dad","That was a long time ago!",{mood:"wow",pose:"shock"}],["miso","Look! Snacks are floating by. Let's get the right food!",{mood:"happy",pose:"point"}]],4:[{cast:{miso:[-1,.3],bean:[-.1,.5],ollie:[.95,-.1],pip:[1.75,.4]},cam:"wide",wait:.3},["miso","Oh no! The wind blew all my words away!",{mood:"wow",pose:"shock"}],["bean","Words my away too blew!",{mood:"sad",pose:"think"}],["ollie","I have no idea what you just said.",{mood:"sleepy"}],["ollie","Pip, please put the words in the right order!",{pose:"point"}]],5:[{cast:{ollie:[-.75,.05],pip:[.55,.35],dad:[1.75,-.1]},cam:"wide",wait:.4},["ollie","Pip, you swim like a washing machine.",{mood:"sleepy"}],["pip","It's called the doggy paddle!",{mood:"angry",pose:"proud"}],["ollie","Today, you will learn the freestyle. It is much faster.",{mood:"happy"}],["ollie","Listen carefully, and move your body with me.",{pose:"point"}]],6:[{cast:{bean:[-.7,.45],ollie:[.7,0],pip:[1.6,.4]},cam:"wide",wait:.3},["bean","Coach! Something strange happened!",{mood:"wow",pose:"shock"}],["ollie","What happened?",{mood:"wow"}],["bean","Um… a lot of things happened.",{pose:"think"}],["ollie","Watch closely, Pip. Then, tell me everything.",{pose:"point"}]],7:[{cast:{bean:[0,.5],dad:[-1.45,-.05],pip:[1.35,.35]},cam:"wide",wait:.3},["bean","Let's play hide-and-seek!",{mood:"happy",pose:"cheer"}],["dad","I'm counting! One, two, three, ten!",{mood:"shut",pose:"proud",stay:1}],{cam:"wide",do:function*(n){yield*n.walk("bean",3.2,.6,.9),n.drop("bean"),n.mood("dad","wow")}},["dad","Where is she? I can't find her anywhere!",{mood:"wow",pose:"shock"}],["pip","I'll look for her!",{mood:"happy",pose:"point"}]],8:[{cast:{bean:[-.9,.45],dad:[.15,-.05],ollie:[1.6,.05]},cam:"wide",wait:.3},["bean","Why is water wet? Why do fish never blink? Why is Dad always hungry?",{mood:"wow"}],["dad","Hey!",{mood:"angry",pose:"shock"}],["ollie","Bean has one hundred questions today.",{mood:"sleepy",pose:"think"}],["ollie","Pip, can you answer her? Use the word “because.”",{mood:"happy",pose:"point"}]],9:[{cast:{max:[-1.4,.3,{mood:"smug"}],ollie:[-.2,-.1],miso:[.85,.35],pip:[1.7,.45]},cam:"wide",wait:.3},["max","My team never talks. Talking is for babies.",{mood:"smug",pose:"proud"}],["ollie","Good teams talk to each other. That's how they win.",{mood:"happy"}],["miso","So let's practice talking!",{mood:"happy",pose:"cheer"}],["pip","Good idea! I'm listening.",{mood:"happy"}]],10:[{cast:{flap:[0,-.2],pip:[1.15,.4],max:[-1.15,.4,{mood:"smug",gog:"on"}],dad:[2,-.2]},cam:"wide",wait:.5},["flap","Welcome to the School Cup!",{mood:"happy",pose:"cheer"}],["max","I have already made space for my trophy.",{mood:"smug",pose:"proud"}],["dad","And I have already eaten my lunch.",{mood:"happy",pose:"laugh"}],["flap","Play fair! If you break a rule, you get a yellow card.",{pose:"card"}],["flap","Two yellow cards make a red card!",{mood:"angry",pose:"card"}],["pip","Good luck, Max! Let's have fun!",{mood:"happy",pose:"wave"}]]},ko={5:[{cast:{ollie:[-.75,.05],pip:[.55,.35],bean:[1.5,.4]},cam:"wide",wait:.3},["ollie","You did it, Pip! That was real freestyle!",{mood:"happy",pose:"cheer"}],["bean","Pip doesn't look like a washing machine anymore!",{mood:"happy",pose:"laugh"}]],10:[{cast:{flap:[0,-.3,{hold:"trophy"}],pip:[1.05,.4,{mood:"happy"}],max:[-1.1,.4],ollie:[-2,-.2],bean:[1.75,.5],dad:[2.15,-.3]},cam:"wide",wait:.4},["flap","The winner of the School Cup is… Pip!",{mood:"happy",pose:"cheer"}],{cam:"wide",do:function*(n){n.pose("pip","cheer",6),n.pose("bean","cheer",6),n.pose("dad","cheer",6),n.audio.sfx("cheer");for(let e=-2;e<=2;e++)n.bits.confetti(e*.9,2.6,n.z+.6,40,1.1);yield*n.wait(1.8)}},["max","Not bad, puppy. Not bad.",{mood:"normal"}],["ollie","I got a letter from Jungle River. They want to race us!",{mood:"wow"}],["dad","A jungle? Are there hot dogs in the jungle?",{mood:"wow",pose:"think"}]]},Ah={*slip(n){n.cast({dad:[-2,.55],bean:[1.75,-.35],miso:[1.05,-.6]}),n.prop("b","banana",.05,.02,.75,.3,1.2),n.cam("wide"),n.mood("dad","happy"),yield*n.wait(.4),yield*n.walk("dad",0,.75,1.7),n.A.dad.ry=1.2,n.pose("dad","slip",8,.08).mood("dad","wow"),n.audio.sfx("slip"),n.pose("bean","shock").mood("bean","wow"),n.pose("miso","shock").mood("miso","wow"),n.A.dad.tilt=-.5;let e=n.fly("b",1.3,.6,1.9,.9,1.4);n.cam("pool",.5);let t=n.leapIn("dad",.5,2.7,4.4);for(let i=1,s=1,a=0;i||s;){let r=a;i&&(i=!t.next(r).done),s&&(s=!e.next(r).done),(i||s)&&(a=yield)}n.unprop("b"),yield*n.wait(.5),n.pose("bean","laugh").mood("bean","happy"),n.pose("miso","laugh").mood("miso","happy"),yield*n.wait(1.3)},*gull(n){n.cast({dad:[0,.3,{hold:"hot dog",mood:"happy"}],bean:[1.35,.1]}),n.cam("dad+bean"),yield*n.wait(.9),n.audio.sfx("gull");let e=n.prop("g","gull",-2.6,2.6,.3,Math.PI/2,1);yield*n.fly("g",-.05,1.75,.45,.75,-.2),n.hold("dad",null),n.prop("h","hot dog",-.05,1.42,.55),n.pose("dad","shock").mood("dad","wow"),n.audio.sfx("snatch"),n.cam("wide",.4);let t=n.fly("g",2.9,2.7,-.6,1,.1),i=n.fly("h",2.9,2.35,-.5,1,.1);for(let s=0,a=1,r=1;a||r;)a&&(a=!t.next(s).done),r&&(r=!i.next(s).done),(a||r)&&(s=yield);n.unprop("g"),n.unprop("h"),n.pose("dad","sad").mood("dad","sad"),n.pose("bean","laugh").mood("bean","happy"),yield*n.wait(1.4)},*early(n){n.cast({miso:[-1.35,.9],bean:[0,.95],dad:[1.35,.85],ollie:[2.1,-.6,{pose:"whistle"}]}),n.cam("pool");for(let e of["miso","bean","dad"])n.pose(e,"crouch",3);yield*n.wait(.9),n.mood("dad","happy"),yield*n.leapIn("dad",1.3,2.9,3.8),yield*n.wait(.35),yield*n.leapIn("bean",0,2.8,3.4),yield*n.wait(.35),yield*n.leapIn("miso",-1.3,2.8,3.4),yield*n.wait(1.2)},*icecream(n){n.cast({bean:[-.35,.35,{hold:"ice cream",mood:"happy"}],miso:[1.75,.1,{hold:"ice cream"}]}),n.cam("wide"),yield*n.walk("bean",-.1,.45,.7),n.hold("bean",null),n.prop("i","ice cream",.1,.6,.6),n.pose("bean","shock").mood("bean","wow"),yield*n.fly("i",.25,.12,1,.5,.3),n.audio.sfx("splat"),n.pose("bean","sad").mood("bean","sad"),n.cam("bean",.5),n.audio.sfx("aww"),yield*n.wait(1.5),n.cam("wide",.4),yield*n.walk("miso",.85,.45,1),n.face("miso","bean").face("bean","miso"),yield*n.wait(.3),n.hold("miso",null),n.face("bean",0),n.hold("bean","ice cream"),n.pose("bean","idle").mood("bean","happy"),n.mood("miso","happy"),n.audio.sfx("yay"),n.cam("bean+miso",.5),yield*n.wait(1.7)},*push(n){n.cast({miso:[.35,.95],max:[-1.7,.8,{mood:"smug"}],flap:[1.9,-.3]}),n.cam("wide"),yield*n.wait(.3),yield*n.walk("max",-.45,.95,.9),n.face("max","miso"),n.pose("max","push",6,.1).mood("max","angry"),n.audio.sfx("bump"),n.pose("miso","slip",8,.08).mood("miso","wow"),yield*n.leapIn("miso",.9,2.7,3),n.mood("max","smug").pose("max","laugh"),yield*n.wait(.5),n.audio.sfx("whistle"),yield*n.walk("flap",.75,.55,.7),n.face("flap","max"),n.pose("flap","card").mood("flap","angry"),n.prop("c","cardy",.98,1.38,.72,-.3,1.15),n.cam("max+flap",.4),n.pose("max","shock").mood("max","wow"),yield*n.wait(2)},*backward(n){n.cast({max:[-1.3,-.6,{mood:"smug"}],pip:[1.6,-.4],bean:[2,.1]}),n.cam("wide"),n.pose("max","proud"),yield*n.wait(.8);let e=n.A.max;e.ry=Math.PI,e.a.play("walk",7);let t=0;for(;t<1.6;)e.z=-.6+2*t/1.6,e.x+=(0*n.kx-e.x)*.02,t+=yield;n.pose("max","slip",8,.08).mood("max","wow"),n.audio.sfx("slip"),n.cam("pool",.5),yield*n.leapIn("max",-.4,2.7,3.2),n.pose("pip","laugh").mood("pip","happy"),n.pose("bean","laugh").mood("bean","happy"),yield*n.wait(1.7)},*boo(n){n.cast({bean:[.55,-.65],dad:[-2,.6]}),n.prop("x","crate",.55,0,-.05,0,1.15),n.pose("bean","crouch"),n.cam("wide"),yield*n.wait(.4),n.mood("dad","happy"),yield*n.walk("dad",-.15,.8,1.6),yield*n.wait(.35),n.A.bean.z=-.55,n.pose("bean","cheer",6).mood("bean","happy"),n.audio.sfx("boo"),yield*n.hop("bean",3.2),n.pose("dad","slip",8,.08).mood("dad","wow"),n.audio.sfx("gasp"),n.cam("pool",.45),yield*n.leapIn("dad",-.5,2.7,4.2),n.pose("bean","laugh",5),yield*n.wait(1.6)},*balls(n){n.cast({dad:[-1.9,.35]});let e=["p","q","r"];e.forEach((o,l)=>n.prop(o,"ball",0,0,0,l,.75).material.uniforms.uTint.value.set(1.15,.52,.92));let t=o=>e.slice(0,o).forEach((l,c)=>n.P[l].position.set(n.A.dad.x+.02,.385+1.22+c*.5,n.z+n.A.dad.z+.52));n.cam("wide"),n.pose("dad","push");let i=0,s=n.A.dad;for(s.ry=.9,s.a.play("walk",7);i<1.6;)s.x=(-1.9+1.5*i/1.6)*n.kx,t(3),i+=yield;s.ry=0,n.pose("dad","push").mood("dad","wow"),t(3),yield*n.wait(.15),n.audio.sfx("slip");let a=n.fly("r",1.5,.27,1,.8,.9);for(let o=0,l=1;l;)l=!a.next(o).done,t(2),l&&(o=yield);n.audio.sfx("bounce");let r=n.fly("q",-1.6,.27,1.2,.8,.7);for(let o=0,l=1;l;)l=!r.next(o).done,t(1),l&&(o=yield);n.audio.sfx("bounce"),n.mood("dad","sad"),t(1),yield*n.wait(1.6)}};var _0=v0,w0=x0,M0=u0,_t=[{id:"1-1",n:1,mood:"morning",name:"Get Ready!",goal:"Things we need",icon:"goggles",bank:o0,plan:"line G G hop G weave G K G under G G",land:"school",cross:"gate - rings",tip:[["goggles","You wear goggles to see underwater."],["cap","A cap is for your head."],["sunscreen","Sunscreen protects your skin from the sun."]]},{id:"1-2",n:2,mood:"noon",name:"Who Is It?",goal:"Describe people",icon:"sunglasses",bank:l0,plan:"weave P P ducks P G hop P P K G P",land:"plaza",cross:"- bridge -",tip:[["cap","She is wearing a red cap."],["balloon","He is holding a balloon."],["ladder","Dad is the tallest one."]]},{id:"1-3",n:3,mood:"golden",name:"Snack Rush",goal:"Order food politely",icon:"hot dog",bank:c0,plan:"line C G hop C G ramp C G C G",land:"snack",cross:"donut - -",tip:[["hot dog","I'd like two hot dogs, please."],["juice","Can I have some juice, please?"],["cake","No, thanks. I'm full."]]},{id:"1-4",n:4,mood:"windy",name:"Say It Right",goal:"Put words in order",icon:"pencil",bank:h0,plan:"weave B G ducks B B under G B K B",land:"mill",cross:"- fence -",tip:[["goggles","Can I borrow your goggles?"],["alarm clock","Do you know the time?"],["snowflake","My feet are freezing!"]]},{id:"1-5",n:5,mood:"candy",name:"Free Swim!",goal:"Move your body",icon:"leg",bank:d0,learn:"free",plan:"line G S0 G hop G S1 G ramp G S2",land:"park",cross:"octo - slide",tip:[["hand","Reach with your right arm."],["leg","Kick your legs."],["nose","Turn your head and breathe."]]},{id:"1-6",n:6,mood:"sunset",name:"What Happened?",goal:"Talk about the past",icon:"camera",bank:f0,plan:"weave W G hop W G K W G under G G",land:"beach",cross:"- whale -",tip:[["duck","Bean lost her duck."],["door","Max pushed the door."],["school","We went to the pool yesterday."]]},{id:"1-7",n:7,mood:"forest",name:"Where Is Bean?",goal:"Say where things are",icon:"box",bank:p0,plan:"ducks P G K P G ramp P K G P",land:"forest",cross:"rope - stones",tip:[["box","Bean is behind the box."],["ball","She is between two balls."],["chair","The towel fell off the chair."]]},{id:"1-8",n:8,mood:"aqua",name:"Why? Because!",goal:"Give reasons",icon:"brain",bank:m0,plan:"line G G weave G G hop G K G G",land:"aqua",cross:"- glass -",tip:[["sun","I'm eating ice cream because it's hot today."],["rain","It's raining, so let's stay inside."],["bed","We rest after lunch so our stomachs feel better."]]},{id:"1-9",n:9,mood:"night",name:"Chat Relay",goal:"Have a conversation",icon:"phone",bank:g0,plan:"weave G G ramp G G ducks G G K G G",land:"night",cross:"lantern - -",tip:[["hand","Nice to meet you, too!"],["gift","Yes, I'd love to."],["medal","Don't worry. You'll do great."]]},{id:"1-10",n:10,mood:"arena",name:"School Cup",goal:"Race against Max!",icon:"trophy",bank:b0,race:!0,plan:"line G ramp G X G R0 G hop X G R1 G under G G",land:"arena",cross:"cup - -",tip:[["penguin","Start when you hear the whistle."],["star","Don't give up! You are almost there!"],["trophy","You are in first place!"]]}],bf=[{n:1,name:"Splash School"},{n:2,name:"Jungle River"},{n:3,name:"Coral Bay"},{n:4,name:"Frosty Fjord"},{n:5,name:"Sunken City"},{n:6,name:"World Championship"}];_t.forEach(n=>{n.side=Gi(n.land)});_t.forEach(n=>n.bank.forEach((e,t)=>{e.id=n.id+"/"+t}));var Ns=Object.fromEntries(_t.flatMap(n=>n.bank.map(e=>[e.id,e]))),vM=Math.random;function S0(n,e,t,i,s){let a=n.filter(c=>(e==="any"||c.k===e)&&!i.has(c.id));a.length||(a=n.filter(c=>!i.has(c.id))),a.length||(a=n);let r=c=>Math.max(0,Math.abs(c.d-t)-It.levelGap)*3+(c.d<t-1?2:0)+(s[c.id]?1.6/(1+(s.$-s[c.id]))+.5:0)+vM()*1.2,o=null,l=1e9;for(let c of a){let h=r(c);h<l&&(l=h,o=c)}return i.add(o.id),o}var Eh=(n,e)=>{let t=n.filter(i=>Math.abs(i.d-e)<=1.2);return t.length>=3?t:n.filter(i=>i.d<=Math.max(2,e+1))};var T0={G:ca,P:dr,C:fr,B:pr,W:hh},xf=(n,e)=>new T0[n.k](n,e);function A0(n,e=0){let t=Math.min(5,gh()+It.medal[e]),i=new Set,s=n.plan.split(/\s+/),a=ha().filter(d=>Ns[d]&&!d.startsWith(n.id+"/")&&Ns[d].k==="G").slice(0,1),r=s.map((d,f)=>[d,f]).filter(([d])=>d==="G").map(([,d])=>d),o=a.length?r[Math.floor(r.length*.6)]:-1;Z.seen.$++;let l=An(Eh(_0,t)),c=An(Eh(w0,t)),h=0,u=s.map((d,f)=>{if(f===o)return xf(Ns[a[0]],{back:1});if(T0[d]){let m=S0(n.bank,d,t,i,Z.seen);return Z.seen[m.id]=Z.seen.$,xf(m)}if(d==="K"){let m=Array.from({length:2+(t>2.4?1:0)},()=>l[h++%l.length]);return new So(m)}if(d==="X")return new So(An(Eh(y0,t)).slice(0,2));if(d[0]==="S"){let m=+d[1];return new mr(M0[m],{show:[6,3,0][m],last:m===2})}return d[0]==="R"?new Io(c[+d[1]%c.length]):new To(d)});return u.push(new Ao),u}function E0(){let n=ha().slice(0,8),e=[];return n.forEach((t,i)=>{i%3===0&&e.push(new To(["line","weave","ducks"][i/3%3]));let s=Ns[t];s&&e.push(xf(s,{back:1}))}),e.push(new Ao),e}function R0(n){let e=new Set(["common"]),t=new Set,i=new Set;for(let s of n){let a=s.q;if(a&&a.id){e.add(a.id.split("/")[0]),a.by&&a.by!=="coach"&&t.add(a.by),a.fby&&a.fby!=="coach"&&t.add(a.fby);for(let r of a.who||[])t.add(r.c),r.hold&&i.add(r.hold);if(a.pic||a.k==="C")for(let r of Object.keys(a.names))i.add(r);a.k==="W"&&["dad","bean","miso","max","flap","pip","ollie"].forEach(r=>t.add(r))}s instanceof Io&&t.add("flap")}return{pk:[...e],who:[...t],pic:[...i]}}var Do=(n,e,t)=>Math.max(e,Math.min(t,n)),yM=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),vf=7.4,_M=[-.9,.95,-1,.85,-.2,1.05,-.95,.9,-1,0,0],wM=`${At} varying vec2 q; varying vec3 vMv; void main(){ q = uv; vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.); vMv = mv.xyz; gl_Position = projectionMatrix * bend(mv); }`,MM=`${Et} uniform sampler2D t; varying vec2 q; varying vec3 vMv; void main(){ vec4 c = texture2D(t, q); if (c.a < .02) discard; gl_FragColor = vec4(fog(pow(c.rgb / max(c.a, .01), vec3(2.2)) * .95, -vMv.z, vec3(0., 0., 1.)), c.a); }`,Fs=n=>-6-n*vf,xr=n=>_M[n]*1.1,SM=[[[0,"#ffe27a"],[.55,"#ffb21f"],[1,"#ff8a00"]],[[0,"#ffd9b0"],[.55,"#e79a58"],[1,"#c46a2a"]],[[0,"#ffffff"],[.55,"#d5e4f0"],[1,"#9db6cc"]],[[0,"#fff6b8"],[.55,"#ffd739"],[1,"#f5a800"]]],C0=["#e08a4a","#cfdce8","#ffc821"],TM=["#9c4f1c","#7e94aa","#c87f00"],Rh=class{constructor(e){Object.assign(this,e),this.g=new mt,this.g.visible=!1,this.eng.scene.add(this.g),this.N=[],this.z=0,this.v=0,this.t=0,this.on=!1;let t=[[0,-.1],[.8,-.1],[.88,-.07],[.92,0],[.88,.07],[.8,.1],[.74,.065],[0,.065]].map(i=>new Ee(...i));this.coin=new Wr(t,56).rotateX(Math.PI/2),this.plate=new Mi(1.92,2.56),this.dots=new ns(new qr(.105,14,10),ji({gloss:.7,rough:.25,rim:.5}),90),this.dots.frustumCulled=!1,this.dots.layers.enable(1),this.g.add(this.dots)}node(e){if(this.N[e])return this.N[e];let t=new mt,i=Rt("float"),s=new mt,a=ji({gloss:.9,rough:.18,rim:.6}),r=new Xe(this.coin,a);r.layers.enable(1),r.frustumCulled=!1;let o=document.createElement("canvas");o.width=384,o.height=512;let l=new ss(o);l.anisotropy=8,l.colorSpace=qt,l.premultiplyAlpha=!1;let c=new Xe(this.plate,new tt({vertexShader:wM,fragmentShader:MM,transparent:!0,depthWrite:!1,uniforms:{...St(...Pt),t:{value:l}}}));return c.position.set(0,-.32,.09),c.renderOrder=4,c.frustumCulled=!1,s.add(r,c),s.position.y=.74,t.add(i,s),i.scale.setScalar(1.45),this.g.add(t),this.N[e]={g:t,ring:i,top:s,c:r,m:a,f:c,tx:l,cv:o,x:xr(e),z:Fs(e),i:e,pop:0,ph:e*1.7}}async show(e){this.info=e;let t=this.im||(this.im=await gs("assets/pic/star3d.webp").catch(()=>null));for(let[o,l]of e.stages.entries())this.draw(this.node(o),l,t);this.draw(this.node(e.stages.length),{n:"?",open:!1,stars:[],more:1},t);let i=this.dots,s=new Fe,a=new ke,r=0;for(let o=0;o<e.stages.length;o++)for(let l=1;l<7;l++){let c=l/7,h=[xr(o),Fs(o)],u=[xr(o+1),Fs(o+1)],d=c*c*(3-2*c);c<.2||c>.84||(i.setMatrixAt(r,s.makeTranslation(h[0]+(u[0]-h[0])*d,.03,h[1]+(u[1]-h[1])*c)),i.setColorAt(r++,a.set(e.stages[o+1]?.open?"#ffc021":"#e8f4ff")))}i.count=r,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}draw(e,t,i){let s=e.cv,a=s.getContext("2d"),r=384,o=158,l=192,c=192;a.clearRect(0,0,r,512);let h=t.stars.reduce((f,m,v)=>m>0?v:f,-1),u=t.open?h<0?"#ff5a4f":C0[h]:"#8fb2cc";e.open=t.open,e.s=t,e.m.uniforms.uColor.value.set(...new ke(t.open?h<0?"#ff6a4c":C0[h]:"#7d9db6").toArray()),e.ring.material.uniforms.uTint.value.set(...t.open?[1,1,1]:[.62,.78,.92]);let d=a.createRadialGradient(l-40,c-60,20,l,c,o);for(let[f,m]of t.open?SM[h+1]:[[0,"#c3d9e8"],[1,"#8fb0c8"]])d.addColorStop(f,m);if(a.fillStyle=d,a.beginPath(),a.arc(l,c,o,0,7),a.fill(),a.lineWidth=9,a.strokeStyle=t.open?h<0?"#e05a00":TM[h]:"#6d8ea8",a.stroke(),!t.open)a.fillStyle="#4d6f8b",a.strokeStyle="#4d6f8b",a.lineWidth=22,a.beginPath(),a.arc(l,c-26,38,Math.PI,0),a.stroke(),a.beginPath(),a.roundRect(l-62,c-28,124,96,22),a.fill(),a.fillStyle="#c3d9e8",a.beginPath(),a.arc(l,c+12,14,0,7),a.fill(),a.fillRect(l-6,c+14,12,28);else{let f=String(t.n);a.font=`${f.length>1?176:206}px Lilita`,a.textAlign="center",a.lineJoin="round",a.lineWidth=34,a.strokeStyle=h<0?"#a53a00":"#17325c",a.strokeText(f,l,c+70),a.fillStyle="#fff",a.fillText(f,l,c+70)}if(t.open&&i&&!t.more){let f=Math.max(0,h),m=t.stars[f]||0;a.fillStyle="rgba(8,60,100,.78)",a.beginPath(),a.roundRect(62,356,260,96,48),a.fill();for(let v=0;v<3;v++){let g=v===1?100:84,p=l+(v-1)*80-g/2,x=402-g/2-(v===1?6:0);v<m?a.drawImage(i,p,x,g,g):(a.globalAlpha=.3,a.filter="grayscale(1) brightness(1.4)",a.drawImage(i,p+6,x+6,g-12,g-12),a.filter="none",a.globalAlpha=1)}}e.tx.needsUpdate=!0}open(e,t){this.on=!0,this.g.visible=!0,this.z=this.zt=Fs(e)-3.2,this.v=0,this.cur=e,this.track.set(Gi("school"),[[6+10.2*vf,"gate"]]),this.track.want=0,this.bendY=Ve.uBend.value.y,Ve.uBend.value.set(0,6e-4),this.sh=this.eng.shSize,this.eng.shSize=11;for(let i of this.N)i.pop=0;if(this.friends.clear(),t){let i=this.N[e];this.h=this.friends.make({c:t,ride:"ring2",pose:"float",mood:"happy",sc:1.15},this.side(e),i.z+.8),this.h.ry=i.x>0?.25:-.25}this.extras(),this.update(0),this.p?.copy(this.pt)}side(e){return xr(e)>.1?xr(e)-1.95:xr(e)+1.95}extras(){let e=this.friends.data||{},t=[["bean","duck","sit",1.75,-.5,1],["dad","flamingo","sit",-1.7,.5,3],["miso","ring","float",1.75,-.4,6],["max","ring","float",-1.75,.4,8]];for(let[i,s,a,r,o,l]of t)if(e[i]&&i!==this.h?.s.c){let c=this.friends.make({c:i,ride:s,pose:a,mood:i==="max"?"smug":"happy",sc:i==="dad"?.82:1},r,Fs(l)-vf*.5);c.ry=o}}close(){this.on=!1,this.g.visible=!1,this.friends.clear(),this.h=null,Ve.uBend.value.set(0,this.bendY??.0016),this.sh&&(this.eng.shSize=this.sh),this.track.want=1}go(e,t){this.tr={from:this.h.x,fz:this.h.z,to:this.side(e),tz:Fs(e)+.8,t:0,done:t},this.cur=e}get lim(){return[Fs(0)-1.5,Fs(this.info.stages.length)+1]}drag(e){let t=this.H*2*Math.tan(this.eng.cam.fov*Math.PI/360)/this.eng.h*1.25;this.zt=Do(this.zt-e*t,this.lim[1],this.lim[0]),this.v=-e*t,this.held=1}drop(){this.held=0}scroll(e){this.zt=Do(this.zt+e,this.lim[1],this.lim[0])}project(e,t){let i=this.eng.cam;return t.set(e.x,.8,e.z).project(i),[(t.x+1)/2*this.eng.w,(1-t.y)/2*this.eng.h]}at(e,t){let i=new P,s=null,a=1e9;for(let r of this.N){let[o,l]=this.project(r,i),c=Math.hypot(o-e,l-t);c<a&&(a=c,s=r)}return a<Math.max(44,Math.min(this.eng.w,this.eng.h)*.12)?s:null}update(e){this.t+=e;let t=this.eng,i=t.w<t.h,s=t.cam,a=t.w/t.h,r=i?52:38,o=this.H=i?Do(9.4/(2*Math.tan(r*Math.PI/360)*a),13,19):17.5,l=i?.86:.8;!this.held&&Math.abs(this.v)>.001&&(this.v*=Math.exp(-e*4),this.zt=Do(this.zt+this.v*e*45,this.lim[1],this.lim[0])),this.z=yM(this.z,this.zt,9,e);let c=this.z+(i?0:2.1);(this.pt||(this.pt=new P)).set(0,o*Math.sin(l),c+o*Math.cos(l)),s.position.copy(this.pt),s.up.set(0,1,0),s.lookAt(0,0,c),s.fov!==r&&(s.fov=r,s.updateProjectionMatrix());for(let h of this.N){let u=Math.abs(h.z-this.z)<26;if(h.g.visible=u,!u)continue;h.pop=Math.min(1,h.pop+e*2.4);let d=h.pop,f=1+2.2*(d-1)**3+1.2*(d-1)**2,m=h.i===this.cur&&!this.tr,v=this.water.on?this.water.height(h.x,h.z):0;h.g.position.set(h.x,v+Math.sin(this.t*1.5+h.ph)*.03,h.z),h.g.scale.setScalar(Math.max(.01,f)*(m?1.1+.045*Math.sin(this.t*5):1)),h.top.rotation.x=-.62,h.top.position.y=.74+(m?.08*Math.abs(Math.sin(this.t*2.5)):0),h.ring.rotation.y=Math.sin(this.t*.6+h.ph)*.3,Math.random()<e*.8&&this.water.poke(h.x+(Math.random()-.5)*1.6,h.z+.6,.4,.03,.1)}if(this.tr&&this.h){let h=this.tr;h.t+=e/1.9;let u=Math.min(1,h.t),d=u*u*(3-2*u);this.h.x=h.from+(h.to-h.from)*d,this.h.z=h.fz+(h.tz-h.fz)*d,Math.random()<e*30&&(this.water.poke(this.h.x,this.h.z+.5,.4,.12,.8),this.bits.splash(this.h.x,this.h.z+.5,5,.8)),this.zt=Do(this.h.z-4,this.lim[1],this.lim[0]),u>=1&&(this.tr=null,h.done?.())}this.friends.update(e,s),this.track.update(this.z+12,0,e),t.focus.set(0,0,this.z+(i?5:2)),t.boost=0,this.onCheer?.(.3)}};var I0=(n,e,t)=>Math.max(e,Math.min(t,n)),L0=.385,P0=[["pip","dock",0,.55,"cheer","happy"],["dad","dock",-.98,-.35,"wave","happy"],["ollie","dock",1.02,-.35,"proud","happy"],["bean","duck",-1.45,2.05,"sit","happy"],["miso","ring",1.45,2.05,"float","happy"],["max","ring2",2.5,.2,"float","smug"],["flap","ring",-2.5,.1,"whistle","normal"]],Ch=class{constructor(e){Object.assign(this,e),this.L=[],this.t=0,this.on=!1}open(e=-30){this.on=!0,this.z=e,this.t=0,this.track.set(Gi("school"),[[-e+13,"gate"]]),this.track.want=0,this.dock||(this.dock=Rt("dock"),this.eng.scene.add(this.dock)),this.dock.visible=!0,this.sh=this.eng.shSize,this.eng.shSize=6;for(let t of P0)this.join(t[0])}join(e){if(!this.on||!this.friends.data?.[e]||this.L.some(i=>i.n===e))return;let t=P0.find(i=>i[0]===e);if(t[1]==="dock"){let i=this.friends.actor(e);i.play(t[4],e==="pip"?6:4.5,.01).mood(t[5]),this.eng.scene.add(i.root),this.L.push({n:e,a:i,c:t,k:0})}else{let i=this.friends.make({c:e,ride:t[1],pose:t[4],mood:t[5],sc:1.05},t[2],this.z+t[3]);i.ry=-t[2]*.12,this.L.push({n:e,f:i,c:t})}}close(){if(this.on){this.on=!1,this.dock.visible=!1;for(let e of this.L)e.a&&(this.eng.scene.remove(e.a.root),this.friends.free[e.n].push(e.a));this.L=[],this.friends.clear(),this.sh&&(this.eng.shSize=this.sh),this.track.want=1}}update(e){this.t+=e;let t=this.eng,i=I0((1.25-t.w/t.h)/.7,0,1),s=Math.sin(this.t*.22),a=Math.sin(this.t*1.4)*.018,r=t.cam;this.dock.position.set(0,a,this.z);for(let l of this.L)if(l.a){l.k=Math.min(1,l.k+e*3);let c=1-.16*i;l.a.root.position.set(l.c[2]*c,L0+a,this.z+l.c[3]),l.a.root.rotation.y=Math.PI-l.c[2]*.16,l.a.root.scale.setScalar(Math.max(.01,1+2*(l.k-1)**3+(l.k-1)**2)),l.a.update(e)}else l.f.x=l.c[2]*(1-.3*i);r.position.set(s*.8,1.75+.1*Math.sin(this.t*.3)+.55*i,this.z+6.1+2*i),r.up.set(0,1,0),r.lookAt(s*.15,1.18+.42*i,this.z);let o=46+15*i;r.fov!==o&&(r.fov=o,r.updateProjectionMatrix()),this.friends.update(e,r),this.track.update(this.z+7,0,e),t.focus.set(0,.3,this.z+.8),t.boost=0,this.onCheer?.(.5)}},Ph=class{constructor(e){Object.assign(this,e),this.t=0,this.on=!1,this.spin=0}open(e=-30){this.on=!0,this.z=e,this.track.set(Gi("school"),[]),this.track.want=0,this.dock||(this.dock=Rt("dock"),this.eng.scene.add(this.dock)),this.dock.visible=!0,this.sh=this.eng.shSize,this.eng.shSize=4}put(e,t){this.a&&this.n!==e&&this.take(),this.a||(this.a=this.friends.actor(e),this.n=e,this.eng.scene.add(this.a.root),this.k=0,this.a.play("wave",6,.01).mood("happy"),this.wv=2.2,this.spin=-2.4),this.a.cap(t||null)}talk(e){this.a?.say(e),this.a?.play("wave",6),this.wv=Math.max(1.6,e)}take(){this.a&&(this.eng.scene.remove(this.a.root),this.friends.free[this.n].push(this.a),this.a=null)}turn(e){this.spin+=e*.012}close(){this.on&&(this.on=!1,this.take(),this.dock.visible=!1,this.sh&&(this.eng.shSize=this.sh),this.track.want=1)}update(e){this.t+=e;let t=this.eng,i=I0((1.25-t.w/t.h)/.7,0,1),s=t.cam,a=Math.sin(this.t*1.4)*.018;this.dock.position.set(0,a,this.z),this.spin*=Math.exp(-e*1.6);let r=this.a;if(r){this.k=Math.min(1,this.k+e*3),this.wv>0&&(this.wv-=e)<=0&&r.play("idle",4.5,.3),r.root.position.set(0,L0+a,this.z+.4),r.root.rotation.y=Math.PI+this.spin+Math.sin(this.t*.7)*.18,r.root.scale.setScalar(Math.max(.01,1+2*(this.k-1)**3+(this.k-1)**2)),r.update(e);let o=r.size,l=2.5+o*1.35+i*1.2,c=i<.5?.95:0;this.dx=c,s.position.set(.2+c,.55+o*.75,this.z+l),s.up.set(0,1,0),s.lookAt(c,.5+o*.5-i*(.85+o*.25),this.z+.4);let h=40+12*i;s.fov!==h&&(s.fov=h,s.updateProjectionMatrix())}this.track.update(this.z+7,0,e),t.focus.set(0,.3,this.z+.4),t.boost=0,this.onCheer?.(.3)}};var k0={pip:"Hi! I'm Pip. Let's swim!",bean:"Hi! I'm Bean. I love my yellow duck!",miso:"Hi! I'm Miso. I like warm water!",dad:"Hello! I'm Dad. I never sink. Well, sometimes.",ollie:"Hi! I'm Coach Olive. Practice makes you better!",flap:"Hello. I'm Mr. Flap. Please follow the rules!",max:"I'm Max. Try to catch me!"};var No={pip:{price:0,about:"The bravest puppy at Splash School. Pip never gives up!"},miso:{price:400,about:"A clever kitten. She can jump higher than anyone.",perk:{high:1}},bean:{price:700,about:"Pip's little sister. Shells just come to her!",perk:{magnet:1}},dad:{price:1100,about:"He always sinks, so he has one more air bubble.",perk:{air3:1}},ollie:{price:1600,short:"Olive",about:"The best coach in the ocean. Her boosts last longer.",perk:{dash:1}},flap:{price:2200,about:"The referee. He never drops his shells.",perk:{soft:1}},max:{price:0,about:"The fastest raccoon in town. Can you win his respect?",perk:{fast:1}}},D0={1:{goal:"Ask, answer, and talk about what you see.",pics:["1f97d","1f6df"]},2:{goal:"Tell stories about yesterday.",pics:["1f334","1f40a"]},3:{goal:"Compare animals and things.",pics:["1fab8","1f420"]},4:{goal:"Make plans and give reasons.",pics:["2744-fe0f","1f427"]},5:{goal:"Read clues and solve a mystery.",pics:["1f531","1f5fa-fe0f"]},6:{goal:"Race the best swimmers in the world!",pics:["1f30d","1f3c6"]}},N0="<p>The story, characters, art, levels, questions, music and code of <b>Splash English</b> were made for this game.</p><h3>Thank you</h3><p>Picture icons: Fluent Emoji by Microsoft (MIT)<br>3D engine: three.js (MIT)<br>Voices: made with Kokoro-82M (Apache 2.0)<br>Music sounds: FluidR3 GM by Frank Wen (MIT)<br>Fonts: Baloo 2 and Lilita One (SIL Open Font License)</p><p>No ads. No accounts. Nothing leaves this device.</p>";function yf(n,e=[],t=2){let i=n.sw,s=n.cur,a=l=>{l!=null&&i.lane!==l&&n.input(l<i.lane?"left":"right")},r=e.includes(n.asked);if(n.phase!=="go"||!s)return;if(s instanceof ca&&s.t>t){let l=r?(s.ok+1)%3:s.ok;a(l),i.lane===l&&s.t>t+1&&n.input("tap");return}if(s instanceof dr){s.t>t&&a(r?(s.ok+1)%3:s.ok);return}if(s instanceof fr){let l=s.rows.filter(f=>!f.done&&f.z<i.z-.5).sort((f,m)=>m.z-f.z),c=l[0]?.z,h=l.filter(f=>f.z===c),u=h.find(f=>(s.got[f.code]||0)<(s.q.want[f.code]||0)),d=[0,1,2].find(f=>!h.some(m=>m.lane===f));c!==void 0&&a(r?h.find(f=>!s.q.want[f.code])?.lane:u?u.lane:d);return}if(s instanceof pr){let l=s.R[0];if(l){let c=l.u.findIndex(h=>h.text===l.w);a(r?(c+1)%3:c)}return}if(s instanceof mr){!s.did&&s.t>s.T-.2&&n.input(r?"tap":s.c.k);return}let o=n.field.L.filter(l=>!l.K.get&&!l.K.use&&!l.hit&&i.z-l.z>0&&i.z-l.z<9);for(let l of o){if(l.k==="hurdle"){i.z-l.z<3.4&&n.input("dive");continue}if(Math.abs(l.x-i.x)<.9){let c=[0,1,2].filter(h=>!n.field.L.some(u=>!u.K.get&&!u.K.use&&!u.hit&&Math.abs(u.z-l.z)<3.5&&Math.abs(u.x-(h-1)*1.5)<.8));c.length?a(c.sort((h,u)=>Math.abs(h-i.lane)-Math.abs(u-i.lane))[0]):i.z-l.z<3.6&&n.input("up")}}}var B0=new URLSearchParams(location.search),Kn=B0.has("test"),_f=document.getElementById("ui"),Oo=document.getElementById("c"),wf=document.getElementById("boot"),Pf=matchMedia("(pointer:coarse)").matches,AM=n=>new Promise(e=>setTimeout(e,Kn?Math.min(n,30):n)),Re=new _h({silent:Kn}),ye={mode:"boot",tier:0,n:1,hold:!1},Ne,Di,Ce,da,hi,fn,En,Ot=null,dt=null,zo=null,Ih=[],EM=0,Lh=()=>{let n=Ne?tg(Ne.eng.r.getContext()):null;if(n!==null&&!Kn)return n;let e=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4;return Pf?e>=6&&t>=8?2:1:t>=8?2:1};async function RM(){let n=0,e=()=>{n++,wf?.style.setProperty("--p",Math.min(1,n/5))};Ne=await qg(Oo,{tier:Z.set.tier>=0?Z.set.tier:Lh(),step:e}),Z.set.tier<0&&Lh()!==Ne.eng.tier&&Ne.eng.setTier(Lh()),Ne.eng.adapt=Z.set.tier<0&&!Kn,Ce=new yh(_f,Df),Di=new xh(_f,{pause:Fh,again:()=>dt?.again(),item:()=>dt?.input("item"),skip:()=>En.skip()}),_f.append(Ce.wave),Ne.wipe=s=>Ce.wipe(s),En=Ne.newTheater(Di,Re),da=new Ch(Ne),hi=new Rh(Ne),fn=new Ph(Ne),addEventListener("resize",()=>{Ne.eng.size(innerWidth,innerHeight),Di.measure()});let t=new mh(Oo);t.on=CM,PM(),Re.volume({music:Z.set.music,voice:Z.set.voice,sfx:Z.set.sfx}),Re.rate=Z.set.slow?.86:1,await Promise.all([Ne.moods.set("morning"),Ne.track.load(Gi("school"),["gate"]).then(e),Ne.friends.need(["pip"]).then(e)]),H0(!0),requestAnimationFrame(G0),location.protocol.startsWith("http")&&self===top&&navigator.serviceWorker?.register("sw.js").catch(()=>{}),wf?.classList.add("bye"),setTimeout(()=>wf?.remove(),600),window.ready=!0,Re.loadFx().catch(()=>{}),Re.load("common").catch(()=>{});for(let s of["bean","dad","miso","ollie","max","flap"])await Ne.friends.need([s]).then(()=>da.join(s)).catch(()=>{});Re.load("intro").catch(()=>{});let i=_t[q0()-1];Ne.moods.load(i.mood).catch(()=>{}),await Ne.track.load(i.side,X0(i).map(s=>s[1])).catch(()=>{})}var Mf=0,F0=0;function Tf(n){ye.hold||Ot?.update(n),Re.update()}function G0(n){requestAnimationFrame(G0);let e=(n-F0)/1e3;if(F0=n,Kn||n-Mf<10)return;let t=(n-Mf)/1e3||.016,i=Math.min(.05,t);Mf=n,Tf(i),Ne.eng.render(ye.hold?0:i),!ye.hold&&!ye.busy&&Ne.eng.watch(t,e,Ot===dt&&!!dt)}function CM(n,e){if(!(Ce.has("settings")||Ce.has("gift")||ye.hold)){if(Ot===En)n==="tap"&&En.tap();else if(Ot===dt&&dt)dt.input(n);else if(Ot===hi&&n==="tap"&&e.clientX!==void 0&&!Ce.has("card")){let t=hi.at(e.clientX,e.clientY);t&&IM(t.i)}}}function PM(){let n=null;Oo.addEventListener("pointerdown",t=>{n={x:t.clientX,y:t.clientY}}),addEventListener("pointermove",t=>{n&&(Ot===hi&&!Ce.has("card")?hi.drag(t.clientY-n.y):Ot===fn&&fn.turn(t.clientX-n.x),n={x:t.clientX,y:t.clientY})});let e=()=>{n=null,hi?.drop()};addEventListener("pointerup",e),addEventListener("pointercancel",e),Oo.addEventListener("wheel",t=>{Ot===hi&&hi.scroll(t.deltaY*.02)},{passive:!0})}function vs(){da.close(),hi.on&&hi.close(),fn.close(),En.on&&En.close(),Di.story(!1),Di.show(!1),dt&&(dt.dispose(),Ne.friends.free[dt.o.hero].push(dt.o.actor),dt=null),Ot=null,Re.hush(),clearTimeout(EM)}function H0(n){ye.mode="title",Ot=da,da.open();for(let e of["bean","dad","miso","ollie","max","flap"])da.join(e);Ce.title(n)}function V0(n){try{n&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{}):!n&&document.fullscreenElement&&document.exitFullscreen?.()}catch{}}async function W0(){try{ye.lock=await navigator.wakeLock?.request("screen")}catch{}}var Dh=n=>n===1||(Z.stars[_t[n-2].id]||[]).some(e=>e>0)||B0.has("all"),If=n=>(Z.stars[_t[n-1].id]||[]).some(e=>e>0),q0=()=>{for(let n of _t)if(!If(n.n))return Dh(n.n)?n.n:n.n-1;return _t.length},U0=n=>({cur:ye.n-1,stages:_t.map(e=>({n:e.n,open:Dh(e.n)&&e.n!==n,stars:Z.stars[e.id]||[]}))});function O0(){let n=Eo();Ce.map({xp:n.r/n.n,lv:n.l,hero:Z.hero,world:bf[0].name,stars:ff(),max:_t.length*9,shells:Z.shells,cur:ye.n,label:_t[ye.n-1].race?"School Cup":"Stage "+ye.n,fix:ha().length})}async function Xn(n={}){ye.mode="map";let e=n.next,t=e?e-1:0;e&&(ye.n=t),await Ce.wipe(async()=>{vs(),Ce.clear(),await Promise.all([Ne.moods.set("noon"),Ne.track.load(Gi("school"),["gate"]),Ne.friends.need([Z.hero])]),await hi.show(U0(e)),hi.open(ye.n-1,Z.hero),Ot=hi,O0()}),Re.music("home"),e&&(await AM(500),ye.n=e,Re.sfx("unlock"),await hi.show(U0()),hi.N[e-1].pop=.3,await new Promise(i=>hi.go(e-1,i)),O0(),ye.mode==="map"&&!n.quiet&&Bo(e))}function IM(n){if(n>=_t.length){Df("worlds");return}if(!Dh(n+1)){Re.sfx("bump"),Ce.toast(`Finish Stage ${n} first!`);return}Bo(n+1)}async function Bo(n){let e=_t[n-1],t=Z.stars[e.id]||[],i=t[1]?2:t[0]?1:0;ye.n=n,ye.tier=Math.min(i,[0,1,2].find(r=>!(t[r]>=1))??2),Re.hush(),Re.sfx("open"),Ce.card(e,{stars:t,tier:ye.tier,open:i});let s=ye.card={};Re.say(e.name,{who:"coach"}),await Re.load(e.id).catch(()=>{});let a=Re.dur(e.name)+.5;e.tip.forEach(([,r],o)=>{let l=a;a+=Re.dur(r)+.55,setTimeout(()=>{ye.card===s&&Ce.has("card")&&(Ce.tipOn(o),Re.say(r,{who:"coach"}))},l*1e3)}),setTimeout(()=>{ye.card===s&&Ce.tipOn(-1)},a*1e3)}var X0=n=>{let e=n.cross.split(/\s+/),t=[];for(let i=0;i<9;i++){let s=e[i%e.length];s&&s!=="-"&&t.push([26+i*100,s])}return t};async function K0(n,e){let t=R0(e),i=n.race?j0():[];await Promise.all([Ne.friends.need([...t.who,...i,Z.hero,"ollie"]),...t.pk.map(s=>Re.load(s).catch(()=>{})),...t.pic.map(s=>Promise.all([of(s),af(s)]).catch(()=>{})),Ne.moods.load(n.mood||"noon"),Ne.track.load(n.side,n.cross.split(/\s+/).filter(s=>s!=="-"))]),await Ne.moods.set(n.mood||"noon")}var j0=()=>["max","miso","dad","bean"].filter(n=>n!==Z.hero).slice(0,3);async function Fo(n,e){let t=_t[n-1];ye.n=n,ye.tier=e,ye.card=null,ye.mode="swim",Z.story.go=1;let i=A0(t,e),s=!Z.story["i"+n]&&Th[n];await Ce.wipe(async()=>{vs(),Ce.clear(),await K0(t,i),s?(await Ne.friends.need(["pip","bean","dad","miso","max","ollie","flap"]),Nh(s,()=>{Z.story["i"+n]=1,Ji(),Ce.wipe(()=>{vs(),Af(t,i)})},t)):Af(t,i)})}function Nh(n,e,t=_t[0],i="story"){Ot=En,Di.show(!1),Di.story(!0),Ne.track.set(t.side,[]),Ne.track.want=0,En.open(-30),En.run(n,()=>{Di.story(!1),e()}),Re.music(i)}function Af(n,e){let t=No[Z.hero],i={...Jg(),...t.perk||{}},s=Ne.friends.actor(Z.hero);s.cap(Z.caps[Z.hero]||null),s.root.rotation.y=0,Ne.eng.scene.add(s.root),Ne.track.set(n.side,X0(n)),Ne.track.want=1,Ne.track.seed=Math.random()*6;let a=n.learn||n.n<5&&!If(5)?"paddle":"free";dt=new dh({...Ne,hud:Di,audio:Re,theater:En,gags:Ah},{actor:s,hero:Z.hero,style:a,speed:It.speed[ye.tier]*(i.fast?1.05:1),pace:[1,.93,.86][ye.tier],air:It.air+(i.air?1:0)+(i.air2?1:0)+(i.air3?1:0),segs:e,learn:n.learn,perk:i,onAnswer:LM,onFinish:kM}),dt.sw.leap=i.high?1.14:1,n.race&&(dt.race=new Mh(dt,j0())),dt.st=n,dt.t0=performance.now(),Di.hero(Z.hero),Di.show(!0),Ot=dt,ye.mode="run",Re.hot(0),Re.music(n.race?"race":"swim"),dt.begin(),W0()}function LM(n,e,t,i){Z.asked++,e?(Z.right++,n.id&&(Z.book[n.id]=(Z.book[n.id]||0)+1,Z.miss[n.id]&&Qg(n))):n.id&&!i&&Zg(n),!i&&n.d&&$g(n.d,e)}function kM(n){Z.runs++,Re.music(null),Re.jingle(n.race?n.race.rank===1?"win":"try":"win"),Re.sfx("cheer"),setTimeout(()=>{dt===n&&DM(n)},Kn?0:2600)}function DM(n){let e=n.log.filter(g=>!g.retry&&!g.call),t=e.filter(g=>g.ok).length,i=Math.max(1,e.length),s=t/i,a=n.race?.rank,r=a?[3,2,1,1][a-1]:s>=It.star3?3:s>=It.star2?2:1,o=n.st,l=o.n===0,c=Eo(),h=!l&&If(o.n),u=l?0:(Z.stars[o.id]||[])[ye.tier]||0,d=!l&&o.n<_t.length&&Dh(o.n+1),f=t*10+r*10+(r>u?15:0);if(Z.shells+=n.shells,Z.xp+=f,Z.sec+=(performance.now()-n.t0)/1e3,!l){let g=Z.stars[o.id]||(Z.stars[o.id]=[0,0,0]);g[ye.tier]=Math.max(u,r)}let m=Eo();if(zo={n:l?0:o.n,was:h,more:!l&&o.n<_t.length,unlock:!l&&!d&&o.n<_t.length},Ih=[],m.l>c.l){let g=Object.keys(bh).map(Number).filter(x=>x>c.l&&x<=m.l).pop(),p=g&&bh[g];Ih.push({tag:"Level up!",lv:m.l,title:p?p[0]:`Level ${m.l}!`,text:p?p[1]:"You are getting stronger!",say:p?p[1]:""})}a===1&&!Z.own.includes("max")&&(Z.own.push("max"),Ih.push({tag:"School Cup",img:"trophy",title:"You won the cup!",text:"Max wants to swim with you now!"})),!l&&u===0&&ye.tier<2&&!a&&(ye.medal=gf[ye.tier+1]),Ji();let v=g=>{let p=qn(g),x=g.k==="G"||g.k==="W"?g.pic?g.names?.[g.a]||"":g.a:"";return x&&p.includes(x)&&p!==x?pt(p).replace(pt(x),`<b>${pt(x)}</b>`):pt(p)};Ce.result({stars:r,title:a?["1st place!","2nd place!","3rd place!","4th place!"][a-1]:["Good try!","Well done!","Fantastic!"][r-1],shells:n.shells,right:t,asked:e.length,best:n.best,lv0:c.l,p0:c.r/c.n,xp:f,missed:n.missed.map(g=>({who:g.fby||"coach",text:qn(g),html:v(g)})),more:zo.more}),Di.show(!1),[0,1,2].slice(0,r).forEach(g=>setTimeout(()=>Re.sfx("star",g),Kn?0:560+g*450)),Re.say(a?["You win the race!","What a close race!","What a close race!","Let's try again!"][a-1]:["One star! Good try!","Two stars! Well done!","Three stars! Fantastic!"][r-1],{who:a&&a<4?"flap":"coach",after:1.2}),setTimeout(()=>{m.l>c.l?(Ce.xpTo(1,c.l),setTimeout(()=>{Ce.xpTo(m.r/m.n,m.l),Ef()},Kn?0:1300)):(Ce.xpTo(m.r/m.n,m.l),Ef())},Kn?0:2100)}function Ef(){let n=Ih.shift();return!n||!Ce.has("result")?!1:(Ce.gift(n),Re.jingle("level"),n.say&&Re.say(n.say,{who:"coach",after:1.6}),!0)}async function NM(){let n=zo||{},e=n.n&&!Z.story["o"+n.n]&&ko[n.n]&&(n.n!==10||Z.own.includes("max"))?ko[n.n]:null,t=()=>n.unlock?Xn({next:n.n+1}):(ye.n=n.more?n.n+1:Math.max(1,n.n||ye.n),n.more?Xn().then(()=>Bo(ye.n)):Xn());if(!e)return t();await Ce.wipe(async()=>{vs(),Ce.clear();let i=_t[n.n-1];await Promise.all([Ne.friends.need(["pip","bean","dad","miso","max","ollie","flap"]),Ne.track.load(i.side),Ne.moods.set(i.mood)]),Nh(e,()=>{Z.story["o"+n.n]=1,Ji(),ki(t)},i)})}async function Sf(){let n=E0(),e={n:0,id:"fix",name:"Fix-It",mood:"noon",cross:"gate - rings",side:Gi("school")};ye.tier=0,await Ce.wipe(async()=>{vs(),Ce.clear(),await K0(e,n),Af(e,n)}),Re.say("Let's fix your mistakes!",{who:"coach",now:1})}var li="pip",FM=["red","blue","yellow","green","pink","purple","black"],Rf=80;function Uo(){let n=Z.own.includes(li);Ce.locker({view:li,hero:Z.hero,shells:Z.shells,heroes:Object.entries(No).map(([e,t])=>({n:e,name:gr[e],tag:t.short||gr[e],short:t.short||gr[e],about:t.about,price:t.price,own:Z.own.includes(e)})),caps:n&&_o[li].cap?[{k:"",hex:_o[li].cap[0],line:_o[li].cap[1],own:1,sel:!Z.caps[li]},...FM.map(e=>({k:e,hex:Yd[e],own:Z.ocap.includes(e),sel:Z.caps[li]===e,price:Rf}))]:null})}async function UM(){ye.mode="locker",li=Z.hero,await Ce.wipe(async()=>{vs(),Ce.clear(),await Promise.all([Ne.moods.set("morning"),Ne.track.load(Gi("school")),Ne.friends.need(Object.keys(No))]),fn.open(),fn.put(li,Z.caps[li]),Ot=fn,Uo()}),Re.music("home"),Cf()}function Cf(){let n=k0[li];Re.say(n,{who:li,now:1}),fn.talk(Re.dur(n,li))}var kh=1;function z0(){let n=_t[kh-1],e=r=>Z.book[r.id],t=r=>({who:r.fby||(r.k==="B"?r.by:0)||"coach",text:qn(r),html:pt(qn(r))}),i=r=>{let o=new Set;return r.filter(l=>!o.has(l.text)&&o.add(l.text))},s=i(n.bank.map(t)),a=i(n.bank.filter(e).map(t));Re.load(n.id).catch(()=>{}),Ce.book({sel:kh,name:n.name+" · "+n.goal,tabs:_t.map(r=>({n:r.n,icon:r.icon,got:i(r.bank.filter(e).map(t)).length,all:i(r.bank.map(t)).length})),lines:a,left:s.length-a.length})}function Y0(){Ce.settings({...Z.set,fs:Z.set.fs??1,fsOk:Pf&&document.fullscreenEnabled,on:(n,e)=>{Z.set[n]=e,Re.volume({[n]:e}),Ji()}})}function OM(n){let[e,t]=n.split(":"),i=+t;Z.set[e]=i,e==="tier"&&(Ne.eng.setTier(i>=0?i:Lh()),Ne.eng.adapt=i<0),e==="slow"&&(Re.rate=i?.86:1,Re.say("Hi! I'm Pip. Let's swim!",{who:"pip",now:1})),e==="fs"&&V0(i),Ji(),Y0()}function zM(){let n=Math.round(Z.sec/60),e=Z.asked?Math.round(Z.right/Z.asked*100):0,t=Object.keys(Z.book).length,i=gh(),s=i<1.8?"Words":i<2.6?"Short sentences":i<3.4?"Sentences":i<4.2?"Long sentences":"Short stories";Ce.sheet("grown","For grown-ups",`<p>Your child hears and reads real English sentences, chooses answers by swimming, and builds sentences word by word. Questions a child gets wrong come back later in the same swim, and again on other days.</p><h3>So far</h3><p>Swims: <b>${Z.runs}</b><br>Time swimming: <b>${n} min</b><br>Right answers: <b>${e}%</b> of ${Z.asked}<br>Sentences collected: <b>${t}</b> of ${Object.keys(Ns).length}<br>Reading level now: <b>${s}</b> (${i.toFixed(1)} of 5)<br>Waiting to be fixed: <b>${Object.keys(Z.miss).length}</b></p><h3>What World 1 teaches</h3><p>${_t.map(a=>`${a.n}. ${pt(a.goal)}`).join("<br>")}</p><p>Everything is saved only on this device.</p><button class="btn wh" data-a="reset"><b>Start again from zero</b></button>`)}function Fh(){Ot!==dt||!dt||ye.hold||!["ready","go","out","sink"].includes(dt.phase)||(ye.hold=!0,Re.hush(),Re.sfx("open"),Ce.pause({}))}function Lf(){Ce.off("pause"),ye.hold=!1,dt?.again()}var kf=()=>{for(let n of["credits","grown","settings","worlds","book","card"])if(Ce.has(n))return Ce.off(n),n==="card"&&(ye.card=null,Re.hush()),Re.sfx("back"),!0;return!1};async function Df(n,e,t){if(!ye.busy){if(Re.unlock(),["say","swim","gift","play"].includes(n)||Re.sfx("click"),n==="play"){if(Re.sfx("open"),Pf&&Z.set.fs!==0&&V0(!0),Re.music("home"),Re.say("Splash English!",{who:"pip"}),!Z.story.level){Ce.off("title"),Ce.levels(),Re.say("How good is your English?",{who:"coach"});return}return ye.n=q0(),ki(()=>Xn())}if(n==="level")return Z.lv=[1.25,2.1,3.1][e-1],Z.n=0,Z.story.level=+e,Ji(),ki(async()=>{await Ce.wipe(async()=>{vs(),Ce.clear(),await Promise.all([Ne.friends.need(["pip","bean","dad","miso","max","ollie","flap"]),Re.load("intro").catch(()=>{}),Ne.track.load(_t[0].side),Ne.moods.set(_t[0].mood)]),Nh(Sh,()=>{Z.story.pro=1,Ji(),ki(()=>Fo(1,0))})})});if(n==="home")return ki(()=>Xn());if(n==="stage")return ye.n=+e,Bo(ye.n);if(n==="tier"){ye.tier=+e,Ce.tier(ye.tier);return}if(n==="swim")return Re.sfx("dash"),ki(()=>Fo(+e,ye.tier));if(n==="say"){t.classList.add("now"),setTimeout(()=>t.classList.remove("now"),Re.dur(t.dataset.t,t.dataset.w)*1e3+150),ye.card={},Ce.tipOn(-1),t.classList.add("now"),Re.say(t.dataset.t,{who:t.dataset.w,now:1});return}if(n==="close")return!kf()&&Ot===fn?ki(()=>Xn()):void 0;if(n==="locker")return ki(UM);if(n==="view"){li=e,fn.put(e,Z.caps[e]),Uo(),Cf();return}if(n==="wear"){Z.hero=li,Ji(),Re.sfx("item"),Uo();return}if(n==="buy"){let i=No[e].price;if(Z.shells<i)return;Z.shells-=i,Z.own.push(e),Z.hero=e,Ji(),Re.sfx("buy"),Uo(),Cf();return}if(n==="cap"){if(e&&!Z.ocap.includes(e)){if(Z.shells<Rf){Re.sfx("bump"),Ce.toast("You need more shells!");return}Z.shells-=Rf,Z.ocap.push(e),Re.sfx("buy")}e?Z.caps[li]=e:delete Z.caps[li],Ji(),fn.put(li,Z.caps[li]),Uo();return}if(n==="book")return kh=ye.n,Re.sfx("open"),z0();if(n==="tab")return kh=+e,z0();if(n==="fix")return ha().length?ki(Sf):void 0;if(n==="settings")return Y0();if(n==="set")return OM(e);if(n==="grown")return zM();if(n==="credits")return Ce.sheet("credits","Credits",N0);if(n==="reset"){if(!t.dataset.sure){t.dataset.sure=1,t.innerHTML="<b>Tap again to erase everything</b>";return}jg(),location.reload();return}if(n==="worlds"){Ce.worlds(bf.map(i=>({...i,...D0[i.n],open:i.n===1,stars:`${ff()} / ${_t.length*9}`}))),Re.say("More worlds are coming soon!",{who:"coach",opt:1});return}if(n==="resume")return Lf();if(n==="restart")return ye.hold=!1,ki(()=>dt.st.n?Fo(dt.st.n,ye.tier):Sf());if(n==="quit")return ye.hold=!1,ki(()=>Xn());if(n==="gift"){Ce.off("gift"),Re.sfx("item"),!Ef()&&ye.medal&&(Ce.toast(ye.medal+" medal is open!"),ye.medal=null);return}if(n==="replay")return ki(()=>zo.n?Fo(zo.n,ye.tier):ha().length?Sf():Xn());if(n==="next")return ki(NM)}}async function ki(n){ye.busy=!0;try{await n()}catch(e){console.error(e.stack||e),BM()}finally{ye.busy=!1}}function BM(){if(ye.hold=!1,Ot!==null){Ce.toast("No internet. Please try again!");return}Ce.clear(),Di.show(!1),Di.story(!1),Ce.lost()}document.addEventListener("visibilitychange",()=>{document.hidden?Fh():ye.lock&&W0()});addEventListener("keydown",n=>{(n.code==="Escape"||n.code==="KeyP")&&(Ce?.has("pause")?Lf():kf()||Fh())});addEventListener("pointerdown",()=>Re.unlock(),{once:!0});Kn||(history.replaceState({b:1},""),history.pushState({g:1},""),addEventListener("popstate",()=>{Ot===da||!Ce||(history.pushState({g:1},""),Ce.has("pause")?Lf():kf()||(Ot===dt?Fh():Ot===fn?ki(()=>Xn()):Ot===hi&&ki(async()=>{await Ce.wipe(async()=>{vs(),Ce.clear(),await Ne.moods.set("morning"),H0()})})))}));Oo.addEventListener("webglcontextlost",n=>{n.preventDefault(),ye.hold=!0;let e=()=>{let t=Date.now(),i="splashEnglish.lost",s=t;try{s=+sessionStorage.getItem(i)||0,sessionStorage.setItem(i,t)}catch{}t-s>2e4?location.reload():Ce?.toast("Please close the game and open it again.")};document.hidden?document.addEventListener("visibilitychange",()=>setTimeout(e,200),{once:!0}):setTimeout(e,400)});window.SE={A:ye,S:Z,act:Df,save:Ji,audio:Re,get run(){return dt},get scene(){return Ot},get w(){return Ne},get scr(){return Ce},get theater(){return En},get map(){return hi},get hud(){return Di},step:Tf,bot:yf,sim(n,e={}){let t=e.dt||.03333333333333333;for(let i=0;i<n-1e-6;i+=t){if(e.bot&&dt&&Ot===dt&&(ye.bt=(ye.bt||0)+t,ye.bt>.3&&(ye.bt=0,yf(dt,e.wrong||[],e.think??2))),Tf(t),e.until?.())return i;if(Ve.uTime.value+=t,n-i<1.2){Ne.eng.scene.updateMatrixWorld();for(let s of Ne.eng.pre)s(t,Ne.eng.r)}}return e.draw&&Ne.eng.render(1/60),n},swim:Fo,toMap:Xn,card:Bo,STAGES:_t,byId:Ns,play(n,e,t){vs(),Ce.clear(),Nh(n==="pro"?Sh:n==="i"?Th[e]:n==="o"?ko[e]:Ah[e],t)}};addEventListener("error",n=>{let e=n.target;e?.tagName!=="IMG"||!e.src||(e.again=(e.again||0)+1)>4||setTimeout(()=>{e.isConnected&&(e.src=e.src)},500*e.again)},!0);RM().catch(n=>{console.error(n.stack||n),window.ready="error "+n.message,window.oops?.(/webgl/i.test(n.message)?"This device cannot show 3D games.":"")});})();
